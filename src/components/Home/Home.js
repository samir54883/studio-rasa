import Link from "next/link";
import Image from "next/image";

import styles from "./Home.module.css";
import Footer from "@/components/Footer/Footer";

const projects = [
  {
    id: 1,
    slug: "film-1",
    title: "Janki",
    subtitle: "RGP Design Studio",
    image:
      "https://res.cloudinary.com/jeruqljl/image/upload/v1796932962/home-01.jpg",
  },
  {
    id: 2,
    slug: "film-2",
    title: "SeaSky Villa",
    subtitle: "JMA Mumbai",
    image:
      "https://res.cloudinary.com/jeruqljl/image/upload/v1797248013/home-02.png",
  },
  {
    id: 3,
    slug: "film-3",
    title: "Prarthana School",
    titleBreak: true,
    subtitle: "Vivospace Architects",
    image:
      "https://res.cloudinary.com/jeruqljl/image/upload/v1796932990/home-03.jpg",
  },
  {
    id: 4,
    slug: "film-4",
    title: "Soham Residence",
    titleBreak: true,
    subtitle: "Vivospace Architects",
    image:
      "https://res.cloudinary.com/jeruqljl/image/upload/v1796932989/home-04.jpg",
  },
  {
    id: 5,
    slug: "film-5",
    title: "Tropical Retreat",
    titleBreak: true,
    subtitle: "S+a Collective",
    image:
      "https://res.cloudinary.com/jeruqljl/image/upload/v1796932981/home-05.jpg",
  },
  {
    id: 6,
    slug: "film-6",
    title: "Architha Aarna",
    titleBreak: true,
    subtitle: "Architha Developers",
    image:
      "https://res.cloudinary.com/jeruqljl/image/upload/v1797248014/home-06.png",
  },
  {
    id: 7,
    slug: "film-7",
    title: "The 'A' Villa",
    subtitle: "Studio Whitespace",
    image:
      "https://res.cloudinary.com/jeruqljl/image/upload/v1796932979/home-07.jpg",
  },
];

const heroVideoUrl =
  "https://player.mux.com/ikp00ynD6oR15By4GFrv00qzHP3JzbKal4gbqEvTJ00X3A?autoplay=muted&muted=true&loop=true&controls=false&poster=";

export default function Home() {
  return (
    <>
      <section
        className={styles.hero}
        aria-label="Studio Rasa cinematic showreel"
      >
        <iframe
          className={styles.heroVideo}
          src={heroVideoUrl}
          title="Studio Rasa cinematic showreel"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
        />
      </section>

      <section className={styles.about}>
        <div className={styles.mainContainer}>
          <h2 className={styles.sectionHeading}>About</h2>

          <div className={styles.aboutBody}>
            <p>
              Studio Rasa is a filmmaking and visual storytelling studio
              working where architecture, people, places and brands meet.
              Through films and photographs, we go beyond documentation,
              using light, movement and composition to reveal the
              character of a space and the experiences within it.
            </p>

            <p>
              From architectural films to brand campaigns, we are driven
              by stories worth telling. Every place and brand has a
              perspective worth discovering.
            </p>
          </div>

          <p className={styles.aboutHighlight}>
            We find it and frame it.
          </p>
        </div>
      </section>

      <section id="films" className={styles.films}>
        <div className={styles.mainContainer}>
          <h2 className={styles.sectionHeading}>Films</h2>

          <div className={styles.projectList}>
            {projects.map((project) => (
              <div className={styles.projectRow} key={project.id}>
                <div className={styles.projectLink}>
                  <div className={styles.projectInformation}>
                    <Link
                      href={`/films/${project.slug}`}
                      scroll={true}
                      className={styles.projectTextLink}
                      aria-label={`View ${project.title}`}
                    >
                      <h3 className={styles.projectTitle}>
                        {project.titleBreak ? (
                          <>
                            {project.title.split(" ")[0]}{" "}
                            <br className={styles.titleBreak} />
                            {project.title.split(" ").slice(1).join(" ")}
                          </>
                        ) : (
                          project.title
                        )}
                      </h3>
                      <p className={styles.projectSubtitle}>
                        {project.subtitle}
                      </p>
                    </Link>
                  </div>

                  <Link
                    href={`/films/${project.slug}`}
                    scroll={true}
                    className={styles.projectImageLink}
                    aria-label={`View ${project.title} images`}
                  >
                    <div className={styles.projectImage}>
                      <Image
                        src={project.image}
                        alt={`${project.title} - ${project.subtitle}`}
                        width={778}
                        height={438}
                        unoptimized
                        loading="lazy"
                        className={styles.image}
                      />
                    </div>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}