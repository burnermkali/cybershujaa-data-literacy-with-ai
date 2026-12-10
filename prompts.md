# Prompts

Data: [`data/practice-data.csv`](data/practice-data.csv). Made-up, 40 rows, one job-seeker's spending for November 2026.

Open it in a spreadsheet and have an AI chat open next to it. Run one prompt at a time and read the answer before moving on. The answer key is in [`answers.md`](answers.md).

## Prompt 1: Read

```text
Here is a CSV of one person's spending for November 2026.
What does each column mean, how many rows are there, and what
date range does it cover? Don't analyse yet, just describe it.

[paste CSV]
```

Check: does the row count and date range match what you see in the spreadsheet?

## Prompt 2: Work with (clean and total)

```text
Before totalling anything, check the data for problems:
spelling differences in categories, blank amounts, and duplicate rows.
List each problem with its row. Then give me a table of total KES per
category with % of the overall total. Show how you got each total.
```

Check: did it find every problem? Did it fix them, or only list them? Did it ask you before deleting anything?

## Prompt 3: Question (you do this one)

Do not trust the total. Type this in an empty spreadsheet cell:

```text
=SUM(D2:D41)
```

Compare it with the AI's total. If they differ, ask:

```text
Your total doesn't match my SUM of [your number]. Which rows did you include?
```

Two more checks you can run:

```text
=SUMIF(C2:C41,"Entertainment",D2:D41)
=COUNTBLANK(D2:D41)
```

## Prompt 4: Explain

```text
In one sentence a friend could act on, what is the most useful
finding about this person's spending? Then suggest one chart type
that would show it best, and why.
```

Then write the finding again in your own words.

## DOVIO map

| Step | What you do here |
|---|---|
| Delegate | Paste Prompt 1 or Prompt 2: a clear job plus "show how you got each total" |
| Observe | Read its list of problems and its working |
| Verify | `=SUM(D2:D41)` in the spreadsheet |
| Intervene | Correct it, for example "the 28 Nov supermarket row is a double entry, recompute" |
| Own | Prompt 4, then say the finding in your own words |
