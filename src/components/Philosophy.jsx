'use client';

import styles from './Philosophy.module.css';

export default function Philosophy() {
  return (
    <section className={styles.container} id="philosophy">
      <div className={styles.wrapper}>
        <h2 className={styles.heading}>
          We believe that comfort isn’t luxury, it’s essential. Our philosophy is simple.
        </h2>
        
        <p className={styles.paragraph}>
          Now’s the moment to recommit and re-establish your routines. Give yourself a head start 
          in the coming months with our top-tier Fitness Equipments are crafted to boost your 
          vitality, clarity, and Overall performance.
        </p>

        {/* Centered Downward Scroll Arrow Asset */}
        <div className={styles.arrowWrapper} aria-hidden="true">
          <span className={styles.downArrow}>↓</span>
        </div>
      </div>
    </section>
  );
}