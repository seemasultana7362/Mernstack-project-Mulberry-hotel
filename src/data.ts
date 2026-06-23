/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Room, Restaurant, Activity, WellnessTreatment, StaycationPackage, Review, FAQ } from "./types";

export const RESORT_NAME = "Mulberry Shades Bengaluru Nandi Hills";
export const RESORT_TRIBUTE = "A Tribute Portfolio Resort";

export const ROOMS_DATA: Room[] = [
  {
    id: "traditional-twin",
    name: "Traditional Twin Room",
    tagline: "Sophisticated Comfort Surrounded by Hillside Fog",
    size: "42 sq.m",
    capacity: "2 Adults, 2 Children",
    bed: "2 Twin Beds",
    view: "Manicured Courtyard View",
    price: 14500,
    description: "Elegant dual-bed sanctuary reflecting local artisan wood craftsmanship and bespoke glass enclosures.",
    longDescription: "Bask in the quiet sanctuary of our Traditional Twin room. Blending earth-toned textiles, custom copper lighting rigs, and state-of-the-art bedding. This space includes marble rain-showers, separate dressing tables, and view-ports peering into our tranquil central courtyards.",
    image: "https://pix8.agoda.net/hotelImages/38984216/-1/93f9c346ac74743f10beac86aef9f999.jpg?va=1&ce=0&s=1024x",
    images: [
      "https://pix8.agoda.net/hotelImages/38984216/-1/93f9c346ac74743f10beac86aef9f999.jpg?va=1&ce=0&s=1024x",
      "https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/879234598.jpg?k=b46d1955f2d2548350556a5f95c576ed13281ea5f29b2d4c510fb33f01e95a3a&o=&s=1024x",
      "https://pix8.agoda.net/hotelImages/38506250/0/d0cfcb77e26fff23d13c75e33afa2b72.jpeg?va=1&ce=3&s=1024x"
    ],
    amenities: ["Complimentary Wi-Fi", "Bespoke Aromatherapy Kit", "Marshall Bluetooth Speaker", "Premium Rain Shower", "Marriott Bonvoy Rest Collection"]
  },
  {
    id: "traditional-queen",
    name: "Traditional Queen Room",
    tagline: "Harmonious Hillside Serenity for Couples",
    size: "45 sq.m",
    capacity: "2 Adults, 1 Child",
    bed: "1 Queen Bed",
    view: "Mist-covered Forest Valley",
    price: 16200,
    description: "An elegant setting with organic textures, an expansive sofa corner, and a private floor-to-ceiling veranda.",
    longDescription: "Impeccably tailored with custom furniture and rich sand-hued fabrics, the Traditional Queen offers an intimate, highly romantic refuge. Wake up to panoramic viewports of misty tree-tops, enjoy cold-brew coffee from your room's espresso bar, or soak inside our freestanding luxury tubs.",
    image: "https://pix8.agoda.net/hotelImages/38984216/-1/633abf18dfdc08420a219e5c8f6f4455.jpg?va=1&ce=0&s=1024x",
    images: [
      "https://pix8.agoda.net/hotelImages/38984216/-1/633abf18dfdc08420a219e5c8f6f4455.jpg?va=1&ce=0&s=1024x",
      "https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/879234598.jpg?k=b46d1955f2d2548350556a5f95c576ed13281ea5f29b2d4c510fb33f01e95a3a&o=&s=1024x"
    ],
    amenities: ["Earthy Balcony Lounge", "Espresso Brewing Suite", "High-Thread Linen", "Satin Slippers & Robes", "4K OLED Smart Cast Panel"]
  },
  {
    id: "heritage-twin",
    name: "Heritage Twin Room",
    tagline: "Local Vernacular Architecture Meets Contemporary Luxury",
    size: "48 sq.m",
    capacity: "2 Adults, 2 Children",
    bed: "2 Twin Beds",
    view: "Historical Nandi Foothills Landscape",
    price: 18000,
    description: "Features high vaulted timber ceilings, hand-picked decorative rugs, and handcrafted stone tiles.",
    longDescription: "The Heritage Twin bridges Karnataka's historical grandeur with uncompromising modern style. From decorative terracotta elements to a majestic veranda, guests are treated to early morning bird-calls, mountain horizons, and ambient natural light flowing through tinted glass screens.",
    image: "https://pix8.agoda.net/hotelImages/38506250/1016718936/bf37369503dfb8471ea1b3e0315920cd.jpeg?va=1&ce=0&s=1024x",
    images: [
      "https://pix8.agoda.net/hotelImages/38506250/1016718936/bf37369503dfb8471ea1b3e0315920cd.jpeg?va=1&ce=0&s=1024x",
      "https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/879234598.jpg?k=b46d1955f2d2548350556a5f95c576ed13281ea5f29b2d4c510fb33f01e95a3a&o=&s=1024x"
    ],
    amenities: ["Terracotta Balcony Deck", "Teakwood writing desk", "Locally-sources organic tea cellars", "Double Granite Vanities", "Dyson Supersonic Dryer"]
  },
  {
    id: "heritage-queen",
    name: "Heritage Queen Room",
    tagline: "Epic Hillside Views & Absolute Exclusivity",
    size: "52 sq.m",
    capacity: "2 Adults, 1 Child",
    bed: "1 Queen Bed",
    view: "Unobstructed Nandi Hill Peak View",
    price: 21000,
    description: "An editorial-worthy master suite with open-concept bathing, volcanic stone accent walls, and custom daybeds.",
    longDescription: "As the afternoon sun dips below the Nandi ridge, watch the landscape morph into gold from your expansive outdoor daybed. The Heritage Queen exhibits architectural honesty, combining premium stone blocks, warm walnut timbers, and high-fashion minimal copper finishes.",
    image: "https://pix8.agoda.net/hotelImages/38984216/-1/2f24ff1d8282853b0d537e6e9da15635.jpg?va=1&ce=0&s=1024x",
    images: [
      "https://pix8.agoda.net/hotelImages/38984216/-1/2f24ff1d8282853b0d537e6e9da15635.jpg?va=1&ce=0&s=1024x",
      "https://pix8.agoda.net/hotelImages/38506250/1016718936/bf37369503dfb8471ea1b3e0315920cd.jpeg?va=1&ce=0&s=1024x"
    ],
    amenities: ["Bespoke Sun-beds", "Sunken Volcanic Tub", "Wine Cellar Drawer", "Pillow Menu service", "Personalized Concierge Tablet"]
  },
  {
    id: "bungalow-balcony",
    name: "Bungalow with Balcony Suite",
    tagline: "The Pinnacle of Mulberry Shades Slow Living",
    size: "95 sq.m",
    capacity: "4 Adults or 2 Adults, 2 Children",
    bed: "1 King & 1 Queen Bed",
    view: "360-degree Mist & Sunset Horizon",
    price: 36000,
    description: "A private residential enclave featuring private gardens, elevated living halls, and curated art pieces.",
    longDescription: "Our signature residence. Accessible through a custom stone-paved forest trail, the Bungalow provides unparalleled luxury, high security, and complete spatial sovereignty. Includes private chef-curated dining in your formal lounge, dual wrap-around balconies, and hand-tufted silk tapestries.",
    image: "https://pix8.agoda.net/hotelImages/38984216/-1/c1a0f02d8e24a92c90785467bf7dd8a0.jpg?va=1&ce=0&s=1024x",
    images: [
      "https://pix8.agoda.net/hotelImages/38984216/-1/c1a0f02d8e24a92c90785467bf7dd8a0.jpg?va=1&ce=0&s=1024x",
      "https://pix8.agoda.net/hotelImages/38984216/639858314/ef4bc07f2b5c3a364acca2d751b49d53.jpg?va=1&ce=3&s=1024x",
      "https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/879234598.jpg?k=b46d1955f2d2548350556a5f95c576ed13281ea5f29b2d4c510fb33f01e95a3a&o=&s=1024x"
    ],
    amenities: ["Private Forest Trail Entrance", "24/7 Dedicated Butler Service", "Wrap-around Sun Deck", "Private Bar & Sommelier Rack", "In-Suite Organic Spa Station"]
  }
];

export const RESTAURANTS_DATA: Restaurant[] = [
  {
    id: "terra",
    name: "Terra",
    tagline: "Earth's Narrative on a Plate",
    cuisine: "Farm-to-Table Organic & Artisanal Indian Fusion",
    hours: "06:30 AM - 11:00 PM",
    ambience: "Open-Air Garden Canopy, Warm Copper Embers",
    description: "The crown jewel restaurant. Terra features organic ingredients sourced directly from local volcanic-ash farms around the foothills, cooked under wood fired ranges with ancient grains.",
    signatureDish: "Oak-fired Nandi Mushroom Risotto with Truffle Reduction",
    image: "https://pix8.agoda.net/hotelImages/38984216/0/071687acd673d6f6403e699bcac5f2d3.jpg?va=1&ce=2&s=1024x"
  },
  {
    id: "asri",
    name: "Asri",
    tagline: "An Oasis of Refreshing Simplicity",
    cuisine: "Gourmet Wood-fire Charcoal Grills & Native Cocktails",
    hours: "11:00 AM - 11:30 PM",
    ambience: "Poolside Sundeck & Lush Green Periscapes",
    description: "Sit beside the glittering infinity pool as the aroma of slow-charred local spices rises. Asri celebrates slow sunset drinking with botanical mixes, single malts, and charred forest flatbreads.",
    signatureDish: "Clay-baked Smoked Paneer with Nandi Wild Herb Honey Glaze",
    image: "https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/470722596.jpg?k=7fc141dc80bdbeabd7f36b93d131b8173bead919e0d2e5bb807fddc16c01614a&o=&s=1024x"
  },
  {
    id: "kokoon",
    name: "Kokoon",
    tagline: "A Sanctum of Botanical Conversation",
    cuisine: "Artisanal Coffee Drafts & Slow Yeast Patisserie",
    hours: "08:00 AM - 10:00 PM",
    ambience: "Architectural Vaulted Library & Glass Terrarium Roof",
    description: "Nestled in a glass pavilion, Kokoon offers quiet workspaces, hand-picked books on naturalism, dynamic coffee pour-overs sourced from the adjacent Chikmagalur estates, and freshly rolled leaf pastries.",
    signatureDish: "Mulberry Infused Pistachio Mille-Feuille",
    image: "https://pix8.agoda.net/hotelImages/38506250/0/7e46288a45210cda5852978e91b82622.jpeg?va=1&ce=3&s=1024x"
  }
];

export const WELLNESS_DATA: WellnessTreatment[] = [
  {
    id: "deep-forest-massage",
    name: "Deep Forest Signature Massage",
    duration: "90 mins",
    price: 6800,
    category: "massage",
    description: "A restorative deep tissue system utilizing warm oil infused with wild eucalyptus and sandalwood bark designed for intense kinetic release.",
    benefits: "Eases muscular tension, speeds lactic acid drainage, grounds nervous system."
  },
  {
    id: "volcanic-stones-massage",
    name: "Nandi Hot Volcanic Stone Ritual",
    duration: "105 mins",
    price: 8500,
    category: "ritual",
    description: "Thermal therapy using volcanic basalt stones collected directly from Nandi Hills, positioned over spinal meridian circuits with cold-pressed rosehip seed oil.",
    benefits: "Recharges biological batteries, reduces spiritual fatigue, opens blood vessels."
  },
  {
    id: "scrub-rejuvenation",
    name: "Wild Mulberry & Sea Salt Polishing",
    duration: "75 mins",
    price: 5400,
    category: "facial",
    description: "Active physical exfoliation utilizing fresh crushed mulberry pulp, fine-grain dead sea minerals, and absolute jasmine paste.",
    benefits: "Restores dermatological glow, sloughs environmental filters, provides antioxidant layer."
  },
  {
    id: "himalayan-sound",
    name: "Himalayan Metal Bowls Resonance",
    duration: "60 mins",
    price: 4500,
    category: "yoga",
    description: "Vibrational auditory sound-bathing guided by high-meridian metal bowls, coupled with sensory breathwork instruction.",
    benefits: "Resets delta-waves in brain, promotes deep restorative sleep state, aligns attention peaks."
  },
  {
    id: "misty-hatha-yoga",
    name: "Misty Sunrise Hatha Yoga",
    duration: "75 mins",
    price: 3200,
    category: "yoga",
    description: "Early morning classical Hatha flow executed on the panoramic wooden sunrise yoga pavilion.",
    benefits: "Boosts lymphatic action, introduces clean oxygen rich mountain air, aligns posture balance."
  }
];

export const ACTIVITIES_DATA: Activity[] = [
  {
    id: "mountain-cycling",
    name: "Nandi Peak Forest Cycling",
    category: "active",
    description: "Guided technical cycling excursion along the sweeping forest turns of Nandi, utilizing premium trekking bikes.",
    duration: "3 Hours",
    timing: "Daily, 06:00 AM",
    image: "https://pix8.agoda.net/geo/poi/1788120/497d411c4cc3e51c053b4613144cbafe.jpg?va=1&ce=0&s=1024x",
    icon: "Bike"
  },
  {
    id: "nature-trail",
    name: "Sandalwood Botanical Walk",
    category: "outdoor",
    description: "Journey with our resident naturalist to discover native butterflies, ancient banyans, and fragrant sandalwood farms.",
    duration: "1.5 Hours",
    timing: "Tue, Thu, Sat, 08:30 AM",
    image: "https://pix8.agoda.net/hotelImages/38984216/-1/3d2c2efcfc0bdd26dc493cf449ee11be.jpg?va=1&ce=0&s=1024x",
    icon: "Compass"
  },
  {
    id: "poolside-relaxation",
    name: "Infinity Pool Slow Swim",
    category: "calm",
    description: "Relax in our therapeutic heated ozone-treated infinity pool, framed by minimalist sunbeams and soft nature logs.",
    duration: "Flexible",
    timing: "Mon - Sun, 07:00 AM - 08:00 PM",
    image: "https://pix8.agoda.net/hotelImages/38506250/0/4ab92f32d40bb2304674217a78359496.jpeg?va=1&ce=3&s=1024x",
    icon: "Waves"
  },
  {
    id: "happy-hours",
    name: "Botanical Sundown Mixology",
    category: "calm",
    description: "Engage in an exclusive masterclass with our head sommelier to craft infusions with fresh mulberries and basil.",
    duration: "1 Hour",
    timing: "Daily, 05:30 PM",
    image: "https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/867743649.jpg?k=4914cfefa707bf251d40f7c992c3561b765c7a3108e5e40d198c96a3eaabcee8&o=&s=1024x",
    icon: "GlassWater"
  },
  {
    id: "family-picnics",
    name: "Curated Estate Lawn Picnics",
    category: "family",
    description: "Bespoke linen mats, organic wicker baskets packed with fresh cheeses, berries, and fine estate refreshments on our hills-view lawn.",
    duration: "2 Hours",
    timing: "Daily, 03:00 PM - 05:00 PM",
    image: "https://pix8.agoda.net/hotelImages/38984216/0/0d4daf16bbc14618ceb0532dc1c82496.jpg?va=1&ce=2&s=1024x",
    icon: "Smile"
  }
];

export const STAYCATIONS_DATA: StaycationPackage[] = [
  {
    id: "romantic-escape",
    title: "The Romantic Hillside Sanctuary",
    subtitle: "A Slow-Living Haven for Dual Hearts",
    targetAudience: "Couples looking to pause and reconnect",
    description: "Curated exclusively for couples. This package bundles early check-ins, a bottle of select harvest berry sparkling wine, custom rose petal room treatments, a private sunset balcony grill at Asri, and couples' aromatherapy sound baths.",
    includes: [
      "Traditional Queen or Heritage Queen suite upgrade (based on availability)",
      "Daily gourmet farm breakfast at Terra",
      "One candlelit organic dinner with wine pairings on our Sunset Hilltop",
      "90-minute Couples Himalayan Sound bath & Aromatherapy session",
      "Private checkout extension until 3:00 PM"
    ],
    priceRange: "INR 24,000 - 32,000 / Night",
    image: "https://pix8.agoda.net/hotelImages/38984216/639858314/ef4bc07f2b5c3a364acca2d751b49d53.jpg?va=1&ce=3&s=1024x"
  },
  {
    id: "wellness-weekend",
    title: "The Ultimate Forest Zen Retreat",
    subtitle: "A Complete Sensory Grounding Pilgrimage",
    targetAudience: "City dwellers seeking physical and cognitive restoration",
    description: "Detox from high-bandwidth technology. Enter an offline state centered soundly around ancient Hatha movements, deep somatic forest massages, therapeutic herbal broths, and guided sunrise meditations overlooking Nandi hills.",
    includes: [
      "Accommodations in our secluded Forest Villa with a private meditation deck",
      "Direct consultation with our wellness practitioner",
      "Two premium 105-minute volcanic hot stone massages",
      "Complimentary access to the sunrise and sunset yoga assemblies",
      "Custom culinary nutrition meal designs from Chef de Cuisine at Terra"
    ],
    priceRange: "INR 28,000 - 35,000 / Night",
    image: "https://pix8.agoda.net/hotelImages/38506250/0/e76aad0bc80f34b816b7c93e103e7543.jpeg?va=1&ce=3&s=1024x"
  },
  {
    id: "pet-friendly-escape",
    title: "Gourmet Pet-Friendly Slowcation",
    subtitle: "Leave No Loved One Behind",
    targetAudience: "Luxury travelers with pampered canine of feline companions",
    description: "We are deeply proud to offer unmatched luxury experiences for your pets. Includes artisanal veterinary-approved gourmet food plates, access to the custom outdoor play agility range, sleeping mattresses, and specialty pet grooming.",
    includes: [
      "Room setup with plush orthopedic dog/cat beds",
      "Doggy gourmet room service menu (raw, high-meat dinners, local broths)",
      "Dedicated dog-walking assistance through forest botanical trails",
      "Complimentary doggy play biscuits and wellness kit upon greeting",
      "Special organic fur polishing at the Pet Spa"
    ],
    priceRange: "INR 18,000 - 25,000 / Night",
    image: "https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/867751240.jpg?k=daa80b1030adba9471db2e61b90e875c7594b8df539e9a59ceb0f5997c92b339&o=&s=1024x"
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: "rev-1",
    author: "Malini Sen",
    location: "Koramangala, Bengaluru",
    rating: 5,
    date: "June 2026",
    excerpt: "Absolute spatial excellence. To find this grade of silence just 18km from the international airport is incredible. The organic mushroom risotto at Terra is unforgettable, and the hot volcanic stones felt transformative.",
    category: "Staycation"
  },
  {
    id: "rev-2",
    author: "Richard & Sarah",
    location: "London, UK",
    rating: 5,
    date: "May 2026",
    excerpt: "Nandi Hills is classic, but Mulberry Shades is high-art. The architecture fits with the hills honestly. Grounded wood columns, raw copper lights, and a pool reflection that resembles a forest mirror. Exceptional Tribute standards.",
    category: "Couples Escapes"
  },
  {
    id: "rev-3",
    author: "Devendra Verma",
    location: "Indiranagar, Bengaluru",
    rating: 5,
    date: "April 2026",
    excerpt: "Brought our golden retriever for a weekend. The special raw organic dog broth, custom plush dog mattress, and wide lawns made him so happy. Extremely professional pet hospitality. Highly recommended stays.",
    category: "Pet Friendly"
  }
];

export const FAQS_DATA: FAQ[] = [
  {
    id: "faq-1",
    question: "What is check-in and check-out timing?",
    answer: "Regular check-in starts at 3:00 PM and check-out is set for 12:00 PM. Staycation package bookings or Marriott Bonvoy Elite tiers may expand checkout privileges up to 3:00 PM (subject to resort planning)."
  },
  {
    id: "faq-2",
    question: "Is the resort pet-friendly? Are there supplemental charges?",
    answer: "Yes, Mulberry Shades is intensely pet-welcoming. We accommodate cats and dogs of all patterns. A standard green deep-cleaning sanitation charge of INR 2,500 applies per stay."
  },
  {
    id: "faq-3",
    question: "What distance is the resort from Key Transit Nodes?",
    answer: "We are nested approximately 35 minutes (22 km) from the Kempegowda International Airport (BLR) and roughly 1.5 hours from central Bangalore, making it the supreme weekend retreat."
  },
  {
    id: "faq-4",
    question: "Do you recommend booking wellness & spa treatments in advance?",
    answer: "Absolutely. Due to high physical therapists demands, we suggest curating therapy calendars at least 72 hours prior to arrival via our digital wellness concierge line."
  },
  {
    id: "faq-5",
    question: "Are private hillside celebrations and forest proposals possible?",
    answer: "Yes! Our specialized Experiences Team operates with high precision. We craft floral canopy structures, sunset setups, and private chef organic dinners on our secret cliff-view platforms."
  }
];

export const GALLERY_IMAGES = [
  { url: "https://pix8.agoda.net/hotelImages/38506250/0/5af3a5cd2d9681b058dffe823e977d02.jpeg?va=1&ce=3&s=1024x", title: "Aerial View and Hills Peak", category: "resort" },
  { url: "https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/470729285.jpg?k=43649c77bce5e1ca65379d73d761048d8558dbaf635dfd4cb437572f36bf6761&o=&s=1024x", title: "Bespoke Resort Driveway Lobby", category: "resort" },
  { url: "https://pix8.agoda.net/hotelImages/38984216/-1/3d2c2efcfc0bdd26dc493cf449ee11be.jpg?va=1&ce=0&s=1024x", title: "Terracotta Country Cottages", category: "resort" },
  { url: "https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/470727481.jpg?k=5e11685c103ca29b882b886637c91f50c7df22f9a62bee8a6692fc5b150f45eb&o=&s=1024x", title: "The Recreation Game Lounge", category: "rooms" },
  { url: "https://pix8.agoda.net/hotelImages/38984216/0/3d4ccea817dc8acff915fa09ba7b0b80.jpg?va=1&ce=2&s=1024x", title: "The Recreation Pool Table Lounge", category: "rooms" },
  { url: "https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/632695297.jpg?k=df8525ee293172b340f4cb08fcdb34f2e21e687da4b5e06634d61d54d5263a14&o=&s=1024x", title: "Gourmet Asian Dinings", category: "dining" },
  { url: "https://pix8.agoda.net/hotelImages/38506250/0/4ab92f32d40bb2304674217a78359496.jpeg?va=1&ce=3&s=1024x", title: "The Heated Mirror Infinity Pool", category: "pool" },
  { url: "https://pix8.agoda.net/hotelImages/38506250/0/5827e4948b7c4ed5a361ab756ac9401e.jpeg?va=1&ce=3&s=1024x", title: "Outdoor Hot Tub Jacuzzi", category: "spa" },
  { url: "https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/879234618.jpg?k=bff019994e4d4f9b8e2db10011127f6c5609382069a23ac6933b174872f2470f&o=&s=1024x", title: "Traditional Turkish Hammam Bath", category: "spa" }
];
