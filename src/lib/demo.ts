import type {
  BusinessTwin,
  NewBusinessDraft,
  SearchMatch,
  UploadedFile,
} from "./types";

const TODAY = "Aug 24, 2026";

export const JOE_MATCH: SearchMatch = {
  id: "joes-plumbing-miami",
  name: "Joe's Plumbing",
  category: "Plumber · Miami, FL",
  address: "1842 NW 27th Avenue, Miami, FL 33142",
  rating: 4.8,
  reviewCount: 137,
  photoCount: 38,
  serviceCount: 14,
  websitePages: 26,
  hasGoogle: true,
  hasFacebook: true,
  hasInstagram: false,
  thumbnailTone: "#1c3a5a",
};

export const DEMO_PHOTOS = [
  {
    id: "p1",
    src: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1600&q=80",
    alt: "Copper pipes in a mechanical room",
    source: "Google Business Profile",
  },
  {
    id: "p2",
    src: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1600&q=80",
    alt: "Bathroom plumbing fixtures",
    source: "Existing website",
  },
  {
    id: "p3",
    src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1600&q=80",
    alt: "Technician working on a job site",
    source: "Google Business Profile",
  },
  {
    id: "p4",
    src: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1600&q=80",
    alt: "Service van and tools",
    source: "Facebook",
  },
];

const JOE_SERVICES = [
  {
    id: "drain",
    name: "Drain Cleaning",
    description: "Main lines, kitchen, and bathroom drains.",
    price: null,
    onWebsite: true,
    fromDocument: false,
    evidence: ["Website /services/drain-cleaning", "Google profile"],
  },
  {
    id: "water-heater",
    name: "Water Heater Repair",
    description: "Tank and tankless repair and replacement.",
    price: null,
    onWebsite: true,
    fromDocument: false,
    evidence: ["Website /services/water-heaters"],
  },
  {
    id: "sewer",
    name: "Sewer Line",
    description: "Repair, replacement, and camera inspection.",
    price: null,
    onWebsite: true,
    fromDocument: false,
    evidence: ["Website /services/sewer"],
  },
  {
    id: "leak",
    name: "Leak Detection",
    description: "Slab leaks and hidden supply-line leaks.",
    price: null,
    onWebsite: true,
    fromDocument: false,
    evidence: ["Google profile"],
  },
  {
    id: "toilet",
    name: "Toilet Repair",
    description: "Repair, replacement, and running-toilet diagnosis.",
    price: null,
    onWebsite: true,
    fromDocument: false,
    evidence: ["Website /services"],
  },
  {
    id: "disposal",
    name: "Garbage Disposal",
    description: "Install and replace kitchen disposals.",
    price: null,
    onWebsite: true,
    fromDocument: false,
    evidence: ["Website /services"],
  },
  {
    id: "fixture",
    name: "Fixture Installation",
    description: "Faucets, sinks, showers, and tubs.",
    price: null,
    onWebsite: true,
    fromDocument: false,
    evidence: ["Website /services"],
  },
  {
    id: "slab",
    name: "Slab Leak Repair",
    description: "Locate and repair leaks under the slab.",
    price: null,
    onWebsite: false,
    fromDocument: false,
    evidence: ["Google profile"],
  },
  {
    id: "gas",
    name: "Gas Line",
    description: "Gas line repair and appliance hookups.",
    price: null,
    onWebsite: true,
    fromDocument: false,
    evidence: ["Website /services/gas"],
  },
  {
    id: "jetting",
    name: "Hydro Jetting",
    description: "High-pressure clearing of stubborn lines.",
    price: null,
    onWebsite: true,
    fromDocument: false,
    evidence: ["Website /services/drain-cleaning"],
  },
  {
    id: "camera",
    name: "Camera Inspection",
    description: "See the line before we open walls or yards.",
    price: null,
    onWebsite: true,
    fromDocument: false,
    evidence: ["Website /services/sewer"],
  },
  {
    id: "emergency",
    name: "Emergency Plumbing",
    description: "After-hours burst pipes, overflows, and no-water calls.",
    price: null,
    onWebsite: true,
    fromDocument: false,
    evidence: ["Website /services/emergency"],
  },
  {
    id: "repipe",
    name: "Repiping",
    description: "Whole-home repipe in copper or PEX.",
    price: null,
    onWebsite: true,
    fromDocument: false,
    evidence: ["Website /services"],
  },
  {
    id: "filtration",
    name: "Water Filtration",
    description: "Whole-home filtration and drinking-water systems.",
    price: null,
    onWebsite: false,
    fromDocument: false,
    evidence: ["Facebook about section"],
  },
];

const PRICE_LIST_SERVICES = [
  {
    id: "backflow",
    name: "Backflow Testing",
    description: "Annual testing and certification.",
    price: "$165",
    onWebsite: false,
    fromDocument: true,
    evidence: ["2026-price-list.pdf"],
  },
  {
    id: "sump",
    name: "Sump Pump",
    description: "Install, replace, and service sump pumps.",
    price: "$890+",
    onWebsite: false,
    fromDocument: true,
    evidence: ["2026-price-list.pdf"],
  },
  {
    id: "softener",
    name: "Water Softener",
    description: "Softener install and salt-system service.",
    price: "$1,240+",
    onWebsite: false,
    fromDocument: true,
    evidence: ["2026-price-list.pdf"],
  },
];

const PRICE_UPDATES: Record<string, string> = {
  drain: "$189",
  "water-heater": "$249 service call",
  toilet: "$165+",
  disposal: "$285 installed",
  jetting: "$349",
  camera: "$225",
  emergency: "$289 after-hours",
  leak: "$199 diagnosis",
};

export const SAMPLE_PRICE_LIST: UploadedFile = {
  id: "sample-price-list",
  name: "2026-price-list.pdf",
  kind: "pdf",
  classifiedAs: "Price list",
  sizeLabel: "186 KB",
};

export function searchBusinesses(query: string): SearchMatch[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const hay = "joe's plumbing joes plumbing miami fl florida plumber";
  if (q.split(/\s+/).some((part) => hay.includes(part) && part.length > 1)) {
    return [JOE_MATCH];
  }
  return [];
}

export function classifyFile(name: string, mime: string): UploadedFile {
  const lower = name.toLowerCase();
  let kind: UploadedFile["kind"] = "other";
  if (mime.startsWith("image/") || /\.(png|jpe?g|webp|heic|gif)$/.test(lower)) {
    kind = "image";
  } else if (/\.(pdf)$/.test(lower) || mime === "application/pdf") {
    kind = "pdf";
  } else if (/\.(xlsx?|csv)$/.test(lower)) {
    kind = "sheet";
  } else if (/\.(docx?|txt|rtf)$/.test(lower)) {
    kind = "doc";
  }

  let classifiedAs = "Document";
  if (kind === "image") classifiedAs = "Photo";
  if (/price|rate|menu/.test(lower)) classifiedAs = "Price list";
  else if (/brochure|flyer/.test(lower)) classifiedAs = "Brochure";
  else if (/faq/.test(lower)) classifiedAs = "FAQ document";
  else if (/menu/.test(lower)) classifiedAs = "Menu";
  else if (/license|insur|cert/.test(lower)) classifiedAs = "Credential";
  else if (kind === "sheet") classifiedAs = "Spreadsheet";

  return {
    id: `${name}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    kind,
    classifiedAs,
    sizeLabel: "",
  };
}

export function isPriceList(file: UploadedFile) {
  return (
    /price|rate/.test(file.name.toLowerCase()) ||
    file.classifiedAs === "Price list" ||
    file.id === SAMPLE_PRICE_LIST.id
  );
}

function applyPriceList(twin: BusinessTwin): BusinessTwin {
  const services = twin.services.map((s) =>
    PRICE_UPDATES[s.id] ? { ...s, price: PRICE_UPDATES[s.id], fromDocument: true } : s,
  );
  const existing = new Set(services.map((s) => s.id));
  for (const extra of PRICE_LIST_SERVICES) {
    if (!existing.has(extra.id)) services.push(extra);
  }
  return {
    ...twin,
    services,
    documents: twin.documents.some((d) => isPriceList(d))
      ? twin.documents
      : [...twin.documents, SAMPLE_PRICE_LIST],
    completeness: Math.min(92, twin.completeness + 4),
    claims: [
      ...twin.claims,
      {
        id: "sixty-min",
        text: "Technicians can usually arrive within 60 minutes.",
        source: "2026-price-list.pdf (also on a 2023 brochure)",
        status: "possible",
      },
    ],
  };
}

export function buildJoeTwin(files: UploadedFile[]): BusinessTwin {
  const hasPrice = files.some(isPriceList);
  const twin: BusinessTwin = {
    path: "existing",
    identity: {
      businessName: {
        value: "Joe's Plumbing",
        source: "Google Business Profile",
        confidence: "high",
        merchantVerified: false,
        lastSeen: TODAY,
      },
      legalName: {
        value: "Joe's Plumbing of Miami, LLC",
        source: "Existing website footer",
        confidence: "medium",
        merchantVerified: false,
        lastSeen: TODAY,
      },
      category: {
        value: "Plumber",
        source: "Google Business Profile",
        confidence: "high",
        merchantVerified: false,
        lastSeen: TODAY,
      },
      founded: {
        value: "2009",
        source: "Facebook about",
        confidence: "medium",
        merchantVerified: false,
        lastSeen: TODAY,
        needsConfirmation: true,
      },
      description: {
        value:
          "Family-owned plumbing for Miami homes. Drain cleaning, water heaters, leak detection, and emergency repairs.",
        source: "Existing website home",
        confidence: "medium",
        merchantVerified: false,
        lastSeen: TODAY,
        needsConfirmation: true,
      },
    },
    contact: {
      phones: [
        {
          value: "(305) 555-0148",
          source: "Google Business Profile",
          confidence: "high",
          merchantVerified: false,
          lastSeen: TODAY,
        },
      ],
      emails: [
        {
          value: "office@joesplumbingmiami.com",
          source: "Existing website /contact",
          confidence: "medium",
          merchantVerified: false,
          lastSeen: TODAY,
        },
      ],
      website: {
        value: "joesplumbingmiami.com",
        source: "Google Business Profile",
        confidence: "high",
        merchantVerified: false,
        lastSeen: TODAY,
      },
      address: {
        value: "1842 NW 27th Avenue, Miami, FL 33142",
        source: "Google Business Profile",
        confidence: "high",
        merchantVerified: false,
        lastSeen: TODAY,
      },
    },
    serviceArea: {
      cities: [
        city("Miami"),
        city("Coral Gables"),
        city("Coconut Grove"),
        city("Brickell"),
        city("Little Havana"),
        city("Doral"),
        city("Hialeah"),
      ],
      zipCodes: [],
      radius: {
        value: null,
        source: "Not published",
        confidence: "low",
        merchantVerified: false,
        lastSeen: TODAY,
        needsConfirmation: true,
      },
    },
    hours: {
      weekday: {
        value: "8:00 AM – 6:00 PM",
        source: "Existing website /hours",
        confidence: "high",
        merchantVerified: false,
        lastSeen: TODAY,
      },
      saturday: {
        value: "8:00 AM – 6:00 PM",
        source: "Existing website /hours",
        confidence: "medium",
        merchantVerified: false,
        lastSeen: TODAY,
        needsConfirmation: true,
      },
      sunday: {
        value: "Closed",
        source: "Google Business Profile",
        confidence: "high",
        merchantVerified: false,
        lastSeen: TODAY,
      },
      emergency: {
        value: null,
        source: "Website implies emergency; hours do not",
        confidence: "low",
        merchantVerified: false,
        lastSeen: TODAY,
        needsConfirmation: true,
      },
    },
    services: JOE_SERVICES,
    credentials: [
      {
        value: "Florida CFC 1429816",
        source: "Existing website footer",
        confidence: "medium",
        merchantVerified: false,
        lastSeen: TODAY,
        needsConfirmation: true,
      },
      {
        value: "Licensed & insured",
        source: "Google Business Profile",
        confidence: "medium",
        merchantVerified: false,
        lastSeen: TODAY,
      },
    ],
    photos: DEMO_PHOTOS,
    reviews: [
      {
        author: "Maria G.",
        area: "Coral Gables",
        rating: 5,
        quote:
          "Joe showed up in 40 minutes on a Sunday. Fixed the burst pipe and didn’t wreck the cabinet.",
        source: "Google",
      },
      {
        author: "Andre P.",
        area: "Little Havana",
        rating: 5,
        quote:
          "Told me the price before he opened a wall. Water heater was done the same afternoon.",
        source: "Google",
      },
      {
        author: "Elena R.",
        area: "Doral",
        rating: 5,
        quote: "They camera’d the line, showed me the clog, and hydro-jetted it. No upsell.",
        source: "Google",
      },
      {
        author: "Chris M.",
        area: "Brickell",
        rating: 4,
        quote: "Took a bit to get a Saturday slot, but the work was clean and the drain’s been perfect.",
        source: "Google",
      },
    ],
    socialProfiles: [
      { network: "Google", url: "https://maps.google.com/?cid=joes", found: true },
      { network: "Facebook", url: "https://facebook.com/joesplumbingmiami", found: true },
      { network: "Instagram", url: "", found: false },
      { network: "Yelp", url: "https://yelp.com/biz/joes-plumbing-miami", found: true },
    ],
    faq: [
      {
        q: "Do you give estimates over the phone?",
        a: "Range estimates yes; final price after we see the job.",
        source: "Existing website /faq",
        verified: false,
      },
      {
        q: "Are you licensed?",
        a: "Yes — Florida CFC 1429816.",
        source: "Existing website footer",
        verified: false,
      },
    ],
    leadMethods: [
      {
        value: "Phone",
        source: "Google Business Profile",
        confidence: "high",
        merchantVerified: false,
        lastSeen: TODAY,
      },
    ],
    documents: files,
    claims: [
      {
        id: "emergency-page",
        text: "Emergency plumbing is offered, but hours and after-hours handling are unclear.",
        source: "Website /services/emergency vs hours page",
        status: "possible",
      },
    ],
    conflicts: [
      {
        id: "saturday-hours",
        title: "Saturday hours don’t match",
        detail:
          "Your website says 8 AM to 6 PM. Google says 8 AM to 4 PM. Facebook lists Saturday as closed.",
        options: [
          { id: "web", label: "8:00 AM – 6:00 PM", source: "Website" },
          { id: "google", label: "8:00 AM – 4:00 PM", source: "Google" },
          { id: "closed", label: "Closed", source: "Facebook" },
        ],
        resolvedOptionId: null,
      },
    ],
    attention: [
      { id: "saturday-hours", title: "Saturday hours conflict", severity: "conflict" },
      { id: "emergency", title: "No emergency-service answer", severity: "missing" },
      { id: "booking", title: "No booking method", severity: "missing" },
      { id: "zips", title: "No service-area ZIP codes", severity: "missing" },
      { id: "description", title: "No company description confirmed", severity: "missing" },
      { id: "license", title: "No license number confirmed", severity: "missing" },
    ],
    completeness: 82,
    reachability: {
      website: 42,
      googleProfile: 87,
      businessDetails: 65,
      contactability: 58,
      trust: 91,
      booking: null,
      aiDiscoverability: 53,
    },
    sitePlan: {
      goal: "Get more residential plumbing calls around Miami.",
      findings: [
        "Strong Google presence",
        "137 reviews",
        "Good phone visibility",
        "Existing website is slow",
        "Services are poorly organized",
        "No clear emergency CTA",
        "Service areas are buried",
        "Different hours appear on Google and Facebook",
        "No structured FAQs",
        "No quote request form",
      ],
      pages: [
        { id: "hero", label: "Hero: Call / Request Service" },
        { id: "emergency", label: "Emergency Plumbing" },
        { id: "services", label: "Most Requested Services" },
        { id: "why", label: "Why Choose Joe's Plumbing" },
        { id: "areas", label: "Service Areas" },
        { id: "reviews", label: "Reviews" },
        { id: "faq", label: "FAQ" },
        { id: "contact", label: "Contact" },
      ],
      primaryConversion: "Call now",
      secondaryConversion: "Request service",
      nextActions: [
        "Fix Google Saturday hours",
        "Add emergency-call handling",
        "Add six missing service-area ZIP codes",
        "Upload technician / team photos",
        "Add estimate policy",
      ],
      opportunities: [
        "Customers cannot request service after hours.",
        "Your service area is unclear online.",
        "Google and Facebook show different Saturday hours.",
        "Your website does not explain drain cleaning even though your Google profile does.",
        "Your phone number is difficult to find on mobile.",
      ],
    },
    known: [
      "Business name",
      "Phone",
      "Email",
      "Address",
      "14 services",
      "Service area",
      "Business hours",
      "38 photos",
      "Google profile",
      "Facebook",
      "137 Google reviews",
    ],
  };

  return hasPrice ? applyPriceList(twin) : twin;
}

function city(name: string) {
  return {
    value: name,
    source: "Google Business Profile service area",
    confidence: "high" as const,
    merchantVerified: false,
    lastSeen: TODAY,
  };
}

export function buildNewTwin(draft: NewBusinessDraft): BusinessTwin {
  const name = draft.noNameYet ? "Your business" : draft.name.trim() || "Your business";
  const cityName = draft.city.trim() || "Your city";
  return {
    path: "new",
    identity: {
      businessName: {
        value: name,
        source: "Owner",
        confidence: "high",
        merchantVerified: true,
        lastSeen: TODAY,
      },
      legalName: {
        value: null,
        source: "Not provided",
        confidence: "low",
        merchantVerified: false,
        lastSeen: TODAY,
      },
      category: {
        value: draft.category.trim() || "Local service",
        source: "Owner",
        confidence: "high",
        merchantVerified: true,
        lastSeen: TODAY,
      },
      founded: {
        value: null,
        source: "Not provided",
        confidence: "low",
        merchantVerified: false,
        lastSeen: TODAY,
      },
      description: {
        value: draft.whatTheyDo.trim() || null,
        source: draft.whatTheyDo ? "Owner" : "Not provided",
        confidence: draft.whatTheyDo ? "high" : "low",
        merchantVerified: Boolean(draft.whatTheyDo),
        lastSeen: TODAY,
        needsConfirmation: !draft.whatTheyDo,
      },
    },
    contact: {
      phones: draft.contact.match(/\(?\d{3}\)?/)
        ? [
            {
              value: draft.contact.trim(),
              source: "Owner",
              confidence: "high",
              merchantVerified: true,
              lastSeen: TODAY,
            },
          ]
        : [],
      emails: draft.contact.includes("@")
        ? [
            {
              value: draft.contact.trim(),
              source: "Owner",
              confidence: "high",
              merchantVerified: true,
              lastSeen: TODAY,
            },
          ]
        : [],
      website: {
        value: null,
        source: "Not provided",
        confidence: "low",
        merchantVerified: false,
        lastSeen: TODAY,
      },
      address: {
        value: cityName,
        source: "Owner",
        confidence: "medium",
        merchantVerified: true,
        lastSeen: TODAY,
      },
    },
    serviceArea: {
      cities: cityName
        ? [
            {
              value: cityName,
              source: "Owner",
              confidence: "high",
              merchantVerified: true,
              lastSeen: TODAY,
            },
          ]
        : [],
      zipCodes: [],
      radius: {
        value: null,
        source: "Not provided",
        confidence: "low",
        merchantVerified: false,
        lastSeen: TODAY,
        needsConfirmation: true,
      },
    },
    hours: {
      weekday: {
        value: "Not set",
        source: "Not provided",
        confidence: "low",
        merchantVerified: false,
        lastSeen: TODAY,
        needsConfirmation: true,
      },
      saturday: {
        value: "Not set",
        source: "Not provided",
        confidence: "low",
        merchantVerified: false,
        lastSeen: TODAY,
        needsConfirmation: true,
      },
      sunday: {
        value: "Not set",
        source: "Not provided",
        confidence: "low",
        merchantVerified: false,
        lastSeen: TODAY,
      },
      emergency: {
        value: null,
        source: "Not provided",
        confidence: "low",
        merchantVerified: false,
        lastSeen: TODAY,
        needsConfirmation: true,
      },
    },
    services: draft.whatTheyDo
      ? [
          {
            id: "primary",
            name: draft.whatTheyDo.trim(),
            description: "",
            price: null,
            onWebsite: false,
            fromDocument: false,
            evidence: ["Owner"],
          },
        ]
      : [],
    credentials: [],
    photos: [],
    reviews: [],
    socialProfiles: [],
    faq: [],
    leadMethods: draft.contact
      ? [
          {
            value: "Owner-provided contact",
            source: "Owner",
            confidence: "high",
            merchantVerified: true,
            lastSeen: TODAY,
          },
        ]
      : [],
    documents: [],
    claims: [],
    conflicts: [],
    attention: [
      { id: "hours", title: "No business hours yet", severity: "missing" },
      { id: "emergency", title: "No emergency-service answer", severity: "missing" },
      { id: "proof", title: "No photos or reviews yet", severity: "missing" },
      { id: "services", title: "Services need names and prices", severity: "missing" },
    ],
    completeness: 28,
    reachability: {
      website: null,
      googleProfile: null,
      businessDetails: 32,
      contactability: draft.contact ? 40 : 12,
      trust: null,
      booking: null,
      aiDiscoverability: 18,
    },
    sitePlan: {
      goal: `Help people in ${cityName} hire ${name} for ${draft.category || "the work they need"}.`,
      findings: [
        "Starting from owner-defined facts, not public listings",
        draft.contact ? "A contact method is on file" : "No contact method yet",
        "No reviews or photos to borrow",
        "Hours, proof, and service list still need to be defined",
      ],
      pages: [
        { id: "hero", label: "Hero: Call / Request Service" },
        { id: "services", label: "What you do" },
        { id: "why", label: "Why choose you" },
        { id: "areas", label: "Service area" },
        { id: "contact", label: "Contact" },
      ],
      primaryConversion: "Call now",
      secondaryConversion: "Request service",
      nextActions: [
        "Confirm how customers should reach you",
        "List the jobs you want more of",
        "Add hours",
        "Add one proof point (license, photo, or past job)",
      ],
      opportunities: [
        "Nothing is published yet — the first site is the first listing.",
        "Customers cannot tell when you are available.",
        "There is no proof a stranger can trust.",
      ],
    },
    known: [
      name !== "Your business" ? "Business name" : null,
      draft.category ? "Category" : null,
      cityName !== "Your city" ? "City" : null,
      draft.whatTheyDo ? "What you do" : null,
      draft.contact ? "Contact" : null,
    ].filter(Boolean) as string[],
  };
}

export function fileSummary(files: UploadedFile[], twin: BusinessTwin | null) {
  if (!twin) return [];
  const fromDoc = twin.services.filter((s) => s.fromDocument).length;
  const priced = twin.services.filter((s) => s.price).length;
  const lines = [
    `${twin.services.length} services`,
    `${twin.serviceArea.cities.length} service areas`,
    priced ? `${priced} prices` : null,
    twin.reviews.length ? `${twin.reviews.length} reviews` : null,
    twin.contact.phones.length ? `${twin.contact.phones.length} phone numbers` : null,
    twin.conflicts.length ? `${twin.conflicts.length} conflicting fact${twin.conflicts.length > 1 ? "s" : ""}` : null,
  ].filter(Boolean) as string[];
  if (fromDoc) {
    lines.unshift(`${fromDoc} services found only in your files`);
  }
  if (files.length === 0) return lines;
  return lines;
}
