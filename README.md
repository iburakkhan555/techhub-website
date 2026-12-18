# TechHub Website Project

**Student:** Asad Karim  
**Pearson Registration Number:** 07577674  
**Unit:** Pearson HND Computing – Unit 13: Website Design and Development  
**Project:** TechHub – Web Development: Design, Develop and Manage Websites

## What is included

This project contains a responsive, nine-page HTML5 website prototype:

1. `index.html` – Home page with a rotating hero slider
2. `about.html` – About TechHub
3. `products.html` – Product catalogue with category filters and search
4. `product-details.html` – Product detail page (content changes using the URL query)
5. `services.html` – IT services
6. `blog.html` – Technology articles
7. `faq.html` – Interactive FAQ accordion
8. `contact.html` – Contact information and demonstration form
9. `quote.html` – Request-a-quote demonstration form

It also includes:
- `css/style.css` – External stylesheet
- `js/script.js` – JavaScript interactions
- `images/` – Local SVG illustrations, nine photorealistic-style product images and favicon
- `TESTING_CHECKLIST.md` – Practical test checklist
- `IMAGE_NOTES.txt` – Notes about the generated product images

## Start the website and back end

1. Download and extract the ZIP archive.
2. Open the extracted `TechHub_Website_Project` folder in Visual Studio Code.
3. Choose **Terminal → New Terminal**.
4. Run `node -v` to check that Node.js is installed.
5. Run `node server.js`.
6. Open `http://localhost:3000` in your browser.

See `BACKEND_SETUP_GUIDE.md` for the complete step-by-step instructions and test procedure.

## To edit the website in Visual Studio Code

1. Open Visual Studio Code.
2. Select **File → Open Folder**.
3. Choose the extracted `TechHub_Website_Project` folder.
4. Open `index.html`. If Live Server is installed, right-click and choose **Open with Live Server**. Otherwise, double-click `START_WEBSITE.bat` from File Explorer.

The site uses local SVG illustrations. Google Fonts are an optional online enhancement; the website has system-font fallbacks if internet access is unavailable.

## Important form and business-content limitations

- Product names, descriptions, prices, email, telephone and business details are sample content for the academic prototype. Confirm or replace them if your tutor/client supplied actual details.
- Contact and quotation forms send submissions to the local Node.js back end, which validates and saves demonstration enquiries in `data/enquiries.json`.
- The project does not include real payment, customer accounts, inventory or booking functions. The local back end does not send email.
- Do not claim that form submissions are delivered or stored.
- The project now includes a local academic back end. Public deployment requires HTTPS, privacy/security controls and managed hosting.

## Assignment alignment

The assignment brief requires a branded multipage website with 7–10 pages, formal page structure, realistic content, HTML5, an external stylesheet and interactive elements. This prototype provides nine pages, shared header/footer, responsive layouts, a homepage slider, product filters, FAQ interaction and form validation.

The brief also requires testing. Use the supplied testing checklist and record actual results on your own computer. Do not mark a test as passed until you have performed it.

## Before submission

- Run every page and check all navigation links.
- Test the slider, product search/filter, FAQ accordion and forms.
- Check the site at desktop and mobile widths.
- Capture genuine screenshots of the pages and interactions.
- Complete the testing checklist with actual results, dates and browser/device details.
- Add screenshots and test evidence to the written assignment.


## Back-end files

- `server.js` – Node.js server and enquiry API.
- `data/enquiries.json` – local data file created automatically.
- `view-enquiries.js` – displays saved demonstration enquiries in the VS Code terminal.
- `BACKEND_SETUP_GUIDE.md` – setup and testing guide.
