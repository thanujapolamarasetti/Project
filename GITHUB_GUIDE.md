# How to Push Your Code to GitHub

**Your Repository:** [https://github.com/thanujapolamarasetti/Project](https://github.com/thanujapolamarasetti/Project)
**(Important: Make sure this repository is empty on GitHub first!)**

Since **Git is not installed**, you must install it first.

## Step 1: Install Git
1.  Download Git: [https://git-scm.com/download/win](https://git-scm.com/download/win)
2.  Install it (Keep clicking "Next").
3.  **Restart your computer** (or fully close/reopen your terminal).

## Step 2: Push Your Code
Once Git is installed, open your terminal in the project folder and run these EXACT commands:

```bash
# 1. Initialize Git
git init

# 2. Add all files
git add .

# 3. Save changes
git commit -m "Initial commit"

# 4. Link to your repository
git remote add origin https://github.com/thanujapolamarasetti/Project.git

# 5. Push the code
git push -u origin master
```

## Alternative: Upload Manually
If you don't want to use the commands:
1.  Go to [https://github.com/thanujapolamarasetti/Project](https://github.com/thanujapolamarasetti/Project) in your browser.
2.  Click **"uploading an existing file"** (link usually in the center of the page).
3.  Drag and drop all files from your folder into the browser.
4.  Click **"Commit changes"**.
