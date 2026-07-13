import React, { useState } from 'react';
import { Page } from '../types';
import { IMAGE_PATHS, NEWS_ITEMS, MENU_ITEMS, TESTIMONIALS } from '../data';
import { Calendar, ChevronRight, Info, ShieldCheck, Star, Utensils, Award } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeProps {
  setCurrentPage: (page: Page) => void;
}

export default function Home({ setCurrentPage }: HomeProps) {
  const [activeNewsIndex, setActiveNewsIndex] = useState(0);

  const featuredDishes = MENU_ITEMS.filter(item => item.isRecommended).slice(0, 3);

  const categoryLabels = {
    info: 'お知らせ',
    menu: '新メニュー',
    event: 'イベント',
  };

  const categoryColors = {
    info: 'bg-blue-900/40 text-blue-300 border-blue-500/30',
    menu: 'bg-emerald-900/40 text-emerald-300 border-emerald-500/30',
    event: 'bg-amber-900/40 text-amber-300 border-amber-500/30',
  };

  return (
    <div className="space-y-24 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
        {/* Background Image with elegant gradient overlays */}
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGE_PATHS.hero} 
            alt="極上の新鮮生牡蠣" 
            className="w-full h-full object-cover scale-105 filter brightness-90 animate-[pulse_8s_infinite]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/70 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl text-left space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="inline-flex items-center space-x-2 px-3 py-1 bg-navy-900/80 border border-gold-500/30 rounded-sm"
            >
              <Award className="h-4 w-4 text-gold-400" />
              <span className="text-xs tracking-wider text-gold-300 font-serif">千葉県市川市 ・ 全国厳選の極上牡蠣専門店</span>
            </motion.div>

            {/* Vertical/Horizontal poetic heading */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold tracking-widest text-white leading-tight">
                潮の香りと、<br />
                <span className="text-gradient bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 bg-clip-text text-transparent">至福のひとくち。</span>
              </h1>
              <p className="text-base sm:text-lg text-gray-300 font-serif leading-relaxed tracking-wider max-w-xl">
                店主自ら全国の産地を巡り選び抜いた、極上の「海の恵み」を市川で。
                一杯の厳選日本酒とともに、心満ちる大人の夜をお届けします。
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                onClick={() => setCurrentPage('reservation')}
                className="flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-navy-950 font-serif font-bold tracking-widest rounded-sm transition-all shadow-lg hover:shadow-gold-500/10 active:translate-y-[1px]"
              >
                <Calendar className="h-4 w-4 shrink-0" />
                <span>オンラインで席を予約する</span>
              </button>
              <button
                onClick={() => setCurrentPage('menu')}
                className="flex items-center justify-center space-x-2 px-8 py-4 bg-navy-900/60 hover:bg-navy-900 border border-gold-500/40 hover:border-gold-400 text-gold-400 hover:text-gold-300 font-serif tracking-widest rounded-sm transition-all"
              >
                <Utensils className="h-4 w-4 shrink-0" />
                <span>お品書きを見る</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Quick Info Bar at bottom of Hero */}
        <div className="absolute bottom-0 left-0 right-0 bg-navy-950/80 backdrop-blur-sm border-t border-gold-500/15 py-4 z-10 hidden md:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between text-xs tracking-wider font-serif text-gray-300">
            <div><span className="text-gold-400">◆ 住所：</span>千葉県市川市市川1丁目（市川駅北口 徒歩3分）</div>
            <div><span className="text-gold-400">◆ 営業時間：</span>17:00 ～ 23:30（L.O. 22:30 / 祝前日等営業）</div>
            <div><span className="text-gold-400">◆ 定休日：</span>毎週月曜日（月曜祝日の場合は火曜）</div>
          </div>
        </div>
      </section>

      {/* 2. NEWS & TOPICS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-navy-900/40 border border-gold-500/20 rounded-lg p-6 sm:p-8 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gold-500/10 pb-6 mb-6">
            <div className="flex items-baseline space-x-3">
              <h2 className="font-serif text-2xl tracking-widest text-gold-400 font-bold">新着情報</h2>
              <span className="text-xs font-mono text-gray-500">NEWS & TOPICS</span>
            </div>
            {/* News Tabs Selector */}
            <div className="flex flex-wrap gap-2">
              {NEWS_ITEMS.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => setActiveNewsIndex(index)}
                  className={`px-3 py-1 text-xs font-serif rounded transition-all ${
                    activeNewsIndex === index
                      ? 'bg-gold-500 text-navy-950 font-semibold'
                      : 'bg-navy-950 hover:bg-navy-800 text-gray-400'
                  }`}
                >
                  {item.date}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            key={activeNewsIndex}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-3">
              <span className={`px-2.5 py-0.5 text-xs rounded-full border ${categoryColors[NEWS_ITEMS[activeNewsIndex].category]}`}>
                {categoryLabels[NEWS_ITEMS[activeNewsIndex].category]}
              </span>
              <span className="text-xs font-mono text-gray-500">{NEWS_ITEMS[activeNewsIndex].date}</span>
            </div>
            <h3 className="text-lg font-serif font-semibold text-gray-100 hover:text-gold-300 transition-colors">
              {NEWS_ITEMS[activeNewsIndex].title}
            </h3>
            <p className="text-sm leading-relaxed text-gray-400 font-serif">
              {NEWS_ITEMS[activeNewsIndex].content}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. CONCEPT SHORT HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image side */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-gold-500 to-navy-800 rounded-lg blur opacity-25 group-hover:opacity-35 transition-all duration-1000"></div>
            <div className="relative overflow-hidden rounded-lg border border-gold-500/20">
              <img 
                src={IMAGE_PATHS.interior} 
                alt="ゆかりの和モダン空間" 
                className="w-full h-[350px] sm:h-[450px] object-cover filter transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-65 z-10"></div>
            </div>
          </div>

          {/* Text side */}
          <div className="space-y-8 font-serif">
            <div className="space-y-3">
              <span className="text-gold-500 text-sm tracking-[0.2em] font-serif uppercase">OUR DEVOTION</span>
              <h2 className="text-3xl sm:text-4xl font-serif tracking-widest text-white leading-tight">
                「最高峰の鮮度」と<br />「相縁（ゆかり）」を紡ぐ
              </h2>
            </div>
            
            <div className="space-y-4 text-sm sm:text-base text-gray-300 leading-relaxed tracking-wider">
              <p>
                牡蠣居酒屋「ゆかり」がお届けするのは、単なる料理ではありません。
                北は北海道、南は九州まで、その季節で最も身が肥え、芳醇な旨みを持つ「本物の牡蠣」だけを厳選して仕入れています。
              </p>
              <p>
                「ゆかり（縁）」という名には、美味しい牡蠣とお酒を通じて、お客様や全国の生産者様との温かい繋がり（縁）を紡いでいきたいという強い想いを込めています。
              </p>
              <p>
                市川の隠れ家で、木のぬくもりを感じながら、特別な一粒に出会える贅沢なひとときをお過ごしください。
              </p>
            </div>

            <div className="pt-4">
              <button
                onClick={() => setCurrentPage('concept')}
                className="inline-flex items-center space-x-2 px-6 py-3 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold tracking-widest text-xs transition-colors rounded-sm"
              >
                <span>こだわりを詳しく見る</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>


      {/* 4. SIGNATURE DISHES */}
      <section className="bg-gradient-to-b from-navy-900/20 via-navy-900/60 to-navy-900/20 py-20 border-y border-gold-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16 font-serif">
            <span className="text-gold-500 text-sm tracking-[0.25em] block">RECOMMENDATIONS</span>
            <h2 className="text-3xl sm:text-4xl tracking-widest text-white font-bold">ゆかり自慢の看板料理</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4"></div>
            <p className="text-sm text-gray-400 mt-2 max-w-xl mx-auto">
              初めてお越しの方にぜひお召し上がりいただきたい、店主自信作の牡蠣尽くしメニューです。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((item) => (
              <div 
                key={item.id}
                className="bg-navy-950/80 border border-gold-500/20 rounded-md hover:border-gold-500/40 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                {/* Visual Thumbnail (Aesthetic generic or dish specific fallback) */}
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={IMAGE_PATHS.dishes} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-gold-600 text-navy-950 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-sm font-serif">
                    おすすめ
                  </div>
                  {item.origins && (
                    <div className="absolute bottom-3 left-3 bg-navy-950/80 text-gold-300 text-xs px-2 py-0.5 rounded-sm font-serif border border-gold-500/20">
                      産地: {item.origins}
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg font-bold text-gray-100 group-hover:text-gold-300 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-gray-400 font-serif leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex justify-between items-baseline pt-4 border-t border-gold-500/10 mt-auto">
                    <span className="text-xs text-gold-500 font-serif">逸品</span>
                    <span className="text-xl font-mono text-gold-400 font-semibold">
                      ¥{item.price.toLocaleString()}<span className="text-xs text-gray-500 font-serif ml-1">（税込）</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => setCurrentPage('menu')}
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-navy-900 border border-gold-500/30 hover:border-gold-400 text-gold-400 hover:text-gold-300 font-serif tracking-widest text-xs transition-colors rounded-sm"
            >
              <span>お品書きのすべてを見る</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. CUSTOMER VOICE / REVIEWS */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-14 font-serif">
          <span className="text-gold-500 text-sm tracking-[0.25em] block">REVIEWS</span>
          <h2 className="text-2xl sm:text-3xl tracking-widest text-white font-bold">お客様からのお喜びの声</h2>
          <div className="w-12 h-0.5 bg-gold-500 mx-auto mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div 
              key={t.id} 
              className="bg-navy-900/30 border border-gold-500/10 p-6 rounded relative flex flex-col justify-between hover:bg-navy-900/50 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex text-gold-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-serif">
                  「{t.comment}」
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-gold-500/10 flex justify-between items-center text-[11px] text-gray-500 font-serif">
                <span>{t.author}</span>
                <span>{t.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. BANNER CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-lg border border-gold-500/30 bg-navy-950 p-8 sm:p-12 lg:p-16 text-center shadow-2xl">
          {/* Faded Background Element */}
          <div className="absolute inset-0 z-0 opacity-15">
            <img 
              src={IMAGE_PATHS.hero} 
              alt="Background" 
              className="w-full h-full object-cover filter blur-[2px]"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="relative z-10 max-w-3xl mx-auto space-y-8 font-serif">
            <div className="space-y-3">
              <span className="text-gold-400 text-sm tracking-widest font-serif block">RESERVATION</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-widest text-white leading-tight">
                美味しい牡蠣と地酒を、ご用意して。<br />
                心よりお待ち申し上げております。
              </h2>
            </div>
            
            <p className="text-sm text-gray-300 max-w-lg mx-auto leading-relaxed tracking-wider">
              金曜夜や週末はお席が混み合うことが多いため、事前のご予約をおすすめしております。
              こちらのオンライン予約なら24時間いつでも仮予約が可能です。
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={() => setCurrentPage('reservation')}
                className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-navy-950 font-bold tracking-widest text-sm rounded-sm transition-all shadow-lg active:translate-y-[1px]"
              >
                席のオンライン予約はこちら
              </button>
              <div className="text-xs text-gray-400 text-left sm:text-center mt-2 sm:mt-0 font-sans">
                お電話でのご予約・お問い合わせも歓迎：<br />
                <a href="tel:0473001234" className="text-gold-400 font-mono text-sm font-semibold hover:underline">047-300-1234</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
