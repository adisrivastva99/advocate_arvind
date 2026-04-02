"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 400], [0.15, 0]);
  const bgY = useTransform(scrollY, [0, 400], [0, 100]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.2 }
    }
  };

  const floatingBadgeVariants = {
    hidden: { opacity: 0, x: 20, y: 10 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    },
    hover: {
      y: -5,
      transition: { duration: 0.4, ease: "easeInOut" as const }
    }
  };

  return (
    <section id="home" className="hero section" style={{ position: "relative", overflow: "hidden" }}>
      <motion.div
        style={{
          position: "absolute",
          top: "-50px", left: 0, right: 0, bottom: "-150px",
          zIndex: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1589391886645-d51941baf7fb?q=80&w=2000&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: bgOpacity,
          y: bgY,
          pointerEvents: "none"
        }}
      />
      <div className="container hero-grid" style={{ position: "relative", zIndex: 1 }}>
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span className="badge" variants={itemVariants}>
            <i className="ph-fill ph-check-circle"></i> Available for New Cases
          </motion.span>

          <motion.h1 className="hero-title" variants={itemVariants}>
            Defending Your <br />
            Rights with <br />
            <span className="text-accent">Integrity</span> & <br />
            Precision.
          </motion.h1>

          <motion.p className="hero-subtitle" variants={itemVariants}>
            Senior Criminal Advocate at the Civil Court of Motihari with over 30 years of dedicated service. Providing expert legal representation in Criminal Defense, Corporate Litigation, and Civil Disputes.
          </motion.p>

          <motion.div className="hero-cta" variants={itemVariants}>
            <a href="/consultation" className="btn btn-primary">Paid Consultation</a>
            <a href="#results" className="btn btn-outline">View Case Results</a>
          </motion.div>

          <motion.div className="trust-indicator" variants={itemVariants}>
            <div className="avatar-group">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=e6e6e6" alt="Client 1" />
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&backgroundColor=c0aede" alt="Client 2" />
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jocelyn&backgroundColor=d1d4f9" alt="Client 3" />
            </div>
            <div className="trust-text">
              <div className="stars">
                <i className="ph-fill ph-star"></i>
                <i className="ph-fill ph-star"></i>
                <i className="ph-fill ph-star"></i>
                <i className="ph-fill ph-star"></i>
                <i className="ph-fill ph-star"></i>
              </div>
              <span>Trusted by 500+ clients</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-image-wrapper"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="hero-image-bg"></div>
          <img src="/images/advocate_portrait.png" alt="Advocate Arvind Kumar" className="hero-image" />

          <motion.div
            className="floating-badge"
            variants={floatingBadgeVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
          >
            <div className="badge-icon">
              <i className="ph-fill ph-scales"></i>
            </div>
            <div className="badge-content">
              <strong>Bar Council of Bihar</strong>
              <span>Registered Member</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
