# Personal Developer Portfolio (`CodeAlpha_Portfolio`)

A modern, responsive **Personal Portfolio Website** built with **HTML5, CSS3, and Vanilla JavaScript** for the **CodeAlpha Frontend Development Internship (Task 3)**.

## Features

- **Responsive Single-Page Architecture**: Hero, About, Skills, Filterable Projects Showcase, Resume Timeline, and Contact Section.
- **Dark / Light Mode Toggle**: Persisted in `localStorage`.
- **Interactive Resume Modal & PDF Print**: Built-in resume preview with one-click print/save-as-PDF (`window.print()`).
- **Smooth Scroll & Scroll-Reveal Animations**: Powered by `IntersectionObserver` and clean CSS transitions.
- **Easy Profile Configuration**: Update `PORTFOLIO_CONFIG` in `script.js` and contact details in `index.html` with your GitHub, LinkedIn, and Email.

## Deployment (GitHub Pages)

1. Push this folder to a GitHub repository named `CodeAlpha_Portfolio`.
2. Go to **Settings → Pages → Build and deployment → Deploy from a branch (`main` / `/root`)**.
3. Your live portfolio URL will be `https://<your-username>.github.io/CodeAlpha_Portfolio/`.

## Folder Structure

```text
CodeAlpha_Portfolio/
├── assets/
│   └── projects/        # SVG thumbnails for featured projects
├── index.html
├── style.css
├── script.js
└── README.md
```
