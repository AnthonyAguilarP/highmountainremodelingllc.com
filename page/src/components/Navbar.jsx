import { useState, useEffect } from 'react';

const Navbar = ({ lang, toggleLanguage }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 100);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleSidebar = () => setIsOpen(!isOpen);

    return (
        <>
            <div className={`overlay ${isOpen ? 'open' : ''}`} onClick={toggleSidebar}></div>
            <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
                <span className="close-btn" onClick={toggleSidebar}>&times; Close</span>
                <nav>
                    <a href="#services" onClick={toggleSidebar}>
                        {lang === 'en' ? 'Services' : 'Servicios'}
                    </a>
                    <a href="#process" onClick={toggleSidebar}>
                        {lang === 'en' ? 'Our Process' : 'Proceso'}
                    </a>
                    <a href="#gallery" onClick={toggleSidebar}>
                        {lang === 'en' ? 'Gallery' : 'Galería'}
                    </a>
                    <a href="#estimate" onClick={toggleSidebar}>
                        {lang === 'en' ? 'Free Estimate' : 'Estimación Gratis'}
                    </a>
                    <div className="contact-info" style={{ flexDirection: 'column', gap: '5px' }}>
                        <a href="tel:+18283784234">+1 (828) 378-4234</a>
                        <span>Weaverville, NC</span>
                    </div>
                    <button className="lang-switcher" onClick={toggleLanguage}>
                        EN/ES
                    </button>
                </nav>
            </aside>

            <div
                className="nav-container"
                style={{ backgroundColor: scrolled ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.95)' }}
            >
                <nav>
                    <img src="/logo.svg" alt="logo" className="logo" />
                    <span className="menu-toggle" onClick={toggleSidebar}>&#9776;</span>
                    <div className="nav-links">
                        <a href="#services">{lang === 'en' ? 'Services' : 'Servicios'}</a>
                        <a href="#process">{lang === 'en' ? 'Our Process' : 'Proceso'}</a>
                        <a href="#gallery">{lang === 'en' ? 'Gallery' : 'Galería'}</a>
                        <a href="#estimate">{lang === 'en' ? 'Free Estimate' : 'Estimación Gratis'}</a>
                    </div>
                    <div className="contact-info">
                        <a href="tel:+18283784234">+1 (828) 378-4234</a>
                        <span>Weaverville, NC</span>
                    </div>
                    <button className="lang-switcher" onClick={toggleLanguage}>
                        EN/ES
                    </button>
                </nav>
            </div>
        </>
    );
};

export default Navbar;
