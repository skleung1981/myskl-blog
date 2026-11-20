import { Post } from './models';

//Temporary, hard-code the content here. In long run, there is a few API call to handle it.

export const POSTS: readonly Post[] = [
  {
    slug: 'learning-terraform',
    title: 'Learning Terraform',
    date: '2026-11-15',
    tag: 'DevOps',
    category: 'tech',
    content:
      'Nowadays, looking at the job market, it feels like every developer needs to know Terraform. At least in the interview I had back in September, the interviewer asked me about Infrastructure as Code, and I mentioned AWS CDK. While AWS CDK is indeed an IaC tool, it was obvious they were looking for someone who knows Terraform. So, given all the free time I have right now, it’s definitely time to learn Terraform.',
  },
  {
    slug: 'learning-kotlin',
    title: 'Learning Kotlin',
    date: '2026-11-08',
    tag: 'Programming',
    category: 'tech',
    content:
      'When looking at the job market, I often see requirements asking for an understanding of the JVM. I used to be confused by this, but I now realize it refers to the broader JVM ecosystem, including languages like Kotlin. So, I’ve decided to start learning it.',
  },
  {
    slug: 'saturn-shared-service',
    title: 'Building Core Backend Services on Saturn',
    date: '2026-10-28',
    tag: 'DevOps',
    category: 'tech',
    content:
      'Besides the CI/CD services, I also needed some core backend services for my local applications, such as RabbitMQ and PostgreSQL. I’ve already set them up, and they are all managed by K8s and Argo CD.',
  },
  {
    slug: 'saturn-cicd-workflow',
    title: 'Finalizing the Local CI/CD on Saturn',
    date: '2026-10-28',
    tag: 'DevOps',
    category: 'tech',
    content:
      'I started building my local CI/CD workflow when I realized I would have plenty of free time after October. Now, major components like Jenkins, Forgejo, and Nexus are up and running.',
  },
  {
    slug: 'tokyo-marathon-2027',
    title: 'Getting into the 2027 Tokyo Marathon',
    date: '2026-09-18',
    tag: 'Life',
    category: 'life',
    content:
      "In the past, I never had a chance to get in—it was so difficult because so many people wanted to join. Now that I'm in the UK, I finally got selected after being unemployed...",
  },
];

/** Newest first. The sort is stable, so posts on the same day keep their order above. */
export const POSTS_NEWEST_FIRST: readonly Post[] = [...POSTS].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export const LATEST_POST: Post = POSTS_NEWEST_FIRST[0];

export function findPost(slug: string | null): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
