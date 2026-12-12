// Decision tables from story 52: an artist's albums newest first, the banner line and photo, and the photo credits.
import { describe, expect, it } from "vitest";
import { artistAlbums, artistImage, artistLine, creditText, photoCredits, sortByName, type Artist } from "@/lib/rules/artists";

const albums = [
  { id: "bends", artist: "Radiohead", releaseYear: 1995, coverUrl: "/bends" },
  { id: "rainbows", artist: "Radiohead", releaseYear: 2007, coverUrl: "/rainbows" },
  { id: "okc", artist: "Radiohead", releaseYear: 1997, coverUrl: "/okc" },
  { id: "ziggy", artist: "David Bowie", releaseYear: 1972, coverUrl: "/ziggy" },
  { id: "a", artist: "Twin", releaseYear: 2000, coverUrl: "/a" },
  { id: "b", artist: "Twin", releaseYear: 2000, coverUrl: "/b" },
  { id: "lower", artist: "radiohead", releaseYear: 2020, coverUrl: "/x" },
];

describe("artistAlbums", () => {
  it.each([
    ["Radiohead", ["rainbows", "okc", "bends"]], // newest first; exact name only
    ["David Bowie", ["ziggy"]],
    ["Twin", ["a", "b"]], // same year: the order they came in, as on the genre page
    ["Nobody", []],
  ])("%s → %j", (name, ids) => expect(artistAlbums(albums, name).map((a) => a.id)).toEqual(ids));
});

describe("artistLine", () => {
  it.each([
    ["Rock", 4, "Rock · 4 records"],
    ["Fado", 1, "Fado · 1 record"],
  ])("%s, %i → %s", (genre, n, line) => expect(artistLine(genre, n)).toBe(line));
});

const photo = { url: "/photo", author: "Yasuko Otani", licence: "CC BY-SA 4.0", licenceUrl: "https://lic", sourceUrl: "https://src" };

describe("artistImage", () => {
  it.each([
    ["own photo", photo, albums.slice(0, 3), "/photo"],
    ["no photo → newest album's cover", null, albums.slice(0, 3), "/rainbows"],
    ["no photo, no albums → none", null, [], null],
  ] as const)("%s", (_, p, list, url) => expect(artistImage(p, [...list])).toBe(url));
});

describe("photoCredits", () => {
  const artists: Artist[] = [
    { name: "Radiohead", slug: "radiohead", genre: "Rock", photo },
    { name: "AWOLNATION", slug: "awolnation", genre: "Electronic", photo: { ...photo, author: "G", licence: "Public domain", licenceUrl: null } },
    { name: "Amália Rodrigues", slug: "amalia-rodrigues", genre: "Fado", photo },
    { name: "No Photo", slug: "no-photo", genre: "Jazz", photo: null },
  ];

  it("one line per artist with a photo, alphabetical ignoring case and accents", () => {
    expect(photoCredits(artists).map((c) => c.artist)).toEqual(["Amália Rodrigues", "AWOLNATION", "Radiohead"]);
  });

  it("public domain has no licence link", () => {
    expect(photoCredits(artists)[1]).toMatchObject({ licence: "Public domain", licenceUrl: null });
  });

  it("the credit line says author, licence, Wikimedia Commons and cropped", () => {
    expect(creditText(photoCredits(artists)[2])).toBe("Radiohead: photo by Yasuko Otani, CC BY-SA 4.0, via Wikimedia Commons, cropped.");
  });
});

describe("sortByName", () => {
  it("ignores case and accents", () => {
    const names = ["Radiohead", "Björk", "AWOLNATION", "Amália Rodrigues", "Arctic Monkeys"].map((name) => ({ name }));
    expect(sortByName(names).map((n) => n.name)).toEqual(["Amália Rodrigues", "Arctic Monkeys", "AWOLNATION", "Björk", "Radiohead"]);
  });
});
