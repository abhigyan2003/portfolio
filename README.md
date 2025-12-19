# Future Portfolio

A futuristic, cinematic portfolio website built with Next.js, Tailwind CSS, Framer Motion, and React Three Fiber.

## Prerequisites

- Node.js 18+ installed
- npm (Node Package Manager)

## Setup & Installation

1.  **Clone the repository** (if you haven't already):
    ```bash
    git clone <repository-url>
    cd portfolio
    ```

2.  **Install Dependencies**:
    ```bash
    npm install --legacy-peer-deps
    ```
    *Note: The --legacy-peer-deps flag is required to resolve conflicts between React 18 and newer Next.js ecosystem packages.*
    ```bash
    npm cache clean --force
    npm install --legacy-peer-deps
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```

4.  **Build for Production**:
    ```bash
    npm run build
    npm start
    ```

## Project Structure

- `src/app`: Page routes and layouts.
- `src/components`: UI components (Hero, About, etc.).
- `src/data`: Static content files (Resume, Interests).
- `public`: Static assets (Images, fonts).

## Customization

- Update `src/data/portfolio.ts` with your personal details.
- Add your images to `public/` and update references in the components.
