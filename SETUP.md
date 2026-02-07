# Project Setup Guide

## 1. Install Node.js
Node.js is the runtime required to execute the backend server.

1.  **Locate the downloaded file:** Look for a file named something like `node-vxx.xx.x-x64.msi` in your Downloads folder.
2.  **Run the Installer:** Double-click the `.msi` file.
3.  **Follow the Wizard:**
    *   Click **Next** through the welcome screens.
    *   Accept the license agreement.
    *   Keep the default installation path.
    *   **CRITICAL STEP:** Ensure "Add to PATH" is selected (it is by default).
    *   Click **Install**.
    *   Click **Finish** when done.
4.  **Verify Installation:**
    *   Open a **NEW** Command Prompt or PowerShell window (don't use the old one).
    *   Type `node -v` and press Enter. You should see a version number (e.g., `v18.16.0`).

## 2. Install MongoDB
MongoDB is the database where tasks and users will be stored.

1.  **Locate the downloaded file:** Look for `mongodb-windows-x86_64-xxxx.msi`.
2.  **Run the Installer:** Double-click it.
3.  **Choose "Complete" Setup.**
4.  **Service Configuration:**
    *   Keep "Install MongoD as a Service" **CHECKED**.
    *   This ensures the database runs automatically in the background.
5.  **Install.**
6.  **Verify:**
    *   MongoDB Compass (a GUI app) should open automatically if you selected it.
    *   Or check if the service is running in Windows Services.

## 3. Run the Application
Once both are installed:

1.  Open the project folder in VS Code or Terminal.
2.  Run `npm install` to get the project dependencies.
3.  Run `node server.js` to start the backend.
4.  Open `index.html` (or `http://localhost:5000` if the frontend is served) to use the app.
