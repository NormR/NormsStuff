# Our Community — GitHub Pages starter website

This is a simple static website with editable content files and a Pages CMS configuration.

## Files

- `index.html`, `about.html`, `announcements.html`: public pages
- `css/style.css`: site appearance
- `js/site.js`: loads content from JSON files
- `content/*.json`: editable text, picture path, and announcements
- `.pages.yml`: tells Pages CMS which content fields can be edited
- `images/community.svg`: starter illustration

## Publish on GitHub Pages

1. Create a **public** GitHub repository named `my-website` (or another name).
2. Upload the *contents* of this folder to the repository root. Do not upload the outer `my-website` folder as a nested directory.
3. In the repository, open Settings → Pages.
4. Under Build and deployment, choose `Deploy from a branch`, branch `main`, folder `/(root)`, then Save.
5. Wait for GitHub Pages to publish the site. The URL will be `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

The site's links and content paths are relative, so it works from a GitHub Pages project URL as well as a custom domain.

## Connect Pages CMS

1. Visit https://app.pagescms.org/ and sign in with your own GitHub account.
2. Connect the repository containing these files.
3. Pages CMS reads `.pages.yml` from the repository root.
4. Test editing the Home Page, About Page, and Announcements.
5. Invite the editor using the collaborator invitation feature. The invited editor does not need a GitHub account; they use the email identity accepted by Pages CMS.

## How to edit content

- Home Page: heading, welcome message, main picture, picture description, footer.
- About Page: heading, paragraph text, footer.
- Announcements: add or edit rows, change dates and messages, or set `Show on website` to false to hide an item.

The public website reads these JSON files directly. It does not contain a login form. Pages CMS is the separate private editing service.

## Important notes

- GitHub Pages is static hosting. Do not put passwords, API keys, or private information in this repository.
- Changes saved through Pages CMS are committed to GitHub and then published by GitHub Pages.
- `media.output` is set to the relative path `images` so uploaded image paths work under a GitHub Pages project subpath. If you change the media folder, update this setting too.
- This starter uses plain text fields for page copy, so text is displayed safely and literally. It does not interpret HTML entered by an editor.
- Test the site after the first deployment and after changing the CMS configuration.
