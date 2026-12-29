import styles from "./Footer.module.css";
import Image from "next/image";

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.container}>

        {/* =========================
            IMAGE + HEADING
        ========================= */}

        <div className={styles.hero}>

          <div className={styles.imagePlaceholder}>
  <Image
    src="https://res.cloudinary.com/jeruqljl/image/upload/v1798288573/IMG_7875.JPG.jpg"
    alt="Studio Rasa footer photograph"
    width={318}
    height={401}
    unoptimized
    loading="lazy"
    className={styles.footerImage}
  />
</div>

          <h2 className={styles.heading}>
            Let&apos;s
            <br />
            Create
            <br />
            Stories
          </h2>

        </div>

        {/* =========================
            CONTACT INFORMATION
        ========================= */}

        <div className={styles.contactGrid}>

          {/* PHONE */}

          <div className={styles.contactItem}>
            <h3>PHONE</h3>

            <a href="tel:+919164208221">
              +91 9164208221
            </a>
          </div>

          {/* INSTAGRAM */}

          <div className={styles.contactItem}>
            <h3>INSTAGRAM</h3>

            <a
              href="https://www.instagram.com/studio.rasa.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              studio.rasa.in
            </a>
          </div>

          {/* EMAIL */}

          <div className={styles.contactItem}>
            <h3>SEND AN EMAIL</h3>

            <a href="mailto:sagar.studiorasa@gmail.com">
              sagar.studiorasa@gmail.com
            </a>
          </div>

        </div>

        {/* =========================
            DIVIDER
        ========================= */}

        <div className={styles.divider} />

        {/* =========================
            CREDITS
        ========================= */}

        <p className={styles.credits}>
          Website curated by @sam &amp; @ishika
        </p>

      </div>
    </footer>
  );
}