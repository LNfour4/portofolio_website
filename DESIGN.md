# DESIGN SYSTEM & VISUAL SPECIFICATION

## Muhammad Abid Atharmaja — Personal Portfolio

**Document:** DESIGN.md
**Version:** 1.6
**Status:** Design Specification
**Product:** Personal Portfolio Website
**Owner:** Muhammad Abid Atharmaja
**Framework:** Next.js App Router + Tailwind CSS (JavaScript)

---

# 1. DESIGN PHILOSOPHY

## 1.1 Core Direction

The website must have a strong, recognizable visual identity inspired by motorsport aesthetics, particularly McLaren's papaya orange and carbon-black visual language.

The design combines three visual directions:

**Motorsport**

- Bold visual identity.
- Papaya orange accents.
- Dark, technical atmosphere.
- Strong typography.
- Precision and performance.

**Editorial**

- Intentional whitespace.
- Large typography.
- Asymmetric layouts.
- Strong content hierarchy.
- Minimal decorative elements.

**Modern Developer Portfolio**

- Real project screenshots.
- Clear technical information.
- Functional interactions.
- Professional presentation.
- Practical navigation.

The result should feel like an independent developer's portfolio with a distinct visual personality.

McLaren is a color and atmosphere reference only. Do not reproduce its logo, trademark assets, or exact brand identity.

## 1.2 Design Principles

1. Purpose before decoration.
2. Typography before unnecessary components.
3. Whitespace before excessive containers.
4. Real content before visual placeholders.
5. Consistency without making every section identical.
6. Functionality before animation.
7. Personality without visual clutter.
8. Accessibility must not be sacrificed for aesthetics.

---

# 2. ANTI-AI-SLOP POLICY

This section is mandatory for every agent working on the interface.

## 2.1 Strictly Prohibited

### Visual Patterns

- Purple gradients.
- Unnecessary blue or purple accents.
- Glowing background blobs.
- Excessive glassmorphism.
- Excessive neon effects.
- Generic AI-generated hero layouts.
- Three identical cards in a row.
- Repetitive icon-title-description grids.
- Excessive rounded containers.
- Excessive decorative shapes.
- Random floating elements.
- Decorative background elements without a clear purpose.

### Component Patterns

- Emoji used instead of professional icons.
- Blue dots or green dots as decorative status indicators.
- Excessive pills and tags.
- Excessive badges.
- Everything presented inside cards.
- Excessive bordered containers.
- Unnecessary code breadcrumbs.
- Excessive dividers.
- Eyebrow text, overline, dan label kecil di atas atau di depan judul, serta garis lurus dekoratif di samping atau dekat teks, label, judul, atau tombol.
- Excessive numbered sections.
- Unnecessary UI controls.

### Content Patterns

- Invented statistics.
- Fake project metrics.
- Fake testimonials.
- Fake client logos.
- Fake awards.
- Generic marketing phrases.
- Placeholder content in production.
- Unverified claims about technical proficiency.

### Typography Patterns

- Every heading using the same visual treatment.
- Excessive uppercase letter spacing.
- Random italicized words for decoration.
- Excessively small supporting text.
- Too many font weights and sizes.
- Text with insufficient contrast.

## 2.2 Conditional Usage

Some components are not inherently bad.

Cards, borders, gradients, shadows, badges, and animations may be used only when they solve a real design or usability problem.

Before introducing a visual element, agents must ask:

- What purpose does this element serve?
- Does it improve understanding?
- Does it improve navigation?
- Does it establish useful visual hierarchy?
- Can the same result be achieved with a simpler treatment?

If the element has no meaningful purpose, do not implement it.

---

# 3. COLOR SYSTEM

## 3.1 Primary Palette

The visual identity uses papaya orange, carbon black, and warm neutral tones.

| Token          | Hex     | Usage                                 |
| -------------- | ------- | ------------------------------------- |
| Primary Orange | #D66B27 | Primary accents and important actions |
| Deep Black     | #101010 | Main background                       |
| Carbon         | #181817 | Secondary surfaces                    |
| Warm White     | #EAE5DC | Primary text                          |
| Soft Grey      | #A6A29B | Secondary text                        |
| Muted Grey     | #8a8681 | Supporting information                |
| Subtle Grey    | #292929 | Subtle surfaces and separators        |

Catatan kontras: Muted Grey `#8a8681` memiliki rasio kontras sekitar 5,1:1 di atas Deep Black dan sekitar 4,8:1 di atas Carbon (perkiraan, minimum untuk teks kecil adalah 4,5:1). Jangan menggelapkan warna ini.

## 3.2 Color Hierarchy

### Background

- Main background: Deep Black.
- Secondary sections: Carbon.
- Avoid switching background colors without a structural reason.

### Primary Accent

Papaya Orange is the primary accent.

Use it for:

- Important buttons.
- Active navigation states.
- Selected interactive elements.
- Important links.
- Small visual highlights.
- Selected project details.

Do not use orange for every heading, paragraph, icon, or decorative element.

### Typography

- Main text: Warm White.
- Supporting text: Soft Grey.
- Secondary metadata: Muted Grey.

### Surfaces

Use subtle background differences instead of surrounding every component with a border.

## 3.3 Color Distribution

Suggested starting ratio:

- 70% dark backgrounds.
- 20% neutral text and surfaces.
- 10% accent and supporting visual elements.

This is a visual guideline, not a strict mathematical requirement.

## 3.4 Color Rules

- Never use orange and bright white at full intensity everywhere.
- Avoid competing accent colors.
- Avoid saturated blue and purple.
- Do not use orange as a large background unless intentionally creating a special visual section.
- Maintain sufficient contrast for all text and interactive elements.
- Orange should communicate importance, not merely decoration.

---

# 4. TYPOGRAPHY SYSTEM

Typography is one of the primary elements of the visual identity.

## 4.1 Font Direction

Recommended font pairing:

**Display Font: Barlow Condensed**

- Used for large headings.
- Strong motorsport-inspired character.
- Suitable for expressive typography.

**Body Font: IBM Plex Sans**

- Used for paragraphs.
- Technical and professional character.
- Readable across different screen sizes.

Use `next/font` (local or Google Fonts) with appropriate fallbacks.

Avoid using too many font families.

## 4.2 Typography Hierarchy

| Element         | Suggested Size  | Weight  |
| --------------- | --------------- | ------- |
| Hero Heading    | 56–120px desktop | 600     |
| Section Heading | 36–52px         | 600     |
| Page Heading    | 44–64px         | 600     |
| Project Title   | 24–32px         | 600     |
| Body Text       | 16–18px         | 400     |
| Supporting Text | 14–15px         | 400     |
| Metadata        | 12–13px         | 500     |

These are starting values. Responsive scaling is required.

## 4.3 Typography Rules

- Use strong size contrast to establish hierarchy.
- Keep paragraph line lengths comfortable.
- Avoid overly long text blocks.
- Use uppercase selectively, mainly for display headings and the wordmark.
- Small labels and metadata use sentence case with letter spacing at or below `0.04em`.
- Do not use letter spacing excessively.
- Avoid decorative italic text unless it serves a clear purpose.
- Never reduce readability to achieve a particular aesthetic.

---

# 5. LAYOUT & SPACING SYSTEM

## 5.1 Layout Philosophy

Use an editorial layout rather than a conventional template-based landing page.

The website should have:

- Clear content grouping.
- Strong alignment.
- Intentional whitespace.
- Controlled asymmetry.
- Different compositions where content requires them.

Not every section needs to use the same grid.

## 5.2 Container

Recommended maximum content width: 1200–1320px.

Recommended horizontal padding:

- Desktop: 48–64px.
- Tablet: 28–36px.
- Mobile: 20–24px.

## 5.3 Spacing Scale

Use a consistent spacing scale based on multiples of 4px.

| Token | Value |
| ----- | ----- |
| XS    | 4px   |
| SM    | 8px   |
| MD    | 16px  |
| LG    | 24px  |
| XL    | 32px  |
| 2XL   | 48px  |
| 3XL   | 64px  |
| 4XL   | 96px  |
| 5XL   | 128px |

Large section spacing should be used intentionally.

Avoid compressing every element together.

---

# 6. NAVIGATION DESIGN

## 6.1 Public Navigation

Navigation should be minimal and functional.

Required links:

- Home
- About
- Projects
- Contact

Design requirements:

- Dark background.
- Clear typography.
- No unnecessary decorative icons.
- Active state should be visually identifiable.
- Orange may be used as a subtle active indicator.
- Navigation should remain usable on mobile.
- Avoid excessive animation.

## 6.2 Navigation Behavior

Desktop:

- Horizontal navigation.
- Consistent alignment.
- Clear separation between branding and navigation.

Mobile:

- Compact navigation.
- Accessible menu button.
- Proper keyboard interaction.
- No horizontal overflow.

---

# 7. PAGE DESIGN SPECIFICATIONS

Pengerjaan mengikuti tahap di PRD: Tahap 1 (data statis), Tahap 2 (database), Tahap 3 (admin).

## 7.1 Homepage

The homepage is the primary introduction to the owner.

### Hero Section

The hero must establish identity immediately.

Required content:

- Owner's name.
- Professional introduction.
- Short description.
- Primary navigation toward projects or contact.
- Optional real portrait or meaningful project visual.

Visual direction:

- Large editorial typography.
- Left-aligned or asymmetric composition.
- Dark background.
- Selective orange accents.
- Strong negative space.

Avoid:

- Generic centered hero.
- Two unnecessary CTA buttons.
- Floating decorative blobs.
- Fake availability indicators.
- Unverified statistics.
- Excessive eyebrow labels.

### Selected Projects

Display selected projects using varied visual compositions.

Each project should communicate:

- Project name.
- Brief description.
- Relevant technologies.
- Project thumbnail.
- Link to project details.

Do not force all project previews into identical card layouts.

Use actual project screenshots wherever possible.

### Skills Preview

Display skills in a clean, readable structure. Skills tidak memiliki halaman sendiri; skills tampil di Homepage dan About.

Possible groupings:

- Frontend Development.
- Backend Development.
- Tools & Technologies.
- UI/UX Design.

Do not use fake proficiency percentages or progress bars.

### Contact Preview

Provide a clear path toward contacting the owner.

Avoid unnecessary decorative forms or excessive calls to action.

---

## 7.2 About Page

The About page should communicate the person behind the projects.

Required content:

- Personal introduction.
- Educational background.
- Development interests.
- Technical direction.
- Skills.
- Relevant experience when available.

Visual direction:

- Editorial text layout.
- Comfortable paragraph width.
- Optional authentic photography.
- Minimal decorative elements.

Do not turn every paragraph into a card.

---

## 7.3 Projects Page

Projects are the most important evidence of technical capability.

Each project should have:

- Project title.
- Description.
- Main visual.
- Technology stack.
- Project category when relevant.
- Demo link when available.
- Repository link when available.

Layout:

- Use an editorial project gallery.
- Allow visual variety between project entries.
- Prioritize image quality.
- Avoid identical three-column card grids.
- Maintain consistent alignment and spacing.

A project must not be displayed as completed if it is still in development.

---

## 7.4 Project Detail Page

Project details should focus on explaining the actual work.

Suggested content:

- Project overview.
- Problem or objective.
- Development process.
- Technical implementation.
- Technologies used.
- Screenshots.
- Challenges and solutions.
- Final result.
- Demo and repository links.

Use a readable content hierarchy.

Avoid excessive metadata labels and unnecessary UI decorations.

---

## 7.5 Contact Page

The Contact page should make communication easy.

**Tahap 1:** tampilkan informasi kontak (email dan tautan profil) dengan jelas, tanpa formulir.

**Tahap 2:** tambahkan formulir yang menyimpan pesan ke database.

Required fields (Tahap 2):

- Name.
- Email.
- Subject.
- Message.

Design requirements:

- Simple layout.
- Clear labels.
- Visible validation messages.
- Accessible input fields.
- Clear success and error states.
- One visually prominent submit action.

Do not use placeholder text as the only field label.

---

# 8. ADMIN DASHBOARD DESIGN (Tahap 3)

The administration interface should prioritize clarity and functionality over decorative visual effects.

## 8.1 Design Direction

- Dark professional interface.
- Consistent with the public website identity.
- Restrained papaya orange accents.
- Clear navigation hierarchy.
- Functional data tables.
- Minimal decoration.

The admin dashboard does not need to imitate the public homepage.

## 8.2 Sidebar

Required navigation:

- Dashboard.
- Projects.
- Skills.
- Messages.
- Logout.

Requirements:

- Clear active state.
- Consistent iconography.
- Accessible labels.
- Responsive behavior.

Use Lucide icons where appropriate.

## 8.3 Dashboard Overview

Display only useful information.

Possible content:

- Total projects.
- Total skills.
- Unread messages.

These values must come from actual database queries.

Do not invent statistics or use fake charts.

## 8.4 Data Management

Projects and skills should use practical management interfaces.

Requirements:

- Clear data tables or lists.
- Search when useful.
- Create and edit forms.
- Delete confirmation.
- Empty states.
- Loading states.
- Error states.
- Success feedback.

Avoid unnecessary cards and excessive badges.

---

# 9. COMPONENT DESIGN RULES

Reusable components should maintain consistent visual behavior.

## 9.1 Buttons

Primary:

- Papaya orange background.
- Dark text where contrast is sufficient.
- Clear hover and focus states.

Secondary:

- Transparent or dark surface.
- Neutral text.
- Minimal visual treatment.

Destructive:

- Clearly identifiable.
- Never confused with the primary action.

Avoid:

- Excessive pill shapes.
- Large glowing shadows.
- Unnecessary gradients.
- Decorative icons without meaning.

## 9.2 Cards

Cards are allowed only when content requires grouping.

Use them for:

- Project previews when appropriate.
- Data grouping in the dashboard.
- Distinct interactive surfaces.

Do not use cards as the default container for every section.

## 9.3 Icons

Use Lucide React (disetujui sebagai dependency tambahan).

Rules:

- Consistent stroke weight.
- Consistent sizing.
- Icons must communicate meaning.
- Avoid using icons as decoration.
- Never substitute emoji for interface icons.

## 9.4 Forms

- Labels must remain visible.
- Inputs must have clear focus states.
- Validation messages must be understandable.
- Error states must not rely on color alone.
- Buttons must communicate their action.

---

# 10. INTERACTION & MOTION

Animation should reinforce interaction and improve perceived quality.

It must never become the main attraction of the website.

## 10.1 Allowed Motion

- Subtle page transitions.
- Natural hover states.
- Image transitions.
- Small navigation transitions.
- Controlled reveal animations.
- Subtle button feedback.

## 10.2 Prohibited Motion

- Continuous decorative floating animations.
- Excessive parallax.
- Unnecessary bouncing.
- Aggressive zoom effects.
- Repeated attention-grabbing motion.
- Animations that delay access to content.

## 10.3 Motion Rules

- Gunakan CSS transitions untuk interaksi sederhana.
- Framer Motion **belum disetujui**; jangan ditambahkan sebelum ada alasan teknis dan persetujuan Product Owner.
- Keep animation durations reasonable.
- Avoid animating layout properties unnecessarily.
- Respect `prefers-reduced-motion`.
- All interactive elements must remain usable without animation.

---

# 11. RESPONSIVE DESIGN

Design must be mobile-first and tested across different viewport sizes.

## 11.1 Breakpoints

Use Tailwind CSS responsive conventions.

| Device        | Reference Width  |
| ------------- | ---------------- |
| Mobile        | 320–639px        |
| Tablet        | 640–1023px       |
| Desktop       | 1024–1439px      |
| Large Desktop | 1440px and above |

## 11.2 Responsive Requirements

- No horizontal page overflow.
- Navigation remains accessible.
- Typography scales appropriately.
- Images preserve their intended proportions.
- Layouts adapt naturally.
- Buttons remain comfortable to interact with.
- Forms remain usable.
- Admin tables must have an appropriate mobile presentation.

Do not simply shrink the desktop design.

Mobile layouts must be considered independently.

---

# 12. ACCESSIBILITY

The website must follow practical accessibility principles.

Requirements:

- Semantic HTML.
- Appropriate heading hierarchy.
- Keyboard-accessible navigation.
- Visible focus indicators.
- Descriptive image alt text.
- Sufficient text contrast.
- Proper form labels.
- Accessible button names.
- Reduced-motion support.

Never rely on color alone to communicate important information.

---

# 13. IMAGE & VISUAL ASSET GUIDELINES

Images should contribute meaningfully to the content.

Priority:

1. Authentic project screenshots.
2. Actual photographs.
3. Relevant technical illustrations.
4. Carefully selected supporting imagery.

Avoid:

- Random stock photography.
- Generic AI-generated workspace images.
- Unrelated abstract 3D objects.
- Decorative images without contextual purpose.
- Low-quality or stretched screenshots.

Project images must represent the actual project.

Maintain consistent image treatment without forcing every image into an identical crop.

---

# 14. TECHNICAL DESIGN IMPLEMENTATION

## 14.1 Frontend

- Next.js App Router.
- React.
- **JavaScript** (bukan TypeScript).
- Tailwind CSS.
- Lucide React.

Framer Motion tidak termasuk, lihat bagian 10.3.

## 14.2 Design Tokens

Implement reusable design tokens using CSS variables.

```css
:root {
  --color-primary: #D66B27;
  --color-background: #101010;
  --color-surface: #181817;
  --color-text-primary: #EAE5DC;
  --color-text-secondary: #A6A29B;
  --color-text-muted: #8a8681;
  --color-subtle: #292929;
}
```

Do not scatter arbitrary colors throughout components.

## 14.3 Component Architecture

- Keep components reusable when appropriate.
- Avoid creating components for every minor element.
- Separate layout components from business logic.
- Keep styling consistent.
- Avoid unnecessary dependencies.
- Avoid excessive abstraction.

---

# 15. DESIGN QUALITY CHECKLIST

Before any page is considered complete, agents must review it.

## Visual Quality

- [ ] Does the page have a recognizable visual identity?
- [ ] Is the typography hierarchy clear?
- [ ] Is whitespace used intentionally?
- [ ] Are colors consistent?
- [ ] Is orange used selectively?
- [ ] Are decorative elements justified?
- [ ] Does the page avoid generic AI patterns?

## Layout Quality

- [ ] Is the content easy to scan?
- [ ] Are sections visually balanced?
- [ ] Is the composition appropriate for its content?
- [ ] Are repeated components necessary?
- [ ] Does the layout work on mobile?

## Interaction Quality

- [ ] Are interactive elements functional?
- [ ] Are hover and focus states clear?
- [ ] Are animations appropriate?
- [ ] Is reduced motion supported?
- [ ] Are loading and error states handled?

## Content Quality

- [ ] Is all content accurate?
- [ ] Are project images authentic?
- [ ] Are statistics verified?
- [ ] Are placeholder texts removed?
- [ ] Is every visual element meaningful?

---

# 16. DESIGN AUTHORITY

This document is the primary source of truth for visual decisions.

All agents must follow these rules:

1. UI/UX Designer owns the visual direction and design consistency.
2. Frontend Developer implements the approved design.
3. Project Manager ensures implementation follows the specification.
4. QA Engineer checks visual and functional quality.
5. No agent may independently introduce a new visual direction.
6. Major design changes require Product Owner approval.
7. If a design decision is unclear, request clarification rather than inventing a new pattern.

When a visual choice conflicts with usability, accessibility, or performance, prioritize usability, accessibility, and performance.

---

# 17. PENGECUALIAN DISETUJUI

- Penanda nama section (nomor + nama, Barlow Condensed, oranye) diizinkan untuk kejelasan navigasi visual; label kecil redup di atas judul tetap dilarang.
- 2026-12-20: Cincin cahaya lembut (opacity maksimal 0.35, hanya `transform` dan `opacity`) pada titik timeline Pendidikan yang tersentuh isi garis oranye. Tidak boleh dipakai di komponen lain.
- 2026-12-21: Garis tepi oranye bercahaya (opacity maksimal 0.35, hanya saat hover, hanya `opacity` dan `transform`) pada kartu Tech Stack. Tidak boleh dipakai di komponen lain, dan tidak boleh ada glow permanen.
- 2026-12-21: Ilustrasi pedang (`SwordProgress`) menggantikan garis vertikal dekoratif di timeline Pendidikan dan kutipan Tentang Saya sebagai indikator progres scroll. Hanya dua tempat itu.
- 2026-12-21: Cahaya "matahari" saat pedang terisi penuh: radial-gradient dengan opasitas maksimal 0.55, hanya `transform`/`opacity`, napas lembut hanya saat terlihat di layar. Tidak boleh dipakai di komponen lain.

---

**END OF DESIGN SPECIFICATION**

Project: Muhammad Abid Atharmaja Personal Portfolio
Document Version: 1.6
