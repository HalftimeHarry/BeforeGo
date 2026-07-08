export const checklistScenarios = [
  {
    label: 'Camping',
    category: 'camping',
    keywords: ['camping', 'camp', 'campsite', 'tent'],
    prompt: "I'm going camping for the weekend.",
    weatherLabel: 'Mock defaults: low 48, high 72',
    checklist: [
      'Tent stakes',
      'Sleeping bag',
      'Headlamp',
      'Bug spray',
      'Water jug',
      'Camp stove fuel',
      'Warm layers',
      'Phone battery pack'
    ],
    memory: 'I already added your regular campsite essentials.'
  },
  {
    label: 'Going to Disneyland',
    category: 'theme_park',
    keywords: ['disney', 'disneyland', 'theme park', 'magic kingdom', 'rides'],
    prompt: "I'm going to Disneyland.",
    weatherLabel: 'Mock defaults: low 59, high 80',
    checklist: [
      'Park tickets',
      'Light hoodie for the cool morning',
      'Portable charger',
      'Reservation screenshot',
      'Refillable water bottle',
      'Sunscreen',
      'Comfortable shoes',
      'Sunglasses or hat',
      'Cooling towel',
      'Kids snacks',
      'Poncho for water rides',
      'Medication and bandaids'
    ],
    memory: 'I already added your regular Disneyland essentials.'
  },
  {
    label: 'DMV appointment',
    category: 'event',
    keywords: ['dmv', 'license renewal', 'driver license', 'vehicle registration'],
    prompt: "I'm heading to the DMV.",
    weatherLabel: 'Mock defaults: low 58, high 79',
    checklist: [
      'Appointment confirmation',
      'Current license or ID',
      'Proof of address',
      'Insurance card',
      'Registration paperwork',
      'Payment method',
      'Pen and small folder',
      'Phone charger'
    ],
    memory: 'I already added your DMV appointment essentials.'
  },
  {
    label: 'Taking the bus',
    category: 'commute',
    keywords: ['bus', 'commute', 'transit', 'train', 'subway'],
    prompt: "I'm taking the bus to work.",
    weatherLabel: 'Mock defaults: low 58, high 79',
    checklist: [
      'Transit pass',
      'Phone charger',
      'Water bottle',
      'Umbrella',
      'Headphones',
      'Medication',
      'Work badge',
      'Backup cash'
    ],
    memory: 'I already added your regular commute essentials.'
  },
  {
    label: 'Beach day',
    category: 'beach',
    keywords: ['beach', 'ocean', 'shore'],
    prompt: "I'm heading out for a beach day.",
    weatherLabel: 'Mock defaults: low 67, high 84',
    checklist: [
      'Towels',
      'Sunscreen',
      'Swimsuit',
      'Flip-flops',
      'Water bottle',
      'Snacks',
      'Beach umbrella',
      'Dry clothes'
    ],
    memory: 'I already added your usual beach-day staples.'
  },
  {
    label: 'Flying for work',
    category: 'travel',
    keywords: ['flight', 'flying', 'airport', 'work trip', 'business trip'],
    prompt: "I'm flying out for a work trip.",
    weatherLabel: 'Mock defaults: low 55, high 76',
    checklist: [
      'ID and boarding pass',
      'Laptop charger',
      'Headphones',
      'Presentation notes',
      'Toiletry kit',
      'Business outfit',
      'Portable battery',
      'Expense card'
    ],
    memory: 'I already added your standard work-trip essentials.'
  },
  {
    label: 'Soccer tournament',
    category: 'event',
    keywords: ['soccer', 'tournament', 'soccer match', 'soccer game'],
    prompt: "I'm heading to a soccer tournament.",
    weatherLabel: 'Mock defaults: low 60, high 81',
    checklist: [
      'Cleats',
      'Shin guards',
      'Team jersey',
      'Water jug',
      'Electrolytes',
      'Recovery snack',
      'Sunscreen',
      'Folding chair'
    ],
    memory: 'I already added your tournament-day gear.'
  }
];

export const defaultChecklistScenario =
  checklistScenarios.find((scenario) => scenario.label === 'Going to Disneyland') ||
  checklistScenarios[0];