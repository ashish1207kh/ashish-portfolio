import PortfolioHome from '@/components/PortfolioHome';
import { origin, person, Schema } from './seo';

export default function Home() {
  return <>
    <link rel="preload" href="/frames/head/001.jpg" as="fetch" crossOrigin="anonymous" />
    <Schema graph={[{ '@type': 'ProfilePage', url: origin + '/', mainEntity: { '@id': person },
      isPartOf: { '@id': origin + '/#site' } }]} />
    <noscript><style>{`.boot-screen {display:none!important}`}</style></noscript>
    <PortfolioHome />
  </>;
}
