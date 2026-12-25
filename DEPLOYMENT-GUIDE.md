# Deployment guide

This is a static HTML/CSS/JavaScript site. No build step is required.

## Pre-launch checklist
- Confirm corporate registration, ownership and approved public wording.
- Confirm applicable licensing, insurance and jurisdictional requirements.
- Confirm the public contact email and who monitors it.
- Replace `YOUR-DOMAIN` in `sitemap.xml` and `robots.txt`.
- Review the draft privacy and terms page with qualified counsel.
- Configure a secure form backend before collecting enquiries online.
- Add the separately developed Careers page under `/careers/`.
- Test all pages, links, forms, mobile layouts and accessibility before launch.

## Cloudflare Pages
Upload the project to a Git repository, import it into Cloudflare Pages, set the root directory to the repository root, leave the build command empty, and use `/` as the output directory. Attach and verify your domain after deployment.
