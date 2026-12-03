# ecomme# E-Commerce Search Engine (C++ DSA + WebAssembly)

A web-based **E-Commerce Search Engine** built with **C++17** and **Data Structures & Algorithms (DSA)**—powered by a **Trie** for prefix search, a **Hash Table (`unordered_map`)** for `O(1)` average-case lookup by Product ID, and **Merge Sort** for product ranking and sorting. The C++ core is compiled to **WebAssembly** using **Emscripten (Embind)** so it can run directly inside a web browser.

---

## Features & Data Structures Used

1. **Trie (Prefix Tree)**
   - Searches products by word or string prefix (for example, `wi`, `watch`, `home`).
   - Supports case-insensitive matching and tokenizes words in both product names and categories.

2. **Hash Table (`std::unordered_map<int, Product>`)**
   - Provides `O(1)` average-case lookup when retrieving a product by its `Product ID`.

3. **Merge Sort (`Sorter` class)**
   - Divide-and-conquer sorting algorithm with `O(n log n)` time complexity.
   - Supports sorting by:
     - **Default (`id`)**
     - **Price: Low to High**
     - **Price: High to Low**
     - **Popularity (`sold`)**
     - **Newest Arrivals (`dateAdded`)**

4. **WebAssembly & Embind (`engine.cpp`)**
   - Exposes `ECommerceEngine`, `Product`, and `VectorProduct` to JavaScript (`web/app.js`) for direct execution in the browser.

---

## Project Folder Structure

```text
ecommerce-dsa-project/
├── engine.cpp          # C++ DSA engine (Trie, Hash Table, Merge Sort) + Embind bindings
├── build.sh            # Script to compile engine.cpp into WebAssembly
├── README.md           # Project documentation
└── web/
    ├── index.html      # Web user interface
    ├── app.js          # Connects the UI with the WebAssembly module
    ├── engine.js       # Generated after running build.sh
    └── engine.wasm     # Generated after running build.shrce-search-engine-dsa
