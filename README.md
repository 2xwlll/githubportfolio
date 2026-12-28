# William Olson Portfolio

Personal research portfolio website. [Visit William Olson’s portfolio](https://williamolson.vercel.app/).

## About

Astrophysics undergraduate researcher working at the intersection of:

- Machine Learning
- Astronomy
- JWST observations
- Radio technosignatures

## Research

- [AGN ionization cone recovery and outreach gallery](docs/agn-research.md)
- AI for Astronomy
- Technosignature Searches
- Scientific Machine Learning

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## Development

Install dependencies:

```bash
npm install
```

##Run Locally

npm run dev

## Production domain

Canonical URLs, social previews, and the sitemap use Vercel’s production domain when system environment variables are enabled. Set `SITE_URL` to the full public URL to override it.

## Search Console

Add `https://williamolson.vercel.app/` as a URL-prefix property in [Google Search Console](https://search.google.com/search-console). Next.js serves the verification file in `public/` at the site root. Once the file is live, click **Verify** in Search Console, submit `sitemap.xml`, and use URL Inspection to request indexing of the homepage. Keep the file in `public/` so Google can recheck ownership.

## Updating track and field marks

Edit [public/data/track-results.json](public/data/track-results.json) to update the interactive track on `/athletics`. See [the results guide](docs/track-results.md) for units, optional meet details, and adding results over time.

## After-hours observatory

The frog-guided mini-labs are available at `/observatory`. See [the observatory guide](docs/observatory.md) for data provenance, local exports, scientific interpretation, and updating the examples.

## Posting a research notebook update

Add an entry to [src/content/research-notebook.json](src/content/research-notebook.json). You can edit the file directly on GitHub. The homepage links to the notebook on the research page, which shows the newest entry first and groups the rest under **Older entries**. Updates appear when your site deploys the change.

Copy an existing entry and fill in the date (`YYYY-MM-DD`), topic, title, and a short summary. A question, what you tried, and what you learned make a good entry. The `link` field is optional. To include a longer write-up, set its `label` to something like “Read the notebook in Google Docs” and its `url` to the document’s viewer link. Check that a signed-out visitor can open the link before posting it. Add only material you’re ready to share publicly.
