-- Real album covers for the albums that had the placeholder image, so Spindle's pages and OnPlan
-- (GET /api/v1/versions/{id}) show the record. Covers from coverartarchive.org, like the first ten albums.
-- Data only; safe to run again (only a placeholder is replaced).

update albums set cover_url = 'https://coverartarchive.org/release-group/d492a648-5b0f-36ca-9109-b9ef01098507/front-500'
  where id = '10000000-0000-0000-0000-000000000011' and cover_url = '/photos/cover.svg';  -- Eden Roc
update albums set cover_url = 'https://coverartarchive.org/release-group/6f927452-06ad-3389-ac49-796d612e4a70/front-500'
  where id = '10000000-0000-0000-0000-000000000012' and cover_url = '/photos/cover.svg';  -- I Giorni
update albums set cover_url = 'https://coverartarchive.org/release-group/4f804d9d-5d8e-3658-b8c7-3d0023c7964e/front-500'
  where id = '10000000-0000-0000-0000-000000000013' and cover_url = '/photos/cover.svg';  -- Una Mattina
update albums set cover_url = 'https://coverartarchive.org/release-group/39f2c673-1387-4272-9db9-5f19d48e47cb/front-500'
  where id = '10000000-0000-0000-0000-000000000014' and cover_url = '/photos/cover.svg';  -- Divenire
update albums set cover_url = 'https://coverartarchive.org/release-group/9aab2893-561d-482c-a15e-bfda53960226/front-500'
  where id = '10000000-0000-0000-0000-000000000015' and cover_url = '/photos/cover.svg';  -- In A Time Lapse
update albums set cover_url = 'https://coverartarchive.org/release-group/01bd093a-ec94-49b7-b227-7a4e12d0382b/front-500'
  where id = '10000000-0000-0000-0000-000000000016' and cover_url = '/photos/cover.svg';  -- Elements
update albums set cover_url = 'https://coverartarchive.org/release-group/5b84ee45-4c9f-48e8-bb2b-13eadabaf784/front-500'
  where id = '10000000-0000-0000-0000-000000000017' and cover_url = '/photos/cover.svg';  -- Seven Days Walking
update albums set cover_url = 'https://coverartarchive.org/release-group/0a39c1a1-e927-4b14-893c-863d8390b9b0/front-500'
  where id = '10000000-0000-0000-0000-000000000018' and cover_url = '/photos/cover.svg';  -- Underwater
update albums set cover_url = 'https://coverartarchive.org/release-group/6a78e50c-5321-42db-b4d0-8d8198372f67/front-500'
  where id = '10000000-0000-0000-0000-000000000019' and cover_url = '/photos/cover.svg';  -- Kaleo
update albums set cover_url = 'https://coverartarchive.org/release-group/6e65ab09-d837-43d4-a541-b93f5f8b2672/front-500'
  where id = '10000000-0000-0000-0000-000000000020' and cover_url = '/photos/cover.svg';  -- A/B
update albums set cover_url = 'https://coverartarchive.org/release-group/dcdfedbf-2054-4a05-84b6-1fce70097962/front-500'
  where id = '10000000-0000-0000-0000-000000000021' and cover_url = '/photos/cover.svg';  -- Surface Sounds
update albums set cover_url = 'https://coverartarchive.org/release-group/8782a0ee-4e6c-494b-994f-32f74f556681/front-500'
  where id = '10000000-0000-0000-0000-000000000022' and cover_url = '/photos/cover.svg';  -- Mixed Emotions
update albums set cover_url = 'https://coverartarchive.org/release-group/f2026101-945b-3d05-9ef4-aa718fc3feef/front-500'
  where id = '10000000-0000-0000-0000-000000000023' and cover_url = '/photos/cover.svg';  -- The Wall
update albums set cover_url = 'https://coverartarchive.org/release-group/1a272023-10d3-38ee-bab3-317b55fcc21d/front-500'
  where id = '10000000-0000-0000-0000-000000000024' and cover_url = '/photos/cover.svg';  -- Wish You Were Here
update albums set cover_url = 'https://coverartarchive.org/release-group/20c77fb4-1c9f-33c8-9d7e-c4977f11e847/front-500'
  where id = '10000000-0000-0000-0000-000000000025' and cover_url = '/photos/cover.svg';  -- Animals
update albums set cover_url = 'https://coverartarchive.org/release-group/6c9c4985-3628-3070-b956-b538f30c9bea/front-500'
  where id = '10000000-0000-0000-0000-000000000026' and cover_url = '/photos/cover.svg';  -- Whatever People Say I Am, That's What I'm Not
update albums set cover_url = 'https://coverartarchive.org/release-group/f113fa38-7908-3ec9-8145-d2455e78a8b2/front-500'
  where id = '10000000-0000-0000-0000-000000000027' and cover_url = '/photos/cover.svg';  -- Favourite Worst Nightmare
update albums set cover_url = 'https://coverartarchive.org/release-group/a348ba2f-f8b3-4686-b928-e63d8d94d543/front-500'
  where id = '10000000-0000-0000-0000-000000000028' and cover_url = '/photos/cover.svg';  -- AM
update albums set cover_url = 'https://coverartarchive.org/release-group/97ee3a0f-183b-4830-aa5c-45507a084d37/front-500'
  where id = '10000000-0000-0000-0000-000000000029' and cover_url = '/photos/cover.svg';  -- Tranquility Base Hotel & Casino
update albums set cover_url = 'https://coverartarchive.org/release-group/b8048f24-c026-3398-b23a-b5e50716cbc7/front-500'
  where id = '10000000-0000-0000-0000-000000000030' and cover_url = '/photos/cover.svg';  -- The Bends
update albums set cover_url = 'https://coverartarchive.org/release-group/e75c0549-ad55-39e3-8025-c72c5d4a3c5d/front-500'
  where id = '10000000-0000-0000-0000-000000000032' and cover_url = '/photos/cover.svg';  -- Kid A
update albums set cover_url = 'https://coverartarchive.org/release-group/6e335887-60ba-38f0-95af-fae7774336bf/front-500'
  where id = '10000000-0000-0000-0000-000000000033' and cover_url = '/photos/cover.svg';  -- In Rainbows
