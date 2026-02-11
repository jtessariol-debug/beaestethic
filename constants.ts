
import { Service, Technology, TeamMember, Testimonial, Location, ServiceCategory } from './types';

export const SERVICES_DATA: Service[] = [
    // Facial
    { id: 1, name: 'Hydrafacial', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/gGNcRDrQ/hydrafacial.jpg' },
    { id: 2, name: 'Limpieza Facial Profunda', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/PX8dgnyS/Limpieza-profunda.png' },
    { id: 3, name: 'Facial Babor', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/0PGy5xvq/Babor-jpg.jpg' },
    { id: 4, name: 'Monodosis Casmara', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/xjD9YppB/monodosis-casmara.jpg' },
    { id: 5, name: 'Aumento de Labios', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/7qxYfcHj/Aumento-de-labios-2.png' },
    { id: 6, name: 'Relleno de Ojeras', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/5bmfd35J/Relleno-de-ojeras.png' },
    { id: 7, name: 'Relleno de Surcos Nasogenianos', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/mT2BbHVP/Relleno-de-surcos.png' },
    { id: 8, name: 'Reposicionamiento Malar', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/nncpHDTm/Reposicionamiento-malar.jpg' },
    { id: 9, name: 'Toxina Botulínica', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/KGLy9rc5/Toxina-Botulinica.png' },
    { id: 10, name: 'Rinomodelación', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/k719DghW/Rinomodelacion.jpg' },
    { id: 11, name: 'Marcación Mandibular', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/HWDTHvvR/Marcacion-mandibular.jpg' },
    { id: 12, name: 'Morpheus 8 Facial', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/h4WKgZ3c/morpheus.jpg' },
    { id: 13, name: 'HIFU Lifting Facial', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/MWH6YQQZ/HIUF.jpg' },
    { id: 14, name: 'Profhilo', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/Z4cN0qz3/Profhilo.png' },
    { id: 15, name: 'Enzimas Recombinantes', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/CwmMDNds/Enzimas-recombinantes.jpg' },
    { id: 16, name: 'Microagujas', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/v8FGM22j/MICROAGUJAS-ROSTRO.jpg' },
    { id: 17, name: 'Mesoterapia NCTF', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/2YPk438z/NCTF.jpg' },
    { id: 18, name: 'Bioestimuladores de Colágeno', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/NB4XL0v6/Bioestimuladores-de-Colageno.png' },
    { id: 19, name: 'Hilos Tensores PDO', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/ysPRWNCh/Hilos-Tensores-PDO.png' },
    { id: 20, name: 'Plasma Rico en Plaquetas', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/R4mvD8HH/PLASMA.jpg' },
    { id: 21, name: 'Láser CO2 Fraccionado', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/RMYMpZ73/LASER-CO2.png' },
    { id: 22, name: 'Peelings Faciales', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/RmjScqVC/Peeling.jpg' },
    { id: 23, name: 'Carbon Peel', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/s3VDv8fX/carbon-peel.jpg' },
    { id: 24, name: 'Laser Picosecond', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/wgVN3BYL/Laser-Picosecond.png' },
    { id: 25, name: 'Endolifting Facial', category: ServiceCategory.Facial, imageUrl: 'https://i.postimg.cc/qpv3Kdpb/Endolifting-Facial.png' },

    // Corporal
    { id: 26, name: 'Mesoterapia Localizada', category: ServiceCategory.Corporal, imageUrl: 'https://i.postimg.cc/gz6GCb49/mesoterapia-grasa.jpg' },
    { id: 27, name: 'Morpheus 8 Corporal', category: ServiceCategory.Corporal, imageUrl: 'https://i.postimg.cc/dFzs8DQ4/Morpheus8-corporal.jpg' },
    { id: 28, name: 'Thermage FLX', category: ServiceCategory.Corporal, imageUrl: 'https://i.postimg.cc/4JYGcRDK/THERMAGE.jpg' },
    { id: 29, name: 'Aqualyx Corporal', category: ServiceCategory.Corporal, imageUrl: 'https://i.postimg.cc/L2FsM5rB/aqualyx.png' },
    { id: 30, name: 'Cavitación', category: ServiceCategory.Corporal, imageUrl: 'https://i.postimg.cc/9cJXTpzz/Enzimas-en-papada-(1).jpg' },
    { id: 31, name: 'Escleroterapia', category: ServiceCategory.Corporal, imageUrl: 'https://i.postimg.cc/hKp4xrhy/escleroterapia.jpg' },
    { id: 32, name: 'Terapia de Várices con Láser', category: ServiceCategory.Corporal, imageUrl: 'https://i.postimg.cc/TT7Gh3HC/Terapia-varices.jpg' },
    { id: 33, name: 'Blanqueamiento Químico', category: ServiceCategory.Corporal, imageUrl: 'https://i.postimg.cc/9cWFrSXW/blanqueamiento-quimico.jpg' },
    { id: 34, name: 'Blanqueamiento Láser CO2 Corporal', category: ServiceCategory.Corporal, imageUrl: 'https://i.postimg.cc/2Cz8VJjj/blanqueamiento-laser.jpg' },
    { id: 35, name: 'Endolaser Corporal', category: ServiceCategory.Corporal, imageUrl: 'https://i.postimg.cc/nnhDmtnw/Endolaser-Corporal.png' },
    { id: 36, name: 'Reducción de Queloides', category: ServiceCategory.Corporal, imageUrl: 'https://i.postimg.cc/hKyght3m/queloides.jpg' },
    { id: 37, name: 'Eliminación de Estrías', category: ServiceCategory.Corporal, imageUrl: 'https://i.postimg.cc/LmN4fThz/Eliminacion-de-estrias.jpg' },

    // Microcirugia
    { id: 38, name: 'Bichectomía', category: ServiceCategory.Microcirugia, imageUrl: 'https://i.postimg.cc/k7nXBZM3/bichectomia.jpg' },
    { id: 39, name: 'Lipopapada', category: ServiceCategory.Microcirugia, imageUrl: 'https://i.postimg.cc/gz6GCb4P/lipopapada.png' },
    { id: 40, name: 'Blefaroplastia', category: ServiceCategory.Microcirugia, imageUrl: 'https://i.postimg.cc/qpkMzYBJ/blefaroplastia.jpg' },
    { id: 41, name: 'Alectomía', category: ServiceCategory.Microcirugia, imageUrl: 'https://i.postimg.cc/gmb0PjfX/alectomia.jpg' },
    { id: 42, name: 'Lobuloplastia', category: ServiceCategory.Microcirugia, imageUrl: 'https://i.postimg.cc/6WGBkxch/lobuloplastia.jpg' },

    // Ginecoestetica
    { id: 43, name: 'Labioplastia Láser', category: ServiceCategory.Ginecoestetica, imageUrl: 'https://i.postimg.cc/9W0mB7q6/labioplastia.png' },
    { id: 44, name: 'HIFU Vaginal', category: ServiceCategory.Ginecoestetica, imageUrl: 'https://i.postimg.cc/ZJK4Tdj6/Tensado-HIFU.jpg' },
    { id: 45, name: 'Láser CO2 para Tensado Vaginal', category: ServiceCategory.Ginecoestetica, imageUrl: 'https://i.postimg.cc/t9Sy74mV/TENSADO-LASER-CO2.jpg' },
    { id: 46, name: 'Vaporización Cervical Láser', category: ServiceCategory.Ginecoestetica, imageUrl: 'https://i.postimg.cc/rc1kxJPS/vaporizacion-cervical.jpg' },
    { id: 47, name: 'Relleno de Labios Mayores', category: ServiceCategory.Ginecoestetica, imageUrl: 'https://i.postimg.cc/PdrTtwKx/relleno-labios-mayores.jpg' },
    { id: 48, name: 'Aumento de Punto G', category: ServiceCategory.Ginecoestetica, imageUrl: 'https://i.postimg.cc/hc8t4gB3/Aumento-punto-g.png' },
    { id: 49, name: 'Plasma Rico en Plaquetas Vaginal', category: ServiceCategory.Ginecoestetica, imageUrl: 'https://i.postimg.cc/R4mvD8HH/PLASMA.jpg' },
    { id: 50, name: 'Perineoplastia Láser', category: ServiceCategory.Ginecoestetica, imageUrl: 'https://i.postimg.cc/HHXp3HVT/perineoplastia.jpg' },

    // Capilar
    { id: 51, name: 'Mesoterapia Capilar con Vitaminas', category: ServiceCategory.Capilar, imageUrl: 'https://i.postimg.cc/1mNyk1BL/mesoterapia-capilar.jpg' },
    { id: 52, name: 'Mesoterapia Capilar con PRP', category: ServiceCategory.Capilar, imageUrl: 'https://i.postimg.cc/jKPsvKLD/plasma-capilar.jpg' },
    { id: 53, name: 'Alta Frecuencia Capilar', category: ServiceCategory.Capilar, imageUrl: 'https://i.postimg.cc/npfLtr6z/alta-frecuencia-capialr.jpg' },
    
    // Depilacion
    { id: 54, name: 'Depilación Láser Diodo', category: ServiceCategory.Depilacion, imageUrl: 'https://i.postimg.cc/rVtqB2j5/Laser-diodo.jpg' },

    // Bienestar
    { id: 55, name: 'Pellets de Testosterona', category: ServiceCategory.Bienestar, imageUrl: 'https://i.postimg.cc/DFL25Fmt/Pellets.jpg' },
    { id: 56, name: 'Sueroterapia Complex', category: ServiceCategory.Bienestar, imageUrl: 'https://i.postimg.cc/09ywSq9X/Sueroterapia-Complex.png' },
    { id: 57, name: 'Sueroterapia NAD+', category: ServiceCategory.Bienestar, imageUrl: 'https://i.postimg.cc/SmxM9pmv/Sueroterapia-NAD.png' },
    { id: 58, name: 'Consulta Nutricional', category: ServiceCategory.Bienestar, imageUrl: 'https://i.postimg.cc/JRP7JqtD/consulta-nutricional.png' },
    { id: 59, name: 'Programa de Inhibición de Apetito', category: ServiceCategory.Bienestar, imageUrl: 'https://i.postimg.cc/fz0MGQC0/Inhibicion.png' },
];


export const TECHNOLOGIES_DATA: Technology[] = [
    { id: 1, name: 'Bioestimuladores', imageUrl: 'https://i.postimg.cc/D7wXGK7N/Bioestimuladores.jpg' },
    { id: 2, name: 'Endolaser Corporal', imageUrl: 'https://i.postimg.cc/nnhDmtnw/Endolaser-Corporal.png' },
    { id: 3, name: 'Endolifting Facial', imageUrl: 'https://i.postimg.cc/qpv3Kdpb/Endolifting-Facial.png' },
    { id: 4, name: 'Hilos Tensores PDO', imageUrl: 'https://i.postimg.cc/ysPRWNCh/Hilos-Tensores-PDO.png' },
    { id: 5, name: 'Láser Picosecond', imageUrl: 'https://i.postimg.cc/wgVN3BYL/Laser-Picosecond.png' },
    { id: 6, name: 'Profhilo', imageUrl: 'https://i.postimg.cc/Z4cN0qz3/Profhilo.png' },
    { id: 7, name: 'Sueroterapia Complex', imageUrl: 'https://i.postimg.cc/09ywSq9X/Sueroterapia-Complex.png' },
    { id: 8, name: 'Sueroterapia NAD+', imageUrl: 'https://i.postimg.cc/SmxM9pmv/Sueroterapia-NAD.png' },
];

export const TEAM_DATA: TeamMember[] = [
    { id: 1, name: 'Dr. Steele Francisco Mejía López', specialty: 'Director Médico | Medicina Estética, Armonización Facial, Cirugía de Trasplante Capilar y Endolaser', imageUrl: 'https://i.postimg.cc/R4PZymzZ/Dr-Steele-Mejia.jpg', bio: 'Con más de 10 años de experiencia, el Dr. Mejía supervisa y coordina todos los procedimientos, garantizando atención personalizada y de alta calidad. Su enfoque está en proporcionar soluciones estéticas seguras e innovadoras. "Creo firmemente en la medicina estética como una forma de realzar la belleza natural, siempre priorizando la salud y el bienestar de mis pacientes."' },
    { id: 2, name: 'Dra. Rosaina De Los Santos Jiménez', specialty: 'Ginecología, Obstetricia, Colposcopia y Ginecología Estética', imageUrl: 'https://i.postimg.cc/4XmxT0Jw/Dra-Rosaina-de-los-Santos.jpg', bio: 'Especialista con amplia experiencia en procedimientos ginecológicos avanzados. "Mi misión es ofrecer servicios médicos que no solo promuevan la salud femenina, sino que también integren el bienestar estético y el autocuidado, para que cada paciente se sienta cuidada en todas las etapas de su vida."' },
    { id: 3, name: 'Dra. Anyi María Abreu Tavárez', specialty: 'Médico | Salud Femenina, Estética y Antiaging', imageUrl: 'https://i.postimg.cc/TTwp3wc3/Dra-Anyi-Abreu.jpg', bio: 'Doctora en Medicina con formación en ginecología y obstetricia. Su ejercicio profesional integra la salud femenina con un enfoque preventivo, estético y antiaging. "La verdadera estética comienza con la salud, el equilibrio y el cuidado integral de la mujer."' },
    { id: 4, name: 'Dra. Jismel Ramírez', specialty: 'Ginecología Estética y Oncológica | Colposcopia', imageUrl: 'https://i.postimg.cc/3K0N2c6c/Dra-Jismel-Ramirez.jpg', bio: 'Médico especialista que combina su experiencia clínica con un enfoque en ginecología estética, funcional y antiaging, orientado a la prevención y el bienestar íntimo. "Cuidar la salud femenina también es preservar su bienestar, autoestima y calidad de vida."' },
    { id: 5, name: 'Dra. Nathalia Cruz Vásquez', specialty: 'Medico Estético | Antiaging y Armonización Facial y Corporal', imageUrl: 'https://i.postimg.cc/jsn2yFmq/Dra-Nathalia-Cruz.jpg', bio: 'Médico con máster en Medicina Estética, Anti-Aging y Nutrición. Su enfoque combina ciencia, técnica y estética para lograr resultados naturales y seguros. "El antiaging es cuidar hoy lo que deseas conservar mañana.”' },
    { id: 6, name: 'Dra. Katherin Reyes', specialty: 'Doctora en Medicina | Estética Integral y Bienestar', imageUrl: 'https://i.postimg.cc/x0N8L4hY/Dra-Katherine-Reyes.jpg', bio: 'Doctora con experiencia clínica en urgencias y consulta general, enfocada en medicina estética y bienestar integral. Aplica un enfoque preventivo y antiaging. "La estética responsable nace del cuidado médico y el respeto por la naturalidad."' },
    { id: 7, name: 'Dra. Jhanna María Soto Ruiz', specialty: 'Médico | Cirugía Estética, Reconstructiva y Antiaging', imageUrl: 'https://i.postimg.cc/F9kz0Bq6/Dra-Jhanna-Soto.jpg', bio: 'Médico con formación en cirugía general y plástica reconstructiva. Integra técnicas quirúrgicas y no invasivas con un enfoque estético y antiaging. "La estética bien realizada transforma sin perder la esencia de cada persona.”' },
    { id: 8, name: 'Dra. Sorimar Espinal Reyes', specialty: 'Estomatología, Armonización Orofacial y Dolor', imageUrl: 'https://i.postimg.cc/mZBrf2Dc/Dra-Sorimar-Espinal.jpg', bio: 'Profesional apasionada por la estomatología y la armonización facial, especializada en el manejo del dolor orofacial y craneomandibular. "La armonía facial y la salud bucal no solo reflejan belleza, sino también bienestar y calidad de vida."' },
    { id: 9, name: 'Dra. Perla M. Simón Villegas', specialty: 'Doctora en Medicina y Cosmiatra Avanzada', imageUrl: 'https://i.postimg.cc/cxqHhcG8/Dra-Perla-Simon.jpg', bio: 'Profesional comprometida con la salud y el bienestar de sus pacientes. Se ha especializado en procedimientos estéticos no invasivos y en la gestión de personal. "Cada paciente es único, y mi misión es ofrecer un cuidado personalizado, comprometido con su salud y belleza."' },
    { id: 10, name: 'Sarah Priscila Escaño Estrella', specialty: 'Anestesióloga y Médico Estético', imageUrl: 'https://i.postimg.cc/33dxHqKR/Dra-Sarah-Escano.jpg', bio: 'Con más de ocho años de experiencia, su pasión por la estética se refleja en su formación continua y experiencia en tratamientos avanzados de rejuvenecimiento. "Mi objetivo es que cada paciente logre sentirse más seguro y pleno con su apariencia, brindando resultados naturales y personalizados."' },
    { id: 11, name: 'Dra. Anny Frías', specialty: 'Cirujana Plástica, Reconstructiva y Estética', imageUrl: 'https://i.postimg.cc/YtsjGHXg/Dra-Anny-Frias.jpg', bio: 'Con una trayectoria de casi dos décadas dedicada al cuidado integral del paciente. Es miembro activo de SODOCIPRE. "La cirugía y la medicina estética deben practicarse con responsabilidad, ética y un profundo respeto por la salud y la individualidad de cada paciente.”' },
    { id: 12, name: 'Dra. Denisse Marielys Cataño Martínez', specialty: 'Doctora en Medicina – Nutrióloga Clínica', imageUrl: 'https://i.postimg.cc/09BrMstf/Dra-Denisse-Catano.jpg', bio: 'Su ejercicio profesional se distingue por la dedicación, la disciplina y el enfoque integral en la salud del paciente. "La salud comienza con el cuidado consciente del cuerpo y el compromiso diario con el bienestar."' },
    { id: 13, name: 'Dra. Nixaury María Rodríguez Cuevas', specialty: 'Médico General - Cosmiatría Avanzada', imageUrl: 'https://i.postimg.cc/y1qdjTCV/Dra-Niaury-Rodriguez.jpg', bio: 'Su perfil se caracteriza por la vocación de servicio, el compromiso con el aprendizaje continuo y el interés en el área estética y cosmética. "La medicina debe ejercerse con empatía, responsabilidad y un verdadero compromiso con el bienestar del paciente."' },
    { id: 14, name: 'Dra. Dalva Rosmilda Hernández Canela', specialty: 'Dermatología • Medicina Interna • Tricología', imageUrl: 'https://i.postimg.cc/bqBdDh69/Dra-Dalva-Hernandez.jpg', bio: 'Médica especialista en Dermatología y Venereología, con formación en Medicina Interna y enfoque integral en el cuidado de la piel. "Mi compromiso es ofrecer una dermatología basada en la ciencia, con un enfoque humano, ético y personalizado para cada paciente.”' },
    { id: 15, name: 'Dra. Haydely Mena', specialty: 'Medicina Estética • Armonización facial', imageUrl: 'https://i.postimg.cc/5xQy8RGp/Dra-Haydely-Mena.jpg', bio: 'Médica con formación especializada en Medicina Estética, enfocada en el bienestar integral, la armonización facial y el uso de tratamientos innovadores. "Mi objetivo es realzar la belleza natural de cada paciente, priorizando la seguridad, la ética médica y resultados que armonicen con su esencia."' },
];


export const TESTIMONIALS_DATA: Testimonial[] = [
    { id: 1, quote: 'Desde que llegué a Be Aesthetic, me sentí acogida y valorada. El equipo fue increíblemente profesional y atento, y me explicaron cada paso del tratamiento. Noté cambios en mi confianza desde la primera sesión. ¡Totalmente recomendable!', author: 'María L.' },
    { id: 2, quote: 'La atención al cliente en Be Aesthetic es excepcional. Desde la primera consulta, el equipo se tomó el tiempo para entender mis objetivos y preocupaciones. Los resultados superaron mis expectativas, y estoy encantada con la transformación.', author: 'Ana G.' },
    { id: 3, quote: 'Buscaba un lugar que ofreciera un enfoque integral y lo encontré en Be Aesthetic. La combinación de nutrición y estética me ha ayudado a mejorar no solo mi apariencia, sino también mi salud general. ¡Un gran equipo!', author: 'Fernando S.' },
    { id: 4, quote: 'Visitar Be Aesthetic fue una de las mejores decisiones que he tomado. Me ofrecieron tratamientos de vanguardia y me hicieron sentir cómodo en todo momento. El ambiente es relajante y el personal es muy amable. ¡Definitivamente volveré!', author: 'Carla M.' },
];

export const LOCATIONS_DATA: Location[] = [
    { id: 'puntacana', name: 'Punta Cana', address: 'Av. Alemania esq. c. Cuba, Los Corales, Bávaro.', phone: '+1 (829) 478-3262', mapsLink: 'https://maps.app.goo.gl/jdKc6MvZkUywZzTeA' },
    { id: 'puertoplata', name: 'Puerto Plata', address: 'Dirección de Puerto Plata aquí.', phone: '+1 (809) 268-8948', mapsLink: 'https://maps.app.goo.gl/1cinubz2LksN43Tz6' },
    { id: 'santiago', name: 'Santiago', address: 'Av. Miraflores #30, Los Alamos.', phone: '+1 (829) 285-9105', mapsLink: 'https://maps.app.goo.gl/K24g5JqbwHjka5Jm6' },
    { id: 'santodomingo', name: 'Santo Domingo', address: 'C/ Lic. Carlos Sanchez #15 esq. Av. Tiradentes, Naco.', phone: '+1 (809) 639-2490', mapsLink: 'https://maps.app.goo.gl/hFKAZN8LH4g4Ev6m6' },
];
