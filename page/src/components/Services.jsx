const Services = ({ lang }) => {
    const servicesData = [
        { en: { title: 'Kitchen Cabinets', desc: 'Custom cabinet installation and refinishing' }, es: { title: 'Gabinetes de Cocina', desc: 'Instalación y refinado de gabinetes personalizados' } },
        { en: { title: 'Deck Renovations', desc: 'Complete deck construction and restoration' }, es: { title: 'Renovaciones de Terrazas', desc: 'Construcción y restauración completa de terrazas' } },
        { en: { title: 'Flooring Installation & Refinishing', desc: 'Hardwood, laminate, bamboo, and tile flooring' }, es: { title: 'Instalación y Refinado de Pisos', desc: 'Pisos de madera, laminado, bambú y baldosas' } },
        { en: { title: 'Doors and Windows', desc: 'Professional door and window installation' }, es: { title: 'Puertas y Ventanas', desc: 'Instalación profesional de puertas y ventanas' } },
        { en: { title: 'Drywall and Paint', desc: 'Interior and exterior painting services' }, es: { title: 'Drywall y Pintura', desc: 'Servicios de pintura interior y exterior' } },
        { en: { title: 'Junk Removal', desc: 'Complete cleanup and debris removal' }, es: { title: 'Remoción de Basura', desc: 'Limpieza completa y remoción de escombros' } },
        { en: { title: 'Epoxy Removal', desc: 'Professional epoxy coating removal' }, es: { title: 'Remoción de Epoxy', desc: 'Remoción profesional de recubrimientos de epoxy' } },
        { en: { title: 'Landscaping', desc: 'Garden design and outdoor beautification' }, es: { title: 'Paisajismo', desc: 'Diseño de jardines y embellecimiento exterior' } },
        { en: { title: 'Tile and Trim', desc: 'Precision tile work and trim installation' }, es: { title: 'Baldosas y Molduras', desc: 'Trabajo de precisión en baldosas e instalación de molduras' } },
        { en: { title: 'Home Remodeling', desc: 'Full house and kitchen remodels' }, es: { title: 'Remodelaciones de Casas', desc: 'Remodelaciones completas y cocinas' } },
        { en: { title: 'Bathroom Renovations', desc: 'Luxury spa-style bathrooms' }, es: { title: 'Remodelaciones de Baños', desc: 'Baños de estilo spa de lujo' } },
        { en: { title: 'Insulation', desc: 'Energy-efficient home insulation' }, es: { title: 'Insulación', desc: 'Aislamiento eficiente energéticamente' } },
        { en: { title: 'Bamboo & Maple Flooring', desc: 'Installation, sanding, and finishing' }, es: { title: 'Pisos de Bambú y Arce', desc: 'Instalación, lijado y acabado' } },
        { en: { title: 'Hardwood & Laminate', desc: 'Custom wood floors & plywood work' }, es: { title: 'Madera Contrachapada & Laminado', desc: 'Pisos de madera personalizados y contrachapado' } },
        { en: { title: 'Tile & Ceramic', desc: 'Floor, wall, and backsplash tiling' }, es: { title: 'Baldosas & Cerámica', desc: 'Instalación de baldosas y cerámicas' } },
        { en: { title: 'Painting', desc: 'Interior & exterior professional painting' }, es: { title: 'Pintura', desc: 'Pintura profesional interior y exterior' } },
        { en: { title: 'Decks & Roofing', desc: 'Custom decks and roofing solutions' }, es: { title: 'Terrazas & Techos', desc: 'Soluciones personalizadas de terrazas y techos' } },
        { en: { title: 'Windows & Siding', desc: 'High-quality window and siding installation' }, es: { title: 'Ventanas & Revestimientos', desc: 'Instalación de ventanas y revestimientos de calidad' } },
    ];

    return (
        <section id="services">
            <h2 className="section-title">
                {lang === 'en' ? 'Our Services' : 'Nuestros Servicios'}
            </h2>
            <div className="grid services-grid">
                {servicesData.map((svc, idx) => (
                    <div className="service-card" key={idx}>
                        <h3>{svc[lang].title}</h3>
                        <p>{svc[lang].desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
