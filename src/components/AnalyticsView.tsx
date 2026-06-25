import React, { useState } from 'react';
import { Sparkles, TrendingUp, DollarSign, RefreshCw, BarChart2, ShieldAlert, Award, AlertTriangle, ArrowUpDown } from 'lucide-react';
import { ClothingItem } from '../types';

interface AnalyticsViewProps {
  items: ClothingItem[];
  isPremium: boolean;
  onOpenPaywall: () => void;
}

type SortMetric = 'cpw-asc' | 'cpw-desc' | 'wears-desc' | 'price-desc';

export default function AnalyticsView({ items, isPremium, onOpenPaywall }: AnalyticsViewProps) {
  const [sortBy, setSortBy] = useState<SortMetric>('cpw-asc');

  // Math metrics
  const totalValue = items.reduce((sum, item) => sum + item.price, 0);
  const totalWears = items.reduce((sum, item) => sum + item.timesWorn, 0);
  
  const avgCostPerWear = totalWears > 0 
    ? (items.reduce((sum, item) => sum + (item.price * (item.timesWorn / totalWears)), 0) / Math.max(items.length, 1))
    : 0;

  // Calculate CPW for each item
  const itemsWithCpw = items.map(item => {
    const cpw = item.timesWorn > 0 ? item.price / item.timesWorn : item.price;
    return { ...item, cpw };
  });

  // Find Top Asset (lowest CPW among items worn at least once)
  const wornItems = itemsWithCpw.filter(item => item.timesWorn > 0);
  const topAsset = wornItems.length > 0 
    ? [...wornItems].sort((a, b) => a.cpw - b.cpw)[0] 
    : null;

  // Least efficient (highest CPW worn at least once, or unworn)
  const leastEfficient = itemsWithCpw.length > 0
    ? [...itemsWithCpw].sort((a, b) => b.cpw - a.cpw)[0]
    : null;

  // Sorting
  const sortedItems = [...itemsWithCpw].sort((a, b) => {
    if (sortBy === 'cpw-asc') return a.cpw - b.cpw;
    if (sortBy === 'cpw-desc') return b.cpw - a.cpw;
    if (sortBy === 'wears-desc') return b.timesWorn - a.timesWorn;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  // Custom colors for SVG chart bars based on category
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'tops': return '#fb923c'; // orange-400
      case 'bottoms': return '#f472b6'; // pink-400
      case 'outerwear': return '#fb7185'; // rose-400
      case 'shoes': return '#38bdf8'; // sky-400
      case 'accessories': return '#a78bfa'; // violet-400
      default: return '#9ca3af';
    }
  };

  const getCpwStatus = (cpw: number) => {
    if (cpw < 2.00) return { label: "Highly Efficient", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" };
    if (cpw <= 8.00) return { label: "Balanced Value", color: "bg-orange-500/10 text-orange-400 border-orange-500/20" };
    return { label: "High Cost/Wear", color: "bg-rose-500/10 text-rose-400 border-rose-500/20" };
  };

  // Render Premium Lock Screen
  if (!isPremium) {
    return (
      <div id="analytics-view-locked" className="flex-1 flex flex-col h-full bg-[#050505] text-white relative font-sans overflow-hidden">
        {/* Blurred Background Mock Dashboard */}
        <div className="p-4 space-y-4 filter blur-[6px] opacity-20 select-none pointer-events-none">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#0c0c0c] p-4 rounded-xl h-24" />
            <div className="bg-[#0c0c0c] p-4 rounded-xl h-24" />
          </div>
          <div className="bg-[#0c0c0c] p-4 rounded-xl h-48" />
          <div className="bg-[#0c0c0c] p-4 rounded-xl h-36" />
        </div>

        {/* Locked Overlay */}
        <div className="absolute inset-0 flex flex-col justify-center items-center p-6 bg-black/60 backdrop-blur-[2px] z-20">
          <div className="w-16 h-16 bg-orange-400/10 text-orange-400 rounded-2xl border border-orange-400/20 flex items-center justify-center mb-6 shadow-xl animate-pulse">
            <TrendingUp className="w-8 h-8 text-orange-400" />
          </div>

          <span className="text-[10px] font-mono font-bold text-orange-400 tracking-widest uppercase mb-1">
            PREMIUM UNLOCK REQUIRED
          </span>
          <h3 className="text-xl font-serif italic tracking-tight text-white text-center mb-2">
            Cost-Per-Wear Dashboard
          </h3>
          <p className="text-xs text-white/60 text-center leading-relaxed max-w-xs mb-8">
            Access beautiful, detailed charts and mathematical insights calculating purchase efficiency: Price / Times Worn = Cost-Per-Wear.
          </p>

          <div className="space-y-3.5 w-full max-w-xs bg-[#0c0c0c] border border-white/10 p-4 rounded-2xl mb-8 text-left">
            <div className="flex gap-2.5 items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
              <span className="text-xs text-white/70">Wardrobe value & efficiency metrics</span>
            </div>
            <div className="flex gap-2.5 items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
              <span className="text-xs text-white/70">SVG Outfit wear density distribution</span>
            </div>
            <div className="flex gap-2.5 items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
              <span className="text-xs text-white/70">CPW sorting & color-coded alerts</span>
            </div>
          </div>

          <button
            onClick={onOpenPaywall}
            id="btn-unlock-analytics"
            className="w-full max-w-xs py-3.5 bg-orange-400 text-black text-xs font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 hover:bg-orange-500 transition-all transform active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-black" />
            <span>Unlock CPW Analytics ($4.99)</span>
          </button>
        </div>
      </div>
    );
  }

  // Rent Premium unlocked view
  return (
    <div id="analytics-view-unlocked" className="flex-1 flex flex-col h-full bg-[#050505] text-white relative font-sans overflow-y-auto pb-24 animate-fade-in">
      
      {/* 1. Header KPIs */}
      <div className="p-4 grid grid-cols-2 gap-3 shrink-0">
        <div className="bg-[#0c0c0c] p-3 rounded-2xl border border-white/10 text-left">
          <span className="text-[9px] font-bold text-white/40 uppercase tracking-wider block">Total Closet Value</span>
          <span className="text-lg font-black text-white block mt-1">${totalValue.toFixed(0)}</span>
          <span className="text-[9px] text-white/40 block mt-0.5">{items.length} clothing items saved</span>
        </div>

        <div className="bg-[#0c0c0c] p-3 rounded-2xl border border-white/10 text-left">
          <span className="text-[9px] font-bold text-white/40 uppercase tracking-wider block">Avg Cost-Per-Wear</span>
          <span className="text-lg font-black text-orange-400 block mt-1">${avgCostPerWear.toFixed(2)}</span>
          <span className="text-[9px] text-white/40 block mt-0.5">Weighted by total {totalWears} wears</span>
        </div>
      </div>

      {/* 2. Top and Bottom Assets */}
      <div className="px-4 grid grid-cols-2 gap-3 shrink-0 mb-4">
        {topAsset && (
          <div className="bg-emerald-950/10 p-3 rounded-2xl border border-emerald-900/30 text-left">
            <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-bold uppercase mb-1.5">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span>MVP Asset</span>
            </div>
            <h5 className="text-xs font-bold text-white truncate">{topAsset.name}</h5>
            <p className="text-[10px] text-emerald-400 font-bold mt-1">${topAsset.cpw.toFixed(2)} / wear</p>
          </div>
        )}

        {leastEfficient && (
          <div className="bg-rose-950/10 p-3 rounded-2xl border border-rose-900/30 text-left">
            <div className="flex items-center gap-1.5 text-rose-400 text-[10px] font-bold uppercase mb-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
              <span>Under-worn</span>
            </div>
            <h5 className="text-xs font-bold text-white truncate">{leastEfficient.name}</h5>
            <p className="text-[10px] text-rose-400 font-bold mt-1">${leastEfficient.cpw.toFixed(2)} / wear</p>
          </div>
        )}
      </div>

      {/* 3. High-Fidelity Wear Density Bar Chart */}
      <div className="mx-4 p-4 bg-[#0c0c0c] rounded-2xl border border-white/10 text-left shrink-0 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <BarChart2 className="w-4 h-4 text-orange-400" />
            <span>Clothing Wear Density</span>
          </h4>
          <span className="text-[9px] text-white/40">Top 6 Worn Clothes</span>
        </div>

        {/* SVG Custom Interactive Bar Chart */}
        {items.length === 0 ? (
          <p className="text-xs text-white/40 text-center py-6">Add clothes to view metrics</p>
        ) : (
          <div className="space-y-3">
            {[...items]
              .sort((a, b) => b.timesWorn - a.timesWorn)
              .slice(0, 6)
              .map((item, idx) => {
                const maxWears = Math.max(...items.map(i => i.timesWorn), 1);
                const percentage = (item.timesWorn / maxWears) * 100;
                return (
                  <div key={item.id} className="space-y-1">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-white/80 font-semibold truncate max-w-[120px]">{item.name}</span>
                      <span className="text-white/55 font-mono">{item.timesWorn} wears (${(item.price / Math.max(item.timesWorn, 1)).toFixed(2)}/cpw)</span>
                    </div>
                    <div className="w-full bg-[#050505] h-2.5 rounded-full overflow-hidden relative border border-white/5">
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{ 
                          width: `${percentage}%`,
                          backgroundColor: getCategoryColor(item.category)
                        }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        )}

        {/* Legend */}
        <div className="flex flex-wrap gap-2.5 mt-4 pt-3 border-t border-white/5 text-[8px] font-bold text-white/40 justify-center">
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-orange-400" />Tops</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-pink-400" />Bottoms</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-rose-400" />Outer</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-sky-400" />Shoes</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-violet-400" />Accs</div>
        </div>
      </div>

      {/* 4. Detailed Cost-Per-Wear List */}
      <div className="px-4 text-left">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-xs font-serif italic text-white tracking-wide">
            Detailed Efficiency Index
          </h4>
          
          {/* Sorting Controller */}
          <div className="flex items-center gap-1.5 bg-[#0c0c0c] px-2 py-1 rounded-lg border border-white/10">
            <ArrowUpDown className="w-3 h-3 text-orange-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMetric)}
              className="bg-transparent text-[10px] text-white/70 font-bold focus:outline-none cursor-pointer"
            >
              <option value="cpw-asc" className="bg-[#0c0c0c] text-white">CPW: Low to High</option>
              <option value="cpw-desc" className="bg-[#0c0c0c] text-white">CPW: High to Low</option>
              <option value="wears-desc" className="bg-[#0c0c0c] text-white">Wears: High to Low</option>
              <option value="price-desc" className="bg-[#0c0c0c] text-white">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* List items */}
        <div className="space-y-2">
          {sortedItems.map(item => {
            const status = getCpwStatus(item.cpw);
            return (
              <div key={item.id} className="bg-[#0c0c0c] p-2.5 rounded-xl border border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 bg-[#050505] rounded-lg overflow-hidden shrink-0 flex items-center justify-center p-0.5 border border-white/5">
                  <img src={item.imageUrl} alt={item.name} className="h-full object-cover rounded" referrerPolicy="no-referrer" />
                </div>

                <div className="flex-1 min-w-0">
                  <h5 className="text-xs font-bold text-white truncate leading-tight">{item.name}</h5>
                  <div className="flex gap-1.5 items-center mt-1">
                    <span className="text-[8px] bg-[#050505] border border-white/5 text-white/45 px-1 rounded uppercase font-bold tracking-wider">{item.category}</span>
                    <span className="text-[9px] text-white/40">{item.timesWorn} wears</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xs font-mono font-bold text-orange-400">${item.cpw.toFixed(2)}<span className="text-[8px] text-white/30 font-sans font-normal"> / wear</span></div>
                  <span className={`inline-block text-[7px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full border mt-1.5 ${status.color}`}>
                    {status.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

