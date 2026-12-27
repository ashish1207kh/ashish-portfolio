import { ImageResponse } from 'next/og';
import { pages, projects, type Section } from '../../seo';

export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() {
  return [...Object.keys(pages), ...projects.map(p => p.slug)].map(id => ({ id }));
}
export function GET(_: Request, { params: { id } }: { params: { id: string } }) {
  const project = projects.find(p => p.slug === id);
  const title = project?.title ?? (Object.prototype.hasOwnProperty.call(pages, id) ? pages[id as Section][0] : '');
  if (!title) return new Response(null, { status: 404 });
  return new ImageResponse(
    <div style={{display:'flex', flexDirection:'column', justifyContent:'space-between', height:'100%', width:'100%', background:'#071426', color:'white', padding:70, borderLeft:'22px solid #36e4ff'}}>
      <div style={{display:'flex',justifyContent:'space-between',color:'#36e4ff',fontSize:32}}>
        <span>ASHISH N</span><span>{project ? 'PROJECT ' + project.number : 'CHENNAI, INDIA'}</span>
      </div>
      <div style={{display:'flex',fontSize:title.length > 34 ? 72 : 86,letterSpacing:-3,lineHeight:1.1}}>{id === 'home' ? 'Cybersecurity Portfolio' : title}</div>
      <div style={{display:'flex',fontSize:30,color:'#a5c4df',borderTop:'2px solid #34516b',paddingTop:25}}>ashishcybersec.site</div>
    </div>, {width:1200,height:630});
}
