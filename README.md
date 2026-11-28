# NRV Enterprises

Single-page digital identity for NRV Enterprises — integrated construction and interiors, Bengaluru.

## Run locally

```bash
npm install
npm run dev
```

Build: `npm run build` · Preview: `npm run preview`

## Replace photographs

Drop files into the matching path. Layouts do not change if the filename stays the same.

| Slot | Path |
| --- | --- |
| Hero | `public/images/hero/hero-main.jpg` |
| Company | `public/images/about/about-company.jpg` |
| Leadership | `public/images/team/leadership.jpg` |
| Team | `public/images/team/team-photo.jpg` |
| Construction | `public/images/services/construction/building-construction.jpg` |
| Residential interiors | `public/images/services/interiors/residential-interiors.jpg` |
| Commercial interiors | `public/images/services/interiors/commercial-interiors.jpg` |
| Education | `public/images/services/institutional/educational-infrastructure.jpg` |
| Healthcare | `public/images/services/institutional/hospital-interiors.jpg` |
| Hospitality | `public/images/services/institutional/restaurant-interiors.jpg` |
| Electrical | `public/images/services/electrical/electrical-works.jpg` |
| Plumbing | `public/images/services/plumbing/plumbing-works.jpg` |
| Fabrication | `public/images/services/fabrication/fabrication-works.jpg` |
| Finishing | `public/images/services/finishing/finishing-works.jpg` |
| Projects | `public/images/projects/project-01/` … `project-06/` (`cover.jpg`, `01.jpg`, optional `before.jpg` / `after.jpg`) |

Until a file exists, the site draws an architectural placeholder for that slot.

## Edit copy, contact and projects

All public content lives in `src/content/site.ts`.

- Phone, email, WhatsApp: `site.contact`
- Enquiry backend: set `site.contact.formEndpoint` (Formspree, Getform, or your API). Leave empty to keep the honest “not connected” message.
- New projects: append an object to `projects` and add a folder under `public/images/projects/`

The temporary NRV mark is `src/components/Logo.tsx`.
# NRV
