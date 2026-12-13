# Personal portfolio

A React portfolio hosted on GitHub Pages, with editable portfolio content managed in DatoCMS.

## Edit the website content

1. Sign in to the [DatoCMS dashboard](https://dashboard.datocms.com/).
2. Open the **Faiyaz Portfolio** project.
3. Use the content models in the left menu to add or edit your profile, projects, skills, experience, certifications, contact details, and page content.
4. Publish your changes. The website reads published content directly from DatoCMS, so ordinary content edits do not require a code change or a new GitHub deployment.

The new project starts with empty content. Add your own information and images; content from the previous project was not imported.

### Content models

| Model | What it edits |
|---|---|
| Profile banner | Headline, links, and summary on the profile page |
| Contact details | Public contact card and contact text |
| Work permit | Status, expiry date, and description |
| Project | Portfolio project cards |
| Skill | Skills grouped by category |
| Work and education timeline | Work and education entries |
| Certification | Certification cards |
| About page | About heading and paragraphs |
| Blog page / Blog post | Blog page text and post cards |
| Reading page / Book | Reading page text and book cards |
| Music page / Music album | Music page text, genres, and album cards |
| Places page / Place visited | Travel page text and place cards |
| Recommendations page / Recommendation | Recommendations page text and cards |
| Home page profile | Profile screen background GIF, row headings, and the cards attached to each row |
| Home page card | Title, image, and destination page for a profile-screen card |

For the Netflix-style profile screen, create a **Home page profile** for each profile key used by the site (`recruiter`, `developer`, `stalker`, `adventurer`). Upload a background GIF, set the two row headings, create **Home page card** records, then attach those cards to the profile's **Top Picks cards** or **Continue Watching cards** field. Use an internal page path such as `/projects` or `/contact-me` for each card's destination.

## Local development

Requires Node.js 18 or later.

```bash
npm ci
npm start
```

For local development, create an untracked `.env.local` file containing a read-only DatoCMS Content Delivery API token:

```text
REACT_APP_DATOCMS_ROR_TOKEN=your_read_only_token
```

Never commit or share the token.

The DatoCMS project configuration is in `datocms.config.json`. Schema changes are tracked in `migrations/` and can be applied with:

```bash
npx datocms login
npx datocms migrations:run
```

## Deployment

GitHub Actions deploys the site to GitHub Pages when changes are merged to `main`.

- The Pages source must be set to **GitHub Actions** in **Repository Settings → Pages**.
- The repository Actions secret `FAIYAZ_PORTFOLIO` must contain a DatoCMS **read-only Content Delivery API token** for the **Faiyaz Portfolio** project.
- The workflow maps that secret to `REACT_APP_DATOCMS_ROR_TOKEN` during the build. Do not put an API token in source code or share it in chat.

The published site is available at <https://faiyaz7.github.io/netflix_portfolio/>.
