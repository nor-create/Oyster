import React, { useState } from 'react';
import { Compass, MapPin, Phone, Clock, CreditCard, Users, Landmark, Train } from 'lucide-react';
import { motion } from 'motion/react';

interface RouteGuide {
  from: string;
  time: string;
  cost: string;
  route: string;
}

export default function Access() {
  const [selectedRoute, setSelectedRoute] = useState<'tokyo' | 'funabashi' | 'chiba' | 'ueno'>('tokyo');

  const routes: Record<'tokyo' | 'funabashi' | 'chiba' | 'ueno', RouteGuide> = {
    tokyo: {
      from: '東京駅',
      time: '約20分',
      cost: '320円',
      route: 'JR総武線快速に乗り、「市川駅」にて下車（快速停車駅）。北口より徒歩3分。'
    },
    funabashi: {
      from: '船橋駅',
      time: '約6分',
      cost: '180円',
      route: 'JR総武線快速（または各駅停車）に乗り、「市川駅」にて下車。北口より徒歩3分。'
    },
    chiba: {
      from: '千葉駅',
      time: '約25分',
      cost: '410円',
      route: 'JR総武線快速に乗り、「市川駅」にて下車。北口より徒歩3分。'
    },
    ueno: {
      from: '京成上野駅',
      time: '約30分',
      cost: '390円',
      route: '京成本線快速（または普通）に乗り、「市川真間駅」にて下車。南口より徒歩5分。'
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-10 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 font-serif">
        <span className="text-gold-500 text-sm tracking-[0.25em] block">ACCESS</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl tracking-widest text-white font-bold">店舗情報・アクセス</h1>
        <div className="w-20 h-0.5 bg-gold-500 mx-auto mt-4"></div>
        <p className="text-sm text-gray-400 mt-2 max-w-xl mx-auto">
          千葉県市川市市川。JR市川駅北口より徒歩3分の好立地にございます。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Store Spec Sheets */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-navy-900/30 border border-gold-500/15 rounded-lg p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-lg sm:text-xl text-gold-400 border-l-2 border-gold-500 pl-3 font-semibold tracking-wider">
              店舗基本情報
            </h2>

            <dl className="space-y-4 text-sm font-serif">
              <div className="border-b border-gold-500/10 pb-3 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                <dt className="text-gold-300 font-semibold flex items-center gap-2 shrink-0">
                  <Landmark className="h-4 w-4 text-gold-500" />
                  <span>店名</span>
                </dt>
                <dd className="text-gray-100 sm:text-right font-medium">牡蠣居酒屋 ゆかり (ゆかり)</dd>
              </div>

              <div className="border-b border-gold-500/10 pb-3 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                <dt className="text-gold-300 font-semibold flex items-center gap-2 shrink-0">
                  <MapPin className="h-4 w-4 text-gold-500" />
                  <span>所在地</span>
                </dt>
                <dd className="text-gray-100 sm:text-right leading-relaxed">
                  〒272-0034<br />
                  千葉県市川市市川1丁目X-X（※市川駅北口 徒歩3分）
                </dd>
              </div>

              <div className="border-b border-gold-500/10 pb-3 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                <dt className="text-gold-300 font-semibold flex items-center gap-2 shrink-0">
                  <Phone className="h-4 w-4 text-gold-500" />
                  <span>電話番号</span>
                </dt>
                <dd className="text-gray-100 sm:text-right font-mono text-base font-semibold">
                  <a href="tel:0473001234" className="hover:text-gold-400 transition-colors">
                    047-300-1234
                  </a>
                </dd>
              </div>

              <div className="border-b border-gold-500/10 pb-3 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                <dt className="text-gold-300 font-semibold flex items-center gap-2 shrink-0">
                  <Clock className="h-4 w-4 text-gold-500" />
                  <span>営業時間</span>
                </dt>
                <dd className="text-gray-100 sm:text-right">
                  17:00 ～ 23:30<br />
                  <span className="text-[11px] text-gray-500">（お料理L.O. 22:30 / ドリンクL.O. 23:00）</span>
                </dd>
              </div>

              <div className="border-b border-gold-500/10 pb-3 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                <dt className="text-gold-300 font-semibold flex items-center gap-2 shrink-0">
                  <Clock className="h-4 w-4 text-gold-500" />
                  <span>定休日</span>
                </dt>
                <dd className="text-gray-100 sm:text-right">毎週月曜日（月曜祝日の場合は火曜）</dd>
              </div>

              <div className="border-b border-gold-500/10 pb-3 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                <dt className="text-gold-300 font-semibold flex items-center gap-2 shrink-0">
                  <Users className="h-4 w-4 text-gold-500" />
                  <span>席数 / 設備</span>
                </dt>
                <dd className="text-gray-100 sm:text-right">
                  全32席（カウンター8席、テーブル16席、個室8席）<br />
                  <span className="text-xs text-gray-500">※貸切相談可。全席禁煙（店外に喫煙スペース有）</span>
                </dd>
              </div>

              <div className="pb-2 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                <dt className="text-gold-300 font-semibold flex items-center gap-2 shrink-0">
                  <CreditCard className="h-4 w-4 text-gold-500" />
                  <span>決済方法</span>
                </dt>
                <dd className="text-gray-100 sm:text-right leading-relaxed">
                  クレジットカード (VISA / Master / JCB / AMEX)<br />
                  電子マネー (交通系IC / iD / QUICPay)<br />
                  QRコード決済 (PayPay / LINE Pay)
                </dd>
              </div>
            </dl>
          </div>

          {/* Interactive route planner tool */}
          <div className="bg-navy-900/10 border border-gold-500/10 rounded-lg p-6 space-y-4">
            <h3 className="font-serif text-sm font-semibold text-gold-400 flex items-center gap-2">
              <Train className="h-4 w-4" />
              <span>近隣主要駅からのアクセス案内</span>
            </h3>
            <p className="text-xs text-gray-400 font-serif leading-relaxed">
              ご出発駅を選択すると、当店最寄りの「市川駅」までの目安時間とルートを確認できます。
            </p>
            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {(Object.keys(routes) as Array<keyof typeof routes>).map((key) => (
                <button
                  key={key}
                  onClick={() => setSelectedRoute(key)}
                  className={`py-2 text-xs font-serif text-center rounded border transition-colors ${
                    selectedRoute === key
                      ? 'bg-gold-500 border-gold-400 text-navy-950 font-semibold'
                      : 'bg-navy-950 border-gold-500/15 text-gray-400 hover:text-gold-300 hover:border-gold-500/30'
                  }`}
                >
                  {routes[key].from}
                </button>
              ))}
            </div>

            <div className="bg-navy-950 p-4 rounded border border-gold-500/10 space-y-2 font-serif text-xs">
              <div className="flex justify-between font-mono text-gold-400 border-b border-gold-500/10 pb-1.5">
                <span>所要時間：{routes[selectedRoute].time}</span>
                <span>運賃目安：{routes[selectedRoute].cost}</span>
              </div>
              <p className="text-gray-300 leading-relaxed pt-1">
                {routes[selectedRoute].route}
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Map & Walking Guides */}
        <div className="lg:col-span-7 space-y-8">
          {/* Aesthetic Styled Map (Using pure vector elements representing the grid) */}
          <div className="bg-navy-950 border border-gold-500/15 rounded-lg p-6 space-y-4 shadow-xl">
            <h3 className="font-serif text-base text-gray-200 font-semibold tracking-wider flex items-center gap-2">
              <Compass className="h-4.5 w-4.5 text-gold-500" />
              <span>店舗周辺案内マップ</span>
            </h3>

            {/* Simulated Vector Map */}
            <div className="w-full h-[320px] bg-navy-900/60 rounded border border-gold-500/10 relative overflow-hidden flex items-center justify-center font-serif text-xs select-none">
              {/* Background Roads Grid */}
              <div className="absolute top-1/2 left-0 right-0 h-8 bg-navy-950 border-y border-navy-800/80 -translate-y-1/2 flex items-center justify-center text-[10px] text-gray-600 tracking-widest uppercase">
                国道14号（千葉街道）
              </div>
              <div className="absolute top-0 bottom-0 left-[35%] w-8 bg-navy-950 border-x border-navy-800/80 -translate-x-1/2"></div>
              <div className="absolute top-0 bottom-0 left-[75%] w-6 bg-navy-950 border-x border-navy-800/80 -translate-x-1/2"></div>

              {/* Station Block (Bottom Left) */}
              <div className="absolute bottom-6 left-[15%] right-[55%] h-14 bg-navy-800 border border-navy-700 rounded p-2 flex flex-col justify-center items-center shadow-lg">
                <span className="font-bold text-gray-200 text-xs flex items-center gap-1">
                  <Train className="h-3 w-3 text-gold-500" />
                  JR市川駅
                </span>
                <span className="text-[9px] text-gray-500 mt-0.5">（北口方面）</span>
              </div>

              {/* Keisei Mama Station Block (Top Right) */}
              <div className="absolute top-6 left-[60%] right-[10%] h-14 bg-navy-800 border border-navy-700 rounded p-2 flex flex-col justify-center items-center shadow-lg">
                <span className="font-bold text-gray-200 text-[11px] flex items-center gap-1">
                  <Train className="h-3 w-3 text-gold-500" />
                  京成市川真間駅
                </span>
              </div>

              {/* Landmarks */}
              <div className="absolute bottom-[45%] left-[10%] bg-navy-950/90 border border-navy-800 text-[10px] text-gray-400 px-2 py-1 rounded">
                ダイエー
              </div>
              <div className="absolute top-[35%] right-[40%] bg-navy-950/90 border border-navy-800 text-[10px] text-gray-400 px-2 py-1 rounded">
                千葉銀行
              </div>
              <div className="absolute bottom-[35%] right-[15%] bg-navy-950/90 border border-navy-800 text-[10px] text-gray-400 px-2 py-1 rounded">
                市川真間郵便局
              </div>

              {/* Walking Dotted Lines from station */}
              <div className="absolute bottom-[30%] left-[34%] w-1.5 h-[20%] border-l-2 border-dotted border-gold-400/60"></div>
              <div className="absolute top-[28%] left-[34%] right-[43%] h-1.5 border-b-2 border-dotted border-gold-400/60"></div>

              {/* OUTLET: "ゆかり" Location Pin */}
              <motion.div 
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute top-[25%] left-[54%] -translate-x-1/2 -translate-y-1/2 z-10"
              >
                <div className="bg-gradient-to-br from-gold-400 to-gold-600 text-navy-950 font-bold px-3 py-2 rounded shadow-2xl border border-white/20 flex flex-col items-center">
                  <span className="text-[9px] tracking-widest uppercase block leading-none font-mono">OYSTER</span>
                  <span className="text-xs tracking-wide block mt-1 font-extrabold">ゆかり</span>
                  <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-gold-600"></div>
                </div>
              </motion.div>

              {/* Dotted target pulsing ring */}
              <div className="absolute top-[25%] left-[54%] w-20 h-20 -translate-x-1/2 -translate-y-1/2 border border-gold-500/30 rounded-full animate-ping pointer-events-none"></div>
            </div>

            <p className="text-xs text-gray-500 text-center font-serif">
              ※市川駅北口を出てロータリー正面の「千葉街道」を右に進み、1つ目の信号を左折。
              路地を50mほど進んだ右手にございます。
            </p>
          </div>

          {/* Detailed Walking Guides */}
          <div className="space-y-4 font-serif">
            <h3 className="text-base text-gray-200 font-semibold tracking-wider flex items-center gap-2">
              <Compass className="h-4 w-4 text-gold-500" />
              <span>駅からの徒歩詳細ルート</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs leading-relaxed text-gray-400">
              <div className="bg-navy-900/20 p-5 rounded border border-gold-500/10 space-y-2">
                <span className="text-gold-400 font-bold block text-sm border-b border-gold-500/20 pb-1.5">
                  JR総武線「市川駅」北口より（徒歩3分）
                </span>
                <ol className="list-decimal list-inside space-y-1.5 pl-1">
                  <li>北口改札を出て、ロータリー正面へ進みます。</li>
                  <li>正面の大通りを「千葉銀行」方面へ右折します。</li>
                  <li>信号を渡り、ダイエー前の筋道を左折します。</li>
                  <li>そのまま真っ直ぐ進み、右手にある行灯看板が目印です。</li>
                </ol>
              </div>

              <div className="bg-navy-900/20 p-5 rounded border border-gold-500/10 space-y-2">
                <span className="text-gold-400 font-bold block text-sm border-b border-gold-500/20 pb-1.5">
                  京成本線「市川真間駅」南口より（徒歩5分）
                </span>
                <ol className="list-decimal list-inside space-y-1.5 pl-1">
                  <li>南口階段を降りて、まっすぐ南下します。</li>
                  <li>市川真間郵便局を通り過ぎます。</li>
                  <li>千葉街道の手前の角を右折し、路地を進みます。</li>
                  <li>交差点を渡りすぐ左手、1階に暖簾がございます。</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
