# Homepage — Personal Portfolio Landing

Simple personal homepage built as a class assignment. The site is a minimal, responsive single-page portfolio with a small projects listing, about and contact pages, and a subtle particle background effect.

## Project objective

Build a minimal, accessible, and responsive personal homepage that showcases a short bio, project cards populated from `projects.json`, a timeline, and a contact form. The goal was to practice modern HTML/CSS layout, small vanilla JavaScript modules, and build tooling (ESLint + Prettier).

## Screenshot

Here's a screenshot of the site:

![Homepage GIF](screenshots/index.gif)
![About screenshot](screenshots/about.png)
![Projects GIF](screenshots/projects.gif)
![Contact screenshot](screenshots/contact.png)

## Tech requirements

- Modern web browser (Chrome, Firefox, Edge, Safari)
- Node.js (for running ESLint and other dev tooling) — tested with Node 18+
- Optional: `http-server` or similar static file server to serve the files locally

## How to install / use

1. Clone the repository:

```powershell
git clone [https://github.com/<youruser>/<repo>.git](https://github.com/philchandy/philchandy.github.io.git)
```

2. Install dev dependencies (optional — required only for linting and tooling):

```powershell
npm ci
```

3. Serve the site locally (several options):

- Using `http-server` (recommended for quick static serving):

```powershell
npx http-server -p 8000
# then open http://localhost:8000
```

- Or serve with Python (if installed):

```powershell
# from the project root
python -m http.server 8000
```

4. Lint the code (dev task):

```powershell
npx eslint . --ext .js
npx eslint . --ext .js --fix   # try to auto-fix fixable issues
```

## Project structure (high level)

- `index.html` — landing page with particle background and main content
- `pages/` — `about.html`, `projects.html`, `contact.html`
- `css/styles.css` — main site styles
- `js/main.js` — page setup, project card rendering and form handling
- `js/particle.js` — lightweight canvas particle background
- `projects.json` — local JSON data for project cards
- `assets/` — images and icons

## Author

Phillip Chandy — https://philchandy.github.io/

## Design Document

https://docs.google.com/document/d/1fdVJ_yX7Vigrj6AMFB6En0ITZCcY9X8VyVFEFeFXU30/edit?usp=sharing

## Class reference

This project was completed as part of CS5610 - https://johnguerra.co/classes/webDevelopment_online_fall_2025.

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE.txt) file for details.

## AI Usage

This README was generated using Github Copilot and GPT-5 mini

Prompt 
"I Want You To Think As a Full stack engineer with a lot of experience in javascript and help me create a README file for this project which is just a simple homepage for myself. You Can Follow This Guide that I'm providing from my class: Good project name
Project objective
Screenshot (gifs are preferred)
Tech requirements
How to install/use
Author with link to homepage
Reference to the class with link"

Contact Section was generated using Github Copilot and GPT-5 mini

Prompt
"Imagine you are a developer with 25 years of experience developing websites, create an intuitive and minimalistic contact section in the div class "sectionContent". Tech recruiters and people wanting to work with me will want to contact me through this form. Please only use html css and boostrap components and please create this form under the sectionContent div."

A bug in Particle.js was fixed using Github Copilot and GPT-5 mini

Prompt:
"particle.js:29 Uncaught TypeError: Cannot read properties of undefined (reading 'beginPath')
    at Particle.draw (particle.js:29:9)
    at Particle.update (particle.js:46:10)
    at animate (particle.js:68:26)"

Bug was found to be in the Particle.draw function which expected a ctx param-- particle.update called this.draw() without providing this param. This resulted in the error shown above. GPT-5 mini fixed the error buy declaring particleArray at the top of the scope, updated Particle.prototype.draw to use out ctx variable, updated particle.prototype.update to use CSS pixel bounds and call this.draw(). 
---
