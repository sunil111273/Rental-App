import React from 'react';
import { Rental } from '../types';

interface RentalCardProps {
  rental: Rental;
}

export const RentalCard: React.FC<RentalCardProps> = ({ rental }) => {
  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 overflow-hidden transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={rental.imageUrl} 
          alt={rental.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4">
          <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full text-slate-400 hover:text-red-500 shadow-sm transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="px-3 py-1 bg-indigo-600/90 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-lg">
            {rental.type}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-slate-900 line-clamp-1">{rental.title}</h3>
          <span className="text-lg font-bold text-indigo-600">${rental.price.toLocaleString()}<span className="text-sm text-slate-400 font-normal">/mo</span></span>
        </div>
        
        <p className="text-slate-500 text-sm mb-4 flex items-center">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {rental.location}
        </p>
        
        <div className="flex items-center gap-4 text-slate-600 text-sm mb-6 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-1">
            <span className="font-semibold">{rental.beds}</span> Beds
          </div>
          <div className="flex items-center gap-1">
            <span className="font-semibold">{rental.baths}</span> Baths
          </div>
          <div className="flex items-center gap-1">
            <span className="font-semibold">{rental.sqft}</span> sqft
          </div>
        </div>

        <button className="w-full py-3 px-4 bg-slate-50 hover:bg-slate-100 text-slate-900 font-medium rounded-xl transition-colors border border-slate-200">
          View Details
        </button>
      </div>
    </div>
  );
};