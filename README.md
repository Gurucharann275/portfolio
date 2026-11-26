# guru.dev — Personal Developer Portfolio

Personal portfolio web application for **Seelamsetti Guru Charan** (`@Gurucharann275`), built with **Vite + React + TypeScript + Tailwind CSS**, `lucide-react`, and `framer-motion`.

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Timeline.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── portfolioData.ts   # <-- Single source of truth for all content
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Updating Content (`src/data/portfolioData.ts`)

All profile details, projects, skills, and milestones live in `src/data/portfolioData.ts`. You do not need to edit any UI components to update your portfolio.

### 1. Update Contact Links
Edit `PORTFOLIO_DATA.profile` in `src/data/portfolioData.ts`:
- Replace `email: '[INSERT YOUR EMAIL HERE]'` with your email address.
- Replace `linkedinUrl: '[INSERT YOUR LINKEDIN URL HERE]'` with your LinkedIn profile URL.

### 2. Add a New Project
Append an object matching the `Project` interface to `PORTFOLIO_DATA.projects`:

```ts
{
  id: 'my-new-project',
  title: 'Project Name',
  category: 'Mobile', // 'Mobile' | 'AI' | 'Systems'
  tags: ['Flutter', 'Firebase'],
  description: 'Short summary of what the project does.',
  highlights: [
    'Key technical highlight or outcome',
  ],
  year: '2026',
  status: 'Shipped',
  repoUrl: 'https://github.com/Gurucharann275/my-new-project',
  liveUrl: 'https://example.com', // optional
}
```

### 3. Add a Milestone or Internship
Append an object matching the `Milestone` interface to `PORTFOLIO_DATA.milestones`:

```ts
{
  id: 'summer-internship-2027',
  title: 'Mobile Engineering Intern',
  period: 'Summer 2027',
  type: 'Internship', // 'Hackathon' | 'Competition' | 'Education' | 'Internship'
  organization: 'Company Name',
  description: 'What you built and shipped during the role.',
  tags: ['Flutter', 'TypeScript'],
}
```

## Local Development

```bash
npm install
npm run dev
```

Build check for TypeScript and production bundle:

```bash
npm run build
```

## Deploy to Vercel

1. Push this folder to a GitHub repository under `Gurucharann275`.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Future pushes to `main` redeploy automatically.
