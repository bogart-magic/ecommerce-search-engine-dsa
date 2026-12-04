# Shopfinder DSA

A small product search engine that shows three core data structures and algorithms at work. It started as a C++ console program and now also has a browser demo, so you can try the ideas without compiling anything.

**Live demo:** `https://<bogart-magic>.github.io/ecommerce-search-engine/`

## What it does

| Feature | Data structure / algorithm | Complexity |
|---|---|---|
| Search as you type | Trie (prefix tree) | O(L) per search, L = prefix length |
| Look up a product by ID | Hash table (`unordered_map`) | O(1) average |
| Rank by price, popularity or newest | Merge sort | O(n log n), stable |

The catalog has 15 sample products across Electronics, Fashion, Home, Beauty and Sports.

## Project layout

```
.
├── index.html      # browser demo (HTML, CSS and JavaScript in one file)
├── src/
│   └── main.cpp    # original C++ console version
├── LICENSE
└── README.md
```

## Run the C++ version

You need a compiler with C++11 or newer.

```bash
g++ -std=c++17 -O2 -o shopfinder src/main.cpp
./shopfinder
```

## Run the website

Open `index.html` in a browser. To host it, push the repo to GitHub, then go to **Settings > Pages**, choose the `main` branch and the root folder, and save.

## How the pieces work

**Trie.** Each product name is split into words, and every prefix of every word (and of the full name) is added to the tree. Each node remembers the IDs of the products that pass through it, so a search just walks down the prefix and returns that node's set.

**Hash table.** Products are stored by ID, so a lookup is a single hash computation instead of a scan through the list.

**Merge sort.** The list is split in half, each half is sorted, and the halves are merged. The sort takes a comparator, so one implementation handles all four rankings.

## Ideas for next steps

- Fuzzy matching for typos (edit distance)
- Ranking search results by relevance
- Loading products from a JSON or CSV file
- Unit tests for the Trie and the sorter

## License

MIT. See [LICENSE](LICENSE).
