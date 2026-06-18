'use client';

import styles from './Categories.module.css';

export default function Categories() {
  const dataset = [
    {
      id: 1,
      type: "content",
      title: "Doom bells",
      description: "Now's the moment to recommit and re-establish your routines. Give yourself a head start in the coming months with our top-tier Fitness Equipments are crafted to boost your vitality, clarity, and Overall performance.",
      bgImg: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600"
    },
    {
      id: 2,
      type: "image-only",
      alt: "Rope battle fitness training workout",
      bgImg: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600"
    },
    {
      id: 3,
      type: "image-only",
      alt: "Iron weight plates stacked on bar",
      bgImg: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600"
    },
    {
      id: 4,
      type: "content",
      title: "Thread Mill",
      description: "Now's the moment to recommit and re-establish your routines. Give yourself a head start in the coming months with our top-tier Fitness Equipments are crafted to boost your vitality, clarity, and Overall performance.",
      bgImg: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600"
    }
  ];

  return (
    <section className={styles.section} id="categories">
      <div className={styles.bentoContainer}>
        <div className={styles.bentoGrid}>
          {dataset.map((card) => {
            if (card.type === "content") {
              return (
                <div 
                  key={card.id} 
                  className={`${styles.card} ${styles.contentCard}`}
                  style={{ backgroundImage: `url(${card.bgImg})` }}
                >
                  <div className={styles.frostedOverlay}>
                    <h3 className={styles.cardTitle}>{card.title}</h3>
                    <p className={styles.cardText}>{card.description}</p>
                    
                    {/* Centered Button Wrapper */}
                    <div className={styles.btnWrapper}>
                      <button className={styles.actionBtn} aria-label={`Explore ${card.title}`}>
                        <span className={styles.arrowIcon}>➔</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div 
                key={card.id} 
                className={`${styles.card} ${styles.imageCard}`}
                style={{ backgroundImage: `url(${card.bgImg})` }}
                role="img"
                aria-label={card.alt}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}