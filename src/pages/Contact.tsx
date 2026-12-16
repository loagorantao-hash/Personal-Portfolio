import { motion } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import PageMeta from "@/components/PageMeta";

const contacts = [
  { icon: Mail, label: "Email", value: "loagorantao@gmail.com", href: "mailto:loagorantao@gmail.com?subject=Portfolio%20enquiry" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/loago-rantao-190324257", href: "https://linkedin.com/in/loago-rantao-190324257/" },
  { icon: Github, label: "GitHub", value: "github.com/loagorantao-hash", href: "https://github.com/loagorantao-hash" },
  { icon: MessageCircle, label: "WhatsApp", value: "+267 7145 8185", href: "https://wa.me/26771458185" },
];

const Contact = () => (
  <div className="page-shell">
    <PageMeta title="Contact" description="Contact Loago Junior Rantao about business intelligence roles, software projects and AutoBots Dev partnerships." path="/contact" />
    <section className="section-container page-hero" data-nav-hero><span className="eyebrow">Contact</span><h1>Have a project, opportunity<br />or idea in mind?</h1><p>I’m open to conversations about business intelligence and analytics roles, digital products, software projects and partnerships in Botswana.</p></section>
    <section className="section-container contact-layout">
      <div className="contact-links">
        {contacts.map(({ icon: Icon, label, value, href }, index) => <motion.a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="contact-card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .06 }}>
          <span className="contact-card__icon"><Icon size={20} /></span><span className="contact-card__text"><strong>{label}</strong><span>{value}</span></span><ArrowUpRight size={16} className="contact-card__arrow" />
        </motion.a>)}
      </div>
      <aside className="contact-aside"><span className="eyebrow">Let’s talk about</span><h2>Good work starts with a clear conversation.</h2><ul><li>Business intelligence and data analytics opportunities</li><li>Dashboards, reporting and data workflow projects</li><li>Web and mobile product development with AutoBots Dev</li><li>Technology partnerships and digital solutions</li></ul><a href="/cv/Loago_Junior_Rantao_CV.pdf" download="Loago_Junior_Rantao_CV.pdf" className="button button--primary"><Download size={15} /> Download my CV</a></aside>
    </section>
  </div>
);

export default Contact;
