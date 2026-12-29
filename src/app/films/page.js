import { notFound } from "next/navigation";

import Navbar from "@/components/Navbar/Navbar";
import FilmProject from "@/components/FilmProject/FilmProject";

import { films, getFilmBySlug, getFilmStaticParams } from "@/data/films";

export function generateStaticParams() {
  return getFilmStaticParams();
}

export default async function FilmProjectPage({ params }) {
  const { slug } = await params;

  const film = getFilmBySlug(slug);

  if (!film) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main>
        <FilmProject film={film} />
      </main>
    </>
  );
}