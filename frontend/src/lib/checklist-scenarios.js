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
  },
  {
    label: 'Road trip',
    category: 'travel',
    keywords: ['road trip', 'drive', 'long drive', 'car trip'],
    prompt: "I'm heading out on a road trip.",
    weatherLabel: 'Mock defaults: low 52, high 83',
    checklist: [
      'Driver license',
      'Phone charger',
      'Navigation ready offline',
      'Water bottle',
      'Snacks',
      'Sunglasses',
      'Emergency kit',
      'Playlist or podcast queue'
    ],
    memory: 'I already added your road-trip essentials.'
  },
  {
    label: 'Hiking day trip',
    category: 'outdoors',
    keywords: ['hike', 'hiking', 'trail', 'day hike'],
    prompt: "I'm heading out for a hiking day trip.",
    weatherLabel: 'Mock defaults: low 49, high 74',
    checklist: [
      'Trail shoes',
      'Water bottle',
      'Electrolytes',
      'Sun hat',
      'Sunscreen',
      'Trail snacks',
      'Light layer',
      'Downloaded trail map'
    ],
    memory: 'I already added your day-hike basics.'
  },
  {
    label: 'School field trip',
    category: 'school',
    keywords: ['field trip', 'school trip', 'school outing', 'class trip'],
    prompt: "I'm getting ready for a school field trip.",
    weatherLabel: 'Mock defaults: low 57, high 78',
    checklist: [
      'Permission slip',
      'Lunch or snack',
      'Water bottle',
      'Comfortable shoes',
      'Jacket or hoodie',
      'Teacher contact info',
      'Any medication',
      'Backpack'
    ],
    memory: 'I already added your field-trip essentials.'
  },
  {
    label: 'Doctor appointment',
    category: 'health',
    keywords: ['doctor', 'clinic', 'medical appointment', 'checkup'],
    prompt: "I'm heading to a doctor appointment.",
    weatherLabel: 'Mock defaults: low 61, high 77',
    checklist: [
      'Insurance card',
      'Photo ID',
      'Appointment details',
      'Medication list',
      'Questions for the doctor',
      'Water bottle',
      'Phone charger',
      'Payment card'
    ],
    memory: 'I already added your appointment essentials.'
  },
  {
    label: 'Grocery run',
    category: 'custom',
    keywords: ['groceries', 'grocery', 'supermarket', 'costco'],
    prompt: "I'm heading out for a grocery run.",
    weatherLabel: 'Mock defaults: low 63, high 82',
    checklist: [
      'Shopping list',
      'Reusable bags',
      'Wallet or payment card',
      'Store membership card',
      'Cooler bag for cold items',
      'Water bottle',
      'Coupons or app login',
      'Meal plan notes'
    ],
    memory: 'I already added your grocery-run basics.'
  },
  {
    label: 'Music festival',
    category: 'event',
    keywords: ['festival', 'concert', 'music festival', 'live show'],
    prompt: "I'm heading to a music festival.",
    weatherLabel: 'Mock defaults: low 66, high 88',
    checklist: [
      'Festival ticket',
      'Portable charger',
      'Refillable water bottle',
      'Sunscreen',
      'Hat or bandana',
      'Comfortable shoes',
      'Light layer for evening',
      'Clear bag if required'
    ],
    memory: 'I already added your festival-day essentials.'
  },
  {
    label: 'Picnic in the park',
    category: 'outdoors',
    keywords: ['picnic', 'park', 'outdoor lunch', 'blanket'],
    prompt: "I'm planning a picnic in the park.",
    weatherLabel: 'Mock defaults: low 64, high 81',
    checklist: [
      'Picnic blanket',
      'Packed food',
      'Drinks',
      'Napkins',
      'Trash bag',
      'Sunscreen',
      'Bug spray',
      'Portable speaker or games'
    ],
    memory: 'I already added your picnic essentials.'
  }
];

export const defaultChecklistScenario =
  checklistScenarios.find((scenario) => scenario.label === 'Going to Disneyland') ||
  checklistScenarios[0];