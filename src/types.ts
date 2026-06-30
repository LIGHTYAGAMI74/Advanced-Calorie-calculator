export interface UserProfile {
  age: number;
  gender: 'male' | 'female';
  weight: number;
  height: number;
  activity: number;
  goal: 'recomp' | 'bulk';
}

export interface Targets {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface FoodLogItem {
  id: string;
  meal: string;
  name: string;
  unit: string;
  qty: number;
  cals: number;
  p: number;
  c: number;
  f: number;
  timestamp: number;
}
