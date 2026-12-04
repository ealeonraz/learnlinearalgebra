# Learn Linear Algebra

Welcome to **Learn Linear Algebra**, a website designed to help users explore proofs, lessons, practice problems, and key concepts in linear algebra. This project is built using modern web technologies, with every page generated at build time to provide a seamless learning experience.

---

## Tech Stack

**Frontend**
- Next.js (App Router)
- React with TypeScript

**Content**
- Theorems and proofs: `app/lib/theorems.ts` (new proofs in `app/lib/proofs/`)
- Lessons and practice problems: `app/lib/lessons/`
- No database. Every page is static, so the site builds anywhere.

Run `npm run verify:practice` after editing content. It recomputes every
practice answer with the calculator engine and checks that every theorem has
a proof and all math renders.

**Styling**
- LaTeX rendering using `react-latex-next`
- CSS Modules

---

## License

This project is licensed under the MIT License. See the `LICENSE` file for more details.

