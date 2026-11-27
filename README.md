# Shivam Bisht — GenAI Engineer Portfolio

A fast, single-page portfolio website (plain HTML/CSS/JS, no build step) built from my resume.

```
index.html            Main page (all content)
styles.css            Styling (dark/light theme, responsive)
script.js             Animations, mobile menu, theme toggle, copy-email
404.html              Friendly "not found" page
assets/               Resume PDF, favicon, social-preview image (og-image.png)
robots.txt, sitemap.xml   SEO
tools/set-site-url.ps1    Sets your final URL for SEO + link previews
tools/og-image.html       Source of the social-preview image
```

**Preview locally:** double-click `index.html`.

---

## 1. Publish it (free) — pick ONE option

### Option A — GitHub Pages (recommended: looks professional to tech recruiters)
Your link will be **`https://<your-github-username>.github.io`**

1. Create a free account at <https://github.com/signup> (use your **personal** email, e.g. `shivambisht`).
2. Click **New repository** → name it exactly **`<your-username>.github.io`** → **Public** → Create.
3. On the new repo page click **"uploading an existing file"**, then drag **everything inside this folder**
   (`index.html`, `styles.css`, `script.js`, `404.html`, `.nojekyll`, `robots.txt`, `sitemap.xml`, `assets` folder) → **Commit changes**.
4. Go to **Settings → Pages** → Source: *Deploy from a branch* → Branch `main` / `(root)` → Save.
5. Wait ~1 minute and open `https://<your-username>.github.io`. 🎉

Or with Git from this folder:
```powershell
powershell -ExecutionPolicy Bypass -File .\tools\set-site-url.ps1 -Url "<your-username>.github.io"
git init -b main
git add .
git commit -m "Launch portfolio"
git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
git push -u origin main
```

### Option B — Netlify Drop (fastest: ~60 seconds, no Git)
1. Go to <https://app.netlify.com/drop> and sign up free.
2. Drag this whole folder onto the page → you instantly get a live link.
3. **Site configuration → Change site name** → e.g. `shivam-bisht` → link becomes **`https://shivam-bisht.netlify.app`**.

### Option C — Vercel
<https://vercel.com/new> → import the GitHub repo from Option A → Deploy → `https://shivam-bisht.vercel.app`.

### After publishing — set your URL (important for LinkedIn/WhatsApp previews)
```powershell
powershell -ExecutionPolicy Bypass -File .\tools\set-site-url.ps1 -Url "shivam-bisht.netlify.app"
```
Then re-upload `index.html`, `robots.txt`, `sitemap.xml`.
Check the preview card at <https://www.linkedin.com/post-inspector/> and <https://www.opengraph.xyz/>.

### Optional — custom domain (≈ ₹700–1,200/year)
Buy `shivambisht.dev` / `shivambisht.in` / `shivambisht.com` (Namecheap, GoDaddy, Cloudflare, Hostinger),
then add it under GitHub **Settings → Pages → Custom domain** or Netlify **Domain management**. Free HTTPS is automatic.
A custom domain on your resume looks the most professional.

### Get found on Google
Add the site at <https://search.google.com/search-console> → submit `https://<your-site>/sitemap.xml`.

---

## 2. Where to share your link (Forbes: "make it the centrepiece of your online presence")

| Place | What to do |
|---|---|
| **LinkedIn – Contact info** | Profile → Edit contact info → **Website** → add URL, type "Portfolio". |
| **LinkedIn – Featured** | Profile → Add section → **Featured → Add a link** → paste URL (shows the preview card). |
| **LinkedIn – Headline** | `GenAI Engineer · RAG · LLMs · Azure OpenAI · 5+ yrs \| Portfolio: <your-url>` |
| **LinkedIn – Post** | Announce it once (template below). |
| **Resume header** | Add the URL next to email/LinkedIn in the PDF, then replace `assets/Shivam_Bisht_Resume.pdf`. |
| **Naukri / Instahyre / Wellfound / Hirist / Cutshort** | Profile → "Online profile / Portfolio / Website" field. |
| **Job applications** (Workday, Greenhouse, Lever) | Paste in the "Website / Portfolio" field — most have one. |
| **Email signature** | Gmail → Settings → Signature (template below). |
| **GitHub profile** | Profile → Edit → Website field + add to your profile README. |
| **Recruiter messages / referrals** | Include the link in every outreach message (template below). |
| **WhatsApp / Telegram bio** | Add the link to your "About". |
| **QR code** | Generate free at <https://www.qrcode-monkey.com> for printed resumes & business cards. |

---

## 3. Copy-paste templates

**LinkedIn post**
> I've launched my portfolio 🚀 — a quick look at the GenAI systems I've built and shipped in production on Azure:
> • A RAG support chatbot that cut ticket resolution time by 85%
> • An LLM + Document Intelligence pipeline that cut manual compliance review by 60%+
> • A Copilot Studio agent with responsible-AI guardrails for compliance teams
>
> I'm open to GenAI / LLM Engineer roles. If your team is hiring, I'd love to connect.
> 👉 <your-url>
>
> #GenAI #LLM #RAG #AzureOpenAI #MachineLearning #OpenToWork

**Recruiter / referral message**
> Hi <Name>, I'm a GenAI Engineer with 5+ years of experience (TCS, Infosys) building production RAG and LLM
> applications on Azure — e.g. a RAG chatbot that cut ticket resolution time by 85%. I'm interested in the
> <Role> position at <Company>. My portfolio & resume: <your-url>. Would you be open to a quick chat?

**Email signature**
> Shivam Bisht — GenAI Engineer
> Portfolio: <your-url> · LinkedIn: linkedin.com/in/shivam-bisht-72266a1ab

---

## 4. Keep it updated
- **Add testimonials:** in `index.html`, find the `TESTIMONIALS` comment, paste 1–3 LinkedIn recommendations, remove the comment markers.
- **Add a photo** (optional): a professional headshot builds trust — ask and it can be added to the hero/About.
- **Add GitHub / blog links** when you publish code, demos, or articles (Forbes recommends work samples & multimedia — a 2-min demo video of a RAG project is very effective).
- **Update the resume:** replace `assets/Shivam_Bisht_Resume.pdf` (keep the same file name).
