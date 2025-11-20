import React from 'react';
import { ViewState } from '../types';

interface HeroProps {
  onAction: (view: ViewState) => void;
}

export const Hero: React.FC<HeroProps> = ({ onAction }) => {
  return (
    <div className="relative bg-slate-900 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-40"
          src="https://picsum.photos/id/15/1920/1080"
          alt="Modern home interior"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/10 via-slate-900/50 to-slate-900"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-48">
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
          Find a place you'll <br className="hidden md:block" />
          <span className="text-indigo-400">love to live in.</span>
        </h1>
        <p className="mt-4 text-xl text-slate-300 max-w-2xl mb-10">
          Discover verified rentals, explore detailed neighborhood insights with our AI Scout, and find your perfect home faster.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => onAction(ViewState.LISTINGS)}
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/30 transition-all transform hover:-translate-y-1"
          >
            Browse Listings
          </button>
          <button 
            onClick={() => onAction(ViewState.SCOUT)}
            className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Ask AI Scout
          </button>
        </div>
      </div>
    </div>
  );
};