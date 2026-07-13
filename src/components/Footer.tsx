import React, { useState } from 'react';
import { Page } from '../types';
import { Anchor, Clock, MapPin, Phone, Share2, Check, Copy } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleNavClick = (pageId: Page) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText('https://ais-pre-vrzcmvsux23bo2gnfux475-232287572936.asia-northeast1.run.app');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lineShareUrl = `https://line.me/R/share?text=${encodeURIComponent(
    "牡蠣居酒屋 ゆかり - 市川駅徒歩3分の隠れ家で極上の生牡蠣を\nhttps://ais-pre-vrzcmvsux23bo2gnfux475-232287572936.asia-northeast1.run.app"
  )}`;

  return (
    <footer className="bg-navy-950 border-t border-gold-500/15 pt-16 pb-8 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-gold-500/10">
        {/* Restaurant Identity */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="p-2 bg-navy-900 border border-gold-500/30 rounded-full">
              <Anchor className="h-5 w-5 text-gold-400" />
            </div>
            <div>
              <span className="font-serif text-lg tracking-widest text-gold-400 block font-bold leading-none">
                牡蠣居酒屋 ゆかり
              </span>
              <span className="text-[8px] tracking-[0.25em] text-gray-500 block mt-1 font-mono">
                Oyster Izakaya Yukari
              </span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-gray-400 font-serif">
            千葉県市川市市川。全国の産地から厳選して仕入れる新鮮極上の生牡蠣と、職人が丁寧につくる創作牡蠣料理、相性抜群の地酒を愉しむ、大人の隠れ家。
          </p>
        </div>

        {/* Operating Hours and Contact */}
        <div className="space-y-5">
          <h3 className="font-serif text-gold-400 text-sm tracking-widest border-l-2 border-gold-500 pl-3 font-semibold">
            営業時間・お問い合わせ
          </h3>
          <ul className="space-y-3.5 text-sm">
            <li className="flex items-start space-x-2.5">
              <Clock className="h-4 w-4 text-gold-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-gray-200">17:00 ～ 23:30</p>
                <p className="text-xs text-gray-500">（お料理L.O. 22:30 / お飲み物L.O. 23:00）</p>
              </div>
            </li>
            <li className="flex items-start space-x-2.5">
              <Phone className="h-4 w-4 text-gold-500 mt-0.5 shrink-0" />
              <div>
                <a href="tel:0473001234" className="text-gray-200 font-mono hover:text-gold-400 transition-colors text-base font-semibold">
                  047-300-1234
                </a>
                <p className="text-xs text-gray-500">※お電話でのご予約・お問い合わせも承ります。</p>
              </div>
            </li>
            <li className="text-xs text-gray-500 pl-6.5">
              定休日：毎週月曜日（月曜日が祝日の場合は火曜日振替）
            </li>
          </ul>
        </div>

        {/* Location & Sitemaps */}
        <div className="space-y-5">
          <h3 className="font-serif text-gold-400 text-sm tracking-widest border-l-2 border-gold-500 pl-3 font-semibold">
            店舗所在地・アクセス
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start space-x-2.5">
              <MapPin className="h-4 w-4 text-gold-500 mt-0.5 shrink-0" />
              <div className="text-gray-300">
                <p>〒272-0034</p>
                <p>千葉県市川市市川1丁目X-X</p>
                <p className="text-xs text-gray-500 mt-1">
                  JR総武線「市川駅」北口より徒歩3分<br />
                  京成本線「市川真間駅」より徒歩5分
                </p>
              </div>
            </li>
            <li className="pt-2">
              <div className="flex flex-wrap gap-2 text-xs">
                <button onClick={() => handleNavClick('home')} className="hover:text-gold-400 transition-colors">ホーム</button>
                <span className="text-gray-700">|</span>
                <button onClick={() => handleNavClick('concept')} className="hover:text-gold-400 transition-colors">こだわり</button>
                <span className="text-gray-700">|</span>
                <button onClick={() => handleNavClick('menu')} className="hover:text-gold-400 transition-colors">お品書き</button>
                <span className="text-gray-700">|</span>
                <button onClick={() => handleNavClick('access')} className="hover:text-gold-400 transition-colors">アクセス</button>
                <span className="text-gray-700">|</span>
                <button onClick={() => handleNavClick('reservation')} className="hover:text-gold-400 transition-colors text-gold-400">オンライン予約</button>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4 border-b border-gold-500/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <span className="text-xs font-serif text-gray-500 flex items-center gap-1.5">
            <Share2 className="h-3 w-3 text-gold-500" />
            このホームページを友達に教える：
          </span>
          <div className="flex items-center gap-2">
            <a
              href={lineShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 bg-[#06C755] hover:bg-[#05b04b] text-white text-xs font-semibold py-1.5 px-3.5 rounded-full transition-colors shadow-sm"
              id="line-share-button"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                <path d="M24 10.304c0-5.369-5.383-9.738-12-9.738s-12 4.369-12 9.738c0 4.814 4.269 8.846 10.036 9.586.39.084.922.258 1.057.592.12.3.077.769.038 1.072l-.171 1.027c-.053.303-.251 1.185 1.082.645 1.333-.54 7.185-4.229 9.805-7.237 1.838-2.023 2.153-3.921 2.153-5.685z" />
              </svg>
              <span>LINEで送る</span>
            </a>
            <button
              onClick={handleCopy}
              className="inline-flex items-center space-x-1.5 bg-navy-900 hover:bg-navy-850 text-gray-300 hover:text-white border border-gold-500/20 text-xs font-semibold py-1.5 px-3.5 rounded-full transition-colors"
              id="copy-link-button"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-green-500" />
                  <span className="text-green-400">コピーしました！</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-gold-500" />
                  <span>URLをコピー</span>
                </>
              )}
            </button>
          </div>
        </div>
        <p className="text-xs font-serif text-gold-400/70 hidden sm:block">美味しい牡蠣と銘酒で、最高のご縁（ゆかり）を。</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-gray-600">
        <p>© 2026 牡蠣居酒屋 ゆかり All Rights Reserved.</p>
        <p className="sm:hidden font-serif">美味しい牡蠣と銘酒で、最高のご縁（ゆかり）を。</p>
      </div>
    </footer>
  );
}
