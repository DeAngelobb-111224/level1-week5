# Day 23 test record

Record actual observations after testing your own page. If you find a problem, record the repair and repeat the affected check. Leave “Not yet tested” until you really run the check.

| Check                     | Expected behavior                                            | Actual observation                                                                                                    | Repair and retest, if needed |
| ------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Initial load/reload       | The first message is visible.                                | Passed — displays "Open lab hours: Wednesdays from 6:00 PM to 8:30 PM at Bench 4."Not yet test                       | —                           |
| First activation          | The alternate useful message appears.                        | Passed — switches to "Soldering irons, multimeters, and basic components are provided. Safety glasses are required." | —                           |
| Second activation         | The exact first message returns.                             | Passed — restores "Open lab hours: Wednesdays from 6:00 PM to 8:30 PM at Bench 4."                                   | —                           |
| Keyboard Tab              | The button receives visibly indicated focus.                 | Passed — pressing Tab highlights the Toggle Lab Info button with a visible focus outline.                            | —                           |
| Keyboard Enter            | The focused button switches the message.                     | Passed — pressing Enter while focused switches the message.                                                          | —                           |
| Keyboard Space            | The focused button switches the message.                     | Passed — pressing Space while focused switches the message.                                                          | —                           |
| Narrow width around 320px | Text and button remain usable without horizontal scrolling.  | Passed — tested at 320px in DevTools; text and button wrap cleanly with no horizontal scrolling.                     | —                           |
| Browser Console           | Reload and both states produce no uncaught JavaScript error. | Passed — DevTools Console shows "No Issues" and zero uncaught JavaScript errors across reloads and clicks.           | —                           |

- Date and browser used: 12/3/26 Microsoft Edge
- Exact initial and alternate messages I verified: "Open lab Hours: Wednesdays from 6:00 PM to 8:30 PM at Bench 4"
- Alternate: "Soldering irons, multimeters, and basic components are provided. Safety glasses are required."
- One conclusion from these tests: All mouse, keyboard, responsive (320px), and console checks passed with zero errors, confirming the two message toggle works.
