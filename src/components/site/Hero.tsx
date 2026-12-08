import {ArrowRight,Compass} from "lucide-react";
import manufacturingAsset from "@/assets/industry-manufacturing.webp.asset.json";
import ecommerceAsset from "@/assets/industry-ecommerce.webp.asset.json";
import localAsset from "@/assets/industry-local.webp.asset.json";
import {Cta} from "./Cta";
import {INQUIRY_PATH} from "./constants";

const manufacturing = manufacturingAsset.url;
const ecommerce = ecommerceAsset.url;
const local = localAsset.url;
export function Hero(){return <section className="relative overflow-hidden border-b border-hairline bg-background"><div className="container-page grid gap-14 py-16 sm:py-20 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-16 lg:py-28"><div>
<p className="eyebrow">A more thoughtful approach to business growth</p><h1 className="mt-6 max-w-3xl text-[2.75rem] leading-[1.04] font-semibold tracking-[-0.045em] text-foreground sm:text-[3.5rem] lg:text-[4.2rem]">Find what's holding your business back.<span className="mt-2 block text-primary">Build what moves it forward.</span></h1>
<p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">From your website and marketplaces to customer acquisition and digital operations, we identify what's limiting progress and help address it through strategy, technology and execution.</p>
<div className="mt-9 flex flex-col gap-3 sm:flex-row"><Cta href={INQUIRY_PATH} size="lg">Start a Growth Conversation <ArrowRight className="h-4 w-4"/></Cta><Cta href="/services" variant="outline" size="lg"><Compass className="h-4 w-4"/> Explore What We Do</Cta></div>
<p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">No predetermined packages. No unnecessary solutions. Just a clear understanding of what your business needs.</p>
<div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-hairline pt-5 text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase"><span>E-commerce</span><span>Manufacturers</span><span>Local businesses</span></div></div>
<div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none"><div className="overflow-hidden rounded-[2rem] border border-hairline bg-surface shadow-lift"><img src={manufacturing} alt="Industrial manufacturing floor with rows of machinery" className="aspect-[5/4] w-full object-cover" width={1024} height={820}/><div className="border-t border-hairline bg-card px-6 py-5"><p className="text-xs font-semibold tracking-[0.15em] text-primary uppercase">Understand → Diagnose → Prioritise</p><p className="mt-2 text-sm text-muted-foreground">Commercial context comes before choosing tactics.</p></div></div>
<div className="absolute -bottom-8 -left-3 hidden w-[38%] overflow-hidden rounded-2xl border-[5px] border-background shadow-lift sm:block lg:-left-9"><img src={ecommerce} alt="E-commerce packaging and products arranged for an online retail display" className="aspect-[4/3] w-full object-cover" loading="lazy"/></div><div className="absolute -right-4 top-[8%] hidden w-[29%] overflow-hidden rounded-2xl border-[5px] border-background shadow-lift sm:block lg:-right-8"><img src={local} alt="Local business interior with a front counter" className="aspect-[4/5] w-full object-cover" loading="lazy"/></div></div></div></section>;}
