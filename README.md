# Gokul S — Portfolio

A responsive, static portfolio for internship applications in VLSI design, semiconductors, and software development.

## Project structure

```text
.
├── index.html
├── assets/
│   ├── certificates/   # Certificate images and lightweight thumbnails
│   ├── images/         # Portrait, project photos, and resume image
│   └── favicon.svg
├── .gitignore
└── README.md
```

There is no build step or runtime dependency. The site uses plain HTML, CSS, and JavaScript.

## Preview locally

Open the folder in VS Code and use a local static server (for example, the Live Server extension), then visit the URL it provides. Serving the files over HTTP also lets the resume and certificate download features fetch their images correctly.

## Publish with GitHub and Vercel

1. Create an empty GitHub repository (without adding a README or other files).
2. From this project folder, initialize Git and push the `main` branch:

   ```powershell
   git init
   git add .
   git commit -m "Add portfolio"
   git branch -M main
   git remote add origin https://github.com/gokulsureshvlsi-jpg/gokul-s-vlsi-portfolio.git
   git push -u origin main
   ```

3. In [Vercel](https://vercel.com/new), choose **Add New → Project**, import the GitHub repository, and leave the framework preset as **Other**. No build command or output directory is required; deploy the project root.
4. Vercel will deploy the site and create preview deployments for pull requests. Pushes to the production branch publish updates automatically.
5. To also use GitHub Pages, open the repository's **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, and save.

## Before publishing

- Check the contact details, project links, dates, awards, patent information, and certificate images for accuracy.
- The site and its contact details are public once deployed. Do not add API keys, passwords, or other secrets to this static project.
- Replace `assets/images/profile.jpg` and `assets/images/resume.jpg` to update the portrait and resume preview. Keep the resume image in JPEG format for the built-in PDF download.
- Add certificate originals and thumbnails under `assets/certificates/`; update the certificate data in `index.html` when adding, removing, or renaming a certificate.
- Update the page title and description in the `<head>` of `index.html` if your target role or portfolio details change.
