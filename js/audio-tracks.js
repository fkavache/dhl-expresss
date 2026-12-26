// Audio tracks shown on audio.html.
// Add new tracks to one of the two lists below. Optional per track:
//   soundcloud: "https://..."  → shows a SoundCloud icon next to the track
//   description: "..."         → shows an expandable "About"
window.AUDIO_LISTS = [
  {
    title: "Tracks",
    tracks: [
      {
        title: "Prostitute #82",
        duration: "02:32",
        url: "https://pub-cfcdc3013eb946ad84cdeb07c6964878.r2.dev/webamp/DHL%E5%BF%AB%E9%80%92%20-%20Prostitute%20%2382.mp3",
        soundcloud: "https://soundcloud.com/dhl-expresss/prostitute-82",
        description:
          "This track is about a prostitute who can't remember her name, just the number 82.",
      },
      {
        title: "CHANEL BEBE",
        duration: "02:26",
        url: "https://pub-cfcdc3013eb946ad84cdeb07c6964878.r2.dev/webamp/DHL%E5%BF%AB%E9%80%92%20-%20Chanel%20Babe.mp3",
        soundcloud: "https://soundcloud.com/dhl-expresss/chanel-bebe",
        description:
          'CHANEL BEBE is about a world with no spectrum, only two poles: either you wear Chanel or you become a nun, voice: <a href="https://www.instagram.com/alisabolshiesiski/" target="_blank" rel="noopener">@alisabolshiesiski</a>.',
      },
      {
        title: "Ektachrome 01",
        duration: "01:16",
        url: "https://pub-cfcdc3013eb946ad84cdeb07c6964878.r2.dev/webamp/DHL%E5%BF%AB%E9%80%92%20-%20Ektachrome.wav",
        soundcloud: "https://on.soundcloud.com/B9XL80gI5Nn49i4tnl",
        description:
          'Mixed part of the narration from <a href="ektachrome.html">Ektachrome</a> for this 01:16 track.',
      },
    ],
  },
  {
    title: "Scores",
    tracks: [
      {
        title: "Ektachrome 02",
        duration: "03:35",
        url: "https://pub-cfcdc3013eb946ad84cdeb07c6964878.r2.dev/webamp/DHL%E5%BF%AB%E9%80%92%20-%20Ektachrome02.wav",
        description:
          'The original score for <a href="ektachrome.html">Ektachrome</a>, played in one take. It ended up being the final version.',
      },
      {
        title: "Eve Said No",
        duration: "03:50",
        url: "https://pub-cfcdc3013eb946ad84cdeb07c6964878.r2.dev/webamp/DHL%E5%BF%AB%E9%80%92%20-%20Eve%20Said%20No.mp3",
        description:
          'The original score for <a href="eve-said-no.html">Eve Said No</a>.',
      },
    ],
  },
];

// All tracks in page order, used for the Winamp playlist.
window.AUDIO_TRACKS = window.AUDIO_LISTS.flatMap((l) => l.tracks);

window.AUDIO_ARTIST = "DHL快递";
