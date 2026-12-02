frequinntly.com, ready to host

This folder is the whole website. Upload the folder (not the zip) to any static host.
index.html is the home page. Pages use links like #archive, #about, #ask and
#letter-1, so the site needs no server setup.

ADDING A LETTER
Open content/letters.js in a text editor. The instructions and an example are at the
top of that file. Add your letter, save, and upload the folder again.
That file is the only one you need to touch to publish letters.

THE REST
css/tokens.css     colours, type and spacing from the Frequinntly Design System
css/site.css       fonts, element defaults, and the small-screen fixes
js/components.js   the design system's components
js/site.js         the pages: Letters, a letter, Archive, About, Ask
assets/            logo, wax seal, paper texture

The subscribe form and the Ask form do not send anything yet. They need an email
service connected before they collect real addresses.
