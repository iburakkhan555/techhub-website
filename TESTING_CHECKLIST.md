# TechHub – Practical Testing Checklist

**Student:** Asad Karim  
**Pearson Registration Number:** 07577674  
**Unit:** 13 – Website Design and Development

> Complete this checklist after running the website. Record the actual result. Do not mark a test as passed without performing it.

| ID | Test area | Test procedure | Expected result | Actual result / Pass or Fail |
|---|---|---|---|---|
| T01 | Home page | Open `index.html` | Home page loads with header, slider, sections and footer | |
| T02 | Navigation | Select each navigation link | Correct page opens | |
| T03 | Header/logo | Select TechHub logo from another page | Returns to Home | |
| T04 | Slider | Use next, previous and dot controls | Correct slide appears | |
| T05 | Auto slider | Wait for slide interval | Slider advances automatically unless reduced motion is enabled | |
| T06 | Products | Open Products page | Product cards display | |
| T07 | Product filter | Select Laptops, Desktops and Accessories | Only matching cards display | |
| T08 | Product search | Search for “laptop” and then an unknown term | Matching results show; empty message appears for no match | |
| T08A | Product photographs | Open Products page and inspect all nine product cards | Each card displays its matching photo-style product image | |
| T08B | Category filters | Select each of the six product categories | Only products in the selected category display | |
| T09 | Product details | Open different product detail links | Product name, image and details change | |
| T10 | Services | Open Services page | Service information displays | |
| T11 | Blog | Open Blog page and article anchors | Article content and anchor navigation work | |
| T12 | FAQ | Open and close several questions | Answer expands/collapses and aria-expanded changes | |
| T13 | Contact form empty | Submit without required fields | Browser validation prevents submission | |
| T14 | Contact form invalid email | Enter invalid email | Browser identifies invalid email | |
| T15 | Contact form valid | Complete required fields and submit | Local validation confirmation appears; no data is sent | |
| T16 | Quote form | Test missing fields and then complete required fields | Required-field checks work and local confirmation appears | |
| T17 | Mobile menu | Reduce browser width and open menu | Menu opens/closes and links remain usable | |
| T18 | Responsive layout | Check at desktop, tablet and mobile widths | Content reflows without unintended horizontal scrolling | |
| T19 | Images | Inspect each page | Local illustrations load without broken-image icons | |
| T20 | Browser console | Open developer tools Console | No unresolved critical JavaScript errors | |
| T21 | Keyboard | Use Tab, Shift+Tab, Enter and Space | Main links and controls are keyboard operable | |
| T22 | Accessibility | Run Lighthouse or another audit | Record issues and address important findings | |
| T23 | Performance | Run Lighthouse on Home and Products | Record actual score and recommendations | |
| T24 | Server/hosting | If deployed, check published URL and HTTPS | Published pages load and HTTPS certificate is valid | |

## Test record details

- Date tested:
- Operating system:
- Browser and version:
- Device / viewport:
- Local or published URL:
- Tester:

## Defect log

| Defect ID | Page / feature | Problem observed | Severity | Fix applied | Retest result |
|---|---|---|---|---|---|
| D01 | | | | | |
| D02 | | | | | |
| D03 | | | | | |

## Notes

This is a static front-end prototype. The forms only validate data in the browser. They do not transmit or store submissions. Server response time, server load and database performance cannot be meaningfully measured from a local static file. If the site is hosted, record the hosting provider, test URL, HTTPS status and any available server/hosting performance evidence. Do not invent server test results.


## Back-end tests (perform these before recording results)

| Test ID | Test | Expected result | Actual result |
|---|---|---|---|
| BE01 | Start the server using `node server.js` | Server starts and reports localhost:3000 | Not yet tested by student |
| BE02 | Open `/api/health` | JSON response reports status `running` | Not yet tested by student |
| BE03 | Submit valid Contact form | Server accepts the form and returns a reference number | Not yet tested by student |
| BE04 | Submit valid Request a Quote form with consent | Server accepts the form and returns a reference number | Not yet tested by student |
| BE05 | Submit an invalid email or short message | Server rejects the request with a validation message | Not yet tested by student |
| BE06 | Run `node view-enquiries.js` | Saved test enquiries are displayed in the terminal | Not yet tested by student |
| BE07 | Try to open `/data/enquiries.json` in the browser | Server returns 404; data file is not publicly served | Not yet tested by student |

Only change the actual-result column after personally running each test. Use fictional test details.
