# Review and Refine Website Content

> **Workspace:** c:\Users\Dell\Desktop\tree-shed

---

**User**

read my files and tell me whats left......can you also fix alignment and consistency...then remove these symbols - in between sentences throughout the website

**Assistant**

I’m going to do a quick pass over the site structure and content first so we can separate “what’s left” from the actual polish work. Then I’ll tighten alignment/consistency issues and sweep out the sentence hyphens across the visible copy.

I’ve confirmed the app builds cleanly, which is a nice starting point. Now I’m reading the shared page components and the main content files so I can give you a real “what’s left” list while I fix the layout polish in the same pass.

I’ve got the first layer of context now: the site is mostly filled out, but there are still a few “demo/showcase” pages and some copy patterns that read a little inconsistent. I’m reading the shared layout/styles next so I can fix the alignment cleanly instead of papering over it page by page.

I’ve found a couple of likely “leftover from build-out” pieces already: `Pages` and `Blocks` read like internal showcase/index screens, and there are still some dead `#` links in the footer/socials. I’m checking the routing and a few shared sections now so I can clean the polish in one pass instead of introducing new inconsistencies.

One useful inconsistency popped up in shared styles: the project memory says the root type scale should be locked to `15px`, but `index.css` is currently set to `14px`. I’m going to correct that and tighten a couple of shared layout components so the spacing/alignment gets more consistent site-wide rather than only on one page.

I’ve got enough code context to start changing the shared pieces. Before I patch, I’m doing one quick visual sanity check path so I can confirm the spacing fixes are landing the way we want rather than just being theoretically cleaner in code.

I’m patching the shared foundations first: global type scale, header alignment, and hero spacing. After that I’ll do the copy sweep for the dash-style sentence breaks and clean up the page-level collage layouts where mobile alignment was drifting.

---

