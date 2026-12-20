# Portfolio website

## Publish free on GitHub Pages
1. Create an account at github.com.
2. New repository named `<your-username>.github.io`, Public. For `sanketlodha.github.io` your username must be `sanketlodha`.
3. "Add file" > "Upload files": drag in the unzipped contents (index.html must be at the top level). Commit.
4. Settings > Pages > Deploy from a branch > main, / (root) > Save.
5. Wait a few minutes, then open https://<your-username>.github.io

If your username differs, replace `sanketlodha.github.io` in index.html, robots.txt and sitemap.xml.

## Updating
- Publications, email, profile links: edit data.js.
- CV: upload a public version (no date of birth or ID numbers) as assets/cv.pdf, then set cv:"assets/cv.pdf".
- Photo: in index.html replace the "photo" div with <img class="photo" src="assets/photo.jpg" alt="Dr. Sanket Lodha">.

## Custom domain (optional, the domain itself costs money)
Settings > Pages > Custom domain, then add the DNS records GitHub shows. Update the URLs above.

## Search
Add the site to Google Search Console and submit sitemap.xml.

## Current formats
data.js: P = title, venue, year, category, area, status, link, Scopus flag. B = title, ISBN, publisher, status. Other sections are in index.html. assets/cv.pdf is public: keep private details out.
