const Location = ({ lang }) => {
    return (
        <section id="location">
            <h2 className="section-title">
                {lang === 'en' ? 'Our Location' : 'Nuestra Ubicación'}
            </h2>
            <div className="map-container">
                <iframe
                    title="Location Map"
                    src="https://maps.google.com/maps?q=Weaverville,%20NC&z=15&output=embed"
                    allowFullScreen
                    loading="lazy">
                </iframe>
            </div>
        </section>
    );
};

export default Location;
