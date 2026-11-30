# Web & Programming Development — Grade 2 Interactive Textbook

An interactive static web textbook for Grade 2 Applied Technology Schools (Units 9–12: HTML5, CSS3, Flexbox, CSS Grid, JavaScript & DOM, ES6, and Bootstrap 5), featuring:

- **Interactive Sidebar Navigation** (`Unit → Lesson → Topic`) with live topic filtering and progress tracking (`localStorage`)
- **Built-in Live Web Compiler** (`HTML` / `CSS` / `JavaScript` / offline `Bootstrap 5.3.3`) with console capture, viewport previews (Desktop / Tablet / Mobile), fullscreen mode, and automated code verification
- **Visual Simulators** (Client–Server HTTP cycle, Box Model & `box-sizing`, Semantic HTML5 inspector, Flexbox, CSS Grid, `transform`, DOM `classList`, `filter/map/reduce`, and Bootstrap 12-column grid)
- **Theory & Practical Quizzes** with instant feedback + **Searchable Glossary**
- **Free Code Playground** (`playground.html`)

## Deploy on Vercel

This repository includes `vercel.json` configured to serve `site/web-dev-g2` directly as a static site (no backend or build command required).

## Run Locally

```bash
python -m http.server 8765 --directory site
# Open http://localhost:8765/web-dev-g2/
```

## Verify All 109 Topics

```bash
python tools/web-dev-g2/verify_all_topics.py
```
