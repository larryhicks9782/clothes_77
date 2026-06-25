import React, { useState, useEffect } from 'react';
import { 
  Shirt, 
  Sparkles, 
  TrendingUp, 
  User, 
  Wifi, 
  Battery, 
  Heart, 
  RotateCcw, 
  Crown, 
  Smartphone, 
  Coins, 
  Layers, 
  UserCheck, 
  Play, 
  Info,
  Clock
} from 'lucide-react';
import { ClothingItem, UserProfile } from './types';
import { INITIAL_CLOTHING_ITEMS, CLOSET_LIMIT } from './data';
import Onboarding from './components/Onboarding';
import PremiumPaywall from './components/PremiumPaywall';
import ClosetView from './components/ClosetView';
import StylistView from './components/StylistView';
import AnalyticsView from './components/AnalyticsView';

export default function App() {
  // Core State
  const [items, setItems] = useState<ClothingItem[]>(() => {
    const saved = localStorage.getItem('threadai_closet_items');
    return saved ? JSON.parse(saved) : INITIAL_CLOTHING_ITEMS;
  });

  const [isPremium, setIsPremium] = useState<boolean>(() => {
    const saved = localStorage.getItem('threadai_is_premium');
    return saved ? JSON.parse(saved) === 'true' : false;
  });

  const [isOnboarded, setIsOnboarded] = useState<boolean>(() => {
    const saved = localStorage.getItem('threadai_onboarded');
    return saved ? JSON.parse(saved) === 'true' : false;
  });

  const [weeklyGenerationsUsed, setWeeklyGenerationsUsed] = useState<number>(() => {
    const saved = localStorage.getItem('threadai_weekly_gens');
    return saved ? parseInt(saved) : 1;
  });

  const [activeTab, setActiveTab] = useState<'closet' | 'stylist' | 'analytics' | 'profile'>('closet');
  const [showPaywall, setShowPaywall] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  
  // Simulation and Terminal Logs
  const [simLogs, setSimLogs] = useState<string[]>([
    "ThreadAI Android VM initialized successfully.",
    "Database connection status: OFFLINE (Syncing client-side).",
    "Loaded pre-populated capsule collection (10 items)."
  ]);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('threadai_closet_items', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('threadai_is_premium', String(isPremium));
  }, [isPremium]);

  useEffect(() => {
    localStorage.setItem('threadai_onboarded', String(isOnboarded));
  }, [isOnboarded]);

  useEffect(() => {
    localStorage.setItem('threadai_weekly_gens', String(weeklyGenerationsUsed));
  }, [weeklyGenerationsUsed]);

  // Keep simulated time updated
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 60000);
    return () => clearInterval(interval);
  }, []);

  const addLog = (msg: string) => {
    const stamp = new Date().toLocaleTimeString([], { hour12: false });
    setSimLogs(prev => [`[${stamp}] ${msg}`, ...prev.slice(0, 15)]);
  };

  // State triggers
  const handleAddItem = (newItem: Omit<ClothingItem, 'id' | 'createdAt' | 'timesWorn'>, removeBg: boolean): boolean => {
    const id = `item_${Date.now()}`;
    const createdItem: ClothingItem = {
      ...newItem,
      id,
      timesWorn: 0,
      createdAt: new Date().toISOString()
    };

    setItems(prev => [createdItem, ...prev]);
    addLog(`Cataloged item "${newItem.name}" under ${newItem.category.toUpperCase()}.`);
    if (removeBg) {
      addLog(`AI isolated background texture from original photo.`);
    }
    return true;
  };

  const handleDeleteItem = (id: string) => {
    const deletedItem = items.find(i => i.id === id);
    setItems(prev => prev.filter(i => i.id !== id));
    if (deletedItem) {
      addLog(`Removed "${deletedItem.name}" from your wardrobe.`);
    }
  };

  const handleIncrementGenerations = () => {
    setWeeklyGenerationsUsed(prev => prev + 1);
    addLog("Generated smart daily recommendation via ThreadAI styling engine.");
  };

  const handleLogOutfit = (itemIds: string[]) => {
    setItems(prev => prev.map(item => {
      if (itemIds.includes(item.id)) {
        return { ...item, timesWorn: item.timesWorn + 1 };
      }
      return item;
    }));
    addLog(`Logged outfit wear. Adjusted Cost-Per-Wear equations.`);
  };

  const handleSubscribe = () => {
    setIsPremium(true);
    addLog("Google Play subscription purchase: APPROVED ($4.99/mo).");
    addLog("AdMob banners disabled. Unlimited wardrobe limits activated.");
  };

  const handleRestore = () => {
    setIsPremium(true);
    addLog("Play Billing API: Restored matching subscription (PRO Active).");
    alert("Subscription Restored! ThreadAI Pro is now unlocked.");
  };

  const handleResetApp = () => {
    if (confirm("Reset application simulator to default settings? This will clear added wardrobe items and reset your premium status.")) {
      localStorage.clear();
      setItems(INITIAL_CLOTHING_ITEMS);
      setIsPremium(false);
      setIsOnboarded(false);
      setWeeklyGenerationsUsed(1);
      setActiveTab('closet');
      setShowPaywall(false);
      setSimLogs([
        "ThreadAI Android VM initialized successfully.",
        "Cleared local state cache.",
        "Loaded pre-populated capsule collection (10 items)."
      ]);
    }
  };

  const handleTogglePremium = () => {
    const targetState = !isPremium;
    setIsPremium(targetState);
    addLog(`DevTools: Manually toggled Premium status to [${targetState ? "PRO" : "FREE"}].`);
  };

  const handleCompleteOnboarding = (autoSubscribe: boolean) => {
    setIsOnboarded(true);
    if (autoSubscribe) {
      setIsPremium(true);
      addLog("Onboarding: Unlocked Premium up front.");
    } else {
      addLog("Onboarding: Standard Free mode completed.");
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#f5f2ed] flex flex-col justify-between overflow-x-hidden relative font-sans select-none">
      {/* Background Ambience - Sophisticated subtle orange glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Grid: Device Frame vs Developer Console */}
      <div className="max-w-7xl mx-auto w-full px-4 py-8 flex-1 flex flex-col lg:flex-row gap-8 items-center lg:items-stretch justify-center relative z-10">
        
        {/* Left Side: Android Device Frame Simulator */}
        <div className="flex-1 flex justify-center items-center">
          <div className="relative w-[360px] h-[720px] bg-[#050505] rounded-[48px] border-[10px] border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden ring-1 ring-white/10">
            {/* Top Speaker Slot & Camera Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-5 w-32 bg-white/10 rounded-b-2xl z-50 flex items-center justify-center">
              <div className="w-10 h-1 bg-black rounded-full" />
              <div className="w-2.5 h-2.5 rounded-full bg-black ml-3" />
            </div>

            {/* Android Status Bar */}
            <div className="h-7 bg-[#050505] px-5 pt-1.5 flex justify-between items-center text-[10px] font-bold text-white/60 font-sans tracking-wide z-40 select-none border-b border-white/5">
              <span>{currentTime || '11:15 AM'}</span>
              <div className="flex items-center gap-1.5">
                <Wifi className="w-3.5 h-3.5 text-white/60" />
                <span className="text-[9px]">5G</span>
                <Battery className="w-3.5 h-3.5 text-white/60" />
              </div>
            </div>

            {/* Mobile View Routing Engine */}
            <div className="flex-1 relative bg-[#050505] flex flex-col overflow-hidden">
              
              {!isOnboarded ? (
                <Onboarding 
                  onComplete={handleCompleteOnboarding}
                  onRestore={handleRestore}
                />
              ) : (
                <>
                  {/* Premium Badge Ribbon */}
                  <div className="bg-[#050505] px-4 py-2.5 flex items-center justify-between border-b border-white/10 shrink-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-serif italic tracking-tight text-white font-medium">ThreadAI</span>
                    </div>
                    {isPremium ? (
                      <div className="flex items-center gap-1 bg-white/5 border border-white/10 text-orange-400 text-[9px] font-bold px-2 py-0.5 rounded-full shadow-[0_0_8px_rgba(251,146,60,0.2)]">
                        <Crown className="w-2.5 h-2.5 text-orange-400 animate-pulse" />
                        <span>PRO ACTIVE</span>
                      </div>
                    ) : (
                      <button 
                        onClick={() => setShowPaywall(true)}
                        id="btn-go-pro-badge"
                        className="flex items-center gap-1 bg-orange-400 text-black text-[9px] font-black px-2 py-0.5 rounded-full hover:shadow-lg transition-all"
                      >
                        <Sparkles className="w-2.5 h-2.5 text-black" />
                        <span>GET PRO</span>
                      </button>
                    )}
                  </div>

                  {/* Active Screen Selection */}
                  <div className="flex-1 flex flex-col overflow-hidden relative">
                    {activeTab === 'closet' && (
                      <ClosetView 
                        items={items}
                        isPremium={isPremium}
                        onAddItem={handleAddItem}
                        onDeleteItem={handleDeleteItem}
                        onOpenPaywall={() => setShowPaywall(true)}
                      />
                    )}

                    {activeTab === 'stylist' && (
                      <StylistView 
                        clothes={items}
                        isPremium={isPremium}
                        weeklyGenerationsUsed={weeklyGenerationsUsed}
                        onIncrementGenerations={handleIncrementGenerations}
                        onOpenPaywall={() => setShowPaywall(true)}
                        onLogOutfit={handleLogOutfit}
                      />
                    )}

                    {activeTab === 'analytics' && (
                      <AnalyticsView 
                        items={items}
                        isPremium={isPremium}
                        onOpenPaywall={() => setShowPaywall(true)}
                      />
                    )}

                     {activeTab === 'profile' && (
                      <div id="profile-screen" className="flex-1 p-4 bg-[#050505] text-white text-left space-y-4 overflow-y-auto">
                        <div className="bg-[#0c0c0c] p-4 rounded-2xl border border-white/10 text-center">
                          <div className="w-16 h-16 bg-[#111] rounded-full mx-auto flex items-center justify-center font-bold text-xl text-orange-400 mb-3 border border-white/10 relative">
                            L
                            {isPremium && (
                              <div className="absolute -top-1 -right-1 bg-orange-450 p-1 rounded-full text-black shadow">
                                <Crown className="w-3 h-3 text-orange-400" />
                              </div>
                            )}
                          </div>
                          <h4 className="font-serif italic text-base text-white">Larry Hicks</h4>
                          <p className="text-[10px] text-white/50 font-mono mt-0.5">larryhicks9782@gmail.com</p>
                        </div>

                        <div className="bg-[#0c0c0c] rounded-2xl border border-white/10 overflow-hidden">
                          <div className="p-3 bg-[#111] text-[10px] font-bold text-white/40 uppercase tracking-wider">Subscription Details</div>
                          <div className="p-3 flex justify-between items-center border-b border-white/5">
                            <div>
                              <span className="text-xs font-semibold block">Account Tier</span>
                              <span className="text-[10px] text-white/40 mt-0.5">Current subscription model</span>
                            </div>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                              isPremium ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' : 'bg-[#111] text-white/40'
                            }`}>
                              {isPremium ? 'ThreadAI Pro' : 'Free Tier'}
                            </span>
                          </div>
                          <div className="p-3 flex justify-between items-center">
                            <div>
                              <span className="text-xs font-semibold block">In-App Purchases</span>
                              <span className="text-[10px] text-white/40 mt-0.5">Re-verify Play Store history</span>
                            </div>
                            <button 
                              onClick={handleRestore}
                              id="btn-profile-restore"
                              className="text-[10px] font-bold text-orange-400 hover:underline"
                            >
                              Restore
                            </button>
                          </div>
                        </div>

                        {/* App settings links mock */}
                        <div className="bg-[#0c0c0c] rounded-2xl border border-white/10 overflow-hidden">
                          <div className="p-3 bg-[#111] text-[10px] font-bold text-white/40 uppercase tracking-wider">Legal & Info</div>
                          <div className="p-3 flex justify-between items-center border-b border-white/5">
                            <span className="text-xs font-semibold">Terms of Service</span>
                            <span className="text-[10px] text-white/30">v2.4.0</span>
                          </div>
                          <div className="p-3 flex justify-between items-center">
                            <span className="text-xs font-semibold">Privacy Policy</span>
                            <span className="text-[10px] text-white/30">Compliant</span>
                          </div>
                        </div>

                        <div className="text-center pt-2">
                          <button 
                            onClick={() => setIsOnboarded(false)}
                            id="btn-re-onboard"
                            className="text-[11px] text-orange-400 font-bold hover:underline"
                          >
                            Restart Onboarding Tour
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Premium Paywall Modal */}
                  {showPaywall && (
                    <PremiumPaywall 
                      onClose={() => setShowPaywall(false)}
                      onSubscribe={handleSubscribe}
                      onRestore={handleRestore}
                    />
                  )}

                  {/* Android Core Navigation Tab Bar */}
                  <div className="h-14 bg-[#0c0c0c] border-t border-white/10 grid grid-cols-4 items-center shrink-0 z-40 select-none">
                    <button 
                      onClick={() => setActiveTab('closet')}
                      id="tab-closet"
                      className={`flex flex-col items-center justify-center gap-1.5 h-full ${activeTab === 'closet' ? 'text-orange-400' : 'text-white/40 hover:text-white/80'}`}
                    >
                      <Shirt className="w-4 h-4" />
                      <span className="text-[9px] font-bold tracking-widest uppercase">Closet</span>
                    </button>

                    <button 
                      onClick={() => setActiveTab('stylist')}
                      id="tab-stylist"
                      className={`flex flex-col items-center justify-center gap-1.5 h-full ${activeTab === 'stylist' ? 'text-orange-400' : 'text-white/40 hover:text-white/80'}`}
                    >
                      <Sparkles className="w-4 h-4" />
                      <span className="text-[9px] font-bold tracking-widest uppercase">Stylist</span>
                    </button>

                    <button 
                      onClick={() => setActiveTab('analytics')}
                      id="tab-analytics"
                      className={`flex flex-col items-center justify-center gap-1.5 h-full ${activeTab === 'analytics' ? 'text-orange-400' : 'text-white/40 hover:text-white/80'}`}
                    >
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-[9px] font-bold tracking-widest uppercase">CPW</span>
                    </button>

                    <button 
                      onClick={() => setActiveTab('profile')}
                      id="tab-profile"
                      className={`flex flex-col items-center justify-center gap-1.5 h-full ${activeTab === 'profile' ? 'text-orange-400' : 'text-white/40 hover:text-white/80'}`}
                    >
                      <User className="w-4 h-4" />
                      <span className="text-[9px] font-bold tracking-widest uppercase">User</span>
                    </button>
                  </div>
                </>
              )}

              {/* Android Soft Gestural Home Bar */}
              <div className="h-3.5 bg-[#050505] flex justify-center items-center shrink-0 z-40 border-t border-white/5">
                <div className="w-24 h-1 bg-white/20 rounded-full" />
              </div>

            </div>
          </div>
        </div>

        {/* Right Side: Android Simulator Control Panel & Developer Log console */}
        <div className="flex-1 max-w-lg w-full flex flex-col justify-between text-left space-y-6">
          <div className="bg-[#0c0c0c] border border-white/10 rounded-3xl p-6 shadow-2xl relative overflow-hidden flex-1 flex flex-col justify-between">
            {/* Background pattern */}
            <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
              <Smartphone className="w-48 h-48 text-orange-400" />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2.5 h-2.5 bg-orange-400 rounded-full animate-ping" />
                <span className="text-[10px] font-mono tracking-widest text-orange-400 font-semibold">THREADAI SIMULATOR CORE</span>
              </div>
              <h1 className="text-2xl font-serif italic text-white leading-tight">Android Workspace Controller</h1>
              <p className="text-xs text-white/50 mt-1.5 leading-relaxed">
                Interact with the mobile workspace on the left. Toggle runtime settings here to test the premium subscription model and AdMob capabilities in real time.
              </p>
            </div>

            {/* Quick Controls Section */}
            <div className="space-y-4 my-6">
              <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest pb-1.5 border-b border-white/5">Quick Simulation Triggers</h3>
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleTogglePremium}
                  id="ctrl-toggle-premium"
                  className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                    isPremium 
                      ? 'bg-orange-500/10 border-orange-500/25 text-orange-400' 
                      : 'bg-[#050505] border-white/5 text-white/70 hover:border-white/20'
                  }`}
                >
                  <Crown className={`w-5 h-5 ${isPremium ? 'text-orange-400 animate-pulse' : 'text-white/20'}`} />
                  <div>
                    <span className="text-xs font-bold block">Toggle Pro Mode</span>
                    <span className="text-[9px] text-white/40 mt-0.5">{isPremium ? "Premium (Active)" : "Free Plan (Active)"}</span>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setWeeklyGenerationsUsed(0);
                    addLog("DevTools: Reset weekly AI Stylist generation counts to zero.");
                  }}
                  id="ctrl-reset-gens"
                  className="bg-[#050505] p-3 rounded-2xl border border-white/5 text-white/70 hover:border-white/20 text-left flex items-center gap-3 transition-all"
                >
                  <Coins className="w-5 h-5 text-orange-400" />
                  <div>
                    <span className="text-xs font-bold block">Reset Free Credits</span>
                    <span className="text-[9px] text-white/40 mt-0.5">Reset weekly AI limit</span>
                  </div>
                </button>

                <button
                  onClick={() => {
                    if (items.length < CLOSET_LIMIT) {
                      const tempItems = [...items];
                      // Fill closet with mock items to reach threshold
                      while (tempItems.length < CLOSET_LIMIT) {
                        const randomId = `item_fill_${Math.random().toString(36).substr(2, 5)}`;
                        tempItems.push({
                          id: randomId,
                          name: `Capsule Cotton Tee ${tempItems.length + 1}`,
                          category: 'tops',
                          price: 25,
                          timesWorn: 2,
                          imageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=500&q=80",
                          color: "Classic White",
                          brand: "ThreadAI",
                          size: "M",
                          hasBgRemoved: false,
                          createdAt: new Date().toISOString()
                        });
                      }
                      setItems(tempItems);
                      addLog(`DevTools: Filled digital closet with 15 mock capsule items.`);
                    }
                  }}
                  id="ctrl-fill-closet"
                  className="bg-[#050505] p-3 rounded-2xl border border-white/5 text-white/70 hover:border-white/20 text-left flex items-center gap-3 transition-all"
                >
                  <Layers className="w-5 h-5 text-orange-400" />
                  <div>
                    <span className="text-xs font-bold block">Fill Wardrobe</span>
                    <span className="text-[9px] text-white/40 mt-0.5">Reach the 15-item limit</span>
                  </div>
                </button>

                <button
                  onClick={handleResetApp}
                  id="ctrl-reset-app"
                  className="bg-[#050505] p-3 rounded-2xl border border-white/5 text-white/70 hover:border-white/20 text-left flex items-center gap-3 transition-all"
                >
                  <RotateCcw className="w-5 h-5 text-red-400" />
                  <div>
                    <span className="text-xs font-bold block">Reset Emulator</span>
                    <span className="text-[9px] text-white/40 mt-0.5">Clear local database caches</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Simulated Live System Logs console */}
            <div className="flex-1 flex flex-col text-left">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest">Live VM Terminal Log</h4>
                <button 
                  onClick={() => setSimLogs(["Terminal logs cleared."])} 
                  className="text-[9px] text-orange-400 font-bold hover:underline"
                >
                  Clear Logs
                </button>
              </div>
              <div className="flex-1 bg-[#050505] p-4 rounded-2xl border border-white/10 font-mono text-[10px] text-[#f5f2ed]/80 space-y-1.5 overflow-y-auto max-h-[180px] h-[180px]">
                {simLogs.map((log, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="text-orange-400 shrink-0 select-none">❯</span>
                    <span className="leading-normal">{log}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Workspace signature */}
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2 text-white/30">
              <Info className="w-4 h-4 shrink-0 text-white/40" />
              <p className="text-[10px] leading-normal font-medium">
                The AI Stylist matches outfit layers in real time using your wardrobe, occasion guidelines, and local meteorological presets.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
