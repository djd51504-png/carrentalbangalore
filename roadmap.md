# Task Roadmap

## Open
- Refresh the full customer-facing website with a cohesive visual system and coordinated variations for car cards.
- Diagnose and repair why new enquiries are not visible in the admin panel; verify recent entries appear there.
- Remove pickup-area choice, filtering, neighborhood names, and branch-map content throughout the website; state Bangalore-wide availability.
- Refresh the listed fleet/photos only after the owner confirms the actual added vehicles and provides real photos.
- Submit the published FAQ page and sitemap through Google Search Console; external submission remains pending until site updates are published and the verified connection is available.

## Done
1. **FAQ page and local business details already in place (2026-12-15)** — `/faq` is a public route linked in navigation and sitemap, with FAQ structured data and verified business facts only.
2. **Recent enquiry records confirmed (2026-12-15)** — 16 enquiries were recorded in December; admin visibility still needs end-to-end verification.
1. **Missing enquiries diagnosed (2026-10-10)** — Data was never lost: 650 enquiries stored, 42 in last 30 days. They showed as "Checking availability" / ₹0 because the check-availability form saved no car info. Fixed: the form now stores the cars the customer was viewing and an estimated price.
2. **Social URLs updated (2026-10-10)** — New Instagram profile (@car_rental_bengaluru), new Facebook page, and new Bookings/Happy Customers story links, in InstagramHighlights.tsx, Footer.tsx and index.html sameAs.
3. **Published (2026-10-10)** — carrentalbangalore.lovable.app live with all changes; sitemap resubmitted to Search Console; homepage verified "Submitted and indexed".
