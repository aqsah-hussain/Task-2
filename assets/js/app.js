// ZenQuote App - Main JavaScript
class ZenQuoteApp {
    constructor() {
        this.currentQuote = null;
        this.bookmarkedQuotes = this.loadBookmarks();
        this.apiEndpoints = [
            'https://api.quotable.io/random',
            'https://zenquotes.io/api/random'
        ];
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadTheme();
        this.loadNewQuote();
        this.renderBookmarks();
    }

    bindEvents() {
        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());
        
        // Quote actions
        document.getElementById('newQuoteBtn').addEventListener('click', () => this.loadNewQuote());
        document.getElementById('bookmarkBtn').addEventListener('click', () => this.toggleBookmark());
        document.getElementById('tweetBtn').addEventListener('click', () => this.shareToTwitter());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === ' ' && !e.target.matches('input, textarea')) {
                e.preventDefault();
                this.loadNewQuote();
            }
            if (e.key === 'b' && !e.target.matches('input, textarea')) {
                e.preventDefault();
                this.toggleBookmark();
            }
        });
    }

    async loadNewQuote() {
        const quoteText = document.getElementById('quoteText');
        const quoteAuthor = document.getElementById('quoteAuthor');
        
        // Show loading state
        quoteText.innerHTML = '<div class="spinner"></div>';
        quoteAuthor.textContent = 'Loading...';
        
        try {
            // Try Quotable API first (more reliable)
            const response = await fetch('https://api.quotable.io/random');
            if (!response.ok) throw new Error('Quotable API failed');
            
            const data = await response.json();
            this.currentQuote = {
                text: data.content,
                author: data.author,
                id: data._id
            };
            
            this.displayQuote();
            this.updateBookmarkButton();
            
        } catch (error) {
            console.error('Error loading quote:', error);
            this.showFallbackQuote();
        }
    }

    displayQuote() {
        const quoteText = document.getElementById('quoteText');
        const quoteAuthor = document.getElementById('quoteAuthor');
        
        quoteText.classList.add('fade-in');
        quoteText.textContent = `"${this.currentQuote.text}"`;
        quoteAuthor.textContent = `— ${this.currentQuote.author}`;
        
        // Remove animation class after animation completes
        setTimeout(() => quoteText.classList.remove('fade-in'), 500);
    }

    showFallbackQuote() {
        const fallbackQuotes = [
            { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
            { text: "Life is what happens to you while you're busy making other plans.", author: "John Lennon" },
            { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
            { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
            { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" }
        ];
        
        const randomQuote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
        this.currentQuote = randomQuote;
        this.displayQuote();
        this.updateBookmarkButton();
    }

    toggleBookmark() {
        if (!this.currentQuote) return;
        
        const existingIndex = this.bookmarkedQuotes.findIndex(
            quote => quote.text === this.currentQuote.text
        );
        
        if (existingIndex > -1) {
            this.bookmarkedQuotes.splice(existingIndex, 1);
            this.showToast('Quote removed from bookmarks', 'info');
        } else {
            this.bookmarkedQuotes.unshift({...this.currentQuote});
            this.showToast('Quote saved to bookmarks', 'success');
        }
        
        this.saveBookmarks();
        this.renderBookmarks();
        this.updateBookmarkButton();
    }

    updateBookmarkButton() {
        const bookmarkBtn = document.getElementById('bookmarkBtn');
        const isBookmarked = this.bookmarkedQuotes.some(
            quote => quote.text === this.currentQuote?.text
        );
        
        if (isBookmarked) {
            bookmarkBtn.classList.add('bookmarked');
            bookmarkBtn.innerHTML = '<i class="fas fa-bookmark mr-2"></i>Saved';
        } else {
            bookmarkBtn.classList.remove('bookmarked');
            bookmarkBtn.innerHTML = '<i class="fas fa-bookmark mr-2"></i>Save';
        }
    }

    renderBookmarks() {
        const container = document.getElementById('bookmarkedQuotes');
        
        if (this.bookmarkedQuotes.length === 0) {
            container.innerHTML = `
                <div class="empty-state text-center py-8">
                    <i class="fas fa-bookmark text-gray-400"></i>
                    <p class="text-gray-500 dark:text-gray-400 mt-2">
                        No saved quotes yet. Start bookmarking your favorites!
                    </p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = this.bookmarkedQuotes.map((quote, index) => `
            <div class="bookmark-item p-4 rounded-lg flex justify-between items-start">
                <div class="flex-1">
                    <p class="text-gray-700 dark:text-gray-200 font-medium mb-2">"${quote.text}"</p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">— ${quote.author}</p>
                </div>
                <button onclick="app.removeBookmark(${index})" 
                        class="ml-4 text-red-500 hover:text-red-700 transition">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    removeBookmark(index) {
        this.bookmarkedQuotes.splice(index, 1);
        this.saveBookmarks();
        this.renderBookmarks();
        this.updateBookmarkButton();
        this.showToast('Quote removed from bookmarks', 'info');
    }

    shareToTwitter() {
        if (!this.currentQuote) return;
        
        const text = `"${this.currentQuote.text}" — ${this.currentQuote.author}`;
        const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&hashtags=ZenQuote,Wisdom`;
        
        window.open(url, '_blank', 'width=600,height=400');
    }

    toggleTheme() {
        const html = document.documentElement;
        const isDark = html.classList.toggle('dark');
        
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        
        // Update icon
        const themeBtn = document.getElementById('themeToggle');
        const moonIcon = themeBtn.querySelector('.fa-moon');
        const sunIcon = themeBtn.querySelector('.fa-sun');
        
        if (isDark) {
            moonIcon.classList.add('hidden');
            sunIcon.classList.remove('hidden');
        } else {
            moonIcon.classList.remove('hidden');
            sunIcon.classList.add('hidden');
        }
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        const html = document.documentElement;
        
        if (savedTheme === 'dark') {
            html.classList.add('dark');
            const themeBtn = document.getElementById('themeToggle');
            const moonIcon = themeBtn.querySelector('.fa-moon');
            const sunIcon = themeBtn.querySelector('.fa-sun');
            moonIcon.classList.add('hidden');
            sunIcon.classList.remove('hidden');
        }
    }

    loadBookmarks() {
        const saved = localStorage.getItem('zenquote-bookmarks');
        return saved ? JSON.parse(saved) : [];
    }

    saveBookmarks() {
        localStorage.setItem('zenquote-bookmarks', JSON.stringify(this.bookmarkedQuotes));
    }

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white font-medium z-50 transform transition-all duration-300 ${
            type === 'success' ? 'bg-green-500' : 'bg-blue-500'
        }`;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('opacity-0', 'translate-x-full');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// Initialize the app
const app = new ZenQuoteApp();

// Service Worker for PWA functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {
            console.log('Service Worker registration failed');
        });
    });
}
