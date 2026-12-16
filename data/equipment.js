/* Equipment guide (draft): what each item is for and what to check before buying. No products, brands, prices or reviews are listed on purpose. */
(function () {
  var FP = (window.FP = window.FP || {});
  FP.data = FP.data || {};
  function g(id, cat, name, use, check, img) { return { id: id, category: cat, name: name, use: use, check: check, image: img || '' }; }
  FP.data.equipment = [
    g('dumbbells', 'Weights', 'Dumbbells', 'Versatile for almost every muscle group at home or in a gym.', ['Fixed or adjustable? Adjustable saves space; check how securely the plates lock.', 'Weight steps: small jumps make progress easier.', 'Handle grip and diameter should feel secure in your hand.'], 'shop-dumbbells'),
    g('kettlebell', 'Weights', 'Kettlebells', 'Swings, goblet squats and carries; good for conditioning and strength.', ['Handle thickness that fits your hand.', 'Flat base so it sits steady.', 'Smooth finish so it does not tear your hands.'], 'shop-kettlebell'),
    g('barbell', 'Weights', 'Barbells and weight plates', 'Heavy compound lifts such as squats, presses and deadlifts.', ['Bar length and the maximum load stated by the maker.', 'Sleeve size must match the plates (standard or Olympic).', 'Needs a rack or safety arms for heavy squats and bench presses.']),
    g('bands', 'Weights', 'Resistance bands', 'Light, portable resistance for warm-ups, rehab-style work and travel.', ['Resistance levels are not standardised between makers, so compare the stated levels.', 'Loop bands and tube bands with handles suit different exercises.', 'Check for nicks or cracks before each use.'], 'shop-resistance-bands'),
    g('bench', 'Furniture', 'Benches', 'Supports pressing, rowing and seated exercises.', ['Flat or adjustable incline.', 'Stated maximum user weight and a stable base.', 'Pad firmness and width.'], 'shop-gym-bench'),
    g('home-gym', 'Furniture', 'Home gym equipment', 'Racks, pull-up bars and cable machines for a full setup at home.', ['Measure ceiling height and floor space first.', 'Check floor strength and use mats.', 'Start with a few versatile items rather than a large machine.'], 'shop-home-gym'),
    g('clothing', 'Apparel', 'Gym apparel', 'Comfortable, breathable clothing that allows full movement.', ['Fabric that suits your climate.', 'Freedom to squat and reach without restriction.']),
    g('shoes', 'Apparel', 'Shoes', 'Lifting shoes and running shoes serve different needs.', ['A flat, stable sole suits weight training; cushioning suits running.', 'Fit with the socks you train in.'], 'shop-gym-shoes'),
    g('gloves-belts', 'Apparel', 'Gloves and belts', 'Optional extras. Gloves may reduce hand irritation; belts are mainly for very heavy lifts.', ['Most beginners do not need a belt.', 'Check sizing charts and adjustability.']),
    g('accessories', 'Extras', 'Fitness accessories', 'Mats, jump ropes, foam rollers and gym bags.', ['Mat thickness and grip.', 'Rope length adjustable to your height.'], 'shop-accessories'),
    g('nutrition', 'Extras', 'Nutrition accessories', 'Tools that make tracking and preparing food easier.', ['A kitchen scale that measures in grams works well with the food database.', 'Leak-proof shaker bottle and measuring cups or spoons.'])
  ];
})();
