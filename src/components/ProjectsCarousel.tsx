import React, { useRef } from 'react';

const PROJECTS = [
    {
        title: 'E-Commerce con chat bot integrado',
        description: 'E-commerce con chat bot integrado, realizado con Laravel, PHP, SQL server y OpenAI para la interactividad con el cliente y vendedor, aplicando funciones como ver conteo de productos, stock bajos, envio de alertas y chatbot para responder preguntas del cliente.',
        image: 'https://camiloaguirre.netlify.app/images/project_ecommerce_home.webp',
        tags: ['Laravel', 'PHP', 'SQL server', 'OpenAI'],
        date: '2025-10-20',
        link: 'https://github.com/neversteven/e-Comerce/tree/main/laravel_e-comerce-main/laravel_e-comerce-main'
    },
    {
        title: 'Project Delta - Social Media Bot',
        description: 'aplicación sencilla desarrollada con HTML, CSS y JavaScript que permite ingresar una lista de participantes y realizar un sorteo aleatorio para elegir un amigo secreto. Incluye validación para aceptar solo nombres válidos y evitar duplicados, ofreciendo una interfaz simple y fácil de usar.',
        image: 'https://mir-s3-cdn-cf.behance.net/projects/404/37b666163265281.Y3JvcCw4NTAsNjY0LDAsOTI.jpg',
        tags: ['HTML', 'CSS', 'JavaScript'],
        date: '2025-09-01',
        link: 'https://github.com/neversteven/Juego-del-Amigo-Secreto.git'
    },
    {
        title: 'Pagina web de Carnivoros',
        description: 'Pagina web de Carnivoros, realizado con Tailwind, HTML y JavaScript, Landing page con diseño responsive y funcionalidades para el usuario.',
        image: '/image.png',
        tags: ['Tailwind', 'HTML', 'JavaScript'],
        date: '2025-08-15',
        link: 'https://coruscating-beijinho-7a7945.netlify.app'
    }
];

export default function ProjectsCarousel() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = 400; // Adjust based on card width
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    return (
        <div className="relative group">
            {/* Navigation Buttons */}
            <button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label="Scroll left"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
            </button>

            <button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label="Scroll right"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
            </button>

            {/* Carousel Container */}
            <div
                ref={scrollRef}
                className="flex overflow-x-auto snap-x snap-mandatory gap-6 p-4 pb-8 scrollbar-hide"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {PROJECTS.map((project, index) => (
                    <div key={index} className="flex-none w-full md:w-[400px] snap-center flex flex-col overflow-hidden rounded-lg border border-white/10 bg-white/5 transition-transform duration-300 hover:-translate-y-1">
                        <img className="h-48 w-full object-cover" src={project.image} alt={project.title} />
                        <div className="flex flex-col gap-3 p-6 h-full">
                            <div className="flex justify-between items-start">
                                <h3 className="text-lg font-bold text-white">{project.title}</h3>
                                <span className="text-xs text-gray-400 whitespace-nowrap ml-2">{project.date}</span>
                            </div>
                            <p className="text-base text-[#A0AEC0] flex-grow">{project.description}</p>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {project.tags.map(tag => (
                                    <span key={tag} className="rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary">{tag}</span>
                                ))}
                            </div>
                            <div className="mt-4 flex items-center gap-4 text-white">

                                <a className="flex items-center gap-1 transition-colors hover:text-primary" href={project.link} target="_blank" rel="noopener noreferrer"><span className="material-symbols-outlined text-lg">code</span> Source</a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
