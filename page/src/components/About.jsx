const About = ({ lang }) => {
    return (
        <section id="about">
            <h2 className="section-title">
                {lang === 'en' ? 'About Us' : 'Nuestra Empresa'}
            </h2>
            <div className="grid about-grid">
                <div className="about-content">
                    <h3>
                        {lang === 'en' ? 'Professional Remodeling Specialists' : 'Expertos en Remodelación Profesional'}
                    </h3>
                    <p className="about-text">
                        {lang === 'en'
                            ? 'With deep roots in Weaverville, NC, we combine traditional craftsmanship with modern techniques to transform your spaces. Our passion for excellence drives every project, from initial design to final installation.'
                            : 'Con raíces en Weaverville, NC, combinamos artesanía tradicional con técnicas modernas para transformar tus espacios. Nuestra pasión por la excelencia impulsa cada proyecto, desde el diseño inicial hasta la instalación final.'}
                    </p>
                    <div className="about-features">
                        <div className="feature-item">
                            <div className="feature-icon" style={{ background: 'var(--accent)' }}>✓</div>
                            <span>{lang === 'en' ? '15+ Years Experience' : '15+ Años de Experiencia'}</span>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon" style={{ background: 'var(--primary)' }}>✓</div>
                            <span>{lang === 'en' ? '100% Satisfaction Guarantee' : 'Garantía de Satisfacción'}</span>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon" style={{ background: 'var(--secondary)' }}>✓</div>
                            <span>{lang === 'en' ? 'Free Consultations' : 'Consultas Gratuitas'}</span>
                        </div>
                    </div>
                </div>
                <div className="about-image">
                    <div className="image-frame">
                        <img src="/1.jpg" alt="Our Team" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
