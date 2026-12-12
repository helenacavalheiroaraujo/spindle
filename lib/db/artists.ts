// Artist reads (stories 51 and 52). Facts only: the rules in lib/rules/artists.ts decide.
import { db } from "./client";
import type { Artist } from "@/lib/rules/artists";

type Row = {
  name: string;
  slug: string;
  genre: string;
  photo_url: string | null;
  photo_author: string | null;
  photo_licence: string | null;
  photo_licence_url: string | null;
  photo_source_url: string | null;
};

const COLUMNS = "name, slug, genre, photo_url, photo_author, photo_licence, photo_licence_url, photo_source_url";

function toArtist(r: Row): Artist {
  return {
    name: r.name,
    slug: r.slug,
    genre: r.genre,
    photo:
      r.photo_url && r.photo_author && r.photo_licence && r.photo_source_url
        ? { url: r.photo_url, author: r.photo_author, licence: r.photo_licence, licenceUrl: r.photo_licence_url, sourceUrl: r.photo_source_url }
        : null,
  };
}

// Every artist (the Artists panel and the credits page).
export async function listArtists(): Promise<Artist[]> {
  const { data, error } = await db().from("artists").select(COLUMNS);
  if (error) throw error;
  return (data as Row[]).map(toArtist);
}

// One artist by the slug of their page, or null if there is none.
export async function getArtistBySlug(slug: string): Promise<Artist | null> {
  const { data, error } = await db().from("artists").select(COLUMNS).eq("slug", slug).maybeSingle();
  if (error) throw error;
  return data ? toArtist(data as Row) : null;
}
