export const initialCasesData = [
  {
    id: "UM-2026-8941",
    name: "Aarav Sharma",
    category: "Children",
    age: 7,
    gender: "Male",
    missingSince: "2026-07-22",
    missingDays: 2,
    city: "New Delhi",
    location: "Connaught Place, New Delhi",
    coordinates: { lat: 28.6315, lng: 77.2167 },
    lastSeen: "Near Block B Metro Gate 3 wearing a blue graphic t-shirt and white sneakers.",
    clothes: "Navy blue t-shirt with superhero print, dark denim shorts, white Adidas sneakers.",
    height: "3'8\" (112 cm)",
    weight: "22 kg",
    marks: "Small birthmark near left collarbone, wears a thin silver wrist kada.",
    status: "Active",
    urgent: true,
    isChild: true,
    photo: "https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=600&q=80",
    guardian: {
      name: "Rajesh Sharma (Father)",
      maskedPhone: "+91 9871X XXXXX",
      phone: "+91 98712 34567",
      address: "Pocket C, Vasant Kunj, New Delhi"
    },
    reportedBy: "Family & Delhi Police Precinct #14",
    volunteersNotified: 1420,
    comments: [
      {
        id: "c-101",
        author: "Vikram R.",
        text: "Saw a small boy in a blue shirt with an adult near Palika Bazaar around 4:15 PM on Wednesday. Passed info to local beat constable.",
        locationName: "Palika Bazaar, CP",
        timestamp: "2026-07-22T16:30:00Z",
        photo: null,
        urgent: true,
        status: "Approved"
      },
      {
        id: "c-102",
        author: "Meenakshi S.",
        text: "Sharing flyer with metro auto union group in CP.",
        locationName: "Rajiv Chowk Metro",
        timestamp: "2026-07-23T09:15:00Z",
        photo: null,
        urgent: false,
        status: "Approved"
      }
    ]
  },
  {
    id: "UM-2026-7712",
    name: "Savitri Devi",
    category: "Elderly",
    age: 78,
    gender: "Female",
    missingSince: "2026-07-23",
    missingDays: 1,
    city: "Bengaluru",
    location: "Jayanagar 4th Block, Bengaluru",
    coordinates: { lat: 12.9250, lng: 77.5938 },
    lastSeen: "Walking near Rose Garden Park around 6:30 AM. Suffers from mild dementia.",
    clothes: "Green cotton saree with red border, golden reading glasses, black leather slippers.",
    height: "5'1\" (155 cm)",
    weight: "52 kg",
    marks: "Small mole on right cheek, gold bangles on both wrists.",
    status: "Active",
    urgent: false,
    isChild: false,
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    guardian: {
      name: "Suresh Kumar (Son)",
      maskedPhone: "+91 9448X XXXXX",
      phone: "+91 94481 98765",
      address: "4th Main Road, Jayanagar, Bengaluru"
    },
    reportedBy: "Family & Jayanagar Police Station",
    volunteersNotified: 890,
    comments: [
      {
        id: "c-201",
        author: "Ramesh Commuter",
        text: "Spotted an elderly lady matching this description sipping tea near South End Circle around 7:45 AM. Looked confused.",
        locationName: "South End Circle, Bengaluru",
        timestamp: "2026-07-23T08:00:00Z",
        photo: null,
        urgent: true,
        status: "Approved"
      }
    ]
  },
  {
    id: "UM-2026-6105",
    name: "Rohan & Priya Mehta",
    category: "Children",
    age: "5 & 9",
    gender: "Male & Female",
    missingSince: "2026-07-21",
    missingDays: 3,
    city: "Mumbai",
    location: "Bandra West, Mumbai",
    coordinates: { lat: 19.0596, lng: 72.8295 },
    lastSeen: "Spotted outside St. Andrew's Primary School after closing hours.",
    clothes: "Matching school uniforms (white shirts, navy blue striped trousers/skirt), red backpacks.",
    height: "3'5\" & 4'2\"",
    weight: "18 kg & 28 kg",
    marks: "Rohan has a small scar above left eyebrow. Priya wears pink hair clips.",
    status: "Active",
    urgent: true,
    isChild: true,
    photo: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=600&q=80",
    guardian: {
      name: "Kavita Mehta (Mother)",
      maskedPhone: "+91 9820X XXXXX",
      phone: "+91 98200 11223",
      address: "Hill Road, Bandra West, Mumbai"
    },
    reportedBy: "Mumbai Metropolitan Police",
    volunteersNotified: 3450,
    comments: [
      {
        id: "c-301",
        author: "Bandra Resident Welfare",
        text: "CCTV footage from Hill Road bakery under review by police team.",
        locationName: "Hill Road, Bandra",
        timestamp: "2026-07-22T11:00:00Z",
        photo: null,
        urgent: false,
        status: "Approved"
      }
    ]
  },
  {
    id: "UM-2026-9043",
    name: "Gurdev Singh",
    category: "Elderly",
    age: 82,
    gender: "Male",
    missingSince: "2026-07-24",
    missingDays: 0,
    city: "Chandigarh",
    location: "Sector 17, Chandigarh",
    coordinates: { lat: 30.7414, lng: 76.7794 },
    lastSeen: "Left home for morning gurdwara visit, carrying brown cane.",
    clothes: "White Kurta Pyjama, navy blue turban, brown leather cane.",
    height: "5'9\" (175 cm)",
    weight: "68 kg",
    marks: "White flowing beard, wears prescription spectacles.",
    status: "Active",
    urgent: false,
    isChild: false,
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    guardian: {
      name: "Harpreet Singh (Grandson)",
      maskedPhone: "+91 9814X XXXXX",
      phone: "+91 98141 55667",
      address: "House #142, Sector 18-A, Chandigarh"
    },
    reportedBy: "Chandigarh Beat Patrol",
    volunteersNotified: 620,
    comments: []
  },
  {
    id: "UM-2026-5590",
    name: "Ananya Roy",
    category: "Teen",
    age: 14,
    gender: "Female",
    missingSince: "2026-07-19",
    missingDays: 5,
    city: "Kolkata",
    location: "Park Street, Kolkata",
    coordinates: { lat: 22.5532, lng: 88.3524 },
    lastSeen: "Reunited safely at Howrah Station! Recognized by citizen alert system.",
    clothes: "Yellow Kurti, blue jeans.",
    height: "5'2\"",
    weight: "45 kg",
    marks: "Dimple on right cheek.",
    status: "Found",
    urgent: false,
    isChild: true,
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    guardian: {
      name: "Subhash Roy (Father)",
      maskedPhone: "+91 9830X XXXXX",
      phone: "+91 98300 44556",
      address: "Ballygunge, Kolkata"
    },
    reportedBy: "Kolkata Police Child Welfare",
    volunteersNotified: 5200,
    comments: [
      {
        id: "c-501",
        author: "RPF Howrah Station",
        text: "REUNITED! Child spotted safely near Railway Platform 4 and handed over to family.",
        locationName: "Howrah Railway Station",
        timestamp: "2026-07-19T20:00:00Z",
        photo: null,
        urgent: true,
        status: "Approved"
      }
    ]
  },
  {
    id: "UM-2026-4431",
    name: "Ramesh Chandra",
    category: "Adult",
    age: 41,
    gender: "Male",
    missingSince: "2026-07-20",
    missingDays: 4,
    city: "Lucknow",
    location: "Hazratganj, Lucknow",
    coordinates: { lat: 26.8467, lng: 80.9462 },
    lastSeen: "Near Central Bus Depot. Wears hearing aid in right ear.",
    clothes: "White linen shirt, grey trousers, brown leather slippers.",
    height: "5'6\"",
    weight: "60 kg",
    marks: "Hearing aid in right ear, silver ring on index finger.",
    status: "Active",
    urgent: false,
    isChild: false,
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    guardian: {
      name: "Sanjay Chandra (Brother)",
      maskedPhone: "+91 9415X XXXXX",
      phone: "+91 94150 77889",
      address: "Gomti Nagar, Lucknow"
    },
    reportedBy: "UP Emergency Helpline 112",
    volunteersNotified: 1100,
    comments: []
  }
];

export const activeCasesData = initialCasesData;

export const statisticsData = [
  { label: "Active Missing Cases", value: 12842, suffix: "", format: "number" },
  { label: "Reunited Families", value: 10916, suffix: "", highlight: "85% Success Rate" },
  { label: "Registered Volunteers", value: 58000, suffix: "+", highlight: "Across 34 States" },
  { label: "Govt & Police Partners", value: 740, suffix: "+", highlight: "Verified Portals" }
];

export const featuresData = [
  {
    id: 1,
    icon: "Scan",
    title: "AI Face Recognition",
    description: "Compares photos with verified camera feeds and public archives to generate instant facial similarity vectors.",
    badge: "99.4% Accuracy"
  },
  {
    id: 2,
    icon: "BellRing",
    title: "Live Location Alerts",
    description: "Geofenced push notifications sent directly to nearby registered community guardians within a customizable radius.",
    badge: "Sub-Second Dispatch"
  },
  {
    id: 3,
    icon: "Camera",
    title: "Community Sighting Tips",
    description: "Empowers citizens to capture geotagged sightings with live photo verification and exact GPS pin markers.",
    badge: "Instant Crowd Sync"
  },
  {
    id: 4,
    icon: "ShieldAlert",
    title: "Police & Mod Portal",
    description: "Multi-agency control room to coordinate search operations, review pending tips, and update case reunion status.",
    badge: "Verified Grade"
  },
  {
    id: 5,
    icon: "CheckCircle2",
    title: "Child Safety Safeguards",
    description: "Child cases undergo mandatory moderation for sighting tips before public display to protect minor privacy.",
    badge: "Child Protection"
  },
  {
    id: 6,
    icon: "Radio",
    title: "Emergency SOS",
    description: "One-tap emergency alert routing last-known location and case biometric cards directly to nearest control rooms.",
    badge: "Priority Broadcast"
  }
];

export const timelineSteps = [
  {
    step: "01",
    title: "Report Missing",
    desc: "Family uploads photo, missing details, and drops a pin on the interactive last-seen map location.",
    icon: "FilePlus",
    tag: "Citizen Portal"
  },
  {
    step: "02",
    title: "Community Alert",
    desc: "Targeted geofenced alerts notify local volunteers, transit hubs, auto drivers, and community search teams.",
    icon: "Send",
    tag: "Radius Push"
  },
  {
    step: "03",
    title: "Sighting Verification",
    desc: "Citizens submit location spottings and tips into the threaded case file (moderated for child safety).",
    icon: "Camera",
    tag: "Sighting Tip"
  },
  {
    step: "04",
    title: "Safe Reunion",
    desc: "Family & emergency units reach the location and confirm safe reunion (celebrated across the Umeed network).",
    icon: "HeartHandshake",
    tag: "Hope Restored"
  }
];

export const communityCards = [
  {
    title: "Become a Community Guardian",
    desc: "Join 58,000+ verified volunteers. Receive instant radius alerts when someone goes missing in your neighborhood.",
    action: "Register as Guardian",
    icon: "UserPlus",
    color: "from-blue-600 to-indigo-700",
    tag: "Impact 5x"
  },
  {
    title: "Configure Alert Zones",
    desc: "Set your home, office, and travel routes as active alert zones to keep a protective eye out for vulnerable individuals.",
    action: "Configure Alert Zone",
    icon: "MapPin",
    color: "from-orange-500 to-amber-600",
    tag: "Live GPS"
  },
  {
    title: "Report a Sighting",
    desc: "Spotted someone matching an active report? Snap a photo with GPS timestamp for instant location verification.",
    action: "Submit Sighting",
    icon: "Camera",
    color: "from-slate-800 to-navy-900",
    tag: "Encrypted"
  },
  {
    title: "Reunion Honor Roll",
    desc: "Earn civic recognition badges and community commendations for verified sightings that lead to successful reunions.",
    action: "View Honor Roll",
    icon: "Award",
    color: "from-emerald-600 to-teal-700",
    tag: "National Honor"
  }
];

export const authoritiesData = [
  {
    name: "State Police Beat Patrol",
    role: "Primary Law Enforcement & PCR Van Operations",
    badge: "36 States & UTs",
    icon: "Shield"
  },
  {
    name: "District Administration & DMs",
    role: "Inter-District Case Coordination & Official Verification",
    badge: "740+ Districts",
    icon: "Building2"
  },
  {
    name: "Child Welfare Committees (CWC)",
    role: "Child Protection & Rehabilitation Support Guidelines",
    badge: "National Network",
    icon: "Users"
  },
  {
    name: "Emergency Helpline 112",
    role: "24/7 Priority Emergency Control Room Dispatch",
    badge: "24/7 Priority",
    icon: "PhoneCall"
  },
  {
    name: "Childline 1098 & NGOs Network",
    role: "On-Ground Search Support & Shelter Placement",
    badge: "450+ Partner NGOs",
    icon: "Heart"
  }
];

export const testimonialsData = [
  {
    quote: "When my 7-year-old son lost his way at Connaught Place, Umeed's alert notified a metro volunteer in 14 minutes. We were back together in less than two hours. It felt like a true blessing.",
    name: "Meera & Rajiv Sharma",
    role: "Parents Reunited in Delhi",
    location: "New Delhi",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    tag: "Reunited July 2026"
  },
  {
    quote: "Umeed bridges the gap between raw missing complaints and actionable on-ground search vectors. The map pin dropper and moderated tip queue save invaluable hours in early investigations.",
    name: "SP Vikramaditya Singh",
    role: "Senior Superintendent of Police",
    location: "Cyber & Tech Division",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    tag: "Law Enforcement Lead"
  },
  {
    quote: "As a daily commuter in Bengaluru, having the Umeed app active means I can keep an eye out for elderly wanderers. I helped locate 78-year-old Savitri Ma'am last week!",
    name: "Priya Patel",
    role: "Verified Community Guardian",
    location: "Bengaluru",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    tag: "50+ Active Sightings"
  }
];
