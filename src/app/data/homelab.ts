import data from './homelab.json';
import { HomelabDevice, HomelabService, HomelabStatus } from './models';

const STATUSES: readonly string[] = ['active', 'idle', 'offline'] satisfies HomelabStatus[];

function toStatus(value: string): HomelabStatus {
  if (!STATUSES.includes(value)) throw new Error(`Unknown homelab status: ${value}`);
  return value as HomelabStatus;
}

export const HOMELAB_DEVICES: readonly HomelabDevice[] = data.homelab_devices.map((d) => ({
  ...d,
  status: toStatus(d.status),
}));

export const HOMELAB_SERVICES: readonly HomelabService[] = [
  { name: 'Kubernetes', host: 'Saturn' },
  { name: 'CI/CD', host: 'Saturn' },
  { name: 'Local AI', host: 'Saturn' },
  { name: 'IoT Hub', host: 'Janus' },
];
