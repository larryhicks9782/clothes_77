import React, { useState } from 'react';
import { Shirt, Sparkles, TrendingUp, ChevronRight, Play, RotateCcw, ShieldCheck, Heart } from 'lucide-react';

interface OnboardingProps {
  onComplete: (autoSubscribe: boolean) => void;
  onRestore: () => void;
}

export default function Onboarding({ onComplete, onRestore }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: "Digitize Your Closet",
      subtitle: "Snapshot and Catalog",
      description: "Quickly catalog your tops, bottoms, outerwear, shoes, and accessories. Our background removal tool isolates your items for a clean studio-grade digital closet.",
      icon: <Shirt className="w-12 h-12 text-orange-400" />,
      colorClass: "from-orange-500/10 to-transparent",
      accentText: "Up to 15 items on our robust Free plan."
    },
    {
      title: "Smart AI Styling Studio",
      subtitle: "Tailored to Occasion & Weather",
      description: "Our styling engine connects directly with Gemini to look at your specific inventory, local weather, and occasion to offer beautiful color-coordinated outfits.",
      icon: <Sparkles className="w-12 h-12 text-orange-400" />,
      colorClass: "from-orange-500/10 to-transparent",
      accentText: "Coordinates clothing layers to keep you comfortable."
    },
    {
      title: "Cost-Per-Wear Analytics",
      subtitle: "Maximize Purchase Efficiency",
      description: "Log your daily worn outfits. Our smart dashboard calculates: Price / Times Worn = Cost-Per-Wear. Track which clothes deliver the most value for your wallet.",
      icon: <TrendingUp className="w-12 h-12 text-orange-400" />,
      colorClass: "from-orange-500/10 to-transparent",
      accentText: "Promotes an eco-friendly, highly optimized capsule wardrobe."
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Go to standard Free complete
      onComplete(false);
    }
  };

  const handleCompleteWithPremium = () => {
    onComplete(true); // Complete onboarding and immediately activate simulated Premium
  };

  return (
    <div id="onboarding" className="absolute inset-0 bg-[#050505] text-white flex flex-col z-40 overflow-hidden font-sans">
      {/* Background subtle amber gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.05)_0,transparent_100%)] pointer-events-none" />

      {/* Skip button in header */}
      <div className="p-4 flex items-center justify-between z-10">
        <span className="text-xs font-serif italic text-white/40 uppercase tracking-widest">THREADAI</span>
        <button 
          onClick={() => onComplete(false)}
          id="btn-skip-onboarding"
          className="text-xs text-white/50 hover:text-white transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col justify-center px-6 text-center z-10">
        <div className={`w-24 h-24 rounded-full bg-gradient-to-b ${steps[currentStep].colorClass} flex items-center justify-center mx-auto mb-8 shadow-xl border border-white/10 relative`}>
          {steps[currentStep].icon}
          {currentStep === 1 && (
            <div className="absolute -top-1.5 -right-1.5 bg-orange-400 text-[10px] font-bold text-black px-1.5 py-0.5 rounded-full animate-bounce">
              AI
            </div>
          )}
        </div>

        <span className="text-[10px] text-orange-400 font-mono tracking-widest font-semibold uppercase mb-1">
          {steps[currentStep].subtitle}
        </span>
        <h2 className="text-2xl font-serif italic text-white tracking-tight mb-4">
          {steps[currentStep].title}
        </h2>
        <p className="text-sm text-white/70 leading-relaxed max-w-sm mx-auto mb-6">
          {steps[currentStep].description}
        </p>

        <div className="bg-[#0c0c0c] border border-white/5 p-3 rounded-xl max-w-xs mx-auto mb-8">
          <p className="text-xs font-medium text-white/50">
            {steps[currentStep].accentText}
          </p>
        </div>

        {/* Indicator dots */}
        <div className="flex justify-center gap-2 mb-10">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentStep === i ? 'w-6 bg-orange-400' : 'w-1.5 bg-white/10'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Footer Controls */}
      <div className="p-6 bg-[#0c0c0c]/80 border-t border-white/10 z-10">
        {currentStep === steps.length - 1 ? (
          <div className="space-y-3">
            <button
              onClick={handleCompleteWithPremium}
              id="btn-onboarding-premium"
              className="w-full py-3.5 bg-orange-400 hover:bg-orange-500 text-black rounded-xl text-sm font-semibold shadow-lg shadow-orange-950/20 flex items-center justify-center gap-2 transition-all transform active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Unlock Premium Access ($4.99/mo)</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onComplete(false)}
              id="btn-onboarding-free"
              className="w-full py-3 bg-[#050505] hover:bg-neutral-900 border border-white/5 text-white/70 rounded-xl text-sm font-semibold transition-all"
            >
              Continue with Free Mode
            </button>
          </div>
        ) : (
          <div className="flex gap-3 justify-between items-center">
            <button
              onClick={onRestore}
              id="btn-onboarding-restore"
              className="text-xs text-white/40 hover:text-white font-medium px-4 py-2 transition-colors"
            >
              Restore Purchase
            </button>
            <button
              onClick={handleNext}
              id="btn-onboarding-next"
              className="py-3 px-6 bg-orange-450 hover:bg-orange-400 text-white rounded-xl text-sm font-semibold flex items-center gap-1.5 shadow-md border border-white/10 transition-all transform active:scale-95"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4 text-white" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

