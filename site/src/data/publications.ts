// Peer-reviewed publications, newest first.
// To add one, copy an entry to the top of the list and fill it in.

export interface Publication {
  year: number;
  authors: string;
  title: string;
  venue: string;
  href?: string;
  note?: string;
}

export const publications: Publication[] = [
  {
    year: 2026,
    authors: "Williams H, Lamberg J, Lamberg E.",
    title: "Evaluating Large Language Models as Grant Reviewers: A Comparative Study of Prompt Engineering Strategies",
    venue: "Frontiers in Education",
    note: "Accepted August 2026",
  },
  {
    year: 2026,
    authors: "Williams H.",
    title: "Bridging the Gap: A Synthetic X12 837i Claims Generator and Parser for Health Information and Informatics Education",
    venue: "Advances in Health Information Science and Practice, 2(1)",
    href: "https://doi.org/10.63116/ahisp-25-003",
  },
  {
    year: 2025,
    authors: "Timko-Swaim, Loscalzo C, Pontrelli G, Ricoy S, Williams H, Shulgin K.",
    title: "The Virtual Interview and Physician Assistant Program Diversity Pre versus Post COVID-19",
    venue: "Journal of Physician Assistant Education",
    href: "https://doi.org/10.1097/JPA.0000000000000711",
  },
  {
    year: 2024,
    authors: "Williams H.",
    title: "A Descriptive Analysis of DCAT-Compliant Data Catalogs: Characteristics and Themes Across Federal, State, County, City, and Territorial Entities in the United States",
    venue: "Data Intelligence",
    href: "https://doi.org/10.3724/2096-7004.di.2024.0006",
  },
  {
    year: 2024,
    authors: "Williams H, Steinberg S, Leon K, Vingum R, Hu M, Berzin R, Hagg H, Hanaway P.",
    title: "Predictive Criterion Validity of the Parsley Symptom Index Against the Patient-Reported Outcomes Measurement Information System-10 in a Chronic Disease Cohort: Retrospective Cohort Study",
    venue: "JMIR Formative Research",
  },
  {
    year: 2023,
    authors: "Williams H, Steinberg S, Vingum R, Leon K, Céspedes E, Berzin R, Hagg H.",
    title: "Parsley Health: Feasibility and Acceptability of a Large-Scale Holistic Telehealth Program for Chronic Disease Care",
    venue: "Frontiers in Digital Health, 5, 1008574",
    href: "https://doi.org/10.3389/fdgth.2023.1008574",
  },
  {
    year: 2022,
    authors: "Williams H, Steinberg S, Leon K, O'Shea C, Berzin R, Hagg H.",
    title: "Validity of the Parsley Symptom Index, an Electronic Patient-Reported Outcomes Measure Designed for Telehealth: Prospective Cohort Study",
    venue: "JMIR Formative Research, 6(11), e40063",
    href: "https://doi.org/10.2196/40063",
  },
  {
    year: 2021,
    authors: "Williams H, Steinberg S, Berzin R.",
    title: "The Development of a Digital Patient-Reported Outcome Measurement for Adults With Chronic Disease (The Parsley Symptom Index): Prospective Cohort Study",
    venue: "JMIR Formative Research, 5(6), e29122",
    href: "https://doi.org/10.2196/29122",
  },
  {
    year: 2019,
    authors: "Bailey DE, Muir AJ, Adams JA, Thygeson NM, Williams H, Cary MP, Anderson RA.",
    title: "Clinical Encounters and Treatment Initiation for Chronic Hepatitis C Patients: Applications of Adaptive Leadership Framework for Chronic Illness",
    venue: "SAGE Open",
    href: "https://doi.org/10.1177/2158244018824461",
  },
  {
    year: 2019,
    authors: "Patel A, Williams H, Baer MR, Zimrin AB, Law JY.",
    title: "Decreased Bleeding Incidence With Direct Oral Anticoagulants Compared to Vitamin K Antagonist and Low-Molecular-Weight Heparin in Patients With Sickle Cell Disease and Venous Thromboembolism",
    venue: "Acta Haematologica, 142(4), 233–238",
    href: "https://pubmed.ncbi.nlm.nih.gov/31108496/",
  },
  {
    year: 2019,
    authors: "Simmons LA, Williams H, Silva S, Keefe F, Tanabe P.",
    title: "Acceptability and Feasibility of a Mindfulness-Based Intervention for Pain Catastrophizing Among Persons With Sickle Cell Disease",
    venue: "Pain Management Nursing",
  },
  {
    year: 2018,
    authors: "Williams H, Silva S, Cline D, Freiermuth C, Tanabe P.",
    title: "Social and Behavioral Factors in Sickle Cell Disease: Employment Predicts Decreased Health Care Utilization",
    venue: "Journal of Health Care for the Poor and Underserved, 29",
  },
  {
    year: 2017,
    authors: "Patel A, Williams H, Baer MR, Zimrin AB, Law JY.",
    title: "Use of Direct Oral Anticoagulants in Patients With Sickle Cell Disease and Venous Thromboembolism Is Associated With a Significant Decrease in Incidence of Bleeding",
    venue: "Blood, 130, 978",
  },
  {
    year: 2017,
    authors: "Williams H, Silva S, Simmons LA, Tanabe P.",
    title: "A Telephonic Mindfulness-Based Intervention for Persons With Sickle Cell Disease: Study Protocol for a Randomized Controlled Trial",
    venue: "Trials, 18, 218",
  },
  {
    year: 2017,
    authors: "Williams H.",
    title: "The Unspoken Importance of the Nurse in the 2016 National Pain Strategy",
    venue: "Pain Management Nursing, 18(3), 123–128",
  },
  {
    year: 2016,
    authors: "Williams H.",
    title: "Non-Pharmacological Approaches for Pain Management in Sickle Cell Disease: Development of a Mindfulness-Based Intervention",
    venue: "Doctoral dissertation, Duke University. ProQuest 10137426",
  },
  {
    year: 2015,
    authors: "Williams H, Tanabe P.",
    title: "Sickle Cell Disease: A Review of Non-Pharmacological Approaches for Pain",
    venue: "Journal of Pain and Symptom Management",
    href: "https://doi.org/10.1016/j.jpainsymman.2015.10.017",
  },
  {
    year: 2015,
    authors: "Williams H, Simmons LA, Tanabe P.",
    title: "Mindfulness-Based Stress Reduction in Advanced Nursing Practice: A Non-Pharmacologic Approach to Health Promotion, Chronic Disease Management, and Symptom Control",
    venue: "Journal of Holistic Nursing",
    href: "https://doi.org/10.1177/0898010115569349",
  },
  {
    year: 2015,
    authors: "Williams H, Tanabe P.",
    title: "Implementation of a Social Worker Screening Process to Explore Unmet Psychological and Social Needs for Adults With Sickle Cell Disease in the Emergency Department",
    venue: "The Journal of Pain, 16(4), S108",
  },
  {
    year: 2015,
    authors: "Blechert J, Wilhelm FH, Williams H, Braams BR, Jou J, Gross JJ.",
    title: "Reappraisal Facilitates Extinction in Healthy and Socially Anxious Individuals",
    venue: "Journal of Behavior Therapy and Experimental Psychiatry, 46, 141–150",
  },
  {
    year: 2014,
    authors: "Williams H, Freiermuth C, Cline D, Johnston J, Rutherford C, Thornton V.",
    title: "Behavioral Health Needs of Patients With Sickle Cell Disease in the Emergency Department",
    venue: "The Journal of Pain, 15(4), S18",
  },
  {
    year: 2012,
    authors: "Blechert J, Sheppes G, Di Tella C, Williams H, Gross JJ.",
    title: "See What You Think: Reappraisal Modulates Behavioral and Neural Responses to Social Stimuli",
    venue: "Psychological Science, 23(4), 346–353",
  },
];
