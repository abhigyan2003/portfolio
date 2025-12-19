# Manual Deployment Steps (Vercel)

Follow these steps in your terminal (PowerShell) inside the `portfolio` folder:

1.  **Login to Vercel** (if not already logged in):
    ```powershell
    npx vercel login
    ```
    -   Select your login method (e.g., GitHub) and follow the browser prompt.

2.  **Start Deployment**:
    ```powershell
    npx vercel
    ```
    (You specifically want `npx vercel`, not `npx vercel --prod` yet, to test. Or use `--prod` to go straight to production).

3.  **Answer the Prompts**:
    -   `Set up and deploy "~/Desktop/portfolio"?` → **y** (Yes)
    -   `Which scope do you want to deploy to?` → **(Select your account)**
    -   `Link to existing project?` → **n** (No)
    -   `What’s your project’s name?` → **portfolio** (or press Enter)
    -   `In which directory is your code located?` → **./** (Press Enter)
    -   `Want to modify these settings?` → **n** (No)

4.  **Wait for Build**:
    -   Vercel will upload and build your site.
    -   **For Production (`--prod`)**: Look for the **Aliased** URL in the output (e.g., `https://portfolio-....vercel.app`). This is your public, shareable link.
    -   **For Preview**: The output will show a generic Preview URL (requires login).
