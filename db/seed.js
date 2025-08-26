import db from "#db/client";
import { faker } from "@faker-js/faker";

import { createPlaylist } from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { createTrack } from "#db/queries/tracks";
import { createUsers } from "./queries/users.js";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  for (let i = 1; i <= 15; i++) {
    const username = faker.internet.username();
    const password = faker.internet.password();
    console.log(`Username: ${username}`);
    console.log(`Password: ${password}`);
    await createUsers({ username, password });
  }

  for (let i = 1; i <= 200; i++) {
    const ownerId = i === 1 ? 1 : i === 2 ? 2 : Number(Math.floor(Math.random() * 15) + 1);
    await createPlaylist(ownerId, "Playlist " + i, "lorem ipsum playlist description");
    await createTrack("Track " + i, i * 50000);
  }

  for (let i = 1; i <= 150; i++) {
    const playlistId = i <= 5 ? 1 : i <= 10 ? 2 : 1 + Math.floor(i / 2);
    await createPlaylistTrack(playlistId, i);
  }
}
