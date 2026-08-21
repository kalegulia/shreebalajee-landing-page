// JoinusModal.jsx
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./joinusModal.css";

/* ---------- India states & UTs ---------- */
const IN_STATES = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
    "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
    "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
    "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi",
    "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];
const IN_center = [
    "Head Office-Above Punjab National Bank, Near Pant Chauraha Sikandrarao Hathras UP 204215", "Registraed Office- Main Market Hasayan Hathras UP 204212"
];

/** 🔧 Set your receiving WhatsApp number (include country code, e.g. "+919876543210") */
const ADMIN_WHATSAPP = "+919927327263"; // replace with your WhatsApp number

function ModalContent({ onClose, matchData }) {
    const [form, setForm] = useState({
        name: "",
        fatherName: "",
        age: "",
        email: "",
        phone: "",
        speciality: "",
        state: "",
        message: ""
    });

    // Close on ESC
    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);

    // Submit handler → open WhatsApp
    const onSubmit = (e) => {
        e.preventDefault();

        // const matchVenue = matchData?.venue ?? "-";
        // const matchDt = matchData?.datetime ? new Date(matchData.datetime).toLocaleString() : "-";

        const msg = `R.P.S Society for Education
-----------------------
Full Name: ${form.name}
Father's Name: ${form.fatherName}
Age: ${form.age}
Mobile: ${form.phone}
Email: ${form.email}
course: ${form.speciality}
State: ${form.state}
Message: ${form.message || "-"}`;

        const url = `https://wa.me/${ADMIN_WHATSAPP.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
        window.open(url, "_blank");
    };

    return createPortal(
        <div
            className="ju-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ju-title"
            onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div className="ju-card" onMouseDown={(e) => e.stopPropagation()}>
                <button className="ju-close" aria-label="Close" onClick={onClose}>×</button>
                <h2 id="ju-title">R.P.S Society for Education</h2>

                {/* {matchData && (
                    <div className="match-info" style={{ marginBottom: 16, padding: "10px", background: "#f9f9f9", borderRadius: 6 }}>
                        <p style={{ margin: 4 }}><strong>Venue:</strong> {matchData.venue}</p>
                        <p style={{ margin: 4 }}><strong>Date & Time:</strong> {matchData.datetime ? new Date(matchData.datetime).toLocaleString() : "-"}</p>
                    </div>
                )} */}

                <form onSubmit={onSubmit} className="ju-form" noValidate>
                    <label>
                        Full Name
                        <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your full name" />
                    </label>

                    <label>
                        Father's Name
                        <input type="text" required value={form.fatherName} onChange={e => setForm({ ...form, fatherName: e.target.value })} placeholder="Father's full name" />
                    </label>

                    <label>
                        Age
                        <input type="number" min={5} max={100} required value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} placeholder="e.g., 18" />
                    </label>

                    <label>
                        Mobile No
                        <input type="tel" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="10-digit mobile" />
                    </label>

                    <label>
                        Email
                        <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                    </label>

                    <label>
                        Your Course
                        <select required value={form.speciality} onChange={e => setForm({ ...form, speciality: e.target.value })}>
                            <option value="">Select Course</option>
                            <option value="Web Development">Web Development</option>
                            <option value="Data Analyst">Data Analyst</option>
                            <option value="DCA + Internet with AI">DCA + Internet with AI</option>
                            <option value="Graphic Design Course">Graphic Design Course</option>
                            <option value="Digital Marketing">Digital Marketing</option>
                            <option value="Programming">Programming</option>
                            <option value="Diploma in Computer Teacher Training (D.C.T.T.)">Diploma in Computer Teacher Training (D.C.T.T.)</option>
                            <option value="Tally Prime + GST">Tally Prime + GST</option>
                            <option value="Desktop Publishing (D.T.P.)">Desktop Publishing (D.T.P.)</option>
                            <option value="Diploma in Computer Application with AI">Diploma in Computer Application with AI</option>
                        </select>
                    </label>

                    <label>
                        Your State/UT
                        <select required value={form.state} onChange={e => setForm({ ...form, state: e.target.value })}>
                            <option value="">Select state/UT</option>
                            {IN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </label>
                    <label>
                        choice center
                        <select required value={form.center} onChange={e => setForm({ ...form, center: e.target.value })}>
                            <option value="">Select center</option>
                            {IN_center.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </label>

                    <label>
                        Message (optional)
                        <textarea rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us a bit about you…" />
                    </label>

                    <button type="submit" className="ju-submit">Send via WhatsApp</button>
                </form>
            </div>
        </div>,
        document.body
    );
}

export default function JoinusModal({ open: openProp, onClose, matchData }) {
    const [localOpen, setLocalOpen] = useState(Boolean(openProp));

    useEffect(() => {
        if (typeof openProp === "boolean") setLocalOpen(openProp);
    }, [openProp]);

    const handleClose = () => {
        if (onClose) onClose();
        else setLocalOpen(false);
    };

    return localOpen ? <ModalContent onClose={handleClose} matchData={matchData} /> : null;
}
