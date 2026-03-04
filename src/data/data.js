// data.js

export const householdIncome = [
  { id: 1, label: "Under 15k" },
  { id: 2, label: "15-24k" },
  { id: 3, label: "25-34k" },
  { id: 4, label: "35-49k" },
  { id: 5, label: "50-74k" },
  { id: 6, label: "75-99k" },
  { id: 7, label: "100-149k" },
  { id: 8, label: "150-199k" },
  { id: 9, label: "200k+" },
];


export const householdNetWorth = [
  { id: 1, label: "Less than 100k" },
  { id: 2, label: "100k - 499k" },
  { id: 3, label: "500k - 999k" },
  { id: 4, label: "1M - 1.9M" },
];


export const languages = [
  { id: 1, label: "English" },
  { id: 2, label: "Spanish" },
  { id: 3, label: "Any" },
  
];

export const ethnicities = [
  { id: 1, label: "African American" },
  { id: 2, label: "Hispanic" },
  { id: 3, label: "Asian" },
  { id: 4, label: "White" },
];
export const jobTitles = [
  "Software Engineer",
  "Product Manager",
  "Designer",
  "QA Engineer",
];
export const states = [
  "California",
  "Texas",
  "New York",
  "Florida",
  "Illinois",
  "Pennsylvania",
  "Ohio",
  "Georgia",
  "North Carolina",
  "Michigan",
];
export const countries = [
  "United States",
  "Canada",
  "United Kingdom",
  "Australia",
  "Germany",
  "France",
  "India",
  "Japan",
  "China",
  "Brazil",
  "Pakistan",
];

export const StrategyBiddingCompCards = [
  {
    id: 0,
    title: "Automatic",
    description:
      "Automatically optimize bidding to get best results out of your budget.",
    src: "/img/Automatic.svg",
  },
  {
    id: 1,
    title: "Manual",
    description:
      "Manually define the maximum bid you are willing to pay for 1000 impressions (CPM.",
    src: "/img/Manual.png",
  },
];
export const CampaignBudgetCompCards = [
  {
    id: 0,
    src: "/img/Daily_budget.png",
    title: "Daily Budget",
    description: "Set the maximum amount of budget you are willing to spend",
  },
  {
    id: 1,
    src: "/img/Lifetime_budget.png",
    title: "Lifetime Budget",
    description:
      "Set the maximum amount of budget you are willing to spend over lifetime campaign.",
  },
];
export const ageGroups = [
  "18-24",
  "21-24",
  "25-34",
  "35-44",
  "45-49",
  "50-54",
  "55-64",
  "65+",
];
export const genders = ["Male", "Female", "All"];
export const guidelines = [
  { text: "Resolution: 1080p (HD): 1920X1080" },
  { text: "Aspect ratio: 16:9" },
  { text: "Format: .mp4" },
  { text: "Maximum file size: Up to 500MB" },
  { text: "Length between 5 to 20 seconds" },
];
export const visitors = [
  { id: 1, name: "Exclude Visitors", value: "0" },
  { id: 2, name: "Exclude Leads", value: "0" },
  { id: 3, name: "Exclude Purchases", value: "0" },
];
export const criteria = [
  { id: 1, name: "Arts and Events", value: "98.7M" },
  { id: 2, name: "Auto, Cars and Trucks", value: "8.7M" },
  { id: 3, name: "Beauty and Style", value: "9.7M" },
  { id: 4, name: "Charity (Philanthropy)", value: "7M" },
  { id: 5, name: "Children’s Products", value: "1M" },
];
export const CampaignGoalCard = [
  {
    id: 1,
    src: "/img/Build_awareness.png",
    offer: "Build awareness",
    details: "Reach as many visitors as possible",
  },
  {
    id: 2,
    src: "/img/website_traffic.png",
    offer: "Drive new website traffic",
    details: "SIncrease website visitors thanks to my TV ads.",
    nested: [
      {
        id: 1,
        src: "/img/traffic.svg",
        offer: "Drive new website traffic",
        details: "TV retargeted web visitors convert 3X more on average",
      },
      {
        id: 2,
        src: "/img/traffic2.svg",
        offer: "Drive new website traffic 1",
        details: "TV retargeted web visitors convert 3X more on average",
      },
    ],
  },
  {
    id: 3,
    src: "/img/website_visitors1.png",
    offer: "Retarget my website visitors on TV",
    details: "TV retargeted web visitors convert 3X more on average",
  },
];
export const editIndustry = [
  {
    id: 1,
    label: "Gaming",
  },
  {
    id: 2,
    label: "Financial services",
  },
  {
    id: 3,
    label: "Food & Drink",
  },
  {
    id: 4,
    label: "Automation",
  },
  {
    id: 5,
    label: "Education",
  },
];
export const Industry = [
  {
    id: 1,
    label: "Education",
  },
  {
    id: 2,
    label: "Automotive",
  },
  {
    id: 3,
    label: "Financial Services",
  },
  {
    id: 4,
    label: "Food &amp; Drink",
  },
  {
    id: 5,
    label: "Media &amp; Entertainment",
  },
  {
    id: 5,
    label: "Health &amp; Fitness",
  },
];

export const faqs = [
  {
    question: "What channels does Teevd.co work with?",
    time: "1 min read",
    answer: "Teevd.co works with social media, search, and display channels.",
  },
  {
    question: "How can I create different ad sets within one campaign?",
    time: "1 min read",
    answer:
      "You can create different ad sets by navigating to the 'Ad Sets' tab within your campaign.",
  },
  {
    question: "Are CTV Ads clickable?",
    time: "1 min read",
    answer:
      "CTV ads are not clickable, but they increase brand awareness effectively.",
  },
  {
    question: "How does billing work?",
    time: "1 min read",
    answer:
      "Billing is processed monthly based on your selected plan and ad spend.",
  },
  {
    question: "Can I add users to my account?",
    time: "1 min read",
    answer: "Yes, you can invite users from the 'Account Settings' page.",
  },
  {
    question: "How does audience targeting work on the Teevd.co platform?",
    time: "1 min read",
    answer:
      "Audience targeting uses advanced algorithms to optimize reach based on your selected demographics.",
  },
  {
    question: "How much does advertising with Teevd.co cost?",
    time: "1 min read",
    answer: "Costs vary based on your budget, goals, and campaign duration.",
  },
  {
    question: "What type of content does Teevd.co allow?",
    time: "1 min read",
    answer:
      "Teevd.co supports content that complies with our advertising policies.",
  },
];
