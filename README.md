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

This project is published in the [gokul-s-vlsi-portfolio repository](https://github.com/gokulsureshvlsi-jpg/gokul-s-vlsi-portfolio) on the `main` branch. To publish future changes, run these commands from this project folder:

   ```powershell
   git add .
   git commit -m "Update portfolio"
   git push
   ```

In [Vercel](https://vercel.com/new), choose **Add New → Project**, import `gokul-sureshvlsi-jpg/gokul-s-vlsi-portfolio`, and leave the framework preset as **Other**. No build command or output directory is required; deploy the project root. Vercel will create preview deployments for pull requests, and pushes to `main` publish updates automatically.

To also use GitHub Pages, open the repository's **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, and save.

## Before publishing

- Check the contact details, project links, dates, awards, patent information, and certificate images for accuracy.
- The site and its contact details are public once deployed. Do not add API keys, passwords, or other secrets to this static project.
- Replace `assets/images/profile.jpg` and `assets/images/resume.jpg` to update the portrait and resume preview. Keep the resume image in JPEG format for the built-in PDF download.
- Add certificate originals and thumbnails under `assets/certificates/`; update the certificate data in `index.html` when adding, removing, or renaming a certificate.
- Update the page title and description in the `<head>` of `index.html` if your target role or portfolio details change.
