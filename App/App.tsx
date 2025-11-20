import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { RentalCard } from './components/RentalCard';
import { SmartScout } from './components/SmartScout';
import { MOCK_RENTALS } from './constants';
import { ViewState } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.HOME:
        return (
          <div className="animate-fadeIn">
            <Hero onAction={setCurrentView} />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">Featured Listings</h2>
                  <p className="mt-2 text-slate-500">Handpicked homes just for you.</p>
                </div>
                <button 
                  onClick={() => setCurrentView(ViewState.LISTINGS)}
                  className="text-indigo-600 font-semibold hover:text-indigo-800 flex items-center"
                >
                  View All <span className="ml-1">&rarr;</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {MOCK_RENTALS.filter(r => r.isFeatured).slice(0, 3).map(rental => (
                  <RentalCard key={rental.id} rental={rental} />
                ))}
              </div>
            </div>
            
            {/* Feature Section */}
            <div className="bg-slate-900 text-white py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                   <div>
                     <h2 className="text-3xl font-bold mb-6">Not sure where to look?</h2>
                     <p className="text-slate-300 text-lg mb-8">
                       Our new Smart Scout feature, powered by Gemini and Google Maps, helps you explore neighborhoods virtually. 
                       Find out which areas have the best schools, coffee shops, or commute times before you schedule a tour.
                     </p>
                     <button 
                      onClick={() => setCurrentView(ViewState.SCOUT)}
                      className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 rounded-lg font-semibold transition-colors"
                     >
                       Try Smart Scout
                     </button>
                   </div>
                   <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-2xl bg-slate-800 border border-slate-700 flex items-center justify-center">
                      <div className="text-center p-6">
                        <div className="w-16 h-16 bg-indigo-600/20 text-indigo-400 rounded-full flex items-center justify-center mx-auto mb-4">
                          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0121 18.382V7.618a1 1 0 01-1.447-.894L15 7m0 13V7" />
                          </svg>
                        </div>
                        <p className="font-medium text-lg">Interactive Maps & Local Insights</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        );

      case ViewState.LISTINGS:
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
              <h2 className="text-2xl font-bold text-slate-900">All Available Rentals</h2>
              <div className="flex gap-2">
                <select className="px-4 py-2 border border-slate-200 rounded-lg bg-white text-sm focus:outline-none focus:border-indigo-500">
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                </select>
                <button className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-100">
                  Filters
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {MOCK_RENTALS.map(rental => (
                <RentalCard key={rental.id} rental={rental} />
              ))}
            </div>
          </div>
        );

      case ViewState.SCOUT:
        return (
          <div className="bg-slate-50 min-h-[calc(100vh-64px)] animate-fadeIn">
            <SmartScout />
          </div>
        );

      case ViewState.SAVED:
        return (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center animate-fadeIn">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">No saved listings yet</h2>
            <p className="text-slate-500 mb-8">Start exploring to find your dream home.</p>
            <button 
              onClick={() => setCurrentView(ViewState.LISTINGS)}
              className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Browse Listings
            </button>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation currentView={currentView} onChangeView={setCurrentView} />
      <main>
        {renderContent()}
      </main>
      
      <footer className="bg-white border-t border-slate-200 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
             <span className="text-xl font-bold text-slate-900 tracking-tight">Haven</span>
             <p className="text-slate-500 text-sm mt-1">&copy; 2024 Haven Rentals. All rights reserved.</p>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-slate-400 hover:text-indigo-600">Privacy</a>
            <a href="#" className="text-slate-400 hover:text-indigo-600">Terms</a>
            <a href="#" className="text-slate-400 hover:text-indigo-600">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;