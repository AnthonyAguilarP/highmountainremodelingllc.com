const Reviews = ({ lang }) => {
    const reviewsData = [
        { stars: "★★★★★", client: "María G.", year: "2024", en: '"Outstanding work! Transformed our kitchen completely. Professional and punctual."', es: '"¡Trabajo excepcional! Transformaron nuestra cocina por completo. Profesionales y puntuales."' },
        { stars: "★★★★★", client: "John P.", year: "2023", en: '"Best flooring installation we\'ve ever had. Attention to detail is remarkable."', es: '"La mejor instalación de pisos que hemos tenido. Atención al detalle increíble."' },
        { stars: "★★★★★", client: "Laura M.", year: "2024", en: '"Reliable team that respects your home. Bathroom renovation exceeded expectations!"', es: '"Equipo confiable que respeta tu hogar. ¡La renovación del baño superó expectativas!"' },
        { stars: "★★★★☆", client: "Carlos S.", year: "2025", en: '"Great service and quality materials. Minor delays, but worth the wait."', es: '"Excelente servicio y materiales de calidad. Pequeños retrasos, pero valió la pena la espera."' },
        { stars: "★★★★★", client: "Emily R.", year: "2023", en: '"Exceptional design ideas and flawless execution. Our living room looks amazing!"', es: '"Ideas de diseño excepcionales y ejecución impecable. ¡Nuestra sala luce increíble!"' },
        { stars: "★★★★★", client: "David L.", year: "2024", en: '"Fast, friendly, and creative. Our patio renovation turned out better than we imagined."', es: '"Rápidos, amables y creativos. La renovación de nuestro patio quedó mejor de lo que imaginamos."' }
    ];

    return (
        <section id="reviews" style={{ background: 'var(--light)' }}>
            <h2 className="section-title">{lang === 'en' ? 'Customer Reviews' : 'Opiniones de Clientes'}</h2>
            <div className="grid reviews-grid">
                {reviewsData.map((review, idx) => (
                    <div className="review-card" key={idx}>
                        <div className="stars">{review.stars}</div>
                        <p className="review-text">{review[lang]}</p>
                        <div className="client-info">
                            <span className="client-name">- {review.client}</span>
                            <span className="review-date">{review.year}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Reviews;
