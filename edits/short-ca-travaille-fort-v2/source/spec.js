// Short: "<one-line promise>". All times are SOURCE seconds (read them from files/words.md).
// Parameters: references/scene-library.md. Delete what you don't use.
// Pace (speed, tighten), caption look, music bpm and mix come from source/style.json (the creator style snapshot
// written by `init`). Set a key here only to override it for this one short.
window.SPEC = {
  title: 'Ça travaille fort',
  media: {
    ov: { src: 'assets/overlay.mov', width: 1080, alpha: true },
  },
  cam: { crop: [0, 0, 1080, 1920], eyes: [380, 640] },
  cut: [],
  tighten: { tail: 3 },                                                // [[a, b]] retakes / dead air to drop

  // seam fixed by the creator style (layout.seam): the camera card never resizes. Only 1920 (paper alone) or 0 (full camera) when its notes allow it
  layout: { keys: [[0, 0]] },
  zoom: { keys: [[0, 1], [2.57, 1], [2.6, 1.5], [4.97, 1.5], [5.0, 1.1], [6.2, 1.1], [6.6, 1]] },

  actors: [
    // { id: 'demo', media: 'demo', offset: 0, from: 0.5, to: 6, pre: .45,
    //   keys: [[0.5, [60, 250, 960]]], labelKeys: [[0.5, 'Label']], dot: 'blue' },
  ],

  scenes: [
    { type: 'overlay', layer: 'over', media: 'ov', from: 0, to: 8.43, offset: 0, fade: 0 },
    // { type: 'stat', from: 6, to: 9, value: 100, suffix: '%', countFrom: 6.4, countTo: 7.1, y: 760, size: 300 },
    // { type: 'title', from: 9, to: 11, lines: [{ text: 'Line one', at: 9 }, { text: 'line two.', at: 9.8, emph: 'two.', emphAt: 10.2 }] },
    // { type: 'cta', layer: 'over', from: 40, clickAt: 41.4, y: 1420 },   // name, sub, button, done: from style.creator; without a profile (or to override) set them here
  ],

  sfx: {
    swish: 0, accents: 0,
    extra: [[3.26, 'thud', -4], [7.02, 'pop', -4], [7.52, 'thud', -8]],
    files: [
      { at: 2.17, src: 'assets/sfx/impact-boom.mp3', peak: true, gain: -7 },
      { at: 6.45, src: 'assets/sfx/zhhh.mp3', peak: true, gain: -8 },
    ],
  },
  music: { breaks: [] },   // [[a, b]] drums drop (a punchline, a full-camera beat); a library bed instead: src + offset, see references/music.md

  captions: {
    replace: [],
    emph: [],
    hide: [[0, 99]],   // ranges where a scene already shows the words (title, typing, CTA -> [ctaFrom, 99])
  },
};
