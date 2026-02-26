const Hero = ({ lang }) => {
    return (
        <div className="hero">
            <video autoPlay muted loop playsInline>
                <source src="/video.mp4" type="video/mp4" />
            </video>
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1>
                    {lang === 'en' ? 'High Mountain Remodeling LLC' : 'High Mountain Remodeling LLC'}
                </h1>
                <p>
                    {lang === 'en' ? 'Professional Home Renovation Services' : 'Servicios Profesionales de Renovación'}
                </p>
                <button className="btn" onClick={() => window.location.href = 'tel:+18283784234'}>
                    {lang === 'en' ? 'Get Free Estimate' : 'Obtener Estimación Gratis'}
                </button>
            </div>
        </div>
    );
};

export default Hero;
