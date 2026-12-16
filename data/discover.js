/* Illustrative directory fixtures only. These are not verified real businesses or people. Replace only after checking each listing with its owner. */
(function () {
  var FP = (window.FP = window.FP || {});
  FP.data = FP.data || {};
  FP.data.gyms = [
    { id: 'g1', dataStatus: 'sample', name: 'Malwa Iron Club', area: 'Vijay Nagar, Scheme 54', city: 'Indore', facilities: ['Free weights', 'Power racks', 'Showers'], plans: ['Monthly', 'Quarterly', 'Annual'], hours: '05:30 – 22:30' },
    { id: 'g2', dataStatus: 'sample', name: 'Narmada Performance Studio', area: 'New Palasia, Race Course Rd', city: 'Indore', facilities: ['Free weights', 'Machines', 'Group classes'], plans: ['Monthly', 'Annual'], hours: '06:00 – 22:00' },
    { id: 'g3', dataStatus: 'sample', name: 'Central Barbell House', area: 'Bhawarkuan Main Road', city: 'Indore', facilities: ['Olympic platforms', 'Cardio zone', 'Personal training'], plans: ['Monthly', 'Quarterly'], hours: '05:30 – 22:00' },
    { id: 'g4', dataStatus: 'sample', name: 'Aarav Movement & Turf', area: 'Nipania, Scheme 78', city: 'Indore', facilities: ['Sled turf', 'Free weights', 'Showers', 'Parking'], plans: ['Monthly', 'Quarterly', 'Annual'], hours: '06:00 – 22:30' }
  ];
  FP.data.trainers = [
    { id: 't1', dataStatus: 'sample', name: 'Raghavendra Joshi', specialties: ['Barbell strength', 'Powerlifting fundamentals'], area: 'Vijay Nagar, Indore', format: '1-on-1 Coaching' },
    { id: 't2', dataStatus: 'sample', name: 'Meera Patidar', specialties: ['Fat loss', 'Plant-based nutrition habits'], area: 'New Palasia, Indore', format: 'Personal & Online' },
    { id: 't3', dataStatus: 'sample', name: 'Kabir Solanki', specialties: ['Hypertrophy splits', 'Athletic mobility'], area: 'Scheme 78, Indore', format: 'Small Group' }
  ];
})();
