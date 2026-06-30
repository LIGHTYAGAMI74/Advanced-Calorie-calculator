import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Plus, X, Loader2, Utensils } from 'lucide-react';
import type { FoodLogItem } from '../types';
import { indianFoods } from '../data/indianFoods';

interface Props {
  onAddFood: (item: FoodLogItem) => void;
}

export const FoodSearch: React.FC<Props> = ({ onAddFood }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedFood, setSelectedFood] = useState<any | null>(null);
  
  const [meal, setMeal] = useState('Breakfast');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (query.length > 1) {
        searchFood(query);
      } else {
        setResults([]);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const searchFood = async (q: string) => {
    // 1. Search local database first
    const queryLower = q.toLowerCase();
    const localMatches = indianFoods.filter(
      f => f.product_name.toLowerCase().includes(queryLower) || 
           f.brands.toLowerCase().includes(queryLower)
    );

    setResults(localMatches);

    // 2. Fetch from Open Food Facts if query is long enough
    if (q.length <= 2) {
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const res = await axios.get(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=10`
      );
      
      const apiProducts = res.data.products || [];
      const validApiProducts = apiProducts.filter(
        (p: any) => p.product_name && p.nutriments && 
          (p.nutriments['energy-kcal_100g'] !== undefined || p.nutriments['energy-kcal'] !== undefined)
      );

      // 3. Combine and deduplicate
      setResults(prev => {
        const combined = [...prev];
        const existingCodes = new Set(combined.map(item => item.code || item.id));
        const existingNames = new Set(combined.map(item => item.product_name.toLowerCase()));

        for (const prod of validApiProducts) {
          const prodCode = prod.code || prod.id;
          const prodName = prod.product_name.toLowerCase();
          if (!existingCodes.has(prodCode) && !existingNames.has(prodName)) {
            combined.push(prod);
          }
        }
        return combined.slice(0, 15);
      });
    } catch (err) {
      console.warn("OpenFoodFacts API search failed or rate-limited: ", err);
      // Keep the local results and don't overwrite them with empty array
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (food: any) => {
    setQuery('');
    setResults([]);
    
    const cals = food.nutriments?.['energy-kcal_100g'] || food.nutriments?.['energy-kcal'] || 0;
    const p = food.nutriments?.proteins_100g || 0;
    const c = food.nutriments?.carbohydrates_100g || 0;
    const f = food.nutriments?.fat_100g || 0;

    setSelectedFood({
      id: food.code || food.id || Date.now().toString(),
      name: food.product_name,
      brand: food.brands,
      unit: food.serving_size ? food.serving_size : '100g',
      cals, p, c, f
    });
    setQty(1);
  };

  const handleAdd = () => {
    if (!selectedFood || qty <= 0) return;

    onAddFood({
      id: Date.now().toString(),
      meal,
      name: selectedFood.name,
      unit: selectedFood.unit,
      qty: qty,
      cals: Math.round(selectedFood.cals * qty),
      p: Math.round(selectedFood.p * qty),
      c: Math.round(selectedFood.c * qty),
      f: Math.round(selectedFood.f * qty),
      timestamp: Date.now()
    });

    setSelectedFood(null);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 sticky top-24">
      <div className="p-6">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Search className="text-brand-500 w-5 h-5" /> 
          Search Food Database
        </h3>

        {!selectedFood ? (
          <div className="relative animate-fade-in">
            <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search Indian food... (e.g. Dal, Paneer)" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none text-sm dark:text-white"
            />
            {loading && <Loader2 className="absolute right-3 top-3 w-5 h-5 text-brand-500 animate-spin" />}
            
            {results.length > 0 && (
              <div className="absolute z-20 w-full mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                {results.map(r => {
                  const rCals = r.nutriments?.['energy-kcal_100g'] || r.nutriments?.['energy-kcal'] || 0;
                  return (
                    <div key={r.code || r.id} onClick={() => handleSelect(r)} className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer border-b border-slate-100 dark:border-slate-700 last:border-0">
                      <div className="font-semibold text-sm text-slate-800 dark:text-slate-200">{r.product_name}</div>
                      <div className="text-xs text-slate-500">{r.brands ? r.brands.split(',')[0] + ' • ' : ''} {Math.round(rCals)} kcal</div>
                    </div>
                  );
                })}
              </div>
            )}
            
            {!query && (
              <div className="text-center py-10 px-4">
                <div className="bg-brand-50 dark:bg-brand-900/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 text-brand-500">
                  <Utensils className="w-8 h-8" />
                </div>
                <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200">What did you eat?</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Search real data tailored for Indian cuisine.</p>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4 border border-slate-100 dark:border-slate-600 animate-slide-up">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-slate-800 dark:text-white text-sm pr-4">{selectedFood.name}</h4>
              <button onClick={() => setSelectedFood(null)} className="text-slate-400 hover:text-red-500 flex-shrink-0">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">{selectedFood.brand ? selectedFood.brand + ' • ' : ''} Base: {selectedFood.unit} ({Math.round(selectedFood.cals)} kcal)</p>
            
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1">Meal</label>
                <select value={meal} onChange={(e) => setMeal(e.target.value)} className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1.5 text-sm focus:ring-1 focus:ring-brand-500 outline-none dark:text-white">
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Snack">Snack</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1">Multiplier</label>
                <input type="number" value={qty} onChange={(e) => setQty(parseFloat(e.target.value))} min="0.1" step="0.1" className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1.5 text-sm focus:ring-1 focus:ring-brand-500 outline-none text-center dark:text-white" />
              </div>
            </div>

            <div className="flex justify-between items-center text-xs font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 rounded-lg p-2">
              <span className="flex flex-col items-center"><span className="font-bold text-brand-600 dark:text-brand-400">{Math.round(selectedFood.cals * qty)}</span> kcal</span>
              <span className="flex flex-col items-center"><span>{Math.round(selectedFood.p * qty)}</span> P</span>
              <span className="flex flex-col items-center"><span>{Math.round(selectedFood.c * qty)}</span> C</span>
              <span className="flex flex-col items-center"><span>{Math.round(selectedFood.f * qty)}</span> F</span>
            </div>

            <button onClick={handleAdd} className="w-full mt-4 bg-brand-500 hover:bg-brand-600 text-white font-medium py-2 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm shadow-brand-500/30">
              <Plus className="w-4 h-4" /> Add to Log
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
