
import React from 'react';

interface Web3ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: () => void;
}

export const Web3Modal: React.FC<Web3ModalProps> = ({ isOpen, onClose, onConnect }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      <div className="relative bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Acceso Web3</h2>
          <p className="text-gray-500 mb-8">Conecta tu wallet MetaMask para acceder a tus tokens de utilidad TLW y beneficios exclusivos.</p>
          
          <button 
            onClick={onConnect}
            className="w-full web3-gradient text-white py-4 rounded-2xl font-bold text-lg mb-4 hover:opacity-90 transition-opacity flex items-center justify-center gap-3 shadow-lg shadow-indigo-200"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Logo.svg" className="w-6 h-6" alt="MetaMask" />
            Conectar MetaMask
          </button>
          
          <div className="bg-slate-50 rounded-2xl p-6 text-left border border-slate-100">
            <h4 className="text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">Beneficios TLW Tokens</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-indigo-500">✓</span>
                Descuentos exclusivos en gastos de gestión
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-500">✓</span>
                Acceso prioritario a nuevos lanzamientos
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-500">✓</span>
                Participación en votaciones de la comunidad
              </li>
            </ul>
          </div>
          
          <button 
            onClick={onClose}
            className="mt-6 text-sm text-gray-400 font-medium hover:text-gray-600"
          >
            Quizás más tarde
          </button>
        </div>
      </div>
    </div>
  );
};
