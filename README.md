# The Grazing Patch — Website

An informational website for **The Grazing Patch**: snack-prep spaces for parents
waiting at kids' activity centers (KidStrong, Balance 180, etc.), with
snack-and-story subscription boxes.

## Pages

| Page | File | What's on it |
|---|---|---|
| Home | `index.html` | Hero, what we do, how it works, locations, CTA |
| About | `about.html` | Founding story, the storytelling angle, values |
| Events & Fundraisers | `events.html` | Upcoming events list + fundraiser partnership info |
| Subscription Boxes | `subscribe.html` | Three pricing tiers + waitlist signup form |
| Members | `members.html` | Login gate → Story Library (snack-along videos) |

Plain HTML/CSS/JS — no build step. Just open `index.html` in a browser, or host
the folder anywhere (Netlify, Vercel, GitHub Pages).

## Demo features (replace before real launch)

These are front-end mockups so you can demo the concept — none of them are
production-ready:

1. **Member login** (`members.html` + `js/main.js`): any email + password
   `grazer` "logs in" via localStorage. **Not secure** — anyone can view the
   page source. For real gated content, use a membership service like
   Memberstack, Outseta, or Firebase Auth + Stripe.
2. **Waitlist form** (`subscribe.html`): shows a success message but doesn't
   send anywhere. Hook it to Formspree, Mailchimp, or ConvertKit.
3. **Events**: hardcoded sample events. Update the HTML, or later pull from a
   Google Calendar / Eventbrite embed.
4. **Story videos**: the library shows placeholder cards. Host real videos as
   unlisted YouTube/Vimeo links and embed them in `members.html`.
5. **Photos**: the site currently uses emoji art. Swap in real photos of your
   space and snack boxes when you have them.

## Customizing

- **Colors & fonts**: everything is in CSS variables at the top of
  `css/style.css`.
- **Contact email**: currently `hello@thegrazingpatch.com` (in every footer) —
  update once you have a real domain.
- **Pricing**: placeholder numbers in `subscribe.html` — set your real prices.
