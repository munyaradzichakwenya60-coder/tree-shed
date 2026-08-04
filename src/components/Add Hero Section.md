# Add Hero Section

> **Workspace:** c:\Users\Dell\Desktop\tree-shed

---

**User**

add a hero

**Assistant**

I’m pulling in the current hero component and surrounding page structure so I can wire this in cleanly and keep it consistent with the rest of the site.

I’ve got the current hero. Next I’m checking the home page and shared assets so I can reshape it into the travel-style layout from your reference without breaking the page flow.

I found the home page isn’t currently rendering the `Hero` component at all, so I’m wiring that back in while redesigning it to match the full-screen travel hero feel from your screenshot.

I’ve got enough context now. I’m updating `Hero.tsx` into a full-screen, image-led landing hero and then I’ll mount it on the home page so the booking form can still sit neatly underneath as the next conversion point.

I’m at the edit step now. I’m replacing the existing collage-style hero with a single cinematic hero, overlay stats and vertical socials, plus a dark booking strip inside the hero to echo the reference while staying on-brand for TreeShed.

The hero structure is in place. I’m doing the last wiring step on the home page now, then I’ll run a build to catch any layout or TypeScript issues before I hand it back.

Done. I added a full-screen travel-style hero and wired it onto the home page.

The main changes are in [Hero.tsx](file:///c:/Users/Dell/Desktop/tree-shed/src/components/Hero.tsx) and [Home.tsx](file:///c:/Users/Dell/Desktop/tree-shed/src/pages/Home.tsx). The new hero uses the existing TreeShed lodge image as the background, adds a dark cinematic overlay, centered headline, location/CTA, a right-side social rail, and an in-hero booking strip to match the reference more closely. I also mounted the component above the existing booking form so the page now actually starts with a hero.

I verified it with `npm run build`, and it passes. There is still a Vite bundle-size warning, but no build errors.

---

**User**

remove  these

**Assistant**

Got it. I’m trimming the extra bottom overlays from the hero so it feels cleaner, starting with the social rail and the left-side text block shown in your screenshot.

I found the extra pieces. I’m removing the social icon rail, the left-side lodge/tagline strip, and the now-unused icon imports so the booking bar stands on its own.

Done, I removed those extras from the hero.

Specifically, I removed the left-side text strip and the vertical social icons in [Hero.tsx](file:///c:/Users/Dell/Desktop/tree-shed/src/components/Hero.tsx), and cleaned up the unused `Facebook`/`Instagram` imports too. The hero now keeps just the main headline and the booking bar.

I also ran `npm run build` and it passes. The only remaining note is the same Vite bundle-size warning, not a build failure.

---

**User**

now this....then make sure every text in the hero is visible...alos we dont have consistency on the buttons for this website it seems all buttons use too many different colors...we need a primary and secondary color

**Assistant**

I’m on it. I’m checking the hero styling and the shared button patterns now so we can tighten visibility there and settle on a clean primary/secondary button system instead of the current mix.

I found what you’re pointing at: that bottom booking strip in the hero. I’m removing it, increasing the hero overlay contrast so all copy reads cleanly, and then I’m standardizing the main CTA buttons onto two shared variants.

I’ve got the main CTA surfaces mapped out. I’m defining two shared button styles now and applying them to the hero plus the most visible booking/contact actions so the site starts behaving like one system instead of many one-offs.

I’m at the cleanup pass now. I’m switching from ad-hoc button colors to shared `.btn`, `.btn-primary`, and `.btn-secondary` classes so we can reuse the same system across the main conversion points without chasing one-off color tweaks page by page.

Nice, there’s already a foothold for shared buttons. I’m upgrading those globals instead of inventing a second system, then I’ll connect the hero and a few key pages to the same primary/secondary language.

The shared button tokens are in. I’m applying them to the hero and core CTAs now, and while I’m there I’m darkening the hero image overlay and tightening the booking strip contrast so every line stays readable.

---

