
export enum ServiceCategory {
    Facial = 'Facial',
    Corporal = 'Corporal',
    Capilar = 'Capilar',
    Ginecoestetica = 'Ginecoestética',
    Microcirugia = 'Microcirugía',
    Depilacion = 'Depilación',
    Bienestar = 'Bienestar',
}

export interface Service {
    id: number;
    name: string;
    category: ServiceCategory;
    imageUrl: string;
}

export interface Technology {
    id: number;
    name: string;
    imageUrl: string;
}

export interface TeamMember {
    id: number;
    name: string;
    specialty: string;
    imageUrl: string;
    bio: string;
}

export interface Testimonial {
    id: number;
    quote: string;
    author: string;
}

export interface Location {
    id: string;
    name: string;
    address: string;
    phone: string;
    mapsLink: string;
}
