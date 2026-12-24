// Short: "<one-line promise>". All times are SOURCE seconds (read them from files/words.md).
// Parameters: references/scene-library.md. Delete what you don't use.
// Pace (speed, tighten), caption look, music bpm and mix come from source/style.json (the creator style snapshot
// written by `init`). Set a key here only to override it for this one short.
window.SPEC = {
  title: 'Le four à 4305 $',
  media: {
    ov: { src: 'assets/overlay.mov', width: 1080, alpha: true },
  },
  cam: { crop: [0, 0, 2160, 3840], eyes: [1523, 1428] },   // face detected on this take
  grade: false,
  cut: [],
  tighten: { tail: 0.5, lead: 1, sentence: 3, comma: 3, word: 3 },                                                // [[a, b]] retakes / dead air to drop

  // seam fixed by the creator style (layout.seam): the camera card never resizes. Only 1920 (paper alone) or 0 (full camera) when its notes allow it
  layout: { keys: [[0, 0]] },
  zoom: { keys: [[0, 1], [2.8, 1.1, 400], [7.42, 1, 400], [12.72, 1.12, 400], [17.9, 1, 400], [22.28, 1.12, 400], [25.8, 1, 400], [32.98, 1.1, 400], [34.7, 1, 400], [46.6, 1.14, 400]] },

  actors: [
    // { id: 'demo', media: 'demo', offset: 0, from: 0.5, to: 6, pre: .45,
    //   keys: [[0.5, [60, 250, 960]]], labelKeys: [[0.5, 'Label']], dot: 'blue' },
  ],

  scenes: [
    { type: 'overlay', layer: 'over', media: 'ov', from: 0, to: 52, offset: 0, fade: 0 },
    // { type: 'stat', from: 6, to: 9, value: 100, suffix: '%', countFrom: 6.4, countTo: 7.1, y: 760, size: 300 },
    // { type: 'title', from: 9, to: 11, lines: [{ text: 'Line one', at: 9 }, { text: 'line two.', at: 9.8, emph: 'two.', emphAt: 10.2 }] },
    // { type: 'cta', layer: 'over', from: 40, clickAt: 41.4, y: 1420 },   // name, sub, button, done: from style.creator; without a profile (or to override) set them here
  ],

  sfx: {
    swish: 0, accents: 0,
    files: [
      { at: 0.45, src: 'assets/sfx/punch.wav', peak: true, gain: -6 }, { at: 0.45, src: 'assets/sfx/impact-boom.mp3', peak: true, gain: -11 },
      { at: 2.8, src: 'assets/sfx/whoosh.mp3', peak: true, gain: -5 },
      { at: 12.75, src: 'assets/sfx/clic-souris.wav', gain: -6 },
      { at: 22.3, src: 'assets/sfx/caisse.wav', gain: -10 },
    ],
  },
  music: { mute: true, breaks: [] },
  mix: { music: -28, duck: 0.6 },   // [[a, b]] drums drop (a punchline, a full-camera beat); a library bed instead: src + offset, see references/music.md

  captions: {
    replace: [],
    emph: [],
    hide: [[0, 99]],   // ranges where a scene already shows the words (title, typing, CTA -> [ctaFrom, 99])
  },
};
