/* Reference lacto-vegetarian day templates. Totals are computed from foods.js at display time. */
(function () {
  var FP = (window.FP = window.FP || {});
  FP.data = FP.data || {};
  FP.data.plans = [
    { id: 'steady', title: 'Balanced Vegetarian Day (~2,000 kcal)', blurb: 'Built around everyday Indian staples: oats, toor dal, rice, curd, paneer, and rotis.',
      meals: [
        { name: 'Breakfast', items: [{ id: 'oats', grams: 50 }, { id: 'milk', grams: 200 }, { id: 'banana', grams: 100 }, { id: 'peanuts', grams: 15 }] },
        { name: 'Lunch', items: [{ id: 'toor-dal-cooked', grams: 200 }, { id: 'rice-white', grams: 150 }, { id: 'curd', grams: 150 }, { id: 'spinach', grams: 100 }] },
        { name: 'Snack', items: [{ id: 'chana-cooked', grams: 100 }] },
        { name: 'Dinner', items: [{ id: 'paneer', grams: 100 }, { id: 'atta', grams: 60 }, { id: 'green-peas', grams: 100 }] }
      ] },
    { id: 'muscle', title: 'High-Protein Hypertrophy Day', blurb: 'Higher protein and calories pairing soya chunks, Greek yogurt, tofu, dal, and whole wheat rotis.',
      meals: [
        { name: 'Breakfast', items: [{ id: 'oats', grams: 80 }, { id: 'milk', grams: 300 }, { id: 'peanut-butter', grams: 30 }, { id: 'banana', grams: 100 }] },
        { name: 'Lunch', items: [{ id: 'soya-chunks', grams: 50 }, { id: 'rice-white', grams: 250 }, { id: 'toor-dal-cooked', grams: 200 }, { id: 'curd', grams: 200 }] },
        { name: 'Snack', items: [{ id: 'greek-yogurt', grams: 200 }, { id: 'almonds', grams: 30 }] },
        { name: 'Dinner', items: [{ id: 'tofu', grams: 150 }, { id: 'atta', grams: 100 }, { id: 'chana-cooked', grams: 150 }, { id: 'spinach', grams: 100 }] }
      ] }
  ];
})();
