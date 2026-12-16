/* Curated Performance Gear & Apparel Catalog with Official Store Links & Technical Specs */
(function () {
  var FP = (window.FP = window.FP || {});
  FP.data = FP.data || {};

  FP.data.brandStores = [
    { name: 'HRX T-Shirts', url: 'https://www.myntra.com/hrx-by-hrithik-roshan-tshirts', note: 'Rapid-Dry Tees' },
    { name: 'Nike Training', url: 'https://www.nike.com/in/w/training-gym-37z7j', note: 'Metcon & Apparel' },
    { name: 'Adidas India', url: 'https://www.adidas.co.in/training', note: 'Dropset & Techfit' },
    { name: 'Puma India', url: 'https://in.puma.com/in/en/mens/sports/training', note: 'Nitro & Training' },
    { name: 'Under Armour', url: 'https://www.underarmour.in', note: 'HeatGear & Compression' },
    { name: 'Gymshark', url: 'https://www.gymshark.com', note: 'Arrival & Power' },
    { name: 'Lululemon', url: 'https://shop.lululemon.com', note: 'Pace Breaker & Metal Vent' },
    { name: 'Decathlon', url: 'https://www.decathlon.in', note: 'Strength Hardware' }
  ];

  FP.data.products = [
    {
      id: 'hrx-rapid-dry-tee',
      category: 'Apparel & Tees',
      brand: 'HRX',
      name: 'HRX Rapid-Dry Training T-Shirt',
      price: 599,
      mrp: 999,
      image: 'assets/images/training/training-hiit.webp',
      source: 'HRX Official / Myntra',
      url: 'https://www.myntra.com/hrx-by-hrithik-roshan-tshirts',
      summary: 'Lightweight moisture-wicking training tee with Rapid-Dry fabric and anti-microbial finish built for high-sweat sessions.',
      specs: {
        'Fabric Tech': 'Rapid-Dry Moisture Wicking',
        'Fit': 'Athletic Regular Fit',
        'Construction': 'Breathable micro-mesh knit',
        'Use': 'Gym training, HIIT & running'
      }
    },
    {
      id: 'hrx-seamless-raglan-tee',
      category: 'Apparel & Tees',
      brand: 'HRX',
      name: 'HRX Raglan Seamless Active T-Shirt',
      price: 749,
      mrp: 1299,
      image: 'assets/images/training/training-functional.webp',
      source: 'HRX Brand / Myntra',
      url: 'https://www.hrxbrand.com',
      summary: 'Zero-chafe raglan sleeve construction allowing full overhead shoulder mobility during presses, pulls, and conditioning.',
      specs: {
        'Sleeves': 'Ergonomic Raglan Cut',
        'Finish': 'Anti-microbial odour control',
        'Stretch': '4-way flex knit',
        'Use': 'Strength, mobility & cardio'
      }
    },
    {
      id: 'gymshark-arrival-tee',
      category: 'Apparel & Tees',
      brand: 'Gymshark',
      name: 'Gymshark Arrival Slim T-Shirt',
      price: 2499,
      mrp: 2999,
      image: 'assets/images/training/training-bodybuilding.webp',
      source: 'Gymshark',
      url: 'https://www.gymshark.com',
      summary: 'Sweat-wicking slim-fit polyester jersey engineered for unrestricted movement across upper-body and conditioning days.',
      specs: {
        'Fit': 'Slim athletic silhouette',
        'Material': '100% lightweight polyester',
        'Seams': 'Set-in sleeves & straight hem',
        'Best For': 'Hypertrophy & conditioning'
      }
    },
    {
      id: 'ua-tech-2-tee',
      category: 'Apparel & Tees',
      brand: 'Under Armour',
      name: 'Under Armour UA Tech 2.0 Short Sleeve',
      price: 2199,
      mrp: 2499,
      image: 'assets/images/training/training-cardio.webp',
      source: 'Under Armour',
      url: 'https://www.underarmour.com',
      summary: 'Ultra-soft, quick-drying loose training tee that wicks sweat rapidly and maintains a natural cotton-like handfeel.',
      specs: {
        'Fabric': 'UA Tech quick-dry jersey',
        'Fit': 'Streamlined loose athletic cut',
        'Dry Time': 'Fast moisture evaporation',
        'Best For': 'Daily gym & outdoor turf'
      }
    },
    {
      id: 'lululemon-metal-vent-tee',
      category: 'Apparel & Tees',
      brand: 'Lululemon',
      name: 'Lululemon Metal Vent Tech Short-Sleeve',
      price: 6490,
      mrp: 6490,
      image: 'assets/images/home/home-fitness-lifestyle.webp',
      source: 'Lululemon',
      url: 'https://www.lululemon.com',
      summary: 'Seamless mesh-ventilated training shirt treated with Silverescent technology to resist odour across repeated sessions.',
      specs: {
        'Construction': 'Minimal-seam circular knit',
        'Odour Control': 'Silverescent X-STATIC',
        'Ventilation': 'Mapped breathable mesh zones',
        'Best For': 'Running & studio training'
      }
    },
    {
      id: 'nike-metcon-9',
      category: 'Footwear',
      brand: 'Nike',
      name: 'Nike Metcon 9 Training Shoes',
      price: 12795,
      mrp: 12795,
      image: 'assets/images/products/shop-gym-shoes.webp',
      source: 'Nike India',
      url: 'https://www.nike.com',
      summary: 'Stability-first training shoe built around an enlarged Hyperlift heel plate and textured rubber rope wrap.',
      specs: {
        'Heel Drop': '4 mm flat platform',
        'Weight': '~370 g',
        'Heel Plate': 'Internal Hyperlift stability plate',
        'Best For': 'Heavy squats, deadlifts & CrossFit'
      }
    },
    {
      id: 'adidas-dropset-3',
      category: 'Footwear',
      brand: 'Adidas',
      name: 'Adidas Dropset 3 Strength Trainer',
      price: 12999,
      mrp: 13999,
      image: 'assets/images/products/shop-gym-shoes.webp',
      source: 'Adidas',
      url: 'https://www.adidas.com',
      summary: 'Dual-density midsole pairing a rigid heel for heavy lifting stability with a flexible forefoot and airflow window.',
      specs: {
        'Heel Drop': '6 mm dual-density stance',
        'Support': 'TPU sidewall torsion lock',
        'Outsole': 'Traxion high-grip rubber',
        'Best For': 'Barbell lifts & functional circuits'
      }
    },
    {
      id: 'puma-pwr-nitro',
      category: 'Footwear',
      brand: 'Puma',
      name: 'Puma PWR NITRO Squared Trainer',
      price: 8999,
      mrp: 10999,
      image: 'assets/images/products/shop-gym-shoes.webp',
      source: 'Puma India',
      url: 'https://in.puma.com',
      summary: 'Nitrogen-infused dual-density midsole delivering lateral stability and cushioned rebound for explosive gym intervals.',
      specs: {
        'Midsole': 'NITRO SQD dual-density foam',
        'Traction': 'PUMAGRIP multi-surface rubber',
        'Upper': 'Reinforced breathable mesh',
        'Best For': 'HIIT, agility & strength'
      }
    },
    {
      id: 'domyos-20kg-dumbbells',
      category: 'Free Weights',
      brand: 'Decathlon',
      name: 'Domyos 20 kg Cast Iron Dumbbells Set',
      price: 5999,
      mrp: 8999,
      image: 'assets/images/products/shop-dumbbells.webp',
      source: 'Decathlon India',
      url: 'https://www.decathlon.in',
      summary: 'Modular cast-iron dumbbell kit with two threaded handles, spinlock collars, and a moulded storage case.',
      specs: {
        'Total Weight': '20 kg (expandable pair)',
        'Plates': '8 × 1 kg + 4 × 2 kg cast-iron discs',
        'Locking': 'Threaded spinlock collars',
        'Case': 'Transport storage case included'
      }
    },
    {
      id: 'corength-50kg-kit',
      category: 'Free Weights',
      brand: 'Decathlon',
      name: 'Corength 50 kg Adjustable Weights & Bars Kit',
      price: 12999,
      mrp: 21999,
      image: 'assets/images/products/shop-home-gym.webp',
      source: 'Decathlon India',
      url: 'https://www.decathlon.in',
      summary: 'Complete home free-weight kit pairing a straight barbell rod and two dumbbell handles with 28 mm cast-iron plates.',
      specs: {
        'Total Weight': '50 kg (bars + plates)',
        'Bars Included': '1 straight barbell + 2 dumbbell handles',
        'Sleeve Diameter': '28 mm standard',
        'Finish': 'Cast-iron plates with locking collars'
      }
    },
    {
      id: 'domyos-12kg-kettlebell',
      category: 'Free Weights',
      brand: 'Decathlon',
      name: 'Domyos Pro Cast Iron Kettlebell — 12 kg',
      price: 4999,
      mrp: null,
      image: 'assets/images/products/shop-kettlebell.webp',
      source: 'Decathlon India',
      url: 'https://www.decathlon.in',
      summary: 'Single-piece cast-iron kettlebell featuring a flat machined base and wide grip for swings, cleans, and goblet squats.',
      specs: {
        'Weight': '12 kg',
        'Construction': 'Single-piece cast iron',
        'Base': 'Flat machined non-roll base',
        'Coating': 'Protective enamel finish'
      }
    },
    {
      id: 'domyos-bench-900',
      category: 'Benches & Racks',
      brand: 'Decathlon',
      name: 'Domyos Weight Training Bench 900',
      price: 9999,
      mrp: 19999,
      image: 'assets/images/products/shop-gym-bench.webp',
      source: 'Decathlon India',
      url: 'https://www.decathlon.in',
      summary: 'Rigid non-foldable utility bench with 7 backrest angles from decline to upright press and integrated transport wheels.',
      specs: {
        'Max Load': '300 kg (user + weights)',
        'Incline Levels': '7 angles (-15° to 80°)',
        'Mobility': 'Built-in castor wheels',
        'Warranty': '2 years'
      }
    },
    {
      id: 'domyos-loop-band',
      category: 'Resistance & Mobility',
      brand: 'Decathlon',
      name: 'Domyos Pull-Up Assistance Loop Band',
      price: 1299,
      mrp: 1999,
      image: 'assets/images/products/shop-resistance-bands.webp',
      source: 'Decathlon India',
      url: 'https://www.decathlon.in',
      summary: 'Adjustable heavy-duty latex/elastane loop band built for assisted pull-ups, stretching, and warm-up activation.',
      specs: {
        'Type': 'Adjustable resistance loop',
        'Material': 'Latex & elastane weave',
        'Primary Use': 'Pull-up assistance & mobility'
      }
    },
    {
      id: 'corength-shaker-700',
      category: 'Accessories',
      brand: 'Decathlon',
      name: 'Corength Protein Shaker with Sieve (700 ml)',
      price: 799,
      mrp: 1199,
      image: 'assets/png/cutout-shaker.png',
      source: 'Decathlon India',
      url: 'https://www.decathlon.in',
      summary: '700 ml mixing bottle with an internal anti-clump sieve grid and double-click leak-proof fastening lid.',
      specs: {
        'Capacity': '700 ml',
        'Mixing Grid': 'Internal sieve grate',
        'Closure': 'Audible double-click leak-proof cap',
        'Handle': 'Integrated carry loop'
      }
    },
    {
      id: 'on-gold-standard-whey',
      category: 'Supplements',
      brand: 'Optimum Nutrition',
      name: 'Gold Standard 100% Whey (907 g)',
      price: 3699,
      mrp: 4599,
      image: 'assets/images/nutrition/diet-supplements.webp',
      source: 'Optimum Nutrition India',
      url: 'https://www.optimumnutrition.co.in',
      summary: 'Micro-filtered whey blend led by Whey Protein Isolate delivering 24 g protein and ~5.5 g BCAAs per serving.',
      specs: {
        'Protein / Serving': '24 g (~30 g scoop)',
        'Primary Source': 'Whey Protein Isolate (WPI)',
        'BCAAs': '~5.5 g naturally occurring',
        'Testing': 'Informed Choice banned-substance tested'
      }
    },
    {
      id: 'mb-biozyme-whey',
      category: 'Supplements',
      brand: 'MuscleBlaze',
      name: 'Biozyme Performance Whey (1 kg)',
      price: 3699,
      mrp: 4999,
      image: 'assets/images/nutrition/diet-supplements.webp',
      source: 'MuscleBlaze India',
      url: 'https://www.muscleblaze.com',
      summary: 'Enzyme-enhanced whey concentrate delivering 25 g protein, 5.51 g BCAAs, and 0 g added sugar per scoop.',
      specs: {
        'Protein / Serving': '25 g (33–35 g scoop)',
        'BCAAs': '5.51 g',
        'Added Sugar': '0 g',
        'Testing': 'Labdoor USA & Informed Choice UK'
      }
    }
  ];
})();
