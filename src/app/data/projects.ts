import { Project } from './models';

/** Every project, in the order shown on /projects. Newest or most important first. */
export const PROJECTS: readonly Project[] = [
  {
    slug: 'myskl-dev',
    name: 'myskl.dev',
    status: 'live',
    featured: true,
    summary: 'My dev blog and journal: tech notes and life logs.',
    sections: [
      {
        heading: 'Infrastructure',
        items: [
          'Frontend hosted on Amazon S3 and served through CloudFront',
          'Every AWS resource, frontend and backend, defined as code in Terraform',
        ],
      },
      {
        heading: 'Backend',
        items: [
          'Mostly serverless: Amazon API Gateway routes requests to AWS Lambda functions written in Python 3.14',
          'Data stored in Amazon DynamoDB',
        ],
      },
    ],
    tags: ['Angular', 'SSG', 'Tailwind', 'Jenkins', 'Python', 'AWS', 'Terraform'],
    repo: 'https://github.com/skleung1981',
  },
  {
    slug: 'private-iot-hub',
    name: 'Private IoT Hub',
    status: 'planned',
    featured: true,
    summary:
      'A Raspberry Pi hub I am building: it connects to the internet over Ethernet and runs its own Wi-Fi access point, giving devices such as the Pico W a private network to join.',
    highlights: [
      'Web portal to manage connected devices',
      'Over-the-air (OTA) firmware updates',
      'Stronger security for devices that support it, such as secure boot',
      'Device event capture',
      'Remote control of device I/O',
    ],
    tags: ['Raspberry Pi', 'Pico W', 'IoT', 'Wi-Fi AP', 'OTA'],
    repo: 'https://github.com/skleung1981',
    architecture: ['Internet', 'Ethernet', 'Pi hub', 'Wi-Fi AP', 'Pico W'],
  },
];

export const FEATURED_PROJECTS: readonly Project[] = PROJECTS.filter((p) => p.featured);

export function findProject(slug: string | null): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
