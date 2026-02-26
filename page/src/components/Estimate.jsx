const Estimate = ({ lang }) => {
    return (
        <section id="estimate" className="estimate">
            <h2>
                {lang === 'en' ? 'Get Your Free Estimate Today' : 'Obtén tu Estimación Gratis Hoy'}
            </h2>
            <p>
                {lang === 'en'
                    ? 'Call us now or visit our office for a no-obligation quote. Let\'s bring your vision to life!'
                    : 'Llámanos o visítanos para una cotización sin compromiso. ¡Hacemos realidad tu visión!'}
            </p>
            <button className="btn" onClick={() => window.location.href = 'tel:+18283784234'}>
                {lang === 'en' ? 'Call +1 (828) 378-4234' : 'Llamar +1 (828) 378-4234'}
            </button>
        </section>
    );
};

export default Estimate;
