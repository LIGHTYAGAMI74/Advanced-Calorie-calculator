const axios = require('axios');
axios.get('https://in.openfoodfacts.org/cgi/search.pl?search_terms=dal&search_simple=1&action=process&json=1&page_size=5')
  .then(res => console.log(JSON.stringify(res.data.products.map(p => ({
    name: p.product_name,
    cals: p.nutriments?.['energy-kcal_100g'],
    pro: p.nutriments?.proteins_100g,
    carbs: p.nutriments?.carbohydrates_100g,
    fat: p.nutriments?.fat_100g,
    serving: p.serving_size || '100g'
  })), null, 2)))
  .catch(console.error);
