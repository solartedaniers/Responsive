'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Bell, Search, Plus, ThumbsUp, Users, Settings, LogOut, ChevronLeft } from 'lucide-react';

export default function NetflixCard() {
  const [activeTab, setActiveTab] = useState('browse');

  const parties = [
    { name: 'Cadaver', subtitle: 'Horror, Norteña', members: 4 },
    { name: 'Bladenrunner 2049', subtitle: 'Sci-fi, Thriller', members: 3 },
    { name: 'Monsters Inc.', subtitle: 'Short, sim, com, inc', members: 4 },
    { name: 'Friends', subtitle: 'We sung it alright', members: 5 }
  ];

  const continueWatching = [
    { title: 'Haunting of Hill House', progress: 65 },
    { title: 'Ratched', progress: 40 },
    { title: 'El Camino', progress: 80 },
    { title: 'Stranger Things', progress: 55 }
  ];

  const sidebarFriends = [
    { name: 'User 1', online: true },
    { name: 'User 2', online: true },
    { name: 'User 3', online: false },
    { name: 'User 4', online: true },
    { name: 'User 5', online: false },
    { name: 'User 6', online: true },
    { name: 'User 7', online: false },
    { name: 'User 8', online: true }
  ];

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <section className="flex h-screen overflow-hidden">
        
        {/* Left Sidebar */}
        <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 p-6">
          <h1 className="text-red-600 text-2xl font-bold mb-8">Netflix.</h1>
          
          <nav className="flex-1 space-y-1">
            <span className="text-xs text-gray-400 dark:text-gray-500 uppercase mb-2 block">Menu</span>
            
            <button 
              onClick={() => setActiveTab('browse')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                activeTab === 'browse' 
                  ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <Search className="w-5 h-5" />
              <span>Browse</span>
            </button>
            
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <ThumbsUp className="w-5 h-5" />
              <span>Watchlist</span>
            </button>
            
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <Users className="w-5 h-5" />
              <span>Coming soon</span>
            </button>
            
            <span className="text-xs text-gray-400 dark:text-gray-500 uppercase mb-2 block mt-6">Social</span>
            
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <Users className="w-5 h-5" />
              <span>Friends</span>
            </button>
            
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <Users className="w-5 h-5" />
              <span>Parties</span>
            </button>
            
            <span className="text-xs text-gray-400 dark:text-gray-500 uppercase mb-2 block mt-6">General</span>
            
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </button>
            
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <LogOut className="w-5 h-5" />
              <span>Log out</span>
            </button>
          </nav>
          
          <section className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-800">
            <span className="bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-full w-16 h-16 flex items-center justify-center text-2xl mb-3">
              👤
            </span>
            <h3 className="font-semibold">Popcorn Addict</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">13th viewing films</p>
            <button className="mt-3 w-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 rounded-lg text-sm transition-colors">
              View challenges
            </button>
          </section>
        </aside>

        {/* Main Content */}
        <section className="flex-1 overflow-y-auto lg:overflow-hidden">
          <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between sticky top-0 z-10">
            <section className="flex items-center gap-4">
              <button className="lg:hidden">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <span className="lg:hidden text-red-600 text-xl font-bold">Netflix.</span>
            </section>
            
            <span className="hidden sm:flex items-center gap-2 flex-1 max-w-md mx-auto bg-gray-100 dark:bg-gray-800 rounded-full px-4 py-2">
              <Search className="w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-transparent border-none outline-none flex-1 text-sm"
              />
            </span>
            
            <section className="flex items-center gap-3">
              <button className="relative">
                <Bell className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-red-500"></span>
            </section>
          </header>

          <section className="p-4 sm:p-6 lg:p-8 space-y-6 lg:h-[calc(100vh-73px)] lg:overflow-y-auto">
            {/* Hero Card */}
            <article className="relative rounded-2xl overflow-hidden h-64 sm:h-80 lg:h-96 group">
              <Image 
                src="https://i.pinimg.com/originals/72/09/58/7209586de925ebbf5ab6cf8335f34d7d.jpg"
                alt="The Witcher"
                width={1200}
                height={800}
                className="w-full h-full object-cover"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></span>
              
              <section className="absolute top-4 left-4 flex items-center gap-2">
                <span className="bg-red-600 text-white px-3 py-1 rounded text-xs font-semibold">TOP 7 episodes</span>
                <span className="flex items-center gap-1">
                  <span className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm"></span>
                  <span className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm"></span>
                  <span className="text-white text-xs">+1 friends are watching</span>
                </span>
              </section>
              
              <section className="absolute bottom-6 left-6 right-6">
                <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">The Witcher</h2>
                <p className="text-gray-300 text-sm sm:text-base mb-4">8+1 friends - 3 seasons</p>
                <section className="flex gap-3">
                  <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2">
                    <span>▶</span> Watch
                  </button>
                  <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-lg transition-colors">
                    <Plus className="w-5 h-5" />
                  </button>
                  <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-lg transition-colors">
                    ℹ️
                  </button>
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors ml-auto">
                    🎮
                  </button>
                </section>
              </section>
            </article>

            {/* Parties Section */}
            <section>
              <header className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Parties</h3>
                <span className="w-16 h-1 bg-blue-500 rounded"></span>
              </header>
              
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {parties.map((party, idx) => (
                  <article key={idx} className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow">
                    <span className="flex items-center gap-2 mb-3">
                      {[...Array(party.members)].map((_, i) => (
                        <span key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500"></span>
                      ))}
                    </span>
                    <h4 className="font-semibold mb-1">{party.name}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{party.subtitle}</p>
                  </article>
                ))}
              </section>
            </section>

            {/* Continue Watching */}
            <section>
              <h3 className="text-xl font-semibold mb-4">Continue watching</h3>
              
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {continueWatching.map((item, idx) => (
                  <article key={idx} className="group cursor-pointer">
                    <span className="relative rounded-lg overflow-hidden block mb-2 aspect-video bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-800">
                      <span className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">▶</span>
                      </span>
                      <span className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
                        <span className="h-full bg-red-600 block" style={{ width: `${item.progress}%` }}></span>
                      </span>
                    </span>
                    <h4 className="font-medium text-sm">{item.title}</h4>
                  </article>
                ))}
              </section>
            </section>
          </section>
        </section>

        {/* Right Sidebar (mobile) */}
        <aside className="fixed right-0 top-0 h-screen w-16 lg:hidden bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 flex flex-col items-center py-4 gap-3 z-20 overflow-y-auto">
          <button className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white hover:bg-red-700 transition-colors">
            <Plus className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white hover:bg-green-700 transition-colors">
            <ThumbsUp className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
            <Users className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white hover:bg-purple-700 transition-colors">
            🎮
          </button>
          
          <span className="w-8 h-px bg-gray-200 dark:bg-gray-800 my-2"></span>
          
          {sidebarFriends.map((friend, idx) => (
            <span key={idx} className="relative">
              <span className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700 block"></span>
              {friend.online && (
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-900"></span>
              )}
            </span>
          ))}
        </aside>
      </section>
    </main>
  );
}
