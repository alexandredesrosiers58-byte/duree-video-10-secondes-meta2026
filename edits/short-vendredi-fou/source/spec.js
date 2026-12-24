// Short: "<one-line promise>". All times are SOURCE seconds (read them from files/words.md).
// Parameters: references/scene-library.md. Delete what you don't use.
// Pace (speed, tighten), caption look, music bpm and mix come from source/style.json (the creator style snapshot
// written by `init`). Set a key here only to override it for this one short.
window.SPEC = {
  title: 'Promo Vendredi fou',
  media: {
    ov: { src: 'assets/overlay.mov', width: 1080, alpha: true },
  },
  cam: { crop: [0, 0, 2160, 3840], eyes: [1080, 1420] },
  cut: [],
  tighten: { tail: 6 },                                                // [[a, b]] retakes / dead air to drop

  // seam fixed by the creator style (layout.seam): the camera card never resizes. Only 1920 (paper alone) or 0 (full camera) when its notes allow it
  layout: { keys: [[0, 0]] },
  zoom: { keys: [[0, 1], [1.97, 1], [2.0, 1.75], [5.07, 1.75], [5.1, 1.35], [7.0, 1.35], [7.03, 1.8], [9.57, 1.8], [9.6, 1.35], [11.27, 1.35], [11.3, 1.7], [12.87, 1.7], [12.9, 1.35], [14.54, 1.35], [14.57, 1.7], [16.34, 1.7], [16.37, 1.35], [18.27, 1.35], [18.3, 1.8], [21.47, 1.8], [21.5, 1.35], [23.74, 1.35], [23.77, 1.75], [25.54, 1.75], [25.57, 1.35], [26.5, 1.35], [27.3, 1.0]] },

  actors: [
    // { id: 'demo', media: 'demo', offset: 0, from: 0.5, to: 6, pre: .45,
    //   keys: [[0.5, [60, 250, 960]]], labelKeys: [[0.5, 'Label']], dot: 'blue' },
  ],

  scenes: [
    { type: 'overlay', layer: 'over', media: 'ov', from: 0, to: 31, offset: 0, fade: 0 },
    // { type: 'stat', from: 6, to: 9, value: 100, suffix: '%', countFrom: 6.4, countTo: 7.1, y: 760, size: 300 },
    // { type: 'title', from: 9, to: 11, lines: [{ text: 'Line one', at: 9 }, { text: 'line two.', at: 9.8, emph: 'two.', emphAt: 10.2 }] },
    // { type: 'cta', layer: 'over', from: 40, clickAt: 41.4, y: 1420 },   // name, sub, button, done: from style.creator; without a profile (or to override) set them here
  ],

  sfx: {
    swish: 0, accents: 0,
    extra: [[5.13, 'pop', -6], [7.05, 'pop', -5], [11.31, 'pop', -6], [18.31, 'thud', -4], [24.98, 'tom', -5], [29.35, 'pop', -4], [29.66, 'thud', -5]],
    files: [
      { at: 1.97, src: 'assets/sfx/impact-boom.mp3', peak: true, gain: -7 },
      { at: 27.9, src: 'assets/sfx/zhhh.mp3', peak: true, gain: -9 },
    ],
  },
  music: { breaks: [] },   // [[a, b]] drums drop (a punchline, a full-camera beat); a library bed instead: src + offset, see references/music.md

  captions: {
    replace: [],
    emph: [],
    hide: [[0, 99]],   // ranges where a scene already shows the words (title, typing, CTA -> [ctaFrom, 99])
  },
};
