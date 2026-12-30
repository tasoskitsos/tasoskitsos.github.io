# tasoskitsos.com

The website of Tasos Kitsos. The text, photograph and CV are © Tasos Kitsos, all rights reserved. The typeface, Source Serif 4, is free to use under its own licence (see `source-serif-font-info.txt`).

## How to update this site

All the text is in `index.html`. Open that file, click the pencil icon, make the change, then click **Commit changes...** twice. The site updates within a few minutes. If you still see the old page, press Ctrl+F5.

Change only the words, not the labels in angle brackets such as `<p class="title">`. If your text contains the symbol `<`, type `&lt;` instead.

### Add a paper

1. Copy this block, using the copy button at its top right corner.

```html
      <!-- PAPER STARTS -->
      <div class="paper">
        <p class="title">TITLE OF THE PAPER</p>
        <p class="with">with CO-AUTHORS</p>
        <p class="journal"><em>JOURNAL NAME</em>, YEAR</p>
        <p class="lay">ONE OR TWO SENTENCES FOR GENERAL READERS.</p>
        <p class="links"><a href="PAPER-LINK">Paper</a> <a href="BLOG-LINK">Blog post</a></p>
        <p class="abstract">PASTE THE ABSTRACT HERE</p>
      </div>
      <!-- PAPER ENDS -->
```

2. Open `index.html` for editing. Press Ctrl+F and search for the year, written like this: `<h4>2026</h4>`
3. Click at the end of that line, press Enter and paste the block.
4. Replace the words in capitals.
   * No co-authors, or no abstract yet? Delete that whole line.
   * No blog post? Delete `<a href="BLOG-LINK">Blog post</a>`.
5. First paper of a new year? Add a year line above the block: `<h4>2027</h4>`. The newest year goes first, just below `<h3>Publications</h3>`.
6. Commit the change.

When a working paper is published, cut its block from under `<h3>Working papers</h3>` and paste it under the right year.

### Add a blog post

1. Copy this block.

```html
      <!-- BLOG POST STARTS -->
      <div class="paper">
        <p class="title"><a href="MEDIUM-LINK">TITLE OF THE POST</a></p>
        <p class="with">DAY MONTH YEAR</p>
        <p>ONE-LINE SUMMARY. <em>Related paper: SHORT TITLE</em></p>
      </div>
      <!-- BLOG POST ENDS -->
```

2. Open `index.html` for editing. Press Ctrl+F and search for `I write about my research on`
3. Click at the end of that line, press Enter and paste the block.
4. Replace the words in capitals. No related paper? Delete everything from `<em>` to `</em>`.
5. Commit the change.

If the post is about a paper on the site, add the link to that paper too. Find the paper's line that starts with `<p class="links">` and, just before `</p>`, add `<a href="MEDIUM-LINK">Blog post</a>`.

### Replace the CV

1. Edit the Word version on your own computer and save it as a PDF named exactly `Tasos-Kitsos-CV.pdf`.
2. Here, choose **Add file**, then **Upload files**, drag the PDF in and click **Commit changes**. It replaces the old one.

Never upload the Word version. Everything here is public, including old versions.

### Undo a mistake

1. Open `index.html` and click **History**.
2. Find the last version that worked and open the file as it was then.
3. Copy all of it, go back to the current `index.html`, click the pencil, select everything, paste and commit.

Do not delete the file called `CNAME`. It connects this site to tasoskitsos.com.
