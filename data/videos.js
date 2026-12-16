/* Curated Video Library (Hero film + 21 Exercise & Gym Technique Demonstrations). */
(function () {
  var FP = (window.FP = window.FP || {});
  FP.data = FP.data || {};

  FP.data.videos = [
    {
      id: 'hero-battle-ropes',
      title: 'Battle Ropes Conditioning',
      category: 'aesthetic',
      badge: 'Hero Film',
      src: 'assets/videos/hero-battle-ropes.mp4',
      poster: 'assets/images/hero/home-hero.webp',
      desc: 'High-output alternating battle rope waves showcasing athletic stance, shoulder endurance, and metabolic conditioning.',
      license: 'Uploaded Feature Film'
    },
    {
      id: 'hero-training',
      title: 'Kettlebell Explosive Flow',
      category: 'aesthetic',
      badge: 'Conditioning',
      src: 'assets/videos/hero-training.webm',
      poster: 'assets/images/hero/home-hero.webp',
      desc: 'Full-body kettlebell snatch rhythm showing hip drive, lockout stability and athletic power.',
      license: 'CC BY-SA 4.0 (Wikimedia Commons)'
    },
    {
      id: 'workout-demo',
      title: 'Goblet Squat Technique Study',
      category: 'lower',
      badge: 'Form & Mobility',
      src: 'assets/videos/workout-demo.webm',
      poster: 'assets/images/training/training-strength.webp',
      desc: 'Upright torso depth and knee tracking mechanics with a front-loaded kettlebell.',
      license: 'CC BY-SA 4.0 (Wikimedia Commons)'
    },
    {
      id: 'gym-tour',
      title: 'Strength Floor & Leg Press Tour',
      category: 'aesthetic',
      badge: 'Gym Tour',
      src: 'assets/videos/gym-tour.webm',
      poster: 'assets/images/gyms/gyms-interior.webp',
      desc: 'Guided commercial gym floor demonstration showing controlled lower-body machine loading.',
      license: 'Public Domain (Wikimedia Commons)'
    },
    {
      id: 'product-showcase',
      title: 'Kettlebell Clean & Press',
      category: 'aesthetic',
      badge: 'Gear Showcase',
      src: 'assets/videos/product-showcase.webm',
      poster: 'assets/images/home/home-equipment-showcase.webp',
      desc: 'Cast-iron kettlebell grip transition, rack alignment and overhead lockout control.',
      license: 'CC BY-SA 4.0 (Wikimedia Commons)'
    },
    {
      id: 'v-barbell-bench-press',
      title: 'Barbell Bench Press',
      category: 'upper',
      badge: 'Chest Form',
      src: 'assets/videos/exercises/barbell-bench-press.webm',
      poster: 'assets/images/training/training-strength.webp',
      desc: 'Scapular retraction, bar path to lower sternum and controlled eccentric press.',
      license: 'CC BY-SA 4.0 (Wikimedia Commons)'
    },
    {
      id: 'v-db-bench-press',
      title: 'Incline / Dumbbell Press Mechanics',
      category: 'upper',
      badge: 'Chest Form',
      src: 'assets/videos/exercises/db-bench-press.webm',
      poster: 'assets/images/training/training-bodybuilding.webp',
      desc: '45-degree elbow tuck and full chest stretch under controlled tempo.',
      license: 'CC BY 3.0 (Wikimedia Commons)'
    },
    {
      id: 'v-chest-press-machine',
      title: 'Seated Chest Press',
      category: 'upper',
      badge: 'Machine Form',
      src: 'assets/videos/exercises/chest-press-machine.webm',
      poster: 'assets/images/gyms/gyms-premium.webp',
      desc: 'Machine chest press setup, seat height and smooth shoulder-safe pressing.',
      license: 'Public Domain (Wikimedia Commons)'
    },
    {
      id: 'v-push-up',
      title: 'Interval Push-Up Conditioning',
      category: 'upper',
      badge: 'Bodyweight Form',
      src: 'assets/videos/exercises/push-up.webm',
      poster: 'assets/images/training/training-functional.webp',
      desc: 'Rigid plank line, shoulder protraction and crisp push-up cadence.',
      license: 'CC BY-SA 4.0 (Wikimedia Commons)'
    },
    {
      id: 'v-pull-up',
      title: 'Pull-Up Form Demo',
      category: 'upper',
      badge: 'Back Form',
      src: 'assets/videos/exercises/pull-up.webm',
      poster: 'assets/images/home/home-fitness-lifestyle.webp',
      desc: 'Full dead-hang start, chest-to-bar pull and controlled descent without kipping.',
      license: 'CC BY 3.0 (Wikimedia Commons)'
    },
    {
      id: 'v-db-row',
      title: 'Bent-Over Row Mechanics',
      category: 'upper',
      badge: 'Back Form',
      src: 'assets/videos/exercises/db-row.webm',
      poster: 'assets/images/home/home-training-athlete.webp',
      desc: 'Hinged neutral spine and pulling elbows toward the hips.',
      license: 'CC BY 3.0 (Wikimedia Commons)'
    },
    {
      id: 'v-lat-pulldown',
      title: 'Lat Pulldown Demo',
      category: 'upper',
      badge: 'Back Form',
      src: 'assets/videos/exercises/lat-pulldown.webm',
      poster: 'assets/images/training/training-bodybuilding.webp',
      desc: 'Knee pad lock-in, depressed shoulders and smooth upper-chest pull.',
      license: 'CC BY-SA 4.0 (Wikimedia Commons)'
    },
    {
      id: 'v-overhead-press',
      title: 'Overhead Shoulder Press',
      category: 'upper',
      badge: 'Shoulders Form',
      src: 'assets/videos/exercises/overhead-press.webm',
      poster: 'assets/images/training/training-strength.webp',
      desc: 'Ribcage braced, vertical bar/dumbbell path and stacked wrist alignment.',
      license: 'CC BY 3.0 (Wikimedia Commons)'
    },
    {
      id: 'v-barbell-squat',
      title: 'Barbell Back Squat',
      category: 'lower',
      badge: 'Legs Form',
      src: 'assets/videos/exercises/barbell-squat.webm',
      poster: 'assets/images/training/training-strength.webp',
      desc: 'Upper-back shelf, braced core and parallel depth with neutral spine.',
      license: 'CC BY-SA 4.0 (Wikimedia Commons)'
    },
    {
      id: 'v-bodyweight-squat',
      title: 'Bodyweight Squat Basics',
      category: 'lower',
      badge: 'Legs Form',
      src: 'assets/videos/exercises/bodyweight-squat.webm',
      poster: 'assets/images/training/training-functional.webp',
      desc: 'Hip-back initiation, knee tracking over toes and balanced foot pressure.',
      license: 'CC BY 3.0 (Wikimedia Commons)'
    },
    {
      id: 'v-romanian-deadlift',
      title: 'Hip Hinge & Deadlift Form',
      category: 'lower',
      badge: 'Posterior Chain',
      src: 'assets/videos/exercises/romanian-deadlift.webm',
      poster: 'assets/images/training/training-strength.webp',
      desc: 'Flat spine, close bar path along thighs and strong hip extension.',
      license: 'CC BY 3.0 (Wikimedia Commons)'
    },
    {
      id: 'v-walking-lunge',
      title: 'Forward Lunge Circuit',
      category: 'lower',
      badge: 'Legs Form',
      src: 'assets/videos/exercises/walking-lunge.webm',
      poster: 'assets/images/training/training-cardio.webp',
      desc: 'Controlled step length, 90-degree front/rear knee bend and upright posture.',
      license: 'Public Domain (Wikimedia Commons)'
    },
    {
      id: 'v-leg-extension',
      title: 'Leg Extension Isolation',
      category: 'lower',
      badge: 'Quads Form',
      src: 'assets/videos/exercises/leg-extension.webm',
      poster: 'assets/images/gyms/gyms-premium.webp',
      desc: 'Aligned knee pivot, top pause and slow lowering phase.',
      license: 'CC BY-SA 4.0 (Wikimedia Commons)'
    },
    {
      id: 'v-hanging-crunch',
      title: 'Hanging Core Crunches',
      category: 'core',
      badge: 'Core Form',
      src: 'assets/videos/exercises/hanging-crunch.webm',
      poster: 'assets/images/training/training-hiit.webp',
      desc: 'Pelvic curl under control without momentum swing.',
      license: 'CC BY 3.0 (Wikimedia Commons)'
    },
    {
      id: 'v-leg-raises',
      title: 'Controlled Leg Raises',
      category: 'core',
      badge: 'Core Form',
      src: 'assets/videos/exercises/leg-raises.webm',
      poster: 'assets/images/training/training-yoga.webp',
      desc: 'Lower-back stability while lowering legs smoothly.',
      license: 'CC BY 3.0 (Wikimedia Commons)'
    },
    {
      id: 'v-burpee-hiit',
      title: 'Burpee Conditioning',
      category: 'core',
      badge: 'HIIT Conditioning',
      src: 'assets/videos/exercises/burpee-hiit.webm',
      poster: 'assets/images/training/training-hiit.webp',
      desc: 'Crisp plank snap, full hip extension jump and steady breathing cadence.',
      license: 'CC BY-SA 4.0 (Wikimedia Commons)'
    },
    {
      id: 'v-farmer-walks',
      title: 'Kettlebell Farmer Carries',
      category: 'core',
      badge: 'Functional Carry',
      src: 'assets/videos/exercises/farmer-walks.webm',
      poster: 'assets/images/training/training-functional.webp',
      desc: 'Packed shoulders, anti-lateral-flexion core bracing and brisk stride.',
      license: 'CC BY-SA 4.0 (Wikimedia Commons)'
    }
  ];

  FP.data.exerciseVideos = {
    'push-up': { src: 'assets/videos/exercises/push-up.webm', label: 'Interval push-up cadence demo' },
    'db-bench-press': { src: 'assets/videos/exercises/db-bench-press.webm', label: 'Press mechanics & elbow angle demo' },
    'incline-db-press': { src: 'assets/videos/exercises/db-bench-press.webm', label: 'Incline press mechanics reference' },
    'barbell-bench-press': { src: 'assets/videos/exercises/barbell-bench-press.webm', label: 'Barbell bench press demo' },
    'chest-press-machine': { src: 'assets/videos/exercises/chest-press-machine.webm', label: 'Seated chest press machine demo' },
    'pull-up': { src: 'assets/videos/exercises/pull-up.webm', label: 'Pull-up full range demo' },
    'db-row': { src: 'assets/videos/exercises/db-row.webm', label: 'Bent-over row hinge & pull demo' },
    'lat-pulldown': { src: 'assets/videos/exercises/lat-pulldown.webm', label: 'Lat pulldown demo' },
    'seated-cable-row': { src: 'assets/videos/exercises/db-row.webm', label: 'Horizontal rowing & scapular pull reference' },
    'band-row': { src: 'assets/videos/exercises/db-row.webm', label: 'Rowing scapular retraction mechanics' },
    'bodyweight-squat': { src: 'assets/videos/exercises/bodyweight-squat.webm', label: 'Bodyweight squat demo' },
    'goblet-squat': { src: 'assets/videos/exercises/goblet-squat.webm', label: 'Kettlebell goblet squat demo' },
    'barbell-squat': { src: 'assets/videos/exercises/barbell-squat.webm', label: 'Barbell back squat demo' },
    'romanian-deadlift': { src: 'assets/videos/exercises/romanian-deadlift.webm', label: 'Deadlift hip-hinge form demo' },
    'bulgarian-split-squat': { src: 'assets/videos/exercises/walking-lunge.webm', label: 'Single-leg knee & hip alignment reference' },
    'leg-extension': { src: 'assets/videos/exercises/leg-extension.webm', label: 'Seated leg extension isolation demo' },
    'walking-lunge': { src: 'assets/videos/exercises/walking-lunge.webm', label: 'Forward lunge form demo' },
    'glute-bridge': { src: 'assets/videos/exercises/leg-raises.webm', label: 'Pelvic control & lower-body stability reference' },
    'hip-thrust': { src: 'assets/videos/exercises/romanian-deadlift.webm', label: 'Hip extension lockout mechanics reference' },
    'overhead-press': { src: 'assets/videos/exercises/overhead-press.webm', label: 'Overhead press form demo' },
    'lateral-raise': { src: 'assets/videos/exercises/overhead-press.webm', label: 'Shoulder stability & scapular reference' },
    'face-pull': { src: 'assets/videos/exercises/lat-pulldown.webm', label: 'Scapular retraction & upper-back control' },
    'biceps-curl': { src: 'assets/videos/exercises/pull-up.webm', label: 'Elbow flexion & arm pulling reference' },
    'bench-dip': { src: 'assets/videos/exercises/chest-press-machine.webm', label: 'Pressing lockout & triceps form reference' },
    'plank': { src: 'assets/videos/exercises/hanging-crunch.webm', label: 'Core bracing control demo' },
    'dead-bug': { src: 'assets/videos/exercises/leg-raises.webm', label: 'Supine core & leg lowering demo' },
    'hanging-knee-raise': { src: 'assets/videos/exercises/hanging-crunch.webm', label: 'Hanging core curl demo' },
    'farmer-walk': { src: 'assets/videos/exercises/farmer-walks.webm', label: 'Kettlebell farmer carry demo' }
  };
})();
