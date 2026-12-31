# Mariyam Asjana, portfolio

React, TypeScript, Vite and Tailwind CSS. Every page is prerendered to HTML at build time, so no backend is needed.

## Run it locally

Requires Node.js 22.12 or newer.

```
npm install
npm run dev
```

Open http://localhost:5173. While running locally, each case study ends with a dashed box that lists what is still missing. It does not appear in the production build. Run `npm run build` and `npm run preview` to see what visitors see.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Type check, build and prerender into `dist` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | TypeScript only |
| `npm run lint` | ESLint, including accessibility rules |

## Update the content

All text lives in `src/content`, separate from the components.

| File | Contains |
| --- | --- |
| `profile.ts` | Name, headline, intro, email, links, About text, search description |
| `projects.ts` | Case studies, draft projects, personal designs for the Playground |
| `career.ts` | Experience, skills, education, certifications |

- **GitHub link:** set `github` in `profile.ts`. It then appears in the hero and the contact section.
- **Resume:** replace `public/Mariyam-Asjana-Resume.pdf` and keep the file name. The current file is a copy of the original with the phone number and CGPA removed. Remove them again if you export a new one.
- **Publish a draft project:** the four drafts at the bottom of `projects.ts` are not shown anywhere. Confirm the details, add a full entry to `projects` and set `published: true`. The page, the home page entry, the table column and the sitemap entry follow from that.
- **Case study sections:** `blocks` accepts `text`, `statement`, `contributions`, `features` and `layers`. Use only what a project needs. The options are described in `types.ts`.

### Project visuals

The site shows no images of company work, because the rights belong to Spurrin Innovation and its clients. Each project has an original illustration drawn in code instead, in `src/visuals`. They show the type of product, not its real screens or data, and `ConceptFigure.tsx` labels each one as a conceptual illustration. Keep that label.

### Design Playground

The experiments are in `src/experiments` and are listed in `src/sections/Playground.tsx`. To show a finished personal design below them, save the image in `public/playground/` and add an item to `playground` in `projects.ts`. Never add company or client work.

```ts
{
  title: 'Name of the design',
  kind: 'Dashboard concept',
  note: 'What you were trying out, in one or two sentences.',
  size: 'large',
  image: { src: '/playground/name.webp', alt: 'What the image shows', width: 1600, height: 1000 },
}
```

## Change the design

Colours, type sizes and motion are tokens in `src/styles/tokens.css`. The site uses one typeface, Archivo, and its width carries meaning: expanded lettering for web work, condensed lettering for mobile work.

The social sharing image is `public/og.png` (1200 by 630).

## Put it on GitHub and Vercel

1. Create an empty repository on GitHub.
2. In this folder:

```
git init -b main
git add .
git commit -m "Add portfolio"
git remote add origin <your repository URL>
git push -u origin main
```

3. In Vercel, choose **Add New, Project** and import the repository. `vercel.json` already sets the framework, build command and output folder.
4. Deploy.

The sitemap, canonical links and sharing image need the public address. On Vercel the production domain is detected during the build. To set it yourself, add an environment variable `VITE_SITE_URL`, for example `https://www.yourdomain.com`, and redeploy. Do the same after adding a custom domain.

## Before going public

- [ ] Employer has approved naming the products and describing the work
- [ ] KnanayaWeddings client has approved the case study
- [ ] The resume PDF also says that the ExperHub Student App is live
- [ ] You can explain how each illustration and Playground experiment works, in case an interviewer asks
- [ ] About text reads as your own words
