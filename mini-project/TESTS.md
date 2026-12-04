# Mini-project test record

Test the actual page, then replace “Not yet tested” with what happened. Use your event's real message text when describing the result. Record a repair and retest if necessary.

| Check                     | Expected behavior                                            | Actual observation                                                                                                                                                            | Repair and retest, if needed |
| ------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Initial load/reload       | My summary is visible with useful page content.              | Passed: Page loaded with "Street Taco & Salsa Workshop" and showed "Summary: Friday, November 6 from 6:00 PM to 8:30 PM at Mercado Teaching Kitchen."                         | —                           |
| First button activation   | My preparation-details message replaces the summary.         | Passed: Clicking "Switch Workshop View" showed "Preparation Details: Wear closed-toe shoes, tie back long hair, and bring a reusable container to take leftover salsas home." | —                           |
| Second button activation  | The exact original summary returns.                          | Passed: Clicking "Switch Workshop View" again restored "Summary: Friday, November 6 from 6:00 PM to 8:30 PM at Mercado Teaching Kitchen."                                     | —                           |
| Keyboard Tab              | The button receives visibly indicated focus.                 | Passed: Pressing Tab focused "Switch Workshop View" with a visible blue outline.                                                                                              | —                           |
| Keyboard Enter            | The focused button activates the interaction.                | Passed: Pressing Enter activated the focused button and toggled the message.                                                                                                  | —                           |
| Keyboard Space            | The focused button activates the interaction.                | Passed: Pressing space activated the focused button and toggled the message.                                                                                                  | —                           |
| Narrow width around 320px | Content is readable without horizontal scrolling.            | Passed: Content wrapped cleanly at 320px with no horizontal scrolling.                                                                                                        | —                           |
| Wide width around 1280px  | Content is readable and comfortably spaced.                  | Passed: Content stayed centered and comfortably spaced at 1280px.                                                                                                             | —                           |
| Browser Console           | Reload and both states produce no uncaught JavaScript error. | Passed: Reloading and switching states produced no JavaScript errors in Console.                                                                                              | —                           |

- Date and browser used: December 3, 2026 — Microsoft Edge
- One conclusion from these tests: Both mouse clicks and keyboard controls toggle the workshop message reliably across mobile and desktop widths.
- Any test still unfinished: All tests were completed.
