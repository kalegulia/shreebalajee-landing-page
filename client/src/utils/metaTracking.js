// Meta Pixel tracking utility
// Dono pixels ko ek saath track karta hai with unique eventIDs

export const trackDonateClick = () => {
    if (window.fbq) {
        const eventID = 'donate_click_' + Date.now();
        window.fbq('track', 'InitiateCheckout', {}, { eventID });
    }
};

export const trackDonationSuccess = (amount = 0) => {
    if (window.fbq) {
        const eventID = 'donation_' + Date.now();
        window.fbq('track', 'Purchase', { value: amount, currency: 'INR' }, { eventID });
    }
};
