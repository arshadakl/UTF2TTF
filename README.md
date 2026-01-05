# UTF2TTF — Malayalam Unicode to ASCII Converter

A simple web tool that converts Malayalam Unicode text to ASCII/TTF format for legacy font compatibility (like Karthika font).

🔗 **Live:** [https://arshadakl.github.io/UTF2TTF/](https://arshadakl.github.io/UTF2TTF/)

---

## 💡 Why I Built This

I created this tool to solve a personal workflow problem. When working with Malayalam text in various editing softwares (Davinci resolve, premiere pro, Photoshop, CapCut, etc.), I often need to convert Malayalam Unicode text to legacy ASCII format for older fonts.

**The problem:** Opening a website, pasting text, copying the result — too many steps when you're doing this frequently.

**The solution:** A simple API endpoint that I can call from anywhere using **Apple Shortcuts**. Now I can:

1. Select Malayalam text in **any app**
2. Run my shortcut (one click / keyboard shortcut)
3. Get the converted text instantly — no browser needed!

If you're like me and need to convert Malayalam text frequently across different software, this tool might help you too.

---

## ✨ Features

- **Instant Conversion** — Real-time conversion as you type
- **JSON API Endpoint** — `/convert.html?text=...` returns pure JSON
- **Works with Apple Shortcuts** — Automate from any app
- **Copy with One Click** — Quick copy buttons
- **No Backend Required** — 100% static, host anywhere

---

## 🔌 API Endpoint

The real power is in the API. Access `/convert.html?text=YOUR_TEXT` and get JSON back.

### Request

```
GET /convert.html?text=മലയാളം
```

### Response

```json
{
  "success": true,
  "input": "മലയാളം",
  "output": "aebmfw",
  "font": "karthika",
  "inputLength": 6,
  "outputLength": 6,
  "timestamp": "2026-01-05T08:00:00.000Z"
}
```

---

## 📱 Apple Shortcuts Integration

This is the main reason I built this! Here's how to set it up:

### Create a Shortcut

1. Open **Shortcuts** app on Mac/iPhone
2. Create a new shortcut
3. Add these actions:
   - **Get Selected Text** (or receive input)
   - **URL**: `https://arshadakl.github.io/UTF2TTF/convert.html?text=[Selected Text]`
   - **Get Contents of URL**
   - **Get Dictionary Value** for key `output`
   - **Copy to Clipboard** (or replace selected text)

### Usage

- Select any Malayalam text in any app
- Run the shortcut (via keyboard shortcut, menu, or Touch Bar)
- Converted text is in your clipboard!

---

## 🚀 Self Hosting

### GitHub Pages

1. Fork or clone this repo
2. Go to **Settings** → **Pages**
3. Select **main** branch and **/ (root)** folder
4. Your site is live!

### Local

Just open `index.html` in a browser, or:

```bash
# Python
python -m http.server 3000

# Node.js
npx serve .
```

---

## 📝 Supported Mappings

This uses the **Karthika** font mapping:

- All Malayalam vowels & consonants
- Vowel signs (ാ ി ീ ു ൂ etc.)
- Conjunct characters (ക്ക, ങ്ങ, ച്ച, etc.)
- Special characters

---

## � Files

```
UTF2TTF/
├── index.html      # Main converter UI
├── convert.html    # API endpoint (returns JSON)
└── README.md       # This file
```

---

Built by [arshadakl.in](https://arshadakl.in) for personal workflow automation.
