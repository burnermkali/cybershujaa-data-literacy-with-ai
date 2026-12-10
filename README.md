# Data Literacy with AI: practice repo

A small practice space for the CyberShujaa mentorship session **AI-Powered Data Literacy** (10 December 2026).

Data literacy means reading and writing with numbers: understanding a table, cleaning it, questioning it, and explaining what it shows in one clear sentence. AI makes the arithmetic faster. It does not tell you whether to believe the answer. That part is still yours.

You do not need a maths degree. The skill is turning numbers into one clear sentence someone can act on:

| Role | Vague | Data-literate |
|---|---|---|
| QA tester | "Login is broken." | "12 of 40 login tests fail, all on the same page." |
| Personal finance | "I spend too much." | "Weekend outings are my biggest cost after food and rent." |
| Social media | "The page is doing well." | "100,000 profile visits but only 3 orders. People look, then leave." |
| Security analyst | "Something is wrong in the logs." | "One pattern accounts for most of the critical alerts this week." |

(These examples are illustrations, not real figures.)

This repo gives you one month of made-up spending data with a few problems hidden in it, a set of prompts, and example instruction files for AI coding tools. Point your AI at it and practise.

## What is in here

| File | What it is |
|---|---|
| [`data/practice-data.csv`](data/practice-data.csv) | 40 made-up transactions: one job-seeker's spending for November 2026 |
| [`prompts.md`](prompts.md) | Four prompts to work through, one per data literacy skill |
| [`answers.md`](answers.md) | The answer key. Try the prompts first |
| [`CLAUDE.md`](CLAUDE.md) | Example project instructions for Claude Code |
| [`AGENTS.md`](AGENTS.md) | The same instructions for Codex and other agents that read `AGENTS.md` |
| [`.claude/skills/`](.claude/skills) | Three example skills: `data-check`, `verify-totals`, `explain-a-chart` |
| [`slides/`](slides) | The session slides as a small web app (see [View the slides](#view-the-slides)) |

The data is invented. No real person's spending is in it.

Columns: `date`, `description`, `category`, `amount_kes`, `payment_method`.

## Start practising

You need a spreadsheet (Google Sheets or Excel) and any AI tool (Claude, ChatGPT, Gemini; the free tiers work).

**Option A: AI chat in the browser**

1. Open `data/practice-data.csv` in Google Sheets (File > Import) so you can check totals yourself.
2. Open the raw file on GitHub, copy all of it, and paste it into your AI chat.
3. Work through [`prompts.md`](prompts.md) one prompt at a time.

**Option B: AI coding tool (Claude Code, Codex, Cursor and similar)**

```bash
git clone https://github.com/burnermkali/cybershujaa-data-literacy-with-ai.git
cd cybershujaa-data-literacy-with-ai
```

Then start your tool in this folder and say:

```text
Read CLAUDE.md, then look at data/practice-data.csv and tell me what it contains.
Don't analyse it yet.
```

The tool reads `CLAUDE.md` or `AGENTS.md` and follows the rules in it: check the data before totalling, show its working, and never guess missing values.

## Things to try

### 1. Use the four verbs

Every exercise here falls under one of four skills:

| Verb | What you do |
|---|---|
| **Read** | Say what the table shows. What are the columns? What does one row mean? |
| **Work with** | Clean it, total it, group it, sort it. AI and spreadsheets do the heavy lifting. |
| **Question** | Where did this come from? What is missing? Is the total right? AI cannot do this part for you. |
| **Explain** | Turn the numbers into one sentence someone could act on. |

Try: ask the AI to *describe* the data before it analyses anything. Did it get the row count and date range right?

### 2. AI drafts, you verify

AI is good at explaining a table, spotting typos and duplicates, and writing spreadsheet formulas. It can also add up a long column wrongly, invent a number, and sound just as confident when it is wrong.

Try: ask the AI for the total spend. Then type `=SUM(D2:D41)` in your spreadsheet. Do the two numbers match? If not, ask: *"Your total doesn't match my SUM. Which rows did you include?"*

### 3. Find the planted problems

The data has three problems planted in it, plus one row that looks wrong but is not. Ask the AI to find them before it totals anything:

```text
Before totalling anything, check the data for problems: spelling differences
in categories, blank amounts, and duplicate rows. List each problem with its row.
```

Then check its list against your spreadsheet. Did it give you data row numbers or spreadsheet row numbers? They differ by one, because the spreadsheet counts the header row.

### 4. Write a 5-part prompt

"Analyse this" gets you a generic essay. A good data prompt has five parts:

```text
CONTEXT:
I am a recent graduate tracking my spending to save for a laptop.

DATA:
Below is my spending for November 2026 as CSV.
[paste the data]

QUESTION:
Which 3 categories take most of my money, and which one could I realistically cut?

FORMAT:
A small table (category, total KES, % of total), then 2 sentences of advice.

SHOW YOUR WORKING:
List any rows you ignored or fixed (blanks, duplicates, spelling)
and show how you got each total.
```

"Show your working" is the most important line. It is how you catch mistakes.

Try: run the weak prompt ("analyse this") and the 5-part prompt on the same data. Compare what you get.

### 5. Practise DOVIO

DOVIO is a five-step method for working with AI without being fooled:

| Step | What you do |
|---|---|
| **D: Delegate** | Give it one clear job: the data, the question, and a boundary ("show your working, don't guess missing values"). |
| **O: Observe** | Read its thinking or log as it works. Which rows did it fix, skip or merge? If it heads the wrong way, stop it early. |
| **V: Verify** | Cross-check totals with a formula (`=SUM`, `=SUMIF`) or against the source system. |
| **I: Intervene** | Correct it and re-run. "That duplicate was a double entry. Recompute." |
| **O: Own** | Present the finding as your own work. Not "Claude said", but "I found, and I checked". |

Delegate is the AI's job to receive. Observe, Verify, Intervene and Own are yours. If you skip Verify, the AI is using you.

Try: run one full DOVIO loop on the question "Which category could this person cut?"

### 6. Set a savings goal and test it

Pick something you want, for example a games console in 3 months. Ask:

```text
I want to save for an item that costs [price] KES in [N] months.
Using this spending data, how much do I need to save per month,
and how much could I realistically save by cutting each category?
Is the goal realistic? Show your working.
```

Then check the arithmetic yourself: price divided by months is the monthly target. Compare it with what the cuts actually free up. Often the honest answer is "not in 3 months", and saying that clearly is data literacy too.

Try: ask for a bar chart of spending by category, then ask for the Google Sheets formula that rebuilds the same totals, so you are not relying on the chart alone.

### 7. Lookalike labels are a question, not a typo

Real data often has values that look like duplicates: `transport` and `Transport`, or `Reopen` and `Reopened` in a ticket tracker. Sometimes they are the same thing typed two ways. Sometimes they are two real, different statuses. An AI will usually guess. You should check with whoever owns the data, then write the answer down.

Try: ask the AI which labels in this data look inconsistent. For each one, decide: same thing, or different? How would you find out?

### 8. Spot a misleading claim

A post says: *"Our app users doubled this month!"* The app went from 3 users to 6. "Doubled" is true, and it hides how tiny the numbers are.

Whenever you see a claim built on a number, ask:

- Compared to what?
- How many people or rows is this based on?
- Who collected it, and what is missing?

Try: ask the AI to write a headline about this spending data. Then check whether the headline would survive those three questions.

### 9. Explain it in one sentence

The last step is the one people remember. Ask:

```text
In one sentence a friend could act on, what is the most useful finding about
this person's spending? Then suggest one chart type that would show it best, and why.
```

Then rewrite the sentence in your own words. That sentence is a portfolio piece.

## Set up your environment, not just your prompt

A good prompt is half the job. The other half is what the AI can see:

- **Connect the right tools.** Many AI tools can connect to Google Sheets, Notion or a ticket tracker through MCP (Model Context Protocol) connectors, so they read the real source instead of a copy you pasted.
- **Describe your data once.** Write an instruction file (like `CLAUDE.md` or `AGENTS.md` here) or a skill that says what each column means and what "clean" looks like. The AI then starts every job with that context.
- **Clean before you analyse.** Fix the source where you can. Tell the AI to help you clean first, and only then total.
- **Keep secrets out.** API keys go in environment settings, never in a prompt or a file you share.

## Practise on your own data

1. Download one month of your own M-Pesa statement.
2. Put it in a spreadsheet and total it by category.
3. Ask an AI to explain it, then check one of its numbers with `SUM`.
4. Use the prompts in [`prompts.md`](prompts.md), then write one sentence summarising the key finding.

Before you paste real data into a public AI tool, remove ID numbers, phone numbers, names and anything else private. Practise on made-up data first.

## View the slides

The slides are a React app. You need [Node.js](https://nodejs.org) 18 or newer.

```bash
cd slides
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:8080).

## Using the example skills

The `.claude/skills/` folder shows how to give an AI tool a repeatable checklist. Claude Code picks these up automatically when you run it in this folder. You can also open any `SKILL.md` and paste its steps into a chat.

- `data-check`: find blanks, duplicates and inconsistent labels before totalling
- `verify-totals`: give you spreadsheet formulas to check every number the AI reports
- `explain-a-chart`: read a chart honestly and say what it does and does not show

Change them, break them, write your own. That is the point.
