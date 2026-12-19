# Visual identity: «Editorial nocturno»

Black ground, wine red for large surfaces, one bright accent for actions.
Tokens live in `app/assets/css/main.css`. The design canvas with both palettes is at
https://claude.ai/artifact/4uS8L3roWJBifdN7ufrpob

## Color

| Token | Hex | Use |
| :--- | :--- | :--- |
| `--bg` | `#0A0708` | Page background (warm black) |
| `--bg-elevated` | `#151012` | Cards, code blocks, share bar |
| `--line` | `#2B2023` | Borders and dividers |
| `--text` | `#F5EFEF` | Headings and main text |
| `--text-soft` | `#CFC3C5` | Lead paragraphs |
| `--text-muted` | `#B9AAAD` | Labels, metadata |
| `--wine` | `#7A1626` | Featured post, newsletter block, share images |
| `--accent` | `#EF4452` | Buttons, links, highlights (palette A) |
| `--tag-bg` / `--tag-text` | `#3A0F18` / `#F7B9C0` | Tags |

**Light mode** (`html.light`, header toggle, follows the system by default): paper `#FBF7F6`, white cards, text `#1A1214`, the same wine, and a deeper accent `#C8202F` so links keep AA contrast on light backgrounds.

Palette B swaps the accent for mamey: `--accent: #FF8261`, `--accent-hover: #FFA084`, `--tag-text: #FFC2AF`.
Text on `--wine` is white or `--wine-ink` (`#F7DADD`). Every text pair above passes WCAG AA.

## Type

- **Instrument Serif** for headings, quotes and share images.
- **Inter Tight** (400/500/600) for body text.
- **JetBrains Mono** for code, dates, tags and small labels (uppercase, wide tracking).

## Components

- **Primary button:** accent fill, black text, pill shape, lifts 1px on hover.
- **Ghost button:** `--wine-tint` fill with a wine border.
- **Cards:** `--bg-elevated`, 20px radius, lift 4px and turn the border wine on hover.
- **Links:** the underline grows from left to right in the accent color (`.link-grow`).

## Motion

- The home headline enters word by word; page titles rise 14px over 0.7s.
- Sections fade up the first time they scroll into view (`v-reveal`).
- A wine/accent bar shows reading progress on articles; a slow ticker shows the stack.
- Everything stops under `prefers-reduced-motion: reduce`.

## Voice

Direct, technical and close, in the first person. Spanish and English are written, not machine-translated.
