// Everything the site says about roles, credentials and links lives here.
// Edit this file to update the home page.

export const person = {
  name: "Hants Williams, PhD, RN",
  title: "Executive Director, Data Strategy & Data Governance, Fordham University",
  headline: "Healthcare data/AI executive and research leader",
  location: "New York, NY",
  email: "hantsawilliams@gmail.com",
  linkedin: "https://www.linkedin.com/in/hantswilliams/",
  github: "https://github.com/hantswilliams",
  cv: "/hants-williams-cv.pdf",
};

export const bio = [
  "Hants Williams is a clinician-scientist, applied AI researcher and technology executive. A Duke-trained PhD and registered nurse, Hants has worked across research universities, academic medical centers, healthcare startups and enterprise technology, with more than a decade of hands-on software, machine learning and healthcare data engineering experience.",
  "Meaningful activities: creator of the Parsley Symptom Index which has been completed more than one million times; developed Ai clinical decision tool for psychiatric care that led to optionsMD acquisition by Resilience Lab; leader of school-wide research at Stony Brook University SHP before joining Fordham in 2026;",
];

export const summary = [
  { label: "Current", value: "Executive Director, Data Strategy & Data Governance, Fordham University; Adjunct Clinical Associate Professor faculty in Biomedical Informatics, Stony Brook Medicine" },
  { label: "Previously", value: "Stony Brook University/Medicine, VirtualHealth, Parsley Health, OptionsMD, BioVirtua" },
  { label: "Education", value: "PhD, Duke University; postdoctoral fellowship, University of Maryland, Baltimore" },
  { label: "Research", value: "20+ peer-reviewed publications; NIH/NINR predoctoral and postdoctoral funding" },
];

export interface Role {
  dates: string;
  role: string;
  org: string;
  result: string;
  source?: { label: string; href: string };
}

export const experience: Role[] = [
  {
    dates: "2026 to present",
    role: "Executive Director, Data Strategy & Data Governance",
    org: "Fordham University",
    result:
      "Leads enterprise data strategy across nine colleges and schools serving more than 16,000 students, with teams responsible for 100+ databases, 400+ integrations and 500+ analytical reports.",
  },
  {
    dates: "2020 to 2026",
    role: "Clinical Associate Professor; Director of Scholarship, Innovation and Analytics",
    org: "Stony Brook University",
    result:
      "Oversaw research and scholarship across 10 departments and about 60 faculty in the School of Health Professions. Conducted applied research on LLM evaluation and clinical informatics.",
    source: {
      label: "Stony Brook news archive",
      href: "https://healthprofessions.stonybrookmedicine.edu/2024NewsArchive",
    },
  },
  {
    dates: "2021 to 2023",
    role: "Lead Data Scientist and Engineer (contract)",
    org: "OptionsMD",
    result:
      "Sole data scientist. Built NLP and machine learning for psychiatric decision support in treatment-resistant depression, including pipelines over 500,000+ patient-generated posts. The company was acquired by Resilience Lab in 2024.",
    source: {
      label: "Resilience Lab acquisition announcement",
      href: "https://www.prnewswire.com/news-releases/resilience-lab-expands-care-delivery-for-treatment-resistant-depression-and-other-moderate-and-severe-mental-illnesses-with-the-acquisition-of-options-md-302269245.html",
    },
  },
  {
    dates: "2016 to 2024",
    role: "Data Scientist (contract), first data science hire",
    org: "Parsley Health",
    result:
      "Created and clinically validated the Parsley Symptom Index, completed more than one million times across 30+ states. The work produced four peer-reviewed publications.",
    source: { label: "PubMed 33999007", href: "https://pubmed.ncbi.nlm.nih.gov/33999007/" },
  },
  {
    dates: "2017 to 2020",
    role: "Director, Clinical Informatics and Operations",
    org: "VirtualHealth",
    result:
      "Led clinical analytics supporting care management for more than 8 million members across 15 states. Contributed to NCQA accreditation and HITRUST certification.",
  },
  {
    dates: "2016 to 2020",
    role: "Founder",
    org: "BioVirtua",
    result:
      "Founded a computer-vision telehealth startup, raised $500K in seed funding, filed two provisional patent applications and ran validation with 200+ participants. The engineering team was acquired by Vori Health in 2020.",
  },
  {
    dates: "2015 to 2016",
    role: "Postdoctoral Researcher, Pain Genetics",
    org: "University of Maryland, Baltimore",
    result:
      "NIH-supported research across more than 200 genetic pain pathways; identified 15 candidate biomarkers contributing to a $3 million R01 program.",
  },
  {
    dates: "2011 to 2015",
    role: "Clinical Research Nurse and Doctoral Researcher",
    org: "Duke University Health System",
    result:
      "Ran daily operations for two sickle cell disease clinical trials, recruiting about 50 patients with over 80% retention. Trained 200+ healthcare professionals.",
    source: { label: "ClinicalTrials.gov NCT02394587", href: "https://clinicaltrials.gov/study/NCT02394587" },
  },
  {
    dates: "2009 to 2011",
    role: "Research Assistant, Experimental Psychology",
    org: "Stanford University",
    result: "Ran 100+ experimental sessions using EEG and physiological measurement; co-authored peer-reviewed research.",
  },
];

export const appliedAI = [
  {
    label: "Privacy-preserving AI",
    value: "Developed token-level de-identification tooling for sensitive information in ML and AI workflows.",
  },
  {
    label: "AI-assisted research review",
    value:
      "Created a research review agent that checks AI and ML studies against regulatory and framework-based best practices. It advises human reviewers; formal determinations stay with the authorized bodies.",
  },
  {
    label: "LLM evaluation",
    value: "Comparative prompting studies and structured assessment tasks, measured against human evaluation.",
  },
  {
    label: "Task-model fit",
    value:
      "A framework for choosing a language model for clinical information extraction by accuracy, reasoning needs, latency and compute cost.",
  },
];

export const education = [
  { label: "2015 to 2016", value: "Postdoctoral Fellowship, Pain Genetics, University of Maryland, Baltimore" },
  { label: "2011 to 2015", value: "PhD, Nursing Science, Duke University. NIH/NINR predoctoral fellow" },
  { label: "2009 to 2011", value: "Bachelor of Science in Nursing, San Francisco State University" },
  { label: "2007 to 2009", value: "Bachelor of Science, Psychology and Behavioral Science, San José State University" },
  { label: "Licensure", value: "Registered Nurse, New York and California ; 2011 to present" },
];

export const funding = [
  { label: "2023", value: "SUNY Innovative Instruction Technology Grant, $25,000" },
  { label: "2022", value: "AWS Health Equity Grant, $86,000 in cloud credits, with NHIT Collaborative" },
  { label: "2016", value: "NIH/NINR R01 Diversity Supplement (R01NR015472)" },
  { label: "2013", value: "NIH/NINR F31 Predoctoral Fellowship (F31NR014954)" },
];

export interface Advisory {
  label: string;
  value: string;
  href?: string;
}

export const advisory: Advisory[] = [
  { label: "International Journal of AI in Healthcare", value: "Associate Editor" },
  {
    label: "Yosi Health",
    value: "Data advisor, since 2022",
    href: "https://yosi.health/yosi-health-welcomes-dr-hants-williams-to-advisory-board/",
  },
  { label: "United Generations Capital", value: "Advisor on digital health investments, since 2021" },
  { label: "Nex3", value: "Startup advisor, since 2018" },
  { label: "Stony Brook University", value: "Clinical IRB committee service; former AI-focused IRB reviewer" },
];
