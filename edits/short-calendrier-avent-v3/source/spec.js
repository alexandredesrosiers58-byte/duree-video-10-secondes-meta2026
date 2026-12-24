// Short: "<one-line promise>". All times are SOURCE seconds (read them from files/words.md).
// Parameters: references/scene-library.md. Delete what you don't use.
// Pace (speed, tighten), caption look, music bpm and mix come from source/style.json (the creator style snapshot
// written by `init`). Set a key here only to override it for this one short.
window.SPEC = {
  title: "Calendrier de l'avent",
  media: {
    ov: { src: 'assets/overlay.mov', width: 1080, alpha: true },
  },
  cam: { crop: [0, 0, 2160, 3840], eyes: [1187, 1699] },   // face detected on this take
  grade: false,   // keep the take's own warm colours: the auto grade turned the skin pale
  cut: [],
  tighten: { tail: 9 },                                                // [[a, b]] retakes / dead air to drop

  // seam fixed by the creator style (layout.seam): the camera card never resizes. Only 1920 (paper alone) or 0 (full camera) when its notes allow it
  layout: { keys: [[0, 0]] },
  zoom: { keys: [[0, 1.0], [2.73, 1.0], [2.76, 1.25], [4.77, 1.25], [4.8, 1.0], [5.77, 1.0], [5.8, 1.3], [7.46, 1.3], [7.49, 1.0], [9.21, 1.0], [9.24, 1.25], [11.04, 1.25], [11.07, 1.0], [14.67, 1.0], [14.7, 1.25], [16.97, 1.25], [17.0, 1.0], [19.47, 1.0], [19.5, 1.3], [21.47, 1.3], [21.5, 1.05], [23.9, 1.05], [24.6, 1.0]] },

  actors: [
    // { id: 'demo', media: 'demo', offset: 0, from: 0.5, to: 6, pre: .45,
    //   keys: [[0.5, [60, 250, 960]]], labelKeys: [[0.5, 'Label']], dot: 'blue' },
  ],

  scenes: [
    { type: 'overlay', layer: 'over', media: 'ov', from: 0, to: 25, offset: 0, fade: 0 },
    // { type: 'stat', from: 6, to: 9, value: 100, suffix: '%', countFrom: 6.4, countTo: 7.1, y: 760, size: 300 },
    // { type: 'title', from: 9, to: 11, lines: [{ text: 'Line one', at: 9 }, { text: 'line two.', at: 9.8, emph: 'two.', emphAt: 10.2 }] },
    // { type: 'cta', layer: 'over', from: 40, clickAt: 41.4, y: 1420 },   // name, sub, button, done: from style.creator; without a profile (or to override) set them here
  ],

  sfx: {
    swish: 0, accents: 0,
    extra: [[4.99, 'thud', -5], [6.45, 'thud', -4], [7.98, 'pop', -6], [9.68, 'bell', -6], [19.52, 'thud', -4], [21.63, 'pop', -6], [22.74, 'pop', -6]],
    files: [
      { at: 2.72, src: 'assets/sfx/impact-boom.mp3', peak: true, gain: -7 },
    ],
  },
  music: { src: 'assets/music/jingle-bells-clochettes.wav', offset: 0, breaks: [] },
  mix: { music: -25, duck: 0.6 },   // [[a, b]] drums drop (a punchline, a full-camera beat); a library bed instead: src + offset, see references/music.md

  captions: {
    replace: [],
    emph: [],
    hide: [[0, 99]],   // ranges where a scene already shows the words (title, typing, CTA -> [ctaFrom, 99])
  },
};
