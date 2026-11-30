// The "retro" face style: village folk from a top-down action role-playing game of the 1990s, drawn like game sprites. Big round heads on short, round
// bodies, every surface in hard bands of light, shadow and a solid highlight, a heavy outline in a dark shade of each colour, small dark eyes with one
// white dot, a shadow on the ground, and poses that snap between held frames (the body is marked .sprite; see style.css). Farmers, bakers, elders and
// shopkeepers in earthy homespun colours, with the hat of their trade. Moods pop up an emote balloon (a sweat drop, a spiral, a note).
// A generic look of the era: no character, place, logo or name from any real game.
// A spec is { head, ears, eyes, brows, nose, mouth, hair, extra, hat, skin, hairColor, outfit, scale }. The contract is described at the top of ../faces.js.
Faces.register((() => {
  const { kin, rng } = Faces;
  const INK = '#2a1e3a', EYE = '#241a44', WHITE = '#fffdf6';
  const f = n => +n.toFixed(2);
  const mirror = (fn) => fn(1) + fn(-1);
  const side = (s, body) => `<g transform="translate(${s < 0 ? 100 : 0} 0) scale(${s} 1)">${body}</g>`;
  const ln = (c, w = 2.6) => `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

  // every colour is [light, shadow, outline]: the outline is a dark shade of the colour itself
  const SKIN = {
    peach: ['#ffd8b4', '#eaa880', '#8a4a30'], fair: ['#ffe6d0', '#f0b898', '#8a5040'], tan: ['#e8b080', '#c88458', '#6a3a1e'],
    brown: ['#b87a50', '#94583a', '#4a2414'], olive: ['#e8c48a', '#c89c60', '#6a4a20'], deep: ['#8a5a3a', '#6a3e26', '#2e160a'],
  };
  const HAIR = {
    chestnut: ['#a8643a', '#6e3a1e', '#2e1408'], auburn: ['#c8502a', '#8a3018', '#3a1206'], flax: ['#f0d488', '#c8a250', '#5a4416'],
    ash: ['#a8a29a', '#7a746c', '#36322c'], white: ['#f4f2ec', '#c8c4ba', '#5a564e'], black: ['#4a3e36', '#2a221c', '#0e0a08'],
    brown: ['#7a5236', '#52341e', '#22140a'], ginger: ['#e88a3a', '#b05a1e', '#4a2208'],
  };
  // homespun cloth in plant dyes
  const OUTFIT = {
    madder: ['#c8563a', '#94382a', '#4a160e'], indigo: ['#4a5a9a', '#2e3a6e', '#121a3a'], moss: ['#7a9a4a', '#566e30', '#26340e'],
    oat: ['#e0cfa0', '#b8a070', '#5a4a26'], rust: ['#c87a3a', '#965428', '#46240c'], plum: ['#8a5a7a', '#623e56', '#2a1424'],
  };

  // ---- shading: a shape filled with its shadow tone, the same shape nudged up-left in its light tone (clipped to it), a soft rim highlight, then the outline
  const shade = (id, d, [light, dark, edge], { dx = -6, dy = -5, w = 2.8, rim = '' } = {}) =>
    `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${dark}"/>`
    + `<g clip-path="url(#${id})"><path d="${d}" transform="translate(${dx} ${dy})" fill="${light}"/>${rim}</g><path d="${d}" fill="none" ${ln(edge, w)}/>`;
  const V = (k) => [`var(--${k})`, `var(--${k}-dark)`, `var(--${k}-line)`];

  // ---- heads: the outline, how far it reaches (the hat and the body hang from them) and where its left edge is (for the ears). Big and round, as heroes of the era were
  const HEADS = {
    round:   { d: 'M50 12C74 12 86 30 86 52C86 76 70 90 50 90C30 90 14 76 14 52C14 30 26 12 50 12Z', top: 12, bottom: 90, left: 14 },
    square:  { d: 'M18 42Q18 12 50 12Q82 12 82 42V64Q82 84 64 90H36Q18 84 18 64Z', top: 12, bottom: 90, left: 18 },
    pointed: { d: 'M50 12C74 12 84 30 84 50C84 70 66 86 50 94C34 86 16 70 16 50C16 30 26 12 50 12Z', top: 12, bottom: 94, left: 16 },
    wide:    { d: 'M10 52Q10 14 50 14Q90 14 90 52Q90 86 50 88Q10 86 10 52Z', top: 14, bottom: 88, left: 10 },
  };
  const headOf = (name) => HEADS[name] || HEADS.round;

  // ---- hair, drawn for a head whose top is at y=12 (moved for the others): plain village cuts, each one or more shapes, shaded, with a shine band.
  // Shapes are drawn back to front, so a bun or a tail behind the head comes first
  const CAP = 'M12 50C10 24 28 8 50 8C72 8 90 24 88 50C82 38 70 32 50 32C30 32 18 38 12 50Z';
  const HAIRS = {
    bowl:    ['M10 54C8 22 28 6 50 6C72 6 92 22 90 54L82 54L80 40H20L18 54Z'],
    crop:    ['M14 46C12 22 30 8 50 8C70 8 88 22 86 46C80 36 70 32 50 32C30 32 20 36 14 46Z'],
    bun:     ['M38 4A12 12 0 1 1 62 4A12 12 0 1 1 38 4Z', CAP],
    tied:    ['M80 48Q98 58 92 86Q86 70 76 60Z', CAP],
    long:    ['M12 56C8 26 26 6 50 6C74 6 92 26 88 56L90 100Q84 104 78 98L78 50C74 40 66 34 56 34L50 42L44 34C34 34 26 40 22 50L22 98Q16 104 10 100Z'],
    braids:  ['M8 58Q2 66 8 74Q2 82 8 90Q4 98 12 102Q20 98 16 90Q22 82 16 74Q22 66 16 58Z', 'M84 58Q78 66 84 74Q78 82 84 90Q80 98 88 102Q96 98 92 90Q98 82 92 74Q98 66 92 58Z',
              'M12 54C10 22 28 6 50 6C72 6 90 22 88 54C82 38 70 32 50 34C30 32 18 38 12 54Z'],
    balding: ['M12 62Q6 40 20 28Q16 44 24 58Z', 'M88 62Q94 40 80 28Q84 44 76 58Z'],
  };
  const SHINE = '<path d="M26 20Q40 10 58 13L56 17Q42 15 30 23Z" fill="var(--hair-hi)"/>';
  const hairSvg = (name) => (HAIRS[name] || []).map((d, i) => shade(`retro-hr-${name}-${i}`, d, V('hair'), { dx: -3, dy: -4, w: 3.4, rim: i === HAIRS[name].length - 1 && name !== 'balding' ? SHINE : '' })).join('')
    + (name === 'tied' ? `<circle cx="80" cy="50" r="4" fill="#c8563a" ${ln('#4a160e', 2)}/>` : name === 'bun' ? `<path d="M40 14Q50 10 60 14" fill="none" ${ln('#c8563a', 3)}/>` : '');

  // sprite eyes: small dark ovals with one hard white dot, at x 37 and 63, y 58 (one side drawn; mirrored)
  const eye = (body) => mirror(s => side(s, body));
  const dot = `<rect x="37.4" y="54.6" width="2.2" height="2.2" fill="#fff"/>`;
  const PARTS = {
    head: Object.fromEntries(Object.keys(HEADS).map(k => [k, HEADS[k].d])),
    // one side's piece, for a head whose left edge is at x=14; pieces() mirrors it and shifts it to the head's edge. Drawn behind the head
    ears: {
      human: `<path d="M18 50Q8 46 8 56Q8 66 18 64Z" fill="var(--skin)" ${ln('var(--skin-line)', 3.2)}/><path d="M15 53Q12 56 15 60" fill="none" ${ln('var(--skin-dark)', 2)}/>`,
      elf: `<path d="M18 48L-6 34L4 50Q2 60 18 64Z" fill="var(--skin)" ${ln('var(--skin-line)', 3.2)}/><path d="M14 50L2 42" fill="none" ${ln('var(--skin-dark)', 2)}/>`,
      big: `<path d="M18 46Q2 42 2 56Q2 70 18 68Z" fill="var(--skin)" ${ln('var(--skin-line)', 3.2)}/><path d="M13 51Q8 56 13 63" fill="none" ${ln('var(--skin-dark)', 2)}/>`,
      hidden: '',
    },
    eyes: {
      bright: eye(`<ellipse cx="37" cy="58" rx="3.4" ry="4.6" fill="${EYE}"/>${dot}`),
      determined: eye(`<ellipse cx="37" cy="58" rx="3.4" ry="4.4" fill="${EYE}"/>${dot}<path d="M32 54L42 56V52H32Z" fill="var(--skin)"/><path d="M32 54L42 56" fill="none" ${ln(EYE, 2.2)}/>`),
      gentle: eye(`<ellipse cx="37" cy="58.4" rx="3.2" ry="4" fill="${EYE}"/>${dot}<path d="M33 53.4Q37 51.4 41 53.4l2-1.4" fill="none" ${ln(EYE, 1.8)}/>`),
      sharp: eye(`<path d="M32 59Q37 53 42 56Q38 61 32 59Z" fill="${EYE}"/><rect x="38" y="55.4" width="2" height="2" fill="#fff"/>`),
      sleepy: eye(`<path d="M33 58Q37 61 41 58Z" fill="${EYE}"/><path d="M32 58H42" fill="none" ${ln(EYE, 2.2)}/>`),
      calm: eye(`<path d="M33 58Q37 61 41 58" fill="none" ${ln(EYE, 2.2)}/>`),
    },
    brows: {
      none: '',
      thin: eye(`<path d="M32 49Q37 47 42 48.4" fill="none" ${ln('var(--hair-line)', 2.4)}/>`),
      bold: eye(`<path d="M31 50Q37 45 43 48L42.4 50.4Q37 48 31.6 52Z" fill="var(--hair-dark)" ${ln('var(--hair-line)', 1.6)}/>`),
      angled: eye(`<path d="M31 47L43 51" fill="none" ${ln('var(--hair-line)', 3)}/>`),
      raised: eye(`<path d="M32 48Q37 44 42 47.4" fill="none" ${ln('var(--hair-line)', 2.6)}/>`),
    },
    nose: {
      none: '',
      dot: `<circle cx="50" cy="66" r="1.6" fill="var(--skin-line)" opacity=".7"/>`,
      small: `<path d="M50 62Q53 67 49 68" fill="none" ${ln('var(--skin-line)', 2)}/>`,
      shadow: `<path d="M51 60Q55 66 50 69Q48 66 51 60Z" fill="var(--skin-dark)"/>`,
    },
    mouth: {
      smile: `<path d="M44 75Q50 80 56 75" fill="none" ${ln('var(--skin-line)', 2.2)}/>`,
      grin: `<path d="M42 73Q50 74 58 73Q57 82 50 82Q43 82 42 73Z" fill="#7a1e2a" ${ln(INK, 2.4)}/><path d="M43 74H57V76.5H43Z" fill="#fff"/>`,
      flat: `<path d="M45 76H55" fill="none" ${ln('var(--skin-line)', 2.2)}/>`,
      smirk: `<path d="M44 77Q51 78 56 73" fill="none" ${ln('var(--skin-line)', 2.2)}/>`,
      cat: `<path d="M43 74Q46.5 78 50 74Q53.5 78 57 74" fill="none" ${ln('var(--skin-line)', 2.2)}/>`,
      shout: `<path d="M45 72Q50 70 55 72Q56 82 50 82Q44 82 45 72Z" fill="#7a1e2a" ${ln(INK, 2.4)}/><path d="M46 79Q50 76 54 79Q50 82 46 79Z" fill="#ff8a9a"/>`,
    },
    hair: Object.fromEntries(Object.keys(HAIRS).map(k => [k, k])),
    // marks on the face, under the hair; a beard or moustache is in the hair's colour, so white-haired elders get white beards
    extra: {
      none: '',
      rosy: eye(`<ellipse cx="30" cy="66" rx="5" ry="3" fill="#ff7a6a" opacity=".5"/>`),
      freckles: `<g fill="var(--skin-line)" opacity=".5">${[[30, 64], [34, 66], [27, 67], [70, 64], [66, 66], [73, 67]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2"/>`).join('')}</g>`,
      beard: `<path d="M20 62Q22 94 50 100Q78 94 80 62Q72 74 62 72Q50 82 38 72Q28 74 20 62Z" fill="var(--hair)" ${ln('var(--hair-line)', 3)}/><path d="M36 84Q50 90 64 84" fill="none" ${ln('var(--hair-dark)', 2)}/>`,
      moustache: `<path d="M36 72Q42 64 50 69Q58 64 64 72Q58 76 50 72Q42 76 36 72Z" fill="var(--hair)" ${ln('var(--hair-line)', 2)}/>`,
      wrinkles: `<g fill="none" ${ln('var(--skin-dark)', 1.8)}><path d="M36 40Q50 36 64 40"/><path d="M24 64Q27 68 26 72M76 64Q73 68 74 72"/></g>`,
    },
  };

  // ---- the hat of their trade, which also says what a sub-agent is doing (brim line at y=0, crown going up); hatFor() moves one onto a given head
  const hatShade = (id, d, c, extra = '') => shade(`retro-hat-${id}`, d, c, { dx: -4, dy: -4, w: 2.8 }) + extra;
  const STRAW = ['#f2d27a', '#c8a04a', '#5a4410'], NAVY = ['#4a5a8a', '#2e3a60', '#121a30'], LEATHER = ['#8a5a36', '#62381e', '#2a160a'], WOOL = ['#d8c8a8', '#a8987a', '#4a3e2a'];
  const TWEED = ['#9a7a5a', '#6e543a', '#2e2214'], LINEN = ['#ffffff', '#dcd8cc', '#5a564e'], ELDER = ['#6a4a8a', '#4a3062', '#1e1030'], LEAF = ['#6aa84a', '#3e7a2a', '#16340a'];
  const HAT = {
    none: '',
    // farmer: a wide straw hat with a red band
    pith: hatShade('pith', 'M-20 0Q-20 -22 0 -22Q20 -22 20 0Z', STRAW, `<path d="M-42 4Q0 -8 42 4Q32 13 0 12Q-32 13 -42 4Z" fill="${STRAW[0]}" ${ln(STRAW[2], 2.6)}/><path d="M-19 -5H19" fill="none" stroke="#c8563a" stroke-width="4.4"/><path d="M-30 6Q0 0 30 6" fill="none" ${ln(STRAW[1], 1.4)}/>`),
    // fisher: a knitted cap with a rolled brim
    sailor: hatShade('sailor', 'M-26 6Q-28 -22 0 -24Q28 -22 26 6Z', NAVY, `<path d="M-28 -2H28V8H-28Z" fill="${NAVY[1]}" ${ln(NAVY[2], 2.4)}/><path d="M-20 -14V-2M-8 -18V-2M4 -18V-2M16 -14V-2" fill="none" ${ln(NAVY[1], 1.6)}/>`),
    // smith: a close leather cap with rivets
    hard: hatShade('hard', 'M-28 8Q-30 -24 0 -26Q30 -24 28 8Q0 2 -28 8Z', LEATHER, `<g fill="#c8ccd4">${[-18, -6, 6, 18].map(x => `<circle cx="${x}" cy="${x * x / 120 - 2}" r="2"/>`).join('')}</g><path d="M0 -26V4" fill="none" ${ln(LEATHER[2], 1.6)}/>`),
    // a woollen hood pulled over the head
    beanie: hatShade('beanie', 'M-34 14Q-36 -30 0 -32Q36 -30 34 14L26 12Q26 -16 0 -16Q-26 -16 -26 12Z', WOOL),
    // shopkeeper: a flat cap with a short peak
    bowler: hatShade('bowler', 'M-26 4Q-28 -20 2 -22Q28 -20 28 0Q2 6 -26 4Z', TWEED, `<path d="M-26 4Q-42 8 -44 0Q-36 -4 -24 -2Z" fill="${TWEED[1]}" ${ln(TWEED[2], 2.4)}/><circle cx="2" cy="-21" r="2.6" fill="${TWEED[1]}"/>`),
    // a crown of flowers on a band of leaves
    party: `<path d="M-30 4Q0 -10 30 4" fill="none" stroke="${LEAF[1]}" stroke-width="6" stroke-linecap="round"/>`
      + [[-26, 0, '#f2f0e8'], [-14, -4, '#f2a0b8'], [0, -6, '#f2d24a'], [14, -4, '#f2a0b8'], [26, 0, '#f2f0e8']].map(([x, y, c]) => `<g transform="translate(${x} ${y})"><circle r="5" fill="${c}" ${ln('#7a4a5a', 1.6)}/><circle r="1.8" fill="#f0a020"/></g>`).join(''),
    // baker: a soft white cap, puffed on top
    chef: hatShade('chef', 'M-20 4V-6Q-30 -8 -26 -18Q-20 -30 0 -26Q20 -30 26 -18Q30 -8 20 -6V4Z', LINEN, `<path d="M-20 -1H20" fill="none" ${ln(LINEN[2], 2)}/>`),
    // the village elder: a tall soft hat with a wide brim and a band
    wizard: hatShade('wizard', 'M-20 2Q-16 -34 0 -46Q16 -34 20 2Z', ELDER, `<path d="M-38 4Q0 -6 38 4Q30 11 0 10Q-30 11 -38 4Z" fill="${ELDER[0]}" ${ln(ELDER[2], 2.6)}/><path d="M-19 -6Q0 -10 19 -6" fill="none" stroke="#c8a04a" stroke-width="4"/>`),
  };
  const hatFor = (name, head = 'round') => HAT[name] ? `<g transform="translate(50 ${headOf(head).top + 10}) scale(1.05)">${HAT[name]}</g>` : '';
  PARTS.hat = HAT;

  const ORDER = ['head', 'ears', 'eyes', 'brows', 'nose', 'mouth', 'hair', 'extra'];
  const names = (k) => Object.keys(PARTS[k]);
  const DEFAULT = { head: 'round', ears: 'human', eyes: 'bright', brows: 'thin', nose: 'dot', mouth: 'smile', hair: 'bowl', extra: 'none', hat: 'none', skin: 'peach', hairColor: 'chestnut', outfit: 'madder', scale: 1 };
  // the highlight is the light tone pushed toward white: a solid colour, so shading stays in hard bands like a sprite's
  const lift = (hex, k = .45) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) + (255 - parseInt(hex.slice(i, i + 2), 16)) * k).toString(16).padStart(2, '0')).join('');
  const tones = (k, [a, b, c]) => `--${k}:${a};--${k}-dark:${b};--${k}-line:${c};--${k}-hi:${lift(a)}`;

  function pieces(spec = {}) {
    const s = { ...DEFAULT, ...spec }, h = headOf(s.head), pick = (k) => PARTS[k][s[k]] ?? '';
    const ears = pick('ears'), rim = `<path d="M22 38Q26 24 40 18Q32 28 28 40Z" fill="var(--skin-hi)"/>`;
    return {
      style: `${tones('skin', SKIN[s.skin] || SKIN.peach)};${tones('hair', HAIR[s.hairColor] || HAIR.chestnut)};${tones('outfit', OUTFIT[s.outfit] || OUTFIT.madder)}`,
      ears: ears ? mirror(sd => side(sd, `<g transform="translate(${h.left - 14} 0)">${ears}</g>`)) : '',
      head: shade(`retro-hd-${s.head in HEADS ? s.head : 'round'}`, h.d, V('skin'), { dx: -7, dy: -6, w: 3.8, rim }),
      extra: pick('extra'),
      hair: `<g transform="translate(0 ${h.top - 12})">${hairSvg(s.hair)}</g>`,
      eyes: pick('eyes'), brows: pick('brows'), nose: pick('nose'), mouth: pick('mouth'), hat: hatFor(s.hat, s.head), scale: s.scale || 1,
    };
  }

  function compose(spec = {}, { size = 120, title = '' } = {}) {
    const p = pieces(spec), px = Math.round(size * (p.scale || 1));
    return `<svg class="face" viewBox="-14 -30 128 136" width="${px}" height="${px}" role="img" aria-label="${title || 'face'}" style="${p.style}">${p.ears}${p.head}${p.extra}${p.hair}${p.eyes}${p.brows}${p.nose}${p.mouth}${p.hat}</svg>`;
  }

  const headSpan = (head) => [headOf(head).top, headOf(head).bottom];

  // ---- moods: the face changes, and an emote balloon pops up at the top left of the head
  // top left of the head (the card's own thought bubble is at the top right); the outline is mirrored so its tail points at the head, the symbol is not
  const balloon = (inner, ink) => `<g transform="translate(10 4)"><path transform="scale(-1 1)" d="M-11 -12H11Q15 -12 15 -8V4Q15 8 11 8H2L-4 14V8H-11Q-15 8 -15 4V-8Q-15 -12 -11 -12Z" fill="${WHITE}" ${ln(ink, 2)}/>${inner}</g>`;
  function mood(ink = INK) {
    const st = `fill="none" ${ln(ink, 3)}`;
    const drop = balloon(`<path d="M0 -9Q6 -1 4 2Q0 6 -4 2Q-6 -1 0 -9Z" fill="#5ab4f0" ${ln('#1a5a9a', 1.4)}/>`, ink);
    const spiral = balloon(`<path d="M0 -2m0-.1a1 1 0 1 1 1.6 1.4a2.6 2.6 0 1 1-3.8-3a4 4 0 1 1 5.4 5.2" fill="none" ${ln('#a83ad0', 1.8)}/>`, ink);
    const note = balloon(`<path d="M-3 4V-7L6 -9V2" fill="none" ${ln(INK, 1.8)}/><ellipse cx="-5" cy="4" rx="2.6" ry="2" fill="${INK}"/><ellipse cx="4" cy="2" rx="2.6" ry="2" fill="${INK}"/>`, ink);
    return `<g class="eye-closed" ${st} stroke-width="2.4"><path d="M33 58Q37 61 41 58M59 58Q63 61 67 58"/></g>
      <g class="eye-happy"><g ${st} stroke-width="2.4"><path d="M33 60Q37 54 41 60M59 60Q63 54 67 60"/></g>${note}</g>
      <g class="eye-sleepy" ${st} stroke-width="2.2"><path d="M32 58H42M58 58H68"/><path d="M33 58Q37 61 41 58M59 58Q63 61 67 58" fill="${EYE}" stroke-width="1.4"/></g>
      <g class="eye-x" ${st} stroke-width="2.4"><path d="M34 55L40 61M40 55L34 61M60 55L66 61M66 55L60 61"/></g>
      <g class="dizzy-eyes"><g ${st} stroke-width="1.8"><circle cx="37" cy="58" r="5" fill="${WHITE}"/><circle cx="63" cy="58" r="5" fill="${WHITE}"/>
        <path d="M37 58m0-.1a.8 .8 0 1 1 1.2 1a2 2 0 1 1-2.8-2.2a3 3 0 1 1 4 3.8"/><path d="M63 58m0-.1a.8 .8 0 1 1 1.2 1a2 2 0 1 1-2.8-2.2a3 3 0 1 1 4 3.8"/></g>${spiral}</g>
      <g class="worry-eyes"><ellipse cx="37" cy="58" rx="4.2" ry="5.4" fill="${WHITE}" ${ln(ink, 2)}/><ellipse cx="63" cy="58" rx="4.2" ry="5.4" fill="${WHITE}" ${ln(ink, 2)}/>
        <circle class="pupil" cx="37.6" cy="56.6" r="2.2" fill="${EYE}"/><circle class="pupil" cx="62.4" cy="56.6" r="2.2" fill="${EYE}"/></g>
      <g class="worry-brows"><path d="M31 51L43 46M69 51L57 46" ${st} stroke-width="2.4"/>${drop}</g>
      <path class="brows" d="M31 46L43 51M69 46L57 51" ${st} stroke-width="2.8"/>
      <ellipse class="yawn" cx="50" cy="77" rx="4.6" ry="5.6" fill="#7a1e2a" stroke="${ink}" stroke-width="2"/>
      <path class="worry-mouth" d="M42 78q4-4 8 0t8 0" ${st}/>`;
  }

  // ---- a short, round villager: a shaded smock with an apron and a rope belt, sleeves and trousers in the outfit colour, plain boots, and a shadow
  // on the ground (inside .stick, which never moves, so it stays put while the body hops). The body is marked .sprite, so its poses snap like frames
  function body(head) {
    const [top, bot] = headSpan(head), B = (bot - top) / 2 * .84;
    const neck = bot - 3, hip = bot + B * .46, shoulder = bot + B * .14, foot = bot + B;
    const lx = B * .16, ly = foot - hip, ax = B * .48, ay = B * .3;
    const tube = (x, y, w, c, edge) => `<path d="M0 0l${f(x)} ${f(y)}" stroke="${edge}" stroke-width="${w + 5}"/><path d="M0 0l${f(x)} ${f(y)}" stroke="${c}" stroke-width="${w}"/>`;
    const tip = (kind, s) => kind === 'foot' ? `<path d="M${s === 'l' ? -8 : -4} -2h12q4 0 4 4v2h-16z" fill="#6a4a30" ${ln('#2a1a0e', 2.2)}/>` : `<circle r="4.4" fill="var(--skin)" ${ln('var(--skin-line)', 2.2)}/>`;
    const limb = (b, sub, s, x, y, kind, w, c, edge) => `<g class="${b} side-${s}">${tube(x / 2, y / 2, w, c, edge)}<g transform="translate(${f(x / 2)} ${f(y / 2)})"><g class="${sub}">${tube(x / 2, y / 2, w, c, edge)}<g transform="translate(${f(x / 2)} ${f(y / 2)})">${tip(kind, s)}</g></g></g></g>`;
    const at = (x, y, inner) => `<g transform="translate(${f(x)} ${f(y)})">${inner}</g>`;
    const smock = `M35 ${f(neck)}H65Q74 ${f(hip + 2)} 72 ${f(hip + 7)}H28Q26 ${f(hip + 2)} 35 ${f(neck)}Z`;
    const apron = `M40 ${f(neck + 5)}H60V${f(hip + 4)}Q50 ${f(hip + 8)} 40 ${f(hip + 4)}Z`;
    return { open: `<g class="stick sprite" style="--d:${f(ly * .24)}px;--j:${f(B * .8)}px" fill="none" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="50" cy="${f(foot + 3)}" rx="${f(B * .7)}" ry="${f(B * .12)}" fill="#000" opacity=".28"/>`
        + `<g class="lower">${at(45, hip, limb('thigh', 'shin', 'l', -lx, ly, 'foot', 6.6, 'var(--outfit-dark)', 'var(--outfit-line)'))}${at(55, hip, limb('thigh', 'shin', 'r', lx, ly, 'foot', 6.6, 'var(--outfit-dark)', 'var(--outfit-line)'))}</g>`
        + `<g class="upper"><g class="torso">${shade(`retro-smock-${head in HEADS ? head : 'round'}`, smock, V('outfit'), { dx: -5, dy: -3, w: 3.2 })}`
        + `<path d="${apron}" fill="#f2e8d0" ${ln('#7a6a4a', 2)}/><path d="M43 ${f(hip - 4)}H57" fill="none" ${ln('#d8c8a4', 1.6)}/>`
        + `<path d="M30 ${f(hip - 1)}Q50 ${f(hip + 2)} 70 ${f(hip - 1)}" fill="none" stroke="#c8a46a" stroke-width="3.2"/><path d="M46 ${f(hip)}l-3 7M47 ${f(hip)}l2 7" fill="none" ${ln('#c8a46a', 2)}/></g>`
        + `${at(36, shoulder, limb('arm', 'fore', 'l', -ax, ay, 'hand', 6, 'var(--outfit)', 'var(--outfit-line)'))}${at(64, shoulder, limb('arm', 'fore', 'r', ax, ay, 'hand', 6, 'var(--outfit)', 'var(--outfit-line)'))}`,
      close: '</g></g>' };
  }

  // the main agent is the village headman: a band of leaves round the head with a flower in front (which twinkles)
  const crown = (head) => `<g class="crown" transform="translate(50 ${headOf(head).top + 14})">
      <path d="M-32 6Q0 -10 32 6" fill="none" stroke="#2e6a1e" stroke-width="7" stroke-linecap="round"/>
      ${[-26, -16, -6, 6, 16, 26].map((x, i) => `<path transform="translate(${x} ${f(x * x / 140 - 2)}) rotate(${i < 3 ? -30 : 30})" d="M0 0Q6 -8 0 -14Q-6 -8 0 0Z" fill="#6aa84a" ${ln('#16340a', 1.6)}/>`).join('')}
      <circle r="6" cy="-3" fill="#f2f0e8" ${ln('#7a4a5a', 1.8)}/><circle class="gem" cx="0" cy="-3" r="2.6" fill="var(--bean)"/>
    </g>`;

  function random(seed = Math.random() * 1e9) {
    const r = rng(seed | 0), pick = (list) => list[Math.floor(r() * list.length)];
    return { ...Object.fromEntries(ORDER.map(k => [k, pick(names(k))])), hat: 'none', skin: pick(Object.keys(SKIN)), hairColor: pick(Object.keys(HAIR)), outfit: pick(Object.keys(OUTFIT)), scale: 1 };
  }

  // a relative from the same village: the same head and ears, a skin tone close by, and a few features (and maybe the outfit) of its own
  function derive(main, seed = 0) {
    return kin({ ...DEFAULT, ...main }, seed, {
      keep: { eyes: .5, mouth: .45, nose: .6, brows: .4, hair: .35, hairColor: .45, extra: .4, outfit: .3 },
      pool: (k) => k === 'hairColor' ? Object.keys(HAIR) : k === 'outfit' ? Object.keys(OUTFIT) : names(k),
      tone: { key: 'skin', list: Object.keys(SKIN) },
    });
  }

  const colors = (table) => Object.fromEntries(Object.entries(table).map(([n, v]) => [n, v[0]]));
  const editor = () => ({
    slots: [...ORDER, 'hat'].map(k => ({ key: k, options: names(k), fixed: false })),
    swatches: [{ key: 'skin', label: 'skin', colors: colors(SKIN) }, { key: 'hairColor', label: 'hair', colors: colors(HAIR) }, { key: 'outfit', label: 'outfit', colors: colors(OUTFIT) }],
  });

  // the map: the village, seen from above at a slight tilt. Grass dotted with flowers, every domain a homestead picked by its name (a thatched cottage
  // with a fenced garden, a market stall, a windmill or a barn), the base is the village square with its well, the ways are dirt paths between hedges,
  // and the web is the notice board where news gets pinned up (see map.js)
  const map = (() => {
    const GRASS = '#7ac05a', GRASS_D = '#5a9a44', DIRT = ['#d8b47a', '#b08a52', '#5a4220'], COBBLE = ['#c8c0b0', '#9a9284', '#4a4438'];
    const WALL = ['#f2e6c8', '#cdbd96', '#5a4a2a'], THATCH = ['#e0b45a', '#b08436', '#4a3410'], TILE = ['#c8563a', '#94382a', '#4a160e'], WOOD = ['#a8723e', '#7a4e26', '#2e1a08'];
    const roof = (w, h, c) => `<path d="M${-w} 0L0 ${-h}L${w} 0Z" fill="${c[0]}" ${ln(c[2], 2.4)}/><path d="M0 ${-h}L${w} 0H${f(w * .4)}Z" fill="${c[1]}"/><path d="M${-w} 0L0 ${-h}L${w} 0Z" fill="none" ${ln(c[2], 2.4)}/>`;
    const cottage = (x, y, k, r) => `<g transform="translate(${f(x)} ${f(y)}) scale(${k})"><rect x="-16" y="-6" width="32" height="20" fill="${WALL[0]}" ${ln(WALL[2], 2.4)}/><rect x="2" y="-6" width="14" height="20" fill="${WALL[1]}"/>`
      + `<path d="M-4 14V5H4V14" fill="${WOOD[1]}"/><rect x="-13" y="0" width="6" height="6" fill="#ffd86a" ${ln(WALL[2], 1.4)}/><g transform="translate(0 -5)">${roof(20, 18, r)}</g></g>`;
    const fence = (w, h) => `<path d="M${-w} ${h}H${w}M${-w} ${h - 6}H${w}" fill="none" ${ln(WOOD[1], 2)}/>` + [...Array(7)].map((_, i) => `<path d="M${f(-w + i * w / 3)} ${h + 3}V${h - 10}" fill="none" ${ln(WOOD[2], 2.4)}/>`).join('');
    const bush = (x, y, k = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${k})"><circle r="9" fill="#3e8a34" ${ln('#163a10', 2)}/><circle r="4" cx="-3" cy="-3" fill="#6ab84a"/></g>`;
    const ground = (r, seed, c) => `<path d="${Faces.blob(r, seed, { squash: .6, wob: .1 })}" fill="${c[1]}" transform="translate(3 5)"/><path d="${Faces.blob(r, seed, { squash: .6, wob: .1 })}" fill="${c[0]}" ${ln(c[2], 2.4)}/>`;
    const KINDS = [
      // a thatched cottage with a fenced vegetable garden
      (r, rnd) => cottage(-r * .25, -r * .12, 1.3, rnd() < .5 ? THATCH : TILE) + `<g transform="translate(${f(r * .45)} ${f(r * .1)})">${fence(18, 6)}<g fill="#3e8a34">${[-12, -4, 4, 12].map(x => `<circle cx="${x}" cy="-2" r="3"/>`).join('')}</g></g>`,
      // a market stall with a striped awning and crates
      (r) => `<rect x="-26" y="-14" width="52" height="22" fill="${WOOD[0]}" ${ln(WOOD[2], 2.4)}/><path d="M-30 -14L-26 -34H26L30 -14Z" fill="#f2f0e8" ${ln('#4a3e2a', 2.4)}/>`
        + [-22, -6, 10].map(x => `<path d="M${x} -34L${x - 2} -14H${x + 6}L${x + 8} -34Z" fill="#c8563a"/>`).join('') + `<g fill="#e0b45a" ${ln(WOOD[2], 1.6)}><circle cx="-12" cy="-8" r="4"/><circle cx="-2" cy="-8" r="4" fill="#c8563a"/><circle cx="10" cy="-8" r="4" fill="#7ab84a"/></g>`,
      // a windmill with four sails
      (r) => `<path d="M-14 12L-9 -30H9L14 12Z" fill="${WALL[0]}" ${ln(WALL[2], 2.4)}/><g transform="translate(0 -36)">${roof(14, 14, THATCH)}</g><g transform="translate(0 -32)">`
        + [0, 90, 180, 270].map(a => `<g transform="rotate(${a + 20})"><rect x="-3" y="-34" width="6" height="30" fill="#f2f0e8" ${ln(WOOD[2], 1.8)}/></g>`).join('') + `<circle r="4" fill="${WOOD[1]}"/></g><path d="M-4 12V2H4V12" fill="${WOOD[1]}"/>`,
      // a red barn with a hay loft
      (r) => `<rect x="-24" y="-16" width="48" height="30" fill="#b84a34" ${ln('#4a160e', 2.4)}/><path d="M-28 -14L-14 -32H14L28 -14Z" fill="#7a2e20" ${ln('#4a160e', 2.4)}/><path d="M-10 14V-2H10V14M-10 -2L10 14M10 -2L-10 14" fill="#f2e6c8" ${ln('#f2e6c8', 2)}/><rect x="-5" y="-26" width="10" height="8" fill="#e0b45a"/>`,
    ];
    return {
      backdrop: (w, h) => `<defs><pattern id="retro-meadow" width="120" height="96" patternUnits="userSpaceOnUse"><rect width="120" height="96" fill="${GRASS}"/>
          <g fill="${GRASS_D}"><path d="M12 22l2-5 2 5zM70 60l2-5 2 5zM96 14l2-5 2 5zM40 84l2-5 2 5z"/></g><g><circle cx="30" cy="40" r="2.4" fill="#fff"/><circle cx="88" cy="74" r="2.4" fill="#f2d24a"/><circle cx="104" cy="44" r="2.2" fill="#f2a0b8"/><circle cx="58" cy="12" r="2" fill="#fff"/></g></pattern></defs>
        <rect width="${w}" height="${h}" fill="url(#retro-meadow)"/>`,
      // the village square: a ring of cobbles round a stone well with a little roof, flower tubs and benches
      base: (seed) => ground(108, seed, COBBLE) + `<path d="${Faces.blob(70, seed + 3, { squash: .6, wob: .06 })}" fill="none" ${ln(COBBLE[1], 2)} stroke-dasharray="6 6"/>`
        + `<g transform="translate(0 -6)"><ellipse cy="8" rx="24" ry="10" fill="${COBBLE[1]}" ${ln(COBBLE[2], 2.4)}/><ellipse cy="4" rx="24" ry="10" fill="${COBBLE[0]}" ${ln(COBBLE[2], 2.4)}/><ellipse cy="4" rx="15" ry="6" fill="#2a4a7a"/>`
        + `<path d="M-20 4V-30M20 4V-30" fill="none" ${ln(WOOD[2], 4)}/><g transform="translate(0 -28)">${roof(28, 18, TILE)}</g><path d="M0 -26V-6" fill="none" ${ln(WOOD[2], 1.4)}/><rect x="-4" y="-8" width="8" height="7" fill="${WOOD[0]}" ${ln(WOOD[2], 1.4)}/></g>`
        + bush(-80, 6, 1.2) + bush(80, 0, 1.1) + bush(-60, 30) + bush(64, 32),
      // a homestead, picked by the name, on its own patch of trodden ground
      place: (name, seed, n) => { const r = 58 + Math.min(n, 4) * 3, rnd = rng(seed | 0);
        return ground(r, seed, ['#a8cc7a', '#88ac5a', '#3e5a1e']) + KINDS[Faces.hash(name + ':kind') % KINDS.length](r, rnd) + bush(-r * .7, r * .12, .9); },
      building: (name, seed) => cottage(0, 0, .8, (seed >>> 0) % 2 ? THATCH : TILE),
      // a dirt path between low hedges
      route: (x1, y1, x2, y2) => { const mx = (x1 + x2) / 2 + (y2 - y1) * .1, my = (y1 + y2) / 2 - (x2 - x1) * .1, d = `M${x1} ${y1}Q${f(mx)} ${f(my)} ${x2} ${y2}`;
        return `<path d="${d}" fill="none" stroke="#3e8a34" stroke-width="22" stroke-linecap="round" stroke-dasharray="1 15" opacity=".8"/><path d="${d}" fill="none" stroke="${DIRT[1]}" stroke-width="13" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${DIRT[0]}" stroke-width="8" stroke-linecap="round"/>`; },
      // the notice board, with news pinned to it
      sea: () => `<path d="M-24 10V-40M24 10V-40" fill="none" ${ln(WOOD[2], 5)}/><rect x="-30" y="-48" width="60" height="38" fill="${WOOD[0]}" ${ln(WOOD[2], 2.6)}/><path d="M-34 -48L0 -62L34 -48Z" fill="${WOOD[1]}" ${ln(WOOD[2], 2.4)}/>`
        + [[-22, -42, 14, 16, '#f2f0e8'], [-4, -44, 12, 14, '#f2e6a0'], [12, -40, 14, 18, '#f2f0e8'], [-18, -24, 16, 10, '#f2d0c8']].map(([x, y, w, hh, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${c}" ${ln('#7a6a4a', 1.2)}/><circle cx="${x + w / 2}" cy="${y + 2}" r="1.4" fill="#c8563a"/>`).join(''),
      // a wooden travel trunk, left at the edge of the square
      outside: () => `<ellipse cy="8" rx="26" ry="8" fill="#000" opacity=".15"/><rect x="-22" y="-26" width="44" height="30" rx="4" fill="${WOOD[0]}" ${ln(WOOD[2], 2.6)}/><path d="M-22 -10h44" ${ln(WOOD[2], 2)}/>`
        + `<rect x="-5" y="-16" width="10" height="8" rx="2" fill="${WOOD[1]}" ${ln(WOOD[2], 1.8)}/><rect x="-22" y="-26" width="6" height="30" fill="${WOOD[1]}" opacity=".5"/><rect x="16" y="-26" width="6" height="30" fill="${WOOD[1]}" opacity=".5"/>`,
    };
  })();

  return { name: 'retro', label: 'Retro RPG', emoji: '🗡️', description: 'Village folk drawn like 1990s role-playing game sprites: hard shading, heavy coloured outlines, homespun clothes and the hat of their trade.', compose, pieces, mood, hatFor, headSpan, body, crown, derive, random, editor, DEFAULT, map };
})());
