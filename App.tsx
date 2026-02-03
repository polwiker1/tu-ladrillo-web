
import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PropertyCard } from './components/PropertyCard';
import { Web3Modal } from './components/Web3Modal';
import { AIAssistant } from './components/AIAssistant';
import { PROPERTIES } from './constants';
import { Web3State } from './types';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [web3, setWeb3] = useState<Web3State>({
    isConnected: false,
    address: null,
    balance: 0,
    tokenName: 'TLW'
  });

  const handleConnect = () => {
    // Simulate connection
    setWeb3({
      isConnected: true,
      address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
      balance: 1250,
      tokenName: 'TLW'
    });
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        web3={web3} 
        onConnect={() => setIsModalOpen(true)} 
      />

      <main className="flex-grow">
        <Hero />

        {/* Property Grid */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-2">Propiedades Premium</h2>
              <p className="text-slate-500 max-w-lg">
                Selección exclusiva de inmuebles de alta calidad, listos para tu próxima inversión o nuevo hogar.
              </p>
            </div>
            <button className="text-[#3498db] font-bold hover:underline flex items-center gap-2">
              Ver todas
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROPERTIES.map(prop => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-slate-900 text-white py-24 px-6 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-[#3498db]/10 blur-[100px] pointer-events-none"></div>
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">¿Por qué Tu Ladrillo Web?</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Combinamos la seguridad del sector inmobiliario tradicional con la agilidad de la economía digital.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-colors">
                <div className="w-14 h-14 bg-[#3498db] rounded-2xl flex items-center justify-center text-2xl mb-6">🏢</div>
                <h3 className="text-xl font-bold mb-4">Activos Curados</h3>
                <p className="text-slate-400 leading-relaxed">
                  Solo listamos propiedades que han superado un riguroso proceso de auditoría legal y estructural.
                </p>
              </div>
              <div className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-colors">
                <div className="w-14 h-14 bg-indigo-500 rounded-2xl flex items-center justify-center text-2xl mb-6">🔗</div>
                <h3 className="text-xl font-bold mb-4">Tokenización Real</h3>
                <p className="text-slate-400 leading-relaxed">
                  Participa en la propiedad fraccionada y recibe rendimientos directamente en tu wallet digital.
                </p>
              </div>
              <div className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-colors">
                <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center text-2xl mb-6">🛡️</div>
                <h3 className="text-xl font-bold mb-4">Seguridad Jurídica</h3>
                <p className="text-slate-400 leading-relaxed">
                  Todo el proceso está respaldado por contratos inteligentes auditados y registros legales tradicionales.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6 text-center">
          <div className="max-w-4xl mx-auto bg-slate-50 border border-slate-100 p-16 rounded-[40px]">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">¿Listo para el siguiente nivel?</h2>
            <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto">
              Únete a miles de inversores que ya están transformando su patrimonio mediante activos inmobiliarios digitales.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-xl shadow-indigo-100 transition-all"
              >
                Empezar Ahora
              </button>
              <button className="bg-white border border-slate-200 text-slate-700 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">
                Hablar con un Experto
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#3498db] rounded flex items-center justify-center text-white font-bold">L</div>
            <span className="font-bold text-xl text-[#2c3e50]">Tu Ladrillo Web</span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2025 Tu Ladrillo Web S.L. Todos los derechos reservados. Real Estate meets Web3.
          </p>
          <div className="flex gap-6 text-slate-400 hover:text-slate-600 transition-colors">
            <a href="#" className="hover:text-[#3498db]">Twitter</a>
            <a href="#" className="hover:text-[#3498db]">Discord</a>
            <a href="#" className="hover:text-[#3498db]">LinkedIn</a>
          </div>
        </div>
      </footer>

      <Web3Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onConnect={handleConnect} 
      />
      
      <AIAssistant />
    </div>
  );
};

export default App;
