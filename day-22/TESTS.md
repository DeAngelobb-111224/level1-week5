# Day 22 test record

Replace “Not yet tested” with your actual observations after testing. Write enough detail for another person to understand what you checked. If a check fails, record the repair and the retest. Do not invent results.

| Check                        | Expected behavior                                                                                           | Actual observation                                                                                            | Repair and retest, if needed |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Open this page               | My fictional content displays and the linked CSS applies.                                                   | Pass — Opened index.html in Microsoft Edge; header, sections, and footer rendered with styles.css applied    | —                           |
| Wide viewport around 1280px  | Content is readable and comfortably spaced.                                                                 | Pass — Tested at 1280px width in Edge DevTools; content stayed centered (max-width: 800px) and easy to read. | —                           |
| Narrow viewport around 320px | Content stays readable with no horizontal scrolling.                                                        | Pass — Tested at 320px width in Edge DevTools; text wrapped inside cards with zero horizontal scrolling.     | —                           |
| DevTools inspection          | I can identify an element and affecting CSS rule, try a temporary change, and record what I kept in source. | Pass — Inspected section>                                                                                    | —                           |
| Save and reload              | A CSS change I keep in the source survives reload.                                                          | Pass — Saved box-shadow in styles.css, refreshed Microsoft Edge, and confirmed the shadow stayed applied.    | —                           |

- Date and browser used: November 29, 2026 — Microsoft Edge
- One conclusion from these tests: Testing at both 1280px and 320px widths and inspecting live CSS rules in DevTools confirmed that max-width containers and box-sizing: border-box keep the layout readable on both desktop and mobile screens without horizontal scrolling.
