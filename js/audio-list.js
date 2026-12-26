// Track list for audio.html. Playback happens in Winamp; the list only controls it
// and shows which track is playing.
(() => {
  const list = document.getElementById("audio-track-list");
  const rows = [];

  const PLAY_ICON =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>';
  const PAUSE_ICON =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';

  const SC_ICON =
    '<svg width="22" height="12" viewBox="0 0 44 24" fill="currentColor" aria-hidden="true">' +
    '<rect x="0" y="13" width="2" height="9" rx="1"/><rect x="4" y="10" width="2" height="12" rx="1"/>' +
    '<rect x="8" y="8" width="2" height="14" rx="1"/><rect x="12" y="6" width="2" height="16" rx="1"/>' +
    '<path d="M16 22V4.5a11 11 0 0 1 4.2-.8c5.7 0 10.4 4.2 11 9.6a6.2 6.2 0 0 1 2.5-.5 4.6 4.6 0 0 1 0 9.2z"/>' +
    "</svg>";

  let webamp = null;

  window.AUDIO_LISTS.forEach((group) => {
    const section = document.createElement("section");
    section.className = "audio-list";
    section.innerHTML = '<h2 class="audio-list-title">' + group.title + "</h2>";

    group.tracks.forEach((track, i) => {
      const num = String(i + 1).padStart(2, "0");
      const row = document.createElement("div");
      row.className = "audio-track";
      row.dataset.url = track.url;
      row.innerHTML =
        '<div class="audio-track-head">' +
          '<button class="audio-track-play" type="button" disabled aria-label="Play ' + track.title + '">' + PLAY_ICON + "</button>" +
          '<span class="audio-track-num">' + num + "</span>" +
          '<span class="audio-track-title">' + track.title + "</span>" +
          (track.soundcloud
            ? '<a class="audio-track-sc" href="' + track.soundcloud + '" target="_blank" rel="noopener" aria-label="' + track.title + ' on SoundCloud" title="SoundCloud">' + SC_ICON + "</a>"
            : "") +
          '<span class="audio-track-time">' + track.duration + "</span>" +
        "</div>" +
        // Own progress line, off because Winamp has its own seek bar:
        // '<div class="audio-track-progress" hidden><div class="audio-track-bar"></div></div>' +
        (track.description
          ? '<details class="description-details audio-track-details">' +
              '<summary class="description-summary">About</summary>' +
              '<p class="description-text">' + track.description + "</p>" +
            "</details>"
          : "");

      row.querySelector(".audio-track-play").addEventListener("click", () => toggle(row));

      rows.push(row);
      section.appendChild(row);
    });

    list.appendChild(section);
  });

  function setIcon(row, playing) {
    const btn = row.querySelector(".audio-track-play");
    btn.innerHTML = playing ? PAUSE_ICON : PLAY_ICON;
    btn.setAttribute("aria-label", (playing ? "Pause " : "Play ") + row.querySelector(".audio-track-title").textContent);
    row.classList.toggle("is-playing", playing);
  }

  // Read from Winamp's own state: onTrackDidChange reports null while paused.
  function currentUrl() {
    const { currentTrack } = webamp.store.getState().playlist;
    const track = webamp.getPlaylistTracks().find((t) => t.id === currentTrack);
    return track ? track.url : null;
  }

  function render() {
    const url = currentUrl();
    const status = webamp.getMediaStatus();
    rows.forEach((row) => {
      const isCurrent = row.dataset.url === url && status !== "STOPPED";
      const playing = isCurrent && status === "PLAYING";
      row.classList.toggle("is-current", isCurrent);
      if (row.classList.contains("is-playing") !== playing) setIcon(row, playing);
    });
  }

  function toggle(row) {
    if (row.classList.contains("is-playing")) {
      webamp.pause();
      return;
    }
    // Only when closed: reopening an open player restarts the song.
    if (webamp.getPlayerMediaStatus() === "CLOSED") webamp.reopen();
    if (row.dataset.url !== currentUrl()) {
      const index = webamp.getPlaylistTracks().findIndex((t) => t.url === row.dataset.url);
      if (index === -1) {
        // Track was removed from the Winamp playlist: add it back.
        const track = window.AUDIO_TRACKS[rows.indexOf(row)];
        webamp.appendTracks([
          { metaData: { artist: window.AUDIO_ARTIST, title: track.title }, url: track.url },
        ]);
      }
      webamp.setCurrentTrack(index === -1 ? webamp.getPlaylistTracks().length - 1 : index);
    }
    webamp.play();
  }

  window.audioList = {
    connect(player) {
      webamp = player;
      webamp.__onStateChange(render);
    },
    enable() {
      rows.forEach((row) => (row.querySelector(".audio-track-play").disabled = false));
    },
  };
})();
