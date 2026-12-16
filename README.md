# JSON-Driven Personal Portfolio Website

**Author:** Renie Louis Castillo Almida  
**Course:** IT 110 - Final Project  

## Description
A responsive, personal portfolio website built with semantic HTML5, CSS3, and vanilla JavaScript. All portfolio content (profile information, skills, education, projects, and contact links) is stored in `data/portfolio.json` and rendered dynamically into the DOM using `fetch()`.

## Technologies Used
- HTML5 (Semantic Markup)
- CSS3 (Flexbox, CSS Grid, CSS Custom Properties, Media Queries)
- Vanilla JavaScript (ES6+, Fetch API, DOM Manipulation)
- JSON (`data/portfolio.json`)
- GitHub & GitHub Pages

## Interactive Features
1. **Dark / Light Mode Toggle** with `localStorage` persistence
2. **Responsive Mobile Navigation Drawer**
3. **Dynamic Technology Filter** generated from project technologies
4. **Live Project Search** by title, description, or technology
5. **Active Section Navigation Highlighting** & **Back-to-Top Button**

## Links
- **GitHub Repository:** https://github.com/renielouisalmida-code/Almida_RenieLouis_AIBJ1
- **Live Website (GitHub Pages):** https://renielouisalmida-code.github.io/Almida_RenieLouis_AIBJ1/

## Deployment
The repository-root workflow at `.github/workflows/pages.yml` publishes this folder to GitHub Pages whenever changes are pushed to `main`. To enable it, open the repository's **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. After the workflow succeeds, the live website is available at the URL above. You can also start a deployment from the repository's **Actions** tab using **Run workflow**.