export type Project = {
  id: string;
  name: string;
  description: string;
  highlights: string[];
  url: string | null;
  languages: string[];
  technologies: string[];
  isPrivate?: boolean;
};

export type ServiceDetail = {
  id: string;
  title: string;
  idealFor: string;
  scope: string;
  deliverables: string[];
  technologies: string[];
  duration: string;
  startingPrice?: string;
  exclusions: string;
  revisions: string;
  payment: 'standard' | 'milestones' | 'upfront';
};

export type ServiceCategory = {
  id: string;
  name: string;
  description: string;
  services: ServiceDetail[];
};
