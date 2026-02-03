
import React from 'react';
import { Web3State } from '../types';

interface HeaderProps {
  web3: Web3State;
  onConnect: () => void;
}

export const Header: React.FC<HeaderProps> = ({ web3, onConnect }) => {
  return (
    <header className="sticky top-0 z-50 glass-morphism py-4 px-6 border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#3498db] rounded-lg flex items-center justify-center text-white font-bold text-xl">
            L
          </div>
          <span className="font-bold text-xl text-[#2c3e50] hidden md:inline">Tu Ladrillo Web</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#" className="hover:text-[#3498db] transition-colors">Propiedades</a>
          <a href="#" className="hover:text-[#3498db] transition-colors">Tokenización</a>
          <a href="#" className="hover:text-[#3498db] transition-colors">Nosotros</a>
          <a href="#" className="hover:text-[#3498db] transition-colors">Invertir</a>
        </nav>

        <div className="flex items-center gap-4">
          {web3.isConnected ? (
            <div className="flex items-center gap-3 bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm font-semibold text-indigo-700">
                {web3.balance.toLocaleString()} {web3.tokenName}
              </span>
              <span className="text-xs text-indigo-400 font-mono">
                {web3.address?.slice(0, 6)}...{web3.address?.slice(-4)}
              </span>
            </div>
          ) : (
            <button 
              onClick={onConnect}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-md shadow-indigo-200"
            >
              Conectar Wallet
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
