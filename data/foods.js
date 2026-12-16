/* Food composition data per 100 g in the stated state (dry, cooked, or as eaten).
   Sources: USDA FoodData Central, IFCT 2017 (ICMR-NIN), and published manufacturer nutrition facts. */
(function () {
  var FP = (window.FP = window.FP || {});
  FP.data = FP.data || {};
  var USDA = 'USDA FoodData Central', IFCT = 'IFCT 2017 (ICMR-NIN)', BRAND = 'Manufacturer Nutrition Facts';
  function f(id, name, alt, cat, state, diet, kcal, p, c, fat, fib, src, note) {
    return { id: id, name: name, alt: alt, category: cat, state: state, diet: diet, kcal: kcal, protein: p, carbs: c, fat: fat, fibre: fib, source: src, status: 'to-verify', note: note || '' };
  }
  var PUL = 'Pulses & legumes', SOY = 'Soy products', DAIRY = 'Dairy & eggs', MEAT = 'Poultry & fish', NUTS = 'Nuts, seeds & oils', GRAIN = 'Grains & flours', VEG = 'Vegetables & fruit';
  FP.data.foods = [
    f('soya-chunks', 'Soya chunks (dry)', 'meal maker, textured soy', SOY, 'dry', 'vegan', 345, 52.0, 33.0, 0.5, 13.0, BRAND, 'Weigh dry; soaking adds water weight only.'),
    f('toor-dal-dry', 'Toor dal, dry', 'arhar, pigeon pea', PUL, 'dry', 'vegan', 331, 21.7, 57.6, 1.7, 15.0, IFCT),
    f('masoor-dal-dry', 'Masoor dal, dry', 'red lentil', PUL, 'dry', 'vegan', 352, 24.6, 63.4, 1.1, 10.7, USDA),
    f('moong-dry', 'Moong beans, dry', 'moong dal, green gram', PUL, 'dry', 'vegan', 326, 23.9, 56.7, 1.2, 8.5, IFCT),
    f('chana-dry', 'Chickpeas, dry', 'kabuli chana, chole', PUL, 'dry', 'vegan', 364, 19.3, 60.7, 6.0, 17.4, USDA),
    f('rajma-dry', 'Kidney beans, dry', 'rajma', PUL, 'dry', 'vegan', 299, 19.9, 57.0, 1.1, 16.0, IFCT),
    f('besan', 'Chickpea flour', 'besan, gram flour', PUL, 'dry', 'vegan', 387, 22.4, 57.8, 6.7, 10.8, USDA),
    f('lentils-cooked', 'Lentils, boiled', 'masoor dal cooked', PUL, 'cooked', 'vegan', 116, 9.0, 20.1, 0.4, 7.9, USDA, 'Boiled without salt or tempering.'),
    f('toor-dal-cooked', 'Pigeon peas, boiled', 'toor dal cooked', PUL, 'cooked', 'vegan', 121, 6.8, 23.3, 0.4, 5.1, USDA, 'Boiled without salt or tempering.'),
    f('moong-cooked', 'Moong beans, boiled', 'moong dal cooked', PUL, 'cooked', 'vegan', 105, 7.0, 19.2, 0.4, 7.6, USDA, 'Boiled without salt or tempering.'),
    f('chana-cooked', 'Chickpeas, boiled', 'chole, kabuli chana cooked', PUL, 'cooked', 'vegan', 164, 8.9, 27.4, 2.6, 7.6, USDA, 'Boiled without salt or oil.'),
    f('rajma-cooked', 'Kidney beans, boiled', 'rajma cooked', PUL, 'cooked', 'vegan', 127, 8.7, 22.8, 0.5, 6.4, USDA, 'Boiled without salt or oil.'),
    f('tofu', 'Tofu, firm', 'soya paneer', SOY, 'ready', 'vegan', 144, 17.3, 2.8, 8.7, 2.3, USDA),
    f('tempeh', 'Tempeh', 'fermented soy', SOY, 'ready', 'vegan', 192, 20.3, 7.6, 10.8, 0.0, USDA),
    f('soy-milk', 'Soy milk, unsweetened', 'soya milk', SOY, 'ready', 'vegan', 33, 2.9, 1.7, 1.6, 0.4, USDA),
    f('paneer', 'Paneer', 'Indian cottage cheese', DAIRY, 'ready', 'vegetarian', 305, 18.9, 1.2, 25.0, 0.0, IFCT, 'Whole-milk paneer; low-fat varieties carry less fat.'),
    f('curd', 'Curd, whole milk', 'dahi, plain yogurt', DAIRY, 'ready', 'vegetarian', 61, 3.5, 4.7, 3.3, 0.0, USDA),
    f('milk', 'Milk, cow, whole', 'doodh', DAIRY, 'ready', 'vegetarian', 61, 3.2, 4.8, 3.3, 0.0, USDA),
    f('greek-yogurt', 'Greek yogurt, plain, nonfat', 'hung curd equivalent', DAIRY, 'ready', 'vegetarian', 59, 10.2, 3.6, 0.4, 0.0, USDA),
    f('cottage-cheese', 'Cottage cheese, low-fat', 'chhena equivalent', DAIRY, 'ready', 'vegetarian', 72, 12.4, 2.7, 1.0, 0.0, USDA),
    f('boiled-egg', 'Whole egg, boiled', 'anda', DAIRY, 'ready', 'eggetarian', 155, 12.6, 1.1, 10.6, 0.0, USDA),
    f('whey-protein', 'Whey protein blend (dry)', 'Optimum Nutrition Gold Standard', DAIRY, 'dry', 'vegetarian', 394, 78.9, 9.9, 3.3, 0.0, BRAND, 'Calculated per 100 g from 24 g protein per 30.4 g serving.'),
    f('chicken-breast', 'Chicken breast, cooked', 'boneless skinless', MEAT, 'cooked', 'non-veg', 165, 31.0, 0.0, 3.6, 0.0, USDA),
    f('salmon', 'Atlantic salmon, cooked', 'dry heat seared', MEAT, 'cooked', 'non-veg', 206, 22.1, 0.0, 12.4, 0.0, USDA),
    f('peanuts', 'Peanuts, raw', 'moongphali', NUTS, 'dry', 'vegan', 567, 25.8, 16.1, 49.2, 8.5, USDA),
    f('peanut-butter', 'Peanut butter, smooth', 'unsweetened', NUTS, 'ready', 'vegan', 588, 25.1, 20.0, 50.4, 6.0, USDA),
    f('almonds', 'Almonds', 'badam', NUTS, 'dry', 'vegan', 579, 21.2, 21.6, 49.9, 12.5, USDA),
    f('cashews', 'Cashews, raw', 'kaju', NUTS, 'dry', 'vegan', 553, 18.2, 30.2, 43.9, 3.3, USDA),
    f('pumpkin-seeds', 'Pumpkin seeds, dried', 'pepitas', NUTS, 'dry', 'vegan', 559, 30.2, 10.7, 49.1, 6.0, USDA),
    f('chia-seeds', 'Chia seeds', 'high-fibre seed', NUTS, 'dry', 'vegan', 486, 16.5, 42.1, 30.7, 34.4, USDA),
    f('flaxseed', 'Flaxseed', 'alsi', NUTS, 'dry', 'vegan', 534, 18.3, 28.9, 42.2, 27.3, USDA),
    f('olive-oil', 'Olive oil', 'extra virgin', NUTS, 'ready', 'vegan', 884, 0.0, 0.0, 100.0, 0.0, USDA),
    f('ghee', 'Ghee (clarified butter)', 'desi ghee', NUTS, 'ready', 'vegetarian', 876, 0.3, 0.0, 99.5, 0.0, USDA),
    f('oats', 'Rolled oats, dry', 'oatmeal', GRAIN, 'dry', 'vegan', 389, 16.9, 66.3, 6.9, 10.6, USDA),
    f('poha', 'Poha (flattened rice, dry)', 'chivda, beaten rice', GRAIN, 'dry', 'vegan', 356, 6.7, 78.0, 0.7, 2.0, USDA),
    f('atta', 'Whole wheat flour', 'atta', GRAIN, 'dry', 'vegan', 340, 13.2, 72.0, 2.5, 10.7, USDA, 'Per 100 g dry flour (~3 medium phulkas).'),
    f('rice-white', 'White rice, cooked', 'chawal', GRAIN, 'cooked', 'vegan', 130, 2.7, 28.2, 0.3, 0.4, USDA),
    f('rice-brown', 'Brown rice, cooked', 'brown chawal', GRAIN, 'cooked', 'vegan', 123, 2.7, 25.6, 1.0, 1.6, USDA),
    f('quinoa', 'Quinoa, cooked', 'steamed quinoa', GRAIN, 'cooked', 'vegan', 120, 4.4, 21.3, 1.9, 2.8, USDA),
    f('sweet-potato', 'Sweet potato, cooked', 'shakarkandi, boiled', VEG, 'cooked', 'vegan', 76, 1.4, 17.7, 0.1, 2.5, USDA),
    f('spinach', 'Spinach, raw', 'palak', VEG, 'ready', 'vegan', 23, 2.9, 3.6, 0.4, 2.2, USDA),
    f('green-peas', 'Green peas, boiled', 'matar', VEG, 'cooked', 'vegan', 84, 5.4, 15.6, 0.2, 5.5, USDA),
    f('broccoli', 'Broccoli, boiled', 'steamed florets', VEG, 'cooked', 'vegan', 35, 2.4, 7.2, 0.4, 3.3, USDA),
    f('avocado', 'Avocado, raw', 'butter fruit', VEG, 'ready', 'vegan', 160, 2.0, 8.5, 14.7, 6.7, USDA),
    f('tomato', 'Tomato, raw', 'tamatar', VEG, 'ready', 'vegan', 18, 0.9, 3.9, 0.2, 1.2, USDA),
    f('onion', 'Onion, raw', 'pyaz', VEG, 'ready', 'vegan', 40, 1.1, 9.3, 0.1, 1.7, USDA),
    f('cucumber', 'Cucumber, raw', 'kheera', VEG, 'ready', 'vegan', 15, 0.7, 3.6, 0.1, 0.5, USDA),
    f('banana', 'Banana', 'kela', VEG, 'ready', 'vegan', 89, 1.1, 22.8, 0.3, 2.6, USDA)
  ];
  FP.data.stateLabels = { dry: 'dry / raw', cooked: 'cooked', ready: 'as eaten' };
})();
