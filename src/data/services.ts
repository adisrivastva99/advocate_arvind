export interface ServiceData {
  slug: string;
  icon: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  benefits: string[];
}

export const services: ServiceData[] = [
  {
    slug: "criminal-defense",
    icon: "ph-gavel",
    title: "Criminal Defence & Prosecution",
    shortDesc: "Expert representation in bail matters, trials, and appeals. Handling complex criminal proceedings with strategic precision.",
    longDesc: "When facing criminal charges, your freedom, reputation, and future are on the line. We provide aggressive and unyielding defense strategies from pre-arrest investigations through trial and appeals across the Civil Court of Motihari. Our priority is protecting your constitutional rights while delivering meticulous courtroom advocacy.",
    benefits: [
      "Anticipatory and Regular Bail Applications",
      "Defense against White-Collar Crimes & Frauds",
      "Trial Representation and Cross-Examination",
      "Quashing of FIRs and Criminal Revisions"
    ]
  },
  {
    slug: "corporate-law",
    icon: "ph-buildings",
    title: "Corporate Law",
    shortDesc: "Strategic legal counsel for startups and established enterprises. Mergers, Acquisitions, and regulatory compliance.",
    longDesc: "Navigating the complexities of business law requires precision and foresight. From nascent startups to established enterprises, we offer full-spectrum corporate legal advisory services designed to shield your business from liability, enforce compliance, and empower structural scaling.",
    benefits: [
      "Business Incorporation & Licensing",
      "Mergers, Acquisitions, and Joint Ventures",
      "Regulatory Compliance & Risk Audits",
      "Corporate Dispute Resolution & Arbitration"
    ]
  },
  {
    slug: "family-disputes",
    icon: "ph-users-three",
    title: "Family Disputes",
    shortDesc: "Compassionate handling of sensitive matters including divorce, child custody, and matrimonial settlements.",
    longDesc: "Family legal issues are inherently emotional and sensitive. We offer compassionate yet resolute representation in matrimonial disputes, ensuring your dignity and assets are secured. We prioritize mediation and out-of-court settlements where possible, but stand ready to aggressively litigate to protect your family's future.",
    benefits: [
      "Mutual and Contested Divorce Proceedings",
      "Child Custody and Guardianship Battles",
      "Alimony and Maintenance Claims",
      "Domestic Violence and Dowry Harassment Cases (498A)"
    ]
  },
  {
    slug: "property-litigation",
    icon: "ph-house-line",
    title: "Property Litigation",
    shortDesc: "Resolving land disputes, tenant-landlord conflicts, and real estate litigation with effective strategies.",
    longDesc: "Real estate and property disputes can severely stall investments and disrupt generations of wealth. Whether you are dealing with title challenges, partition suits, or complex landlord-tenant standoffs, we pursue efficient injunctions and definitive legal resolutions to assert your proprietary rights.",
    benefits: [
      "Title Disputes and Partition Suits",
      "Commercial and Residential Eviction Strategies",
      "Property Registration and Due Diligence",
      "RERA Complaints and Builder Disputes"
    ]
  },
  {
    slug: "contract-law",
    icon: "ph-file-text",
    title: "Contract Law",
    shortDesc: "Drafting, reviewing, and negotiating contracts to protect your interests and minimize future liabilities.",
    longDesc: "A legally sound contract is your first line of defense against future litigation. We draft ironclad agreements tailored to your exact operational mechanics, rigorously analyze third-party terms, and actively represent clients in breach of contract lawsuits to enforce damages or specific performance.",
    benefits: [
      "Drafting Standard Operating and Master Service Agreements",
      "Confidentiality (NDA) and Non-Compete Agreements",
      "Breach of Contract Litigation & Remedies",
      "Commercial Lease and Vendor Negotiations"
    ]
  },
  {
    slug: "cyber-crime",
    icon: "ph-shield-check",
    title: "Cyber Crime",
    shortDesc: "Defense against digital fraud, harassment, and online harassment cases in the evolving digital landscape.",
    longDesc: "As commercial and personal lives migrate entirely into the digital sphere, the nuance of cyber law becomes pivotal. We handle sophisticated technological cases encompassing financial phishing, identity theft, unauthorized data breaches, and digital defamation under the IT Act with state-of-the-art legal precedent.",
    benefits: [
      "Online Defamation and Cyber-Bullying Mitigation",
      "Representation in Financial Fraud & Phishing Schemes",
      "Data Privacy Breaches & Compliance Counseling",
      "IT Act Specific Corporate Defenses"
    ]
  }
];
