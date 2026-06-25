import React, { useState } from 'react';
import { Sparkles, Sun, CloudRain, Snowflake, Wind, Flame, Compass, RefreshCw, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { ClothingItem, OutfitRecommendation } from '../types';
import { PRESET_WEATHER, FREE_WEEKLY_GENERATION_LIMIT } from '../data';

interface StylistViewProps {
  clothes: ClothingItem[];
  isPremium: boolean;
  weeklyGenerationsUsed: number;
  onIncrementGenerations: () => void;
  onOpenPaywall: () => void;
  onLogOutfit: (itemIds: string[]) => void;
}

export default function StylistView({
  clothes,
  isPremium,
  weeklyGenerationsUsed,
  onIncrementGenerations,
  onOpenPaywall,
  onLogOutfit
}: StylistViewProps) {
  const [occasion, setOccasion] = useState('Casual');
  const [weatherIndex, setWeatherIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingPhrase, setLoadingPhrase] = useState('');
  const [recommendation, setRecommendation] = useState<OutfitRecommendation | null>(null);
  const [justLogged, setJustLogged] = useState(false);
  
  // Interstitial Ad state
  const [showInterstitial, setShowInterstitial] = useState(false);
  const [adCountdown, setAdCountdown] = useState(3);

  const occasions = ['Casual', 'Business', 'Date Night', 'Workout'];

  const loadingPhrases = [
    "Consulting ThreadAI stylist guidelines...",
    "Analyzing closet color palettes...",
    "Matching fabric weight for local temperatures...",
    "Sorting through your capsule staples...",
    "Coordinating layering alternatives...",
    "Synthesizing optimal fashion matches..."
  ];

  const triggerLoaderPhrases = (index = 0) => {
    if (index >= loadingPhrases.length) return;
    setLoadingPhrase(loadingPhrases[index]);
    setTimeout(() => {
      triggerLoaderPhrases(index + 1);
    }, 800);
  };

  const handleGenerate = async () => {
    if (clothes.length < 3) {
      alert("Please add at least 3 items to your closet (with different categories like Tops, Bottoms, Shoes) so the AI stylist can coordinate an outfit for you!");
      return;
    }

    if (!isPremium && weeklyGenerationsUsed >= FREE_WEEKLY_GENERATION_LIMIT) {
      alert(`Weekly Limit Reached! Free users can generate up to ${FREE_WEEKLY_GENERATION_LIMIT} outfits per week. Go Premium for unlimited styling!`);
      onOpenPaywall();
      return;
    }

    setIsGenerating(true);
    triggerLoaderPhrases(0);

    const activeWeather = PRESET_WEATHER[weatherIndex];

    try {
      const response = await fetch('/api/stylist/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clothes,
          occasion,
          weatherTemp: activeWeather.temp,
          weatherCondition: activeWeather.condition
        })
      });

      const data = await response.json();
      
      setRecommendation({
        id: `rec_${Date.now()}`,
        name: data.outfitName || "Coordinated Fit",
        itemIds: data.recommendedItemIds || [],
        occasion,
        weatherTemp: activeWeather.temp,
        weatherCondition: activeWeather.condition,
        explanation: data.explanation || "Coordinated coordinate from your wardrobe.",
        createdAt: new Date().toISOString(),
        isLogged: false
      });

      onIncrementGenerations();
    } catch (err) {
      console.error("Failed to generate style recommendation", err);
    } finally {
      setIsGenerating(false);
      setJustLogged(false);
    }
  };

  const handleLogWear = () => {
    if (!recommendation) return;
    
    // Log items in parent state
    onLogOutfit(recommendation.itemIds);
    setRecommendation({ ...recommendation, isLogged: true });
    setJustLogged(true);

    // If Free User, show simulated AdMob Interstitial!
    if (!isPremium) {
      setShowInterstitial(true);
      setAdCountdown(3);
      const interval = setInterval(() => {
        setAdCountdown(prev => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  const closeInterstitial = () => {
    setShowInterstitial(false);
  };

  // Helper to map weather icons
  const getWeatherIcon = (iconName: string) => {
    const props = { className: "w-4 h-4 text-white/40" };
    switch(iconName) {
      case "Sun": return <Sun {...props} className="w-4 h-4 text-orange-400" />;
      case "Wind": return <Wind {...props} className="w-4 h-4 text-sky-400" />;
      case "CloudRain": return <CloudRain {...props} className="w-4 h-4 text-slate-400" />;
      case "Snowflake": return <Snowflake {...props} className="w-4 h-4 text-sky-300" />;
      case "Flame": return <Flame {...props} className="w-4 h-4 text-orange-500" />;
      default: return <Sun {...props} />;
    }
  };

  return (
    <div id="stylist-view" className="flex-1 flex flex-col h-full bg-[#050505] text-white relative">
      <div className="p-4 bg-[#050505] border-b border-white/5 shrink-0">
        <h3 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-3">AI Stylist Parameters</h3>
        
        {/* Controls Layout */}
        <div className="grid grid-cols-2 gap-3 text-left">
          {/* Occasion Selector */}
          <div>
            <label className="text-[10px] font-bold text-white/40 uppercase block mb-1">Occasion</label>
            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="w-full bg-[#0c0c0c] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-orange-400"
            >
              {occasions.map(o => (
                <option key={o} value={o} className="bg-[#0c0c0c] text-white">{o}</option>
              ))}
            </select>
          </div>

          {/* Simulated Weather Selector */}
          <div>
            <label className="text-[10px] font-bold text-white/40 uppercase block mb-1">Local Weather</label>
            <div className="relative">
              <select
                value={weatherIndex}
                onChange={(e) => setWeatherIndex(parseInt(e.target.value))}
                className="w-full bg-[#0c0c0c] border border-white/10 rounded-xl p-2.5 pl-8 text-xs text-white focus:outline-none focus:border-orange-400 appearance-none"
              >
                {PRESET_WEATHER.map((w, idx) => (
                  <option key={idx} value={idx} className="bg-[#0c0c0c] text-white">{w.condition} ({w.temp}°C)</option>
                ))}
              </select>
              <div className="absolute left-2.5 top-3.5">
                {getWeatherIcon(PRESET_WEATHER[weatherIndex].icon)}
              </div>
            </div>
          </div>
        </div>

        {/* Generate CTA Button */}
        <button
          onClick={handleGenerate}
          id="btn-generate-outfit"
          disabled={isGenerating}
          className="w-full mt-4 py-3 bg-orange-400 hover:bg-orange-500 text-black text-xs font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all transform active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-black animate-pulse" />
          <span>{isGenerating ? "Analyzing Wardrobe..." : "Generate Smart Outfit"}</span>
        </button>

        {/* Generations counter for Free users */}
        {!isPremium && (
          <p className="text-[10px] text-white/40 text-center mt-2 font-medium">
            AI Generations: <span className="text-orange-400 font-bold">{weeklyGenerationsUsed} / {FREE_WEEKLY_GENERATION_LIMIT}</span> used this week.
          </p>
        )}
      </div>

      {/* Recommended Outfit Area */}
      <div className="flex-1 overflow-y-auto p-4 pb-24">
        {isGenerating ? (
          <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
            <div className="relative w-16 h-16 mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-white/10" />
              <div className="absolute inset-0 rounded-full border-4 border-orange-450 border-t-transparent animate-spin" />
              <Sparkles className="absolute inset-4 text-orange-400 animate-pulse" />
            </div>
            <p className="text-white font-bold text-sm tracking-tight">{loadingPhrase || "Thinking..."}</p>
            <p className="text-white/40 text-xs mt-1.5 px-6 text-center">Gemini is searching for the perfect coordination parameters...</p>
          </div>
        ) : recommendation ? (
          <div className="space-y-4 animate-fade-in">
            {/* Header Block */}
            <div className="bg-[#0c0c0c] rounded-2xl p-4 border border-white/10 text-left">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[9px] bg-orange-400/10 text-orange-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border border-orange-400/20">
                  {recommendation.occasion}
                </span>
                <span className="text-[9px] bg-[#050505] border border-white/5 text-white/60 px-2 py-0.5 rounded-full font-mono">
                  {recommendation.weatherCondition} • {recommendation.weatherTemp}°C
                </span>
              </div>
              <h4 className="text-lg font-serif italic text-white leading-tight mb-2">
                {recommendation.name}
              </h4>
              <p className="text-xs text-white/70 leading-relaxed italic border-l-2 border-orange-400 pl-3">
                "{recommendation.explanation}"
              </p>
            </div>

            {/* Layout Coordinated Items list */}
            <div className="space-y-2.5 text-left">
              <h5 className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Recommended Layering</h5>
              
              {recommendation.itemIds.map(itemId => {
                const item = clothes.find(c => c.id === itemId);
                if (!item) return null;
                return (
                  <div key={item.id} className="flex gap-3 bg-[#0c0c0c] p-2.5 rounded-xl border border-white/10 items-center">
                    <div className="w-12 h-12 bg-[#050505] rounded-lg overflow-hidden shrink-0 flex items-center justify-center p-1 border border-white/5">
                      <img src={item.imageUrl} alt={item.name} className="h-full object-cover rounded" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] font-bold bg-[#050505] border border-white/5 text-white/45 px-1.5 py-0.2 rounded capitalize">
                          {item.category}
                        </span>
                        <h6 className="text-xs font-bold text-white truncate">{item.name}</h6>
                      </div>
                      <p className="text-[10px] text-white/40 mt-1 capitalize">{item.color} • {item.brand || 'ThreadAI Store'}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-mono font-bold text-orange-400 block">${item.price}</span>
                      <span className="text-[8px] text-white/30 font-medium">Cost/wear: ${(item.price / Math.max(item.timesWorn, 1)).toFixed(2)}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Bottom */}
            <div className="pt-2">
              {recommendation.isLogged ? (
                <div className="bg-emerald-950/10 border border-emerald-900/30 p-3.5 rounded-xl text-center flex items-center justify-center gap-2 text-emerald-400 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Logged to Capsule History for Today!</span>
                </div>
              ) : (
                <button
                  onClick={handleLogWear}
                  id="btn-log-wear"
                  className="w-full py-3 bg-orange-400 text-black text-xs font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all transform active:scale-95"
                >
                  <CheckCircle2 className="w-4 h-4 text-black" />
                  <span>Log as Worn Today</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-20 flex flex-col items-center justify-center px-6">
            <div className="w-14 h-14 bg-[#0c0c0c] rounded-full flex items-center justify-center text-white/30 mb-4 border border-white/10">
              <Compass className="w-6 h-6" />
            </div>
            <p className="text-white/80 font-serif italic text-sm tracking-tight">AI Fashion Consulting</p>
            <p className="text-white/40 text-xs mt-1.5 leading-relaxed max-w-xs">
              Select your occasion, simulate the outdoor weather conditions, and click generate. Gemini Flash will analyze your digital capsule closet to assemble a coordinated fit!
            </p>
          </div>
        )}
      </div>

      {/* Simulated AdMob Interstitial Ad (Only for Free users upon logging) */}
      {showInterstitial && (
        <div className="absolute inset-0 bg-[#050505]/95 z-50 flex flex-col justify-between font-sans text-left animate-fade-in">
          <div className="p-4 flex items-center justify-between border-b border-white/10 bg-[#0c0c0c]">
            <span className="bg-[#111] border border-white/10 px-2 py-0.5 rounded text-[10px] text-orange-400 uppercase font-mono font-bold tracking-wide">
              AdMob Interstitial
            </span>
            {adCountdown > 0 ? (
              <span className="text-xs text-white/40 font-medium">Close in {adCountdown}s...</span>
            ) : (
              <button 
                onClick={closeInterstitial}
                id="btn-close-ad" 
                className="p-1 hover:bg-[#111] rounded-full text-white/50 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Ad Content */}
          <div className="flex-1 flex flex-col justify-center items-center px-6 text-center bg-[#050505]">
            <div className="w-48 h-48 rounded-2xl overflow-hidden shadow-2xl border border-white/10 mb-8">
              <img 
                src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80" 
                alt="Ad Banner" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-orange-400 mb-1">CAPSULE STYLE CO.</span>
            <h2 className="text-xl font-serif italic text-white mb-2">Sustainable Minimalist Essentials</h2>
            <p className="text-xs text-white/50 max-w-xs leading-relaxed mb-6">
              Get the premium certified eco-friendly organic cotton t-shirt bundles for up to 35% off. Made to withstand over 200+ wears.
            </p>
            <button
              onClick={() => {
                window.open("https://images.unsplash.com", "_blank");
                closeInterstitial();
              }}
              className="px-6 py-2.5 bg-orange-400 text-black rounded-xl text-xs font-bold transition-all shadow-lg"
            >
              Shop Sale Now
            </button>
          </div>

          <div className="p-4 text-center border-t border-white/10 bg-[#0c0c0c]">
            <button 
              onClick={() => {
                closeInterstitial();
                onOpenPaywall();
              }}
              className="text-[10px] text-orange-400 font-bold hover:underline"
            >
              Upgrade to Premium to completely remove all advertisements
            </button>
          </div>
        </div>
      )}

      {/* AdMob Banner Simulation (Free users only) */}
      {!isPremium && !showInterstitial && (
        <div className="absolute bottom-12 left-0 right-0 h-10 bg-[#0c0c0c] border-t border-white/10 flex items-center justify-between px-4 z-10 font-mono text-[9px] text-white/45 pointer-events-auto">
          <span className="bg-[#111] border border-white/10 px-1 py-0.5 rounded text-[8px] text-orange-400 uppercase font-bold tracking-wide">Ad</span>
          <span className="truncate mx-2 text-white/60 font-sans font-semibold">Try organic capsule styles starting from $22</span>
          <button onClick={onOpenPaywall} className="bg-orange-400/10 text-orange-400 font-extrabold px-2 py-1 rounded border border-orange-450/20 font-sans whitespace-nowrap hover:bg-orange-400/20">
            Hide Ads
          </button>
        </div>
      )}
    </div>
  );
}

