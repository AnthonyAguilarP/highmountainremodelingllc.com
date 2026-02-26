const Insurance = ({ lang }) => {
    return (
        <section className="insurance-estimates">
            <h3>
                {lang === 'en' ? 'Fully Insured & Free Estimates' : 'Completamente Asegurados y Estimaciones Gratis'}
            </h3>
            <p>
                {lang === 'en'
                    ? "Your peace of mind is our priority. We're fully licensed and insured, and we provide free, no-obligation estimates for all projects."
                    : 'Tu tranquilidad es nuestra prioridad. Estamos completamente licenciados y asegurados, y proporcionamos estimaciones gratuitas sin compromiso para todos los proyectos.'}
            </p>

            <div className="insurance-badges">
                <div className="badge">
                    <div className="badge-icon">🛡️</div>
                    <div className="badge-text">
                        {lang === 'en' ? 'FULLY INSURED' : 'COMPLETAMENTE ASEGURADOS'}
                    </div>
                </div>
                <div className="badge">
                    <div className="badge-icon">💰</div>
                    <div className="badge-text">
                        {lang === 'en' ? 'FREE ESTIMATES' : 'ESTIMACIONES GRATIS'}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Insurance;
