export enum ActiveTab {
  Home = "home",
  About = "about",
  Business = "business",
  Solutions = "solutions",
  Membership = "membership",
  Community = "community"
}

export interface Milestone {
  id: string;
  year: number;
  month: string;
  title: string;
  description: string;
}

export interface BusinessPillar {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  iconName: string;
  details: string[];
}

export interface SafetyProduct {
  id: string;
  name: string;
  category: "iot" | "ai" | "wearable" | "safety-net" | "heavy-machine";
  categoryName: string;
  description: string;
  features: string[];
  specs: string[];
  roiText: string;
  priceEstimateHex: string; // Dynamic visual tag
  popularity: number; // 1-5 rating standard
}

export interface Notice {
  id: number;
  category: "공지" | "보도" | "안내";
  title: string;
  date: string;
  author: string;
  clicks: number;
  content: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: "인증" | "가입" | "컨설팅";
}
