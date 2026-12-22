# Diya P — Portfolio Website

A responsive, static portfolio website built with HTML, CSS and vanilla JavaScript. It is ready to publish with GitHub Pages.

## Included
- Introduction and academic profile
- Skills and areas of learning
- Three project summaries: Smart Water Clarity & Natural Filtration, VoxShield, and Electricity Consumption & Billing System
- Certificate gallery with click-to-zoom lightbox
- Activities, participation and professional development
- Contact links (placeholders to customize)

## Before publishing
Open `index.html` and replace these placeholders in the Contact section:
- `YOUR_EMAIL@example.com`
- `YOUR_GITHUB_USERNAME`
- `YOUR_LINKEDIN_USERNAME`

You can also update the introduction, education details, project descriptions, and dates if needed. The certificates are included as image files under `assets/certificates/`.

## Preview locally
Open `index.html` in a browser. For a local web server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish using GitHub Pages
1. Create a GitHub repository, for example `diya-portfolio`.
2. Extract this ZIP and upload **all files and folders** to the repository root.
3. Commit and push the files to the `main` branch.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then save.
7. Wait for GitHub Pages to publish the site. The public URL will appear in the Pages settings.

## Notes
- No build tools, package installation or backend are required.
- VoxShield is described as a proposed concept based on the uploaded SIH 2026 presentation.
- The water project report itself notes that an optical clarity indicator does not prove microbiological safety. Do not present the prototype as a replacement for laboratory testing or disinfection.
- The electricity billing project presentation contains team-member placeholders; this portfolio intentionally does not invent names or claim individual module ownership.
