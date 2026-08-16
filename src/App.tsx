import {
  ArrowDown, ArrowRight, Award, BadgeCheck, BarChart3, BookOpen, BriefcaseBusiness,
  CheckCircle2, Cloud, Code2, Database, Download, ExternalLink, Github, GraduationCap,
  Layers3, Linkedin, Mail, MapPin, Menu, MessageSquareText, Network, Send, ServerCog,
  ShieldCheck, Sparkles, Workflow, X, Zap
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import { FormEvent, useEffect, useState } from 'react';

const assetUrl = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;

const careerProjects = [
  {
    period: '2025 - Present', title: 'ADX Centralized Monitoring Platform', category: 'Observability & FinOps',
    summary: 'Architected a centralized observability and FinOps platform that consolidates operational telemetry, job health, resource utilization, and cloud cost across Azure, Databricks, Snowflake, ADF, and Airflow. Bronze, Silver, and reporting layers feed optimized KQL functions and materialized views for near-real-time operational decisions.',
    metrics: ['120s to 3-5s dashboards', '12 TB data estate', '~1,000 consumers', '20 ADF + 30 Databricks jobs'],
    stack: ['Azure Data Explorer', 'KQL', 'Event Hub', 'Azure Monitor', 'Grafana'], icon: BarChart3
  },
  {
    period: '2023 - 2025', title: 'Data One Lakehouse', category: 'Enterprise Lakehouse',
    summary: 'Led delivery of a reusable, governed Azure lakehouse that reduced downstream analytical dependency on SAP HANA. Resilient ADF ingestion, layered Databricks processing, traceable reprocessing, and API-led access made curated enterprise datasets easier to consume and operate.',
    metrics: ['Landing to interface layers', 'Resilient reprocessing', 'Governed API access'],
    stack: ['SAP HANA', 'ADF', 'ADLS Gen2', 'Databricks', 'PySpark', 'FastAPI'], icon: Layers3
  },
  {
    period: '2023', title: 'Foresight', category: 'AI Forecasting Platform',
    summary: 'Modernized legacy R and notebook-based demand forecasting by moving scalable data preparation, feature engineering, and time-series transformations to Databricks. The automated workflow produced reliable model-ready datasets with less recurring manual intervention.',
    metrics: ['15% faster processing', '20+ hours saved monthly'],
    stack: ['Azure Databricks', 'Python', 'Feature Engineering', 'Time Series'], icon: Workflow
  },
  {
    period: '2022', title: 'AIA Marketing Intelligence', category: 'Pharma Intelligence',
    summary: 'Integrated structured and unstructured pharma data into a centralized intelligence platform. Python services, Aurora PostgreSQL, and TF-IDF/LDA retrieval improved content discovery, stakeholder mapping, and the relevance of insight delivered to business teams.',
    metrics: ['40% higher relevance', '20% faster backend', '20% engagement uplift'],
    stack: ['AWS Aurora', 'PostgreSQL', 'Python', 'Flask', 'TF-IDF', 'LDA'], icon: Sparkles
  },
  {
    period: '2021 - 2022', title: 'Automated Scouting Tool', category: 'Consumer Health',
    summary: 'Designed a cloud-native scouting application that brought healthcare datasets into one searchable experience. Cognitive search, personalized dashboards, and FastAPI/Flask services helped users discover relevant intelligence faster through an API-first architecture.',
    metrics: ['30% faster API response', 'Personalized discovery'],
    stack: ['FastAPI', 'Flask', 'REST APIs', 'Cognitive Search'], icon: Network
  }
];

const labs = [
  {
    title: 'Windchill ChangeGraph 360', label: 'PLM CHANGE INTELLIGENCE',
    copy: 'Connects engineering changes, affected parts, BOM paths, ERP alignment, cycle time, and data quality into one explainable decision surface.',
    highlights: ['143,977 explainable impact paths', '72 synthetic engineering changes', 'PLM-ERP exception control', 'Six data-quality controls'],
    stack: ['Python', 'Streamlit', 'Medallion pipeline', 'Docker'], href: 'https://github.com/anauhwar/windchill-changegraph-360', accent: 'violet'
  },
  {
    title: 'Windchill BOMGraph Accelerator', label: 'CONFIGURATION-AWARE BOM TRAVERSAL',
    copy: 'Precomputes Windchill-style BOM reachability so where-used, hierarchy, and configuration-aware traversal remain fast at enterprise depth.',
    highlights: ['Precomputed reachability index', 'FastAPI service layer', 'Recursive SQL benchmark', 'Synthetic aerospace BOM'],
    stack: ['FastAPI', 'PostgreSQL', 'Python', 'Streamlit', 'Docker'], href: 'https://github.com/anauhwar/windchill-bomgraph-accelerator', accent: 'cyan'
  },
  {
    title: 'MedTech ReleaseGraph', label: 'REGULATED RELEASE INTELLIGENCE',
    copy: 'Connects product structures, requirements, risks, verification, regulatory evidence, ERP materials, manufacturing lots, and quality events into an explainable configuration-specific release decision.',
    highlights: ['12 governed configurations', '1,992 test executions', '1,108 ontology objects', 'Ready / conditional / blocked decisions'],
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'React Flow', 'Docker'], href: 'https://github.com/anauhwar/medtech-releasegraph', accent: 'coral'
  },
  {
    title: 'AeroTwin Recovery', label: 'AIRCRAFT DISRUPTION DIGITAL TWIN',
    copy: 'Traces supplier, inventory, production, delivery, fleet, maintenance, quality, and engineering-change disruption across aircraft configurations, then ranks explainable recovery options and accountable actions.',
    highlights: ['894 ontology objects', '4,501 cross-system links', '32 recovery scenarios', '96 accountable recovery actions'],
    stack: ['Vue 3', 'FastAPI', 'PostgreSQL', 'ECharts', 'Cytoscape', 'Docker'], href: 'https://github.com/anauhwar/aerotwin-recovery', accent: 'amber'
  }
];

const expertise = [
  { icon: Cloud, title: 'Cloud & Integration', items: ['Microsoft Azure', 'AWS', 'ADLS Gen2', 'Event Hub', 'Azure Functions', 'APIM'] },
  { icon: Database, title: 'Data Platforms', items: ['Azure Databricks', 'Azure Data Factory', 'ADX', 'Synapse', 'Snowflake', 'SAP HANA'] },
  { icon: Code2, title: 'Engineering', items: ['Python', 'PySpark', 'SQL', 'KQL', 'PostgreSQL', 'FastAPI'] },
  { icon: ServerCog, title: 'Architecture & DevOps', items: ['Lakehouse', 'Medallion', 'CI/CD', 'Azure DevOps', 'RBAC', 'Bicep'] }
];

const certifications = [
  { issuer: 'Databricks', title: 'Data Engineer Professional', level: 'Professional', icon: Database, tone: 'coral' },
  { issuer: 'Databricks', title: 'Generative AI Engineer Associate', level: 'Associate', icon: Sparkles, tone: 'coral' },
  { issuer: 'Databricks', title: 'Data Engineer Associate', level: 'Associate', icon: Database, tone: 'coral' },
  { issuer: 'Microsoft', title: 'Azure Data Engineer Associate', level: 'Associate', icon: Cloud, tone: 'blue' },
  { issuer: 'Microsoft', title: 'Fabric Analytics Engineer Associate', level: 'Associate', icon: BarChart3, tone: 'blue' },
  { issuer: 'Microsoft', title: 'Azure Administrator Associate', level: 'Associate', icon: ServerCog, tone: 'blue' },
  { issuer: 'Microsoft', title: 'Power BI Data Analyst Associate', level: 'Associate', icon: BarChart3, tone: 'blue' },
  { issuer: 'Microsoft', title: 'Azure Fundamentals', level: 'Fundamentals', icon: Cloud, tone: 'blue' },
  { issuer: 'Additional', title: 'Lean Six Sigma Green Belt', level: 'Process Excellence', icon: ShieldCheck, tone: 'green' },
  { issuer: 'Additional', title: 'Scrum Fundamentals Certified', level: 'Agile Delivery', icon: BadgeCheck, tone: 'violet' }
];

function OrbitHero() {
  const orbit = [
    { icon: Cloud, label: 'Azure', pos: 'one' }, { icon: Database, label: 'Lakehouse', pos: 'two' },
    { icon: Workflow, label: 'Pipelines', pos: 'three' }, { icon: BarChart3, label: 'Analytics', pos: 'four' },
    { icon: Code2, label: 'PySpark', pos: 'five' }, { icon: Network, label: 'APIs', pos: 'six' }
  ];
  return <div className="orbit-stage" aria-label="Akash surrounded by cloud data engineering capabilities">
    <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="avatar-glow"/>
    <motion.div className="avatar-frame" initial={{ scale: .88, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: .7 }}>
      <img src={assetUrl('akash-avatar.png')} alt="Illustrated portrait of Akash Nauhwar" />
      <div className="avatar-status"><span/>Available for senior roles</div>
    </motion.div>
    {orbit.map(({icon:Icon,label,pos},i)=><motion.div key={label} className={`orbit-chip ${pos}`} initial={{opacity:0,scale:.7}} animate={{opacity:1,scale:1,y:[0,-7,0]}} transition={{opacity:{delay:.35+i*.06},scale:{delay:.35+i*.06},y:{duration:2.8+i*.2,repeat:Infinity,ease:'easeInOut'}}}><Icon/><span>{label}</span></motion.div>)}
    <div className="data-pulse pulse-1"/><div className="data-pulse pulse-2"/><div className="data-pulse pulse-3"/>
  </div>;
}

function ScrollAtmosphere(){
  const {scrollYProgress}=useScroll();
  const orbOneY=useTransform(scrollYProgress,[0,1],[120,-980]);
  const orbTwoY=useTransform(scrollYProgress,[0,1],[-180,760]);
  const orbThreeY=useTransform(scrollYProgress,[0,1],[380,-520]);
  const rotate=useTransform(scrollYProgress,[0,1],[0,240]);
  return <div className="scroll-atmosphere" aria-hidden="true">
    <motion.i className="ambient-orb orb-one" style={{y:orbOneY,rotate}}/>
    <motion.i className="ambient-orb orb-two" style={{y:orbTwoY,rotate}}/>
    <motion.i className="ambient-orb orb-three" style={{y:orbThreeY}}/>
    <div className="scroll-rail"><span>SCROLL</span><i><motion.b style={{scaleY:scrollYProgress}}/></i><span>EXPLORE</span></div>
  </div>
}

function ContactModal({close}:{close:()=>void}) {
  const [state,setState]=useState<'idle'|'sending'|'sent'|'error'>('idle');
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); setState('sending');
    const form=e.currentTarget; const payload=new FormData(form);
    try { const res=await fetch('https://formsubmit.co/ajax/akash.nauhwar@outlook.com',{method:'POST',body:payload,headers:{Accept:'application/json'}}); if(!res.ok) throw new Error(); setState('sent'); form.reset(); }
    catch { setState('error'); }
  }
  return <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget)close()}}>
    <motion.div className="contact-modal" initial={{opacity:0,y:30,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20}}>
      <button className="modal-close" onClick={close} aria-label="Close contact form"><X/></button>
      <span className="eyebrow">START A CONVERSATION</span><h2>Tell me what you're<br/>trying to build.</h2>
      {state==='sent'?<div className="success-state"><div className="thank-you-stage"><motion.div className="thank-you-emoji" animate={{y:[0,-12,0],rotate:[0,-8,8,0],scale:[1,1.08,1]}} transition={{duration:1.5,repeat:Infinity,ease:'easeInOut'}}>🙌</motion.div><motion.span className="heart h1" animate={{y:[4,-34],x:[0,-12],opacity:[0,1,0],scale:[.7,1.15]}} transition={{duration:1.7,repeat:Infinity}}>♥</motion.span><motion.span className="heart h2" animate={{y:[8,-40],x:[0,15],opacity:[0,1,0],scale:[.6,1]}} transition={{duration:1.9,repeat:Infinity,delay:.35}}>♥</motion.span><motion.span className="spark s1" animate={{rotate:[0,180],scale:[0,1,0]}} transition={{duration:1.6,repeat:Infinity}}>✦</motion.span></div><CheckCircle2/><h3>Thank you!</h3><p>Your message is on its way. I’ll reply to the email address you provided.</p><button className="button solid" onClick={close}>Close</button></div>:
      <form onSubmit={submit}>
        <input type="hidden" name="_subject" value="New portfolio enquiry"/><input type="hidden" name="_template" value="table"/><input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{display:'none'}}/>
        <div className="form-row"><label>Your name<input required name="name" placeholder="Jane Smith"/></label><label>Work email<input required type="email" name="email" placeholder="jane@company.com"/></label></div>
        <label>Company / context<input name="company" placeholder="Company, project, or opportunity"/></label>
        <label>How can I help?<textarea required name="message" rows={5} placeholder="Tell me about the platform, role, or data challenge..."/></label>
        <div className="form-foot"><small>Your details are used only to reply to this enquiry.</small><button className="button solid" disabled={state==='sending'}>{state==='sending'?'Sending...':<>Send message <Send/></>}</button></div>
        {state==='error'&&<p className="form-error">The message could not be sent. Please email me directly at akash.nauhwar@outlook.com.</p>}
      </form>}
    </motion.div>
  </motion.div>;
}

export default function App(){
  const [menu,setMenu]=useState(false); const [contact,setContact]=useState(false);
  const {scrollYProgress}=useScroll(); const scaleX=useSpring(scrollYProgress,{stiffness:100,damping:30});
  useEffect(()=>{
    const selectors=['.section-kicker','.section-heading','.story-grid > div','.experience-banner','.lab-card','.expertise-grid article','.cert-heading','.education-grid article','.final-cta > *'];
    const elements=Array.from(document.querySelectorAll<HTMLElement>(selectors.join(',')));
    elements.forEach((element,index)=>{
      element.classList.add('scroll-reveal');
      element.classList.add(index%3===0?'reveal-left':index%3===1?'reveal-up':'reveal-right');
      element.style.setProperty('--reveal-delay',`${(index%4)*75}ms`);
    });
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('is-visible',entry.isIntersecting)),{threshold:.12,rootMargin:'-4% 0px -8% 0px'});
    elements.forEach(element=>observer.observe(element));
    return()=>observer.disconnect();
  },[]);
  return <div className="site"><motion.div className="scroll-progress" style={{scaleX}}/><ScrollAtmosphere/>
    <header className="topbar"><a href="#home" className="logo"><span>AN</span><div><b>Akash Nauhwar</b><small>Cloud & Data Engineer</small></div></a><nav className={menu?'open':''}>{[['Story','story'],['Experience','experience'],['Projects','projects'],['Expertise','expertise']].map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setMenu(false)}>{label}</a>)}</nav><div className="header-actions"><a className="resume-link" href={assetUrl('Akash-Nauhwar-Senior-Data-Engineer-Resume.pdf')} download><Download/> Resume</a><button className="talk-link" onClick={()=>setContact(true)}>Let's talk <ArrowRight/></button></div><button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></header>
    <main>
      <section id="home" className="hero-v2"><div className="hero-content"><motion.div className="hero-badge" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><span/><b>Senior Cloud & Data Engineer</b><i>Pune, India</i></motion.div><motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.08}}>Building the data<br/>platforms behind<br/><em>better decisions.</em></motion.h1><motion.p initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.16}}>I lead enterprise data engineering from architecture to production - connecting cloud platforms, trusted pipelines, real-time intelligence, observability, and cost control.</motion.p><div className="hero-cta"><button className="button solid" onClick={()=>setContact(true)}><MessageSquareText/> Start a conversation</button><a className="button outline" href="#projects">See my work <ArrowDown/></a></div><div className="trust-row"><span><b>9+</b> years engineering</span><span><b>12 TB</b> platform scale</span><span><b>~1K</b> consumers served</span><span><b>10</b> certifications</span></div></div><OrbitHero/></section>
      <section id="story" className="story section-wrap"><div className="section-kicker"><span>01</span> MY STORY</div><div className="story-grid"><div><h2>From backend engineering<br/>to <em>platform leadership.</em></h2><p className="lead">I have spent my career turning fragmented enterprise data into dependable products that teams can operate, govern, and trust.</p></div><div className="story-copy"><p>At TCS, I provide hands-on technical direction across ingestion, transformation, observability, APIs, governance, and production operations. My role sits where architecture, engineering delivery, and stakeholder outcomes meet.</p><p>I work primarily across Azure Data Factory, Databricks, PySpark, ADLS Gen2, Azure Data Explorer, SQL, and API-led integration - with practical experience spanning Azure, AWS, SAP HANA, Snowflake, forecasting, NLP, and FinOps.</p><div className="recognition"><Award/><span><b>Contextual Master & On-the-Spot Awards</b><small>Recognized for exceptional project contributions at TCS</small></span></div></div></div></section>
      <section id="experience" className="experience section-wrap"><div className="section-kicker"><span>02</span> CAREER JOURNEY</div><div className="section-heading"><div><h2>Enterprise systems.<br/><em>Measured outcomes.</em></h2></div><p>One continuous journey at Tata Consultancy Services, evolving from data engineering delivery into senior platform design and technical leadership.</p></div><div className="experience-banner"><div className="company-mark">TCS</div><div><b>Tata Consultancy Services</b><span>Senior Data Engineer / Cloud Engineer · Feb 2017 - Present</span></div><div className="tenure">9+ years</div></div><div className="timeline">{careerProjects.map((p,i)=>{const Icon=p.icon;return <motion.article className="timeline-item" key={p.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}}><div className="timeline-rail"><span>0{i+1}</span><i/></div><div className="timeline-main"><div className="project-meta"><span>{p.period}</span><small>{p.category}</small></div><h3>{p.title}</h3><p>{p.summary}</p><div className="metric-row">{p.metrics.map(m=><span key={m}><Zap/>{m}</span>)}</div><div className="tech-row">{p.stack.map(t=><span key={t}>{t}</span>)}</div></div><div className="project-icon"><Icon/></div></motion.article>})}</div></section>
      <section id="projects" className="labs section-wrap"><div className="section-kicker"><span>03</span> FEATURED ENGINEERING LABS</div><div className="section-heading"><h2>Portfolio projects built<br/>like <em>real initiatives.</em></h2><p>Four end-to-end platforms using synthetic Windchill-style data to solve PLM performance, regulated-release, digital-thread, and operational-recovery problems.</p></div><div className="lab-grid">{labs.map((p,i)=><motion.article className={`lab-card ${p.accent}`} key={p.title} whileHover={{y:-6}}><div className="lab-top"><span>0{i+1}</span><a href={p.href} target="_blank" rel="noreferrer" aria-label={`View ${p.title} on GitHub`}><Github/><ExternalLink/></a></div><small>{p.label}</small><h3>{p.title}</h3><p>{p.copy}</p><div className="lab-highlights">{p.highlights.map(h=><span key={h}><CheckCircle2/>{h}</span>)}</div><div className="tech-row">{p.stack.map(t=><span key={t}>{t}</span>)}</div><a className="case-link" href={p.href} target="_blank" rel="noreferrer">Explore repository <ArrowRight/></a></motion.article>)}</div></section>
      <section id="expertise" className="expertise section-wrap">
        <div className="section-kicker"><span>04</span> TECHNICAL EXPERTISE</div>
        <div className="section-heading"><h2>A full-stack view of<br/><em>the data lifecycle.</em></h2><p>Architecture, implementation, production support, governance, and stakeholder delivery - not just isolated technology knowledge.</p></div>
        <div className="expertise-grid">{expertise.map(({icon:Icon,title,items},i)=><motion.article key={title} whileHover={{y:-7,boxShadow:'0 22px 55px rgba(56,103,244,.15)'}}><div className="expertise-icon"><Icon/></div><span>0{i+1}</span><h3>{title}</h3><div>{items.map(x=><small key={x}>{x}</small>)}</div></motion.article>)}</div>
        <div className="cert-heading"><div><span className="eyebrow">VERIFIED LEARNING</span><h3>Certifications</h3></div><p>Professional credentials across modern data engineering, analytics, cloud administration, GenAI, and delivery excellence.</p></div>
        <div className="cert-grid">{certifications.map(({issuer,title,level,icon:Icon,tone},i)=><motion.article className={`cert-card ${tone}`} key={title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{delay:(i%5)*.05}} whileHover={{y:-6}}><div className="cert-icon"><Icon/></div><div><small>{issuer}</small><h4>{title}</h4><span>{level}</span></div><BadgeCheck className="cert-check"/></motion.article>)}</div>
      </section>
      <section className="education section-wrap"><div className="section-kicker"><span>05</span> EDUCATION & LEADERSHIP</div><div className="education-grid"><article><GraduationCap/><span>2019 - 2021</span><h3>MBA in Business Analytics</h3><p>AIMS - Unique Institute of Management, Pune</p><b>80.6%</b></article><article><BookOpen/><span>2013 - 2016</span><h3>B.Sc. Information Technology</h3><p>Pillai College of Arts, Commerce & Science</p><b>77.3%</b></article><article className="leadership-card"><BriefcaseBusiness/><span>BEYOND ENGINEERING</span><h3>Leadership with discipline</h3><p>Lean Six Sigma Green Belt · Scrum Fundamentals · Rotaract Club Service Director · NCC 'C' Certificate</p></article></div></section>
      <section className="final-cta section-wrap"><div className="cta-orbit"><Mail/></div><span className="eyebrow">LET'S BUILD SOMETHING USEFUL</span><h2>Need a cloud data engineer<br/>who sees the <em>whole system?</em></h2><p>Tell me about the role, platform, or engineering challenge. You can message me without leaving this page.</p><div><button className="button solid" onClick={()=>setContact(true)}><MessageSquareText/> Write a message</button><a className="button outline" href={assetUrl('Akash-Nauhwar-Senior-Data-Engineer-Resume.pdf')} download><Download/> Download resume</a></div><div className="direct-contact"><a href="mailto:akash.nauhwar@outlook.com"><Mail/>akash.nauhwar@outlook.com</a><span><MapPin/>Pune, India</span></div></section>
    </main>
    <footer><div className="logo"><span>AN</span><div><b>Akash Nauhwar</b><small>Senior Cloud & Data Engineer</small></div></div><p>Designing scalable, observable, and governed data platforms.</p><div><a href="https://linkedin.com/in/akash-nauhwar" target="_blank" rel="noreferrer"><Linkedin/></a><a href="https://github.com/anauhwar" target="_blank" rel="noreferrer"><Github/></a></div></footer>
    <AnimatePresence>{contact&&<ContactModal close={()=>setContact(false)}/>}</AnimatePresence>
  </div>;
}
