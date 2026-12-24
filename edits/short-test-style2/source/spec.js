// Short: "<one-line promise>". All times are SOURCE seconds (read them from files/words.md).
// Parameters: references/scene-library.md. Delete what you don't use.
// Pace (speed, tighten), caption look, music bpm and mix come from source/style.json (the creator style snapshot
// written by `init`). Set a key here only to override it for this one short.
window.SPEC = {
  title: 'Test style mot à mot',
  media: {
    ov: { src: 'assets/overlay.mov', width: 1080, alpha: true },
  },
  cam: { crop: [0, 0, 2160, 3840], eyes: [1024, 1643] },   // face detected on this take
  grade: false,
  cut: [],
  tighten: { tail: 0.3, lead: 1, sentence: 3, comma: 3, word: 3 },                                                // [[a, b]] retakes / dead air to drop

  // seam fixed by the creator style (layout.seam): the camera card never resizes. Only 1920 (paper alone) or 0 (full camera) when its notes allow it
  layout: { keys: [[0, 0]] },
  zoom: { keys: [[0, 1.3], [1.33, 1.3], [1.36, 1.7], [3.04, 1.7], [3.07, 1.35], [4.83, 1.35], [4.86, 1.75], [6.05, 1.75], [6.08, 1.35], [7.21, 1.35], [7.24, 1.6], [8.79, 1.6], [8.82, 1.9], [10.11, 1.9], [10.14, 1.3], [13.04, 1.3], [13.07, 1.45], [16.15, 1.45], [16.18, 1.7], [17.28, 1.7], [17.31, 1.35]] },

  actors: [
    // { id: 'demo', media: 'demo', offset: 0, from: 0.5, to: 6, pre: .45,
    //   keys: [[0.5, [60, 250, 960]]], labelKeys: [[0.5, 'Label']], dot: 'blue' },
  ],

  scenes: [
    { type: 'overlay', layer: 'over', media: 'ov', from: 0, to: 22, offset: 0, fade: 0 },
    // { type: 'stat', from: 6, to: 9, value: 100, suffix: '%', countFrom: 6.4, countTo: 7.1, y: 760, size: 300 },
    // { type: 'title', from: 9, to: 11, lines: [{ text: 'Line one', at: 9 }, { text: 'line two.', at: 9.8, emph: 'two.', emphAt: 10.2 }] },
    // { type: 'cta', layer: 'over', from: 40, clickAt: 41.4, y: 1420 },   // name, sub, button, done: from style.creator; without a profile (or to override) set them here
  ],

  sfx: {
    swish: 0, accents: 0,
    files: [
      { at: 2.22, src: 'assets/sfx/punch.wav', peak: true, gain: -7 },
      { at: 9.75, src: 'assets/sfx/caisse.wav', gain: -11 },
      { at: 18.0, src: 'assets/sfx/tic-tic.wav', gain: -9 },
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
