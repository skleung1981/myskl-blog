import { PlatformNamespace } from './models';

export const SATURN_DIAGRAM = {
  src: '/images/saturn-cicd.png',
  width: 2480,
  height: 1740,
} as const;

/** Numbered delivery flow, matching the badges in the diagram. */
export const SATURN_FLOW: readonly string[] = [
  'Push code to Forgejo',
  'Webhook triggers Jenkins',
  'Build & publish artifacts/images to Nexus',
  'Upload SBOM to Dependency-Track',
  'Argo CD watches the GitOps manifests in Forgejo',
  'Argo CD syncs deployments into saturn-backend and saturn-frontend',
];

export const SATURN_NAMESPACES: readonly PlatformNamespace[] = [
  {
    name: 'saturn-cicd',
    services: ['Forgejo', 'Jenkins', 'Nexus', 'Dependency-Track', 'PostgreSQL'],
  },
  { name: 'saturn-gitops', services: ['Argo CD'] },
  { name: 'saturn-frontend', services: ['Open WebUI'] },
  {
    name: 'saturn-backend',
    services: [
      'PostgreSQL',
      'MongoDB',
      'Valkey',
      'RabbitMQ',
      'Kafka',
      'Ollama',
      'SearXNG',
      'UK Weather Services',
    ],
  },
];
