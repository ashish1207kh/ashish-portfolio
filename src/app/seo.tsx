import type { Metadata } from 'next';
import { CONTENT } from '@/data/content';
import { toSlug } from '@/data/slug';

export const origin = 'https://ashishcybersec.site';
export const person = origin + '/#ashish';

export const pages = {
  home: [
    'Ashish N | Cybersecurity Portfolio, Chennai',
    'Explore Ashish N’s cybersecurity projects, internships and CompTIA Security+ exam result. Based in Chennai, Ashish focuses on network security, VAPT and SOC tools.',
  ],
  projects: [
    'Cybersecurity and Software Projects',
    'Explore projects by Ashish N, from SentinelGrid-SOC and BGP fault recovery to AI security, access reviews and full-stack applications.',
  ],
  missions: [
    'Cybersecurity Internships and Experience',
    'Read about Ashish N’s BGP project at Secure Worldz, network training at Chennai Airport, work at BrandMotive and leadership at XPLOITX.',
  ],
  arsenal: [
    'Network Security, VAPT and Development Skills',
    'Explore the tools Ashish N uses for network analysis, web security and development, including Wireshark, Burp Suite, Python and React.',
  ],
  credentials: [
    'Security+ Exam, Education and Leadership',
    'Ashish N passed CompTIA Security+ SY0-701 in December 2026. See his education, CCNA coursework, NPTEL courses and event leadership.',
  ],
  gallery: [
    'Events and Milestones Gallery',
    'Browse Ashish N’s photo archive of college activities, community events and milestones during his cybersecurity studies in Chennai.',
  ],
  contact: [
    'Contact Ashish N in Chennai',
    'Contact Ashish N about cybersecurity, network security, software development and technical events. Find his email, résumé and professional profiles.',
  ],
} as const;

export type Section = keyof typeof pages;
export const projects = CONTENT.projects.map((p) => ({ ...p, slug: toSlug(p.title) }));

export function meta(path: string, heading: string, description: string): Metadata {
  const title = heading.includes('Ashish N') ? heading : heading + ' | Ashish N';
  const url = origin + path;
  const image = origin + '/share/' + (path === '/' ? 'home' : path.split('/').pop() || 'home');
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Ashish N',
      locale: 'en_IN',
      type: path === '/' ? 'profile' : 'website',
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image], alt: title } as Metadata['twitter'],
  };
}

export function sectionMeta(id: Section) {
  return meta(id === 'home' ? '/' : '/' + id, pages[id][0], pages[id][1]);
}

export function Schema({ graph }: { graph: object[] }) {
  const data = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: data.replace(/</g, '\\u003c') }}
    />
  );
}

export function crumbs(items: string[][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: origin + path,
    })),
  };
}

export function SectionInfo({
  id,
  srHeading = false,
}: {
  id: Exclude<Section, 'home'>;
  srHeading?: boolean;
}) {
  const [name, description] = pages[id];
  const list =
    id === 'projects'
      ? {
          '@type': 'ItemList',
          itemListElement: projects.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: p.title,
            url: origin + '/projects/' + p.slug,
          })),
        }
      : undefined;
  return (
    <>
      <Schema
        graph={[
          crumbs([[name, '/' + id]]),
          {
            '@type':
              id === 'contact'
                ? 'ContactPage'
                : id === 'gallery'
                  ? 'ImageGallery'
                  : list
                    ? 'CollectionPage'
                    : 'WebPage',
            name,
            description,
            url: origin + '/' + id,
            mainEntity: list,
            about: { '@id': person },
          },
        ]}
      />
      {srHeading && <h1 className="sr-only">{name}</h1>}
    </>
  );
}
