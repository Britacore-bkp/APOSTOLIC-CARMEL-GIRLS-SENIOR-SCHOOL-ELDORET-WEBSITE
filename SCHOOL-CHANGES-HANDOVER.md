# School website changes — 21 October 2026

This implements the expanded nine-point request. It supersedes the earlier scope restrictions in `ADMISSIONS-HANDOVER.md`. Existing application submission logic, admin authentication, database schema and credentials are unchanged. Nothing has been deployed or uploaded to production.

## Requirement status

| Request | Status |
| --- | --- |
| 1. Homepage admission button | Already complete: **Apply for Admission** opens `/admissions#admission-form`. Retained. |
| 2. Pathways on Admissions | Complete. All three pathways and career examples are shown below the form. Social Sciences includes CSL, French and German; Languages is removed. STEM includes Home Science, Media Technology and General Science. |
| 3. Remove Curricula/co-curricular navigation | Complete. Curricula is removed from navigation; the footer links to Learning Pathways on Admissions. There was no standalone co-curricular page in the existing router: its content already lives in Life at ACGSS. `/curricula` redirects to `/admissions#pathways`; `/co-curricular` redirects to `/life-at-carmel#activities`. |
| 4. Exact homepage tagline | Already complete and retained as two text blocks. |
| 5. Independent Life at ACGSS link | Complete on desktop and mobile. Removed from About. |
| 6. Life at ACGSS edits | Facilities section and its About menu link removed. Existing co-curricular content, photos and school video retained. Calendar PDF section connected to existing admin Downloads. New photo selections and actual calendar PDF remain for the school to supply. |
| 7. Staff edits | Staff gallery removed. Academic Staff includes Boarding Mistresses; Support Staff includes pastoral care. Existing leadership photos/messages retained. Profile rendering is ready; approved staff names, subjects, roles and portraits remain to be added. |
| 8. Alumni edits | Join Alumni Association button removed. Multiple alumni video stories and a named association contact are supported, but remain unpublished until provided. Existing school office contact is offered in the meantime and is clearly identified as the school office. |
| 9. Vacancies | Desktop Vacancies moved next to Home in one compact navigation row. Teaching/non-teaching buttons now select the corresponding vacancy notices as well as the existing application form. Actual vacancy notices remain to be published by the school. |

The homepage Facilities preview is retained; its View More/card links now open the virtual tour so they do not point at a removed section. The old alumni association form route is retained for existing links, but there is no join button on the Alumni page.

## Upload the calendar and vacancy notices through the existing admin

Use `/admin` → **Downloads**. Create a download, enter a descriptive display name, upload the approved document, enter the exact category below, and publish it. Keep superseded documents unpublished. An uploaded file without a published record will not appear.

| Document | Exact Category | Appears at |
| --- | --- | --- |
| Co-curricular calendar PDF | `Co-curricular Calendar` | Life at ACGSS → Co-curricular event calendar |
| Teaching vacancy notice/PDF | `Teaching Vacancies` | Vacancies → Teaching Staff → Teaching vacancy notices |
| Non-teaching vacancy notice/PDF | `Non-Teaching Vacancies` | Vacancies → Non-Teaching Staff → Non-teaching vacancy notices |

Documents open in a new tab. Multiple published documents per category are supported, in the existing sort order. The section reads only its selected published category and only renders valid file links. Empty sections do not invent event dates or vacancy text. Fetch failures show a school contact rather than implying there are no positions.

The existing vacancy application forms and their storage/database submission flow are preserved. Notice publication does not submit an application. No new backend or SQL migration is needed.

## Photos, staff details and alumni content to supply

### Life at ACGSS photos

Provide the approved photo files plus captions, alt text, preferred order, and which current images to replace. The existing gallery is in `src/components/Gallery.tsx`; co-curricular activity images are in `src/components/Activities.tsx`. The prior school award-ceremony video continues to use published CMS media. No new images or videos were uploaded for this round.

### Staff portraits, subjects and roles

Store optimized approved portraits in `public/staff/` (create the directory when adding actual files). Edit `src/content/schoolCommunity.ts`:

```ts
// Shape only — replace every example with school-approved information.
export const academicStaff: StaffProfile[] = [
  {
    name: "Approved staff name",
    image: "/staff/approved-photo.jpg",
    role: "Teacher",
    subjects: "Approved teaching subjects",
    boardingMistress: true,
  },
];
```

Set `boardingMistress: true` only for the appropriate teachers; their card then displays **Boarding Mistress**. Place pastoral care personnel, their photos, and actual roles in `supportStaff`. A profile needs `name`, `image`, and `role`; `subjects` and `boardingMistress` are optional. Keep these lists empty until the approved details and files are available. Existing unidentified gallery images have not been assigned invented identities or subjects.

### Alumni video stories

Kaiser/school should provide the approved alumnus name, short story title, and the video file or YouTube link. Add entries to `alumniStories` in `src/content/schoolCommunity.ts`:

```ts
export const alumniStories: AlumniStory[] = [
  { name: "Approved alumnus name", title: "Approved story title", videoUrl: "/alumni/approved-message.mp4" },
];
```

Place school-hosted MP4/WebM files in `public/alumni/`, or use a supported YouTube watch/share URL. Add further entries to publish additional stories. Local videos have controls, maintain a 16:9 area, and use `preload="none"`; YouTube frames load lazily. Supply captions/transcripts with the video for accessibility. No alumni video placeholder is shown while the list is empty.

### Named alumni association contact

Provide the approved person's name and at least one public contact method, with permission to publish. Replace `alumniContact = null` in the same content file:

```ts
export const alumniContact: { name: string; email?: string; phone?: string } | null = {
  name: "Approved association contact name",
  email: "approved-address@example.com",
  phone: "+254...",
};
```

Use real approved details and omit unused methods. Until then, the page links only to the school's existing office contacts.

## Files changed

- Routing/navigation: `src/App.tsx`, `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/components/Facilities.tsx`.
- Admissions: `src/pages/AdmissionsPage.tsx`, `src/components/AdmissionPathways.tsx`, `src/content/pathways.ts`, `src/components/Curricula.tsx` (shares the same updated pathway data).
- Life at ACGSS: `src/pages/LifeAtCarmelPage.tsx`.
- Staff/vacancies: `src/components/Staff.tsx`, `src/components/StaffProfiles.tsx`.
- Alumni: `src/components/Alumni.tsx`, `src/components/AlumniConnections.tsx`, `src/pages/AlumniPage.tsx`.
- Future school content: `src/content/schoolCommunity.ts`.
- Existing CMS document integration: `src/components/PublishedDocuments.tsx`, `src/lib/publishedDocuments.ts`.
- Verification: `src/test/published-documents.test.tsx`, `scripts/school-updates-browser-qa.ps1`.
- Documentation: this file and the cross-reference in `ADMISSIONS-HANDOVER.md`.

## Validation and deployment

- `npm test`: all 11 tests passed (6 admissions tests, 4 published-document integration tests, 1 existing example).
- `npm run build`: passed. Existing Browserslist/animation-duration/bundle-size warnings remain.
- `npx tsc --noEmit -p tsconfig.app.json`: passed.
- ESLint on every changed TypeScript/TSX file: passed without warnings.
- Browser QA passed across Home, Admissions, Life at ACGSS, Staff, Alumni and Vacancies at 360, 390, 768 and 1366px: no horizontal overflow. Verified subject changes, removal of old sections/buttons, independent Life navigation, and teaching/non-teaching notice switching at each width.
- Both legacy redirects passed. Final desktop navigation screenshot reviewed at `qa.local/school-navigation-1366.png`. Browser exception collection was empty.
- `git diff --check`: passed.
- Full `npm run lint`: retains the existing 3 errors and 8 warnings in untouched UI/config files. Errors: empty interfaces in `ui/command.tsx` and `ui/textarea.tsx`, and a `require()` import in `tailwind.config.ts`.
- No application forms were submitted and no live documents, applicant records, or admin settings were changed.

Deploy using the existing school hosting workflow after review. No environment changes or migrations are required. Publish the real calendar and vacancy notices through admin, and supply staff/alumni content before considering the content-dependent requirements fully complete. Production document publication, real applicant persistence, and authenticated admin receipt have not been tested in this change.
