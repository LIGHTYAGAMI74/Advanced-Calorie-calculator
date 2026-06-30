import { useState, useEffect } from 'react';
import type { UserProfile, Targets, FoodLogItem } from './types';
import { ProfileModal } from './components/ProfileModal';
import { Dashboard } from './components/Dashboard';
import { FoodSearch } from './components/FoodSearch';
import { FoodLog } from './components/FoodLog';
import { Leaf, Moon, Sun, User } from 'lucide-react';

function App() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [targets, setTargets] = useState<Targets | null>(null);
  const [foodLog, setFoodLog] = useState<FoodLogItem[]>([]);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // Load from local storage
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }

    const savedProfile = localStorage.getItem('swaad_profile');
    const savedTargets = localStorage.getItem('swaad_targets');
    const savedDate = localStorage.getItem('swaad_date');
    const savedLog = localStorage.getItem('swaad_log');
    
    const today = new Date().toLocaleDateString();

    if (savedProfile && savedTargets) {
      setProfile(JSON.parse(savedProfile));
      setTargets(JSON.parse(savedTargets));
      if (savedDate === today && savedLog) {
        setFoodLog(JSON.parse(savedLog));
      } else {
        localStorage.setItem('swaad_date', today);
        setFoodLog([]);
      }
    } else {
      setIsProfileModalOpen(true);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
    localStorage.setItem('theme', newTheme);
  };

  const handleSaveProfile = (p: UserProfile, t: Targets) => {
    setProfile(p);
    setTargets(t);
    localStorage.setItem('swaad_profile', JSON.stringify(p));
    localStorage.setItem('swaad_targets', JSON.stringify(t));
    setIsProfileModalOpen(false);
  };

  const handleAddFood = (item: FoodLogItem) => {
    const newLog = [...foodLog, item];
    setFoodLog(newLog);
    localStorage.setItem('swaad_log', JSON.stringify(newLog));
  };

  const handleDeleteFood = (id: string) => {
    const newLog = foodLog.filter(i => i.id !== id);
    setFoodLog(newLog);
    localStorage.setItem('swaad_log', JSON.stringify(newLog));
  };

  return (
    <>
      <nav className="sticky top-0 z-40 glass-panel border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-brand-500 p-1.5 rounded-lg text-white">
                <Leaf size={20} />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-brand-400 hidden sm:inline-block">
                Swaad & Macros
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300">
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button onClick={() => setIsProfileModalOpen(true)} className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 px-3 py-1.5 rounded-full transition-colors font-medium text-sm text-slate-700 dark:text-slate-200">
                <User size={16} />
                <span>{profile ? 'Edit Profile' : 'Setup Profile'}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {profile && targets ? (
        <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 gap-8 grid grid-cols-1 lg:grid-cols-12 animate-fade-in">
          <div className="lg:col-span-8 space-y-6">
            <Dashboard targets={targets} foodLog={foodLog} profileName={profile.goal === 'recomp' ? 'Body Recomp' : 'Clean Bulking'} />
            <FoodLog foodLog={foodLog} onDeleteFood={handleDeleteFood} />
          </div>
          <div className="lg:col-span-4 space-y-6">
            <FoodSearch onAddFood={handleAddFood} />
          </div>
        </main>
      ) : null}

      <ProfileModal 
        isOpen={isProfileModalOpen} 
        onClose={() => setIsProfileModalOpen(false)} 
        canClose={profile !== null}
        existingProfile={profile}
        onSave={handleSaveProfile} 
      />
    </>
  );
}

export default App;
