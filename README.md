# Kumul InTeL – 29-page corporate website

A responsive static website for the proposed Kumul InTeL corporate initiative.

## Pages
The project contains 29 interconnected HTML pages. The Careers destination is a separate integration point at `/careers/` and is not counted among the 29 pages.

## Run locally
Open `index.html` in a modern browser. For best results, run a local static server from this directory, for example:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Deploy to Cloudflare Pages
1. Review all content and confirm corporate details.
2. Replace `YOUR-DOMAIN` in `sitemap.xml` and `robots.txt`.
3. Connect the project directory or ZIP contents to a Git repository.
4. In Cloudflare Pages, create a project and deploy the repository.
5. Use the project root as the build output directory. No build command is required.
6. Configure the custom domain and HTTPS.
7. Upload the separately developed Careers page into the `careers/` directory or configure the destination to the chosen careers URL.

## Forms
The demonstration enquiry forms validate fields in the browser and open a prefilled email using `mailto:`. They do not transmit data to a server or store submissions. Before production, configure a secure form-processing service or backend, spam controls, retention rules and a privacy notice.

The current form recipient is set to `career.kumulintel@gmail.com` as supplied for the proposed careers contact. Replace it with a confirmed corporate enquiries address before launch if required.

## Branding
The supplied Kumul InTeL logo is stored at `assets/logos/kumul-intel-logo.webp`.

## Important corporate status
The website consistently describes Kumul InTeL as a proposed corporate initiative. It does not claim confirmed registration, licences, government contracts, clients, endorsements, certifications or operational locations. Confirm all corporate and regulatory details before publication.
