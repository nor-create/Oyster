import React from 'react';
import { IMAGE_PATHS } from '../data';
import { Award, ShieldCheck, Heart, Wine } from 'lucide-react';
import { motion } from 'motion/react';

export default function Concept() {
  const commitments = [
    {
      icon: Award,
      title: '全国の産地から厳選仕入れ',
      description: '北は北海道厚岸、南は九州まで。決まった産地に固定せず、その時期に最も甘みがのり、最高コンディションに肥えた「旬の特産地」から直接、空輸やチルド配送で仕入れています。常時3〜4種類以上の異なる産地の食べ比べが楽しめます。'
    },
    {
      icon: ShieldCheck,
      title: '安心・安全の徹底管理',
      description: '生牡蠣の安全性を最も重要視しています。仕入れた牡蠣は、すべて清浄海水（紫外線照射・24時間以上循環濾過）による浄化基準をクリア。徹底した温度管理と、職人による厳格な個体チェックを経て、お客様のテーブルへ運ばれます。'
    },
    {
      icon: Wine,
      title: '牡蠣のための限定日本酒',
      description: '宮城の歴史ある酒蔵に特別醸造を依頼した、オリジナル日本酒「海風」をご用意。すっきりとした極上の辛口が、生牡蠣のまろやかな甘みを何倍にも引き立てます。他にも、全国から仕入れる季節限定の「夏酒」や「新酒」も常備。'
    },
    {
      icon: Heart,
      title: '市川で紡ぐ「縁（ゆかり）」',
      description: '私たちの屋号である「ゆかり」には、美味しい食事を囲んで生まれる「ご縁」を大切にしたいという願いを込めています。お一人様でも気軽にくつろげるカウンター席、ご友人との語らい、特別な会食まで、温かなおもてなしでお迎えします。'
    }
  ];

  return (
    <div className="pb-20 pt-10 space-y-24">
      {/* Page Title */}
      <div className="text-center space-y-4 font-serif max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-gold-500 text-sm tracking-[0.25em] block">OUR DEVOTION</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl tracking-widest text-white font-bold">ゆかりのこだわり</h1>
        <div className="w-20 h-0.5 bg-gold-500 mx-auto mt-4"></div>
        <p className="text-sm text-gray-400 mt-2 max-w-xl mx-auto">
          「美味しい牡蠣を、心から安心して食べていただきたい」その一心のこだわりをご紹介します。
        </p>
      </div>

      {/* Narrative Section with Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6 font-serif leading-relaxed text-gray-300">
            <h2 className="text-2xl sm:text-3xl text-gold-400 tracking-wider font-bold">
              一粒に込められた、<br />極上の贅沢と、安心。
            </h2>
            <div className="h-0.5 w-12 bg-gold-500/50"></div>
            <p className="text-sm sm:text-base tracking-wider">
              牡蠣は「海のミルク」と称されるほど、豊富な栄養と比類なき旨味に満ちた奇跡の食材です。
              しかし同時に、その繊細さゆえに徹底した鮮度管理と安全性へのこだわりが求められます。
            </p>
            <p className="text-sm sm:text-base tracking-wider">
              牡蠣居酒屋「ゆかり」では、代表自らが全国各地の漁港を訪問し、水質、育成環境、そして何よりも情熱を持って牡蠣と向き合う信頼のおける生産者様とのご縁を築いてきました。
            </p>
            <p className="text-sm sm:text-base tracking-wider">
              市川の地で、日本海・太平洋・瀬戸内海それぞれの個性を最高の状態でご提供すること。それが私たちの誇りであり、お客様との大切な「ゆかり（縁）」を育む土台となっています。
            </p>
          </div>
          <div className="relative">
            <div className="absolute -inset-1 bg-gold-500/20 rounded-md blur-md"></div>
            <img 
              src={IMAGE_PATHS.hero} 
              alt="新鮮な生牡蠣のこだわり" 
              className="relative rounded-md object-cover w-full h-[350px] sm:h-[450px] border border-gold-500/20"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Grid of 4 commitments */}
      <section className="bg-navy-900/10 py-16 border-y border-gold-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 font-serif">
            <h2 className="text-2xl sm:text-3xl text-white font-bold tracking-widest">
              私たちが約束する「4つの安心と感動」
            </h2>
            <div className="w-12 h-0.5 bg-gold-500 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {commitments.map((com, index) => {
              const Icon = com.icon;
              return (
                <div 
                  key={index}
                  className="bg-navy-950 p-8 rounded border border-gold-500/10 flex flex-col sm:flex-row items-start gap-5 hover:border-gold-500/30 transition-all group"
                >
                  <div className="p-3 bg-navy-900 border border-gold-500/20 rounded-sm text-gold-400 group-hover:text-gold-300 transition-colors shrink-0">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg font-bold text-gray-100 group-hover:text-gold-300 transition-colors">
                      {com.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-serif">
                      {com.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Photo Gallery of Our Dedication */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 font-serif">
          <span className="text-gold-500 text-xs tracking-[0.3em] block mb-2">CRAFT & SELECTIONS</span>
          <h2 className="text-2xl sm:text-3xl text-white font-bold tracking-widest">
            素材と職人技が語る、三つの美学
          </h2>
          <p className="text-sm text-gray-400 mt-2 max-w-xl mx-auto">
            一粒の牡蠣、一杯のお酒、そして一皿の料理に宿る私たちのこだわりを視覚で感じてください。
          </p>
          <div className="w-12 h-0.5 bg-gold-500 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Scene 1: Harvest */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group flex flex-col bg-navy-950 rounded border border-gold-500/10 overflow-hidden hover:border-gold-500/30 transition-all duration-300"
          >
            <div className="relative h-64 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-65 z-10"></div>
              <img 
                src={IMAGE_PATHS.harvest} 
                alt="全国の厳選漁港からの仕入れ" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-gold-500/90 text-navy-950 font-serif text-xs font-bold tracking-wider rounded-sm">
                01. 産地直送
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between font-serif space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-gray-100 group-hover:text-gold-300 transition-colors">
                  信頼を重ねた漁港からの水揚げ
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  代表自らが全国各地の漁港へ足を運び、水質や育成環境をその目で確かめた生産者から直接、水揚げ直後の新鮮さを保持したまま空輸・直送。妥協のない仕入れがここから始まります。
                </p>
              </div>
            </div>
          </motion.div>

          {/* Scene 2: Cooking */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group flex flex-col bg-navy-950 rounded border border-gold-500/10 overflow-hidden hover:border-gold-500/30 transition-all duration-300"
          >
            <div className="relative h-64 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-65 z-10"></div>
              <img 
                src={IMAGE_PATHS.kakiFry} 
                alt="熟練職人による火入れと調理" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-gold-500/90 text-navy-950 font-serif text-xs font-bold tracking-wider rounded-sm">
                02. 職人の技
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between font-serif space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-gray-100 group-hover:text-gold-300 transition-colors">
                  極限のレア感とサクサク衣の火入れ
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  外側は香ばしく極限まで軽くサクサク。一口かじれば、中はとろりとミルキーで濃厚な海のミルクが溢れ出す絶妙なレア加減。職人の秒単位でのこだわりが生み出す芸術です。
                </p>
              </div>
            </div>
          </motion.div>

          {/* Scene 3: Sake pairing */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group flex flex-col bg-navy-950 rounded border border-gold-500/10 overflow-hidden hover:border-gold-500/30 transition-all duration-300"
          >
            <div className="relative h-64 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-65 z-10"></div>
              <img 
                src={IMAGE_PATHS.sakePairing} 
                alt="牡蠣と日本酒の極上のペアリング" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-gold-500/90 text-navy-950 font-serif text-xs font-bold tracking-wider rounded-sm">
                03. 美酒との調和
              </span>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between font-serif space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-gray-100 group-hover:text-gold-300 transition-colors">
                  甘みを引き出す至高のマリアージュ
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  生牡蠣の余韻に最も調和するオリジナル日本酒「海風」をはじめ、全国から選び抜いた季節の銘柄を。酸味と旨みが口の中で溶け合う、本物だけの幸福な時間をご提案します。
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Atmosphere and Sake section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative order-last lg:order-first">
            <div className="absolute -inset-1 bg-gold-500/15 rounded-md blur"></div>
            <img 
              src={IMAGE_PATHS.interior} 
              alt="日本酒と内観のこだわり" 
              className="relative rounded-md object-cover w-full h-[350px] sm:h-[450px] border border-gold-500/20"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-6 font-serif text-gray-300 leading-relaxed">
            <h2 className="text-2xl sm:text-3xl text-gold-400 tracking-wider font-bold">
              大人の喧騒を離れ、<br />心地よい酔いしれを。
            </h2>
            <div className="h-0.5 w-12 bg-gold-500/50"></div>
            <p className="text-sm sm:text-base tracking-wider">
              木目が美しく映える一枚板のカウンターテーブルや、柔らかい行灯の光が広がるモダンな店内。
              静かすぎず、賑やかすぎない、心地よい大人の空間づくりにこだわりました。
            </p>
            <p className="text-sm sm:text-base tracking-wider">
              店主とおすすめの産地やお酒について語らえる特等席のカウンター、少人数でのご宴会に最適な広々としたテーブル席など、お席のタイプも多彩です。
            </p>
            <p className="text-sm sm:text-base tracking-wider">
              こだわりの牡蠣料理が熱いうちに、お好みの日本酒を流し込む。
              一日の疲れをじんわりと癒し、明日への活力となるような、心安らぐ贅沢なひとときをお楽しみください。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
