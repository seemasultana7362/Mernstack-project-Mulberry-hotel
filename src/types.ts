/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Room {
  id: string;
  name: string;
  tagline: string;
  size: string; // e.g. "45 sq.m"
  capacity: string; // e.g. "2 Adults, 1 Child"
  bed: string; // e.g. "1 King Bed"
  view: string; // e.g. "Nandi Hills Panoramic View"
  price: number; // Nightly rate in INR
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  amenities: string[];
}

export interface Restaurant {
  id: string;
  name: string;
  tagline: string;
  cuisine: string;
  hours: string;
  ambience: string;
  description: string;
  signatureDish: string;
  image: string;
}

export interface Activity {
  id: string;
  name: string;
  category: "all" | "outdoor" | "active" | "calm" | "family";
  description: string;
  duration: string;
  timing: string;
  image: string;
  icon: string;
}

export interface WellnessTreatment {
  id: string;
  name: string;
  duration: string; // e.g., "90 mins"
  price: number; // in INR
  category: "massage" | "ritual" | "facial" | "yoga";
  description: string;
  benefits: string;
}

export interface StaycationPackage {
  id: string;
  title: string;
  subtitle: string;
  targetAudience: string;
  description: string;
  includes: string[];
  priceRange: string;
  image: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  excerpt: string;
  category: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export type PageId =
  | "home"
  | "rooms"
  | "dining"
  | "wellness"
  | "experiences"
  | "gallery"
  | "staycation"
  | "contact";
