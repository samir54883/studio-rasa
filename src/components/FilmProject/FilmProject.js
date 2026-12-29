import Link from "next/link";
import Image from "next/image";
import styles from "./FilmProject.module.css";
import Footer from "@/components/Footer/Footer";
import { getNextFilm } from "@/data/films";

const basePath = "/studio-rasa";

export default function FilmProject({ film }) {
  const nextFilm = getNextFilm(film.slug);

  const galleryImages = Array.isArray(film.images)
    ? film.images.filter(Boolean)
    : [];

  const description = Array.isArray(film.description)
    ? film.description
    : film.description
      ? [film.description]
      : [];

  return (
    <>
      <section
        className={styles.hero}
        aria-label={`${film.title} project film`}
      >
        {film.videoUrl ? (
          <iframe
  className={styles.heroVideo}
  src={film.videoUrl}
  title={`${film.title} cinematic film`}
  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
  allowFullScreen
  referrerPolicy="strict-origin-when-cross-origin"
  tabIndex={-1}
/>
        ) : film.coverImage ? (
          <Image
            src={film.coverImage}
            alt={`${film.title} project cover`}
            fill
            priority
            unoptimized
            sizes="100vw"
            className={styles.heroCover}
          />
        ) : (
          <div className={styles.heroPlaceholder}>
            PROJECT VIDEO
          </div>
        )}
      </section>

      <section className={styles.projectSection}>
        <div className={styles.mainContainer}>
          <div className={styles.projectGrid}>
            <aside className={styles.projectSidebar}>
              <h1 className={styles.projectTitle}>
                {film.title}
              </h1>

              <div className={styles.sidebarLine} />

              {film.studio && (
                <p className={styles.studio}>
                  {film.studio}
                </p>
              )}

              <div className={styles.sidebarLine} />

              {film.location && (
                <p className={styles.location}>
                  Location: {film.location}
                </p>
              )}

              <div className={styles.sidebarLine} />

              {film.additionalCredit && (
                <>
                  <p className={styles.studio}>
                    {film.additionalCredit}
                  </p>

                  <div className={styles.sidebarLine} />
                </>
              )}
            </aside>

            <div className={styles.projectContent}>
              {film.headline && (
                <h2 className={styles.headline}>
                  {film.headline}
                </h2>
              )}

              <div className={styles.description}>
                {description.map((paragraph, index) => (
                  <p key={index}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {nextFilm && (
                <Link
                  href={`/films/${nextFilm.slug}`}
                  className={styles.nextProject}
                  aria-label={`View next project: ${nextFilm.title}`}
                >
                  <div className={styles.nextImages}>
                    <div className={styles.nextImageBack}>
                      {film.coverImage && (
                        <Image
                          src={film.coverImage}
                          alt=""
                          fill
                          unoptimized
                          sizes="(max-width: 480px) 160px, 300px"
                        />
                      )}
                    </div>

                    <div className={styles.nextImageFront}>
                      {nextFilm.coverImage && (
                        <Image
                          src={nextFilm.coverImage}
                          alt={nextFilm.title}
                          fill
                          unoptimized
                          sizes="(max-width: 480px) 160px, 300px"
                        />
                      )}
                    </div>
                  </div>

                  <div className={styles.nextText}>
                    <Image
                      src={`${basePath}/logo/arrow-up-right.svg`}
                      alt=""
                      width={32}
                      height={30}
                      unoptimized
                      aria-hidden="true"
                      className={styles.nextArrow}
                    />

                    <span>
                      Next
                      <br />
                      Project
                    </span>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {galleryImages.length > 0 && (
        <section className={styles.gallerySection}>
          <div className={styles.galleryContainer}>
            <div className={styles.galleryGrid}>
              {galleryImages.map((image, index) => (
                <div
                  className={styles.galleryItem}
                  key={`${film.slug}-${index}`}
                >
                  <Image
                    src={image}
                    alt={`${film.title} photograph ${index + 1}`}
                    fill
                    unoptimized
                    loading="lazy"
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                    className={styles.galleryImage}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}