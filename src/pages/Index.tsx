import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, BriefcaseBusiness, GraduationCap, Layers3 } from "lucide-react";
import { Link } from "react-router-dom";
import HeroSlider from "@/components/HeroSlider";
import PageMeta from "@/components/PageMeta";

const highlights = [
  { icon: GraduationCap, label: "BSc (Hons) Business Intelligence & Data Analytics", value: "First Class Honours" },
  { icon: BriefcaseBusiness, label: "Transactional Banking Analytics", value: "FNB Botswana" },
  { icon: Layers3, label: "Digital products and software", value: "Co-founder, AutoBots Dev" },
];

const featured = [
  { title: "FNB Banking Analytics", category: "Business intelligence", status: "Professional experience", description: "Power BI reporting, SQL data work and reconciliation across transactional banking use cases.", tools: "Power BI · SQL · DAX", link: "/projects#fnb-banking" },
  { title: "Property Lynk", category: "Software product", status: "Available on Google Play", description: "A property management platform for landlords, tenants, managers and agents.", tools: "React Native · React · TypeScript", link: "/projects#property-lynk" },
  { title: "Botsogo", category: "Product innovation", status: "BDIH hackathon · Top 4", description: "A team-built healthcare concept for patient access, triage and clinic load monitoring.", tools: "Product design · AI concept · Analytics", link: "/projects#autobots-botsogo" },
];

const Index = () => (
  <div className="home-page pt-16">
    <PageMeta title="Business Intelligence, Data Analytics & Technology" description="Loago Junior Rantao is a First Class Honours Business Intelligence and Data Analytics graduate, technology entrepreneur and AutoBots Dev co-founder." path="/" />
    <section className="section-container home-hero" data-nav-hero>
      <motion.div className="home-hero__copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <span className="eyebrow">Business intelligence · Software · Product thinking</span>
        <h1>I turn data into <span className="gradient-text">decisions</span> and ideas into <span className="gradient-text">products.</span></h1>
        <p className="home-hero__lede">First Class Honours graduate in Business Intelligence and Data Analytics, technology entrepreneur and Co-Founder of AutoBots Dev. I combine analytical thinking and software development to solve practical business problems.</p>
        <div className="hero-actions">
          <Link to="/projects" className="button button--primary">Explore my work <ArrowRight size={16} /></Link>
          <Link to="/contact" className="button button--quiet">Let’s connect <ArrowUpRight size={16} /></Link>
        </div>
        <a className="hero-scroll" href="#highlights"><ArrowDown size={14} /> Gaborone, Botswana</a>
      </motion.div>
      <motion.div className="home-hero__visual" initial={{ opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .12 }}>
        <div className="hero-photo-frame"><HeroSlider /></div>
        <div className="hero-note"><span className="hero-note__mark">LR</span><div><strong>Analytics to action</strong><span>Building useful digital solutions</span></div></div>
      </motion.div>
    </section>

    <section id="highlights" className="section-container highlight-strip" aria-label="Professional highlights">
      {highlights.map(({ icon: Icon, label, value }, index) => (
        <motion.div key={value} className="highlight-item" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}>
          <Icon size={19} strokeWidth={1.7} />
          <div><strong>{value}</strong><span>{label}</span></div>
        </motion.div>
      ))}
    </section>

    <section className="section-container section-block section-rule">
      <div className="section-intro-grid">
        <div><span className="eyebrow">A practical mix</span><h2>Business context, analytical thinking, technical delivery.</h2></div>
        <div><p className="body-lede">My work sits between understanding a business question and building a useful answer—through clear reporting, reliable data and thoughtful digital products.</p><Link to="/about" className="text-link">More about me <ArrowRight size={15} /></Link></div>
      </div>
      <div className="practice-grid">
        <article><span className="practice-index">01</span><BarChart3 /><h3>Make data useful</h3><p>Turn operational data into dashboards, analysis and reporting that help teams see what is happening.</p></article>
        <article><span className="practice-index">02</span><Layers3 /><h3>Build practical products</h3><p>Work across requirements, databases and software to shape products around real user needs.</p></article>
        <article><span className="practice-index">03</span><BriefcaseBusiness /><h3>Understand the business</h3><p>Bring stakeholder context and process awareness into analytics and technology decisions.</p></article>
      </div>
    </section>

    <section className="section-container section-block section-rule">
      <div className="section-heading-row"><div><span className="eyebrow">Selected work</span><h2>Projects with a purpose.</h2><p className="body-copy">A selection of analytics work, digital products and innovation projects.</p></div><Link to="/projects" className="text-link">All projects <ArrowRight size={15} /></Link></div>
      <div className="featured-grid">
        {featured.map((project, i) => <motion.article key={project.title} className="featured-card" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
          <div className="featured-card__top"><span className="eyebrow">{project.category}</span><span className="status-label">{project.status}</span></div>
          <h3>{project.title}</h3><p>{project.description}</p><span className="tech-line">{project.tools}</span>
          <Link to={project.link} aria-label={`Read about ${project.title}`} className="featured-card__link">View case study <ArrowUpRight size={16} /></Link>
        </motion.article>)}
      </div>
    </section>

    <section className="section-container section-block section-rule">
      <div className="section-heading-row"><div><span className="eyebrow">Experience</span><h2>From banking analytics to building products.</h2></div><Link to="/experience" className="text-link">View experience <ArrowRight size={15} /></Link></div>
      <div className="experience-preview">
        <div><span className="timeline-dot" /><span className="eyebrow">2025 · FNB Botswana</span><h3>Graduate Data Analyst Intern · Transaction Banking</h3><p>Worked on dashboard development, SQL-based data preparation, transactional reporting and reconciliation.</p></div>
        <div><span className="timeline-dot" /><span className="eyebrow">Present · AutoBots Dev</span><h3>Co-founder · Product and technology</h3><p>Contributing to digital products and software projects, from business requirements through implementation.</p></div>
      </div>
    </section>

    <section className="section-container home-cta-wrap">
      <div className="home-cta"><span className="eyebrow">Work together</span><h2>Have a project, opportunity or idea in mind?</h2><p>Let’s talk about how data, software or a thoughtful digital product could help.</p><Link to="/contact" className="button button--light">Start a conversation <ArrowRight size={16} /></Link></div>
    </section>
  </div>
);

export default Index;
