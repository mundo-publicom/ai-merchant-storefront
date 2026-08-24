export type Confidence = "high" | "medium" | "low";

export type PathKind = "existing" | "new";

export type ScreenId =
  | "start"
  | "find"
  | "new-business"
  | "processing"
  | "profile"
  | "questions"
  | "plan"
  | "preview";

export type Provenance<T> = {
  value: T;
  source: string;
  confidence: Confidence;
  merchantVerified: boolean;
  lastSeen: string;
  needsConfirmation?: boolean;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  price: string | null;
  onWebsite: boolean;
  fromDocument: boolean;
  evidence: string[];
};

export type Review = {
  author: string;
  area: string;
  rating: number;
  quote: string;
  source: string;
};

export type Conflict = {
  id: string;
  title: string;
  detail: string;
  options: { id: string; label: string; source: string }[];
  resolvedOptionId: string | null;
};

export type Claim = {
  id: string;
  text: string;
  source: string;
  status: "possible" | "confirmed" | "rejected";
};

export type AttentionItem = {
  id: string;
  title: string;
  severity: "conflict" | "missing";
};

export type UploadedFile = {
  id: string;
  name: string;
  kind: "pdf" | "doc" | "sheet" | "image" | "other";
  classifiedAs: string;
  sizeLabel: string;
};

export type SearchMatch = {
  id: string;
  name: string;
  category: string;
  address: string;
  rating: number;
  reviewCount: number;
  photoCount: number;
  serviceCount: number;
  websitePages: number;
  hasGoogle: boolean;
  hasFacebook: boolean;
  hasInstagram: boolean;
  thumbnailTone: string;
};

export type NewBusinessDraft = {
  name: string;
  noNameYet: boolean;
  category: string;
  city: string;
  whatTheyDo: string;
  contact: string;
};

export type Reachability = {
  website: number | null;
  googleProfile: number | null;
  businessDetails: number;
  contactability: number;
  trust: number | null;
  booking: number | null;
  aiDiscoverability: number;
};

export type SitePlan = {
  goal: string;
  findings: string[];
  pages: { id: string; label: string }[];
  primaryConversion: string;
  secondaryConversion: string;
  nextActions: string[];
  opportunities: string[];
};

export type BusinessTwin = {
  path: PathKind;
  identity: {
    businessName: Provenance<string>;
    legalName: Provenance<string | null>;
    category: Provenance<string>;
    founded: Provenance<string | null>;
    description: Provenance<string | null>;
  };
  contact: {
    phones: Provenance<string>[];
    emails: Provenance<string>[];
    website: Provenance<string | null>;
    address: Provenance<string | null>;
  };
  serviceArea: {
    cities: Provenance<string>[];
    zipCodes: Provenance<string>[];
    radius: Provenance<string | null>;
  };
  hours: {
    weekday: Provenance<string>;
    saturday: Provenance<string>;
    sunday: Provenance<string>;
    emergency: Provenance<string | null>;
  };
  services: Service[];
  credentials: Provenance<string>[];
  photos: { id: string; src: string; alt: string; source: string }[];
  reviews: Review[];
  socialProfiles: { network: string; url: string; found: boolean }[];
  faq: { q: string; a: string; source: string; verified: boolean }[];
  leadMethods: Provenance<string>[];
  documents: UploadedFile[];
  claims: Claim[];
  conflicts: Conflict[];
  attention: AttentionItem[];
  completeness: number;
  reachability: Reachability;
  sitePlan: SitePlan;
  known: string[];
};

export type Answers = {
  wantMoreOf: string;
  importantAreas: string;
  conversion: "call" | "request" | "book" | "";
  differentiator: string;
  emergency: "" | "yes" | "no";
};

export type Emphasis =
  | "emergency"
  | "drain"
  | "water-heater"
  | "general";
