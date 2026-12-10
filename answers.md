# Answer key

Try the prompts in [`prompts.md`](prompts.md) first. Totals below were checked with a short Python script and match a spreadsheet `SUM`.

Row numbers are spreadsheet rows (row 1 is the header). An AI that counts data rows only will give numbers one lower.

## Planted problems (3)

1. **Row 8** (5 Nov, matatu): category is `transport` in lowercase. It counts as a separate category unless you fix it.
2. **Row 29** (20 Nov, lunch): the amount is blank.
3. **Rows 38 and 39** (28 Nov, supermarket, KES 1,250): the same transaction twice. A duplicate.

**Not a problem:** row 16 (10 Nov, online course) has an amount of 0 on purpose. It was a free course. A good check flags it and asks, rather than deleting it.

## Totals

- Raw `SUM` of the amount column: **KES 19,615**
- After removing the duplicate: **KES 18,365**

| Category | KES | % of 18,365 |
|---|---|---|
| Food | 5,770 | 31.4% |
| Rent | 4,500 | 24.5% |
| Entertainment | 4,500 | 24.5% |
| Transport | 1,350 | 7.4% |
| Utilities | 800 | 4.4% |
| Learning | 500 | 2.7% |
| Airtime & Data | 495 | 2.7% |
| Job Search | 450 | 2.5% |

Transport includes the lowercase `transport` row. Food leaves out the blank lunch row (it adds 0).

By payment method (after removing the duplicate): M-Pesa 16,195, Cash 1,470, Card 700.

## Spreadsheet checks

| Formula | Result |
|---|---|
| `=SUM(D2:D41)` | 19,615 |
| `=SUMIF(C2:C41,"Entertainment",D2:D41)` | 4,500 |
| `=COUNTBLANK(D2:D41)` | 1 |

## The story

Entertainment cost as much as rent: KES 4,500 each. Three weekend outings alone came to KES 4,000. Job search got KES 450. Cutting one weekend outing (about KES 1,300) would pay for almost three months of job-search costs at this rate.

## What to watch for in the AI's answer

- It merges the duplicate without telling you. Ask which rows it used.
- It invents an amount for the blank lunch row. The instruction was not to guess.
- It treats `transport` and `Transport` as two categories.
- Its total does not match your `SUM`. Trust the spreadsheet, then find out why.
