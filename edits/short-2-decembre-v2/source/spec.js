// Short: "<one-line promise>". All times are SOURCE seconds (read them from files/words.md).
// Parameters: references/scene-library.md. Delete what you don't use.
// Pace (speed, tighten), caption look, music bpm and mix come from source/style.json (the creator style snapshot
// written by `init`). Set a key here only to override it for this one short.
window.SPEC = {
  title: 'Calendrier de l avent, 2 décembre',
  media: {
    ov: { src: 'assets/overlay.mov', width: 1080, alpha: true },
  },
  cam: { crop: [0, 0, 2160, 3840], eyes: [1011, 869] },   // face detected on this take
  grade: false,
  cut: [],
  tighten: { tail: 6 },                                                // [[a, b]] retakes / dead air to drop

  // seam fixed by the creator style (layout.seam): the camera card never resizes. Only 1920 (paper alone) or 0 (full camera) when its notes allow it
  layout: { keys: [[0, 0]] },
  zoom: { keys: [[0, 1.0], [2.47, 1.0], [2.5, 1.2], [4.95, 1.2], [4.98, 1.3], [7.59, 1.3], [7.62, 1.0], [10.8, 1.0], [10.83, 1.3], [11.54, 1.3], [11.57, 1.0], [13.48, 1.0], [13.51, 1.25], [15.95, 1.25], [15.98, 1.0]] },

  actors: [
    // { id: 'demo', media: 'demo', offset: 0, from: 0.5, to: 6, pre: .45,
    //   keys: [[0.5, [60, 250, 960]]], labelKeys: [[0.5, 'Label']], dot: 'blue' },
  ],

  scenes: [
    { type: 'overlay', layer: 'over', media: 'ov', from: 0, to: 20, offset: 0, fade: 0 },
    // { type: 'stat', from: 6, to: 9, value: 100, suffix: '%', countFrom: 6.4, countTo: 7.1, y: 760, size: 300 },
    // { type: 'title', from: 9, to: 11, lines: [{ text: 'Line one', at: 9 }, { text: 'line two.', at: 9.8, emph: 'two.', emphAt: 10.2 }] },
    // { type: 'cta', layer: 'over', from: 40, clickAt: 41.4, y: 1420 },   // name, sub, button, done: from style.creator; without a profile (or to override) set them here
  ],

  sfx: {
    swish: 0, accents: 0,
    files: [
      { at: 0.3, src: 'assets/sfx/punch.wav', peak: true, gain: -5 }, { at: 0.3, src: 'assets/sfx/impact-boom.mp3', peak: true, gain: -10 },
      { at: 1.08, src: 'assets/sfx/porte.wav', gain: -9 },
      { at: 7.64, src: 'assets/sfx/caisse.wav', gain: -11 },
      { at: 17.95, src: 'assets/sfx/grelots.wav', gain: -13 },
    ],
  },
  music: { src: 'assets/music/jingle-bells-clochettes.wav', offset: 0, breaks: [] },
  mix: { music: -27, sfx: -20, duck: 0.6, stem: true },   // [[a, b]] drums drop (a punchline, a full-camera beat); a library bed instead: src + offset, see references/music.md

  captions: {
    replace: [],
    emph: [],
    hide: [[0, 99]],   // ranges where a scene already shows the words (title, typing, CTA -> [ctaFrom, 99])
  },
};
