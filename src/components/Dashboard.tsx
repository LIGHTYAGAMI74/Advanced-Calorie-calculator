import type { Targets, FoodLogItem } from '../types';
import { Activity } from 'lucide-react';

interface Props {
  targets: Targets;
  foodLog: FoodLogItem[];
  profileName: string;
}

export const Dashboard: React.FC<Props> = ({ targets, foodLog, profileName }) => {
  const consumed = foodLog.reduce(
    (acc, item) => {
      acc.calories += item.cals;
      acc.protein += item.p;
      acc.carbs += item.c;
      acc.fats += item.f;
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );

  const getWidth = (val: number, target: number) => {
    if (!target) return 0;
    const p = (val / target) * 100;
    return p > 100 ? 100 : p;
  };

  const remainingCals = Math.max(0, targets.calories - consumed.calories);
  const calPercent = Math.min(1, consumed.calories / (targets.calories || 1));
  const circumference = 80 * 2 * Math.PI;
  const offset = circumference - calPercent * circumference;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-brand-600 to-brand-400 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute -right-10 -top-10 opacity-20">
          <Activity size={192} />
        </div>
        <h2 className="text-2xl font-bold mb-1">Your Daily Summary</h2>
        <p className="text-brand-50">{targets.calories} kcal Target • {profileName}</p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="relative flex-shrink-0 flex flex-col items-center justify-center">
            <svg className="w-48 h-48">
              <circle className="text-slate-100 dark:text-slate-700" strokeWidth="12" stroke="currentColor" fill="transparent" r="80" cx="96" cy="96" />
              <circle
                className={`progress-ring__circle drop-shadow-md ${consumed.calories > targets.calories ? 'text-red-500' : 'text-brand-500'}`}
                strokeWidth="12"
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r="80"
                cx="96"
                cy="96"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Remaining</span>
              <span className="text-3xl font-extrabold text-slate-800 dark:text-white">{remainingCals}</span>
              <span className="text-xs font-medium text-slate-400 mt-1">kcal</span>
            </div>
          </div>

          <div className="flex-grow w-full space-y-5">
            <div>
              <div className="flex justify-between text-sm font-medium mb-1.5">
                <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-blue-500"></div> Protein</span>
                <span><span>{Math.round(consumed.protein)}</span> / <span className="text-slate-500">{targets.protein}</span>g</span>
              </div>
              <div className="h-3 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full transition-all duration-500 ease-out" style={{ width: `${getWidth(consumed.protein, targets.protein)}%` }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm font-medium mb-1.5">
                <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-spice-500"></div> Carbs</span>
                <span><span>{Math.round(consumed.carbs)}</span> / <span className="text-slate-500">{targets.carbs}</span>g</span>
              </div>
              <div className="h-3 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-spice-500 rounded-full transition-all duration-500 ease-out" style={{ width: `${getWidth(consumed.carbs, targets.carbs)}%` }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm font-medium mb-1.5">
                <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-red-400"></div> Fats</span>
                <span><span>{Math.round(consumed.fats)}</span> / <span className="text-slate-500">{targets.fats}</span>g</span>
              </div>
              <div className="h-3 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-red-400 rounded-full transition-all duration-500 ease-out" style={{ width: `${getWidth(consumed.fats, targets.fats)}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
