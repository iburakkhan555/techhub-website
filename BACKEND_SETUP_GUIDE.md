# TechHub Back-End Setup (Node.js)

This project now includes a small server-side back end for the Contact and Request a Quote forms.

## Requirements
- Node.js (LTS release) installed on Windows.
- Visual Studio Code.
- No `npm install` is needed: the server uses Node.js built-in modules only.

## Start the website and back end
1. Open the `TechHub_Website_Project` folder in Visual Studio Code.
2. In VS Code, choose **Terminal → New Terminal**.
3. Type `node -v` and press Enter. If a version number appears, Node.js is installed.
4. Type `node server.js` and press Enter.
5. Keep the terminal open. You should see `TechHub back end is running.`
6. Open `http://localhost:3000` in Chrome or Edge. Do not use Live Server for this back-end test.

## Test the back end
1. Open `http://localhost:3000/api/health`. The response should show `"status":"running"`.
2. Open the Contact page and submit a test enquiry using fictional details.
3. Open Request a Quote and submit a test quotation request.
4. In a second VS Code terminal, type `node view-enquiries.js`. The saved test records should appear.
5. The saved records are stored locally in `data/enquiries.json`.

## Stop the server
Return to the terminal running `node server.js` and press **Ctrl+C**.

## What the back end does
- Serves all nine website pages from one local Node.js HTTP server.
- Receives Contact and Request a Quote submissions through `POST /api/enquiries`.
- Performs server-side checks for form type, name, email, subject and message.
- Requires the quote consent checkbox.
- Saves valid submissions to a local JSON data file.
- Provides `GET /api/health` for a simple server availability check.
- Limits repeated submissions from one IP address in a short period.
- Does not expose the saved enquiry file through the website.

## Important limitations
This is a local academic demonstration back end. It does not send emails, process payments, authenticate administrators or provide public internet hosting. Do not enter real customer personal or sensitive information. A public deployment would require HTTPS, a privacy notice, stronger abuse protection, secure administration and a managed database/storage service.
