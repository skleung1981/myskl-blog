import { Profile } from './models';

export const PROFILE: Profile = {
  name: 'Shu Kan Leung (Kelvin)',
  handle: 'skl',
  role: 'Java Developer',
  bio: 'I build backend services in Java and Spring Boot, and I like owning the whole path to production — from the Angular frontend to the CI/CD pipelines and Kubernetes clusters they ship on. This is where I write down what I learn, break, and fix in my homelab.',
  location: 'Hong Kong',
  stack: [
    { name: 'Java', short: 'Jv' },
    { name: 'Kotlin', short: 'Kt' },
    { name: 'Spring Boot', short: 'Sb' },
    { name: 'REST API', short: 'Rs' },
    { name: 'Python', short: 'Py' },
    { name: 'Maven / Gradle', short: 'Mv' },
    { name: 'PostgreSQL', short: 'Pg' },
    { name: 'Angular', short: 'Ng' },
    { name: 'TypeScript', short: 'TS' },
    { name: 'AWS', short: 'Aw' },
    { name: 'Terraform', short: 'Tf' },
    { name: 'Docker', short: 'Dk' },
    { name: 'Kubernetes', short: 'K8' },
    { name: 'Jenkins', short: 'Jk' },
    { name: 'Linux', short: 'Lx' },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/skleung1981' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kelvin-leung-94664b53/' },
    { label: 'Writing', href: '#writing' },
  ],
};
