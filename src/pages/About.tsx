import { motion } from "framer-motion";
import { ArrowRight, Compass, GraduationCap, Lightbulb, Target } from "lucide-react";
import { Link } from "react-router-dom";
import PageMeta from "@/components/PageMeta";
import aboutImage from "@/assets/loago-about.jpeg";
import casualImage from "@/assets/loago-casual.jpeg";

const About = () => (
  <div className="page-shell">
    <PageMeta title="About" description="Meet Loago Junior Rantao: a Business Intelligence and Data Analytics graduate, technology entrepreneur and AutoBots Dev co-founder." path="/about" />
    <section className="section-container page-hero" data-nav-hero><span className="eyebrow">About</span><h1>Curious about the problem.<br /><span className="gradient-text">Focused on what works.</span></h1><p>I work across analytics, software and product development, with a practical interest in how technology can improve the way businesses operate.</p></section>

    <section className="section-container about-intro">
      <motion.div className="about-images" initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <img className="about-image-main" src={aboutImage} alt="Loago Junior Rantao" loading="lazy" />
        <img className="about-image-secondary" src={casualImage} alt="Loago Junior Rantao outside of work" loading="lazy" />
        <span className="image-caption">Gaborone, Botswana</span>
      </motion.div>
      <motion.div className="about-copy" initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: .08 }}>
        <span className="eyebrow">My background</span><h2>Data, technology and business belong in the same conversation.</h2>
        <p>I graduated with First Class Honours in Business Intelligence and Data Analytics. My academic work gave me a foundation in data modeling, database design, enterprise BI, data warehousing and predictive analytics.</p>
        <p>At FNB Botswana, I gained experience supporting transactional banking operations and analytics. I worked with data extraction, reporting, validation and reconciliation, and helped turn business questions into dashboards and analysis.</p>
        <p>Alongside that work, I co-founded AutoBots Dev, where I contribute to digital products and software projects. Moving between analysis and product work helps me consider both what the data says and what a useful solution needs to do.</p>
        <Link to="/experience" className="text-link">View my experience <ArrowRight size={15} /></Link>
      </motion.div>
    </section>

    <section className="section-container section-block section-rule">
      <div className="section-heading-row"><div><span className="eyebrow">Working philosophy</span><h2>How I approach a problem.</h2></div><p className="body-lede">Start with context, check the evidence, then build something people can use.</p></div>
      <div className="practice-grid">
        <article><span className="practice-index">01</span><Compass /><h3>Understand the context</h3><p>Learn how the process works and what decisions people need to make before choosing a technical approach.</p></article>
        <article><span className="practice-index">02</span><Target /><h3>Validate the details</h3><p>Check definitions, data quality and assumptions so the analysis is clear and dependable.</p></article>
        <article><span className="practice-index">03</span><Lightbulb /><h3>Deliver a useful answer</h3><p>Make the result understandable, practical and suitable for the people who will use it.</p></article>
      </div>
    </section>

    <section className="section-container section-block section-rule">
      <div className="education-panel"><GraduationCap size={24} /><div><span className="eyebrow">Academic background</span><h2>BSc (Hons) Business Intelligence and Data Analytics</h2><p>First Class Honours · University of Sunderland (UK) and Botswana Accountancy College · Awarded July 2026</p></div></div>
      <div className="section-heading-row about-bottom"><div><span className="eyebrow">Technical interests</span><h2>Tools for analysis and delivery.</h2></div></div>
      <div className="skill-cloud"><span>Power BI</span><span>SQL / T-SQL</span><span>DAX</span><span>Power Query</span><span>Data modeling</span><span>ETL</span><span>Excel</span><span>Python</span><span>React</span><span>TypeScript</span><span>Product development</span><span>Automation</span></div>
    </section>
  </div>
);

export default About;
