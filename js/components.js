/* Frequinntly components (React 18). Built from the Frequinntly Design System bundle. */

(() => {

const __ds_ns = (window.FrequinntlyDesignSystem_90cdbc = window.FrequinntlyDesignSystem_90cdbc || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/LetterSheet.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * A physical sheet of letter paper, lying on the desk, pulled out of an opened
 * envelope. Wraps the whole body of a letter. Folds are horizontal creases; the
 * envelope's front pocket overlaps the top of the sheet so the page reads as
 * having just come out of it.
 */
function LetterSheet({
  children,
  envelope = true,
  folds = 2,
  tilt = -0.35,
  tone = 'paper',
  width = 720,
  style,
  ...rest
}) {
  const flap = 26,
    pocket = 138,
    sheetTop = envelope ? 92 : 0,
    overhang = 30;
  const grain = (typeof window !== 'undefined' && window.FQ_ASSET_BASE || '/assets/') + 'paper-texture.png';
  const env = {
    paper: {
      front: 'var(--paper-100)',
      flapBg: '#eadfd3',
      edge: 'var(--paper-200)'
    },
    blush: {
      front: 'var(--bonbon-100)',
      flapBg: 'var(--bonbon-200)',
      edge: 'var(--bonbon-200)'
    }
  }[tone] || {
    front: 'var(--paper-100)',
    flapBg: '#eadfd3',
    edge: 'var(--paper-200)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      position: 'relative',
      maxWidth: width + overhang * 2,
      margin: '0 auto',
      padding: `${sheetTop}px var(--space-5) 0`,
      ...style
    }
  }), envelope && /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      top: flap,
      left: 'var(--space-5)',
      right: 'var(--space-5)',
      height: pocket,
      zIndex: 3,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: env.front,
      border: `1px solid ${env.edge}`,
      borderRadius: '0 0 var(--radius-sm) var(--radius-sm)',
      boxShadow: 'inset 0 7px 12px -8px rgba(1,33,105,.22), 0 10px 22px rgba(1,33,105,.09)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: pocket * 0.66,
      background: env.flapBg,
      clipPath: 'polygon(0 0, 50% 100%, 100% 0)'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2,
      marginLeft: overhang,
      marginRight: overhang,
      backgroundColor: '#fdfaf5',
      backgroundImage: `url(${grain}), radial-gradient(130% 80% at 50% 0%, #fffefc 0%, #fbf6ef 100%)`,
      backgroundSize: '300px 300px, 100% 100%',
      backgroundBlendMode: 'multiply, normal',
      border: '1px solid rgba(1,33,105,.05)',
      borderBottom: '1px solid rgba(107,90,75,.16)',
      /* the stack: paper thickness edges, a contact shadow, then the cast shadow */
      boxShadow: ['inset 0 1px 0 rgba(255,255,255,.95)', 'inset 0 -1px 0 rgba(255,255,255,.55)', '0 1px 0 #f6efe6', '0 2px 0 #f1e8dd', '0 3px 0 #ece1d4', '0 4px 0 #e6d9ca', '0 5px 1px rgba(107,90,75,.16)', '0 10px 18px rgba(1,33,105,.10)', '0 26px 44px rgba(1,33,105,.09)'].join(', '),
      transform: `rotate(${tilt}deg)`,
      padding: envelope ? '116px var(--space-8) var(--space-8)' : 'var(--space-8)'
    }
  }, Array.from({
    length: folds
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      height: 14,
      pointerEvents: 'none',
      top: `${(i + 1) * 100 / (folds + 1)}%`,
      background: 'linear-gradient(180deg, rgba(107,90,75,0) 0%, rgba(107,90,75,.09) 45%, rgba(107,90,75,.03) 52%, rgba(255,255,255,.9) 60%, rgba(255,255,255,0) 100%)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, children)));
}
Object.assign(__ds_scope, { LetterSheet });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/LetterSheet.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * The heart-Q mark, optionally with the wordmark. The mark is a supplied PNG;
 * it is never redrawn.
 */
function Logo({
  variant = 'lockup',
  size = 32,
  tagline = false,
  src,
  style,
  ...rest
}) {
  const resolved = src || (typeof window !== 'undefined' && window.FQ_ASSET_BASE || '/assets/') + 'logo-heart-q.png';
  const mark = /*#__PURE__*/React.createElement("img", {
    src: resolved,
    alt: "Frequinntly",
    style: {
      width: size,
      height: 'auto',
      flex: '0 0 auto'
    }
  });
  if (variant === 'mark') return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: 'inline-flex',
      ...style
    }
  }), mark);
  if (variant === 'wordmark') {
    return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: size * 0.78,
        fontWeight: 600,
        letterSpacing: 'var(--tracking-tight)',
        color: 'var(--text-heading)',
        ...style
      }
    }), "frequinntly");
  }
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: size * 0.28,
      ...style
    }
  }), mark, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: size * 0.7,
      fontWeight: 600,
      letterSpacing: 'var(--tracking-tight)',
      lineHeight: 1,
      color: 'var(--text-heading)'
    }
  }, "frequinntly"), tagline && /*#__PURE__*/React.createElement("span", {
    className: "fq-label",
    style: {
      fontSize: Math.max(10, size * 0.27)
    }
  }, "Frequently Answered by Quinn")));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/brand/Postmark.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** A cancelled-stamp postmark: rotated ring of Special Elite type. Use for dates,
 *  issue numbers, "read time" - anything that wants to feel stamped on. */
function Postmark({
  children,
  sub,
  tone = 'navy',
  rotate = -4,
  style,
  ...rest
}) {
  const colors = {
    navy: 'var(--navy-700)',
    wax: 'var(--wax-700)',
    melon: 'var(--melon-700)',
    tides: 'var(--tides-700)'
  };
  const c = colors[tone] || colors.navy;
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: 'inline-grid',
      justifyItems: 'center',
      gap: 1,
      padding: '7px 14px 6px',
      border: `1.5px solid ${c}`,
      borderRadius: 'var(--radius-pill)',
      color: c,
      opacity: 0.85,
      transform: `rotate(${rotate}deg)`,
      fontFamily: 'var(--font-stamp)',
      lineHeight: 1.1,
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-xs)',
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase'
    }
  }, children), sub && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      letterSpacing: 'var(--tracking-caps)',
      textTransform: 'uppercase',
      opacity: 0.8
    }
  }, sub));
}
Object.assign(__ds_scope, { Postmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Postmark.jsx", error: String((e && e.message) || e) }); }

// components/brand/WaxSeal.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: 44,
  md: 72,
  lg: 112,
  xl: 168
};

/**
 * The wax seal. Photographic by default (the real seal, shot on paper);
 * pass variant="flat" for a printed/CSS-drawn version when the photo would be
 * too heavy or needs to sit on a coloured field.
 */
function WaxSeal({
  size = 'md',
  variant = 'photo',
  rotate = -6,
  src,
  alt = 'Frequinntly wax seal',
  style,
  ...rest
}) {
  const base = typeof window !== 'undefined' && window.FQ_ASSET_BASE || '/assets/';
  const resolved = src || base + 'wax-seal-heart-transparent.png';
  const px = SIZES[size] || size;
  const box = {
    width: px,
    height: px,
    transform: `rotate(${rotate}deg)`,
    flex: '0 0 auto',
    ...style
  };
  if (variant === 'flat') {
    return /*#__PURE__*/React.createElement("span", _extends({
      "aria-hidden": "true"
    }, rest, {
      style: {
        ...box,
        display: 'grid',
        placeItems: 'center',
        borderRadius: 'var(--radius-seal)',
        background: 'radial-gradient(circle at 34% 28%, var(--seal-emboss) 0%, var(--seal-wax) 46%, var(--seal-wax-rim) 100%)',
        boxShadow: 'var(--shadow-seal)',
        color: 'var(--wax-700)',
        fontFamily: 'var(--font-display)',
        fontSize: px * 0.42,
        lineHeight: 1,
        fontWeight: 600
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        opacity: 0.75,
        marginTop: -px * 0.03
      }
    }, "Q"));
  }
  return /*#__PURE__*/React.createElement("img", _extends({
    src: resolved,
    alt: alt
  }, rest, {
    style: {
      ...box,
      filter: 'drop-shadow(0 3px 6px rgba(201,115,143,.28))'
    }
  }));
}
Object.assign(__ds_scope, { WaxSeal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/WaxSeal.jsx", error: String((e && e.message) || e) }); }

// components/brand/EnvelopeCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  paper: {
    bg: 'var(--surface-envelope)',
    flap: 'var(--paper-200)',
    border: 'var(--paper-200)'
  },
  blush: {
    bg: 'var(--bonbon-100)',
    flap: 'var(--bonbon-200)',
    border: 'var(--bonbon-200)'
  },
  sky: {
    bg: 'var(--tides-100)',
    flap: '#cdeef5',
    border: '#cdeef5'
  }
};

/**
 * The house container: a paper envelope. The flap is a clipped triangle and the
 * wax seal sits where it closes.
 */
const SEAL_PX = {
  sm: 44,
  md: 72,
  lg: 112,
  xl: 168
};
function EnvelopeCard({
  children,
  open = false,
  seal = true,
  sealSize = 'md',
  tone = 'paper',
  flapHeight = 74,
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.paper;
  const h = open ? 0 : flapHeight;
  const sp = SEAL_PX[sealSize] || 72;
  const padTop = open ? seal ? sp + 2 : 40 : h + 34;
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      position: 'relative',
      background: t.bg,
      border: `1px solid ${t.border}`,
      borderRadius: 'var(--radius-sm)',
      boxShadow: 'var(--shadow-card)',
      ...style
    }
  }), !open && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: h,
      background: t.flap,
      clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
      boxShadow: 'var(--shadow-inset-fold)'
    }
  }), seal && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: open ? -18 : h - 20,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.WaxSeal, {
    size: sealSize
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      padding: 'var(--space-6)',
      paddingTop: padTop
    }
  }, children));
}
Object.assign(__ds_scope, { EnvelopeCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/EnvelopeCard.jsx", error: String((e && e.message) || e) }); }

// components/content/Aside.jsx
try { (() => {
const TONES = {
  note: {
    bg: 'var(--bonbon-100)',
    bar: 'var(--bonbon-500)',
    label: 'a note'
  },
  ps: {
    bg: 'var(--melon-100)',
    bar: 'var(--melon-500)',
    label: 'p.s.'
  },
  disclaimer: {
    bg: 'var(--tides-100)',
    bar: 'var(--tides-500)',
    label: 'for the record'
  }
};

/** A margin note in the flow of an essay. Set in the mono face so it reads as an interruption. */
function Aside({
  children,
  tone = 'note',
  label,
  style
}) {
  const t = TONES[tone] || TONES.note;
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      background: t.bg,
      borderTop: `2px solid ${t.bar}`,
      padding: 'var(--space-5)',
      margin: 'var(--space-6) 0',
      borderRadius: '0 0 var(--radius-sm) var(--radius-sm)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "fq-label",
    style: {
      display: 'block',
      marginBottom: 'var(--space-2)',
      color: 'var(--text-muted)'
    }
  }, label || t.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-body)',
      color: 'var(--text-body)'
    }
  }, children));
}
Object.assign(__ds_scope, { Aside });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Aside.jsx", error: String((e && e.message) || e) }); }

// components/content/PullQuote.jsx
try { (() => {
/** A pulled line from the essay, set large in Playfair italic. */
function PullQuote({
  children,
  attribution,
  align = 'left',
  style
}) {
  return /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: 'var(--space-7) 0',
      paddingLeft: align === 'left' ? 'var(--space-5)' : 0,
      borderLeft: align === 'left' ? '2px solid var(--accent-primary)' : 'none',
      textAlign: align === 'center' ? 'center' : 'left',
      ...style
    }
  }, /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontWeight: 400,
      fontSize: 'var(--text-lg)',
      lineHeight: 'var(--leading-snug)',
      color: 'var(--text-heading)',
      textWrap: 'pretty'
    }
  }, children), attribution && /*#__PURE__*/React.createElement("figcaption", {
    className: "fq-label",
    style: {
      marginTop: 'var(--space-3)'
    }
  }, attribution));
}
Object.assign(__ds_scope, { PullQuote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PullQuote.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    padding: '7px 14px',
    fontSize: 'var(--text-xs)'
  },
  md: {
    padding: '11px 20px',
    fontSize: 'var(--text-sm)'
  },
  lg: {
    padding: '14px 28px',
    fontSize: 'var(--text-md)'
  }
};
const VARIANTS = {
  primary: {
    background: 'var(--navy-700)',
    color: 'var(--text-on-dark)',
    border: '1px solid var(--navy-700)'
  },
  secondary: {
    background: 'transparent',
    color: 'var(--navy-700)',
    border: '1px solid var(--navy-700)'
  },
  wax: {
    background: 'var(--wax-500)',
    color: 'var(--navy-900)',
    border: '1px solid var(--wax-600)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--text-link)',
    border: '1px solid transparent'
  }
};
const HOVER = {
  primary: {
    background: 'var(--navy-900)'
  },
  secondary: {
    background: 'var(--bonbon-100)'
  },
  wax: {
    background: 'var(--wax-600)'
  },
  ghost: {
    background: 'var(--bonbon-100)',
    color: 'var(--navy-700)'
  }
};

/** The one button. Square-ish corners, typewriter caps label, no gradients. */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  as = 'button',
  disabled = false,
  iconLeft,
  iconRight,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({}, rest, {
    disabled: Tag === 'button' ? disabled : undefined,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 'var(--space-2)',
      fontFamily: 'var(--font-mono)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-caps)',
      borderRadius: 'var(--radius-sm)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      textDecoration: 'none',
      transition: 'var(--transition-hover), transform var(--dur-instant) var(--ease-standard)',
      opacity: disabled ? 0.42 : 1,
      lineHeight: 1.1,
      ...SIZES[size],
      ...VARIANTS[variant],
      ...(hover && !disabled ? HOVER[variant] : null),
      transform: press && !disabled ? 'translateY(1px)' : 'none',
      ...style
    }
  }), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** A sheet of paper. Hairline border, warm low shadow, near-square corners. */
function Card({
  children,
  tone = 'card',
  interactive = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const bg = {
    card: 'var(--surface-card)',
    sunken: 'var(--surface-sunken)',
    accent: 'var(--surface-accent)'
  }[tone] || 'var(--surface-card)';
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    onMouseEnter: () => interactive && setHover(true),
    onMouseLeave: () => interactive && setHover(false),
    style: {
      background: bg,
      border: '1px solid var(--border-hairline)',
      borderRadius: 'var(--radius-md)',
      boxShadow: hover ? 'var(--shadow-lifted)' : 'var(--shadow-card)',
      padding: 'var(--space-6)',
      borderColor: hover ? 'var(--border-accent)' : 'var(--border-hairline)',
      transition: 'box-shadow var(--dur-base) var(--ease-standard), border-color var(--dur-base) var(--ease-standard)',
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Rule.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** A section divider. "ornament" centres a small heart-Q glyph on the rule. */
function Rule({
  variant = 'hairline',
  style,
  ...rest
}) {
  if (variant === 'ornament') {
    return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-4)',
        color: 'var(--border-hairline)',
        margin: 'var(--space-7) 0',
        ...style
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        height: 1,
        background: 'currentColor'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: 'var(--text-sm)',
        color: 'var(--wax-600)',
        letterSpacing: 'var(--tracking-caps)'
      }
    }, "\u2661"), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        height: 1,
        background: 'currentColor'
      }
    }));
  }
  if (variant === 'dotted') {
    return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
      style: {
        borderTop: '1px dashed var(--paper-200)',
        margin: 'var(--space-6) 0',
        ...style
      }
    }));
  }
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      borderTop: '1px solid var(--border-hairline)',
      margin: 'var(--space-6) 0',
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Rule });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Rule.jsx", error: String((e && e.message) || e) }); }

// components/content/SignOff.jsx
try { (() => {
/** The end of a letter: closing line, name, seal. */
function SignOff({
  closing = 'Write back,',
  name = 'Quinn',
  ps,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-7)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Rule, {
    variant: "dotted"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-5)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--text-md)',
      color: 'var(--text-muted)'
    }
  }, closing), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '2px 0 0',
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-xl)',
      fontStyle: 'italic',
      color: 'var(--text-heading)',
      lineHeight: 1.1
    }
  }, name)), /*#__PURE__*/React.createElement(__ds_scope.WaxSeal, {
    size: "lg",
    rotate: 7
  })), ps && /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--space-5)',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, ps));
}
Object.assign(__ds_scope, { SignOff });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SignOff.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  neutral: {
    background: 'var(--paper-100)',
    color: 'var(--text-muted)',
    border: 'var(--paper-200)'
  },
  pink: {
    background: 'var(--bonbon-200)',
    color: 'var(--wax-700)',
    border: 'var(--bonbon-300)'
  },
  melon: {
    background: 'var(--melon-100)',
    color: 'var(--melon-700)',
    border: '#f8d6b8'
  },
  tides: {
    background: 'var(--tides-100)',
    color: 'var(--tides-700)',
    border: '#c3e9f1'
  },
  navy: {
    background: 'var(--navy-100)',
    color: 'var(--navy-700)',
    border: '#c3cee3'
  }
};

/** A topic tag. Reader-facing taxonomy: "advice", "opinions", "things i love". */
function Tag({
  children,
  tone = 'neutral',
  as = 'span',
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.neutral;
  const Tag_ = as;
  return /*#__PURE__*/React.createElement(Tag_, _extends({}, rest, {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '3px 10px 2px',
      background: t.background,
      color: t.color,
      border: `1px solid ${t.border}`,
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      textTransform: 'lowercase',
      letterSpacing: 'var(--tracking-wide)',
      textDecoration: 'none',
      transition: 'var(--transition-hover)',
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/content/LetterCard.jsx
try { (() => {
/** A post preview, laid out like an addressed letter: number, date, subject line, first line. */
function LetterCard({
  number,
  date,
  title,
  dek,
  topic,
  topicTone = 'pink',
  readTime,
  href = '#',
  style
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'grid',
      gap: 'var(--space-3)',
      padding: 'var(--space-5) 0',
      borderTop: '1px solid var(--border-hairline)',
      textDecoration: 'none',
      color: 'inherit',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 'var(--space-4)',
      flexWrap: 'wrap'
    }
  }, number != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      letterSpacing: 'var(--tracking-caps)',
      color: 'var(--wax-600)'
    }
  }, "NO. ", String(number).padStart(3, '0')), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      letterSpacing: 'var(--tracking-caps)',
      color: 'var(--text-faint)',
      textTransform: 'uppercase'
    }
  }, date), readTime && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      color: 'var(--text-faint)'
    }
  }, readTime)), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-lg)',
      fontWeight: 500,
      color: 'var(--text-heading)',
      lineHeight: 'var(--leading-snug)',
      textDecoration: hover ? 'underline' : 'none',
      textDecorationColor: 'var(--accent-primary)',
      textDecorationThickness: '2px',
      textUnderlineOffset: '4px'
    }
  }, title), dek && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: 'var(--measure-prose)',
      color: 'var(--text-muted)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--leading-body)'
    }
  }, dek), topic && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    tone: topicTone
  }, topic)));
}
Object.assign(__ds_scope, { LetterCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/LetterCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** A checkbox that ticks with a hand-drawn-feeling ✓ in wax pink. */
function Checkbox({
  label,
  checked,
  onChange,
  disabled,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'flex-start',
      gap: 'var(--space-3)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    disabled: disabled
  }, rest, {
    style: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1
    }
  })), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 18,
      height: 18,
      flex: '0 0 auto',
      marginTop: 3,
      display: 'grid',
      placeItems: 'center',
      border: `1.5px solid ${checked ? 'var(--navy-700)' : 'var(--paper-200)'}`,
      borderRadius: 'var(--radius-xs)',
      background: checked ? 'var(--bonbon-200)' : 'var(--surface-card)',
      color: 'var(--navy-700)',
      fontFamily: 'var(--font-display)',
      fontSize: 13,
      lineHeight: 1,
      transition: 'var(--transition-hover)'
    }
  }, checked ? '✓' : ''), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)'
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** A ruled-line field: underline only, like writing on paper. */
function Input({
  label,
  hint,
  error,
  id,
  style,
  wrapStyle,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: 'grid',
      gap: 'var(--space-2)',
      ...wrapStyle
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    className: "fq-label"
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: fid
  }, rest, {
    onFocus: e => {
      setFocus(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      rest.onBlur && rest.onBlur(e);
    },
    style: {
      font: 'inherit',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-body)',
      background: 'transparent',
      border: 'none',
      borderBottom: `1.5px solid ${error ? 'var(--wax-700)' : focus ? 'var(--navy-700)' : 'var(--paper-200)'}`,
      padding: '8px 2px',
      outline: 'none',
      borderRadius: 0,
      transition: 'border-color var(--dur-fast) var(--ease-standard)',
      ...style
    }
  })), (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      color: error ? 'var(--wax-700)' : 'var(--text-faint)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/SubscribeForm.jsx
try { (() => {
/** The subscribe form. On submit it seals: the form is replaced by the wax seal. */
function SubscribeForm({
  cta = 'Seal it',
  note = "One letter every other Sunday. Unsubscribe whenever, no hard feelings.",
  onSubmit,
  style
}) {
  const [email, setEmail] = React.useState('');
  const [sent, setSent] = React.useState(false);
  if (sent) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        justifyItems: 'center',
        gap: 'var(--space-3)',
        padding: 'var(--space-4) 0',
        ...style
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.WaxSeal, {
      size: "lg",
      rotate: -8
    }), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--text-xs)',
        color: 'var(--text-muted)'
      }
    }, "Sealed. Check your inbox."));
  }
  return /*#__PURE__*/React.createElement("form", {
    style: {
      display: 'grid',
      gap: 'var(--space-4)',
      ...style
    },
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
      onSubmit && onSubmit(email);
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-4)',
      alignItems: 'flex-end',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Input, {
    label: "Your email",
    type: "email",
    required: true,
    placeholder: "you@somewhere.com",
    value: email,
    onChange: e => setEmail(e.target.value),
    wrapStyle: {
      flex: '1 1 220px'
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "wax",
    type: "submit"
  }, cta)), note && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      color: 'var(--text-faint)'
    }
  }, note));
}
Object.assign(__ds_scope, { SubscribeForm });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SubscribeForm.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** A multi-line field on ruled paper. */
function Textarea({
  label,
  hint,
  rows = 4,
  id,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || React.useId();
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      display: 'grid',
      gap: 'var(--space-2)'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    className: "fq-label"
  }, label), /*#__PURE__*/React.createElement("textarea", _extends({
    id: fid,
    rows: rows
  }, rest, {
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      font: 'inherit',
      fontSize: 'var(--text-sm)',
      lineHeight: 1.7,
      color: 'var(--text-body)',
      background: 'repeating-linear-gradient(var(--surface-card) 0 25px, var(--paper-100) 25px 26px)',
      border: `1px solid ${focus ? 'var(--navy-700)' : 'var(--paper-200)'}`,
      borderRadius: 'var(--radius-sm)',
      padding: '4px 10px',
      outline: 'none',
      resize: 'vertical',
      transition: 'border-color var(--dur-fast) var(--ease-standard)',
      ...style
    }
  })), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      color: 'var(--text-faint)'
    }
  }, hint));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
/** The footer: address block, small links, no columns of marketing. */
function SiteFooter({
  links = [['Letters', '#'], ['Archive', '#'], ['About', '#'], ['RSS', '#']],
  style
}) {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: '1px solid var(--border-hairline)',
      marginTop: 'var(--stack-section)',
      padding: 'var(--space-7) var(--page-pad-x)',
      display: 'flex',
      gap: 'var(--space-6)',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    variant: "mark",
    size: 26
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      color: 'var(--text-faint)',
      lineHeight: 1.7
    }
  }, "frequinntly.com", /*#__PURE__*/React.createElement("br", null), "Frequently Answered by Quinn", /*#__PURE__*/React.createElement("br", null), "Written in Times New Roman, on purpose.")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 'var(--space-5)',
      flexWrap: 'wrap'
    }
  }, links.map(([label, href]) => /*#__PURE__*/React.createElement("a", {
    key: label,
    href: href,
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-caps)',
      color: 'var(--text-muted)',
      textDecoration: 'none'
    }
  }, label))));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteHeader.jsx
try { (() => {
/** The site header: mark on the left, plain text links on the right. */
function SiteHeader({
  active = 'Letters',
  items = ['Letters', 'Archive', 'About', 'Ask'],
  onNavigate,
  style
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-6)',
      padding: 'var(--space-5) var(--page-pad-x)',
      borderBottom: '1px solid var(--border-hairline)',
      background: 'color-mix(in srgb, var(--surface-page) 88%, transparent)',
      backdropFilter: 'blur(8px)',
      position: 'sticky',
      top: 0,
      zIndex: 20,
      ...style
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate(items[0]);
    },
    style: {
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    size: 30
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 'var(--space-5)',
      alignItems: 'center'
    }
  }, items.map(it => /*#__PURE__*/React.createElement("a", {
    key: it,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate(it);
    },
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-2xs)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-caps)',
      textDecoration: 'none',
      color: it === active ? 'var(--navy-700)' : 'var(--text-muted)',
      borderBottom: it === active ? '1.5px solid var(--accent-primary)' : '1.5px solid transparent',
      paddingBottom: 3,
      transition: 'var(--transition-hover)'
    }
  }, it))));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteHeader.jsx", error: String((e && e.message) || e) }); }

__ds_ns.EnvelopeCard = __ds_scope.EnvelopeCard;

__ds_ns.LetterSheet = __ds_scope.LetterSheet;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Postmark = __ds_scope.Postmark;

__ds_ns.WaxSeal = __ds_scope.WaxSeal;

__ds_ns.Aside = __ds_scope.Aside;

__ds_ns.LetterCard = __ds_scope.LetterCard;

__ds_ns.PullQuote = __ds_scope.PullQuote;

__ds_ns.SignOff = __ds_scope.SignOff;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Rule = __ds_scope.Rule;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.SubscribeForm = __ds_scope.SubscribeForm;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

})();
