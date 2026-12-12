import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/lib/products";
import { whatsappUrl } from "@/lib/whatsapp";
import { Navbar, Footer, FloatingActions, AppVisual, SectionLabel } from "@/components/site";

export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  return <><Navbar/><main>
    <section className="product-detail-hero"><div className="shell detail-grid"><div><div className="eyebrow">{product.category}</div><h1>{product.name}</h1><p className="lead">{product.description} Launch cheaper, faster, and still professionally with a solution designed around your business.</p><div className="price-note"><span>Ready-made infrastructure</span><span>Fast deployment</span></div><div className="hero-actions"><a className="primary" href={whatsappUrl(`Hello FakultyNG, can you share more about the ${product.name}?`)}>Ask for more details ↗</a><Link className="secondary" href="/#products">View other products</Link></div></div><AppVisual label={product.name}/></div></section>
    <section className="detail-content"><div className="shell detail-layout"><div><SectionLabel>What you are getting</SectionLabel><div className="section-head"><h2>A clearer way to run and grow.</h2><p>{product.salesCopy}</p></div><div className="feature-list">{product.bullets.map((bullet, index) => <div key={bullet}><b>0{index + 1}</b>{bullet}</div>)}</div></div><div><SectionLabel>Why it works</SectionLabel><div className="section-head"><h2>Less stress. Better service. More confidence.</h2><p>Give your customers a polished experience while your team saves time on repetitive work, manual follow-ups and disconnected records.</p></div><div className="feature-list"><div><b>01</b>Professional customer experience from day one</div><div><b>02</b>Faster operations with a clear workflow</div><div><b>03</b>A foundation you can expand as demand grows</div></div><a className="primary" href={whatsappUrl(`I want to launch the ${product.name}. Please contact me.`)}>Contact to launch ↗</a></div></div></section>
    <section className="cta"><div className="shell cta-inner"><h2>Professional technology is closer than you think.</h2><a className="primary" href={whatsappUrl(`Hello FakultyNG, I am interested in the ${product.name}.`)}>Get started ↗</a></div></section>
  </main><Footer/><FloatingActions/></>;
}
