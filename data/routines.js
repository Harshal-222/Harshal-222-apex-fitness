/* Example routines (draft). Examples of common structures, not personal prescriptions. */
(function () {
  var FP = (window.FP = window.FP || {});
  FP.data = FP.data || {};
  FP.data.routines = [
    { id: 'beginner-fullbody', title: 'Beginner full body', goal: 'General strength', level: 'Beginner', schedule: '3 days a week, alternating A and B with a rest day between',
      days: [{ name: 'Workout A', items: [['goblet-squat', '3 x 8-12'], ['db-bench-press', '3 x 8-12'], ['db-row', '3 x 8-12 each side'], ['plank', '3 x 20-40 s']] },
             { name: 'Workout B', items: [['romanian-deadlift', '3 x 8-10'], ['overhead-press', '3 x 8-12'], ['lat-pulldown', '3 x 10-12'], ['glute-bridge', '3 x 12-15'], ['dead-bug', '3 x 8 each side']] }] },
    { id: 'home-bodyweight', title: 'Home bodyweight', goal: 'General fitness, no equipment', level: 'Beginner', schedule: '3 days a week',
      days: [{ name: 'Full session', items: [['push-up', '3 x as many as you can with good form'], ['bodyweight-squat', '3 x 12-20'], ['walking-lunge', '3 x 10 each leg'], ['glute-bridge', '3 x 12-15'], ['plank', '3 x 20-40 s'], ['dead-bug', '3 x 8 each side']] }] },
    { id: 'upper-lower', title: 'Upper / lower split', goal: 'Muscle and strength', level: 'Intermediate', schedule: '4 days a week: upper, lower, rest, upper, lower',
      days: [{ name: 'Upper', items: [['barbell-bench-press', '3 x 6-8'], ['db-row', '3 x 8-10 each side'], ['overhead-press', '3 x 8-10'], ['pull-up', '3 x 5-8'], ['biceps-curl', '2 x 10-12'], ['bench-dip', '2 x 8-12']] },
             { name: 'Lower', items: [['barbell-squat', '3 x 6-8'], ['romanian-deadlift', '3 x 8-10'], ['walking-lunge', '2 x 10 each leg'], ['glute-bridge', '3 x 10-12'], ['plank', '3 x 30-45 s']] }] }
  ];
  FP.data.guides = [
    { id: 'strength', title: 'Strength basics', body: 'Muscles adapt when you gradually ask more of them: a little more weight, more reps or more sets over time. Many beginners start with 2 to 4 sets of 6 to 12 reps, leaving a couple of reps in reserve, and train each muscle group about twice a week.' },
    { id: 'cardio', title: 'Cardio and HIIT', body: 'WHO guidelines for adults suggest 150 to 300 minutes of moderate aerobic activity or 75 to 150 minutes of vigorous activity a week, plus muscle-strengthening on at least 2 days. HIIT alternates hard efforts with recovery. It is time-efficient but demanding, so build up gradually.' },
    { id: 'weight', title: 'Weight loss and muscle gain', body: 'Weight loss needs a calorie intake below what you burn; muscle gain works best with a small surplus, enough protein and regular strength training. Use the calorie and protein calculators for estimates and adjust from your real progress.' },
    { id: 'mobility', title: 'Mobility and flexibility', body: 'Warm up with light movement and dynamic moves such as leg swings and arm circles. Static stretches, held for roughly 15 to 30 seconds, fit best after training. Stretch to mild tension, never sharp pain.' },
    { id: 'yoga', title: 'Yoga', body: 'Yoga combines postures, breathing and mobility work. It can build flexibility, balance and body awareness and help many people relax. Start with a beginner class, move within a comfortable range and never force a stretch.' },
    { id: 'bodybuilding', title: 'Bodybuilding', body: 'Bodybuilding focuses on muscle size. It usually means training close to hard effort in the 6 to 15 rep range, spreading enough weekly sets across each muscle group, eating enough protein and calories, and being patient over months and years.' },
    { id: 'functional', title: 'Functional training', body: 'Functional training practises movement patterns used in daily life and sport: squat, hinge, push, pull, carry and rotate. It uses bodyweight, free weights and carries, and suits people who want to feel capable as well as strong.' }
  ];
})();
