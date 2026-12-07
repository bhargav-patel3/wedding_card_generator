# Design

Version 0.1, 30 November 2026.

> Everything about colours, motifs and layout here is **provisional**. It will be revised after the reference images arrive (task phase 2).

## 1. Direction
Traditional Gujarati *kankotri* feel with a clean, readable layout: warm paper background, deep red and gold, generous space around names, ornament at the edges rather than behind text.


At top there must be Ganesha image but unique typography type not just normal image 
Use flowers, and beautiful designs around the card for design, rose pastal, kumkum and gold, emerald mandap

## 2. Colour options

| Token | A: Kumkum & Gold (default) | B: Emerald Mandap | C: Rose Pastel |
|---|---|---|---|
| `--bg` | `#FBF6EC` | `#F8F5EA` | `#FDF4F1` |
| `--primary` | `#7A1F2B` | `#1F5C45` | `#8E3B56` |
| `--accent` (ornament only) | `#B8892D` | `#C09A45` | `#C58F6B` |
| `--accent-text` | `#7D5A12` | `#725716` | `#80502F` |
| `--ink` | `#2E1F1A` | `#1E2A24` | `#35242A` |

Use `--accent` for lines and ornament. Use `--primary`, `--ink` or `--accent-text` for words.

## 3. Typography (all open licence, on Google Fonts)

| Role | English | Gujarati |
|---|---|---|
| Couple names | Cormorant Garamond SemiBold, or Great Vibes for a script look | Noto Serif Gujarati Bold, or Rasa SemiBold |
| Headings | Cormorant Garamond SemiBold | Noto Serif Gujarati SemiBold |
| Body | Cormorant Garamond Medium | Noto Serif Gujarati Regular |
| Guest name | Cormorant Garamond SemiBold | Noto Serif Gujarati SemiBold |
| Website text | Mukta Vaani or system sans | Mukta Vaani |

Final choices follow the shaping spike and a printed sample.

Card type sizes (A5): couple names 22 to 28 pt, headings 13 to 15 pt, body 9.5 to 11 pt, guest name 14 to 18 pt, nothing below 8.5 pt. Gujarati needs roughly 1.5 line height; English about 1.3.

## 4. Card layout

- Size: A5 portrait, 148 x 210 mm [ASSUMED]
- Safe margin: 8 mm for all text
- Bleed: 3 mm, only for a print shop version
- Scope adjustment: **Single Function Only** (English: **Reception** / Gujarati: **ભોજન સમારંભ**).
- **Tahuko (ટહુકો)**: Removed as per requirements.
- **Interactive PDF & Website Redirection**: Contains both a scannable QR Code and an active clickable PDF hyperlink to directly redirect to the wedding website.

---

### Layout Option 1: 2-Page Layout (Recommended)

> **Why 2 pages?** Perfect for a single function. Can be printed as a premium front-and-back single card or digital 2-page PDF without blank pages or excessive empty space.

```
PAGE 1: Cover & Personalisation       PAGE 2: Invitation, Function & Venue
┌─────────────────────────────────┐   ┌─────────────────────────────────┐
│        ~ toran / border ~       │   │        Family blessings         │
│          [ Ganesha ]            │   │       Invitation message        │
│    || શ્રી ગણેશાય નમઃ ||         │   │                                 │
│                                 │   │       [GROOM] weds [BRIDE]      │
│        [GROOM] & [BRIDE]        │   │       with parents' names       │
│             [DATE]              │   │                                 │
│                                 │   │   ═════ FUNCTION ═════          │
│                                 │   │   Reception / ભોજન સમારંભ       │
│                                 │   │   [Date] • [Time]               │
│                                 │   │                                 │
│                                 │   │   Venue & Address               │
│                                 │   │                                 │
│   ┌─────── NAME SLOT ───────┐   │   │   [Map QR]       [Website QR]   │
│   │  To: <guest name>       │   │   │   [Map Link]     [Website Link] │
│   │  પ્રતિ: <guest name>    │   │   │                                 │
│   └─────────────────────────┘   │   │   Hosts & Relatives             │
│        ~ floral motif ~         │   │   RSVP & Contact Numbers        │
└─────────────────────────────────┘   └─────────────────────────────────┘
```

#### Page Details (2-Page Version):
- **Page 1: Cover & Name Slot**
  - Elegant floral/toran border and corner ornaments.
  - Unique typographic Ganesha emblem with sacred invocation (`|| શ્રી ગણેશાય નમઃ ||` / `|| Om Shri Ganeshay Namah ||`).
  - Prominent couple names: `[GROOM] & [BRIDE]`.
  - Wedding / event date.
  - Dedicated personalised **Name Slot** (`To: <guest name>` / `પ્રતિ: <guest name>`).
- **Page 2: Invitation, Single Function, Venue & Digital Connect**
  - **Blessings (શુભાશિષ)**: Elders' and family blessings.
  - **Invitation Text**: Warm welcoming invitation message.
  - **Couple & Family Details**: Groom & Bride with parents' names, grandparents, and native place (વતન).
  - **Sole Function**:
    - English: **Reception** (Date & Time)
    - Gujarati: **ભોજન સમારંભ** (તારીખ અને શુભ સમય)
  - **Venue & Address**: Clear location details.
  - **Interactive QR Codes & PDF Hyperlinks**:
    - **Website QR Code + Link**: Scannable QR code + clickable PDF link (`[Visit Website]`) redirecting directly to the wedding website.
    - **Venue Map QR Code + Link**: Scannable QR code + clickable PDF link (`[Google Maps]`) opening the location on maps.
  - **Hosts (નિમંત્રક) & Relatives (દર્શનાભિલાષી / સ્નેહીજનો)**.
  - **RSVP & Contact numbers**.
  - *(Tahuko completely removed)*.

---

### Layout Option 2: 3-Page Layout (Spacious Alternative)

> **Why 3 pages?** Best if the family has extensive ancestral names, large host/relative lists, or wants larger, high-readability fonts.

```
PAGE 1: Cover                     PAGE 2: Invitation & Function     PAGE 3: Venue & Family
┌─────────────────────────────┐   ┌─────────────────────────────┐   ┌─────────────────────────────┐
│     ~ toran / border ~      │   │      Family blessings       │   │       Venue & Address       │
│        [ Ganesha ]          │   │     Invitation message      │   │                             │
│   || શ્રી ગણેશાય નમઃ ||      │   │                             │   │  ┌─────────┐   ┌─────────┐  │
│                             │   │    [GROOM] weds [BRIDE]     │   │  │ Map QR  │   │ Web QR  │  │
│      [GROOM] & [BRIDE]      │   │    with parents' names      │   │  └─────────┘   └─────────┘  │
│           [DATE]            │   │                             │   │   [Map Link]   [Web Link]   │
│                             │   │   ═════ FUNCTION ═════      │   │                             │
│                             │   │   Reception / ભોજન સમારંભ   │   │   Hosts (નિમંત્રક)          │
│                             │   │   [Date] • [Time]           │   │   Relatives (દર્શનાભિલાષી)  │
│ ┌─────── NAME SLOT ───────┐ │   │                             │   │   Mosal paksh (મોસાળ પક્ષ)  │
│ │ To: <guest name>        │ │   │                             │   │   RSVP & Contact info       │
│ └─────────────────────────┘ │   │      ~ floral divider ~     │   │     ~ closing message ~     │
└─────────────────────────────┘   └─────────────────────────────┘   └─────────────────────────────┘
```

#### Page Details (3-Page Version):
- **Page 1: Cover & Name Slot** (Identical to 2-page layout: Ganesha typography, Couple Names, Date, Personalized Name Slot).
- **Page 2: Invitation & Single Function**
  - Family blessings (શુભાશિષ) & invocation verse.
  - Formal wedding invitation announcement.
  - Bride & Groom with parents' names, grandparents, family native place.
  - Sole Function spotlight: **Reception / ભોજન સમારંભ** with date, auspicious time / muhurat.
- **Page 3: Venue, Digital Connect & Extended Family**
  - Detailed Venue address with landmarks.
  - **Dual QR & PDF Hyperlink Hub**:
    - **Website QR Code + Clickable Redirect Link** to the custom wedding website.
    - **Google Maps QR Code + Clickable Map Link** for one-tap navigation.
  - Comprehensive list of Hosts (નિમંત્રક), Relatives (દર્શનાભિલાષી), and Maternal Family (મોસાળ પક્ષ).
  - Contact numbers, RSVP, and concluding blessings.
  - *(Tahuko completely removed)*.

---

### PDF Hyperlink & QR Code Technical Specification

1. **Direct Web Redirection in PDF**:
   - In HTML source (`card.html`), website and map references are wrapped in standard HTML hyperlinks:
     ```html
     <a href="https://our-wedding-website.com" target="_blank" class="pdf-link">Visit Website</a>
     <a href="https://maps.google.com/?q=..." target="_blank" class="pdf-link">Open in Google Maps</a>
     ```
   - When Playwright converts the HTML into the base PDF via Chromium (`page.pdf()`), Chromium natively preserves standard `<a href="...">` tags as active **PDF URI Action Link Annotations**.
   - Clicking or tapping on the link or QR badge in Adobe Acrobat, Apple Books, Chrome PDF viewer, or mobile messaging viewers (e.g. WhatsApp document view) directly redirects the user's browser to the live website.
2. **Dual-Use QR Code**:
   - For printed paper copies, guests scan the high-resolution vector QR code using their phone camera.
   - For digital viewers, the QR code container and adjacent text act as a tap-friendly target button.

### Name slot
- Provisional area: 110 x 18 mm, centred, near the bottom of page 1.
- Plain background, no ornament behind it.
- One line preferred, two lines allowed.
- The "To / પ્રતિ" label is part of the base design; only the name is added.
- Size the slot to suit the longer language.

### Language parity
Design with Gujarati text first or alongside English, since line lengths and heights differ. Page breaks must match in both versions.

## 5. Website design

Mobile first, single column, maximum content width 480 px, one main action per screen.

### Screen 1: Language
```
┌──────────────────────────┐
│        [ motif ]         │
│  [BRIDE] & [GROOM]       │
│  Wedding Invitation      │
│  લગ્ન કંકોત્રી            │
│                          │
│  ┌────────────────────┐  │
│  │      English       │  │
│  └────────────────────┘  │
│  ┌────────────────────┐  │
│  │      ગુજરાતી        │  │
│  └────────────────────┘  │
└──────────────────────────┘
```

### Screen 2: Name
```
┌──────────────────────────┐
│ ← Back                   │
│ Enter the name           │
│ ┌──────────────────────┐ │
│ │                      │ │
│ └──────────────────────┘ │
│ Example: Shri Rameshbhai │
│ Patel & Family           │
│ [       Submit         ] │
└──────────────────────────┘
```

### Screen 3: Ready
```
┌──────────────────────────┐
│ Your invitation is ready │
│ [ card preview ]         │
│ [    Download PDF      ] │
│ [ Print ]    [ Share ]   │
│  Make another            │
└──────────────────────────┘
```

### Interface text

| Key | English | Gujarati (DRAFT, needs review) |
|---|---|---|
| chooseLanguage | Choose card language | કાર્ડની ભાષા પસંદ કરો |
| enterName | Enter the name | નામ લખો |
| submit | Submit | સબમિટ કરો |
| generating | Preparing your card… | તમારું કાર્ડ તૈયાર થઈ રહ્યું છે… |
| ready | Your invitation is ready | તમારી કંકોત્રી તૈયાર છે |
| download | Download PDF | PDF ડાઉનલોડ કરો |
| print | Print | પ્રિન્ટ કરો |
| share | Share | શેર કરો |
| another | Make another | બીજું કાર્ડ બનાવો |
| back | Back | પાછા |
| gujHelp | Switch your phone keyboard to Gujarati to type | લખવા માટે ફોનમાં ગુજરાતી કીબોર્ડ પસંદ કરો |

### Components
| Component | Rule |
|---|---|
| Primary button | Full width, at least 48 px tall, `--primary` background, `--bg` text |
| Secondary button | Outline in `--primary` |
| Input | 16 px text or larger (stops iOS zoom), visible label, error below |
| Focus | 2 px visible outline |
| Loading | Button disabled with progress text; prevents double submit |

Spacing scale: 4, 8, 12, 16, 24, 32, 48 px. Corner radius: 8 px. Motion: subtle, and off when the user prefers reduced motion.

## 6. Questions for the design session
1. Which colour option, or colours from your references?
2. Traditional and ornate, or modern and minimal?
3. Which deity and invocation?
4. Couple photo or no photo?
5. Page count preference:  3 pages (spacious layout)?
6. Where should the guest name sit?


## 7. Final output pdf file name

this should be dynamic but for now take a default " Invitation By Jasvantbhai Patel"


