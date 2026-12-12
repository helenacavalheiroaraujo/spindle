-- Stories 51 and 52 · Artists. Described in docs/database.md.
-- One row per artist: the name (as written in albums.artist), the slug of the artist page, the genre (set by hand,
-- owner's choice 12 Dec 2026) and one photo from Wikimedia Commons with its credit (docs/artist-photo-credits.md).
-- Linked to the albums by name: albums.artist = artists.name. No foreign key: albums.artist is free text.
create table artists (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (name <> ''),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  genre text not null check (genre in ('Rock', 'Jazz', 'Soul and funk', 'Fado', 'Electronic', 'Hip-hop', 'Classical')),
  -- The photo and its credit: all empty (no photo, the page shows the newest album's cover) or all filled
  -- except the licence link (public domain has none).
  photo_url text,
  photo_author text,
  photo_licence text,
  photo_licence_url text,
  photo_source_url text,
  check (
    (photo_url is null and photo_author is null and photo_licence is null and photo_licence_url is null and photo_source_url is null)
    or (photo_url is not null and photo_author is not null and photo_licence is not null and photo_source_url is not null)
  )
);

-- Read only through lib/db/ with the server key: RLS on, no public policies.
alter table artists enable row level security;

-- The 11 artists of the seed (illustrative data). Photos: docs/artist-photo-credits.md.
insert into artists (name, slug, genre, photo_url, photo_author, photo_licence, photo_licence_url, photo_source_url) values
  ('Amália Rodrigues', 'amalia-rodrigues', 'Fado',
   'https://commons.wikimedia.org/wiki/Special:FilePath/Amalia_Rodrigues%2C_Bestanddeelnr_922-1813_%28cropped%29.jpg?width=300',
   'Anefo', 'CC0', 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
   'https://commons.wikimedia.org/wiki/File:Amalia_Rodrigues,_Bestanddeelnr_922-1813_(cropped).jpg'),
  ('Arctic Monkeys', 'arctic-monkeys', 'Rock',
   'https://commons.wikimedia.org/wiki/Special:FilePath/Alex_Turner_of_the_Arctic_Monkeys.jpg?width=300',
   'Sxanthony', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0',
   'https://commons.wikimedia.org/wiki/File:Alex_Turner_of_the_Arctic_Monkeys.jpg'),
  ('AWOLNATION', 'awolnation', 'Electronic',
   'https://commons.wikimedia.org/wiki/Special:FilePath/Awolnation_at_Spangdahlem_Air_Base_9180205_%28Aaron_Bruno%29.jpg?width=300',
   'Gretchen McCarty, U.S. Air Force', 'Public domain', null,
   'https://commons.wikimedia.org/wiki/File:Awolnation_at_Spangdahlem_Air_Base_9180205_(Aaron_Bruno).jpg'),
  ('Björk', 'bjork', 'Electronic',
   'https://commons.wikimedia.org/wiki/Special:FilePath/Bj%C3%B6rk_and_the_Swan_Dress.jpg?width=300',
   'Cristiano Del Riccio', 'CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0',
   'https://commons.wikimedia.org/wiki/File:Bj%C3%B6rk_and_the_Swan_Dress.jpg'),
  ('David Bowie', 'david-bowie', 'Rock',
   'https://commons.wikimedia.org/wiki/Special:FilePath/David_Bowie_%28135687113%29_%28cropped%29.jpeg?width=300',
   'Roger Woolman', 'CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0',
   'https://commons.wikimedia.org/wiki/File:David_Bowie_(135687113)_(cropped).jpeg'),
  ('Kaleo', 'kaleo', 'Rock',
   'https://commons.wikimedia.org/wiki/Special:FilePath/20180603_N%C3%BCrnberg_Rock_im_Park_Kaleo_0171.jpg?width=300',
   'Markus Felix, PushingPixels', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0',
   'https://commons.wikimedia.org/wiki/File:20180603_N%C3%BCrnberg_Rock_im_Park_Kaleo_0171.jpg'),
  ('Ludovico Einaudi', 'ludovico-einaudi', 'Classical',
   'https://commons.wikimedia.org/wiki/Special:FilePath/Ludovico_Einaudi_in_Tehran_10.jpg?width=300',
   'Meghdad Madadi', 'CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0',
   'https://commons.wikimedia.org/wiki/File:Ludovico_Einaudi_in_Tehran_10.jpg'),
  ('Miles Davis', 'miles-davis', 'Jazz',
   'https://commons.wikimedia.org/wiki/Special:FilePath/Miles_Davis_Press_Photo.jpg?width=300',
   'Tempo Press', 'Public domain', null,
   'https://commons.wikimedia.org/wiki/File:Miles_Davis_Press_Photo.jpg'),
  ('Nas', 'nas', 'Hip-hop',
   'https://commons.wikimedia.org/wiki/Special:FilePath/Nas-04.jpg?width=300',
   'Mikamote', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0',
   'https://commons.wikimedia.org/wiki/File:Nas-04.jpg'),
  ('Pink Floyd', 'pink-floyd', 'Rock',
   'https://commons.wikimedia.org/wiki/Special:FilePath/Pink_Floyd_1967_with_Syd_Barrett_%28higher_quality%29.jpg?width=300',
   'Hit Parader magazine (retouched by Dcameron814)', 'Public domain', null,
   'https://commons.wikimedia.org/wiki/File:Pink_Floyd_1967_with_Syd_Barrett_(higher_quality).jpg'),
  ('Radiohead', 'radiohead', 'Rock',
   'https://commons.wikimedia.org/wiki/Special:FilePath/Thom_Yorke_%282013%29.jpg?width=300',
   'Yasuko Otani', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0',
   'https://commons.wikimedia.org/wiki/File:Thom_Yorke_(2013).jpg');
