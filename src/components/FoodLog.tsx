import type { FoodLogItem } from '../types';
import { Trash2, List } from 'lucide-react';

interface Props {
  foodLog: FoodLogItem[];
  onDeleteFood: (id: string) => void;
}

export const FoodLog: React.FC<Props> = ({ foodLog, onDeleteFood }) => {
  const meals = ['Breakfast', 'Lunch', 'Snack', 'Dinner'];

  if (foodLog.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
          <List className="text-brand-500" /> Today's Log
        </h2>
        <div className="text-center py-8 text-slate-400">
          <p>No food logged yet today.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
      <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
        <List className="text-brand-500" /> Today's Log
      </h2>
      
      <div className="space-y-6">
        {meals.map(meal => {
          const items = foodLog.filter(i => i.meal === meal);
          if (items.length === 0) return null;
          
          return (
            <div key={meal} className="mb-4">
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-3 border-b border-slate-100 dark:border-slate-700 pb-2">
                {meal}
              </h3>
              <div className="space-y-3">
                {items.map(item => (
                  <div key={item.id} className="flex items-center justify-between bg-slate-50 dark:bg-slate-700/30 p-3 rounded-xl border border-slate-100 dark:border-slate-700">
                    <div className="flex-grow pr-4">
                      <h4 className="font-semibold text-slate-800 dark:text-slate-100 text-sm truncate max-w-[200px] md:max-w-xs" title={item.name}>{item.name}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{item.qty} x {item.unit} • {item.cals} kcal</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="hidden sm:flex text-xs font-medium text-slate-500 gap-3">
                        <span className="w-8 text-center">{item.p}P</span>
                        <span className="w-8 text-center">{item.c}C</span>
                        <span className="w-8 text-center">{item.f}F</span>
                      </div>
                      <button onClick={() => onDeleteFood(item.id)} className="text-slate-400 hover:text-red-500 p-1 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
