export interface UserProfile {
  nationality: string;
  language: string;
  currentVisa: string;
  expiryDate: string;
  location: string;
  desiredService: string;
}

export interface AdministrativeAgent {
  id: string;
  name: string;
  avatar: string;
  region: string;
  languages: string[];
  experience: string;
  specialties: string[];
  rating: number;
  completedCases: number;
  bio: string;
  contactNumber: string;
}

export interface DocumentChecklist {
  category: string;
  documents: string[];
}

export interface MatchResult {
  dDay: number;
  dDayMessage: string;
  recommendedAgent: AdministrativeAgent;
  recommendationReason: string;
  administrativeGuide: {
    overview: string;
    checklist: DocumentChecklist[];
    estimatedFees: string;
    immigrationOffice: string;
    steps: string[];
  };
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}
