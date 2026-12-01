# Gokul S — Portfolio

Portfolio of a VLSI Design and Technology student at MKCE, Karur, looking for internships in VLSI design, semiconductors, and software development.

**Live site:** https://gokul-s-vlsi-portfolio.vercel.app

## What's inside

- Projects: Verilog/ModelSim designs, ASTE sensor trust evaluation, Smart File Organizer, and Voice Notes AI
- Certificates and awards, including the published patent application
- Resume, journey, and contact links

## Built with

HTML, CSS, and JavaScript. No frameworks, build step, or runtime dependencies.

## Project structure

```text
.
├── index.html
├── styles.css
├── script.js
├── assets/
│   ├── certificates/   # Certificate images and lightweight thumbnails
│   ├── images/         # Portrait, project photos, and resume image
│   └── favicon.svg
├── .gitignore
└── README.md
```

The page structure is in `index.html`, presentation is in `styles.css`, and interactions are in `script.js`.

## Preview locally

Open the folder in VS Code and use a local static server (for example, the Live Server extension), then visit the URL it provides. Serving the files over HTTP also lets the resume and certificate download features fetch their images correctly.

## Publish with GitHub and Vercel

The source is in the [gokul-s-vlsi-portfolio repository](https://github.com/gokulsureshvlsi-jpg/gokul-s-vlsi-portfolio) on the `main` branch. To publish future changes, run from this project folder:

```powershell
git add .
git commit -m "Update portfolio"
git push
```

To redeploy on [Vercel](https://vercel.com/new), import `gokulsureshvlsi-jpg/gokul-s-vlsi-portfolio`, choose **Other**, and deploy the project root without a build command. GitHub Pages can also be enabled under **Settings → Pages**, using branch `main` and folder `/(root)`.

## Before publishing

- Check contact details, project links, dates, awards, patent information, and certificate images for accuracy.
- The site and its contact details are public once deployed. Do not add API keys, passwords, or other secrets to this static project.
- Replace `assets/images/profile.jpg` and `assets/images/resume.jpg` to update the portrait and resume preview. Keep the resume image in JPEG format for PDF downloads.
- Add certificate originals and thumbnails under `assets/certificates/`; update the certificate data in `script.js` when adding, removing, or renaming a certificate.
- Update the page title and description in the `<head>` of `index.html` if your target role or portfolio details change.
