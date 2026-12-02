/* The frequinntly.com screens. Letters come from content/letters.js. */
(() => {
const __ds_ns = window.FrequinntlyDesignSystem_90cdbc;

// ui_kits/website/About.jsx
try { (() => {
/* About: who Quinn is, and the standing answers to the four questions. */
const {
  WaxSeal,
  Card,
  Rule,
  Tag,
  PullQuote
} = window.FrequinntlyDesignSystem_90cdbc;
const FAQS = [['Why "Frequently Answered"?', 'Because I kept writing the same email to different people. At some point it was cheaper to write it once, properly, and send it to everyone.'], ['How often do these go out?', 'Every other Sunday. I have missed three in two years, all in the same month, and I am not going to explain that month.'], ['Can I write back?', 'Please do. Every letter ends with a reply address and I read all of them.'], ['Is that really Times New Roman?', 'It is. I like that it looks like something a person typed rather than something a company shipped.']];
function About() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--column-max)',
      margin: '0 auto',
      padding: 'var(--space-9) var(--page-pad-x) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-7)',
      alignItems: 'flex-start',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 340px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "fq-label"
  }, "Who is writing"), /*#__PURE__*/React.createElement("h1", {
    style: {
      marginTop: 'var(--space-4)',
      fontSize: 'var(--text-2xl)'
    }
  }, "Hi, I am Quinn"), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--space-5)',
      fontSize: 'var(--text-md)'
    }
  }, "I write about decisions: the ones I have made badly, the ones I got asked about afterwards, and the reasoning I wish someone had shown me at the time."), /*#__PURE__*/React.createElement("p", null, "This is not a strategy. It is a mailing list I started because friends kept asking me things and I kept giving better answers over email than in person.")), /*#__PURE__*/React.createElement(WaxSeal, {
    size: "xl",
    rotate: 6
  })), /*#__PURE__*/React.createElement(PullQuote, {
    align: "center"
  }, "If you have read this far we are basically friends, so: write back."), /*#__PURE__*/React.createElement(Rule, {
    variant: "ornament"
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--text-lg)'
    }
  }, "The four questions"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-4)',
      marginTop: 'var(--space-5)'
    }
  }, FAQS.map(([q, a]) => /*#__PURE__*/React.createElement(Card, {
    key: q,
    tone: "card"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 'var(--text-md)',
      fontFamily: 'var(--font-display)'
    }
  }, q), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 'var(--space-3) 0 0',
      fontSize: 'var(--text-sm)',
      color: 'var(--text-body)'
    }
  }, a)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      marginTop: 'var(--space-6)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "pink"
  }, "advice"), /*#__PURE__*/React.createElement(Tag, {
    tone: "melon"
  }, "opinions"), /*#__PURE__*/React.createElement(Tag, {
    tone: "tides"
  }, "things i love"), /*#__PURE__*/React.createElement(Tag, {
    tone: "navy"
  }, "letters")));
}
Object.assign(window, {
  About
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/About.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Ask.jsx
try { (() => {
/* Ask: the reader writes to Quinn. Notepaper, ruled lines, sealed on send. */
const {
  EnvelopeCard,
  Input,
  Textarea,
  Checkbox,
  Button,
  WaxSeal,
  Postmark,
  Rule
} = window.FrequinntlyDesignSystem_90cdbc;
function Ask() {
  const [sent, setSent] = React.useState(false);
  const [anon, setAnon] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 640,
      margin: '0 auto',
      padding: 'var(--space-9) var(--page-pad-x) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 'var(--space-7)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "fq-label"
  }, "Ask me anything"), /*#__PURE__*/React.createElement("h1", {
    style: {
      marginTop: 'var(--space-4)',
      fontSize: 'var(--text-2xl)'
    }
  }, "Write to me"), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--space-4)',
      color: 'var(--text-muted)',
      fontSize: 'var(--text-sm)'
    }
  }, "Good questions become letters. I will always ask before I quote you.")), /*#__PURE__*/React.createElement(EnvelopeCard, {
    open: true,
    tone: "sky",
    sealSize: "lg"
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      justifyItems: 'center',
      gap: 'var(--space-4)',
      padding: 'var(--space-6) 0'
    }
  }, /*#__PURE__*/React.createElement(Postmark, {
    tone: "tides",
    sub: "in the post"
  }, "Sent"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--text-md)',
      textAlign: 'center',
      maxWidth: '32ch'
    }
  }, "It is on its way. If I write back it will come from quinn@frequinntly.com."), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    onClick: () => setSent(false)
  }, "Write another")) : /*#__PURE__*/React.createElement("form", {
    style: {
      display: 'grid',
      gap: 'var(--space-5)'
    },
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-5)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Your name",
    placeholder: "Optional",
    wrapStyle: {
      flex: '1 1 180px'
    }
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Your email",
    type: "email",
    required: true,
    placeholder: "you@somewhere.com",
    wrapStyle: {
      flex: '1 1 180px'
    }
  })), /*#__PURE__*/React.createElement(Textarea, {
    label: "What do you want to ask?",
    rows: 5,
    required: true,
    placeholder: "Be as specific as you can stand to be."
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Ask me before using this in a letter",
    checked: anon,
    onChange: () => setAnon(!anon)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "wax",
    type: "submit"
  }, "Seal and send")))));
}
Object.assign(window, {
  Ask
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Ask.jsx", error: String((e && e.message) || e) }); }

// Letters, Archive, a single letter, and the app shell. They read window.FQ_LETTERS (content/letters.js).
try { (() => {
const h = React.createElement;
const NS = window.FrequinntlyDesignSystem_90cdbc;
const { WaxSeal, Postmark, EnvelopeCard, Button, Tag, Rule, LetterCard, SubscribeForm, PullQuote, Aside, SignOff, LetterSheet, SiteHeader, SiteFooter } = NS;

const TONES = { 'advice': 'pink', 'opinions': 'melon', 'things i love': 'tides', 'letters': 'navy' };
const toneOf = topic => TONES[String(topic || '').toLowerCase()] || 'neutral';
const pad = n => String(n).padStart(3, '0');
const letters = () => (Array.isArray(window.FQ_LETTERS) ? window.FQ_LETTERS : [])
  .filter(l => l && l.title)
  .slice()
  .sort((a, b) => (b.number || 0) - (a.number || 0));
const countWord = n => n === 1 ? '1 letter' : n + ' letters';
const scrollToSubscribe = () => { const el = document.getElementById('subscribe'); if (el) el.scrollIntoView({ behavior: 'smooth' }); };
const meta = { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', letterSpacing: 'var(--tracking-caps)', textTransform: 'uppercase', color: 'var(--text-faint)' };

function Subscribe({ title, line }) {
  return h('section', { id: 'subscribe', style: { maxWidth: 640, margin: '0 auto', padding: 'var(--stack-section) var(--page-pad-x) 0' } },
    h(EnvelopeCard, { open: true, tone: 'blush', sealSize: 'lg' },
      h('div', { style: { textAlign: 'center', marginBottom: 'var(--space-5)' } },
        h('h2', { style: { fontSize: 'var(--text-xl)' } }, title),
        line && h('p', { style: { margin: 'var(--space-3) 0 0', color: 'var(--text-muted)', fontSize: 'var(--text-sm)' } }, line)),
      h(SubscribeForm, null)));
}

function Masthead({ newest, onOpen, onNavigate }) {
  return h('section', { style: { padding: 'var(--space-9) var(--page-pad-x) var(--space-7)', maxWidth: 'var(--page-max)', margin: '0 auto' } },
    h('div', { style: { display: 'flex', gap: 'var(--space-8)', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap' } },
      h('div', { style: { flex: '1 1 420px' } },
        h('span', { className: 'fq-label' }, 'Frequently Answered by Quinn'),
        h('h1', { style: { marginTop: 'var(--space-4)', fontSize: 'var(--text-4xl)', fontWeight: 600, maxWidth: '18ch' } }, "It's on my mind so I'm putting it on yours too"),
        h('p', { style: { marginTop: 'var(--space-5)', maxWidth: '48ch', fontSize: 'var(--text-md)', color: 'var(--text-muted)' } },
          "Letters from me to you on the things I've been thinking about. Share, laugh, agree, disagree; it's all good with me as long as you're having fun! Written whenever I feel like it, read whenever you feel like it."),
        h('div', { style: { display: 'flex', gap: 'var(--space-4)', marginTop: 'var(--space-6)', flexWrap: 'wrap' } },
          newest
            ? h(Button, { variant: 'primary', onClick: () => onOpen(newest.number) }, 'Start with no. ' + pad(newest.number))
            : h(Button, { variant: 'primary', onClick: scrollToSubscribe }, 'Get the first one'),
          newest && h(Button, { variant: 'ghost', onClick: () => onNavigate('Archive') }, 'Read the archive'))),
      h('div', { style: { flex: '0 0 auto', paddingTop: 'var(--space-5)', display: 'grid', justifyItems: 'center', gap: 'var(--space-5)' } },
        h(WaxSeal, { size: 'xl', rotate: -7 }),
        h(Postmark, { sub: 'frequinntly.com' }, 'Est. 2026'))));
}

function LatestLetter({ letter, onOpen }) {
  return h('section', { style: { maxWidth: 'var(--page-max)', margin: '0 auto', padding: '0 var(--page-pad-x)' } },
    h('div', { style: { background: 'var(--surface-card)', border: '1px solid var(--border-hairline)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-card)', padding: 'var(--space-7)' } },
      h('div', { style: { display: 'flex', gap: 'var(--space-4)', alignItems: 'center', marginBottom: 'var(--space-4)' } },
        h('span', { className: 'fq-label', style: { color: 'var(--wax-600)' } }, 'Newest letter'),
        h('span', { style: { flex: 1, height: 1, background: 'var(--border-hairline)' } }),
        letter.topic && h(Tag, { tone: toneOf(letter.topic) }, letter.topic)),
      h('h2', { style: { fontSize: 'var(--text-2xl)', fontWeight: 600, maxWidth: '28ch' } }, letter.title),
      letter.dek && h('p', { style: { marginTop: 'var(--space-4)', marginBottom: 0, maxWidth: 'var(--measure-prose)', fontSize: 'var(--text-md)' } }, letter.dek),
      h('div', { style: { display: 'flex', gap: 'var(--space-5)', alignItems: 'center', marginTop: 'var(--space-6)', flexWrap: 'wrap' } },
        h(Button, { variant: 'wax', onClick: () => onOpen(letter.number) }, 'Open the letter'),
        h('span', { style: meta }, ['No. ' + pad(letter.number), letter.date, letter.readTime].filter(Boolean).join(' · ')))));
}

function Row({ l, onOpen }) {
  return h(LetterCard, { number: l.number, date: l.date, readTime: l.readTime, title: l.title, dek: l.dek, topic: l.topic, topicTone: toneOf(l.topic),
    href: '#letter-' + l.number, onClick: e => { e.preventDefault(); onOpen(l.number); } });
}

function Home({ onOpen, onNavigate }) {
  const all = letters();
  const newest = all[0];
  return h('div', null,
    h(Masthead, { newest, onOpen, onNavigate }),
    newest && h(LatestLetter, { letter: newest, onOpen }),
    all.length > 1 && h('section', { style: { maxWidth: 'var(--page-max)', margin: '0 auto', padding: 'var(--space-9) var(--page-pad-x) 0' } },
      h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 'var(--space-5)' } },
        h('h2', { style: { fontSize: 'var(--text-xl)' } }, 'Earlier letters'),
        h('a', { href: '#archive', style: { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', letterSpacing: 'var(--tracking-caps)', textTransform: 'uppercase' } }, 'All ' + all.length)),
      h('div', null, all.slice(1, 5).map(l => h(Row, { key: l.number, l, onOpen })))),
    h(Subscribe, { title: 'Letters, every other Sunday', line: newest ? null : 'The first one is on its way.' }));
}

const TOPICS = [['everything', 'neutral'], ['advice', 'pink'], ['opinions', 'melon'], ['things i love', 'tides'], ['letters', 'navy']];
function Archive({ onOpen }) {
  const [topic, setTopic] = React.useState('everything');
  const all = letters();
  const shown = all.filter(l => topic === 'everything' || String(l.topic || '').toLowerCase() === topic);
  return h('div', { style: { maxWidth: 'var(--page-max)', margin: '0 auto', padding: 'var(--space-8) var(--page-pad-x) 0' } },
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-6)', flexWrap: 'wrap' } },
      h('div', null,
        h('h1', { style: { fontSize: 'var(--text-2xl)' } }, 'Everything I have sent'),
        h('p', { style: { marginTop: 'var(--space-3)', color: 'var(--text-muted)', fontSize: 'var(--text-sm)' } },
          all.length ? countWord(all.length) + ' so far. Newest at the top.' : 'Nothing here yet. The first letter is on its way.')),
      h(Postmark, { sub: countWord(all.length) }, 'Archive')),
    all.length > 0 && h('div', { style: { display: 'flex', gap: 'var(--space-3)', margin: 'var(--space-6) 0 var(--space-2)', flexWrap: 'wrap' } },
      TOPICS.map(([t, tone]) => h(Tag, { key: t, tone: topic === t ? tone : 'neutral', as: 'button', onClick: () => setTopic(t),
        style: { cursor: 'pointer', opacity: topic === t ? 1 : 0.72, fontFamily: 'var(--font-mono)' } }, t))),
    h('div', null, shown.map(l => h(Row, { key: l.number, l, onOpen }))),
    all.length > 0 && !shown.length && h('p', { style: { padding: 'var(--space-7) 0', color: 'var(--text-faint)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' } }, 'Nothing filed under that yet.'),
    !all.length && h('div', { style: { padding: 'var(--space-8) 0', display: 'grid', justifyItems: 'center' } }, h(Rule, { variant: 'ornament', style: { width: '100%', maxWidth: 480 } })));
}

function Body({ parts }) {
  let first = true;
  return (parts || []).map((p, i) => {
    if (p && typeof p === 'object' && p.quote) return h(PullQuote, { key: i }, p.quote);
    if (p && typeof p === 'object' && p.aside) return h(Aside, { key: i, tone: p.tone || 'note' }, p.aside);
    const text = String(p || '');
    if (!text) return null;
    if (first) {
      first = false;
      return h('p', { key: i, style: { fontSize: 'var(--text-md)' } },
        h('span', { style: { float: 'left', fontFamily: 'var(--font-display)', fontSize: 68, lineHeight: 0.82, paddingRight: 10, paddingTop: 4, color: 'var(--wax-700)' } }, text.charAt(0)),
        text.slice(1));
    }
    return h('p', { key: i }, text);
  });
}

function Letter({ number, onNavigate }) {
  const all = letters();
  const l = all.find(x => String(x.number) === String(number)) || all[0];
  if (!l) {
    return h('div', { style: { maxWidth: 640, margin: '0 auto', padding: 'var(--space-9) var(--page-pad-x) 0', textAlign: 'center' } },
      h('h1', { style: { fontSize: 'var(--text-2xl)' } }, 'That letter has not been sent yet'),
      h('p', { style: { marginTop: 'var(--space-4)', color: 'var(--text-muted)' } }, 'It might still be in my drafts.'),
      h(Button, { variant: 'ghost', onClick: () => onNavigate('Letters') }, 'Back to letters'));
  }
  return h('div', { style: { background: 'var(--surface-sunken)', padding: 'var(--space-8) 0 var(--space-9)' } },
    h(LetterSheet, { folds: 2 },
      h('article', null,
        h('header', { style: { display: 'grid', gap: 'var(--space-4)', justifyItems: 'start' } },
          h('div', { style: { display: 'flex', gap: 'var(--space-4)', alignItems: 'center', flexWrap: 'wrap' } },
            h('span', { style: { ...meta, color: 'var(--wax-600)' } }, 'NO. ' + pad(l.number)),
            h('span', { style: meta }, [l.date, l.readTime].filter(Boolean).join(' · ')),
            l.topic && h(Tag, { tone: toneOf(l.topic) }, l.topic)),
          h('h1', { style: { fontSize: 'var(--text-3xl)', maxWidth: '24ch' } }, l.title),
          l.dek && h('p', { style: { margin: 0, fontSize: 'var(--text-md)', color: 'var(--text-muted)', maxWidth: 'var(--measure-prose)', fontStyle: 'italic' } }, l.dek)),
        h(Rule, { variant: 'ornament' }),
        h('div', { className: 'fq-prose', style: { fontSize: 'var(--text-base)' } }, h(Body, { parts: l.body })),
        h(SignOff, { closing: l.closing || 'Write back,', name: 'Quinn', ps: l.ps }))),
    h(Subscribe, { title: 'Get the next one', line: null }));
}

const PAGES = ['Letters', 'Archive', 'About', 'Ask'];
function readHash() {
  const raw = (location.hash || '').slice(1).toLowerCase();
  const m = /^letter-(\d+)$/.exec(raw);
  if (m) return { page: 'Letter', number: m[1] };
  if (raw === 'letter') return { page: 'Letter', number: null };
  return { page: PAGES.find(p => p.toLowerCase() === raw) || 'Letters', number: null };
}

function App() {
  const [route, setRoute] = React.useState(readHash);
  React.useEffect(() => {
    const onHash = () => {
      if ((location.hash || '') === '#subscribe') return;
      setRoute(readHash()); window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  React.useEffect(() => {
    if (route.page === 'Letter') {
      const l = letters().find(x => String(x.number) === String(route.number)) || letters()[0];
      document.title = l ? l.title + ' · frequinntly' : 'frequinntly';
    } else {
      document.title = route.page === 'Letters' ? 'frequinntly' : route.page.toLowerCase() + ' · frequinntly';
    }
  }, [route]);
  const go = hash => {
    if ((location.hash || '') === hash) { window.scrollTo({ top: 0 }); return; }
    if (hash) { location.hash = hash; return; }
    history.pushState(null, '', location.pathname + location.search);
    setRoute({ page: 'Letters', number: null }); window.scrollTo({ top: 0 });
  };
  const nav = p => go(p === 'Letters' ? '' : '#' + p.toLowerCase());
  const open = n => go('#letter-' + n);
  const active = route.page === 'Letter' ? 'Letters' : route.page;
  const page = route.page;
  return h('div', null,
    h(SiteHeader, { active, onNavigate: nav }),
    page === 'Letters' && h(Home, { onOpen: open, onNavigate: nav }),
    page === 'Letter' && h(Letter, { number: route.number, onNavigate: nav }),
    page === 'Archive' && h(Archive, { onOpen: open }),
    page === 'About' && h(window.About, null),
    page === 'Ask' && h(window.Ask, null),
    h(SiteFooter, { links: [['Letters', '#'], ['Archive', '#archive'], ['About', '#about'], ['Ask', '#ask']] }));
}
Object.assign(window, { App });
})(); } catch (e) { __ds_ns.__errors.push({ path: "js/site.js (letters)", error: String((e && e.message) || e) }); }

})();
