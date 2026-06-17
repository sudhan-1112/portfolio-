# Sudharsan M | Personal Portfolio

A sleek, responsive personal portfolio showcasing projects, experience, and contact information. Built with React, Vite, and Tailwind CSS.

## 🚀 Live Demo

You can view the live site here: **[https://sudhan-1112.github.io/portfolio-/](https://sudhan-1112.github.io/portfolio-/)**

---

## 🛠️ Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Contact Form:** EmailJS

---

## 📦 Local Development

To run the project locally, execute the following commands:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 🚀 Deployment

The project is configured for automated deployment to **GitHub Pages** using **GitHub Actions**.

Whenever you push to the `main` branch:
1. The `.github/workflows/deploy.yml` workflow is triggered.
2. It builds the project for production (`npm run build`).
3. It deploys the compiled output in the `dist` directory to GitHub Pages.

### Setting Up GitHub Pages
To make sure GitHub Pages uses the new GitHub Actions workflow:
1. Go to your repository on GitHub: `https://github.com/sudhan-1112/portfolio-`
2. Click on the **Settings** tab.
3. Under the **Code and automation** section on the left, click **Pages**.
4. Under **Build and deployment** -> **Source**, select **GitHub Actions** from the dropdown menu (instead of "Deploy from a branch").
