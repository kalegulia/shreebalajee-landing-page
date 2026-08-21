import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./thankYou.css";

function ThankYou() {
    const navigate = useNavigate();
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        // localStorage se donor data lo
        const stored = JSON.parse(localStorage.getItem('donorData') || '{}');
        const firstName = stored.firstName || "";
        const lastName  = stored.lastName  || "";
        const email     = stored.email     || "";
        const phone     = stored.phone     || "";
        const city      = stored.city      || "";
        const state     = stored.state     || "";
        const zip       = stored.zip       || "";
        const amount    = stored.amount    || 0;
        const fbc       = stored.fbc       || "";
        const fbp       = stored.fbp       || "";

        // URL params se txnId lo (agar PayU bheje)
        const params = new URLSearchParams(window.location.search);
        const txnId  = params.get("txnid") || "";

        // Browser-side Meta Pixel — Purchase with user data
        if (window.fbq) {
            window.fbq('track', 'Purchase', {
                value: amount,
                currency: 'INR',
                em: email,
                ph: phone,
            }, { eventID: 'donation_' + Date.now() });
        }

        // Server-side CAPI — sab parameters ke saath
        fetch(`${import.meta.env.VITE_API_URL}/api/meta/purchase`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email, phone, firstName, lastName,
                city, state, zip,
                externalId: txnId,
                value: amount,
                currency: "INR",
                fbc, fbp,
            }),
        })
        .then(res => res.json())
        .then(data => console.log("✅ CAPI Purchase sent:", data))
        .catch(err => console.error("❌ CAPI Error:", err));

        // Data use hone ke baad clear karo
        localStorage.removeItem('donorData');

        setTimeout(() => setShowContent(true), 100);
    }, []);

    const handleBackToHome = () => {
        navigate("/");
    };

    // Generate random particles
    const particles = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 3 + Math.random() * 2
    }));

    return (
        <div className="ty-overlay">
            {/* Animated Background Particles */}
            <div className="ty-particles">
                {particles.map(p => (
                    <div
                        key={p.id}
                        className="ty-particle"
                        style={{
                            left: `${p.left}%`,
                            animationDelay: `${p.delay}s`,
                            animationDuration: `${p.duration}s`
                        }}
                    />
                ))}
            </div>

            {/* Floating Shapes */}
            <div className="ty-shapes">
                <div className="ty-shape ty-shape-1"></div>
                <div className="ty-shape ty-shape-2"></div>
                <div className="ty-shape ty-shape-3"></div>
            </div>

            <div className={`ty-card ${showContent ? 'ty-card-visible' : ''}`}>
                {/* Success Icon with Ripple Effect */}
                <div className="ty-icon-wrapper">
                    <div className="ty-ripple"></div>
                    <div className="ty-ripple ty-ripple-delay"></div>
                    <div className="ty-icon">
                        <svg width="50" height="50" viewBox="0 0 24 24" fill="none">
                            <path 
                                d="M9 12L11 14L15 10" 
                                stroke="currentColor" 
                                strokeWidth="2.5" 
                                strokeLinecap="round" 
                                strokeLinejoin="round"
                                className="ty-checkmark"
                            />
                        </svg>
                    </div>
                </div>
                
                <h1 className="ty-title">
                    <span className="ty-title-word">Thank</span>
                    <span className="ty-title-word">You!</span>
                </h1>
                
                <div className="ty-divider">
                    <span className="ty-divider-dot"></span>
                    <span className="ty-divider-line"></span>
                    <span className="ty-divider-dot"></span>
                </div>
                
                <p className="ty-subtitle">Your donation has been successfully received</p>
                
                <div className="ty-message-box">
                    <div className="ty-heart-icon">💛</div>
                    <p className="ty-message">Together, we make a difference</p>
                    <div className="ty-heart-icon">💛</div>
                </div>
                
                <div className="ty-info-card">
                    <p className="ty-description">
                        Every rupee you contribute helps feed the hungry, support education, and empower lives.
                    </p>
                    
                    <p className="ty-appreciation">
                        We truly appreciate your kindness.
                    </p>
                </div>
                
                <button className="ty-button" onClick={handleBackToHome}>
                    <span className="ty-button-icon">←</span>
                    <span>Back to Home</span>
                    <span className="ty-button-shine"></span>
                </button>
                
                <p className="ty-footer">
                    © 2026 Shree Balajee Sansthan | Designed by 
                    <a href="https://thengoguru.com/" target="blank">
                        <span className="ty-designer"> thengoguru.com</span>
                    </a>
                    
                </p>
            </div>
        </div>
    );
}

export default ThankYou;
