# ZenQuote - Elevate Your Day with Words That Matter

A sleek, fast, and inspiring JAMstack web app that delivers powerful quotes one click at a time. Built with modern web technologies, it combines elegance and performance, offering users a beautiful interface to reflect, share, and save their favorite wisdom nuggets.

## 🚀 Features

- **Instant Quote Generator** - Pulls fresh quotes using the Quotable API
- **Bookmark Quotes** - Save your favorite quotes to LocalStorage (works offline!)
- **Tweet It Out** - One-click share to Twitter/X for social inspiration
- **Minimalist UI** - Responsive layout with smooth animations
- **Dark Mode Toggle** - Choose between light and dark themes
- **PWA Ready** - Install as a standalone app on your device
- **Keyboard Shortcuts** - Press spacebar for new quote, 'b' to bookmark

## 🛠️ Tech Stack

- **JAMstack Architecture** - No backend, blazing-fast performance
- **HTML5 + TailwindCSS** - Modern, responsive design
- **Vanilla JavaScript** - Lightweight and performant
- **Service Worker** - Offline functionality
- **Web App Manifest** - PWA capabilities

## 📱 Usage

### Getting Started
1. Open `index.html` in your browser
2. Click "New Quote" to get inspired
3. Save favorites with the bookmark button
4. Share wisdom on Twitter
5. Toggle dark mode for your preferred vibe

### Keyboard Shortcuts
- **Spacebar**: Get a new quote
- **B**: Bookmark/unbookmark current quote

### Offline Mode
The app works offline thanks to service worker caching. Your bookmarks are saved locally and persist even when offline.



```
TASK-2/
├── index.html          # Main HTML file
├── assets/
│   ├── css/
│   │   └── style.css   # Custom styles
│   ├── js/
│   │   └── app.js      # Main application logic
│   └── icons/          # PWA icons (add your own)
├── manifest.json       # PWA manifest
├── sw.js              # Service worker
└── README.md          # This file
```


### API Integration
- Currently uses Quotable API (reliable, no rate limits)
- Can be extended to use ZenQuotes API or other sources


## 🤝 Contributing

Contributions welcome! Feel free to:
- Add new features
- Improve the UI
- Add more APIs
- Enhance PWA functionality

---

**ZenQuote** - Because every day deserves a little wisdom ✨
