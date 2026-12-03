# Ayush Bogati | Portfolio

React + Vite + Tailwind CSS + Framer Motion + Lucide icons. Dark glassmorphism with a full light theme.

## Run it locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

Other commands:

```bash
npm run build      # production build into /dist (also writes robots.txt / sitemap.xml)
npm run preview    # serve the production build locally
```

## 1. Set up the contact form (EmailJS)

The form sends real email through [EmailJS](https://www.emailjs.com) straight from the browser. No server and no secret keys are needed, because EmailJS public keys are designed to be public.

1. Create a free EmailJS account and, under **Email Services**, connect your Gmail (`ayushbogati42@gmail.com`). Copy the **Service ID**.
2. Under **Email Templates**, create a template. Set **To Email** to your address and use these variables in the subject and body:
   - Subject: `{{subject}}`
   - Body: `From: {{from_name}} ({{from_email}})` and `{{message}}`
   - Set **Reply To** to `{{reply_to}}` so you can answer with one click.
   Copy the **Template ID**.
3. Under **Account > General**, copy your **Public Key**.
4. Copy `.env.example` to `.env` and fill it in:

```
VITE_EMAILJS_SERVICE_ID=service_xxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
VITE_SITE_URL=https://your-final-address.com
```

5. In EmailJS **Account > Security**, restrict the public key to your website's domain and turn on its reCAPTCHA option if you want stronger spam protection.
6. When deploying, add the same four variables in your host's environment settings (see below).

Until these are set, the send button is disabled and visitors see your email address instead. The form also has a hidden honeypot field, a minimum-time check and a one-message-per-minute limit per browser.

## 2. Add projects

Open `src/data/projects.js`.

- **GitHub repos appear automatically** from `github.com/ayushbogati` (forks are hidden by default).
- **Feature a repo:** add its exact name to `featuredRepos`. It gets a "Featured" badge and moves to the top.
- **Add a screenshot, better description or live demo to a repo:** add an entry in `repoOverrides`, keyed by the repo name.
- **Add a project that is not on GitHub:** add an object to `manualProjects`.
- **PC Builder E-commerce Website** is already in `manualProjects` as "Coming soon". When it is ready, fill in its description, `technologies`, `screenshot`, `repoUrl` and `liveUrl`, then delete the `status: 'coming-soon'` line.

Screenshots go in `public/images/` and are referenced as `'/images/your-file.png'`.

## 3. Add graphic designs

Drop image files into the matching folder and they appear in the gallery automatically (the file name becomes the title: `my-cafe-logo.png` shows as "My Cafe Logo"):

```
src/assets/designs/logo-design/
src/assets/designs/poster-design/
src/assets/designs/banner-design/
src/assets/designs/social-media-design/
src/assets/designs/other/
```

For custom titles, alt text or descriptions, add entries to `manualItems` in `src/data/designGallery.js`. Until you add images, the gallery shows clearly labelled placeholders.

## 4. Add your CV

1. Put the PDF in `public/cv/`, for example `public/cv/Ayush-Bogati-CV.pdf`.
2. In `src/data/personalInfo.js`, set `cvUrl: '/cv/Ayush-Bogati-CV.pdf'`.

The hero button then changes from "CV Coming Soon" to a working "Download CV".

## 5. Edit personal info, skills and education

Everything lives in `src/data/`: `personalInfo.js`, `skills.js`, `education.js`. Skill levels are shown as labels, never percentages.

## 6. Deploy for free

Build settings are the same everywhere: build command `npm run build`, output directory `dist`.

**Vercel** (simplest): push the project to GitHub, import it at vercel.com, add the environment variables, deploy.

**Netlify**: import the GitHub repo at netlify.com, add the environment variables under Site configuration, deploy.

**Cloudflare Pages**: connect the repo, framework preset "Vite", add the environment variables.

**GitHub Pages**: works too, but a project site is served from `/repo-name/`, so add `base: '/repo-name/'` to `vite.config.js` and use an Actions workflow to build and publish `dist`. Replace `/favicon.svg` and `/og-image.png` paths in `index.html` accordingly.

After deploying, set `VITE_SITE_URL` to your live address and redeploy so Open Graph previews, `sitemap.xml` and `robots.txt` use the right URL.

## Project structure

```
src/
  components/   Navbar, Hero, About, Skills, Education, Projects, ProjectCard,
                DesignGallery, Contact, Footer, ThemeToggle, CustomCursor,
                LoadingScreen, Background, Reveal, TiltCard, SectionHeading, BrandIcons
  data/         personalInfo, skills, education, projects, designGallery
  hooks/        useTheme, useMediaQuery, useActiveSection
  services/     githubService, contactService
public/         favicon, og-image, cv/, images/
```

## Accessibility and motion

Keyboard navigation and visible focus states throughout, a skip link, labelled form fields, an accessible lightbox (Esc, arrow keys, focus trap). With "reduce motion" enabled in the OS, animations are simplified and the cursor effect is off. The cursor effect and card tilt only run on mouse devices.
