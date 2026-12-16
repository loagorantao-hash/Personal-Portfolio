import { motion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import PageMeta from "@/components/PageMeta";
import SectionHeading from "@/components/SectionHeading";

const roles = [
  {
    period: "Present",
    company: "AutoBots Dev",
    role: "Co-founder · Product and technology",
    intro: "Helping build a Botswana technology venture focused on practical digital solutions.",
    points: ["Contribute to websites, applications and business platforms.", "Work across requirements, product planning, development and testing.", "Explore analytics, automation and database-backed solutions for business needs."],
  },
  {
    period: "2025",
    company: "FNB Botswana",
    role: "Graduate Data Analyst Intern · Commercial / Transaction Banking",
    intro: "Supported transactional banking analytics and reporting across business data use cases.",
    points: ["Developed Power BI dashboards for cash, POS, eCommerce and digital banking reporting.", "Used SQL for data extraction, transformation, validation and reconciliation.", "Analysed transaction volumes, values, revenue and commissions for business reporting.", "Contributed to management reporting and reporting process improvements."],
  },
  {
    period: "2025",
    company: "FNB Botswana",
    role: "Transactional Banker · eWallet Pro Support",
    intro: "Supported digital banking operations and customer transaction queries.",
    points: ["Handled transaction-related queries and escalations.", "Validated transactions and supported reconciliation and issue investigation.", "Worked with product and technical teams on customer and system issues."],
  },
];

const Experience = () => (
  <div className="page-shell">
    <PageMeta title="Experience" description="Professional experience in transactional banking analytics, reporting and product development." path="/experience" />
    <section className="section-container page-hero" data-nav-hero><span className="eyebrow">Experience</span><h1>Work shaped by <span className="gradient-text">real problems.</span></h1><p>My professional path brings together business intelligence, banking operations and product development.</p></section>
    <section className="section-container section-block section-rule">
      <SectionHeading label="Professional journey" title="Roles and contribution" description="A summary of experience across banking and technology entrepreneurship." />
      <div className="timeline-list">
        {roles.map((item, index) => <motion.article key={`${item.company}-${item.role}`} className="timeline-card" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}>
          <div className="timeline-card__date">{item.period}</div><div className="timeline-card__body"><div className="timeline-card__heading"><div><span className="eyebrow">{item.company}</span><h2>{item.role}</h2></div><BriefcaseBusiness size={20} /></div><p className="body-lede">{item.intro}</p><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul></div>
        </motion.article>)}
      </div>
    </section>
    <section className="section-container section-block section-rule">
      <div className="education-panel"><GraduationCap size={24} /><div><span className="eyebrow">Education · July 2026</span><h2>BSc (Hons) Business Intelligence and Data Analytics</h2><p>First Class Honours · University of Sunderland (UK) and Botswana Accountancy College</p></div></div>
      <div className="skill-cloud"><span>Power BI</span><span>SQL / T-SQL</span><span>DAX</span><span>Power Query</span><span>Data modeling</span><span>ETL</span><span>Excel</span><span>Python</span><span>React</span><span>TypeScript</span></div>
      <Link to="/projects" className="text-link mt-8 inline-flex">Explore selected projects <ArrowRight size={15} /></Link>
    </section>
  </div>
);

export default Experience;
