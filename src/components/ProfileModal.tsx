import { useState, useEffect } from 'react';
import type { UserProfile, Targets } from '../types';
import { Settings2, Flame, TrendingUp, ArrowRight, X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  canClose: boolean;
  existingProfile: UserProfile | null;
  onSave: (profile: UserProfile, targets: Targets) => void;
}

export const ProfileModal: React.FC<Props> = ({ isOpen, onClose, canClose, existingProfile, onSave }) => {
  const [profile, setProfile] = useState<UserProfile>({
    age: 25,
    gender: 'male',
    weight: 70,
    height: 170,
    activity: 1.2,
    goal: 'recomp'
  });

  useEffect(() => {
    if (existingProfile) {
      setProfile(existingProfile);
    }
  }, [existingProfile]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Calculate Targets (Mifflin-St Jeor)
    let bmr = (10 * profile.weight) + (6.25 * profile.height) - (5 * profile.age);
    bmr += (profile.gender === 'male') ? 5 : -161;
    
    let tdee = bmr * profile.activity;
    let targetCals = 0;
    let targetPro = 0;
    let targetFat = 0;
    let targetCarb = 0;

    if (profile.goal === 'recomp') {
        targetCals = tdee * 0.88; 
        targetPro = profile.weight * 2.0; 
    } else if (profile.goal === 'bulk') {
        targetCals = tdee * 1.12; 
        targetPro = profile.weight * 1.8; 
    }

    targetFat = (targetCals * 0.25) / 9;
    const remainingCals = targetCals - (targetPro * 4) - (targetFat * 9);
    targetCarb = remainingCals / 4;

    onSave(profile, {
      calories: Math.round(targetCals),
      protein: Math.round(targetPro),
      fats: Math.round(targetFat),
      carbs: Math.round(targetCarb)
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-slide-up border border-slate-200 dark:border-slate-700 flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-800 z-10">
          <h2 className="text-xl font-bold flex items-center gap-2"><Settings2 className="text-brand-500" /> Set Your Goal</h2>
          {canClose && (
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              <X size={20} />
            </button>
          )}
        </div>
        
        <div className="p-6 overflow-y-auto">
          <form id="profileForm" onSubmit={handleSave} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Age</label>
                <input type="number" required min="15" max="100" 
                  value={profile.age} onChange={e => setProfile({...profile, age: parseFloat(e.target.value)})}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-brand-500 transition-shadow dark:text-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Gender</label>
                <select value={profile.gender} onChange={e => setProfile({...profile, gender: e.target.value as 'male'|'female'})}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-brand-500 transition-shadow dark:text-white">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Weight (kg)</label>
                <input type="number" required min="30" max="300" step="0.1" 
                  value={profile.weight} onChange={e => setProfile({...profile, weight: parseFloat(e.target.value)})}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-brand-500 transition-shadow dark:text-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Height (cm)</label>
                <input type="number" required min="100" max="250" 
                  value={profile.height} onChange={e => setProfile({...profile, height: parseFloat(e.target.value)})}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-brand-500 transition-shadow dark:text-white" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Activity Level</label>
              <select value={profile.activity} onChange={e => setProfile({...profile, activity: parseFloat(e.target.value)})}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-brand-500 transition-shadow dark:text-white">
                <option value="1.2">Sedentary (Little to no exercise)</option>
                <option value="1.375">Lightly Active (Exercise 1-3 days/wk)</option>
                <option value="1.55">Active (Exercise 3-5 days/wk)</option>
                <option value="1.725">Very Active (Hard exercise 6-7 days/wk)</option>
              </select>
            </div>

            <div className="pt-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Primary Goal</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="cursor-pointer">
                  <input type="radio" name="inpGoal" value="recomp" className="peer sr-only" 
                    checked={profile.goal === 'recomp'} onChange={() => setProfile({...profile, goal: 'recomp'})} />
                  <div className="h-full rounded-xl border-2 border-slate-200 dark:border-slate-700 p-4 hover:bg-slate-50 dark:hover:bg-slate-800 peer-checked:border-brand-500 peer-checked:bg-brand-50 dark:peer-checked:bg-brand-900/20 transition-all text-center">
                    <div className="text-brand-500 mb-2 flex justify-center"><Flame size={24} /></div>
                    <h4 className="font-bold text-sm mb-1 text-slate-800 dark:text-white">Body Recomp</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">Lose fat & build muscle.<br/>Mild deficit, high protein.</p>
                  </div>
                </label>
                
                <label className="cursor-pointer">
                  <input type="radio" name="inpGoal" value="bulk" className="peer sr-only"
                    checked={profile.goal === 'bulk'} onChange={() => setProfile({...profile, goal: 'bulk'})} />
                  <div className="h-full rounded-xl border-2 border-slate-200 dark:border-slate-700 p-4 hover:bg-slate-50 dark:hover:bg-slate-800 peer-checked:border-brand-500 peer-checked:bg-brand-50 dark:peer-checked:bg-brand-900/20 transition-all text-center">
                    <div className="text-spice-500 mb-2 flex justify-center"><TrendingUp size={24} /></div>
                    <h4 className="font-bold text-sm mb-1 text-slate-800 dark:text-white">Clean Bulking</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">Maximize muscle gain.<br/>Mild surplus, mod protein.</p>
                  </div>
                </label>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 sticky bottom-0 z-10">
              <button type="submit" className="w-full bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-brand-500/30 flex justify-center items-center gap-2">
                Generate My Plan <ArrowRight size={20} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
