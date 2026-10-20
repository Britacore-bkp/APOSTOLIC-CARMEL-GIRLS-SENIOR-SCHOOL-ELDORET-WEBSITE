# Immediate admissions improvements

For the subsequent nine-point school restructuring and pending upload instructions, see [SCHOOL-CHANGES-HANDOVER.md](SCHOOL-CHANGES-HANDOVER.md). That request supersedes this document's original scope restrictions and some navigation/layout details below.

Implemented in the existing React/Vite website. Existing routes, SEO metadata, Supabase configuration, database schema, and admin admission workflow are preserved. No deployment or production database writes were performed.

## Changes

- Replaced the homepage Explore School action with a prominent Apply for Admission link to `/admissions#admission-form`.
- Added the exact requested tagline as two text blocks with responsive typography.
- Added a homepage Admissions section immediately after the hero, with a parent introduction, Apply Now link, and an optimized existing school campus photo.
- Highlighted desktop Admissions navigation. Moved Admissions to the first mobile menu item, added menu accessibility state, removed closed menu links from keyboard navigation, and made the open menu scroll within the screen.
- Retained one admission form on its existing page. Added its direct anchor, associated labels, required-field indicators, whitespace checks, telephone input type, inline success/error messages, duplicate-submit protection, and recovery after failed requests. Failed submissions retain values; successful submissions reset the form. Previous School is optional, matching the nullable database column.
- Added an optimized existing student community photo to Life at ACGSS and reused it in the gallery in place of the original 4 MB image.
- Added one video section on Life at ACGSS, using the first published video from the existing `media_videos` CMS table. The current selection is the 2026 annual award ceremony. The YouTube player loads only when selected. Missing, failed, or invalid video results render no section.

## Files changed or added

| File | Purpose |
| --- | --- |
| `src/components/Hero.tsx` | Admission CTA, exact tagline, responsive hero sizing |
| `src/components/Navbar.tsx` | Desktop emphasis and accessible mobile admissions navigation |
| `src/components/Admissions.tsx` | Form accessibility, validation, feedback and request handling |
| `src/components/AdmissionsPreview.tsx` | New homepage admissions section |
| `src/components/Gallery.tsx` | Student photo feature and optimized gallery image |
| `src/components/SchoolVideo.tsx` | Published CMS video with deferred player loading |
| `src/pages/Index.tsx` | Place homepage admissions section |
| `src/pages/LifeAtCarmelPage.tsx` | Place school video section |
| `public/school-media/campus.jpg` | 960px campus image, 136,589 bytes |
| `public/school-media/students.jpg` | 1280px student image, 216,436 bytes |
| `src/test/admissions.test.tsx` | Safe mocked admission tests |
| `scripts/admissions-browser-qa.ps1` | Repeatable local responsive/navigation/media checks |
| `ADMISSIONS-HANDOVER.md` | This handover and verification record |

## Admission form verification

The component still calls `supabase.from("admissions").insert(...)` with the existing student, guardian, contact, email, previous school, grade, pathway, and referral-source columns. The SQL schema defines public insert access with nonblank checks and restricts admission record reading/management to admins. The existing dashboard reads the same table.

- Read-only live request to `/rest/v1/admissions?select=id&limit=0`: HTTP 200, `[]`. This confirms endpoint availability without retrieving applicant data; it does not prove live insert permission or persistence.
- Six form tests pass: required controls/native email validation, whitespace rejection without a request, successful payload/reset, API error/retry, network error/retry, and duplicate-submit prevention.
- All submission tests mock Supabase. No real application was created. Actual production insert, database persistence, and visibility in an authenticated administrator session remain unverified. A staging Supabase project with the same policies, or a separately authorized real test record, is needed for those checks.
- Admissions destination is the existing database/admin dashboard; the source does not implement admission email delivery.

## Media and permissions

Both new image files are resized JPEG derivatives of school assets already used by this website: `public/virtual-tour/04-administration-block.jpg` and `src/assets/gallery-2.jpg`. Images have descriptive alt text, fixed aspect ratios, lazy loading, and asynchronous decoding. Source files are retained.

The shared Google Photos album could not be accessed with the available web/browser tools. No album files were downloaded. Downloadable approved originals or a working accessible album would be needed to add further album selections.

The CMS published-video query returned HTTP 200 with `https://www.youtube.com/watch?v=5xKnAieloYA`. YouTube's oEmbed endpoint returned matching award-ceremony metadata and supported iframe markup. The application follows the CMS published selection rather than hard-coding it. No local video upload is required for the added player.

## Checks

- `npm test`: 7 tests passed across 2 files.
- `npx tsc --noEmit -p tsconfig.app.json`: passed.
- ESLint on all changed TSX/test files: passed.
- `npm run build`: passed. Existing large-bundle, older Browserslist-data, and ambiguous hero animation-duration warnings remain.
- `git diff --check`: passed.
- Full `npm run lint`: fails on 3 pre-existing errors in untouched files (`src/components/ui/command.tsx`, `src/components/ui/textarea.tsx`, and `tailwind.config.ts`), with 8 existing warnings. These unrelated files were left unchanged.
- Homepage, Admissions, and Life at ACGSS checked at 360, 390, 768, and 1366px: no horizontal overflow; all eight admission controls fit their viewport. Screenshots are saved in the ignored `qa.local/` directory.
- Admissions navigation and hero CTA click-through passed at all four widths. Mobile menu opened, exposed Admissions immediately, and closed after navigation. Hero CTA reached the existing form anchor.
- Campus/student image URLs and all five hero image URLs returned valid images. Published video rendered from the CMS; selecting its control created the YouTube iframe with the correct 16:9 aspect ratio. Full video playback was not watched.
- Browser JavaScript exception collection was empty after the responsive and interaction sweeps.

## Deployment

Publish through the school's existing deployment workflow after review. No environment variable, backend configuration, or SQL migration is required. After deployment, repeat the CTA/navigation checks on the live domain. Use an approved staging submission or separately authorized test application to verify persistence and admin receipt before final operational sign-off.

To repeat browser checks, start the local Vite preview at `http://127.0.0.1:5193`, then run `powershell -NoProfile -File scripts/admissions-browser-qa.ps1`. An installed browser executable can be supplied with `-BrowserExecutable <path>` to avoid package lookup overhead.
