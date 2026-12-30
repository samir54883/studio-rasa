import Image from "next/image";
import { Mulish } from "next/font/google";
import styles from "./About.module.css";
import Footer from "@/components/Footer/Footer";

const mulish = Mulish({
  subsets: ["latin"],
  weight: "700",
  display: "swap",
});

const heroImage =
  "https://res.cloudinary.com/jeruqljl/image/upload/v1798582326/Sagar.jpg";

export default function About() {
  return (
    <>
      <section className={styles.hero} aria-label="About Studio Rasa">
        <Image
          src={heroImage}
          alt="Ar. Sagar, founder of Studio Rasa"
          fill
          priority
          unoptimized
          sizes="100vw"
          className={styles.heroImage}
        />

        <h1 className={styles.heroTitle}>About Us</h1>
      </section>

      <section className={styles.aboutSection}>
        <div className={styles.body}>
          <span
            className={`${mulish.className} ${styles.quoteOpen}`}
            aria-hidden="true"
          >
            “
          </span>

          <p>
            With a background in architecture and an evolving passion for
            filmmaking, my approach to visual storytelling is shaped by an
            understanding of space, perspective and human experience. I built
            Rasa on the belief that every space has a story beyond what meets
            the eye.
          </p>

          <p>
            What began as an interest in photography slowly drew me towards
            exploring the world behind a frame. As I steered my ways around the
            camera, I found myself drawn into capturing motions, which
            eventually led me to cinematography. And just like that, Studio
            Rasa was born.
          </p>

          <p>
            As the founder of Studio Rasa, I lead the creative direction and
            production of projects across architecture, hospitality and brands,
            creating films and photographs with a distinct visual identity.
          </p>

          <p className={styles.highlight}>
            I see every project as an opportunity to frame stories beyond the
            ordinary
          </p>

          <span
            className={`${mulish.className} ${styles.quoteClose}`}
            aria-hidden="true"
          >
            ”
          </span>
        </div>

        <p className={styles.signature}>
          <span className={styles.signatureName}>- Ar. Sagar</span>
          <span className={styles.signatureRole}>
            Filmmaker &amp; Photographer
          </span>
        </p>
      </section>

      <Footer />
    </>
  );
}