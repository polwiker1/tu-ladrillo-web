
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
        style={{ 
          backgroundImage: 'linear-gradient(rgba(44, 62, 80, 0.6), rgba(44, 62, 80, 0.4)), url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1440")' 
        }}
      ></div>
      
      <div className="relative z-10 text-center text-white px-6 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
          El Futuro de la <span className="text-[#3498db]">Inversión</span> Inmobiliaria
        </h1>
        <p className="text-xl md:text-2xl mb-10 opacity-90 font-light max-w-2xl mx-auto">
          Descubre propiedades exclusivas y gestiona tus activos mediante tecnología Web3 de vanguardia.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-[#3498db] hover:bg-[#2980b9] text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg">
            Explorar Catálogo
          </button>
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all">
            Tokeniza tu Activo
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
};
