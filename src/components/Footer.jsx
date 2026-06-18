'use client';

import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Dark Newsletter Banner Card */}
      <div className={styles.newsletterCard}>
        <h2 className={styles.title}>Ready to feel your best?</h2>
        <p className={styles.subtitle}>
          Start your wellness journey today with Wellvia's natural health products — formulated to support your body from the inside out.
        </p>
        
        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your Email" 
            className={styles.inputField} 
            required 
          />
          <button type="submit" className={styles.submitBtn}>
            Shop Now ➔
          </button>
        </form>
      </div>

      {/* Center Row Navigation Links */}
      <div className={styles.linksGrid}>
        <a href="#shop" className={styles.navLink}>Shop</a>
        <a href="#contact" className={styles.navLink}>Contact Us</a>
        <a href="#faqs" className={styles.navLink}>FAQ’s</a>
        <a href="#privacy" className={styles.navLink}>Privacy Policy</a>
        <a href="#terms" className={styles.navLink}>Terms & Conditions</a>
      </div>

      {/* Bottom Metadata & Logo Row */}
      <div className={styles.bottomRow}>
        <p className={styles.copyright}>2026 Emera Fit 360 | All rights reserved.</p>
        
        <div className={styles.metaAndLogo}>
          <div className={styles.metaLinks}>
            <a href="#about">About Us</a>
            <span className={styles.divider}>|</span>
            <a href="#emera-health" target="_blank" rel="noopener noreferrer">Emera Health ↗</a>
            <span className={styles.divider}>|</span>
            <a href="#ig" target="_blank" rel="noopener noreferrer">IG ↗</a>
          </div>
          
          <div className={styles.miniLogo}>
           <img src="/emera_blacklogo 2.png" alt="Emera Fit 360 Logo" />
          </div>
        </div>
      </div>
    </footer>
  );
}