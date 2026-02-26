const Process = ({ lang }) => {
    const steps = [
        { id: 1, en: { title: 'Consultation', desc: 'We listen to your vision and scope.' }, es: { title: 'Consulta', desc: 'Escuchamos tu visión y alcance.' } },
        { id: 2, en: { title: 'Design', desc: 'Detailed plans and material selection.' }, es: { title: 'Diseño', desc: 'Planes detallados y selección de materiales.' } },
        { id: 3, en: { title: 'Build', desc: 'Expert craftsmanship on-site.' }, es: { title: 'Construcción', desc: 'Mano de obra experta en sitio.' } },
        { id: 4, en: { title: 'Finish', desc: 'Final touches and quality check.' }, es: { title: 'Acabado', desc: 'Toques finales y control de calidad.' } }
    ];

    return (
        <section id="process">
            <h2 className="section-title">{lang === 'en' ? 'Our Process' : 'Nuestro Proceso'}</h2>
            <div className="grid process-grid">
                {steps.map(step => (
                    <div className="process-step" key={step.id}>
                        <h4>{step.id}. {step[lang].title}</h4>
                        <p>{step[lang].desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Process;
