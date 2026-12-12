// Decision tables from story 51: the order of the artists, the genre pills, the "[n] records" count, and the data test
// (every artist in 0018_artists.sql matches at least one album of supabase/seed.sql exactly).
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { artistsPanel, artistsWithoutAlbums } from "@/lib/rules/artistsPanel";
import type { Artist } from "@/lib/rules/artists";

// The seed's artists and albums, read from the files themselves so the test follows the data.
const migration = readFileSync("supabase/migrations/0018_artists.sql", "utf8");
const seed = readFileSync("supabase/seed.sql", "utf8");
const unquote = (s: string) => s.replace(/''/g, "'");
const seedArtists: Artist[] = [...migration.matchAll(/\('((?:[^']|'')+)', '([a-z0-9-]+)', '([^']+)',\s*'([^']+)'/g)].map((m) => ({
  name: unquote(m[1]),
  slug: m[2],
  genre: m[3],
  photo: { url: m[4], author: "a", licence: "l", licenceUrl: null, sourceUrl: "s" },
}));
const seedAlbums = [...seed.matchAll(/\('[0-9a-f-]{36}',\s*'((?:[^']|'')*)',\s*'((?:[^']|'')*)',\s*(\d{4}),\s*'([^']*)',\s*'[^']*'\)/g)].map((m) => ({
  title: unquote(m[1]),
  artist: unquote(m[2]),
  releaseYear: Number(m[3]),
  coverUrl: m[4],
}));

describe("data test: the seed", () => {
  it("has 11 artists and every name matches at least one album exactly", () => {
    expect(seedArtists).toHaveLength(11);
    expect(seedAlbums.length).toBeGreaterThan(30);
    expect(artistsWithoutAlbums(seedArtists, seedAlbums)).toEqual([]);
  });
});

describe("artistsPanel with the seed", () => {
  const panel = artistsPanel(seedArtists, seedAlbums);

  it("'11 artists · Illustrative data' and the pills All, Rock, Classical, Electronic, Jazz, Fado, Hip-hop", () => {
    expect(panel.countLine).toBe("11 artists · Illustrative data");
    expect(panel.pills).toEqual(["All", "Rock", "Classical", "Electronic", "Jazz", "Fado", "Hip-hop"]); // no Soul and funk: no artist
  });

  it("alphabetical, ignoring case and accents: Amália Rodrigues first, Radiohead last", () => {
    expect(panel.artists.map((a) => a.name)).toEqual([
      "Amália Rodrigues",
      "Arctic Monkeys",
      "AWOLNATION",
      "Björk",
      "David Bowie",
      "Kaleo",
      "Ludovico Einaudi",
      "Miles Davis",
      "Nas",
      "Pink Floyd",
      "Radiohead",
    ]);
  });

  it.each([
    ["Amália Rodrigues", "Fado · 1 record"],
    ["David Bowie", "Rock · 4 records"], // Let's Dance (Soul and funk) counts: it is his album
    ["Ludovico Einaudi", "Classical · 8 records"],
    ["Pink Floyd", "Rock · 4 records"],
  ])("%s → %s", (name, line) => expect(panel.artists.find((a) => a.name === name)?.line).toBe(line));

  it.each([
    ["Rock", ["Arctic Monkeys", "David Bowie", "Kaleo", "Pink Floyd", "Radiohead"]],
    ["Electronic", ["AWOLNATION", "Björk"]],
    ["Fado", ["Amália Rodrigues"]],
    ["Soul and funk", []],
  ])("pill %s → only %j; the count line keeps the total", (pill, names) => {
    const p = artistsPanel(seedArtists, seedAlbums, pill);
    expect(p.artists.map((a) => a.name)).toEqual(names);
    expect(p.countLine).toBe("11 artists · Illustrative data");
  });
});

describe("artistsPanel edge cases", () => {
  const albums = [
    { artist: "Solo", releaseYear: 1990, coverUrl: "/old" },
    { artist: "Solo", releaseYear: 2001, coverUrl: "/new" },
  ];
  const artist = (name: string, photo: Artist["photo"] = null): Artist => ({ name, slug: name.toLowerCase(), genre: "Jazz", photo });

  it("no photo → the cover of the newest album", () => {
    expect(artistsPanel([artist("Solo")], albums).artists[0].image).toBe("/new");
  });

  it("an artist whose name matches no album is not shown, and not counted", () => {
    const p = artistsPanel([artist("Solo"), artist("Ghost")], albums);
    expect(p.artists.map((a) => a.name)).toEqual(["Solo"]);
    expect(p.countLine).toBe("1 artist · Illustrative data");
    expect(artistsWithoutAlbums([artist("Solo"), artist("Ghost")], albums)).toEqual(["Ghost"]);
  });

  it("the name must match exactly: case counts", () => {
    expect(artistsPanel([artist("solo")], albums).artists).toEqual([]);
  });
});
