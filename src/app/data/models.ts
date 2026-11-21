export interface TechSkill {
  readonly name: string;
  /** Short monogram shown in the chip icon, e.g. "Ng". */
  readonly short: string;
}

export interface Profile {
  readonly name: string;
  readonly handle: string;
  readonly role: string;
  readonly bio: string;
  readonly location: string;
  readonly stack: readonly TechSkill[];
  readonly links: readonly { readonly label: string; readonly href: string }[];
}

export interface StatusItem {
  readonly label: string;
  readonly detail: string;
}

export interface Book {
  readonly title: string;
  readonly author: string;
  readonly publisher?: string;
  /** 0–100 */
  readonly progress: number;
}

/** A titled bullet list on the project's detail page, e.g. "Infrastructure". */
export interface ProjectSection {
  readonly heading: string;
  readonly items: readonly string[];
}

export type ProjectStatus = 'planned' | 'in-progress' | 'live';

export interface Project {
  /** URL segment for the project's detail page, e.g. "private-iot-hub". */
  readonly slug: string;
  readonly name: string;
  readonly status: ProjectStatus;
  /** Featured projects are also shown on the front page. */
  readonly featured: boolean;
  readonly summary: string;
  /** Key features, rendered as a bullet list under the summary. */
  readonly highlights?: readonly string[];
  /** Extra sections shown only on the detail page. */
  readonly sections?: readonly ProjectSection[];
  readonly tags: readonly string[];
  readonly repo?: string;
  readonly demo?: string;
  /** Pipeline stages rendered as the architecture sketch; omit to hide it. */
  readonly architecture?: readonly string[];
}

export type HomelabStatus = 'active' | 'idle' | 'offline';

export interface HomelabDevice {
  readonly hostname: string;
  readonly motherboard: string;
  readonly cpu: string;
  readonly memory: string;
  readonly os: readonly string[];
  readonly gpu: string | null;
  readonly storage: readonly string[];
  readonly usage: readonly string[];
  readonly status: HomelabStatus;
}

export interface HomelabService {
  readonly name: string;
  readonly host: string;
}

export type PostCategory = 'tech' | 'life';

export interface Post {
  readonly slug: string;
  readonly title: string;
  /** ISO date, yyyy-MM-dd */
  readonly date: string;
  readonly tag: string;
  readonly category: PostCategory;
  /** Frontmatter summary, or the post's first paragraph. */
  readonly summary: string;
  readonly readingMinutes: number;
}

export interface PlatformNamespace {
  readonly name: string;
  readonly services: readonly string[];
}
