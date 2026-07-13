import React, { useState } from 'react';
import { Page } from '../types';
import { Anchor, Calendar, Info, MapPin, Menu as MenuIcon, Phone, UtensilsCrossed, X } from 'lucide-react';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home' as Page, label: 'ホーム', icon: Anchor },
    { id: 'concept' as Page, label: 'こだわり', icon: Info },
    { id: 'menu' as Page, label: 'お品書き', icon: UtensilsCrossed },
    { id: 'access' as Page, label: 'アクセス', icon: MapPin },
    { id: 'reservation' as Page, label: 'ご予約', icon: Calendar },
  ];

  const handleNavClick = (pageId: Page) => {
    setCurrentPage(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-navy-950/95 backdrop-blur-md border-b border-gold-500/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand Name */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="p-2.5 bg-gradient-to-br from-navy-800 to-navy-950 border border-gold-500/40 rounded-full group-hover:border-gold-400 transition-colors">
              {/* Custom Wave/Anchor style icon */}
              <Anchor className="h-6 w-6 text-gold-400 group-hover:text-gold-300 transition-colors" />
            </div>
            <div>
              <span className="font-serif text-lg tracking-widest text-gold-400 group-hover:text-gold-300 transition-colors block leading-none font-bold">
                牡蠣居酒屋 ゆかり
              </span>
              <span className="text-[9px] tracking-[0.2em] text-gray-400 block mt-1 uppercase font-mono font-medium">
                Oyster Izakaya Yukari
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex space-x-1 lg:space-x-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium tracking-wide transition-all duration-300 ${
                    isActive
                      ? 'text-gold-300 bg-navy-900/50 border-b-2 border-gold-500'
                      : 'text-gray-300 hover:text-gold-400 hover:bg-navy-900/30'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Quick Contacts (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="tel:0473001234" 
              className="flex items-center space-x-1 text-gray-300 hover:text-gold-400 transition-colors text-sm font-mono"
            >
              <Phone className="h-4 w-4 text-gold-500" />
              <span>047-300-1234</span>
            </a>
            <button
              onClick={() => handleNavClick('reservation')}
              className="px-5 py-2.5 rounded-sm bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-navy-950 font-serif font-bold text-xs tracking-wider transition-all shadow-md active:translate-y-[1px]"
            >
              席を予約する
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-3">
            <a 
              href="tel:0473001234" 
              className="p-2 bg-navy-900 rounded-full border border-gold-500/20 text-gold-400 hover:text-gold-300"
              aria-label="電話をかける"
            >
              <Phone className="h-5 w-5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-300 hover:text-gold-400 hover:bg-navy-900 focus:outline-none"
              aria-label="メニューを開く"
            >
              {isOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-navy-950/98 border-b border-gold-500/25 px-4 pt-2 pb-6 space-y-2 animate-fade-in">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center space-x-3 w-full px-4 py-3 rounded-md text-base font-medium tracking-wider transition-colors ${
                  isActive
                    ? 'bg-gold-500/10 text-gold-300 border-l-4 border-gold-500'
                    : 'text-gray-300 hover:bg-navy-900/50 hover:text-gold-400'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-4 border-t border-gold-500/10 flex flex-col space-y-3 px-4">
            <div className="flex items-center space-x-2 text-sm text-gray-300 font-mono">
              <Phone className="h-4 w-4 text-gold-400" />
              <span>お問合せ・ご予約: 047-300-1234</span>
            </div>
            <button
              onClick={() => handleNavClick('reservation')}
              className="w-full py-3 text-center rounded bg-gradient-to-r from-gold-600 to-gold-500 text-navy-950 font-serif font-bold text-sm tracking-widest transition-colors"
            >
              ネット席予約はこちら
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
