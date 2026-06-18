'use client';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <div className={styles.logo}>
          <img src="/emera_blacklogo 2.png" alt="Emera Fit 360 Logo" />
        </div>

        <button 
          className={styles.menuToggle} 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.bar} ${isOpen ? styles.open1 : ''}`}></span>
          <span className={`${styles.bar} ${isOpen ? styles.open2 : ''}`}></span>
          <span className={`${styles.bar} ${isOpen ? styles.open3 : ''}`}></span>
        </button>

        <ul className={`${styles.navLinks} ${isOpen ? styles.activeLinks : ''}`}>
          <li><a href="#shop">Shop</a></li>
          <li>
            <a href="#categories" className={styles.dropdownTrigger}>
              Categories <span className={styles.arrow}>⌃</span>
            </a>
          </li>
          <li><a href="#contact">Contact Us</a></li>
        </ul>

        <div className={styles.navIcons}>
          <button className={styles.iconBtn} aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </button>
          <button className={styles.cartBtn} aria-label="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
          </button>
        </div>
      </div>
    </nav>
  );
}