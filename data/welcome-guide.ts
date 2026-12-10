export type GuideBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'steps'; items: string[] }
  | { type: 'callout'; title: string; text: string }
  | { type: 'keyvalue'; items: { label: string; value: string; href?: string }[] }
  | { type: 'places'; items: { name: string; detail: string; note?: string }[] }

export interface GuideSection {
  id: string
  navLabel: string
  title: string
  image?: { src: string; alt: string }
  blocks: GuideBlock[]
}

export const welcomeGuideMeta = {
  title: 'Welcome Book',
  subtitle: 'Your guide to Spellbound Haven',
  pdfUrl: '/welcome-book.pdf',
  pdfLabel: 'Download PDF',
}

export const welcomeGuideSections: GuideSection[] = [
  {
    id: 'welcome',
    navLabel: 'Welcome',
    title: 'Welcome to Spellbound Haven',
    image: {
      src: '/images/hero/hero.jpg',
      alt: 'Spellbound Haven villa',
    },
    blocks: [
      {
        type: 'paragraph',
        text: 'We’re thrilled to welcome you as our guest. Our goal is to make you feel right at home, even when you’re away.',
      },
      {
        type: 'paragraph',
        text: 'At Spellbound Haven, we’re here to make your stay as magical, comfortable, and memorable as possible. We look forward to welcoming you and are always happy to answer any questions you may have.',
      },
      {
        type: 'keyvalue',
        items: [
          { label: 'Check-in', value: '4:00 PM' },
          { label: 'Check-out', value: '10:00 AM' },
        ],
      },
      {
        type: 'callout',
        title: 'Enjoy your stay',
        text: '— Chubing, your host',
      },
    ],
  },
  {
    id: 'contact',
    navLabel: 'Contact',
    title: 'Your Host',
    blocks: [
      {
        type: 'paragraph',
        text: 'Hello — I’m Chubing, your host. I’m happy to help with any questions or concerns during your stay.',
      },
      {
        type: 'keyvalue',
        items: [
          { label: 'Phone', value: '315-413-9660', href: 'tel:+13154139660' },
          {
            label: 'Email',
            value: 'spellboundhaven.disney@gmail.com',
            href: 'mailto:spellboundhaven.disney@gmail.com',
          },
          {
            label: 'Facebook',
            value: 'Connect with us on Facebook',
            href: 'https://www.facebook.com/spellboundhaven.disney',
          },
        ],
      },
    ],
  },
  {
    id: 'check-in',
    navLabel: 'Check-in',
    title: 'Check-in & Check-out',
    blocks: [
      {
        type: 'keyvalue',
        items: [
          { label: 'Check-in', value: '4:00 PM' },
          { label: 'Check-out', value: '10:00 AM' },
        ],
      },
      {
        type: 'callout',
        title: 'Door PIN',
        text: 'You will receive a personalized PIN 72 hours prior to your check-in time.',
      },
      {
        type: 'steps',
        items: [
          'Enter your PIN',
          'Press ✓ or ✱',
          'The door will unlock automatically',
        ],
      },
      {
        type: 'paragraph',
        text: 'To lock when leaving, simply press any button on the keypad.',
      },
      {
        type: 'paragraph',
        text: 'Check-out is 10:00 AM. We do our best to accommodate late check-outs — please get in touch if you’d like to request one.',
      },
    ],
  },
  {
    id: 'arrival',
    navLabel: 'Arrival',
    title: 'Arrival Info',
    blocks: [
      {
        type: 'callout',
        title: 'Resort check-in first',
        text: 'All new guests must check in at the Sand Mine Road gate. Using the villa address before check-in will route you to the Route 27 gate, which can only be used after you’ve checked in and received your resort pass.',
      },
      {
        type: 'keyvalue',
        items: [
          {
            label: 'First stop (Clubhouse)',
            value: '1115 Aloha Blvd, Davenport, FL 33897',
            href: 'https://maps.google.com/?q=1115+Aloha+Blvd,+Davenport,+FL+33897',
          },
          {
            label: 'Villa',
            value: '4449 Kaipo Rd, Davenport, FL 33897',
            href: 'https://maps.google.com/?q=4449+Kaipo+Rd,+Davenport,+FL+33897',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'When you first arrive, search “Windsor Island Clubhouse” in Google Maps.',
      },
      {
        type: 'list',
        items: [
          'Free parking for up to 3 vehicles in the driveway',
          'Additional parking may be available on the street — follow posted signs',
        ],
      },
    ],
  },
  {
    id: 'wifi',
    navLabel: 'Wi‑Fi',
    title: 'Free Wi‑Fi',
    blocks: [
      {
        type: 'keyvalue',
        items: [
          { label: 'Network', value: 'Spellbound-Haven' },
          { label: 'Password', value: 'StayMagical23' },
        ],
      },
      {
        type: 'paragraph',
        text: 'High-speed Wi‑Fi is included for your stay. Please do not change network settings or tamper with smart home devices.',
      },
    ],
  },
  {
    id: 'know',
    navLabel: 'Tips',
    title: 'Things to Know',
    blocks: [
      {
        type: 'callout',
        title: 'Trash',
        text: 'All trash must be bagged in 13-gallon trash bags. The community will not pick up loose trash and may charge a fee if loose trash is found in the bin.',
      },
      {
        type: 'callout',
        title: 'Heating & cooling',
        text: 'Adjust the thermostat on the wall to your preferred temperature. Keep windows and doors shut to maintain temperature and humidity.',
      },
      {
        type: 'callout',
        title: 'Water & plumbing',
        text: 'Water from the fridge is filtered and drinkable. This is a large villa, so it can take a moment for hot water to reach the faucet.',
      },
      {
        type: 'callout',
        title: 'Cleaning & supplies',
        text: 'Brooms, mops, vacuum, and baby supplies are in the supply closet next to the two doubles room. There is no daily housekeeping; mid-stay cleans can be booked on request.',
      },
      {
        type: 'callout',
        title: 'Grill rental',
        text: 'We partner with trusted third-party companies for BBQ grills. Arrange directly with Otter Equipment Rentals, Reunion Home Services, or Vacation Home Essentials.',
      },
      {
        type: 'callout',
        title: 'Golf cart rental',
        text: 'Golf carts need resort approval — reach out to your host ASAP if interested. Coastal Golf Carts (Scott Eckhart, 407-693-6342) or K&M American Dream Rentals (Katherine, 786-678-8522).',
      },
      {
        type: 'callout',
        title: 'Breaker box',
        text: 'If a circuit breaker trips, the box is on the right side of the house next to the AC condensers (painted to match the exterior). Flip the breaker fully OFF, then back ON. If it trips again, contact your host — do not reset repeatedly.',
      },
    ],
  },
  {
    id: 'amenities',
    navLabel: 'Amenities',
    title: 'House Amenities',
    image: {
      src: '/images/rooms/kitchen/13.jpg',
      alt: 'Kitchen at Spellbound Haven',
    },
    blocks: [
      {
        type: 'paragraph',
        text: 'Spellbound Haven has a fully stocked kitchen, cozy living spaces with high-speed internet and Spectrum TV, plus a private outdoor patio with pool and spa.',
      },
      {
        type: 'list',
        items: [
          'Driveway parking for 3 cars',
          'Bath towels and pool towels',
          'Coffee maker and Keurig',
          'Baby-related items and cleaning supplies',
          'Double washer & dryers',
          'Full kitchen (Publix is across Rt 27)',
        ],
      },
      {
        type: 'callout',
        title: 'Bedrooms',
        text: '5 king beds, 2 double/queen beds, and 8 twin beds. Rooms include ceiling fans, flat-screen smart TVs, and luxury linens.',
      },
      {
        type: 'callout',
        title: 'Bathrooms',
        text: 'Two rolls of toilet paper per bathroom, two garbage bags per bin, one hair dryer per bathroom, plus shampoo, conditioner, body wash, plunger, and brush.',
      },
      {
        type: 'callout',
        title: 'Kitchen',
        text: '12-seat dining table & 4 breakfast bar stools; electric stovetop, oven, fridge, microwave, dishwasher, coffee machine & kettle; coffee & teas; glassware, crockery & cutlery; cooking utensils; sponge, dish soap, dishwasher pods, hand soap & paper towels.',
      },
    ],
  },
  {
    id: 'pool',
    navLabel: 'Pool',
    title: 'Pool & Spa',
    image: {
      src: '/images/rooms/outdoor/2.jpg',
      alt: 'Private pool and spa',
    },
    blocks: [
      {
        type: 'steps',
        items: [
          'We don’t have a separate hot tub heater path — to use the spa, pool heat must be on.',
          'To turn the spa on, press the switch under the orange buoy next to the lounge chairs.',
          'The spa has a delayed start. Press the switch ONCE. Each spa session is 30 minutes.',
          'We heat the pool to 88°F and spa to 104°F. Reach out if you’d like a different temperature.',
          'Pool and spa share the same heater/pump. When spa heat is on, the pool isn’t being heated and filtered. Use the spa for 2–3 hours, then switch back to pool heating for 2–3 hours.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Please follow all posted pool safety guidelines and supervise children at all times.',
      },
    ],
  },
  {
    id: 'groceries',
    navLabel: 'Groceries',
    title: 'Local Shopping',
    blocks: [
      {
        type: 'places',
        items: [
          { name: 'Publix', detail: '2424 Sand Mine Rd, Davenport, FL' },
          { name: 'Walmart Supercenter', detail: '550 US-27, Clermont, FL' },
          { name: 'H Mart Orlando', detail: '7501 W Colonial Dr, Orlando, FL' },
          { name: 'Dollar General', detail: '49571 US-27, Davenport, FL' },
        ],
      },
    ],
  },
  {
    id: 'restaurants',
    navLabel: 'Eat',
    title: 'Restaurants',
    blocks: [
      {
        type: 'places',
        items: [
          {
            name: 'Sarah’s Greek Cuisine',
            detail: '16640 Cagan Crossings Blvd #305, Clermont, FL 34714',
          },
          {
            name: 'Thailicious27',
            detail: '101 Ambersweet Wy, Davenport, FL',
            note: 'Authentic Thai food',
          },
          {
            name: 'Giovanni’s Pizzeria & Kitchen',
            detail: '49591 US-27 Suite 701, Davenport',
            note: 'Can get busy; good pizza',
          },
          {
            name: 'Mr. & Mrs. Crab Juicy Seafood & Bar',
            detail: '5771 W Irlo Bronson Memorial Hwy, Kissimmee, FL 34746',
          },
          {
            name: 'KPOT Korean BBQ & Hot Pot',
            detail: '3280 Margaritaville Blvd, Kissimmee, FL 34747',
          },
        ],
      },
    ],
  },
  {
    id: 'cafes',
    navLabel: 'Cafes',
    title: 'Coffee & Cafes',
    blocks: [
      {
        type: 'places',
        items: [
          { name: 'Dutch Bros Coffee', detail: '49782 US-27, Davenport, FL' },
          { name: 'Coffee for the Soul', detail: '2171 Celebration Blvd, Kissimmee, FL' },
          { name: 'Foxtail Coffee', detail: '45750 US-27, Davenport, FL' },
          {
            name: 'The Coffee Grove Corp',
            detail: '2131 Davenport Blvd, Davenport, FL',
            note: 'Closest to the villa, but no specialty coffee',
          },
          {
            name: 'Peach Valley Cafe',
            detail: '1683 Future Wy, Kissimmee, FL',
            note: 'Super cute, great latte',
          },
        ],
      },
    ],
  },
  {
    id: 'rules',
    navLabel: 'Rules',
    title: 'House Rules',
    blocks: [
      {
        type: 'list',
        items: [
          'No smoking or vaping inside — use designated outdoor areas and keep windows/doors closed',
          'Only registered adult guests; contact your host before inviting visitors',
          'Quiet hours start at 10:00 PM — keep noise levels respectful',
          'Parties and events are prohibited without written host permission',
          'Max occupancy 20 people',
          'No pets',
          'Up to 3 vehicles (additional may be approved on request)',
        ],
      },
      {
        type: 'paragraph',
        text: 'If you experience noise disturbances, contact resort security and your host.',
      },
    ],
  },
  {
    id: 'emergency',
    navLabel: 'Emergency',
    title: 'In Case of Emergency',
    blocks: [
      {
        type: 'callout',
        title: 'Call 911',
        text: 'For life-threatening emergencies, call 911 immediately.',
      },
      {
        type: 'keyvalue',
        items: [
          { label: 'Fire extinguisher', value: 'Closet next to the fridge' },
          { label: 'First aid kit', value: 'Top of the supply closet' },
          { label: 'Resort security', value: '863-333-6311', href: 'tel:+18633336311' },
          {
            label: 'Plumbing (Kevin S.)',
            value: '407-653-5684',
            href: 'tel:+14076535684',
          },
          { label: 'Sheriff’s Office', value: '863-298-6200', href: 'tel:+18632986200' },
          {
            label: 'Emergency Room',
            value: '16966 Cagan Ridge Blvd, Clermont, FL 34714 · 352-536-8821',
            href: 'tel:+13525368821',
          },
        ],
      },
    ],
  },
  {
    id: 'things-to-do',
    navLabel: 'Attractions',
    title: 'Things to Do',
    blocks: [
      {
        type: 'places',
        items: [
          { name: 'Port 27', detail: 'About 35 min drive' },
          { name: 'Discovery Cove', detail: 'About 30 min drive' },
          { name: 'Kelly Park – Rock Springs', detail: 'About 45 min drive' },
          { name: 'Harry P. Leu Gardens', detail: 'About 50 min drive' },
          { name: 'Bok Tower Gardens', detail: 'About 60 min drive' },
        ],
      },
      {
        type: 'paragraph',
        text: 'You’re also about 9 miles from Walt Disney World® — perfect for park days and resort downtime.',
      },
    ],
  },
  {
    id: 'checkout',
    navLabel: 'Checkout',
    title: 'Before You Go',
    blocks: [
      {
        type: 'keyvalue',
        items: [{ label: 'Check-out', value: '10:00 AM' }],
      },
      {
        type: 'paragraph',
        text: 'Our housekeeping team arrives shortly after checkout, so we appreciate your help vacating on time.',
      },
      {
        type: 'list',
        items: [
          'Load and start the dishwasher',
          'Turn off lights and ceiling fans',
          'Bag all trash in 13-gallon bags and take them out to the driveway bin',
          'Lock all windows and close blinds',
        ],
      },
    ],
  },
  {
    id: 'review',
    navLabel: 'Review',
    title: 'Thank You',
    blocks: [
      {
        type: 'paragraph',
        text: 'We strive to provide a 5-star experience. If there’s anything we could have done better, we’d love to hear your feedback.',
      },
      {
        type: 'paragraph',
        text: 'We’d be so grateful if you could leave a review. Your feedback helps future families feel confident choosing our home and really helps a small business like ours.',
      },
      {
        type: 'callout',
        title: 'Thank you for choosing Spellbound Haven',
        text: 'We hope you enjoyed your stay!',
      },
    ],
  },
]
