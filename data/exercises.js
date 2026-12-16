/* Exercise Library (28 movements across 7 muscle regions). Original execution cues and progression guidance. */
(function () {
  var FP = (window.FP = window.FP || {});
  FP.data = FP.data || {};
  function e(id, name, muscle, equipment, level, steps) {
    return { id: id, name: name, muscle: muscle, equipment: equipment, level: level, steps: steps };
  }
  FP.data.exercises = [
    e('push-up', 'Push-up', 'Chest', 'Bodyweight', 'Beginner', [
      'Place hands slightly wider than shoulder width with a rigid plank line from head to heels.',
      'Lower your chest smoothly toward the floor with elbows tucked around 45 degrees.',
      'Press through the palms back to lockout without letting the lower back sag.'
    ]),
    e('db-bench-press', 'Dumbbell bench press', 'Chest', 'Dumbbells', 'Beginner', [
      'Lie flat on a bench with feet planted and a dumbbell held directly above each shoulder.',
      'Lower both bells with control until upper arms are parallel to the floor.',
      'Drive the weights upward to full extension while keeping shoulder blades anchored.'
    ]),
    e('incline-db-press', 'Incline dumbbell press', 'Chest', 'Dumbbells', 'Intermediate', [
      'Set an adjustable bench to a 30-degree incline and pull your shoulder blades down and back.',
      'Lower the dumbbells toward the upper chest in a slow 2-second eccentric phase.',
      'Press smoothly back over the collarbones without clanking the weights together.'
    ]),
    e('barbell-bench-press', 'Barbell bench press', 'Chest', 'Barbell', 'Intermediate', [
      'Set your eyes under the bar, plant your feet firmly, and retract your shoulder blades.',
      'Unrack and lower the bar cleanly to the lower-mid sternum with stacked wrists.',
      'Press back up in a slight arc toward the rack; always use safety arms or a spotter.'
    ]),
    e('chest-press-machine', 'Seated chest press machine', 'Chest', 'Machine', 'Beginner', [
      'Adjust seat height so the handles align across the mid-chest line.',
      'Keep your back and head pressed flat against the pad while gripping comfortably.',
      'Press forward smoothly without locking out violently, then return under control.'
    ]),
    e('pull-up', 'Pull-up', 'Back', 'Bodyweight', 'Intermediate', [
      'Hang from a bar with an overhand grip slightly wider than shoulder width.',
      'Initiate by depressing the shoulder blades, then drive elbows down toward your ribs.',
      'Lower all the way to a full dead-hang control before beginning the next rep.'
    ]),
    e('db-row', 'One-arm dumbbell row', 'Back', 'Dumbbells', 'Beginner', [
      'Brace one hand and knee on a bench with a neutral, flat spine.',
      'Pull the dumbbell back toward your hip pocket, keeping the elbow close to your torso.',
      'Lower slowly for a full lat stretch and complete all reps before switching sides.'
    ]),
    e('lat-pulldown', 'Lat pulldown', 'Back', 'Machine', 'Beginner', [
      'Lock thighs under the knee pad and take a grip just outside shoulder width.',
      'Pull the bar down to the upper chest by driving the elbows toward the floor.',
      'Control the bar back overhead until the lats reach a full stretch.'
    ]),
    e('seated-cable-row', 'Seated cable row', 'Back', 'Machine', 'Beginner', [
      'Sit tall with knees softly bent, feet braced, and torso upright without excessive lean.',
      'Draw the handle toward the navel while squeezing the shoulder blades together.',
      'Extend arms forward smoothly without rounding the lumbar spine.'
    ]),
    e('band-row', 'Resistance band row', 'Back', 'Band', 'Beginner', [
      'Anchor a band at chest height or loop it securely around your feet while seated.',
      'Row your hands toward your lower ribs, pausing briefly at peak upper-back contraction.',
      'Return slowly under tension without swinging the torso.'
    ]),
    e('bodyweight-squat', 'Bodyweight squat', 'Legs', 'Bodyweight', 'Beginner', [
      'Stand with feet shoulder-width apart and toes turned slightly outward.',
      'Sit your hips back and down while keeping chest proud and heels grounded.',
      'Drive evenly through the mid-foot to stand tall at the top.'
    ]),
    e('goblet-squat', 'Goblet squat', 'Legs', 'Dumbbells', 'Beginner', [
      'Cup a dumbbell or kettlebell vertically against the upper chest with elbows tucked.',
      'Descend between your knees with an upright torso until thighs reach parallel or deeper.',
      'Push the floor away cleanly while keeping knees tracking over the toes.'
    ]),
    e('barbell-squat', 'Barbell back squat', 'Legs', 'Barbell', 'Intermediate', [
      'Rest the bar across the upper traps, brace your core with a deep breath, and step back.',
      'Control the descent to parallel depth while maintaining a neutral spine.',
      'Drive upward through the mid-foot in a rack fitted with safety arms.'
    ]),
    e('romanian-deadlift', 'Romanian deadlift', 'Legs', 'Barbell', 'Intermediate', [
      'Hold the bar or dumbbells at hip level with knees unlocked in a soft bend.',
      'Hinge your hips backward, gliding the weight close along the thighs with a flat back.',
      'Pause when you feel a deep hamstring stretch, then drive hips forward to stand.'
    ]),
    e('bulgarian-split-squat', 'Bulgarian split squat', 'Legs', 'Dumbbells', 'Intermediate', [
      'Rest the top of your rear foot on a bench behind you with front foot planted forward.',
      'Lower straight down until the front thigh is parallel and rear knee hovers above the floor.',
      'Drive through the front heel to rise without pitching forward.'
    ]),
    e('leg-extension', 'Seated leg extension', 'Legs', 'Machine', 'Beginner', [
      'Align your knee joint directly with the machine pivot axis and adjust the shin pad.',
      'Extend both knees smoothly to full contraction with a 1-second pause at the top.',
      'Lower the weight stack slowly without letting the plates slam.'
    ]),
    e('walking-lunge', 'Walking lunge', 'Legs', 'Bodyweight', 'Beginner', [
      'Take a controlled forward stride and lower until both knees form roughly 90-degree angles.',
      'Press through the front foot to bring the rear leg through into the next step.',
      'Keep your torso upright and hips square throughout every stride.'
    ]),
    e('glute-bridge', 'Glute bridge', 'Glutes', 'Bodyweight', 'Beginner', [
      'Lie supine with knees bent, feet hip-width apart, and heels close to your glutes.',
      'Drive through your heels to lift the hips into a straight line from shoulders to knees.',
      'Squeeze the glutes hard at the top for 1 second before lowering with control.'
    ]),
    e('hip-thrust', 'Barbell hip thrust', 'Glutes', 'Barbell', 'Intermediate', [
      'Rest your mid-scapulae across a bench edge with a padded barbell across the hip crease.',
      'Tuck your chin slightly and drive through the heels until shins are vertical at lockout.',
      'Control the descent without hyperextending the lower back at the top.'
    ]),
    e('overhead-press', 'Dumbbell overhead press', 'Shoulders', 'Dumbbells', 'Beginner', [
      'Hold dumbbells at shoulder height with elbows slightly forward and glutes braced.',
      'Press vertically overhead until biceps align near the ears without ribcage flare.',
      'Lower smoothly back to the starting rack position.'
    ]),
    e('lateral-raise', 'Lateral raise', 'Shoulders', 'Dumbbells', 'Beginner', [
      'Stand tall holding light dumbbells at your sides with a subtle elbow bend.',
      'Raise both arms out in the scapular plane just up to shoulder level.',
      'Lower slowly over 2 seconds; avoid shrugging the traps upward.'
    ]),
    e('face-pull', 'Cable face pull', 'Shoulders', 'Machine', 'Beginner', [
      'Set a rope attachment at upper-chest height and step back into an athletic stance.',
      'Pull the rope ends toward your forehead while externally rotating your hands.',
      'Hold the rear-delt squeeze briefly before returning with control.'
    ]),
    e('biceps-curl', 'Dumbbell biceps curl', 'Arms', 'Dumbbells', 'Beginner', [
      'Stand upright with palms facing forward and upper arms pinned beside your ribs.',
      'Curl the dumbbells up toward the shoulders without swinging your torso.',
      'Lower all the way down to a full elbow extension on every rep.'
    ]),
    e('bench-dip', 'Bench dip', 'Arms', 'Bodyweight', 'Beginner', [
      'Place hands beside your hips on a sturdy bench with legs extended in front.',
      'Lower smoothly until elbows reach roughly 90 degrees while keeping shoulders down.',
      'Press back to full arm extension; avoid dipping too deep if shoulders feel strained.'
    ]),
    e('plank', 'Forearm plank', 'Core', 'Bodyweight', 'Beginner', [
      'Support yourself on forearms and toes with shoulders stacked directly over elbows.',
      'Brace your abdominals, tuck your pelvis slightly, and squeeze your glutes.',
      'Hold steady breathing for 20 to 60 seconds; end the set when form drops.'
    ]),
    e('dead-bug', 'Dead bug', 'Core', 'Bodyweight', 'Beginner', [
      'Lie flat on your back with arms vertical and knees bent at 90 degrees over hips.',
      'Slowly extend opposite arm and leg toward the floor while pressing your lower back down.',
      'Exhale as you return to center and alternate sides cleanly.'
    ]),
    e('hanging-knee-raise', 'Hanging knee raise', 'Core', 'Bodyweight', 'Intermediate', [
      'Hang from a pull-up bar with lats lightly engaged to stop body swing.',
      'Curl your pelvis upward to bring knees toward your chest rather than just flexing hips.',
      'Lower legs smoothly under full control without kicking.'
    ]),
    e('farmer-walk', 'Kettlebell farmer carry', 'Core', 'Dumbbells', 'Beginner', [
      'Pick up a heavy dumbbell or kettlebell in each hand with a tall, braced spine.',
      'Pack your shoulders down and walk briskly for 20 to 40 metres without leaning sideways.',
      'Set weights down by hinging at the hips rather than rounding your back.'
    ])
  ];
  FP.data.safety = 'Stop immediately if you feel sharp joint pain. Learn technique with light loads first and increase resistance gradually.';
})();
