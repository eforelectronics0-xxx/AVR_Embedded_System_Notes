# Blogger Hosting Guide — Embedded System Design (DSC-18 / BSES363T) Notes

**Course:** B.Sc. Electronic Science III (Major), Semester VI — Embedded System Design
**Code:** DSC-18 / BSES363T (2 Credits, CIE 30 / ESE 50)
**Board:** Ahmednagar Jilha Maratha Vidya Prasarak Samaj's NEP 2.0 New Arts, Commerce and Science College, Ahmednagar (Autonomous)
**Controller focus:** ATmega16 only (16 KB Flash, 1 KB SRAM, 512 B EEPROM, 40-pin, 32 I/O)

---

## What is in this site (50 HTML files)

| File | Contents |
|---|---|
| `index.html` | Complete index of all 50 pages, syllabus overview, course info |
| `unit1.html` … `unit4.html` | Unit TOC pages — every topic card links to its full notes page + 12 assignment questions per unit |
| `u1-01.html` … `u4-15.html` | 45 separate topic pages — one page per syllabus item, **Detailed Notes (full paragraphed text) open first by default**, plus Brief Summary toggle, CSS/JS block diagrams, downloaded images, C programs, Exam Key Points, self-check MCQs, mark-complete progress, prev/next navigation |

Every page is **fully self-contained** (CSS and JS are inlined) so it works offline and pasting into Blogger keeps all styling.

---

## How to host on Blogger (step by step)

Blogger does not serve a folder of files; each page must be posted as a **separate post**.

### Option A — Upload pages via Blogger's editor (recommended for 50 pages)
1. Sign in to **blogger.com** → choose your blog (create one, e.g. "Embedded System Design — BSES363T Notes").
2. In the blog, set the **title** and **description** to the course name.
3. For each HTML file:
   - Open `Blogger Dashboard → New Post`.
   - Switch the editor to **HTML mode** (the `<>` icon).
   - Open the file from this folder (e.g. `u1-01.html`) in a text editor, select **all** content, copy, and paste into the HTML editor.
   - Set the **post title** exactly as the topic title shown at the top of the page (e.g. "1.1 Introduction to Embedded System").
   - Click **Publish**.
4. Repeat for all 50 files. Publish order: `index.html` first, then `unit1.html`…`unit4.html`, then the 45 topic pages.
5. **Images:** Blogger will rewrite image URLs automatically when you paste. If any image fails to display, re-upload that image inside the post editor (Insert → Image) or host the `images/` folder on a free image host / Google Drive and replace the `images/...` paths.

### Option B — Zip upload / Blogger HTML upload (bulk)
1. Zip the **entire folder** (all 50 HTML files + `images/` folder).
2. Use a tool that can bulk-import HTML to Blogger (e.g. an "HTML to Blogger" importer), or upload each page manually as in Option A.
3. After import, verify each post renders the sidebar, tabs, diagrams and images.

### Option C — Use the live preview server for review first
A local server is already running. Open the blog preview link (port 8000) to check every page, tabs, diagrams and images before pasting into Blogger.

---

## Tips for Blogger

- **Permalinks:** give each post a clean permalink (e.g. `unit-1-introduction-to-embedded-system`) so links look neat.
- **Navigation:** the on-page prev/next links and sidebar work within a post; to link topics across posts, keep the file names consistent (`u1-01.html` → post titled "1.1 …") so students can find the next topic.
- **Images:** the 11 images live in `images/`. If Blogger's paste drops local `images/...` references, upload the `images` folder to the blog's own image library (or Google Drive) and update paths to the hosted URL.
- **Dark mode / Print:** the top-right buttons work in the standalone file; inside Blogger they work the same because CSS/JS are inlined.
- **Mobile view:** the site is responsive — check the mobile preview of each post before publishing.

---

## Suggested book references (already shown on pages)
- Mazidi, M.A. — *The 8051 Microcontroller and Embedded Systems* (AVR/ATmega editions)
- Raj Kamal — *Embedded Systems: Architecture, Programming and Design*
- Shibu K.V. — *Introduction to Embedded Systems*
- Gadre, V.N. — *Microcontrollers: A Practical Approach*
- Vahid & Givargis — *Embedded Systems*
