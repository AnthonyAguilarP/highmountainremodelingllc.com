const Gallery = ({ lang }) => {
    const images = [
        "1000221538.jpg", "1000221543.jpg", "1000221545.jpg", "1000221548.jpg",
        "1000221549.jpg", "1000221550.jpg", "1000221551.jpg", "1000221555.jpg",
        "1000221556.jpg", "1000221557.jpg", "1000221558.jpg", "1000221562.jpg"
    ];

    return (
        <section id="gallery">
            <h2 className="section-title">
                {lang === 'en' ? 'Our Projects' : 'Nuestros Proyectos'}
            </h2>
            <div className="grid gallery-grid">
                {images.slice(0, 4).map((src, i) => (
                    <div className="gallery-item" key={i}>
                        <img src={`/${src}`} alt={`Project ${i + 1}`} />
                    </div>
                ))}
            </div>
            <div className="grid gallery-grid">
                {images.slice(4, 8).map((src, i) => (
                    <div className="gallery-item" key={i + 4}>
                        <img src={`/${src}`} alt={`Project ${i + 5}`} />
                    </div>
                ))}
            </div>
            <div className="grid gallery-grid">
                {images.slice(8, 12).map((src, i) => (
                    <div className="gallery-item" key={i + 8}>
                        <img src={`/${src}`} alt={`Project ${i + 9}`} />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Gallery;
