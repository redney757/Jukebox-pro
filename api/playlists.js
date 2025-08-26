import express from "express";
const router = express.Router();
export default router;
import requireUser from "#middleware/requireUser";

import {
  createPlaylist,
  getPlaylistById,
  getPlaylists,
} from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { getTracksByPlaylistId } from "#db/queries/tracks";
router.use(requireUser)
function ensureOwner(req, res, next) {
  if (req.playlist.user_id !== req.user.id) return res.status(403).send("Forbidden");
  next();
}
router
 router.route("/")
  .get(async (req, res, next) => {
    try {
      const all = await getPlaylists();
      res.send(all.filter(p => p.user_id === req.user.id));
    } catch (e) { next(e); }
  })
  .post(async (req, res, next) => {
    try {
      const { name, description } = req.body || {};
      if (!name || !description)
        return res.status(400).send("Request body requires: name, description");

      // IMPORTANT: associate the playlist with the authenticated user
      const playlist = await createPlaylist(req.user.id, name, description);
      res.status(201).send(playlist);
    } catch (e) { next(e); }
  });
router.param("id", async (req, res, next, id) => {
  const playlist = await getPlaylistById(id);
  if (!playlist) return res.status(404).send("Playlist not found.");

  req.playlist = playlist;
  next();
});

router.route("/:id").get(ensureOwner, (req, res) => {
  res.send(req.playlist);
});

router
  .route("/:id/tracks")
  .get(ensureOwner, async (req, res) => {
    const tracks = await getTracksByPlaylistId(req.playlist.id);
    res.send(tracks);
  })
  .post(ensureOwner, async (req, res) => {
    if (!req.body) return res.status(400).send("Request body is required.");

    const { trackId } = req.body;
    if (!trackId) return res.status(400).send("Request body requires: trackId");

    const playlistTrack = await createPlaylistTrack(req.playlist.id, trackId);
    res.status(201).send(playlistTrack);
  });
