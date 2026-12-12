# Design: diagrams and wireframes

GitHub draws the Mermaid blocks below on this page. The same diagrams are also saved as pictures
(`*.svg`, made with Mermaid CLI from the `*.mmd` files). The first versions were written in PlantUML
(`*.puml`); GitHub does not draw PlantUML, so the Mermaid copies show the same content, updated
for the gallery page, the game and the contact form that sends through FormSubmit.

| Diagram | Picture | Source |
| --- | --- | --- |
| Wireframe, desktop 1440 px | [wireframe-desktop.svg](wireframe-desktop.svg) | — |
| Wireframe, mobile 375 px | [wireframe-mobile.svg](wireframe-mobile.svg) | — |
| Components (structure) | [components.svg](components.svg) | `components.mmd`, `components.puml` |
| Language switch (behaviour) | [language-switch-sequence.svg](language-switch-sequence.svg) | `language-switch-sequence.mmd`, `language-switch-sequence.puml` |
| Contact form (behaviour) | [contact-form-sequence.svg](contact-form-sequence.svg) | `contact-form-sequence.mmd` |

Re-render after a change: `npx @mermaid-js/mermaid-cli -i components.mmd -o components.svg -b white`

## Components

```mermaid
flowchart LR
  subgraph host["InfinityFree (Apache, HTTPS)"]
    HT[".htaccess<br/>HTTPS, headers, 404"]
    subgraph pages
      IDX[index.html]
      GALP[gallery.html]
      GAMEP[game.html]
      PRV[privacy.html]
      NF[404.html]
    end
    subgraph assets
      CSS[css/style.css]
      I18N[js/i18n.js]
      MAIN[js/main.js]
      GAL[js/gallery.js]
      GAME[js/game.js]
      IMG[img/gallery/*.jpg]
    end
    LANG["lang/kk.js · ru.js · en.js"]
  end
  GF(("Google Fonts"))
  FS(("FormSubmit"))
  INBOX[My Gmail inbox]
  MAIL[Visitor's mail app / Gmail]
  LS[(Visitor's localStorage)]

  HT -.-> IDX
  HT -.->|ErrorDocument 404| NF
  IDX & GALP & GAMEP & PRV & NF --> CSS
  IDX & GALP & GAMEP & PRV & NF --> I18N
  I18N --> LANG
  I18N -.->|language| LS
  IDX -->|contact form| MAIN
  GALP -->|gallery grid| MAIN
  MAIN --> GAL --> IMG
  GAMEP --> GAME -.->|best distance| LS
  MAIN -.->|fetch POST| FS -.->|e-mail| INBOX
  MAIN -.->|if sending fails| MAIL
  CSS -.-> GF
```

## Language switch keeps the visitor on the same page (US-02 / AC-02)

```mermaid
sequenceDiagram
  actor V as Visitor
  participant B as Browser
  participant P as page (any of the five)
  participant I as i18n.js
  participant L as lang/kk.js · ru.js · en.js
  participant S as localStorage (lang)
  V->>B: opens privacy.html?lang=en
  B->>P: load HTML (English fallback text)
  P->>L: load the three text objects
  P->>I: init()
  I->>I: pick language: ?lang= → localStorage → browser → "en"
  I->>S: save chosen code
  I->>P: set html lang, title, meta, every [data-i18n]
  I->>P: rebuild KK / RU / EN links (same path + #hash)
  V->>P: clicks "KK"
  P->>B: navigate to privacy.html?lang=kk#section
  B->>P: reload the same page
  P->>I: init()
  I->>S: save "kk"
  I->>P: apply Kazakh texts, lang="kk"
  P-->>V: same page and section, in Kazakh
```

## Contact form sends the message (FR-05 / AC-06)

```mermaid
sequenceDiagram
  actor V as Visitor
  participant F as Contact form (main.js)
  participant FS as FormSubmit (formsubmit.co)
  participant G as My Gmail
  V->>F: fills name, e-mail, message and presses Send
  F->>F: validate() — errors in kk / ru / en, focus the first wrong field
  F->>FS: fetch POST JSON {name, email, message, _subject, _honey}
  alt success
    FS->>G: e-mail with the message (reply-to = visitor)
    FS-->>F: {"success":"true"}
    F-->>V: "Message sent", form cleared
  else no connection / error
    FS-->>F: error
    F-->>V: "Could not send" + Mail app and Gmail links with the message filled in
  end
```

## Wireframes

![Desktop wireframe](wireframe-desktop.svg)

![Mobile wireframe](wireframe-mobile.svg)
