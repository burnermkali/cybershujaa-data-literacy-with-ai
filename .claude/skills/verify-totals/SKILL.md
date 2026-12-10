---
name: verify-totals
description: Give the user spreadsheet formulas to check every total or percentage you report. Use after reporting any number calculated from data.
---

# Verify totals

AI can add up a long column wrongly and still sound sure. After every number you report, give the user a way to check it themselves.

## Steps

1. **List your numbers.** Every total, count and percentage you reported.
2. **Give a formula for each.** Google Sheets or Excel, ready to paste. Assume the data starts in row 2 with the header in row 1.

| Check | Formula |
|---|---|
| Grand total | `=SUM(D2:D41)` |
| One category | `=SUMIF(C2:C41,"Food",D2:D41)` |
| Count of rows in a category | `=COUNTIF(C2:C41,"Food")` |
| Blank amounts | `=COUNTBLANK(D2:D41)` |
| Percentage | `=SUMIF(C2:C41,"Food",D2:D41)/SUM(D2:D41)` |

3. **Explain differences in advance.** If you removed a duplicate or merged a label, say the spreadsheet `SUM` will differ from your total and by how much.
4. **Ask the user to run one.** "Paste the first formula and tell me what you get."

## If the numbers do not match

Trust the spreadsheet. List the rows you used, find the difference, and correct your answer.
