/* Indian & International Dishes: every macro and calorie total is computed dynamically
   from reference ingredients in data/foods.js at display time. Values are estimates, not laboratory analysis. */
(function () {
  var FP = (window.FP = window.FP || {});
  FP.data = FP.data || {};

  FP.data.dishes = [
    {
      id: 'paneer-tikka-bowl',
      name: 'Paneer Tikka & Quinoa Bowl',
      cuisine: 'Indian',
      mealType: 'Lunch',
      diet: 'vegetarian',
      budget: 'moderate',
      prepTime: '25 min',
      servingLabel: '1 full bowl (370 g)',
      image: 'assets/images/dishes/paneer-tikka-bowl.jpg',
      description: 'Charred spiced paneer cubes layered over steamed quinoa with cucumber-tomato salad, spinach, and yogurt dressing.',
      ingredients: [
        { id: 'paneer', grams: 120, label: 'Grilled paneer cubes' },
        { id: 'quinoa', grams: 140, label: 'Cooked quinoa' },
        { id: 'curd', grams: 40, label: 'Mint curd dressing' },
        { id: 'tomato', grams: 35, label: 'Roasted cherry tomatoes' },
        { id: 'onion', grams: 20, label: 'Pickled red onion' },
        { id: 'spinach', grams: 15, label: 'Fresh baby spinach' }
      ]
    },
    {
      id: 'dal-tadka-rice',
      name: 'Dal Tadka, Jeera Rice & Phulka',
      cuisine: 'Indian',
      mealType: 'Dinner',
      diet: 'vegetarian',
      budget: 'budget',
      prepTime: '30 min',
      servingLabel: '1 complete plate (485 g)',
      image: 'assets/images/dishes/dal-tadka-rice.jpg',
      description: 'Classic home-style tempered toor dal served with cumin basmati rice, two whole wheat phulkas, and kachumber salad.',
      ingredients: [
        { id: 'toor-dal-cooked', grams: 200, label: 'Boiled toor dal' },
        { id: 'rice-white', grams: 150, label: 'Cooked cumin rice' },
        { id: 'atta', grams: 60, label: '2 whole wheat phulkas (dry flour basis)' },
        { id: 'ghee', grams: 5, label: 'Ghee tempering' },
        { id: 'tomato', grams: 40, label: 'Tomato & kachumber' },
        { id: 'cucumber', grams: 30, label: 'Sliced cucumber' }
      ]
    },
    {
      id: 'chole-masala-bowl',
      name: 'Chole Masala & Brown Rice Bowl',
      cuisine: 'Indian',
      mealType: 'Lunch',
      diet: 'vegetarian',
      budget: 'budget',
      prepTime: '25 min',
      servingLabel: '1 bowl (420 g)',
      image: 'assets/images/dishes/chole-masala-bowl.jpg',
      description: 'Slow-simmered chickpeas paired with nutty brown rice, cucumber raita, and fresh tomato-onion relish.',
      ingredients: [
        { id: 'chana-cooked', grams: 160, label: 'Boiled kabuli chana' },
        { id: 'rice-brown', grams: 150, label: 'Cooked brown rice' },
        { id: 'curd', grams: 60, label: 'Cucumber raita' },
        { id: 'tomato', grams: 30, label: 'Blistered tomatoes' },
        { id: 'onion', grams: 20, label: 'Diced red onion' }
      ]
    },
    {
      id: 'salmon-quinoa-plate',
      name: 'Seared Salmon & Quinoa Harvest Plate',
      cuisine: 'Mediterranean',
      mealType: 'Dinner',
      diet: 'non-veg',
      budget: 'premium',
      prepTime: '20 min',
      servingLabel: '1 plate (400 g)',
      image: 'assets/images/dishes/salmon-quinoa-plate.jpg',
      description: 'Pan-seared Atlantic salmon over tri-colour quinoa with steamed broccoli, sliced avocado, cherry tomatoes, and olive oil.',
      ingredients: [
        { id: 'salmon', grams: 140, label: 'Seared Atlantic salmon' },
        { id: 'quinoa', grams: 130, label: 'Steamed quinoa' },
        { id: 'broccoli', grams: 70, label: 'Roasted broccoli' },
        { id: 'avocado', grams: 40, label: 'Fresh avocado' },
        { id: 'tomato', grams: 15, label: 'Cherry tomatoes' },
        { id: 'olive-oil', grams: 5, label: 'Lemon olive oil drizzle' }
      ]
    },
    {
      id: 'soya-keema-roti',
      name: 'High-Protein Soya Matar & Phulka',
      cuisine: 'Indian',
      mealType: 'Dinner',
      diet: 'vegan',
      budget: 'budget',
      prepTime: '20 min',
      servingLabel: '1 plate (245 g base)',
      image: 'assets/images/nutrition/diet-indian-meals.webp',
      description: 'Minced soya granules cooked with green peas, onion, and tomato alongside whole wheat phulkas for dense plant protein.',
      ingredients: [
        { id: 'soya-chunks', grams: 55, label: 'Soya granules (dry weight)' },
        { id: 'green-peas', grams: 60, label: 'Boiled green peas' },
        { id: 'atta', grams: 65, label: '2 whole wheat phulkas (dry basis)' },
        { id: 'tomato', grams: 35, label: 'Tomato masala base' },
        { id: 'onion', grams: 25, label: 'Sautéed onions' },
        { id: 'olive-oil', grams: 5, label: 'Cooking oil' }
      ]
    },
    {
      id: 'rajma-brown-rice',
      name: 'Punjabi Rajma & Brown Rice',
      cuisine: 'Indian',
      mealType: 'Lunch',
      diet: 'vegan',
      budget: 'budget',
      prepTime: '30 min',
      servingLabel: '1 bowl (435 g)',
      image: 'assets/images/nutrition/diet-legumes.webp',
      description: 'Hearty red kidney bean curry simmered with tomatoes and onions over steamed brown rice and fresh spinach.',
      ingredients: [
        { id: 'rajma-cooked', grams: 180, label: 'Boiled rajma' },
        { id: 'rice-brown', grams: 160, label: 'Steamed brown rice' },
        { id: 'tomato', grams: 45, label: 'Tomato puree' },
        { id: 'onion', grams: 25, label: 'Chopped onion' },
        { id: 'spinach', grams: 20, label: 'Wilted spinach' },
        { id: 'olive-oil', grams: 5, label: 'Tempering oil' }
      ]
    },
    {
      id: 'kanda-poha-peanuts',
      name: 'Indori Kanda Poha & Roasted Peanuts',
      cuisine: 'Indian',
      mealType: 'Breakfast',
      diet: 'vegan',
      budget: 'budget',
      prepTime: '15 min',
      servingLabel: '1 bowl (195 g)',
      image: 'assets/images/nutrition/diet-fruits-vegetables.webp',
      description: 'Light flattened-rice breakfast tempered with onions, green peas, roasted peanuts, and a squeeze of lime.',
      ingredients: [
        { id: 'poha', grams: 75, label: 'Flattened rice (dry weight)' },
        { id: 'peanuts', grams: 25, label: 'Roasted peanuts' },
        { id: 'green-peas', grams: 40, label: 'Steamed green peas' },
        { id: 'onion', grams: 35, label: 'Sweet onions' },
        { id: 'tomato', grams: 15, label: 'Fresh tomato garnish' },
        { id: 'olive-oil', grams: 5, label: 'Tempering oil' }
      ]
    },
    {
      id: 'greek-protein-oats',
      name: 'Protein Oats, Chia & Banana Bowl',
      cuisine: 'International',
      mealType: 'Breakfast',
      diet: 'vegetarian',
      budget: 'moderate',
      prepTime: '10 min',
      servingLabel: '1 bowl (395 g)',
      image: 'assets/images/nutrition/diet-healthy-bowl.webp',
      description: 'Rolled oats soaked in nonfat Greek yogurt and milk, topped with banana, chia seeds, and roasted almonds.',
      ingredients: [
        { id: 'oats', grams: 60, label: 'Rolled oats' },
        { id: 'greek-yogurt', grams: 120, label: 'Plain nonfat Greek yogurt' },
        { id: 'milk', grams: 100, label: 'Whole milk' },
        { id: 'banana', grams: 85, label: 'Sliced banana' },
        { id: 'chia-seeds', grams: 12, label: 'Chia seeds' },
        { id: 'almonds', grams: 18, label: 'Roasted almonds' }
      ]
    },
    {
      id: 'tofu-broccoli-stirfry',
      name: 'Sesame Tofu & Broccoli Rice Bowl',
      cuisine: 'International',
      mealType: 'Dinner',
      diet: 'vegan',
      budget: 'moderate',
      prepTime: '20 min',
      servingLabel: '1 bowl (400 g)',
      image: 'assets/images/nutrition/diet-protein-foods.webp',
      description: 'Crisp pan-seared firm tofu tossed with steamed broccoli, spinach, pumpkin seeds, and warm jasmine rice.',
      ingredients: [
        { id: 'tofu', grams: 150, label: 'Firm tofu cubes' },
        { id: 'rice-white', grams: 130, label: 'Steamed rice' },
        { id: 'broccoli', grams: 75, label: 'Steamed broccoli' },
        { id: 'spinach', grams: 25, label: 'Fresh spinach' },
        { id: 'pumpkin-seeds', grams: 15, label: 'Toasted pumpkin seeds' },
        { id: 'olive-oil', grams: 5, label: 'Pan oil' }
      ]
    },
    {
      id: 'chicken-sweet-potato',
      name: 'Grilled Chicken & Sweet Potato Plate',
      cuisine: 'International',
      mealType: 'Lunch',
      diet: 'non-veg',
      budget: 'moderate',
      prepTime: '25 min',
      servingLabel: '1 plate (405 g)',
      image: 'assets/images/nutrition/diet-healthy-bowl.webp',
      description: 'Lean herb-grilled chicken breast paired with boiled sweet potato, steamed broccoli, and cucumber salad.',
      ingredients: [
        { id: 'chicken-breast', grams: 160, label: 'Grilled chicken breast' },
        { id: 'sweet-potato', grams: 140, label: 'Boiled sweet potato' },
        { id: 'broccoli', grams: 65, label: 'Steamed broccoli' },
        { id: 'cucumber', grams: 35, label: 'Sliced cucumber' },
        { id: 'olive-oil', grams: 5, label: 'Herb olive oil' }
      ]
    },
    {
      id: 'egg-paneer-protein-snack',
      name: 'Boiled Eggs, Paneer & Avocado Plate',
      cuisine: 'International',
      mealType: 'Snack',
      diet: 'eggetarian',
      budget: 'moderate',
      prepTime: '10 min',
      servingLabel: '1 plate (220 g)',
      image: 'assets/images/nutrition/diet-paneer.webp',
      description: 'Two whole boiled eggs paired with seared paneer slices, avocado, and crisp cucumber-tomato seasoning.',
      ingredients: [
        { id: 'boiled-egg', grams: 100, label: '2 boiled eggs' },
        { id: 'paneer', grams: 50, label: 'Seared paneer' },
        { id: 'avocado', grams: 35, label: 'Sliced avocado' },
        { id: 'tomato', grams: 20, label: 'Tomato wedges' },
        { id: 'cucumber', grams: 15, label: 'Cucumber' }
      ]
    },
    {
      id: 'peanut-whey-shake-snack',
      name: 'Peanut Banana Whey Smoothie',
      cuisine: 'International',
      mealType: 'Snack',
      diet: 'vegetarian',
      budget: 'moderate',
      prepTime: '5 min',
      servingLabel: '1 tall glass (370 g)',
      image: 'assets/images/nutrition/diet-hero-vegetarian.webp',
      description: 'Quick post-workout smoothie blending whole milk, one scoop whey protein, rolled oats, peanut butter, and ripe banana.',
      ingredients: [
        { id: 'milk', grams: 220, label: 'Chilled whole milk' },
        { id: 'whey-protein', grams: 30, label: '1 scoop whey protein' },
        { id: 'banana', grams: 80, label: 'Ripe banana' },
        { id: 'oats', grams: 25, label: 'Rolled oats' },
        { id: 'peanut-butter', grams: 15, label: 'Smooth peanut butter' }
      ]
    }
  ];
})();
