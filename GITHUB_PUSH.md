# Manual GitHub Push Instructions

Run these commands one by one in your terminal:

1.  **Stage all your changes:**
    ```powershell
    git add .
    ```

2.  **Save (Commit) the changes:**
    ```powershell
    git commit -m "Final portfolio polish for deployment"
    ```

3.  **Push to GitHub:**
    ```powershell
    git push origin main
    ```

---

### If this is a NEW repository (not connected yet):

If the step 3 gives an error like "remote origin not found", do this instead:

1.  Create a **New Repository** on GitHub (don't add README/gitignore).
2.  Copy the URL (e.g., `https://github.com/YourUser/portfolio.git`).
3.  Run these commands:
    ```powershell
    git remote add origin <PASTE_YOUR_GITHUB_URL_HERE>
    git branch -M main
    git push -u origin main
    ```
