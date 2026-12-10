import {
  BarChart3,
  Lightbulb,
  ListChecks,
  BookOpen,
  Briefcase,
  AlertTriangle,
  Code2,
  MonitorPlay,
  Heart,
  ShieldCheck,
  type LucideIcon
} from "lucide-react";

export interface Section {
  id: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  content: SectionContent;
}

export interface SectionContent {
  heading: string;
  subheading?: string;
  bullets?: string[];
  highlights?: { label: string; value: string }[];
  quote?: { text: string; author: string };
  tips?: string[];
  codeSnippet?: { language: string; code: string };
  quiz?: QuizQuestion;
  timeline?: TimelineItem[];
  tools?: Tool[];
  links?: { label: string; url: string }[];
}

export interface QuizQuestion {
  question: string;
  options: { text: string; isCorrect: boolean }[];
  feedback: { correct: string; incorrect: string };
}

export interface TimelineItem {
  title: string;
  description: string;
  level: "junior" | "mid" | "senior" | "lead";
}

export interface Tool {
  name: string;
  category: string;
  description: string;
}

export const sections: Section[] = [
  {
    id: "introduction",
    title: "Introduction",
    shortTitle: "Intro",
    icon: BarChart3,
    content: {
      heading: "AI-Powered Data Literacy",
      subheading: "Using AI to read, question and explain data",
      bullets: [
        "Data literacy: reading test results, statements and trends, then telling people what they mean",
        "This session shows how AI makes that faster, and where it gets things wrong",
        "Format: short theory, then a live practical with a real spreadsheet"
      ],
      highlights: [
        { label: "Date", value: "Thursday, 10th December 2026" },
        { label: "Time", value: "7:00 PM – 8:00 PM EAT" },
        { label: "Venue", value: "Online – CyberShujaa" }
      ],
      quote: {
        text: "AI can do the arithmetic. You still have to ask whether the answer makes sense.",
        author: "CyberShujaa Mentorship"
      }
    }
  },
  {
    id: "agenda",
    title: "Agenda",
    shortTitle: "Agenda",
    icon: ListChecks,
    content: {
      heading: "What We'll Cover Tonight",
      bullets: [
        "What data literacy actually means (no maths degree needed)",
        "Why it shows up in every job advert",
        "What AI is good at with data, and where it gets it wrong",
        "How to write a good data prompt",
        "DOVIO: the 5-step method for working with AI",
        "LIVE: one month of spending data, analysed with AI in 15 minutes",
        "Q&A: your advance questions and live ones"
      ],
      tips: [
        "Type questions in the chat any time",
        "Everything tonight uses free tools: a spreadsheet and a free AI chat"
      ]
    }
  },
  {
    id: "what-is-data-literacy",
    title: "What is Data Literacy?",
    shortTitle: "The Basics",
    icon: BookOpen,
    content: {
      heading: "What is Data Literacy?",
      subheading: "Literacy = read and write text. Data literacy = read and write with numbers.",
      tools: [
        { name: "1. Read", category: "Understand it", description: "Look at a table, chart or statement and say what it shows. What are the columns? What does one row mean?" },
        { name: "2. Work with", category: "Clean and summarise", description: "Fix messy entries, total things up, group them, sort them. Spreadsheets and AI do the heavy lifting here." },
        { name: "3. Question", category: "Be the skeptic", description: "Where did this come from? What is missing? Is this chart honest? This is the part AI cannot do for you." },
        { name: "4. Explain", category: "Tell the story", description: "Turn numbers into one clear sentence a boss, client or friend can act on." }
      ],
      bullets: [
        "You already do this: checking your M-Pesa statement at month end is data literacy",
        "Reading a fuel price headline and asking 'compared to when?' is data literacy",
        "A KCSE results story that says 'best year ever' and you ask 'how many sat the exam?' is data literacy"
      ]
    }
  },
  {
    id: "why-it-matters",
    title: "Why It Matters for Your Career",
    shortTitle: "Career",
    icon: Briefcase,
    content: {
      heading: "Why Employers Keep Asking for It",
      subheading: "'Data-driven' in a job advert means: can you back your opinion with evidence?",
      bullets: [
        "It is not only for data analysts. Sales, HR, support, security and QA all report numbers",
        "In interviews, 'I improved X by Y' beats 'I worked hard on X'",
        "Example from QA: 'login tests failed' is a complaint. '12 of 40 login tests fail, all on the same page' is a finding",
        "Managers trust the person who brings the number and the reason behind it"
      ],
      highlights: [
        { label: "Weak", value: "\"The app has many bugs\"" },
        { label: "Strong", value: "\"Most open bugs sit in one module\"" },
        { label: "Why it wins", value: "Points to where to act" }
      ],
      quote: {
        text: "In God we trust. All others must bring data.",
        author: "Commonly attributed to W. Edwards Deming"
      }
    }
  },
  {
    id: "ai-helps-and-lies",
    title: "Where AI Helps, Where It Lies",
    shortTitle: "AI: + and −",
    icon: AlertTriangle,
    content: {
      heading: "AI With Data: Helpful, but Not Trustworthy by Default",
      subheading: "AI drafts. You verify.",
      tools: [
        { name: "Explain", category: "Helps", description: "Paste a table and ask 'what does this show?' Great for unfamiliar reports." },
        { name: "Clean", category: "Helps", description: "Spots typos, duplicates and blanks you would miss scrolling." },
        { name: "Formulas & charts", category: "Helps", description: "Writes the Excel/Sheets formula or suggests the right chart type." },
        { name: "Made-up numbers", category: "Risk", description: "AI can invent statistics or sources that sound real. Ask for the source, then check it." },
        { name: "Wrong totals", category: "Risk", description: "Chat models can add up long columns wrongly. Check totals with SUM in a spreadsheet." },
        { name: "Confident tone", category: "Risk", description: "A wrong answer sounds exactly as sure as a right one. Tone is not evidence." }
      ],
      tips: [
        "Never paste private data (ID numbers, salaries, client data) into a public AI tool",
        "If the answer matters, check one number yourself before you share it"
      ]
    }
  },
  {
    id: "data-prompting",
    title: "Prompting for Data",
    shortTitle: "Prompting",
    icon: Lightbulb,
    content: {
      heading: "A Good Data Prompt Has 5 Parts",
      subheading: "Context · Data · Question · Format · Show your working",
      codeSnippet: {
        language: "text",
        code: `CONTEXT:
I am a recent graduate tracking my spending to save for a laptop.

DATA:
Below is my spending for November 2026 as CSV.
[paste the data]

QUESTION:
Which 3 categories take most of my money, and which one
could I realistically cut?

FORMAT:
A small table (category, total KES, % of total), then
2 sentences of advice.

SHOW YOUR WORKING:
List any rows you ignored or fixed (blanks, duplicates,
spelling) and show how you got each total.`
      },
      tips: [
        "'Show your working' is the most important line: it lets you catch mistakes",
        "Ask one question at a time. Follow up instead of writing one huge prompt",
        "Weak prompt: 'analyse this'. You get a generic essay back"
      ]
    }
  },
  {
    id: "dovio",
    title: "The DOVIO Method",
    shortTitle: "DOVIO",
    icon: ShieldCheck,
    content: {
      heading: "DOVIO: How to Work With AI Without Being Fooled",
      subheading: "Five steps for working with AI without being fooled, applied to data.",
      tools: [
        { name: "D · Delegate", category: "Give it one clear job", description: "The data, the question, and a boundary: 'show your working, don't guess missing values'." },
        { name: "O · Observe", category: "Read what it did", description: "Which rows did it fix, skip or merge? Read the working, not just the answer." },
        { name: "V · Verify", category: "Check one number yourself", description: "=SUM in the spreadsheet. If it doesn't match, you've caught it." },
        { name: "I · Intervene", category: "Correct it", description: "'Your total is off, which rows did you use?' 'That duplicate was a double entry.'" },
        { name: "O · Own", category: "Your name goes on it", description: "You share the finding, so you answer for it. 'The AI said so' is not an excuse." }
      ],
      tips: [
        "Delegate is the AI's job to receive. Observe, Verify, Intervene and Own are yours",
        "If you skip Verify, you are not using AI. AI is using you"
      ]
    }
  },
  {
    id: "live-practical",
    title: "Live Practical",
    shortTitle: "Practical",
    icon: MonitorPlay,
    content: {
      heading: "Live: One Month of Spending, Analysed With AI",
      subheading: "Made-up practice data: 40 transactions from a job-seeker's November",
      highlights: [
        { label: "Delegate", value: "Paste data + one clear question" },
        { label: "Observe", value: "Read its working: what did it fix?" },
        { label: "Verify", value: "Check the total with =SUM" },
        { label: "Intervene + Own", value: "Correct it, then say the finding" }
      ],
      bullets: [
        "The data has 3 planted problems. Watch whether AI finds them",
        "We will compare the AI's total against a spreadsheet SUM",
        "Then turn the result into one sentence a person could act on"
      ],
      quote: {
        text: "If the AI gets a number wrong tonight, that is the lesson, not a failure.",
        author: "CyberShujaa Mentorship"
      }
    }
  },
  {
    id: "spot-the-problem",
    title: "Spot the Problem",
    shortTitle: "Quiz",
    icon: Code2,
    content: {
      heading: "Quick Check: Spot the Problem",
      subheading: "Data literacy is mostly asking the next question",
      quiz: {
        question: "A post says: 'Our app users doubled this month!' The app went from 3 users to 6. What is the problem?",
        options: [
          { text: "Nothing, doubling is doubling", isCorrect: false },
          { text: "The percentage hides how tiny the real numbers are", isCorrect: true },
          { text: "They should have used a pie chart", isCorrect: false },
          { text: "Users cannot double in one month", isCorrect: false }
        ],
        feedback: {
          correct: "Right. Always ask 'from what to what?' Percentages without the base numbers can mislead.",
          incorrect: "Look at the real numbers: 3 to 6. 'Doubled' is true but hides that it is tiny. Always ask for the base."
        }
      },
      bullets: [
        "Ask: compared to what?",
        "Ask: how many people / rows is this based on?",
        "Ask: who collected it, and what is missing?"
      ]
    }
  },
  {
    id: "thank-you",
    title: "Resources & Thank You",
    shortTitle: "Wrap Up",
    icon: Heart,
    content: {
      heading: "Practise This Week",
      subheading: "Three small tasks, all free",
      bullets: [
        "Download your own M-Pesa statement, put one month in a spreadsheet, and total it by category",
        "Ask an AI tool to explain it, then check one of its numbers with SUM",
        "Write one sentence about what you found. That sentence is a portfolio piece",
        "Remember: Read, Work with, Question, Explain"
      ],
      highlights: [
        { label: "Spreadsheets", value: "Google Sheets / Excel" },
        { label: "AI chat", value: "Claude, ChatGPT, Gemini (free tiers)" },
        { label: "Questions", value: "bit.ly/advance-questions" }
      ],
      quote: {
        text: "AI makes it faster to get an answer. Data literacy is knowing whether to believe it.",
        author: "CyberShujaa Mentorship"
      },
      links: [
        { label: "Submit Questions", url: "https://bit.ly/advance-questions" },
        { label: "Become a mentor", url: "mailto:info@cybershujaa.co.ke" }
      ]
    }
  }
];
