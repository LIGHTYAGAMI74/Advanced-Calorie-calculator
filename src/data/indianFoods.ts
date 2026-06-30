export interface LocalFood {
  code: string;
  product_name: string;
  brands: string;
  serving_size: string;
  nutriments: {
    'energy-kcal_100g': number;
    'energy-kcal'?: number;
    proteins_100g: number;
    carbohydrates_100g: number;
    fat_100g: number;
  };
}

export const indianFoods: LocalFood[] = [
  // Breads & Grains
  {
    code: 'local_roti',
    product_name: 'Roti / Chapati (Whole Wheat)',
    brands: 'Homemade',
    serving_size: '1 piece',
    nutriments: {
      'energy-kcal_100g': 70,
      proteins_100g: 2.5,
      carbohydrates_100g: 15,
      fat_100g: 0.5
    }
  },
  {
    code: 'local_aloo_paratha',
    product_name: 'Aloo Paratha',
    brands: 'Homemade',
    serving_size: '1 piece',
    nutriments: {
      'energy-kcal_100g': 220,
      proteins_100g: 4.5,
      carbohydrates_100g: 35,
      fat_100g: 7
    }
  },
  {
    code: 'local_paneer_paratha',
    product_name: 'Paneer Paratha',
    brands: 'Homemade',
    serving_size: '1 piece',
    nutriments: {
      'energy-kcal_100g': 290,
      proteins_100g: 10,
      carbohydrates_100g: 36,
      fat_100g: 11
    }
  },
  {
    code: 'local_butter_naan',
    product_name: 'Butter Naan',
    brands: 'Restaurant Style',
    serving_size: '1 piece',
    nutriments: {
      'energy-kcal_100g': 300,
      proteins_100g: 8,
      carbohydrates_100g: 50,
      fat_100g: 8
    }
  },
  {
    code: 'local_tandoori_roti',
    product_name: 'Tandoori Roti (Plain)',
    brands: 'Restaurant Style',
    serving_size: '1 piece',
    nutriments: {
      'energy-kcal_100g': 110,
      proteins_100g: 4,
      carbohydrates_100g: 22,
      fat_100g: 0.5
    }
  },
  {
    code: 'local_white_rice',
    product_name: 'Plain White Rice (Cooked)',
    brands: 'Homemade',
    serving_size: '1 bowl (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 200,
      proteins_100g: 4,
      carbohydrates_100g: 44,
      fat_100g: 0.4
    }
  },
  {
    code: 'local_brown_rice',
    product_name: 'Brown Rice (Cooked)',
    brands: 'Homemade',
    serving_size: '1 bowl (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 170,
      proteins_100g: 4,
      carbohydrates_100g: 36,
      fat_100g: 1.5
    }
  },
  {
    code: 'local_poha',
    product_name: 'Poha',
    brands: 'Homemade',
    serving_size: '1 plate (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 250,
      proteins_100g: 4,
      carbohydrates_100g: 45,
      fat_100g: 6
    }
  },
  {
    code: 'local_upma',
    product_name: 'Upma',
    brands: 'Homemade',
    serving_size: '1 plate (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 220,
      proteins_100g: 4.5,
      carbohydrates_100g: 38,
      fat_100g: 5
    }
  },
  {
    code: 'local_idli',
    product_name: 'Idli',
    brands: 'Homemade',
    serving_size: '2 pieces',
    nutriments: {
      'energy-kcal_100g': 120,
      proteins_100g: 3,
      carbohydrates_100g: 26,
      fat_100g: 0.5
    }
  },
  {
    code: 'local_plain_dosa',
    product_name: 'Plain Dosa',
    brands: 'Homemade',
    serving_size: '1 piece',
    nutriments: {
      'energy-kcal_100g': 150,
      proteins_100g: 3,
      carbohydrates_100g: 29,
      fat_100g: 3
    }
  },
  {
    code: 'local_masala_dosa',
    product_name: 'Masala Dosa',
    brands: 'Restaurant Style',
    serving_size: '1 piece',
    nutriments: {
      'energy-kcal_100g': 280,
      proteins_100g: 4.5,
      carbohydrates_100g: 42,
      fat_100g: 10
    }
  },
  // Mains (Curries & Sabzis)
  {
    code: 'local_dal_tadka',
    product_name: 'Dal Tadka / Dal Fry',
    brands: 'Homemade',
    serving_size: '1 bowl (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 150,
      proteins_100g: 7,
      carbohydrates_100g: 20,
      fat_100g: 5
    }
  },
  {
    code: 'local_dal_makhani',
    product_name: 'Dal Makhani',
    brands: 'Restaurant Style',
    serving_size: '1 bowl (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 250,
      proteins_100g: 8,
      carbohydrates_100g: 25,
      fat_100g: 14
    }
  },
  {
    code: 'local_paneer_butter_masala',
    product_name: 'Paneer Butter Masala',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 290,
      proteins_100g: 11,
      carbohydrates_100g: 10,
      fat_100g: 23
    }
  },
  {
    code: 'local_palak_paneer',
    product_name: 'Palak Paneer',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 190,
      proteins_100g: 10,
      carbohydrates_100g: 7,
      fat_100g: 14
    }
  },
  {
    code: 'local_chole',
    product_name: 'Chole Masala (Chickpeas)',
    brands: 'Homemade',
    serving_size: '1 bowl (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 170,
      proteins_100g: 7,
      carbohydrates_100g: 24,
      fat_100g: 5
    }
  },
  {
    code: 'local_rajma',
    product_name: 'Rajma Masala (Kidney Beans)',
    brands: 'Homemade',
    serving_size: '1 bowl (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 160,
      proteins_100g: 7.5,
      carbohydrates_100g: 24,
      fat_100g: 4
    }
  },
  {
    code: 'local_mix_veg',
    product_name: 'Mixed Vegetable Sabzi',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 110,
      proteins_100g: 2.5,
      carbohydrates_100g: 14,
      fat_100g: 5
    }
  },
  {
    code: 'local_aloo_gobi',
    product_name: 'Aloo Gobi Sabzi',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 120,
      proteins_100g: 2.5,
      carbohydrates_100g: 16,
      fat_100g: 5
    }
  },
  {
    code: 'local_bhindi_masala',
    product_name: 'Bhindi Masala (Okra)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 105,
      proteins_100g: 2,
      carbohydrates_100g: 11,
      fat_100g: 6
    }
  },
  {
    code: 'local_kadai_paneer',
    product_name: 'Kadai Paneer',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 260,
      proteins_100g: 12,
      carbohydrates_100g: 8,
      fat_100g: 20
    }
  },
  {
    code: 'local_lauki_sabzi',
    product_name: 'Lauki Ki Sabzi (Bottle Gourd / Ghiya)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 80,
      proteins_100g: 1.5,
      carbohydrates_100g: 8,
      fat_100g: 5
    }
  },
  {
    code: 'local_jeera_aloo',
    product_name: 'Jeera Aloo (Cumin Potatoes / Aalu)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 150,
      proteins_100g: 2,
      carbohydrates_100g: 22,
      fat_100g: 6
    }
  },
  {
    code: 'local_aloo_gajar_matar',
    product_name: 'Aloo Gajar Matar (Potatoes / Aalu, Carrots & Peas)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 130,
      proteins_100g: 3,
      carbohydrates_100g: 18,
      fat_100g: 5
    }
  },
  {
    code: 'local_baingan_bharta',
    product_name: 'Baingan Bharta (Roasted Eggplant Mash)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 120,
      proteins_100g: 2,
      carbohydrates_100g: 10,
      fat_100g: 8
    }
  },
  {
    code: 'local_baingan_aloo',
    product_name: 'Baingan Aloo Sabzi (Eggplant & Potatoes / Aalu)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 140,
      proteins_100g: 2,
      carbohydrates_100g: 18,
      fat_100g: 7
    }
  },
  {
    code: 'local_torai_sabzi',
    product_name: 'Torai Ki Sabzi (Ridge Gourd / Turai)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 85,
      proteins_100g: 1.5,
      carbohydrates_100g: 7,
      fat_100g: 6
    }
  },
  {
    code: 'local_bhindi_do_pyaza',
    product_name: 'Bhindi Do Pyaza (Okra with Onions)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 130,
      proteins_100g: 2.5,
      carbohydrates_100g: 12,
      fat_100g: 8
    }
  },
  {
    code: 'local_karela_sabzi',
    product_name: 'Karela Sabzi (Bitter Gourd)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 110,
      proteins_100g: 2,
      carbohydrates_100g: 10,
      fat_100g: 7
    }
  },
  {
    code: 'local_patta_gobi_matar',
    product_name: 'Patta Gobi Matar (Cabbage & Green Peas)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 95,
      proteins_100g: 2,
      carbohydrates_100g: 12,
      fat_100g: 4.5
    }
  },
  {
    code: 'local_methi_aloo',
    product_name: 'Methi Aloo Sabzi (Fenugreek Leaves & Potatoes / Aalu)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 140,
      proteins_100g: 3,
      carbohydrates_100g: 18,
      fat_100g: 6
    }
  },
  {
    code: 'local_kaddu_sabzi',
    product_name: 'Kaddu Ki Sabzi (Pumpkin / Petha)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 115,
      proteins_100g: 1.5,
      carbohydrates_100g: 14,
      fat_100g: 6
    }
  },
  {
    code: 'local_gobi_masala',
    product_name: 'Gobi Masala (Cauliflower Sabzi)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 110,
      proteins_100g: 3,
      carbohydrates_100g: 11,
      fat_100g: 6
    }
  },
  {
    code: 'local_shimla_mirch_aloo',
    product_name: 'Shimla Mirch Aloo (Capsicum & Potatoes / Aalu)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 130,
      proteins_100g: 2.5,
      carbohydrates_100g: 17,
      fat_100g: 6
    }
  },
  {
    code: 'local_matar_paneer',
    product_name: 'Matar Paneer Curry',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 240,
      proteins_100g: 12,
      carbohydrates_100g: 12,
      fat_100g: 16
    }
  },
  {
    code: 'local_mushroom_masala',
    product_name: 'Mushroom Masala Sabzi',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 140,
      proteins_100g: 5,
      carbohydrates_100g: 10,
      fat_100g: 9
    }
  },
  {
    code: 'local_tinda_sabzi',
    product_name: 'Tinda Ki Sabzi (Apple Gourd)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 85,
      proteins_100g: 1.5,
      carbohydrates_100g: 8,
      fat_100g: 5
    }
  },
  {
    code: 'local_arbi_masala',
    product_name: 'Arbi Masala (Taro Root Sabzi)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 160,
      proteins_100g: 2.5,
      carbohydrates_100g: 24,
      fat_100g: 6
    }
  },
  {
    code: 'local_kathal_sabzi',
    product_name: 'Kathal Ki Sabzi (Jackfruit Sabzi)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 150,
      proteins_100g: 3,
      carbohydrates_100g: 20,
      fat_100g: 7
    }
  },
  {
    code: 'local_sarson_ka_saag',
    product_name: 'Sarson Ka Saag (Mustard Greens)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 140,
      proteins_100g: 3.5,
      carbohydrates_100g: 10,
      fat_100g: 10
    }
  },
  // Biryani & Rice Dishes
  {
    code: 'local_chicken_biryani',
    product_name: 'Chicken Biryani',
    brands: 'Restaurant Style',
    serving_size: '1 plate (approx. 300g)',
    nutriments: {
      'energy-kcal_100g': 480,
      proteins_100g: 26,
      carbohydrates_100g: 58,
      fat_100g: 16
    }
  },
  {
    code: 'local_veg_biryani',
    product_name: 'Vegetable Biryani',
    brands: 'Restaurant Style',
    serving_size: '1 plate (approx. 300g)',
    nutriments: {
      'energy-kcal_100g': 360,
      proteins_100g: 7,
      carbohydrates_100g: 56,
      fat_100g: 12
    }
  },
  {
    code: 'local_egg_biryani',
    product_name: 'Egg Biryani',
    brands: 'Homemade',
    serving_size: '1 plate (approx. 300g)',
    nutriments: {
      'energy-kcal_100g': 410,
      proteins_100g: 16,
      carbohydrates_100g: 55,
      fat_100g: 14
    }
  },
  {
    code: 'local_khichdi',
    product_name: 'Moong Dal Khichdi (Plain)',
    brands: 'Homemade',
    serving_size: '1 bowl (approx. 200g)',
    nutriments: {
      'energy-kcal_100g': 210,
      proteins_100g: 7.5,
      carbohydrates_100g: 38,
      fat_100g: 3
    }
  },
  // Non-Veg Mains & Eggs
  {
    code: 'local_butter_chicken',
    product_name: 'Butter Chicken / Murgh Makhani',
    brands: 'Restaurant Style',
    serving_size: '1 plate (approx. 200g)',
    nutriments: {
      'energy-kcal_100g': 360,
      proteins_100g: 28,
      carbohydrates_100g: 12,
      fat_100g: 22
    }
  },
  {
    code: 'local_chicken_curry',
    product_name: 'Chicken Curry (Basic)',
    brands: 'Homemade',
    serving_size: '1 bowl (approx. 200g)',
    nutriments: {
      'energy-kcal_100g': 250,
      proteins_100g: 26,
      carbohydrates_100g: 6,
      fat_100g: 13
    }
  },
  {
    code: 'local_chicken_tikka',
    product_name: 'Chicken Tikka (Dry)',
    brands: 'Tandoori',
    serving_size: '6 pieces (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 220,
      proteins_100g: 30,
      carbohydrates_100g: 4,
      fat_100g: 9
    }
  },
  {
    code: 'local_egg_curry',
    product_name: 'Egg Curry (with 2 Eggs)',
    brands: 'Homemade',
    serving_size: '1 plate (approx. 200g)',
    nutriments: {
      'energy-kcal_100g': 230,
      proteins_100g: 14,
      carbohydrates_100g: 8,
      fat_100g: 16
    }
  },
  {
    code: 'local_fish_curry',
    product_name: 'Fish Curry',
    brands: 'Homemade',
    serving_size: '1 bowl (approx. 200g)',
    nutriments: {
      'energy-kcal_100g': 220,
      proteins_100g: 22,
      carbohydrates_100g: 6,
      fat_100g: 12
    }
  },
  {
    code: 'local_boiled_egg',
    product_name: 'Boiled Egg (Large)',
    brands: 'Whole Egg',
    serving_size: '1 egg',
    nutriments: {
      'energy-kcal_100g': 78,
      proteins_100g: 6.3,
      carbohydrates_100g: 0.6,
      fat_100g: 5.3
    }
  },
  {
    code: 'local_egg_omelette',
    product_name: 'Egg Omelette (2 Eggs)',
    brands: 'Homemade',
    serving_size: '1 plate',
    nutriments: {
      'energy-kcal_100g': 180,
      proteins_100g: 13,
      carbohydrates_100g: 1.5,
      fat_100g: 14
    }
  },
  {
    code: 'local_egg_bhurji',
    product_name: 'Egg Bhurji (Scrambled, 2 Eggs)',
    brands: 'Homemade',
    serving_size: '1 plate',
    nutriments: {
      'energy-kcal_100g': 195,
      proteins_100g: 13,
      carbohydrates_100g: 3,
      fat_100g: 15
    }
  },
  // Snacks, Sides & Street Food
  {
    code: 'local_samosa',
    product_name: 'Samosa (Potato Filled)',
    brands: 'Street Food',
    serving_size: '1 piece',
    nutriments: {
      'energy-kcal_100g': 250,
      proteins_100g: 3.5,
      carbohydrates_100g: 32,
      fat_100g: 12
    }
  },
  {
    code: 'local_chole_bhature',
    product_name: 'Chole Bhature (2 Bhature + Chole)',
    brands: 'Street Food',
    serving_size: '1 plate',
    nutriments: {
      'energy-kcal_100g': 620,
      proteins_100g: 12,
      carbohydrates_100g: 80,
      fat_100g: 28
    }
  },
  {
    code: 'local_paneer_raw',
    product_name: 'Paneer (Raw, Dairy)',
    brands: 'Fresh Dairy',
    serving_size: '100g',
    nutriments: {
      'energy-kcal_100g': 265,
      proteins_100g: 18,
      carbohydrates_100g: 1.2,
      fat_100g: 20.8
    }
  },
  {
    code: 'local_curd_dahi',
    product_name: 'Curd / Dahi (Plain)',
    brands: 'Homemade',
    serving_size: '1 bowl (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 98,
      proteins_100g: 5,
      carbohydrates_100g: 6,
      fat_100g: 6
    }
  },
  {
    code: 'local_mix_pakora',
    product_name: 'Mixed Vegetable Pakora',
    brands: 'Street Food',
    serving_size: '4 pieces (approx. 100g)',
    nutriments: {
      'energy-kcal_100g': 280,
      proteins_100g: 5,
      carbohydrates_100g: 32,
      fat_100g: 15
    }
  },
  {
    code: 'local_pani_puri',
    product_name: 'Pani Puri / Golgappa',
    brands: 'Street Food',
    serving_size: '6 pieces',
    nutriments: {
      'energy-kcal_100g': 180,
      proteins_100g: 3,
      carbohydrates_100g: 28,
      fat_100g: 6
    }
  },
  {
    code: 'local_dhokla',
    product_name: 'Khaman Dhokla',
    brands: 'Homemade',
    serving_size: '2 pieces (approx. 100g)',
    nutriments: {
      'energy-kcal_100g': 160,
      proteins_100g: 6,
      carbohydrates_100g: 24,
      fat_100g: 4.5
    }
  },
  // Beverages & Dairy
  {
    code: 'local_masala_chai',
    product_name: 'Masala Chai (with Milk & Sugar)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150ml)',
    nutriments: {
      'energy-kcal_100g': 90,
      proteins_100g: 2,
      carbohydrates_100g: 15,
      fat_100g: 2.5
    }
  },
  {
    code: 'local_filter_coffee',
    product_name: 'Filter Coffee (with Milk & Sugar)',
    brands: 'Homemade',
    serving_size: '1 cup (approx. 150ml)',
    nutriments: {
      'energy-kcal_100g': 85,
      proteins_100g: 2,
      carbohydrates_100g: 13,
      fat_100g: 2.5
    }
  },
  {
    code: 'local_chaas',
    product_name: 'Buttermilk / Chaas (Salted)',
    brands: 'Homemade',
    serving_size: '1 glass (approx. 200ml)',
    nutriments: {
      'energy-kcal_100g': 40,
      proteins_100g: 2,
      carbohydrates_100g: 4,
      fat_100g: 1.5
    }
  },
  {
    code: 'local_sweet_lassi',
    product_name: 'Sweet Lassi',
    brands: 'Homemade',
    serving_size: '1 glass (approx. 250ml)',
    nutriments: {
      'energy-kcal_100g': 210,
      proteins_100g: 6,
      carbohydrates_100g: 30,
      fat_100g: 7
    }
  },
  {
    code: 'local_milk_toned',
    product_name: 'Milk (Toned)',
    brands: 'Packaged (Amul/Mother Dairy)',
    serving_size: '1 glass (approx. 250ml)',
    nutriments: {
      'energy-kcal_100g': 145,
      proteins_100g: 8,
      carbohydrates_100g: 12,
      fat_100g: 7.5
    }
  },
  {
    code: 'local_whey_protein',
    product_name: 'Whey Protein Powder',
    brands: 'Standard Brand',
    serving_size: '1 scoop (approx. 33g)',
    nutriments: {
      'energy-kcal_100g': 120,
      proteins_100g: 24,
      carbohydrates_100g: 3,
      fat_100g: 1.5
    }
  },
  // Sweets & Desserts
  {
    code: 'local_gulab_jamun',
    product_name: 'Gulab Jamun',
    brands: 'Sweet Shop',
    serving_size: '1 piece',
    nutriments: {
      'energy-kcal_100g': 150,
      proteins_100g: 2,
      carbohydrates_100g: 26,
      fat_100g: 4.5
    }
  },
  {
    code: 'local_kheer',
    product_name: 'Kheer / Payasam',
    brands: 'Homemade',
    serving_size: '1 bowl (approx. 150g)',
    nutriments: {
      'energy-kcal_100g': 210,
      proteins_100g: 5,
      carbohydrates_100g: 34,
      fat_100g: 6
    }
  },
  {
    code: 'local_halwa_moong',
    product_name: 'Moong Dal Halwa',
    brands: 'Sweet Shop',
    serving_size: '1 small bowl (approx. 100g)',
    nutriments: {
      'energy-kcal_100g': 350,
      proteins_100g: 6,
      carbohydrates_100g: 46,
      fat_100g: 16
    }
  },
  // Common Fruits & Additions
  {
    code: 'local_banana',
    product_name: 'Banana',
    brands: 'Raw Fruit',
    serving_size: '1 medium',
    nutriments: {
      'energy-kcal_100g': 105,
      proteins_100g: 1.3,
      carbohydrates_100g: 27,
      fat_100g: 0.3
    }
  },
  {
    code: 'local_apple',
    product_name: 'Apple',
    brands: 'Raw Fruit',
    serving_size: '1 medium',
    nutriments: {
      'energy-kcal_100g': 95,
      proteins_100g: 0.5,
      carbohydrates_100g: 25,
      fat_100g: 0.3
    }
  },
  {
    code: 'local_almonds',
    product_name: 'Almonds',
    brands: 'Raw Nuts',
    serving_size: '10 pieces',
    nutriments: {
      'energy-kcal_100g': 70,
      proteins_100g: 2.5,
      carbohydrates_100g: 2.5,
      fat_100g: 6
    }
  },
  {
    code: 'local_peanut_butter',
    product_name: 'Peanut Butter',
    brands: 'Standard Store-bought',
    serving_size: '1 tablespoon (approx. 16g)',
    nutriments: {
      'energy-kcal_100g': 95,
      proteins_100g: 4,
      carbohydrates_100g: 3,
      fat_100g: 8
    }
  }
];
