'use client';

import React from 'react';

const musicServices = [
  { 
    id: 1, name: 'Spotify', action: 'Play', 
    svg: <svg className="w-5 h-5" fill="#1DB954" viewBox="0 0 24 24"><path d="M12 0C5.377 0 0 5.377 0 12s5.377 12 12 12 12-5.377 12-12S18.623 0 12 0zm5.414 17.29a.75.75 0 0 1-1.06.033c-2.902-2.167-6.559-2.656-10.849-1.454a.75.75 0 0 1-.365-1.456c4.665-1.306 8.766-.763 12.062 1.696a.75.75 0 0 1 .212 1.181zM19.1 14.39a.937.937 0 0 1-1.325.127c-3.32-2.39-8.384-3.08-12.28-1.684a.937.937 0 0 1-1.258-1.258c4.37-1.572 10.05-1.745 13.987 1.09a.937.937 0 0 1 .596 1.725zM20.245 11.21a1.125 1.125 0 0 1-1.587.15c-3.79-2.836-9.56-3.1-14.04-1.697a1.125 1.125 0 0 1-.653-2.147c4.95-1.527 11.36-1.202 15.757 2.083a1.125 1.125 0 0 1 .483 1.61z" /></svg> 
  },
  { 
    id: 2, name: 'YouTube', action: 'Watch', 
    svg: <svg className="w-5 h-5" fill="#FF0000" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.455 12 20.455 12 20.455s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg> 
  },
  { 
    id: 3, name: 'Apple Music', action: 'Play', 
    svg: <svg className="w-5 h-5" fill="#FA243C" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm1.785 17.584c-.454.524-1.07.828-1.745.828-.352 0-.686-.076-1.002-.228-.314-.152-.596-.363-.842-.635-.454-.525-.713-1.226-.713-1.996 0-.395.076-.79.228-1.182.152-.39.38-.76.685-1.104.286-.334.647-.61 1.075-.828.428-.218.913-.324 1.455-.324.333 0 .665.057.99.171.323.114.618.275.885.485.02-.38.038-.76.038-1.142 0-1.142-.266-2.017-.8-2.626-.533-.61-1.294-.914-2.284-.914-1.104 0-1.97.352-2.607 1.057-.638.704-.952 1.694-.952 2.97s.314 2.274.942 2.97c.63.695 1.485 1.047 2.56 1.047.857 0 1.57-.266 2.142-.8l.38.381.762-.762z" /></svg> 
  },
  { 
    id: 4, name: 'Amazon Music', action: 'Play', 
    svg: <svg className="w-5 h-5" fill="#00A8E1" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.5 16.5c-2.5 1.5-6.5 2-9-1-.5-.5-1-1.5-1-2.5 0-1 1-2 2-2 1 0 1.5.5 2.5.5 1 0 2.5-.5 3.5-.5 1 0 2 .5 2.5 1.5.5 1 0 2.5-1.5 3.5z" /></svg> 
  },
  { 
    id: 5, name: 'Artist Store', action: 'Order', 
    svg: <svg className="w-5 h-5" fill="#8a5b4f" viewBox="0 0 24 24"><path d="M20 7h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v3H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zM10 4h4v3h-4V4zm10 16H4V9h16v11z" /></svg> 
  },
  { 
    id: 6, name: 'Vinyl', action: 'Pre-order', 
    svg: <svg className="w-5 h-5" fill="#3f3f46" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm0-12c-2.209 0-4 1.791-4 4s1.791 4 4 4 4-1.791 4-4-1.791-4-4-4zm0 6c-1.104 0-2-.896-2-2s.896-2 2-2 2 .896 2 2-.896 2-2 2z" /></svg> 
  },
  { 
    id: 7, name: 'YouTube Music', action: 'Play', 
    svg: <svg className="w-5 h-5" fill="#FF0000" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-2-12l8 4-8 4V8z" /></svg> 
  },
  { 
    id: 8, name: 'SoundCloud', action: 'Play', 
    svg: <svg className="w-5 h-5" fill="#FF5500" viewBox="0 0 24 24"><path d="M12 20.35h12v-6.32c0-2.82-2.28-5.11-5.1-5.11-.26 0-.52.02-.78.06-1.07-3.23-4.14-5.59-7.79-5.59-4.52 0-8.19 3.67-8.19 8.19 0 .16.01.32.02.48C.63 12.18 0 13.1 0 14.15c0 2.22 1.8 4.02 4.02 4.02h7.98z" /></svg> 
  },
  { 
    id: 9, name: 'iTunes', action: 'Download', 
    svg: <svg className="w-5 h-5" fill="#D56DFB" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm4-9h-8v2h8v-2z" /></svg> 
  },
];

export default function MusicReleasePage() {
  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center p-6 font-sans">
      
      {/* Blurred Background Layer */}
      <div className="fixed inset-0 z-0 bg-zinc-100/50 blur-sm" />
      
      {/* Content Container */}
      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        
        {/* Album Art */}
        <div className="w-44 h-44 rounded-2xl overflow-hidden shadow-xl mb-6">
          <img src="/jashan.webp" alt="Album Cover" className="w-full h-full object-cover" />
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-xl font-bold text-zinc-900">Jashan Kalrra</h1>
          <p className="text-lg font-semibold text-zinc-800">P-POP CULTURE</p>
        </div>

        {/* Services List */}
        <div className="w-full max-w-[300px] bg-white/80  shadow-lg p-2 overflow-hidden">
          {musicServices.map((service) => (
            <a 
              key={service.id}
              href="#"
              className="flex items-center justify-between p-3 hover:bg-zinc-100 transition-colors border-b border-zinc-100 last:border-0"
            >
              <div className="flex items-center gap-3 text-zinc-700">
                {service.svg}
                <span className="font-semibold text-sm">{service.name}</span>
              </div>
              <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-zinc-100 text-zinc-500 rounded-full">
                {service.action}
              </span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}