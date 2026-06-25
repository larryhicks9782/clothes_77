import React, { useState } from 'react';
import { Plus, Trash2, Sliders, Eye, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { ClothingItem, ClothingCategory } from '../types';
import { CLOSET_LIMIT } from '../data';

interface ClosetViewProps {
  items: ClothingItem[];
  isPremium: boolean;
  onAddItem: (newItem: Omit<ClothingItem, 'id' | 'createdAt' | 'timesWorn'>, removeBg: boolean) => boolean;
  onDeleteItem: (id: string) => void;
  onOpenPaywall: () => void;
}

// Preset fashionable image options for simulation
const MOCK_IMAGE_PRESETS = [
  { url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80", name: "Yellow Chic dress", category: "tops" },
  { url: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=500&q=80", name: "Stylish Overcoat", category: "outerwear" },
  { url: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&w=500&q=80", name: "Urban Cargo Pants", category: "bottoms" },
  { url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=500&q=80", name: "Classic Heels", category: "shoes" },
  { url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80", name: "Premium Tote Bag", category: "accessories" },
  { url: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=500&q=80", name: "Sleek Dark T-Shirt", category: "tops" },
  { url: "https://images.unsplash.com/photo-1475180098004-ca77a66827ae?auto=format&fit=crop&w=500&q=80", name: "Warm Wool Scarf", category: "accessories" }
];

export default function ClosetView({ items, isPremium, onAddItem, onDeleteItem, onOpenPaywall }: ClosetViewProps) {
  const [activeCategory, setActiveCategory] = useState<ClothingCategory | 'all'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<ClothingCategory>('tops');
  const [formPrice, setFormPrice] = useState('45');
  const [formColor, setFormColor] = useState('Navy Blue');
  const [formBrand, setFormBrand] = useState('ThreadAI Studio');
  const [formSize, setFormSize] = useState('M');
  const [formImageIndex, setFormImageIndex] = useState(0);
  const [formRemoveBg, setFormRemoveBg] = useState(false);
  const [isRemovingBg, setIsRemovingBg] = useState(false);

  // Filter items
  const filteredItems = items.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const categories: { label: string; value: ClothingCategory | 'all' }[] = [
    { label: "✨ All", value: "all" },
    { label: "👕 Tops", value: "tops" },
    { label: "👖 Bottoms", value: "bottoms" },
    { label: "🧥 Outer", value: "outerwear" },
    { label: "👟 Shoes", value: "shoes" },
    { label: "👜 Accs", value: "accessories" }
  ];

  const handleOpenAdd = () => {
    if (!isPremium && items.length >= CLOSET_LIMIT) {
      alert(`Limit Reached! On the Free plan, you can save up to ${CLOSET_LIMIT} clothing items. Go Premium for unlimited closet space!`);
      onOpenPaywall();
      return;
    }
    // Set matching preset image index
    const matchingIdx = MOCK_IMAGE_PRESETS.findIndex(p => p.category === formCategory);
    if (matchingIdx !== -1) setFormImageIndex(matchingIdx);
    
    setShowAddModal(true);
  };

  const handleCategoryChangeInForm = (category: ClothingCategory) => {
    setFormCategory(category);
    const matchingIdx = MOCK_IMAGE_PRESETS.findIndex(p => p.category === category);
    if (matchingIdx !== -1) {
      setFormImageIndex(matchingIdx);
      setFormName(MOCK_IMAGE_PRESETS[matchingIdx].name);
    }
  };

  const handleBgRemoveToggle = () => {
    if (!isPremium) {
      onOpenPaywall();
      return;
    }
    setFormRemoveBg(!formRemoveBg);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    if (formRemoveBg) {
      setIsRemovingBg(true);
      setTimeout(() => {
        setIsRemovingBg(false);
        onAddItem({
          name: formName,
          category: formCategory,
          price: parseFloat(formPrice) || 0,
          color: formColor,
          brand: formBrand,
          size: formSize,
          imageUrl: MOCK_IMAGE_PRESETS[formImageIndex].url,
          hasBgRemoved: true
        }, true);
        resetFormAndClose();
      }, 1500);
    } else {
      onAddItem({
        name: formName,
        category: formCategory,
        price: parseFloat(formPrice) || 0,
        color: formColor,
        brand: formBrand,
        size: formSize,
        imageUrl: MOCK_IMAGE_PRESETS[formImageIndex].url,
        hasBgRemoved: false
      }, false);
      resetFormAndClose();
    }
  };

  const resetFormAndClose = () => {
    setFormName('');
    setFormCategory('tops');
    setFormPrice('45');
    setFormColor('Navy Blue');
    setFormBrand('ThreadAI Studio');
    setFormSize('M');
    setFormRemoveBg(false);
    setShowAddModal(false);
  };

  return (
    <div id="closet-view" className="flex-1 flex flex-col h-full bg-[#050505] text-white relative">
      {/* Category Horizontal scroll */}
      <div className="flex gap-2 p-3 bg-[#050505] overflow-x-auto no-scrollbar scroll-smooth border-b border-white/5 shrink-0">
        {categories.map((c) => (
          <button
            key={c.value}
            id={`chip-cat-${c.value}`}
            onClick={() => setActiveCategory(c.value)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
              activeCategory === c.value
                ? 'bg-orange-400 text-black border-orange-400 font-bold'
                : 'bg-[#0c0c0c] text-white/50 border-white/5 hover:bg-[#111] hover:text-white'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Closet Limit Progress for Free users */}
      {!isPremium && (
        <div className="mx-4 mt-3 bg-[#0c0c0c] rounded-xl p-3 border border-white/10 flex justify-between items-center shrink-0">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-orange-400">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Closet Capacity ({items.length}/{CLOSET_LIMIT})</span>
            </div>
            <div className="w-40 bg-[#050505] h-1.5 rounded-full mt-1.5 overflow-hidden border border-white/5">
              <div 
                className="bg-orange-400 h-full rounded-full transition-all duration-350"
                style={{ width: `${(items.length / CLOSET_LIMIT) * 100}%` }}
              />
            </div>
          </div>
          <button 
            onClick={onOpenPaywall}
            id="btn-closet-upgrade"
            className="text-[10px] bg-orange-400 text-black font-extrabold px-3 py-1.5 rounded-lg hover:shadow-lg transition-all"
          >
            Go Unlimited
          </button>
        </div>
      )}

      {/* Grid container */}
      <div className="flex-1 overflow-y-auto p-4 pb-24">
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-[#0c0c0c] rounded-full flex items-center justify-center text-white/30 mb-4 border border-white/10">
              <Plus className="w-6 h-6 text-white/30" />
            </div>
            <p className="text-white/50 text-sm font-serif italic">No items found in this category.</p>
            <p className="text-white/30 text-xs mt-1">Tap the + button to add clothes to your wardrobe!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5">
            {filteredItems.map((item) => (
              <div 
                key={item.id} 
                id={`closet-item-${item.id}`}
                className="bg-[#0c0c0c] rounded-2xl border border-white/10 overflow-hidden flex flex-col group relative hover:border-orange-400/30 transition-all shadow-md"
              >
                {/* Delete overlay */}
                <button
                  onClick={() => onDeleteItem(item.id)}
                  id={`btn-delete-${item.id}`}
                  className="absolute top-2.5 right-2.5 z-10 p-1.5 bg-[#050505]/80 hover:bg-red-950 text-white/40 hover:text-red-400 rounded-full transition-colors border border-white/10"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>

                {/* AI Isolated Badge */}
                {item.hasBgRemoved && (
                  <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-0.5 bg-orange-400 text-[9px] font-bold text-black px-1.5 py-0.5 rounded-full shadow border border-white/10">
                    <Sparkles className="w-2.5 h-2.5 text-black" />
                    <span>Cutout</span>
                  </div>
                )}

                {/* Image Frame */}
                <div className="h-36 bg-[#050505] relative overflow-hidden flex items-center justify-center p-2 border-b border-white/5">
                  <img 
                    src={item.imageUrl} 
                    alt={item.name} 
                    className={`h-full w-full object-cover rounded-lg transition-transform duration-500 group-hover:scale-105 ${
                      item.hasBgRemoved ? 'filter drop-shadow-[0_6px_10px_rgba(251,146,60,0.25)]' : ''
                    }`}
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Info Block */}
                <div className="p-2.5 flex flex-col flex-1 justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white line-clamp-1 leading-tight">{item.name}</h4>
                    <p className="text-[10px] text-white/50 mt-1 capitalize">{item.color} • {item.brand || 'No Brand'}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-white/5">
                    <span className="text-[10px] font-mono font-bold text-orange-400">${item.price}</span>
                    <span className="text-[9px] bg-[#050505] border border-white/5 text-white/40 px-1.5 py-0.5 rounded font-medium">
                      Worn {item.timesWorn}x
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={handleOpenAdd}
        id="btn-add-item-fab"
        className="absolute bottom-20 right-5 w-12 h-12 bg-orange-400 hover:bg-orange-500 rounded-full shadow-lg flex items-center justify-center text-black transition-all transform active:scale-90 z-20"
      >
        <Plus className="w-6 h-6 text-black stroke-[3px]" />
      </button>

      {/* Add Item Modal */}
      {showAddModal && (
        <div className="absolute inset-0 bg-[#050505]/90 backdrop-blur-sm flex items-end justify-center z-50 p-4">
          <div className="bg-[#0c0c0c] w-full rounded-2xl border border-white/10 p-5 shadow-2xl max-h-[85%] overflow-y-auto">
            <h3 className="text-base font-serif italic text-white mb-4">Add Clothing Item</h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-1">Item Category</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['tops', 'bottoms', 'outerwear', 'shoes', 'accessories'] as ClothingCategory[]).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChangeInForm(cat)}
                      className={`py-1.5 px-2 rounded-lg text-[10px] font-bold border transition-all ${
                        formCategory === cat
                          ? 'bg-orange-400 border-orange-400 text-black'
                          : 'bg-[#050505] border-white/5 text-white/40 hover:bg-[#111]'
                      }`}
                    >
                      {cat.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Input fields */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-1">Clothing Name</label>
                  <input 
                    type="text" 
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Vintage Denim Shirt"
                    className="w-full bg-[#050505] border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-orange-450"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-1">Purchase Price ($)</label>
                  <input 
                    type="number" 
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    placeholder="89"
                    className="w-full bg-[#050505] border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-orange-450"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[10px] font-bold text-white/40 block mb-1">Color</label>
                  <input 
                    type="text" 
                    value={formColor}
                    onChange={(e) => setFormColor(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-lg p-1.5 text-[11px] text-white focus:outline-none focus:border-orange-450"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-white/40 block mb-1">Brand</label>
                  <input 
                    type="text" 
                    value={formBrand}
                    onChange={(e) => setFormBrand(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-lg p-1.5 text-[11px] text-white focus:outline-none focus:border-orange-450"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-white/40 block mb-1">Size</label>
                  <input 
                    type="text" 
                    value={formSize}
                    onChange={(e) => setFormSize(e.target.value)}
                    className="w-full bg-[#050505] border border-white/10 rounded-lg p-1.5 text-[11px] text-white focus:outline-none focus:border-orange-450"
                  />
                </div>
              </div>

              {/* Image Preset Select */}
              <div>
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-1.5">Select Catalog Image Preset</label>
                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {MOCK_IMAGE_PRESETS.map((img, idx) => (
                    <div 
                      key={idx}
                      onClick={() => {
                        setFormImageIndex(idx);
                        setFormName(img.name);
                      }}
                      className={`relative w-12 h-12 rounded-lg overflow-hidden shrink-0 cursor-pointer border-2 transition-all ${
                        formImageIndex === idx ? 'border-orange-400 scale-95' : 'border-white/5 hover:border-white/20'
                      }`}
                    >
                      <img src={img.url} alt="preset" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              {/* AI background removal toggle */}
              <div className="bg-[#050505] p-3 rounded-xl border border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-orange-400/10 text-orange-400 rounded-lg">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold block flex items-center gap-1.5">
                      Studio AI Background Remover
                      {!isPremium && (
                        <span className="text-[8px] bg-orange-400 text-black px-1 py-0.5 rounded font-extrabold uppercase tracking-wide">
                          PRO
                        </span>
                      )}
                    </span>
                    <span className="text-[10px] text-white/40">Remove background, isolate clothing</span>
                  </div>
                </div>
                <div 
                  onClick={handleBgRemoveToggle}
                  className={`w-9 h-5 rounded-full p-0.5 cursor-pointer transition-colors ${
                    formRemoveBg ? 'bg-orange-400' : 'bg-[#111]'
                  }`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transition-transform ${formRemoveBg ? 'translate-x-4' : ''}`} />
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetFormAndClose}
                  className="flex-1 py-2.5 bg-[#111] hover:bg-neutral-900 border border-white/5 text-white/70 rounded-lg font-bold text-xs"
                  disabled={isRemovingBg}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-orange-400 text-black rounded-lg font-bold text-xs hover:bg-orange-500 flex items-center justify-center gap-1.5"
                  disabled={isRemovingBg}
                >
                  {isRemovingBg ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                      <span>Removing BG...</span>
                    </>
                  ) : (
                    <span>Add to Closet</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AdMob Banner Simulation (Free users only) */}
      {!isPremium && (
        <div className="absolute bottom-12 left-0 right-0 h-10 bg-[#0c0c0c] border-t border-white/10 flex items-center justify-between px-4 z-10 font-mono text-[9px] text-white/45 pointer-events-auto">
          <span className="bg-[#111] border border-white/10 px-1 py-0.5 rounded text-[8px] text-orange-400 uppercase font-bold tracking-wide">Ad</span>
          <span className="truncate mx-2 text-white/60 font-sans font-semibold">Premium Denim Sale: Shop up to 40% off select styles today!</span>
          <button onClick={onOpenPaywall} className="bg-orange-400/10 text-orange-400 font-extrabold px-2 py-1 rounded border border-orange-450/20 font-sans whitespace-nowrap hover:bg-orange-400/20">
            Hide Ads
          </button>
        </div>
      )}
    </div>
  );
}

