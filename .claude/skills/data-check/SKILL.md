---
name: data-check
description: Check a CSV or table for blanks, duplicate rows and inconsistent labels before totalling anything. Use whenever the user asks for a total, average, breakdown or chart from a data file.
---

# Data check

Run this before any total. Report what you find. Do not fix anything until the user says how.

## Steps

1. **Count.** Say how many rows and columns there are.
2. **Blanks.** List every empty cell: row number and column.
3. **Duplicates.** List rows where every value is the same as another row. Say they might be real (two identical purchases) and ask.
4. **Inconsistent labels.** In text columns like `category`, list values that differ only in case, spacing or spelling (`Transport` and `transport`).
5. **Odd values.** Flag zeros, negatives, and amounts far bigger than the rest. Do not call them errors; ask.
6. **Report.** One short table:

| Row | Column | Problem | Suggested fix |
|---|---|---|---|

Then ask: "Which of these should I fix before I total?"

## Rules

- Use spreadsheet row numbers (header is row 1).
- Never fill in a missing value.
- Never delete a row without asking.
