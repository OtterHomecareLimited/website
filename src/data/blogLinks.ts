// Hand-picked links between blog posts and the main pages, so every post is
// reachable from the pages Google already crawls (and visitors find more to
// read). Keys are post slugs (the file name in src/content/blog/ without .md),
// or "mental-capacity-act" for the standalone /post/mental-capacity-act page.
//
// - related: up to three other posts shown under "Keep reading" on each post.
// - page: the one main page each post points to under "Related reading".
//
// When you add a new post, add an entry here, and add it to a page's
// <BlogLinks> list if it fits one. If a post has no entry, the newest posts
// are shown instead.

type Entry = { related: string[]; page: { href: string; label: string } };

export const MCA = {
  slug: "mental-capacity-act",
  href: "/post/mental-capacity-act",
  title: "Your decisions, your way: the Mental Capacity Act, explained simply",
};

export const blogLinks: Record<string, Entry> = {
  "community-connect-the-otter-homecare-newsletter-autumn-2025": {
    related: ["community-connect-the-otter-homecare-newsletter-winter-february-2026-edition", "our-first-ever-otter-cafe-a-wonderful-start", "otter-cafe-returns-a-spooktacular-afternoon-at-staverton-village-hall"],
    page: { href: "/otter-cafe", label: "The Otter Café" },
  },
  "community-connect-the-otter-homecare-newsletter-winter-february-2026-edition": {
    related: ["community-connect-the-otter-homecare-newsletter-autumn-2025", "otter-homecare-rated-outstanding-by-the-cqc", "perfect-score-in-wiltshire-council-quality-assurance-framework-inspection-1"],
    page: { href: "/reviews", label: "What families say about us" },
  },
  "companionship-animals-how-pets-can-contribute-to-dementia-therapy": {
    related: ["understanding-dementia-how-otter-homecare-provides-essential-support", "the-importance-of-companionship-in-care-for-elders", "mental-capacity-act"],
    page: { href: "/dementia", label: "Dementia care at home" },
  },
  "creating-a-safe-haven-essential-home-safety-tips-for-elderly-loved-ones": {
    related: ["stay-upright-bright-top-tips-for-avoiding-falls", "signs-an-elderly-parent-might-need-help-at-home", "let-s-talk-about-frailty-it-s-not-just-getting-older-1"],
    page: { href: "/visiting-care", label: "Visiting care" },
  },
  "funding-options-for-homecare-in-the-uk": {
    related: ["signs-an-elderly-parent-might-need-help-at-home", "the-benefits-of-personalised-care-plans-why-one-size-fits-all-doesn-t-work-in-homecare", "mental-capacity-act"],
    page: { href: "/cost-of-home-care", label: "What home care costs" },
  },
  "is-someone-you-know-facing-a-lonely-christmas": {
    related: ["the-importance-of-companionship-in-care-for-elders", "our-first-ever-otter-cafe-a-wonderful-start", "thank-you-trowbridge"],
    page: { href: "/companionship", label: "Companionship visits" },
  },
  "let-s-talk-about-frailty-it-s-not-just-getting-older-1": {
    related: ["stay-upright-bright-top-tips-for-avoiding-falls", "creating-a-safe-haven-essential-home-safety-tips-for-elderly-loved-ones", "signs-an-elderly-parent-might-need-help-at-home"],
    page: { href: "/visiting-care", label: "Visiting care" },
  },
  "otter-cafe-returns-a-spooktacular-afternoon-at-staverton-village-hall": {
    related: ["our-first-ever-otter-cafe-a-wonderful-start", "thank-you-trowbridge", "community-connect-the-otter-homecare-newsletter-autumn-2025"],
    page: { href: "/otter-cafe", label: "The Otter Café" },
  },
  "otter-homecare-introduces-its-raizer-fall-recovery-chair": {
    related: ["stay-upright-bright-top-tips-for-avoiding-falls", "creating-a-safe-haven-essential-home-safety-tips-for-elderly-loved-ones", "let-s-talk-about-frailty-it-s-not-just-getting-older-1"],
    page: { href: "/visiting-care", label: "Visiting care" },
  },
  "otter-homecare-rated-outstanding-by-the-cqc": {
    related: ["perfect-score-in-wiltshire-council-quality-assurance-framework-inspection-1", "community-connect-the-otter-homecare-newsletter-winter-february-2026-edition", "the-benefits-of-personalised-care-plans-why-one-size-fits-all-doesn-t-work-in-homecare"],
    page: { href: "/cqc-rating", label: "Our CQC rating" },
  },
  "our-first-ever-otter-cafe-a-wonderful-start": {
    related: ["otter-cafe-returns-a-spooktacular-afternoon-at-staverton-village-hall", "thank-you-trowbridge", "community-connect-the-otter-homecare-newsletter-autumn-2025"],
    page: { href: "/otter-cafe", label: "The Otter Café" },
  },
  "perfect-score-in-wiltshire-council-quality-assurance-framework-inspection-1": {
    related: ["otter-homecare-rated-outstanding-by-the-cqc", "the-benefits-of-personalised-care-plans-why-one-size-fits-all-doesn-t-work-in-homecare", "community-connect-the-otter-homecare-newsletter-winter-february-2026-edition"],
    page: { href: "/cqc-rating", label: "Our CQC rating" },
  },
  "signs-an-elderly-parent-might-need-help-at-home": {
    related: ["funding-options-for-homecare-in-the-uk", "let-s-talk-about-frailty-it-s-not-just-getting-older-1", "the-benefits-of-personalised-care-plans-why-one-size-fits-all-doesn-t-work-in-homecare"],
    page: { href: "/family/before-we-start", label: "Before we start: a guide for families" },
  },
  "stay-upright-bright-top-tips-for-avoiding-falls": {
    related: ["creating-a-safe-haven-essential-home-safety-tips-for-elderly-loved-ones", "signs-an-elderly-parent-might-need-help-at-home", "let-s-talk-about-frailty-it-s-not-just-getting-older-1"],
    page: { href: "/visiting-care", label: "Visiting care" },
  },
  "thank-you-trowbridge": {
    related: ["our-first-ever-otter-cafe-a-wonderful-start", "otter-cafe-returns-a-spooktacular-afternoon-at-staverton-village-hall", "is-someone-you-know-facing-a-lonely-christmas"],
    page: { href: "/trowbridge", label: "Home care in Trowbridge" },
  },
  "the-benefits-of-personalised-care-plans-why-one-size-fits-all-doesn-t-work-in-homecare": {
    related: ["signs-an-elderly-parent-might-need-help-at-home", "otter-homecare-rated-outstanding-by-the-cqc", "mental-capacity-act"],
    page: { href: "/how-we-work", label: "How we work" },
  },
  "the-importance-of-companionship-in-care-for-elders": {
    related: ["is-someone-you-know-facing-a-lonely-christmas", "companionship-animals-how-pets-can-contribute-to-dementia-therapy", "understanding-dementia-how-otter-homecare-provides-essential-support"],
    page: { href: "/companionship", label: "Companionship visits" },
  },
  "understanding-dementia-how-otter-homecare-provides-essential-support": {
    related: ["companionship-animals-how-pets-can-contribute-to-dementia-therapy", "mental-capacity-act", "signs-an-elderly-parent-might-need-help-at-home"],
    page: { href: "/dementia", label: "Dementia care at home" },
  },
};

// Posts listed on the main pages, keyed by the page's path. Service pages built
// from services.ts pick theirs up by slug. Fall Recovery is kept live but not
// promoted (Jamie, 8 Oct 2026), so it has no list and posts don't point to it.
export const pagePosts: Record<string, string[]> = {
  "/visiting-care": ["let-s-talk-about-frailty-it-s-not-just-getting-older-1", "stay-upright-bright-top-tips-for-avoiding-falls", "creating-a-safe-haven-essential-home-safety-tips-for-elderly-loved-ones"],
  "/companionship": ["the-importance-of-companionship-in-care-for-elders", "is-someone-you-know-facing-a-lonely-christmas"],
  "/personal-care": ["the-benefits-of-personalised-care-plans-why-one-size-fits-all-doesn-t-work-in-homecare", "mental-capacity-act"],
  "/dementia": ["understanding-dementia-how-otter-homecare-provides-essential-support", "companionship-animals-how-pets-can-contribute-to-dementia-therapy", "mental-capacity-act"],
  "/cost-of-home-care": ["funding-options-for-homecare-in-the-uk", "signs-an-elderly-parent-might-need-help-at-home"],
  "/cqc-rating": ["otter-homecare-rated-outstanding-by-the-cqc", "perfect-score-in-wiltshire-council-quality-assurance-framework-inspection-1"],
  "/otter-cafe": ["our-first-ever-otter-cafe-a-wonderful-start", "otter-cafe-returns-a-spooktacular-afternoon-at-staverton-village-hall"],
  "/support-for-families": ["signs-an-elderly-parent-might-need-help-at-home", "funding-options-for-homecare-in-the-uk", "mental-capacity-act"],
  "/post/mental-capacity-act": ["understanding-dementia-how-otter-homecare-provides-essential-support", "signs-an-elderly-parent-might-need-help-at-home", "the-benefits-of-personalised-care-plans-why-one-size-fits-all-doesn-t-work-in-homecare"],
};
