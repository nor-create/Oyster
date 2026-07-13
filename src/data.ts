import { MenuItem, NewsItem, Testimonial } from './types';

export const IMAGE_PATHS = {
  hero: '/src/assets/images/oyster_hero_1783911249613.jpg',
  dishes: '/src/assets/images/oyster_dishes_1783911265216.jpg',
  interior: '/src/assets/images/izakaya_interior_1783911278093.jpg',
  harvest: '/src/assets/images/oyster_harvest_1783913291472.jpg',
  sakePairing: '/src/assets/images/sake_pairing_1783913302494.jpg',
  kakiFry: '/src/assets/images/kaki_fry_close_1783913314503.jpg',
  ownerIllustration: '/src/assets/images/yukari_owner.jpg'
};

export const MENU_ITEMS: MenuItem[] = [
  // Raw Oysters (Category: 'raw')
  {
    id: 'raw-1',
    name: '北海道厚岸産 「マルえもん」 (生牡蠣)',
    price: 580,
    description: '冷たい海水と雄大な大自然の恵みで育った、濃厚で丸みのあるふっくらとした身。甘みとコクが口いっぱいに広がります。',
    category: 'raw',
    origins: '北海道・厚岸',
    isRecommended: true
  },
  {
    id: 'raw-2',
    name: '宮城県三陸産 「海のミルク」 (生牡蠣)',
    price: 480,
    description: 'リアス式海岸の豊かな森の恵みが流れ込む海水で育ち、すっきりとした上品な塩気と芳醇な甘みのバランスが極上の逸品です。',
    category: 'raw',
    origins: '宮城・三陸'
  },
  {
    id: 'raw-3',
    name: '広島県瀬戸内産 「極」 (生牡蠣)',
    price: 520,
    description: '波穏やかな瀬戸内海で栄養をたっぷり蓄えた大ぶりの生牡蠣。肉厚でジューシー、噛むほどにミルキーな旨味が溢れ出します。',
    category: 'raw',
    origins: '広島・瀬戸内',
    isSeasonal: true
  },
  {
    id: 'raw-special',
    name: '本日の生牡蠣 三種食べ比べ盛り合わせ',
    price: 1480,
    description: 'その日に最も状態の良い産地厳選の生牡蠣を三種類、贅沢に一粒ずつ盛り合わせました。味や風味の個性の違いをご堪能ください。',
    category: 'raw',
    isRecommended: true
  },

  // Cooked Oyster Dishes (Category: 'cooked')
  {
    id: 'cooked-1',
    name: '大粒 牡蠣のカンカン焼き (蒸し牡蠣 / 3個)',
    price: 1380,
    description: '缶の中に牡蠣と日本酒を入れて豪快に蒸し上げました。ふっくらと膨らんだ身をポン酢とレモンでお召し上がりいただきます。磯の香りが抜群です。',
    category: 'cooked',
    isRecommended: true
  },
  {
    id: 'cooked-2',
    name: '自家製 秘伝だれの焼き牡蠣 (2個)',
    price: 880,
    description: 'じっくり香ばしく炭火で焼き上げ、ゆかり特製の醤油だれ、またはガーリックバターで仕上げます。焦げた醤油の香りが食欲をそそります。',
    category: 'cooked'
  },
  {
    id: 'cooked-3',
    name: '極上の大粒カキフライ 自家製和風タルタルソース (3個)',
    price: 950,
    description: '外はサクサクの軽い衣、中はとろりとクリーミーなレア。いぶりがっこを刻み込んだ特製和風タルタルソースが驚くほど合います。',
    category: 'cooked',
    isRecommended: true
  },
  {
    id: 'cooked-4',
    name: '牡蠣とアボカドの西京味噌アヒージョ',
    price: 1100,
    description: '旨味を閉じ込めた牡蠣とアボカドを、和風の西京味噌を隠し味に加えたオリーブオイルで煮込みました。バゲット付き。',
    category: 'cooked',
    isSeasonal: true
  },
  {
    id: 'cooked-5',
    name: 'ゆかり特製 牡蠣の土手鍋 (1人前)',
    price: 1680,
    description: '秘伝の合わせ味噌を土手のように鍋の縁に塗り、大ぶりの牡蠣とたっぷりのお野菜、豆腐をコトコト煮込みます。体の芯から温まる一品。(※2人前より承ります)',
    category: 'cooked',
    isSeasonal: true
  },

  // General Izakaya Dishes (Category: 'dish')
  {
    id: 'dish-1',
    name: '牡蠣の自家製オイル漬け',
    price: 650,
    description: '牡蠣を醤油ベースのタレで軽く燻製にし、ハーブと一緒に低温オイルでじっくり漬け込みました。日本酒やビールのアテに最適です。',
    category: 'dish'
  },
  {
    id: 'dish-2',
    name: 'お刺身三種盛り合わせ',
    price: 1580,
    description: '市川の魚市場から毎朝仕入れる、季節の新鮮な地魚を盛り合わせました。牡蠣以外の魚介も自信を持ってご提供します。',
    category: 'dish'
  },
  {
    id: 'dish-3',
    name: 'ふっくら出汁巻き玉子 牡蠣そぼろあんかけ',
    price: 850,
    description: '丁寧にとった昆布と鰹の出汁で焼き上げた玉子焼きに、甘辛く煮た牡蠣のそぼろあんを贅沢にかけました。上品な味わい。',
    category: 'dish'
  },
  {
    id: 'dish-4',
    name: '鶏モモ肉の柚子胡椒焼き',
    price: 880,
    description: 'ジューシーな岩手県産鶏を香ばしく焼き上げ、大分産の香り高い柚子胡椒でピリッと爽やかに引き締めた一品です。',
    category: 'dish'
  },

  // Sake & Drinks (Category: 'drink')
  {
    id: 'drink-1',
    name: 'ゆかり ハウス日本酒「海風」 (特別純米 / 一合)',
    price: 850,
    description: '当店が宮城の酒蔵に特別オーダーした、牡蠣の甘みを最高に引き立てる、キリッと澄んだ辛口の限定オリジナル日本酒です。',
    category: 'drink',
    isRecommended: true
  },
  {
    id: 'drink-2',
    name: '新政 No.6 (純米生原酒 / 一合)',
    price: 1200,
    description: '全国の地酒ファンを魅了する秋田の人気酒。洗練された酸味とジューシーな旨味が、極上の生牡蠣に魔法のように寄り添います。',
    category: 'drink',
    isSeasonal: true
  },
  {
    id: 'drink-3',
    name: 'プレミアム生ビール エビス',
    price: 650,
    description: 'きめ細やかな泡、深いコクと豊かな味わい。最初の一杯はぜひ極上の生ビールで乾杯してください。',
    category: 'drink'
  },
  {
    id: 'drink-4',
    name: '自家製生すだちサワー',
    price: 580,
    description: '徳島県産の新鮮なすだちを丸ごと1個絞り、すっきり爽やかな強炭酸サワーに仕上げました。生牡蠣とのペアリングにピッタリ。',
    category: 'drink'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    author: 'K. Tanaka 様 (市川市在住)',
    rating: 5,
    comment: '市川駅のすぐ近くにこんな本格的な牡蠣居酒屋があったとは！生牡蠣の新鮮さに感動しました。3種食べ比べはマストですね。店長オリジナルの日本酒「海風」とのペアリングが最高に美味しかったです。店内の雰囲気も落ち着いていて、大切な友人を連れて行きたくなるお店です。',
    date: '2026-06-20'
  },
  {
    id: 't-2',
    author: 'M. Sato 様 (会社員)',
    rating: 5,
    comment: 'カキフライが本当に驚きでした。衣がサクサクなのに、中の牡蠣は絶妙なレアでとってもクリーミー！いぶりがっこのタルタルソースも絶品です。カンカン焼きも目の前で蒸されるのでテンションが上がります。接客も非常に丁寧で、お酒の説明も分かりやすかったです。リピート確実。',
    date: '2026-07-03'
  },
  {
    id: 't-3',
    author: 'Y. Watanabe 様 (グルメブロガー)',
    rating: 4,
    comment: '全国から厳選された牡蠣が常時3〜4種類以上。千葉の市川にいながら、全国の海の香りが楽しめます。西京味噌のアヒージョなど、創作メニューの完成度も高く、ワインや日本酒に合わせやすい。お席もカウンターとテーブル、個室風スペースがあり使い勝手が良いです。予約必須。',
    date: '2026-07-11'
  }
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-1',
    date: '2026-07-10',
    title: '本日、北海道厚岸産の極上ブランド牡蠣『マルえもん』緊急入荷！',
    category: 'menu',
    content: 'いつも「ゆかり」をご愛顧いただきありがとうございます。本日、北海道の厚岸より、身がパンパンに詰まった一級品の「マルえもん」が極上コンディションで届きました！殻いっぱいに広がったクリーミーで甘みのある身を、ぜひ生で、レモンを搾って贅沢にお召し上がりください。数量限定ですのでお早めにどうぞ！'
  },
  {
    id: 'news-2',
    date: '2026-06-15',
    title: '【期間限定】夏のひんやり冷製蒸し牡蠣と夏酒フェア開催！',
    category: 'event',
    content: 'ジメジメした暑さを吹き飛ばす、夏季限定「冷製蒸し牡蠣と爽快夏酒フェア」を開始します。白ワイン仕立ての冷たいジュレを添えた蒸し牡蠣や、すだち、カボスをたっぷり使った涼やかな創作料理をご用意。これらに合わせるため、全国の酒蔵から厳選した「超辛口夏酒」も数量限定でご提供いたします。'
  },
  {
    id: 'news-3',
    date: '2026-05-01',
    title: '公式ホームページを開設いたしました。オンライン予約も受付中！',
    category: 'info',
    content: '牡蠣居酒屋「ゆかり」の公式ウェブサイトが完成いたしました。店舗のこだわり、最新の入荷情報、そしてお席のオンライン仮予約を24時間受け付けております。お誕生日や接待、少人数での飲み会など、ご予約お待ちしております。皆様のご来店をスタッフ一同、心よりお待ち申し上げております。'
  }
];
