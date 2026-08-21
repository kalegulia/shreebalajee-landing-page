import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import './donateModal.css';

const PAYU_URL = "https://u.payu.in/trCS6yHpzdfu";

const IN_STATES = [
    "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat",
    "Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh",
    "Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab",
    "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh",
    "Uttarakhand","West Bengal","Delhi","Jammu and Kashmir","Ladakh","Puducherry",
    "Chandigarh","Andaman and Nicobar Islands","Lakshadweep",
    "Dadra and Nagar Haveli and Daman and Diu"
];

// Facebook cookies browser se nikalo
function getFbCookies() {
    const cookies = {};
    document.cookie.split(';').forEach(c => {
        const [k, v] = c.trim().split('=');
        if (k) cookies[k.trim()] = v?.trim();
    });
    return { fbc: cookies['_fbc'] || '', fbp: cookies['_fbp'] || '' };
}

function DonateModal({ onClose }) {
    const [form, setForm] = useState({
        firstName: '', lastName: '', email: '', phone: '',
        city: '', state: '', zip: '', amount: ''
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && onClose();
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);

    const validate = () => {
        const e = {};
        if (!form.firstName.trim()) e.firstName = 'First name required';
        if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
        if (!form.phone.trim() || !/^\d{10}$/.test(form.phone)) e.phone = '10-digit phone required';
        if (!form.amount || isNaN(form.amount) || Number(form.amount) < 1) e.amount = 'Enter valid amount';
        return e;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }

        const { fbc, fbp } = getFbCookies();

        // localStorage mein save — ThankYou page use karega
        localStorage.setItem('donorData', JSON.stringify({
            firstName: form.firstName.trim(),
            lastName:  form.lastName.trim(),
            email:     form.email.trim().toLowerCase(),
            phone:     '91' + form.phone.trim(),
            city:      form.city.trim().toLowerCase(),
            state:     form.state.trim().toLowerCase(),
            zip:       form.zip.trim(),
            amount:    Number(form.amount),
            fbc,
            fbp,
        }));

        // Meta Pixel — InitiateCheckout
        if (window.fbq) {
            window.fbq('track', 'InitiateCheckout', {
                value: Number(form.amount),
                currency: 'INR',
                num_items: 1,
            }, { eventID: 'donate_click_' + Date.now() });
        }

        window.location.href = PAYU_URL;
    };

    const set = (field) => (e) => {
        setForm(f => ({ ...f, [field]: e.target.value }));
        setErrors(er => ({ ...er, [field]: '' }));
    };

    return createPortal(
        <div className="dm-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
            <div className="dm-card" onMouseDown={(e) => e.stopPropagation()}>
                <button className="dm-close" onClick={onClose} aria-label="Close">×</button>
                <div className="dm-header">
                    <span className="dm-heart">💛</span>
                    <h2>Make a Donation</h2>
                    <p>Your generosity changes lives</p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="dm-row">
                        <div className="dm-field">
                            <label>First Name *</label>
                            <input type="text" value={form.firstName} onChange={set('firstName')} placeholder="First name" />
                            {errors.firstName && <span className="dm-error">{errors.firstName}</span>}
                        </div>
                        <div className="dm-field">
                            <label>Last Name</label>
                            <input type="text" value={form.lastName} onChange={set('lastName')} placeholder="Last name" />
                        </div>
                    </div>

                    <div className="dm-field">
                        <label>Email *</label>
                        <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
                        {errors.email && <span className="dm-error">{errors.email}</span>}
                    </div>

                    <div className="dm-field">
                        <label>Phone Number *</label>
                        <input type="tel" value={form.phone} onChange={set('phone')} placeholder="10-digit mobile" maxLength={10} />
                        {errors.phone && <span className="dm-error">{errors.phone}</span>}
                    </div>

                    <div className="dm-row">
                        <div className="dm-field">
                            <label>City</label>
                            <input type="text" value={form.city} onChange={set('city')} placeholder="Your city" />
                        </div>
                        <div className="dm-field">
                            <label>PIN Code</label>
                            <input type="text" value={form.zip} onChange={set('zip')} placeholder="6-digit PIN" maxLength={6} />
                        </div>
                    </div>

                    <div className="dm-field">
                        <label>State</label>
                        <select value={form.state} onChange={set('state')}>
                            <option value="">Select state</option>
                            {IN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>

                    <div className="dm-field">
                        <label>Donation Amount (₹) *</label>
                        <div className="dm-quick-amounts">
                            {[100, 251, 501, 1001, 2100, 5100].map(amt => (
                                <button key={amt} type="button"
                                    className={`dm-quick-btn ${Number(form.amount) === amt ? 'active' : ''}`}
                                    onClick={() => { setForm(f => ({ ...f, amount: amt })); setErrors(er => ({ ...er, amount: '' })); }}>
                                    ₹{amt}
                                </button>
                            ))}
                        </div>
                        <input type="number" value={form.amount} onChange={set('amount')} placeholder="Or enter custom amount" min={1} />
                        {errors.amount && <span className="dm-error">{errors.amount}</span>}
                    </div>

                    <button type="submit" className="dm-submit">
                        Donate ₹{form.amount || '0'} →
                    </button>
                </form>
            </div>
        </div>,
        document.body
    );
}

export default DonateModal;
