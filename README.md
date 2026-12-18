# Telecom Support Templates

A modern, responsive web application for managing telecom support templates.

## Local Development

1.  **Clone the repository** (if you haven't already).
2.  **Install dependencies**:
    ```bash
    npm install
    ```
    *Note: This is mandatory to fix the "Failed to resolve import 'lucide-react'" error you might see.*
3.  **Start the development server**:
    ```bash
    npm run dev
    ```

## Deployment to GitHub Pages

### Option 1: Automated Deployment (Recommended)

This project includes a GitHub Action that automatically builds and deploys your app to GitHub Pages whenever you push to the `main` branch.

1.  Push your code to a GitHub repository.
2.  Go to your repository settings on GitHub.
3.  Navigate to **Settings > Pages**.
4.  Under **Build and deployment > Source**, select **GitHub Actions**.
5.  Wait for the "Deploy to GitHub Pages" action to complete.

### Option 2: Manual Deployment

If you prefer to deploy manually from your local machine:

1.  **Install dependencies**:
    ```bash
    npm install
    ```
2.  **Run the deploy script**:
    ```bash
    npm run deploy
    ```
    This will build the project and push the `dist` folder to the `gh-pages` branch.

## Configuration

The `vite.config.ts` has been updated with `base: './'` to ensure all assets are correctly loaded when deployed to a subfolder on GitHub Pages.
