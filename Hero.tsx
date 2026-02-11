
import React from 'react';

const Hero: React.FC = () => {
    const scrollToServices = () => {
        const servicesSection = document.getElementById('servicios');
        if (servicesSection) {
            servicesSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="home" className="h-screen w-full flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('https://i.postimg.cc/0P1NqjLC/armonizacion-facial.jpg')" }}>
            <div className="absolute inset-0 bg-brand-brown/30"></div>
            <div className="relative z-10 text-center text-brand-white p-8 animate-fade-in">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-tight mb-4" style={{textShadow: '0px 2px 10px rgba(0,0,0,0.3)'}}>
                    El Arte de la Belleza,
                    <br />
                    <span className="italic font-light">Perfeccionado por la Ciencia.</span>
                </h1>
                <p className="font-sans text-lg md:text-xl max-w-2xl mx-auto mb-8 font-light tracking-wide">
                    Descubra una experiencia de estética de lujo donde la innovación y la elegancia se encuentran para revelar su mejor versión.
                </p>
                <button 
                    onClick={scrollToServices}
                    className="font-sans text-sm font-semibold tracking-widest uppercase border border-brand-white text-brand-white px-8 py-3 transition-all duration-300 ease-custom-ease hover:bg-brand-white hover:text-brand-brown"
                >
                    Explorar Tratamientos
                </button>
            </div>
        </section>
    );
};

export default Hero;
