# Add Hero Section

> **Workspace:** c:\Users\Dell\Desktop\tree-shed

---

**User**

`c:\Users\Dell\Desktop\tree-shed\src\components\Add Hero Section.md` proceed

**Assistant**

I’m picking this back up from the hero cleanup pass. First I’m checking the current `Hero` and shared button styles so I can finish the visibility fixes and tighten the site-wide primary/secondary button system cleanly.

I found the current state: the hero is close, but the secondary CTA is still a separate white-outline style, and a few prominent sections are still using one-off gold/navy buttons. I’m pulling those sections now so I can consolidate them onto the same two-button language instead of only fixing the hero halfway.

I’ve got the main CTA surfaces. Next I’m making two concrete changes together: stronger hero contrast so every line reads against the lodge photo, and a true two-color button system that replaces the leftover gold/navy/outline mix across the main sections.

I found one more room CTA pattern hiding in `RoomCard`, so I’m checking that too before editing. That way we can land one coherent button pass instead of leaving a stray third style behind.

I’m at the edit pass now. I’m updating the shared button styles first, then I’ll switch the hero and the main CTA sections onto those tokens so the build tells us immediately if anything drifted.

Small cleanup while I’m in the CTA pass: one of the dining arrows was still pointing at the old hover class. I’m fixing that and then finishing the remaining button swaps.

The shared palette pass is in. I’m doing one last search for leftover one-off CTA classes now, then I’ll run the build so we can catch any class or import issues from the cleanup.

Build is green, which is a good checkpoint. I did spot a few remaining real CTAs outside the hero flow, mostly in newsletter/contact/booking, so I’m tightening those too so “primary/secondary” means more than just the homepage.

I found the last high-traffic buttons: newsletter subscribe, contact submit, booking confirm/reset, and the navbar contact CTA. I’m moving those onto the same shared button classes too so the system is consistent where users actually interact most.

---

