# Pallavi Patil — Data Analyst Portfolio

A responsive static portfolio built with HTML5, CSS3 and vanilla JavaScript. No build tools or frameworks are required.

## Folder structure

```text
pallavi-data-analyst-portfolio/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── projects/       # Project preview images (SVG placeholders included)
│   └── certificates/   # Add certificate images here
├── resume/
│   ├── Pallavi-Patil-Resume.pdf  # Placeholder — replace before sharing
│   └── README.txt
└── README.md
```

## Before publishing — personalize these details

1. Replace `YOUR_EMAIL@example.com` in `index.html` with your professional email (update both the mailto link and visible address).
2. Replace `resume/Pallavi-Patil-Resume.pdf` with your real resume PDF. The included PDF is only a placeholder and must not be sent to recruiters.
3. Confirm your CGPA. The brief listed 8.5 in the personal profile and 7.5 in the Education section. The page currently uses **7.5**, matching the explicit Education section.
4. Add a professional headshot if desired: replace the initials-based hero avatar with an `<img>` and store the image under `assets/`.
5. Add genuine certificate images and confirm certificate names/issuers before publishing.
6. Add real GitHub/demo links for projects that currently show “Project details coming soon”. No repository URL has been invented for those projects.

## Run locally in VS Code

- Extract this folder.
- Open the folder in Visual Studio Code.
- Install the **Live Server** extension (optional).
- Right-click `index.html` → **Open with Live Server**.
- Or open `index.html` directly in a modern browser.

## Deploy free with GitHub Pages

1. Sign in to GitHub and create a new **public** repository, for example `pallavi-data-analyst-portfolio`.
2. Upload the contents of this folder (not the enclosing zip file) to the repository root. Ensure `index.html` is at the root.
3. Open the repository → **Settings** → **Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for GitHub Pages to publish. The site URL will appear in the Pages settings, usually `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Update the website after publishing

Edit files locally in VS Code, then commit and push the changes to the same GitHub repository. GitHub Pages automatically republishes after the push (usually within a few minutes). You can also edit a file directly on GitHub using the pencil icon, but local editing is easier for multiple changes.

## Add a new project

1. Copy an existing `<article class="project-card ...">` block in the `#projectsGrid` section of `index.html`.
2. Change the title, summary, tags, project number and category. Categories supported by filters are `powerbi`, `python`, and `sql`; combine them as space-separated values, e.g. `data-category="python sql"`.
3. Add a preview image under `assets/projects/`, then update the card's image `src` and descriptive `alt` text.
4. Add a real repository or live-demo URL to the project link. Do not leave a placeholder link.
5. Save, test all filters, then push the changes to GitHub.

## Add screenshots and certificates

- Project screenshots: place optimized `.webp`, `.jpg` or `.png` images in `assets/projects/`; update the matching image `src` in the project card.
- Certificates: place image files in `assets/certificates/`. To display a certificate, add an image or a link inside the relevant certification card.
- Keep images reasonably compressed (ideally under 500 KB each) and use descriptive filenames.

## Contact form

The current form performs browser-side required-field validation and displays a notice. It does **not** send or store messages. To receive submissions, connect a service such as Formspree or Netlify Forms and follow that provider's current setup instructions.

## Notes

- The design uses a Google Fonts stylesheet; if offline, the browser falls back to system sans-serif fonts.
- All sections and content can be edited directly in `index.html`.
- The theme preference is stored in the visitor's browser local storage.
