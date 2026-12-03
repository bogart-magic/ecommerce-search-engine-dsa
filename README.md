# NexusSearch — E-Commerce Search Engine (DSA Core)

An interactive web application demonstrating **Trie** prefix search/auto-complete, **Hash Table (`Map`)** $O(1)$ ID lookups, and **Merge Sort** product rankings in vanilla JavaScript ES modules.

## Project Structure
- `index.html` — Application layout and semantic structure
- `styles.css` — Responsive dark-mode UI and component styling
- `src/data/products.js` — Seed product catalog
- `src/dsa/trie.js` — Prefix trie implementation
- `src/dsa/mergeSort.js` — Top-down merge sort implementation
- `src/engine/searchEngine.js` — Search, filtering, ranking, and cart state engine
- `src/ui/app.js` — DOM rendering, event handling, and `localStorage` cart sync

## Deployment
Static files can be served directly from any HTTP server or **GitHub Pages** (`main` branch, `/ (root)`).
