import React, { useState } from 'react';
import { Sparkles, Check, ChevronRight, X, CreditCard, ShieldCheck } from 'lucide-react';
import { PREMIUM_MONTHLY_PRICE, PREMIUM_YEARLY_PRICE } from '../data';

interface PremiumPaywallProps {
  onClose?: () => void;
  onSubscribe: () => void;
  onRestore: () => void;
}

export default function PremiumPaywall({ onClose, onSubscribe, onRestore }: PremiumPaywallProps) {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handlePurchase = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
    }, 1800);
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    onSubscribe();
    if (onClose) onClose();
  };

  const features = [
    { title: "Unlimited Digital Closet", desc: "Upload and organize all your clothes (Free limit: 15 items)" },
    { title: "Studio AI Background Remover", desc: "Isolate items automatically for a professional wardrobe look" },
    { title: "Unlimited AI Stylist Outfits", desc: "Daily tailored layering, styling suggestions, and prompt filters" },
    { title: "Cost-Per-Wear Analytics", desc: "Track purchase efficiency, top-worn assets, and wardrobe value" },
    { title: "Zero Ads Experience", desc: "Instantly disable AdMob banner ads and logging interstitials" }
  ];

  return (
    <div id="premium-paywall" className="absolute inset-0 bg-[#050505] text-white flex flex-col z-50 overflow-y-auto font-sans">
      {/* Background Gradient */}
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-orange-900/10 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="relative flex items-center justify-between p-4 border-b border-white/10 bg-[#050505]">
        <button 
          onClick={onClose}
          id="btn-close-paywall" 
          className="p-1 hover:bg-[#111] rounded-full transition-colors"
          disabled={isProcessing}
        >
          <X className="w-5 h-5 text-white/50" />
        </button>
        <span className="text-xs font-serif italic tracking-widest text-white/80 font-semibold">THREADAI PRO</span>
        <button 
          onClick={onRestore}
          id="btn-restore-paywall" 
          className="text-xs text-white/50 hover:text-white transition-colors"
          disabled={isProcessing}
        >
          Restore
        </button>
      </div>

      <div className="flex-1 p-6 flex flex-col justify-between relative z-10 bg-[#050505]">
        {/* Title & Badge */}
        <div className="text-center mt-2 mb-6">
          <div className="inline-flex items-center gap-1.5 bg-orange-400 text-black text-[10px] font-bold px-3 py-1 rounded-full mb-3 shadow-md animate-pulse">
            <Sparkles className="w-3.5 h-3.5 text-black" />
            <span>UNLOCK UNLIMITED STYLING</span>
          </div>
          <h2 className="text-2xl font-serif italic tracking-tight text-white mb-2">Elevate Your Wardrobe</h2>
          <p className="text-sm text-white/60 max-w-xs mx-auto">
            Save money, buy smarter, and let AI coordinate your perfect daily fits.
          </p>
        </div>

        {/* Feature List */}
        <div className="space-y-4 mb-8">
          {features.map((f, i) => (
            <div key={i} className="flex gap-3 items-start bg-[#0c0c0c] p-3 rounded-xl border border-white/10 hover:border-orange-500/20 transition-all">
              <div className="mt-0.5 p-1 bg-orange-400/10 text-orange-400 rounded-lg">
                <Check className="w-4 h-4 stroke-[3px]" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">{f.title}</h4>
                <p className="text-xs text-white/50 mt-0.5 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing Selection */}
        <div className="space-y-3 mb-6">
          <div 
            onClick={() => setSelectedPlan('monthly')}
            className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex justify-between items-center ${
              selectedPlan === 'monthly' 
                ? 'border-orange-400 bg-orange-500/5' 
                : 'border-white/5 bg-[#0c0c0c] hover:border-white/10'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedPlan === 'monthly' ? 'border-orange-400' : 'border-white/10'}`}>
                {selectedPlan === 'monthly' && <div className="w-2 h-2 rounded-full bg-orange-400" />}
              </div>
              <div>
                <span className="text-sm font-bold block">Monthly Access</span>
                <span className="text-xs text-white/40">Billed monthly. Cancel anytime.</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold text-white">{PREMIUM_MONTHLY_PRICE}</span>
              <span className="text-xs text-white/40 block">/ mo</span>
            </div>
          </div>

          <div 
            onClick={() => setSelectedPlan('yearly')}
            className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex justify-between items-center relative ${
              selectedPlan === 'yearly' 
                ? 'border-orange-400 bg-orange-500/5' 
                : 'border-white/5 bg-[#0c0c0c] hover:border-white/10'
            }`}
          >
            <div className="absolute -top-3 right-4 bg-orange-400 text-black text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
              SAVE 50%
            </div>
            <div className="flex items-center gap-3">
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedPlan === 'yearly' ? 'border-orange-400' : 'border-white/10'}`}>
                {selectedPlan === 'yearly' && <div className="w-2 h-2 rounded-full bg-orange-400" />}
              </div>
              <div>
                <span className="text-sm font-bold block">Yearly Membership</span>
                <span className="text-xs text-white/40">Best Value • $2.49/mo equivalent</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold text-white">{PREMIUM_YEARLY_PRICE}</span>
              <span className="text-xs text-white/40 block">/ yr</span>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="space-y-3">
          <button
            onClick={handlePurchase}
            id="btn-subscribe-cta"
            className="w-full py-3.5 px-4 bg-orange-400 hover:bg-orange-500 text-black font-semibold rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all text-sm transform active:scale-[0.98]"
            disabled={isProcessing}
          >
            {isProcessing ? (
              <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-black" />
                <span>Continue to Checkout</span>
                <ChevronRight className="w-4 h-4 text-black" />
              </>
            )}
          </button>
          
          <p className="text-[10px] text-white/40 text-center leading-relaxed">
            Secured via Google Play Billing. Subscription automatically renews at selected price unless cancelled. Privacy Policy & Terms apply.
          </p>
        </div>
      </div>

      {/* Simulated Google Play Billing Flow */}
      {isProcessing && (
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-end justify-center z-50">
          <div className="bg-[#0c0c0c] w-full rounded-t-3xl border-t border-white/10 p-6 animate-slide-up max-w-md">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-orange-400 flex items-center justify-center font-bold text-sm text-black">T</div>
                <div>
                  <h3 className="font-serif italic text-sm text-white">ThreadAI Pro</h3>
                  <p className="text-[10px] text-white/45">Google Play Billing</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-white">{selectedPlan === 'monthly' ? PREMIUM_MONTHLY_PRICE : PREMIUM_YEARLY_PRICE}</span>
                <span className="text-[10px] text-white/40 block">plus tax</span>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 bg-[#050505] p-3 rounded-lg border border-white/10">
                <CreditCard className="w-5 h-5 text-white/60" />
                <div className="text-left flex-1">
                  <p className="text-xs font-semibold text-white">G-Pay Wallet •••• 9876</p>
                  <p className="text-[10px] text-white/40">Expires 09/29</p>
                </div>
                <div className="text-xs text-white/40 font-mono">VISA</div>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-white/40 text-left">
                <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <span>Immediate access will be granted. Cancel in Google Play Subscriptions anytime.</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setIsProcessing(false)}
                className="flex-1 py-3 bg-[#111] hover:bg-neutral-900 border border-white/5 text-white rounded-xl text-sm font-semibold transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  setIsProcessing(false);
                  setShowSuccess(true);
                }}
                className="flex-1 py-3 bg-orange-400 hover:bg-orange-500 text-black rounded-xl text-sm font-semibold shadow-lg transition-all"
              >
                1-Tap Subscribe
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Purchase Success Modal */}
      {showSuccess && (
        <div className="absolute inset-0 bg-[#050505]/95 flex items-center justify-center p-6 z-50">
          <div className="bg-[#0c0c0c] border border-white/10 p-8 rounded-3xl text-center max-w-sm w-full shadow-2xl">
            <div className="w-16 h-16 bg-gradient-to-b from-orange-400 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg animate-bounce">
              <Sparkles className="w-8 h-8 text-black" />
            </div>
            <h3 className="text-xl font-serif italic text-white mb-2">Welcome to ThreadAI Pro!</h3>
            <p className="text-xs text-white/70 leading-relaxed mb-6">
              Your subscription was activated successfully via Google Play. You now have unlimited clothing uploads, studio background removal, and personalized Cost-Per-Wear analytics!
            </p>
            <button
              onClick={handleSuccessClose}
              id="btn-success-close"
              className="w-full py-3 bg-orange-400 text-black rounded-xl text-sm font-semibold hover:bg-orange-500 transition-all transform active:scale-95"
            >
              Start Dressing Smart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

