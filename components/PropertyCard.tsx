
import React from 'react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-[#3498db] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            {property.type}
          </span>
        </div>
        {property.featured && (
          <div className="absolute top-4 right-4">
            <span className="bg-amber-400 text-amber-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Destacada
            </span>
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-[#2c3e50] mb-1">${property.price.toLocaleString()}</h3>
        <h4 className="text-lg font-semibold text-gray-800 mb-2">{property.title}</h4>
        <p className="text-sm text-gray-500 mb-4 flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
          {property.location}
        </p>
        
        <div className="flex items-center justify-between border-t pt-4 text-gray-600">
          <div className="flex items-center gap-1">
            <span className="font-bold">{property.beds}</span>
            <span className="text-xs uppercase font-medium">Camas</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="font-bold">{property.baths}</span>
            <span className="text-xs uppercase font-medium">Baños</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="font-bold">{property.sqft}</span>
            <span className="text-xs uppercase font-medium">Sqft</span>
          </div>
        </div>

        <button className="w-full mt-6 bg-gray-50 hover:bg-[#3498db] hover:text-white text-gray-700 py-3 rounded-xl font-bold transition-all border border-gray-200">
          Ver Detalles
        </button>
      </div>
    </div>
  );
};
