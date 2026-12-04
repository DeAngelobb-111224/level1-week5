# TODO: Name your fictional workshop or event

This folder is Assignment 2, worth 5 points. Complete it independently using Week 5's taught concepts. It shares a repository with the three daily exercises, but it is a different page with its own content, code, tests, and explanation. Do not replace the daily exercises with this page.

## My plan

- Fictional event and intended visitor: Designed for cooks who want to learn how to press fresh corn tortillas and roast authentic salsa.
- User story: As someone considering the Street Taco & Salsa Workshop, I want to switch between the workshop summary and preparation details so I can check the date and kitchen location as well as dress code and what to bring.
- Exact initial summary message: Summary: Friday, November 6 from 6:00 PM to 8:30 PM at DeAngelo Teaching Kitchen.
- Exact preparation-details message: Preparation Details: Wear closed-toe shoes, Hair cover or net, and bring reusable containers to take leftover salas home.

## Build checklist

1. Complete `index.html` with a meaningful document title, header/main/footer, one `h1`, and at least two useful sections with `h2` headings. Give the visitor enough information to understand your event.
2. Add a native `button` with `type="button"`, a readable action label, and a unique ID. Add a paragraph with its own unique ID and `aria-live="polite"`. Put your summary in this paragraph's initial HTML.
3. Keep the local stylesheet link. Link `script.js` as an external script using `defer` in the document head.
4. Complete `style.css` with readable typography, spacing, and a flexible layout. Around 320px wide the content must remain readable without horizontal scrolling. Keep keyboard focus visible on the button.
5. In `script.js`, select the button and paragraph using `document.querySelector`. Create a Boolean that means “details selected” and starts in the summary state.
6. Write a named function with one Boolean parameter that returns your selected message using `if/else`.
7. Register a `click` listener using `addEventListener`. In it, change the Boolean and update the paragraph's `textContent` with your function's return value.
8. Save and open this page in the browser. Confirm summary on load, details after one activation, and the same summary after the next activation. Check keyboard access, layout, and the browser Console.
9. Complete [TESTS.md](TESTS.md), then your explanation below. Review your changes, commit meaningful progress, push, and check that GitHub has the final files.

Keep the feature small. Forms, visitor input, arrays, external services, saved registrations, and deployment are not required.

## How to open and test my page

On a local computer, reveal `index.html` from VS Code in File Explorer/Finder and open it in a browser. Save source changes in VS Code and reload the browser. In Codespaces, use the approved forwarded preview and open `/mini-project/`.

Opened mini-project/index.htmlfrom File Explorer directly in Microsoft Edge. Testedbutton clicks, keyboard Tab/Enter/Space controls, browser Console logs, and responsive widthsat 320px and 1280px using DevTools.

## My explanation

- What my HTML provides: Semantic header, main, and footer structure, an h1 workshop title, two h2 informational sections, a <button></button>control, and a live-region paragraph (aria-live="polite") displaying the initial summary.
- What my CSS provides: Clean typography, box-sizing: border-box, a centered max-width: 720px layout that prevents horizontal scrolling down to 320px, and a high-contrast :focus-visableoutline on the button.
- What my JavaScript provides: DOM queries with document.querySelector, Boolean state tracking, a pure named function using if/else to pick the active string, and a click event listener that updates the paragraph's textContent.
- My button ID, paragraph ID, Boolean variable, and function name: Button ID is workshop-toggle-btn, paragraph ID is workshop-message, Boolean variable isDetailsSelected, and function name is getWorkshopMessage.
- One activation, traced from the event through the state change and return value to the visible message: Clicking #workshop-toggle-btn fires the click listener, which flips isDetailsSelected from false to true, passes true into getWorkshopMessage(isDetailsSelected) to enter the if (detailsSelected) branch, returns "Preparation Details: Wear closed-toe shoes, hair cover or net, and bring reusable containers to take leftover salsa home.", and assigns that string to workshopMessage.textContent.
- One specific decision or problem, and how I checked it: I used :focus-visible with a 3px blue outline and a 3px offset so keyword users get a clear focus ring without leaving an outline after mouse clicks, and verified it by pressing Tab in Microsoft Edge.
- Any unfinished work or assistance to acknowledge: No unfinised work.

## Final check

Replace TODOs with your own implementation and observations. Push the final files. Confirm that the root repository README links here. Assignment 2 is due **Sunday, November 29, 2026, at 10:59 p.m. CST (America/Tegucigalpa)**. Paste only your public repository's root URL into the separate Assignment 2 Moodle entry. Submit the same URL to Assignment 1 for its daily-exercises folder. Do not upload a ZIP, screenshot, or deployed-page link.
