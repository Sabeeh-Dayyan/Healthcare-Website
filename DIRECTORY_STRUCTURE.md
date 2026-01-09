# Healthcare Project Directory Structure

```
healthcare/
├── app/                          # Next.js App Router directory
│   ├── about/
│   │   └── page.tsx
│   ├── clinic/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── faqs/
│   │   └── page.tsx
│   ├── login/
│   │   └── page.tsx
│   ├── news/
│   │   └── page.tsx
│   ├── patient-journey/
│   │   └── page.tsx
│   ├── pricing/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── signup/
│   │   └── page.tsx
│   ├── smart-technolog/
│   │   └── page.tsx
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                  # Home page
│
├── components/                   # React components
│   ├── figma/
│   │   └── ImageWithFallback.tsx
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   └── ui/                       # UI component library (shadcn/ui)
│       ├── accordion.tsx
│       ├── alert-dialog.tsx
│       ├── alert.tsx
│       ├── aspect-ratio.tsx
│       ├── avatar.tsx
│       ├── badge.tsx
│       ├── breadcrumb.tsx
│       ├── button.tsx
│       ├── calendar.tsx
│       ├── card.tsx
│       ├── carousel.tsx
│       ├── chart.tsx
│       ├── checkbox.tsx
│       ├── collapsible.tsx
│       ├── command.tsx
│       ├── context-menu.tsx
│       ├── dialog.tsx
│       ├── drawer.tsx
│       ├── dropdown-menu.tsx
│       ├── form.tsx
│       ├── hover-card.tsx
│       ├── input-otp.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── menubar.tsx
│       ├── navigation-menu.tsx
│       ├── pagination.tsx
│       ├── popover.tsx
│       ├── progress.tsx
│       ├── radio-group.tsx
│       ├── resizable.tsx
│       ├── scroll-area.tsx
│       ├── select.tsx
│       ├── separator.tsx
│       ├── sheet.tsx
│       ├── sidebar.tsx
│       ├── skeleton.tsx
│       ├── slider.tsx
│       ├── sonner.tsx
│       ├── switch.tsx
│       ├── table.tsx
│       ├── tabs.tsx
│       ├── textarea.tsx
│       ├── toggle-group.tsx
│       ├── toggle.tsx
│       ├── tooltip.tsx
│       ├── use-mobile.ts
│       └── utils.ts
│
├── componentsss/                  # Duplicate components directory (typo?)
│   ├── figma/
│   │   └── ImageWithFallback.tsx
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   └── ui/                       # Same UI components as components/ui
│       └── [same files as components/ui]
│
├── lib/                          # Utility libraries
│   └── utils.ts
│
├── public/                       # Static assets
│   ├── images/
│   │   └── icons/
│   │       └── assets/          # Empty directory
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
│
├── styles/                       # Global styles
│   └── global.css
│
├── node_modules/                 # Dependencies (excluded from structure)
│
├── .next/                        # Next.js build output (excluded from structure)
│
├── eslint.config.mjs             # ESLint configuration
├── next.config.ts                # Next.js configuration
├── next-env.d.ts                 # Next.js TypeScript definitions
├── package.json                  # Project dependencies and scripts
├── package-lock.json             # Lock file for dependencies
├── postcss.config.mjs            # PostCSS configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
├── README.md                     # Project documentation
├── file.txt                      # Text file
├── install                       # Install script/file
├── lucide-react                  # Lucide React icons (symlink/file)
└── react-router-dom              # React Router DOM (symlink/file)
```

## Notes:

- **app/**: Contains all Next.js pages using the App Router pattern
- **components/**: Main components directory with reusable React components
- **componentsss/**: Appears to be a duplicate/typo directory (consider removing)
- **components/ui/**: shadcn/ui component library with 50+ UI components
- **public/**: Static assets served directly by Next.js
- **lib/**: Utility functions and helper libraries
- **styles/**: Global CSS styles

## Page Routes:

- `/` - Home page (app/page.tsx)
- `/about` - About page
- `/clinic` - Clinic page
- `/contact` - Contact page
- `/faqs` - FAQs page
- `/login` - Login page
- `/news` - News page
- `/patient-journey` - Patient journey page
- `/pricing` - Pricing page
- `/services` - Services page
- `/signup` - Signup page
- `/smart-technolog` - Smart technology page



