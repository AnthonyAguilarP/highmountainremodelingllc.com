const FloatingButtons = ({ lang }) => {
    return (
        <div className="contact-buttons">
            <a
                className="contact-btn call-btn"
                href="tel:+18283784234"
                aria-label={lang === 'en' ? 'Call Now' : 'Llamar Ahora'}
            >
                <img src="https://cdn-icons-png.flaticon.com/512/3616/3616215.png" alt="Phone icon" />
            </a>
            <a
                className="contact-btn facebook-btn"
                href="https://www.facebook.com/profile.php?id=100095158531218"
                target="_blank"
                rel="noreferrer"
                aria-label={lang === 'en' ? 'Visit Facebook' : 'Visita Facebook'}
            >
                <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook icon" />
            </a>
            <a
                className="contact-btn whatsapp-btn"
                href="https://api.whatsapp.com/send?phone=18283784234&text=Hola,%20quiero%20un%20presupuesto"
                target="_blank"
                rel="noreferrer"
                aria-label={lang === 'en' ? 'Chat on WhatsApp' : 'Chatear por WhatsApp'}
            >
                <img src="https://cdn-icons-png.flaticon.com/512/4494/4494494.png" alt="WhatsApp icon" />
            </a>
            <a
                className="contact-btn instagram-btn"
                href="https://www.instagram.com/high_mountain_remodeling_llc?igsh=ejQ1Z3hqNnVucDNp"
                target="_blank"
                rel="noreferrer"
                aria-label={lang === 'en' ? 'Follow on Instagram' : 'Seguir en Instagram'}
            >
                <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram icon" />
            </a>
            <a
                className="contact-btn tiktok-btn"
                href="https://www.tiktok.com/@high.mountain38?_t=ZM-8wUvcn9fIiW&_r=1"
                target="_blank"
                rel="noreferrer"
                aria-label={lang === 'en' ? 'Follow on TikTok' : 'Seguir en TikTok'}
            >
                <img src="https://cdn-icons-png.flaticon.com/512/3046/3046121.png" alt="TikTok icon" />
            </a>
        </div>
    );
};

export default FloatingButtons;
