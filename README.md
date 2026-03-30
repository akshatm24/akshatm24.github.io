# Akshat Mittal Portfolio

Static portfolio site built for GitHub Pages.

## Files

- `index.html` - page structure and content
- `styles.css` - visual system, layout, and responsive behavior
- `script.js` - project detail panel, scroll progress, and reveal effects
- `assets/docs` - hosted resume and supporting project reports
- `assets/images` - project visuals and profile image

## Local preview

```bash
cd /Users/akshatmittal/Downloads/portfolio
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy on GitHub Pages

1. Create a GitHub repository for the portfolio.
2. Push the contents of this folder to the `main` branch.
3. In GitHub, open `Settings -> Pages`.
4. Set the source to `Deploy from a branch`.
5. Select `main` and `/ (root)`.
6. Save. GitHub Pages will publish the site in a minute or two.

If you want the cleanest URL, use a repository named `akshatm24.github.io`.
