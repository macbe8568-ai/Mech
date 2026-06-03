export interface Material {
  id: string;
  name: string;
  category: "hardware" | "software" | "sensors" | "security";
  origin: string;
  description: string;
  colorHex?: string;
  texturePattern?: string; // CSS pattern or simple representation
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  category: string;
  year: string;
  image: string;
  gallery: string[];
  description: string;
  materials: string[]; // Material/Component IDs used
  architectureHighlights: string[];
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  details: string[];
}

export interface ConsultationInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  preferredDate?: string;
  projectType: "gps-tracking" | "surveillance" | "it-computing" | "other";
  details: string;
  materialsOfChoice: string[];
  submittedAt: string;
}

