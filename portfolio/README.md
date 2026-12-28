# Sagar R: Portfolio
React + Vite with custom CSS. Needs Node.js 20 or newer.

## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in dist/

## Edit content
Text and links: `src/data.js` (About and Education are in `src/App.jsx`).
Resume: replace `public/Sagar_R_Resume.pdf`, keeping the same name.

## Push to GitHub
Create an empty repository on GitHub, then:

    git init && git add . && git commit -m "Portfolio"
    git branch -M main
    git remote add origin https://github.com/sagarr008/portfolio.git
    git push -u origin main

## Deploy on Vercel
Add New > Project, import the repository, keep the Vite preset
(build `npm run build`, output `dist`), then Deploy.
