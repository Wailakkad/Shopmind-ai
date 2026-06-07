import React, { useState, useEffect } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Topbar } from '../layout/Topbar';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Sparkles, Shield, User, Mail, CreditCard, Check, ShieldAlert, KeyRound, Loader2 } from 'lucide-react';

interface SettingsPageProps {
  onNavigate: (route: string) => void;
  triggerUpgrade?: boolean;
}

const defaultUser = {
  _id: 'user_default',
  name: 'Guest',
  email: 'guest@shopmind.ai',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256',
  plan: 'free' as 'free' | 'pro',
};

export const SettingsPage: React.FC<SettingsPageProps> = ({ onNavigate, triggerUpgrade = false }) => {
  const [user, setUser] = useState(defaultUser);
  const [profileName, setProfileName] = useState(user.name);
  const [profileEmail, setProfileEmail] = useState('guest@shopmind.ai');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Upgrade simulator state
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [upgradeComplete, setUpgradeComplete] = useState(false);

  useEffect(() => {
    if (user) {
      setProfileName(user.name);
      setProfileEmail(user.email);
    }
  }, [user]);

  useEffect(() => {
    if (triggerUpgrade) {
      setShowUpgradeModal(true);
    }
  }, [triggerUpgrade]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileName.trim() || !profileEmail.trim()) return;

    setIsSaving(true);
    setSaveSuccess(false);

    setTimeout(() => {
      setUser(prev => ({ ...prev, name: profileName, plan: prev.plan }));
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
      setIsSaving(false);
    }, 500);
  };

  const handleSimulatedPayment = () => {
    setIsUpgrading(true);

    setTimeout(() => {
      setUser(prev => ({ ...prev, plan: 'pro' }));
      setIsUpgrading(false);
      setUpgradeComplete(true);

      setTimeout(() => {
        setShowUpgradeModal(false);
        setUpgradeComplete(false);
      }, 2200);
    }, 1800);
  };

  const PRO_BENEFITS = [
    'Unlimited conversational product queries (no daily cap)',
    'Full access to advanced DeepSeek & Gemini reasoning models',
    'Dense multimodal visual upload capability (picture searching)',
    'Priority high-throughput low-latency vector returns',
    'Custom product bookmarking & saved catalogs (Up next)'
  ];

  return (
    <div className="min-h-screen bg-bg-base flex flex-col justify-between font-sans overflow-x-hidden selection:bg-gold-primary/20 selection:text-gold-primary">
      
      {/* Global app header Nav */}
      <Topbar onNavigate={onNavigate} currentRoute="/settings" />

      {/* Main panel */}
      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex flex-col gap-10 select-none">
        
        <div className="flex flex-col gap-1">
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-text-primary uppercase tracking-wide">
            Account Workspace
          </h1>
          <p className="text-xs text-text-secondary">Manage credentials, review limits, and calibrate search parameters</p>
        </div>

        {user && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            
            {/* PROFILE DETAILS CONFIGS (Lhs 2 cols) */}
            <form onSubmit={handleSaveProfile} className="md:col-span-2 bg-bg-surface border border-border-subtle rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-md">
              
              <div className="flex items-center gap-2 border-b border-border-subtle pb-4">
                <User size={16} className="text-gold-primary" />
                <h2 className="font-display font-bold text-sm text-text-primary uppercase tracking-wider">
                  Profile Information
                </h2>
              </div>

              {/* Avatar section (80px height size xl with golden ring) */}
              <div className="flex flex-col sm:flex-row items-center gap-5 pb-2">
                <Avatar
                  src={user.avatar}
                  name={user.name}
                  size="xl"
                  goldRing={user.plan === 'pro'}
                />

                <div className="flex flex-col text-center sm:text-left gap-1.5 select-none">
                  <span className="text-sm font-bold text-text-primary">Profile Photo</span>
                  <span className="text-[10px] text-text-muted leading-relaxed max-w-[240px]">
                    Gold Ring activates automatically upon upgrade to the premium ShopMind Pro tier
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <Input
                  label="Display Profile Name"
                  type="text"
                  placeholder="Alex Johnson"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                />

                <Input
                  label="Verified Email Address"
                  type="email"
                  placeholder="alex@email.com"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                />
              </div>

              {saveSuccess && (
                <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 rounded-lg text-emerald-400 text-xs flex items-center gap-2">
                  <Check size={14} />
                  <span>Profile parameters updated successfully!</span>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                disabled={isSaving || !profileName.trim() || !profileEmail.trim()}
                className="w-full sm:w-fit px-8 py-3.5 mt-2 text-xs font-bold bg-gradient-to-r from-gold-primary to-gold-deep cursor-pointer"
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </Button>

            </form>

            {/* BILLING AND MEMBERSHIP PLANS BOX (Rhs 1 col) */}
            <div className="bg-bg-surface border border-border-subtle rounded-2xl p-6 flex flex-col gap-6 shadow-md">
              
              <div className="flex items-center gap-2 border-b border-border-subtle pb-4">
                <CreditCard size={15} className="text-gold-primary" />
                <h2 className="font-display font-bold text-sm text-text-primary uppercase tracking-wider">
                  Plan Details
                </h2>
              </div>

              {/* Active Tier status banner */}
              <div className="bg-bg-input border border-border-medium rounded-xl p-4 flex flex-col gap-2 relative overflow-hidden">
                <span className="text-[10px] text-text-muted uppercase font-bold tracking-wider select-none">Current Plan</span>
                
                <div className="flex items-baseline justify-between">
                  <span className="text-xl font-display font-extrabold text-white capitalize select-text">
                    {user.plan === 'pro' ? 'ShopMind Pro 🌟' : 'Free Demo Tier'}
                  </span>
                  
                  <Badge variant={user.plan === 'pro' ? 'accent' : 'secondary'}>
                    {user.plan === 'pro' ? 'Unlimited' : '10 / day'}
                  </Badge>
                </div>
              </div>

              {/* Benefits list details */}
              <div className="flex flex-col gap-3 mt-1">
                <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider select-none">Included Benefits</span>
                <div className="flex flex-col gap-2.5">
                  {PRO_BENEFITS.slice(0, user.plan === 'pro' ? 5 : 2).map((benefit, i) => (
                    <div key={i} className="flex gap-2 items-start text-xs text-text-secondary leading-normal">
                      <Check size={12} className="text-gold-primary flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                  {user.plan !== 'pro' && (
                    <div className="text-[10px] text-text-muted font-sans italic mt-1 leading-relaxed">
                      Upgrade to Pro to unlock 3 additional features, premium multimodals, and unlimited queries.
                    </div>
                  )}
                </div>
              </div>

              {/* Plan Action Trigger CTAs */}
              {user.plan !== 'pro' ? (
                <Button
                  variant="primary"
                  onClick={() => setShowUpgradeModal(true)}
                  className="w-full py-3.5 text-xs font-bold bg-gradient-to-r from-gold-primary to-gold-deep cursor-pointer"
                >
                  Upgrade to Pro — $19/mo
                </Button>
              ) : (
                <div className="w-full text-center py-2.5 px-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-sans font-bold text-xs rounded-xl flex items-center justify-center gap-1.5">
                  <Check size={14} />
                  <span>Pro Membership Active</span>
                </div>
              )}

            </div>

          </div>
        )}

      </main>

      {/* BILLING CHECKOUT PAYMENTS MODAL */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 backdrop-blur-sm select-none">
          <div className="bg-bg-surface border border-gold-primary rounded-2xl max-w-md w-full p-6 sm:p-8 relative shadow-[0_12px_50px_rgba(201,168,50,0.18)]">
            
            {/* Close modal */}
            {!isUpgrading && !upgradeComplete && (
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="absolute right-4 top-4 p-2 text-text-muted hover:text-white rounded-lg hover:bg-bg-hover cursor-pointer"
              >
                ✕
              </button>
            )}

            {/* UPGRADE SUBMISSION INTERMEDIATES */}
            {upgradeComplete ? (
              <div className="text-center flex flex-col items-center justify-center py-6 gap-5">
                <div className="w-16 h-16 rounded-full bg-gold-primary text-black flex items-center justify-center shadow-[0_0_24px_rgba(201,168,50,0.4)] animate-bounce mb-2">
                  <Check size={32} className="stroke-[3]" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display font-extrabold text-xl text-text-primary uppercase tracking-wide">
                    Payment Successful!
                  </h3>
                  <p className="text-xs text-text-secondary max-w-sm px-4 leading-relaxed">
                    Welcome to **ShopMind Pro** 🌟. Your golden ring profile ring, advanced models, and unlimited search thresholds have been successfully provisioned.
                  </p>
                </div>
              </div>
            ) : isUpgrading ? (
              <div className="text-center flex flex-col items-center justify-center py-10 gap-5 select-none">
                <Loader2 size={32} className="text-gold-primary animate-spin" />
                <div className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-text-primary tracking-wide">Establishing Secured Stripe Connection...</span>
                  <span className="text-[10px] text-text-muted">Encrypting credential digests and synchronizing wallets</span>
                </div>
              </div>
            ) : (
              // INITIAL BILLING CARD CONTENT
              <div className="flex flex-col gap-6">
                <div className="text-center flex flex-col gap-1 pb-2">
                  <div className="w-12 h-12 bg-gold-primary/10 border border-gold-primary/20 text-gold-primary rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Sparkles size={22} className="animate-pulse" />
                  </div>
                  <h3 className="font-display font-extrabold text-lg text-text-primary">Complete Pro Upgrade</h3>
                  <p className="text-xs text-text-secondary leading-snug">
                    Instant deployment. Zero billing latency. Cancel anytime in one click.
                  </p>
                </div>

                {/* Simulated payment detail lines */}
                <div className="bg-bg-input border border-border-medium rounded-xl p-4 flex flex-col gap-2 font-mono text-xs">
                  <div className="flex justify-between items-center text-text-secondary">
                    <span>ShopMind Pro Seat (Monthly)</span>
                    <span className="font-bold text-text-primary">$19.00</span>
                  </div>
                  <div className="flex justify-between items-center text-text-secondary">
                    <span>Tax / Transaction processing</span>
                    <span className="font-bold text-text-primary">$0.00</span>
                  </div>
                  <div className="w-full h-px bg-border-medium my-1" />
                  <div className="flex justify-between items-center text-gold-primary font-bold">
                    <span>Total Billing Cost</span>
                    <span>$19.00 / month</span>
                  </div>
                </div>

                {/* Secure Badge credit notice */}
                <div className="flex gap-2 items-center text-[10px] text-text-muted justify-center">
                  <Shield size={12} className="text-emerald-500" />
                  <span>Secured 256-bit encrypted bank checkout gateway simulation</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-2">
                  <Button
                    variant="secondary"
                    onClick={() => setShowUpgradeModal(false)}
                    className="w-full sm:w-1/3 py-3 font-semibold cursor-pointer border-border-medium text-text-secondary hover:text-white"
                  >
                    Close
                  </Button>
                  <Button
                    variant="primary"
                    onClick={handleSimulatedPayment}
                    className="w-full sm:w-2/3 py-3 font-bold cursor-pointer bg-gradient-to-r from-gold-primary to-gold-deep"
                  >
                    Confirm & Purchase
                  </Button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

export default SettingsPage;
