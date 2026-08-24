/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  tagline: string;
  tech: string[];
  period: string;
  bullets: string[];
  link?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: "Remote" | "Onsite" | "Hybrid";
  bullets: string[];
}

export interface Education {
  school: string;
  degree: string;
  location: string;
  period: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  period: string;
}
