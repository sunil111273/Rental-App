import React, { useState, useRef, useEffect } from 'react';
import { scoutNeighborhood } from '../services/geminiService';
import { ChatMessage, GroundingChunk } from '../types';
import ReactMarkdown from 'react-markdown';

export const SmartScout: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Hi! I\'m Scout. I can help you explore neighborhoods, find local amenities like parks or gyms, and check commute vibes. Where are you thinking of moving?',
      timestamp: Date.now()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [location, setLocation] = useState<GeolocationCoordinates | undefined>(undefined);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => setLocation(position.coords),
        (error) => console.log('Geolocation permission denied or error:', error)
      );
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const response = await scoutNeighborhood(userMsg.text, messages, location);
    
    setMessages(prev => [...prev, response]);
    setIsLoading(false);
  };

  const renderGrounding = (metadata: ChatMessage['groundingMetadata']) => {
    if (!metadata?.groundingChunks || metadata.groundingChunks.length === 0) return null;

    // Filter for maps chunks only for this specific visualization
    const mapChunks = metadata.groundingChunks.filter(c => c.maps);

    if (mapChunks.length === 0) return null;

    return (
      <div className="mt-4 flex flex-col gap-2">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Places Found via Google Maps</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {mapChunks.map((chunk, idx) => (
             <a 
               key={idx} 
               href={chunk.maps?.uri} 
               target="_blank" 
               rel="noreferrer"
               className="flex items-start p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors group"
             >
               <div className="mt-1 min-w-[24px] h-6 flex items-center justify-center bg-red-100 text-red-600 rounded-full mr-3">
                 <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                 </svg>
               </div>
               <div>
                 <h4 className="text-sm font-medium text-slate-900 group-hover:text-indigo-600">{chunk.maps?.title}</h4>
                 {/* Simple generic address placeholder if actual address isn't in chunk explicitly for privacy/simplicity in this demo format */}
                 <p className="text-xs text-slate-500 mt-0.5">View on Google Maps &rarr;</p>
               </div>
             </a>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="h-[calc(100vh-64px)] bg-slate-50 flex flex-col max-w-5xl mx-auto shadow-2xl border-x border-slate-200">
      {/* Header */}
      <div className="bg-white p-6 border-b border-slate-200 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Scout Neighborhood Guide
          </h2>
          <p className="text-sm text-slate-500 mt-1">Powered by Gemini 2.5 & Google Maps</p>
        </div>
        {location && (
          <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md font-medium">
            Local Context Active
          </span>
        )}
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-slate-50/50">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] md:max-w-[75%] rounded-2xl p-5 shadow-sm ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-br-none' 
                : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
            }`}>
              {msg.role === 'model' && (
                <div className="flex items-center gap-2 mb-2 opacity-50">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="text-xs font-bold uppercase tracking-wider">Scout</span>
                </div>
              )}
              
              <div className={`prose prose-sm max-w-none ${msg.role === 'user' ? 'text-indigo-50' : 'text-slate-600'}`}>
                 <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>

              {msg.groundingMetadata && renderGrounding(msg.groundingMetadata)}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
        
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-white p-4 rounded-2xl rounded-bl-none border border-slate-200 shadow-sm">
               <div className="flex items-center gap-1">
                 <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                 <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                 <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
               </div>
             </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-200">
        <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about neighborhoods, parks, or where the best coffee shops are..."
            className="w-full pl-4 pr-12 py-4 bg-slate-100 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-0 rounded-xl transition-all"
            disabled={isLoading}
          />
          <button 
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
        <p className="text-center text-xs text-slate-400 mt-3">
          AI can make mistakes. Please verify information independently.
        </p>
      </div>
    </div>
  );
};