# Study Tracker – Context API Practice Project

A simple Notion-inspired dashboard built to deeply understand and practice **React Context API** through real-world state management patterns.

This project is intentionally **frontend-only**, with no backend, no APIs, and minimal features — the entire focus is on learning how global state flows across a React application.

---

## Why this project exists

Most tutorials teach Context with fake examples like theme toggles or counters.

This project instead simulates a **real product scenario**:

> Multiple screens (Home, Sidebar, Editor)  
> all reading and updating the same shared data (Pages)

Which is exactly what Context is designed for.

---

## Core Learning Goals

This project helps you understand:

- How to design a **global state model**
- How to avoid **prop drilling**
- How multiple components can react to the **same source of truth**
- How to structure a real app using:
  - `createContext`
  - custom hooks (`usePageContext`)
  - provider composition

---

## Product Concept

A lightweight personal workspace where users can:

- Create pages
- View pages in Sidebar and Home
- Open and edit a page
- Manage UI state (add page modal)

This is similar in spirit to tools like:
- Notion
- Google Docs
- Obsidian

But stripped down to the minimum needed to learn Context properly.

---

## Global State Design

The entire app is driven by two global contexts:

### 1. PageContext
Holds all product data.

```js
pages[]        // all pages
addPage()      // create new page
removePage()   // delete page
clearPages()   // reset
