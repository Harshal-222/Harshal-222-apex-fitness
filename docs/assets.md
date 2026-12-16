# Asset Manifest (Populated & Active)
All images, transparent PNG cutouts, 3D GLB models, and training/aesthetic videos are wired and active across the site.

## Scene & Card Images (`assets/images/`, WebP)
- `hero/home-hero.webp` (Home hero)
- `home/home-training-athlete.webp`, `home-nutrition-food.webp`, `home-marketplace.webp`, `home-fitness-lifestyle.webp`, `home-equipment-showcase.webp`
- `training/training-strength.webp`, `training-cardio.webp`, `training-hiit.webp`, `training-yoga.webp`, `training-bodybuilding.webp`, `training-functional.webp`
- `nutrition/diet-hero-vegetarian.webp`, `diet-protein-foods.webp`, `diet-indian-meals.webp`, `diet-fruits-vegetables.webp`, `diet-healthy-bowl.webp`, `diet-supplements.webp`, `diet-paneer.webp`, `diet-legumes.webp`
- `products/shop-dumbbells.webp`, `shop-kettlebell.webp`, `shop-resistance-bands.webp`, `shop-gym-shoes.webp`, `shop-gym-bench.webp`, `shop-accessories.webp`, `shop-home-gym.webp`, `shop-products-banner.webp`
- `gyms/gyms-interior.webp`, `gyms-premium.webp`
- `trainers/trainer-personal.webp`, `trainer-group.webp`
- `memberships/membership-banner.webp`
- `anatomy/anatomy-muscle-3d.webp` (RGBA transparent anatomical fiber specimen)
- `tracking/fitness-tracker-preview.webp`, `fitness-performance.webp`
- `knowledge/fitness-science.webp`

## Transparent PNG Cutouts (`assets/png/`)
All 12 cutouts are actively staged across pages:
- `cutout-athlete-lifting.png` (Home Daily Hardware Dock)
- `cutout-athlete-running.png` (Fitness Tools Performance Stage)
- `cutout-muscular-athlete.png` (Training Surface Physique Stage)
- `cutout-protein-foods.png` (Home Vegetarian Protein Band)
- `cutout-avocado.png` (Nutrition Hero & Micronutrients)
- `cutout-paneer-bowl.png` (Vegetarian Hub Hero & Food Database)
- `cutout-broccoli.png`, `cutout-spinach.png` (Nutrition, Food Database & Vegetarian Hub)
- `cutout-dumbbells.png`, `cutout-kettlebell.png`, `cutout-gym-shoe.png`, `cutout-shaker.png` (Marketplace Hardware Specimens)

## 3D Models (`assets/models/`, GLB v2)
- `human-anatomy.glb` — Sculpted muscular anatomy specimen
- `human-skeleton.glb` — 46-mesh interactive human skeletal system
Both models render in Three.js (`js/components/anatomy3d.js`) on Home (`index.html`) and Training (`pages/train/index.html`) with Studio/Crimson/Blueprint shaders, Dual X-Ray overlay, bone raycasting, and iPod Click-Wheel turntable control.

## Videos (`assets/videos/` & `assets/videos/exercises/`, WebM)
All videos are curated from Wikimedia Commons (CC BY 3.0, CC BY-SA 4.0, or Public Domain) and cataloged in `data/videos.js`:
- **Showcase Reels (`assets/videos/`)**: `hero-training.webm`, `workout-demo.webm`, `gym-tour.webm`, `product-showcase.webm`
- **Exercise Training Demonstrations (`assets/videos/exercises/`)**: `barbell-bench-press.webm`, `db-bench-press.webm`, `chest-press-machine.webm`, `push-up.webm`, `pull-up.webm`, `db-row.webm`, `lat-pulldown.webm`, `overhead-press.webm`, `barbell-squat.webm`, `bodyweight-squat.webm`, `goblet-squat.webm`, `romanian-deadlift.webm`, `walking-lunge.webm`, `leg-extension.webm`, `hanging-crunch.webm`, `leg-raises.webm`, `burpee-hiit.webm`, `farmer-walks.webm`

### Adding More Videos Later
1. Drop your `.mp4` or `.webm` clip into `assets/videos/` (brand/aesthetic) or `assets/videos/exercises/` (exercise form).
2. Add an entry to `FP.data.videos` (and map its exercise ID in `FP.data.exerciseVideos`) inside `data/videos.js`.
3. Or use the **Add video / Preview your video** button directly in the Video Theater UI to preview any local clip immediately without editing code.
