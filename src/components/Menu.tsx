import React, { useState, useMemo } from 'react';
import { MenuItem, MenuCategory } from '../types';
import { MENU_ITEMS, IMAGE_PATHS } from '../data';
import { Search, ShoppingBag, Trash2, CheckCircle2, RefreshCw, X, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Interactive Order Simulation state
  const [simulatorCart, setSimulatorCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [showCart, setShowCart] = useState(false);

  // Filter categories
  const categories: { id: MenuCategory | 'all'; label: string; description: string }[] = [
    { id: 'all', label: 'すべて', description: 'ゆかり自慢の全お料理とお飲み物' },
    { id: 'raw', label: '極上生牡蠣', description: '全国の産地から厳選して仕入れる新鮮生牡蠣' },
    { id: 'cooked', label: '創作・温牡蠣料理', description: 'カンカン蒸しや炭火焼き、カキフライなどの温かい牡蠣逸品' },
    { id: 'dish', label: '一品料理・刺身', description: '地魚のお刺身や、お酒が進む特製の居酒屋定番つまみ' },
    { id: 'drink', label: 'こだわり酒・ドリンク', description: '牡蠣の甘みを引き立てるオリジナル地酒と厳選銘柄' },
  ];

  // Perform search and category filtering
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.origins && item.origins.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Order Simulator Handlers
  const addToCart = (item: MenuItem) => {
    setSimulatorCart((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) => i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setSimulatorCart((prev) => prev.filter((i) => i.item.id !== itemId));
  };

  const updateQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setSimulatorCart((prev) =>
      prev.map((i) => (i.item.id === itemId ? { ...i, quantity: newQty } : i))
    );
  };

  const clearCart = () => {
    setSimulatorCart([]);
  };

  const cartTotal = useMemo(() => {
    return simulatorCart.reduce((sum, current) => sum + current.item.price * current.quantity, 0);
  }, [simulatorCart]);

  const cartTotalItems = useMemo(() => {
    return simulatorCart.reduce((sum, current) => sum + current.quantity, 0);
  }, [simulatorCart]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-10 space-y-16">
      {/* Page Title Header */}
      <div className="text-center space-y-4 font-serif">
        <span className="text-gold-500 text-sm tracking-[0.25em] block">MENU</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl tracking-widest text-white font-bold">お品書き</h1>
        <div className="w-20 h-0.5 bg-gold-500 mx-auto mt-4"></div>
        <p className="text-sm text-gray-400 mt-2 max-w-xl mx-auto">
          極上の生牡蠣から職人謹製の創作料理まで。全国の海の薫りをお届けします。
        </p>
      </div>

      {/* Floating simulator indicator */}
      {cartTotalItems > 0 && !showCart && (
        <motion.button
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={() => setShowCart(true)}
          className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-navy-950 px-6 py-4 rounded-full shadow-2xl flex items-center space-x-3 font-serif font-bold tracking-wider"
        >
          <ShoppingBag className="h-5 w-5" />
          <span>注文検討リスト ({cartTotalItems}点)</span>
          <span className="bg-navy-950 text-gold-400 text-xs px-2 py-0.5 rounded-full font-mono">
            ¥{cartTotal.toLocaleString()}
          </span>
        </motion.button>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
        {/* Navigation Filters & Search */}
        <div className="lg:col-span-1 space-y-8 bg-navy-900/20 p-6 rounded-lg border border-gold-500/10 sticky top-28">
          {/* Search Box */}
          <div className="space-y-2">
            <label className="text-xs text-gold-400 font-serif tracking-widest block font-bold">キーワード検索</label>
            <div className="relative">
              <input
                type="text"
                placeholder="産地や料理名から探す..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-navy-950 text-gray-200 text-sm rounded border border-gold-500/20 focus:outline-none focus:border-gold-400 font-serif"
              />
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3.5 text-xs text-gray-400 hover:text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="space-y-3">
            <span className="text-xs text-gold-400 font-serif tracking-widest block font-bold">お料理カテゴリ</span>
            <div className="flex flex-col space-y-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-left px-4 py-3 rounded text-sm transition-all flex flex-col ${
                    selectedCategory === cat.id
                      ? 'bg-gold-500/10 text-gold-300 border-l-4 border-gold-500 font-serif font-bold'
                      : 'text-gray-400 hover:text-gold-400 hover:bg-navy-900/30'
                  }`}
                >
                  <span className="font-serif tracking-wider">{cat.label}</span>
                  <span className="text-[10px] text-gray-500 mt-0.5 line-clamp-1">{cat.description}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Tool Explanation */}
          <div className="border border-gold-500/20 bg-navy-950 p-4 rounded text-xs text-gray-400 space-y-2 leading-relaxed">
            <div className="flex items-center space-x-1.5 text-gold-400 font-serif font-semibold">
              <ShoppingBag className="h-4 w-4 shrink-0" />
              <span>注文シミュレーター</span>
            </div>
            <p>
              気になるメニューの「検討リストに追加」ボタンを押すと、予算やバランスをシミュレーションできます。お席のご予約時、ご検討中メニューのご相談も承ります。
            </p>
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="lg:col-span-3 space-y-10">
          {/* Header detail */}
          <div className="border-b border-gold-500/20 pb-4 flex justify-between items-baseline">
            <p className="text-xs text-gray-500 font-mono">
              該当料理: {filteredItems.length} 件
            </p>
            <p className="text-xs text-gold-500 font-serif">
              ※食材の入荷状況により、産地や銘柄が変更となる場合がございます。
            </p>
          </div>

          {filteredItems.length === 0 ? (
            <div className="text-center py-20 bg-navy-900/10 border border-dashed border-gold-500/20 rounded">
              <p className="text-gray-400 font-serif">検索条件に合うお料理が見つかりませんでした。</p>
              <button 
                onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                className="mt-4 px-4 py-2 bg-navy-900 text-gold-400 text-xs rounded border border-gold-500/20 font-serif hover:bg-navy-800"
              >
                フィルターをリセット
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredItems.map((item) => (
                <div 
                  key={item.id}
                  className="bg-navy-950 border border-gold-500/15 p-6 rounded-md hover:border-gold-500/40 transition-all flex flex-col justify-between group relative"
                >
                  <div className="space-y-3">
                    {/* Badges / Origins */}
                    <div className="flex flex-wrap gap-1.5 items-center">
                      {item.isRecommended && (
                        <span className="bg-gold-600/15 text-gold-400 text-[10px] tracking-wider px-2 py-0.5 rounded-full border border-gold-500/30 font-serif">
                          名物
                        </span>
                      )}
                      {item.isSeasonal && (
                        <span className="bg-emerald-950/40 text-emerald-400 text-[10px] tracking-wider px-2 py-0.5 rounded-full border border-emerald-500/20 font-serif">
                          季節限定
                        </span>
                      )}
                      {item.origins && (
                        <span className="text-gray-400 text-[11px] font-serif font-medium bg-navy-900 px-2 py-0.5 rounded">
                          {item.origins}
                        </span>
                      )}
                    </div>

                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-serif text-base sm:text-lg font-bold text-gray-100 group-hover:text-gold-300 transition-colors">
                        {item.name}
                      </h3>
                    </div>

                    <p className="text-xs text-gray-400 font-serif leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Pricing and Action */}
                  <div className="flex justify-between items-center pt-6 mt-6 border-t border-gold-500/10">
                    <span className="text-lg font-mono text-gold-400 font-semibold">
                      ¥{item.price.toLocaleString()}
                      <span className="text-[10px] text-gray-500 font-serif ml-1">（税込）</span>
                    </span>
                    
                    <button
                      onClick={() => addToCart(item)}
                      className="text-xs px-3 py-2 bg-navy-900 hover:bg-navy-800 text-gold-400 hover:text-gold-300 border border-gold-500/30 hover:border-gold-400 rounded-sm font-serif transition-all active:scale-[0.97]"
                    >
                      検討リストに追加
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Simulator Modal Draw Overlay */}
      <AnimatePresence>
        {showCart && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCart(false)}
              className="absolute inset-0 bg-navy-950/80 backdrop-blur-xs"
            ></motion.div>

            {/* Sidebar content */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-md bg-navy-950 h-full shadow-2xl border-l border-gold-500/20 flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-6 border-b border-gold-500/20 flex justify-between items-center bg-navy-900/50">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="h-5 w-5 text-gold-400" />
                  <h2 className="font-serif text-lg text-gold-400 font-bold tracking-wider">注文シミュレーター</h2>
                </div>
                <button 
                  onClick={() => setShowCart(false)}
                  className="p-1 rounded-full text-gray-400 hover:text-white hover:bg-navy-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {simulatorCart.length === 0 ? (
                  <div className="text-center py-24 text-gray-500 font-serif space-y-3">
                    <ShoppingBag className="h-10 w-10 mx-auto text-gray-700" />
                    <p>検討リストは空です。</p>
                    <p className="text-xs">気になるメニューの「検討リストに追加」を押してください。</p>
                  </div>
                ) : (
                  simulatorCart.map(({ item, quantity }) => (
                    <div 
                      key={item.id}
                      className="bg-navy-900/30 p-4 border border-gold-500/10 rounded flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] text-gold-500 font-serif block">
                          {item.category === 'raw' ? '生牡蠣' : item.category === 'cooked' ? '創作牡蠣' : item.category === 'dish' ? '一品料理' : '厳選酒'}
                        </span>
                        <h4 className="font-serif text-sm font-semibold text-gray-100">{item.name}</h4>
                        <p className="text-xs text-gold-400 font-mono">¥{item.price.toLocaleString()} × {quantity}</p>
                      </div>

                      <div className="flex flex-col items-end justify-between h-full space-y-3">
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-500 hover:text-red-400"
                          aria-label="削除"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                        
                        <div className="flex items-center space-x-2 bg-navy-950 border border-gold-500/25 rounded p-1">
                          <button 
                            onClick={() => updateQuantity(item.id, quantity - 1)}
                            className="text-gray-400 hover:text-white px-1.5 font-mono text-xs"
                          >-</button>
                          <span className="text-xs text-gray-200 font-mono w-4 text-center">{quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, quantity + 1)}
                            className="text-gray-400 hover:text-white px-1.5 font-mono text-xs"
                          >+</button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer Totalizer */}
              {simulatorCart.length > 0 && (
                <div className="p-6 border-t border-gold-500/25 bg-navy-900/40 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>ご検討点数:</span>
                      <span className="font-mono text-gray-200">{cartTotalItems} 点</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="font-serif text-gold-400 text-sm">概算ご飲食代合計:</span>
                      <span className="text-2xl font-mono text-gold-400 font-bold">
                        ¥{cartTotal.toLocaleString()}
                        <span className="text-xs text-gray-500 ml-1 font-serif font-normal">（税込）</span>
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-500 text-right font-serif">
                      ※チャージ料等は含まれません。
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={clearCart}
                      className="flex items-center justify-center space-x-1.5 py-2.5 bg-navy-950 text-gray-400 hover:text-white border border-gold-500/10 rounded-sm text-xs font-serif transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>リストを全クリア</span>
                    </button>
                    <button
                      onClick={() => setShowCart(false)}
                      className="py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 text-navy-950 font-serif font-bold text-xs tracking-wider rounded-sm text-center shadow"
                    >
                      シミュレーション終了
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
