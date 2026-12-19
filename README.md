# ciaramcglynn.github.io

Personal website of Ciara McGlynn, Ph.D. Built with Jekyll, which GitHub Pages runs automatically: you edit text files, and GitHub turns them into the website.

## Where things live

| To change… | Edit this file |
|---|---|
| Homepage text (intro, research interests, publications, about) | `index.html` |
| CV page | `_data/cv.yml` (the page builds itself from this list) |
| CV download | replace `McGlynn_CV.pdf` (keep the same file name) |
| Writing page intro | `writing/index.html` |
| Contact links, Substack link, site description | `_config.yml` |
| Blog post topics and their colors | `_data/topics.yml` |
| Colors, fonts, spacing | `assets/css/site.css` |
| Photos | `images/` |

## Writing a blog post

1. Open `_drafts/example-post.md`. It shows every kind of formatting: headings, quotes, the summary box, figures, and references.
2. Make a copy in the `_posts` folder (create the folder the first time). Name it with the date first, then a short title with dashes:
   `_posts/2027-01-15-treatment-court-phases.md`
3. Edit the top section (between the `---` lines):
   - `title:` the post title, in quotes
   - `subtitle:` one sentence under the title (optional)
   - `description:` a one- or two-sentence summary for the Writing page, the homepage, and search results
   - `topic:` one topic name from `_data/topics.yml`, written exactly the same way
   - `summary:` two or three key points for the box at the top (optional; delete the block to hide the box)
4. Write the post below the second `---`.
5. Publish (see below). The post appears on the Writing page, on the homepage, and in the RSS feed automatically.

### Formatting cheat sheet

```
## Heading 2: a main section
### Heading 3: a subsection
#### Heading 4: a small labeled point (shows in purple)

*italics*   **bold**   [link text](https://example.com)

> A longer quote, shown in italics with a purple quotation mark.
>
> **Name**, title or source

{% include figure.html src="/images/posts/chart.png" alt="What the chart shows" caption="What to notice. Source: …" number="1" %}

## References
- A "References" heading at the end is styled smaller automatically.
```

**Images in posts:** put them in `images/posts/` and always fill in `alt` with a short description of what the image shows. This is what screen reader users hear. If `alt` is missing, a reminder shows under the image.

**Posting on Substack too:** publish here first, then paste the post into Substack. In Substack, add a line at the top like "Originally published at ciaramcglynn.github.io" with a link.

## Updating the CV page

Open `_data/cv.yml`. Each entry starts with a dash. Copy an existing entry, paste it at the top of its section, and change the text. Keep the same indentation (spaces, not tabs).

- Put `*asterisks*` around journal titles for italics.
- "McGlynn, C." is bolded automatically.
- Add `url:` and `label:` (like `DOI` or `PDF`) to show a link after an entry.
- Long sections show the first few entries and a "Show all" toggle automatically.

Remember to update `McGlynn_CV.pdf` too.

## Publishing changes to the live site

This folder is a copy of the site. To publish, the files need to be on GitHub in the `ciaramcglynn/ciaramcglynn.github.io` repository.

**Easiest: GitHub Desktop** (free app, desktop.github.com)
1. In GitHub Desktop, choose File › Clone Repository and pick `ciaramcglynn.github.io`.
2. Copy the files from this folder into the cloned folder, replacing what's there. Delete the old template files listed below if they are still in the clone.
3. In GitHub Desktop, write a short summary (like "Redesign site") and click Commit, then Push.

**Or on github.com:** open the repository, choose Add file › Upload files, and drag in the files and folders. Old files have to be deleted one at a time on the website, so GitHub Desktop is faster for the first upload.

After pushing, the live site updates in a few minutes. To check that Jekyll is turned on: in the repository, go to Settings › Pages. Under "Build and deployment", Source should be "Deploy from a branch", with branch `main` and folder `/ (root)`.

### Old template files to remove from GitHub

The previous design's files are no longer used. They were moved into `_old-template/` in this folder and can be deleted from the GitHub repository:
`elements.html`, `generic.html`, `LICENSE.txt`, `README.txt`, `assets/sass/`, `assets/webfonts/`, `assets/css/main.css`, `assets/css/noscript.css`, `assets/css/fontawesome-all.min.css`, `assets/css/images/`, `assets/js/` (everything except `writing-filter.js`), `images/pic01.jpg` through `pic06.jpg`, and `images/logo.svg`.

## Previewing on your own computer (optional)

Only needed if you want to see changes before publishing. Install Ruby, then in this folder run:

```
bundle install
bundle exec jekyll serve
```

and open http://localhost:4000.

## Accessibility

The site was checked against WCAG 2.2 AA with the axe accessibility checker (no issues on any page, at desktop and phone widths). To keep it that way: give every image alt text, use headings in order (2, then 3, then 4), and write link text that makes sense on its own ("read the report" rather than "click here").
