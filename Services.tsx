
import React, { useState, useMemo } from 'react';
import { SERVICES_DATA } from '../constants';
import { ServiceCategory } from '../types';

const ServiceCard: React.FC<{ name: string; imageUrl: string }> = ({ name, imageUrl }) => (
    <div className="relative overflow-hidden group animate-fade-in">
        <img src={imageUrl} alt={name} className="w-full h-80 object-cover transition-transform duration-500 ease-custom-ease group-hover:scale-110" />
        <div className="absolute inset-0 bg-black/40 transition-opacity duration-300 opacity-0 group-hover:opacity-100"></div>
        <div className="absolute bottom-0 left-0 p-6">
            <h3 className="text-brand-white text-xl font-serif transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-custom-ease">{name}</h3>
        </div>
    </div>
);


const Services: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all');

    const categories: (ServiceCategory | 'all')[] = ['all', ...Object.values(ServiceCategory)];
    const categoryNames: { [key in ServiceCategory | 'all']: string } = {
        all: 'Todos',
        [ServiceCategory.Facial]: 'Facial',
        [ServiceCategory.Corporal]: 'Corporal',
        [ServiceCategory.Microcirugia]: 'Microcirugía',
        [ServiceCategory.Ginecoestetica]: 'Ginecoestética',
        [ServiceCategory.Capilar]: 'Capilar',
        [ServiceCategory.Depilacion]: 'Depilación',
        [ServiceCategory.Bienestar]: 'Bienestar',
    };

    const filteredServices = useMemo(() => {
        if (activeCategory === 'all') {
            return SERVICES_DATA;
        }
        return SERVICES_DATA.filter(service => service.category === activeCategory);
    }, [activeCategory]);

    return (
        <section id="servicios" className="py-20 lg:py-32 bg-brand-beige-dark">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12 fade-up-on-scroll opacity-0">
                    <h2 className="font-serif text-4xl lg:text-5xl text-brand-brown mb-4">Servicios Exclusivos</h2>
                    <p className="font-sans text-brand-gray max-w-2xl mx-auto">Un portafolio de tratamientos curados para satisfacer las más altas exigencias, desde el rejuvenecimiento facial hasta el bienestar integral.</p>
                </div>

                <div className="flex justify-center flex-wrap gap-3 md:gap-6 mb-12 fade-up-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-4 py-2 text-xs md:px-6 md:py-2 md:text-sm font-medium tracking-wider border transition-colors duration-300 ease-custom-ease
                                ${activeCategory === category 
                                    ? 'bg-brand-brown text-brand-white border-brand-brown' 
                                    : 'bg-transparent text-brand-brown border-brand-brown/30 hover:bg-brand-brown/5'}`
                            }
                        >
                            {categoryNames[category]}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 fade-up-on-scroll opacity-0" style={{ animationDelay: '0.4s' }}>
                    {filteredServices.map((service) => (
                        <ServiceCard key={service.id} name={service.name} imageUrl={service.imageUrl} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
