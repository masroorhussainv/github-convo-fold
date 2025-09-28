# GitHub Convo Fold

A minimalist Chrome/Firefox extension that makes long GitHub Pull Request and Issue discussions easier to read by adding **Collapse/Expand** buttons to each conversation comment.

![](icons/icon48.png)

---

## ✨ Features

* Adds a **Collapse/Expand** button to each comment in GitHub PRs and Issues.
* Keeps GitHub’s own toggles (like *“Show resolved”* and code suggestions) untouched.
* Works on dynamically loaded comments (thanks to a `MutationObserver`).
* Lightweight: no extra permissions, no background scripts.

---

## 📂 Project Structure

```
github-convo-fold/
│── manifest.json
│── content.js
│── styles.css
│── README.md
│
└── icons/
    └── icon48.png
```

---

## 🚀 Installation

### Chrome

1. Clone or download this repo.
2. Open **chrome://extensions/**.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select the `github-convo-fold/` folder.
5. Done! Open a GitHub Pull Request or Issue to see the new **Collapse** buttons.

### Firefox

1. Open **about:debugging#/runtime/this-firefox**.
2. Click **Load Temporary Add-on…**.
3. Select the `manifest.json` file inside `github-convo-fold/`.
4. The extension is now active (will reset on browser restart unless signed).

---

## 🖼️ Usage

* On any PR/Issue page, each comment will show a **Collapse** button in the header.
* Click it to hide the comment body; it becomes **Expand**.
* GitHub’s built-in collapsible sections (like “Show resolved”) remain unchanged.

---

## 🛠 Development

* Update selectors in `content.js` if GitHub changes their DOM (`.timeline-comment-group`, `.timeline-comment-header`, etc).
* Edit `styles.css` to tweak button appearance.
* Icons are in `icons/`; you can replace with your own PNG.

---

## 📜 License

MIT License — feel free to fork and improve!

---
