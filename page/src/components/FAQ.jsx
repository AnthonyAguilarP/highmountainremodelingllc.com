const FAQ = ({ lang }) => {
    const faqs = [
        { en: { q: 'How long does a remodel take?', a: 'Typical projects range from 2 to 8 weeks.' }, es: { q: '¿Cuánto dura una remodelación?', a: 'Los proyectos suelen durar de 2 a 8 semanas.' } },
        { en: { q: 'Do you offer financing?', a: 'Yes, we have flexible payment plans.' }, es: { q: '¿Ofrecen financiamiento?', a: 'Sí, contamos con planes de pago flexibles.' } },
        { en: { q: 'What payment methods do you accept?', a: 'We accept checks and cash.' }, es: { q: '¿Qué métodos de pago aceptan?', a: 'Aceptamos cheques y efectivo.' } }
    ];

    return (
        <section id="faq">
            <h2 className="section-title">
                {lang === 'en' ? 'FAQ' : 'Preguntas Frecuentes'}
            </h2>
            <div className="faq">
                {faqs.map((item, idx) => (
                    <div className="faq-item" key={idx}>
                        <h4>{item[lang].q}</h4>
                        <p>{item[lang].a}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FAQ;
