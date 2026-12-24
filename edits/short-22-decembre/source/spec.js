// Short: "<one-line promise>". All times are SOURCE seconds (read them from files/words.md).
// Parameters: references/scene-library.md. Delete what you don't use.
// Pace (speed, tighten), caption look, music bpm and mix come from source/style.json (the creator style snapshot
// written by `init`). Set a key here only to override it for this one short.
window.SPEC = {
  title: 'Calendrier de l avent, 22 décembre',
  media: {
    ov: { src: 'assets/overlay.mov', width: 1080, alpha: true },
  },
  cam: { crop: [120, 260, 1700, 3022], eyes: [780, 928] },
  grade: false,
  cut: [],
  tighten: { tail: 9, lead: 1, sentence: 9, comma: 9, word: 9 },                                                // [[a, b]] retakes / dead air to drop

  // seam fixed by the creator style (layout.seam): the camera card never resizes. Only 1920 (paper alone) or 0 (full camera) when its notes allow it
  layout: { keys: [[0, 0]] },
  zoom: { keys: [[0, 1], [8.1, 1.1, 400], [11.7, 1, 400], [16.45, 1.08, 400], [21.15, 1, 400], [25.2, 1.12, 400]] },

  actors: [
    // { id: 'demo', media: 'demo', offset: 0, from: 0.5, to: 6, pre: .45,
    //   keys: [[0.5, [60, 250, 960]]], labelKeys: [[0.5, 'Label']], dot: 'blue' },
  ],

  scenes: [
    { type: 'overlay', layer: 'over', media: 'ov', from: 0, to: 29.1, offset: 0, fade: 0 },
    // { type: 'stat', from: 6, to: 9, value: 100, suffix: '%', countFrom: 6.4, countTo: 7.1, y: 760, size: 300 },
    // { type: 'title', from: 9, to: 11, lines: [{ text: 'Line one', at: 9 }, { text: 'line two.', at: 9.8, emph: 'two.', emphAt: 10.2 }] },
    // { type: 'cta', layer: 'over', from: 40, clickAt: 41.4, y: 1420 },   // name, sub, button, done: from style.creator; without a profile (or to override) set them here
  ],

  sfx: {
    swish: 0, accents: 0,
    files: [
      { at: 8.55, src: 'assets/sfx/punch.wav', peak: true, gain: -6 }, { at: 8.55, src: 'assets/sfx/impact-boom.mp3', peak: true, gain: -11 },
      { at: 11.7, src: 'assets/sfx/whoosh.mp3', peak: true, gain: -5 },
      { at: 16.45, src: 'assets/sfx/clic-souris.wav', gain: -6 },
      { at: 27.0, src: 'assets/sfx/grelots.wav', gain: -13 },
    ],
  },
  music: { src: 'assets/music/jingle-bells-clochettes.wav', offset: 0, breaks: [] },
  mix: { music: -27, duck: 0.6 },   // [[a, b]] drums drop (a punchline, a full-camera beat); a library bed instead: src + offset, see references/music.md

  captions: {
    replace: [],
    emph: [],
    hide: [[0, 99]],   // ranges where a scene already shows the words (title, typing, CTA -> [ctaFrom, 99])
  },
};
