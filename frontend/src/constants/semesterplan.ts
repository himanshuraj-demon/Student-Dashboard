export type CourseCategory =
  | "foundation"
  | "humanities"
  | "general_education"
  | "math"
  | "basic_science"
  | "engineering_science"
  | "materials"
  | "core"
  | "elective"
  | "open_elective"
  | "project"
  | "basket"
  | "external"
  | "physical_education";

export interface PlannedCourse {
  code: string;
  title: string;
  credits: number;
  category?: CourseCategory | string;
}

export interface SemesterPlan {
  semester: number;
  credits: number;
  courses: PlannedCourse[];
}

export type CurriculumCohortKey =
  | "2026_onwards"
  | "2025_26"
  | "2022_2024"
  | "before_2022";

export interface CohortMeta {
  key: CurriculumCohortKey;
  label: string;
  shortLabel: string;
  annexure: string;
  description: string;
  note?: string;
}

export const CURRICULUM_COHORTS: CohortMeta[] = [
  {
    key: "2026_onwards",
    label: "AY 2026–27 onwards",
    shortLabel: "2026+",
    annexure: "Annexure II-B",
    description:
      "Updated curriculum with 20 cr HSS, 20 cr Open Electives, ES 119 Principles of AI, and ES 112 Computing (4 cr).",
    note: "ES 112 Computing carries 4 credits from AY 2026–27 onwards (+1 credit to total and discipline core credits).",
  },
  {
    key: "2025_26",
    label: "AY 2025–26",
    shortLabel: "2025–26",
    annexure: "Annexure II-B",
    description:
      "Curriculum with 20 cr HSS, 20 cr Open Electives, ES 119 Principles of AI, and ES 112 Computing (3 cr).",
    note: "Total credits range from 171 (Civil) to 173 (AI, Chemical, CSE, EE, ICDT, Materials, Mechanical).",
  },
  {
    key: "2022_2024",
    label: "AY 2022–23 to 2024–25",
    shortLabel: "2022–24",
    annexure: "Annexure II-A",
    description:
      "Curriculum with 28 cr HSS (incl. HS 201 & HS 221), 16 cr Open Electives, ES 113 Data Centric Computing, and ES 118 in Sem 1.",
    note: "AI programme starts from AY 2023–24; ICDT starts from AY 2024–25. For EE, EE 226 (4 cr) replaces EE 221 (3 cr) from AY 2024–25.",
  },
  {
    key: "before_2022",
    label: "Before AY 2022–23",
    shortLabel: "Pre-2022",
    annexure: "Annexure III",
    description:
      "Legacy curriculum with 32 cr Humanities+Management, 40 cr Basic Science, 29 cr Engineering Science, and 16 cr Open Electives.",
    note: "Applies to undergraduate students admitted prior to AY 2022–23 (6 core BTech branches).",
  },
];

// Helper to build ES 112 credits dynamically for 2025-26 (3 cr) vs 2026-27+ (4 cr)
function applyEs112FourCredits(plan: SemesterPlan[]): SemesterPlan[] {
  return plan.map((sem) => {
    if (sem.semester !== 1) return sem;
    const hasEs112 = sem.courses.some((c) => c.code === "ES:112");
    if (!hasEs112) return sem;
    return {
      ...sem,
      credits: sem.credits + 1,
      courses: sem.courses.map((c) =>
        c.code === "ES:112" ? { ...c, credits: 4 } : c,
      ),
    };
  });
}

// Common Sem 1 & 2 helper for Annexure II-B (AY 2025-26 onwards)
const sem1_2025: SemesterPlan = {
  semester: 1,
  credits: 24,
  courses: [
    { code: "FP:100", title: "Foundation Programme", credits: 4, category: "foundation" },
    { code: "HS:191", title: "Introduction to Writing I", credits: 2, category: "humanities" },
    { code: "MA:103", title: "Calculus of Single Variable & Linear Algebra", credits: 4, category: "math" },
    { code: "BS:192", title: "Undergraduate Science Laboratory", credits: 3, category: "basic_science" },
    { code: "ES:101", title: "Engineering Graphics", credits: 3, category: "engineering_science" },
    { code: "ES:112", title: "Computing", credits: 3, category: "engineering_science" },
    { code: "ES:115", title: "Design, Innovation & Prototyping", credits: 5, category: "engineering_science" },
    { code: "PE:101", title: "Physical Education", credits: 0, category: "physical_education" },
  ],
};

// Common Sem 1 & 2 helper for Annexure II-A (AY 2022-23 to 2024-25)
const sem1_2022: SemesterPlan = {
  semester: 1,
  credits: 28,
  courses: [
    { code: "FP:100", title: "Foundation Programme", credits: 4, category: "foundation" },
    { code: "HS:191", title: "Introduction to Writing I", credits: 2, category: "humanities" },
    { code: "HS:201", title: "World Civilizations and Cultures", credits: 4, category: "humanities" },
    { code: "MA:103", title: "Calculus of Single Variable & Linear Algebra", credits: 4, category: "math" },
    { code: "ES:101", title: "Engineering Graphics", credits: 3, category: "engineering_science" },
    { code: "ES:112", title: "Computing", credits: 3, category: "engineering_science" },
    { code: "ES:115", title: "Design, Innovation & Prototyping", credits: 5, category: "engineering_science" },
    { code: "ES:118", title: "Materials for the Future", credits: 3, category: "materials" },
    { code: "PE:101", title: "Physical Education", credits: 0, category: "physical_education" },
  ],
};

const sem2_2022: SemesterPlan = {
  semester: 2,
  credits: 22,
  courses: [
    { code: "GE:101", title: "General Education I", credits: 2, category: "general_education" },
    { code: "HS:192", title: "Introduction to Writing II", credits: 2, category: "humanities" },
    { code: "MA:104", title: "Ordinary Differential Equations", credits: 2, category: "math" },
    { code: "BS:192", title: "Undergraduate Science Laboratory", credits: 3, category: "basic_science" },
    { code: "ES:113", title: "Data Centric Computing", credits: 3, category: "engineering_science" },
    { code: "ES:114", title: "Probability, Statistics & Data Visualization", credits: 3, category: "engineering_science" },
    { code: "ES:116", title: "Principles & Applications of Electrical Engineering", credits: 5, category: "engineering_science" },
    { code: "ES:117", title: "The World of Engineering", credits: 2, category: "engineering_science" },
    { code: "PE:102", title: "Physical Education", credits: 0, category: "physical_education" },
  ],
};

// ============================================================
// ANNEXURE II-B — AY 2025-26 (and AY 2026-27+ via helper)
// ============================================================

const AI_2025: SemesterPlan[] = [
  sem1_2025,
  {
    semester: 2,
    credits: 24,
    courses: [
      { code: "GE:101", title: "General Education I", credits: 2, category: "general_education" },
      { code: "HS:192", title: "Introduction to Writing II", credits: 2, category: "humanities" },
      { code: "MA:104", title: "Ordinary Differential Equations", credits: 2, category: "math" },
      { code: "ES:114", title: "Probability, Statistics & Data Visualization", credits: 3, category: "engineering_science" },
      { code: "ES:116", title: "Principles & Applications of Electrical Engineering", credits: 5, category: "engineering_science" },
      { code: "ES:117", title: "The World of Engineering", credits: 2, category: "engineering_science" },
      { code: "ES:119", title: "Principles of Artificial Intelligence", credits: 4, category: "engineering_science" },
      { code: "CS:203", title: "Software Tools & Techniques for AI", credits: 4, category: "core" },
      { code: "PE:102", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 3,
    credits: 23,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES/MSE:XXX", title: "Materials Engineering Basket", credits: 3, category: "materials" },
      { code: "ES:242", title: "Data Structures & Algorithms I", credits: 4, category: "core" },
      { code: "ES:204", title: "Digital Systems", credits: 4, category: "core" },
      { code: "ES:335", title: "Machine Learning", credits: 4, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 22,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "CS:201", title: "Theory of Computing", credits: 4, category: "core" },
      { code: "ES:336", title: "Computer Organization & Architecture", credits: 4, category: "core" },
      { code: "CS:303", title: "Mathematical Foundations for AI", credits: 4, category: "core" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
      { code: "CS:328", title: "Introduction to Data Science", credits: 4, category: "core" },
      { code: "CS:329", title: "Foundations of AI: Multiagent Systems", credits: 4, category: "core" },
      { code: "ES:244", title: "Signals, Systems & Random Processes", credits: 4, category: "core" },
    ],
  },
  {
    semester: 6,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "ES:245", title: "Control Systems", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 20,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 8,
    credits: 12,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
];

const CH_2025: SemesterPlan[] = [
  sem1_2025,
  {
    semester: 2,
    credits: 23,
    courses: [
      { code: "GE:101", title: "General Education I", credits: 2, category: "general_education" },
      { code: "HS:192", title: "Introduction to Writing II", credits: 2, category: "humanities" },
      { code: "MA:104", title: "Ordinary Differential Equations", credits: 2, category: "math" },
      { code: "ES:114", title: "Probability, Statistics & Data Visualization", credits: 3, category: "engineering_science" },
      { code: "ES:116", title: "Principles & Applications of Electrical Engineering", credits: 5, category: "engineering_science" },
      { code: "ES:117", title: "The World of Engineering", credits: 2, category: "engineering_science" },
      { code: "ES:119", title: "Principles of Artificial Intelligence", credits: 4, category: "engineering_science" },
      { code: "ES:211", title: "Thermodynamics", credits: 3, category: "core" },
      { code: "PE:102", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 3,
    credits: 23,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES/MSE:XXX", title: "Materials Engineering Basket", credits: 3, category: "materials" },
      { code: "CL:201", title: "Chemical Process Calculations", credits: 3, category: "core" },
      { code: "CL:203", title: "Process Fluid Mechanics", credits: 3, category: "core" },
      { code: "CL:204", title: "Heat Transfer", credits: 3, category: "core" },
      { code: "CL:202", title: "Chemical Engineering Thermodynamics", credits: 3, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 22,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "CL:205", title: "Chemical Reaction Engineering I", credits: 3, category: "core" },
      { code: "CL:314", title: "Separation Processes I", credits: 3, category: "core" },
      { code: "CL:315", title: "Process Dynamics & Control", credits: 3, category: "core" },
      { code: "CL:326", title: "Integrated Chemical Engg Lab-I", credits: 3, category: "lab" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 25,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
      { code: "CL:313", title: "Chemical Reaction Engineering II", credits: 3, category: "core" },
      { code: "CL:316", title: "Separation Processes II", credits: 3, category: "core" },
      { code: "CL:325", title: "Transport Phenomena", credits: 3, category: "core" },
      { code: "CL:327", title: "Integrated Chemical Engg Lab-II", credits: 2, category: "lab" },
      { code: "CL:353", title: "Introduction to Process Safety", credits: 2, category: "core" },
    ],
  },
  {
    semester: 6,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "CL:317", title: "Process Synthesis, Design & Simulations", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 20,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 8,
    credits: 12,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
];

const CE_2025: SemesterPlan[] = [
  sem1_2025,
  {
    semester: 2,
    credits: 23,
    courses: [
      { code: "GE:101", title: "General Education I", credits: 2, category: "general_education" },
      { code: "HS:192", title: "Introduction to Writing II", credits: 2, category: "humanities" },
      { code: "MA:104", title: "Ordinary Differential Equations", credits: 2, category: "math" },
      { code: "ES:114", title: "Probability, Statistics & Data Visualization", credits: 3, category: "engineering_science" },
      { code: "ES:116", title: "Principles & Applications of Electrical Engineering", credits: 5, category: "engineering_science" },
      { code: "ES:117", title: "The World of Engineering", credits: 2, category: "engineering_science" },
      { code: "ES:119", title: "Principles of Artificial Intelligence", credits: 4, category: "engineering_science" },
      { code: "CE:202", title: "Sustainability & Environment", credits: 3, category: "core" },
      { code: "PE:102", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 3,
    credits: 24,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "HS/MS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES:118", title: "Materials for the Future", credits: 3, category: "materials" },
      { code: "CE:201", title: "Earth Materials & Processes", credits: 2, category: "core" },
      { code: "CE:203", title: "Geospatial Engineering", credits: 3, category: "core" },
      { code: "ES:221", title: "Mechanics of Solids", credits: 4, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 22,
    courses: [
      { code: "HS/MS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "ES:212", title: "Fluid Mechanics", credits: 4, category: "core" },
      { code: "CE:302", title: "Structural Analysis", credits: 4, category: "core" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 21,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "CE:301", title: "Soil Mechanics", credits: 5, category: "core" },
      { code: "CE:310", title: "Hydrology & Hydraulics", credits: 4, category: "core" },
      { code: "CE:312", title: "Design of Steel Structures", credits: 4, category: "core" },
      { code: "CE:404", title: "Design/Applications Basket (CE:404)", credits: 4, category: "basket" },
    ],
  },
  {
    semester: 6,
    credits: 25,
    courses: [
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "CE:311", title: "Design of Reinforced Concrete Structures", credits: 5, category: "core" },
      { code: "CE:403", title: "Construction Technology & Management", credits: 4, category: "core" },
      { code: "CE:313", title: "Design/Applications Basket (CE:313)", credits: 4, category: "basket" },
      { code: "CE:314", title: "Design/Applications Basket (CE:314)", credits: 4, category: "basket" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 16,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
    ],
  },
  {
    semester: 8,
    credits: 16,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
    ],
  },
];

const CSE_2025: SemesterPlan[] = [
  sem1_2025,
  {
    semester: 2,
    credits: 24,
    courses: [
      { code: "GE:101", title: "General Education I", credits: 2, category: "general_education" },
      { code: "HS:192", title: "Introduction to Writing II", credits: 2, category: "humanities" },
      { code: "MA:104", title: "Ordinary Differential Equations", credits: 2, category: "math" },
      { code: "ES:114", title: "Probability, Statistics & Data Visualization", credits: 3, category: "engineering_science" },
      { code: "ES:116", title: "Principles & Applications of Electrical Engineering", credits: 5, category: "engineering_science" },
      { code: "ES:117", title: "The World of Engineering", credits: 2, category: "engineering_science" },
      { code: "ES:119", title: "Principles of Artificial Intelligence", credits: 4, category: "engineering_science" },
      { code: "ES:214", title: "Discrete Mathematics", credits: 4, category: "core" },
      { code: "PE:102", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 3,
    credits: 23,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES/MSE:XXX", title: "Materials Engineering Basket", credits: 3, category: "materials" },
      { code: "ES:242", title: "Data Structures & Algorithms I", credits: 4, category: "core" },
      { code: "ES:204", title: "Digital Systems", credits: 4, category: "core" },
      { code: "CS:202", title: "Software Tools and Techniques for CSE", credits: 4, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 22,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "CS:201", title: "Theory of Computing", credits: 4, category: "core" },
      { code: "ES:336", title: "Computer Organization & Architecture", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Algorithms and Theory Basket", credits: 4, category: "basket" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Systems Basket", credits: 4, category: "basket" },
      { code: "CS:330", title: "Operating Systems", credits: 4, category: "core" },
      { code: "CS:329", title: "Foundations of AI: Multiagent Systems", credits: 4, category: "core" },
      { code: "CS:331", title: "Computer Networks", credits: 4, category: "core" },
    ],
  },
  {
    semester: 6,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Systems Basket", credits: 4, category: "basket" },
      { code: "XX:XXX", title: "Algorithms and Theory Basket", credits: 4, category: "basket" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 20,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 8,
    credits: 12,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
];

const EE_2025: SemesterPlan[] = [
  sem1_2025,
  {
    semester: 2,
    credits: 24,
    courses: [
      { code: "GE:101", title: "General Education I", credits: 2, category: "general_education" },
      { code: "HS:192", title: "Introduction to Writing II", credits: 2, category: "humanities" },
      { code: "MA:104", title: "Ordinary Differential Equations", credits: 2, category: "math" },
      { code: "ES:114", title: "Probability, Statistics & Data Visualization", credits: 3, category: "engineering_science" },
      { code: "ES:116", title: "Principles & Applications of Electrical Engineering", credits: 5, category: "engineering_science" },
      { code: "ES:117", title: "The World of Engineering", credits: 2, category: "engineering_science" },
      { code: "ES:119", title: "Principles of Artificial Intelligence", credits: 4, category: "engineering_science" },
      { code: "EE:226", title: "Semiconductor Devices", credits: 4, category: "core" },
      { code: "PE:102", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 3,
    credits: 23,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "PH:201", title: "Introduction to Electrodynamics (Science Basket)", credits: 4, category: "basic_science" },
      { code: "ES/MSE:XXX", title: "Materials Engineering Basket", credits: 3, category: "materials" },
      { code: "ES:204", title: "Digital Systems", credits: 4, category: "core" },
      { code: "ES:244", title: "Signals, Systems & Random Processes", credits: 4, category: "core" },
      { code: "EE:223", title: "Electrical Machines", credits: 4, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 22,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "ES:245", title: "Control Systems", credits: 4, category: "core" },
      { code: "EE:224", title: "Power Systems", credits: 4, category: "core" },
      { code: "EE:323", title: "Digital Signal Processing", credits: 4, category: "core" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "EE:312", title: "Engineering Electromagnetics", credits: 4, category: "core" },
      { code: "EE:341", title: "Communication Systems", credits: 4, category: "core" },
      { code: "EE:322", title: "Analog & Mixed Signal Circuits", credits: 4, category: "core" },
      { code: "EE:333", title: "Power Electronics", credits: 4, category: "core" },
    ],
  },
  {
    semester: 6,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 20,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 8,
    credits: 12,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
];

const ICDT_2025: SemesterPlan[] = [
  sem1_2025,
  {
    semester: 2,
    credits: 26,
    courses: [
      { code: "GE:101", title: "General Education I", credits: 2, category: "general_education" },
      { code: "HS:192", title: "Introduction to Writing II", credits: 2, category: "humanities" },
      { code: "MA:104", title: "Ordinary Differential Equations", credits: 2, category: "math" },
      { code: "ES:114", title: "Probability, Statistics & Data Visualization", credits: 3, category: "engineering_science" },
      { code: "ES:116", title: "Principles & Applications of Electrical Engineering", credits: 5, category: "engineering_science" },
      { code: "ES:117", title: "The World of Engineering", credits: 2, category: "engineering_science" },
      { code: "ES:119", title: "Principles of Artificial Intelligence", credits: 4, category: "engineering_science" },
      { code: "EE:226", title: "Semiconductor Devices", credits: 4, category: "core" },
      { code: "EE:225", title: "Unveiling the Semiconductor World", credits: 2, category: "core" },
      { code: "PE:102", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 3,
    credits: 23,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "PH:203", title: "Solid State Physics (Science Basket)", credits: 4, category: "basic_science" },
      { code: "ES/MSE:XXX", title: "Materials Engineering Basket", credits: 3, category: "materials" },
      { code: "ES:204", title: "Digital Systems", credits: 4, category: "core" },
      { code: "ES:244", title: "Signals, Systems & Random Processes", credits: 4, category: "core" },
      { code: "EE:322", title: "Analog & Mixed-Signal Circuits", credits: 4, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 24,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "ES:336", title: "Computer Organization & Architecture", credits: 4, category: "core" },
      { code: "EE:227", title: "CMOS Circuit Design", credits: 4, category: "core" },
      { code: "ES:246", title: "Vacuum Technology Laboratory", credits: 2, category: "lab" },
      { code: "ES:247", title: "Integrated Circuit Fabrication Processes", credits: 4, category: "core" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Integrated Circuit Fabrication Lab", credits: 2, category: "lab" },
      { code: "XX:XXX", title: "Device Characterization & Modeling Lab", credits: 2, category: "lab" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 6,
    credits: 24,
    courses: [
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Semiconductor Package Assembly & Manufacturing", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Discipline Core", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 20,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
    ],
  },
  {
    semester: 8,
    credits: 8,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
    ],
  },
];

const MSE_2025: SemesterPlan[] = [
  sem1_2025,
  {
    semester: 2,
    credits: 24,
    courses: [
      { code: "GE:101", title: "General Education I", credits: 2, category: "general_education" },
      { code: "HS:192", title: "Introduction to Writing II", credits: 2, category: "humanities" },
      { code: "MA:104", title: "Ordinary Differential Equations", credits: 2, category: "math" },
      { code: "ES:114", title: "Probability, Statistics & Data Visualization", credits: 3, category: "engineering_science" },
      { code: "ES:116", title: "Principles & Applications of Electrical Engineering", credits: 5, category: "engineering_science" },
      { code: "ES:117", title: "The World of Engineering", credits: 2, category: "engineering_science" },
      { code: "ES:119", title: "Principles of Artificial Intelligence", credits: 4, category: "engineering_science" },
      { code: "MSE:207", title: "Structure of Materials", credits: 4, category: "core" },
      { code: "PE:102", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 3,
    credits: 23,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES/MSE:XXX", title: "Materials Engineering Basket", credits: 3, category: "materials" },
      { code: "MSE:202", title: "Materials Thermodynamics", credits: 4, category: "core" },
      { code: "MSE:204", title: "Transport Phenomena in Materials Engineering", credits: 4, category: "core" },
      { code: "MSE:206", title: "Physics of Materials", credits: 4, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 22,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "MSE:203", title: "Introduction to Computational Materials Engineering", credits: 4, category: "core" },
      { code: "MSE:205", title: "Mechanical Behaviour of Materials", credits: 4, category: "core" },
      { code: "MSE:210", title: "Microstructural Engineering", credits: 4, category: "core" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
      { code: "MSE:307", title: "Materials Processing", credits: 4, category: "core" },
      { code: "MSE:313", title: "Polymers, Ceramics & Composites", credits: 4, category: "core" },
      { code: "MSE:304", title: "Principles of Metal Extraction and Refining", credits: 4, category: "core" },
    ],
  },
  {
    semester: 6,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "MSE:302", title: "Corrosion & Degradation of Materials", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 20,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 8,
    credits: 12,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
];

const ME_2025: SemesterPlan[] = [
  sem1_2025,
  {
    semester: 2,
    credits: 23,
    courses: [
      { code: "GE:101", title: "General Education I", credits: 2, category: "general_education" },
      { code: "HS:192", title: "Introduction to Writing II", credits: 2, category: "humanities" },
      { code: "MA:104", title: "Ordinary Differential Equations", credits: 2, category: "math" },
      { code: "ES:114", title: "Probability, Statistics & Data Visualization", credits: 3, category: "engineering_science" },
      { code: "ES:116", title: "Principles & Applications of Electrical Engineering", credits: 5, category: "engineering_science" },
      { code: "ES:117", title: "The World of Engineering", credits: 2, category: "engineering_science" },
      { code: "ES:119", title: "Principles of Artificial Intelligence", credits: 4, category: "engineering_science" },
      { code: "ES:211", title: "Thermodynamics", credits: 3, category: "core" },
      { code: "PE:102", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 3,
    credits: 23,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES/MSE:XXX", title: "Materials Engineering Basket", credits: 3, category: "materials" },
      { code: "ME:207", title: "Fluid Dynamics", credits: 5, category: "core" },
      { code: "ME:206", title: "Statics & Dynamics", credits: 4, category: "core" },
      { code: "ME:209", title: "Principles of Manufacturing Processes", credits: 3, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 23,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "ME:208", title: "Vibrations", credits: 2, category: "core" },
      { code: "ES:221", title: "Mechanics of Solids", credits: 4, category: "core" },
      { code: "ME:334", title: "Heat & Mass Transfer", credits: 4, category: "core" },
      { code: "ME:362", title: "Introduction to Manufacturing Systems & Metrology", credits: 3, category: "core" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 21,
    courses: [
      { code: "ME:335", title: "Synthesis and Analysis of Mechanisms", credits: 3, category: "core" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "ES:245", title: "Control Systems", credits: 4, category: "core" },
      { code: "ME:333", title: "Mechanics of Materials", credits: 3, category: "core" },
      { code: "ES:337", title: "Energy Systems", credits: 3, category: "core" },
    ],
  },
  {
    semester: 6,
    credits: 23,
    courses: [
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "ME:337", title: "Mechanical Systems Design", credits: 3, category: "core" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
    ],
  },
  {
    semester: 8,
    credits: 12,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
];

// ============================================================
// ANNEXURE II-A — AY 2022-23 to 2024-25
// ============================================================

const AI_2022: SemesterPlan[] = [
  sem1_2022,
  sem2_2022,
  {
    semester: 3,
    credits: 24,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "HS:221", title: "Introduction to Philosophy", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "ES:242", title: "Data Structures & Algorithms I", credits: 4, category: "core" },
      { code: "ES:244", title: "Signals, Systems & Random Processes", credits: 4, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 26,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES:204", title: "Digital Systems", credits: 4, category: "core" },
      { code: "ES:245", title: "Control Systems", credits: 4, category: "core" },
      { code: "CS:201", title: "Theory of Computing", credits: 4, category: "core" },
      { code: "CS:303", title: "Mathematical Foundations for AI", credits: 4, category: "core" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 24,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
      { code: "ES:336", title: "Computer Organization & Architecture", credits: 4, category: "core" },
      { code: "CS:203", title: "Software Tools & Techniques for AI", credits: 4, category: "core" },
      { code: "CS:329", title: "Foundations of AI: Multiagent Systems", credits: 4, category: "core" },
    ],
  },
  {
    semester: 6,
    credits: 20,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "ES:335", title: "Machine Learning", credits: 4, category: "core" },
      { code: "CS:328", title: "Introduction to Data Science", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 16,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 8,
    credits: 12,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
];

const CH_2022: SemesterPlan[] = [
  sem1_2022,
  sem2_2022,
  {
    semester: 3,
    credits: 22,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "HS:221", title: "Introduction to Philosophy", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "ES:211", title: "Thermodynamics", credits: 3, category: "core" },
      { code: "CL:201", title: "Chemical Process Calculations", credits: 3, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 22,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "CL:202", title: "Chemical Engineering Thermodynamics", credits: 3, category: "core" },
      { code: "CL:203", title: "Process Fluid Mechanics", credits: 3, category: "core" },
      { code: "CL:204", title: "Heat Transfer", credits: 3, category: "core" },
      { code: "CL:205", title: "Chemical Reaction Engineering - I", credits: 3, category: "core" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 24,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
      { code: "CL:313", title: "Chemical Reaction Engineering - II", credits: 3, category: "core" },
      { code: "CL:314", title: "Separation Processes - I", credits: 3, category: "core" },
      { code: "CL:315", title: "Process Dynamics & Control", credits: 3, category: "core" },
      { code: "CL:326", title: "Integrated Chemical Engineering Lab-I", credits: 3, category: "lab" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 6,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "CL:316", title: "Separation Processes - II", credits: 3, category: "core" },
      { code: "CL:317", title: "Process Synthesis, Design & Simulation", credits: 4, category: "core" },
      { code: "CL:325", title: "Transport Phenomena", credits: 3, category: "core" },
      { code: "CL:327", title: "Integrated Chemical Engineering Lab-II", credits: 2, category: "lab" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 16,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 8,
    credits: 12,
    courses: [
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
];

const CE_2022: SemesterPlan[] = [
  sem1_2022,
  sem2_2022,
  {
    semester: 3,
    credits: 25,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "HS:221", title: "Introduction to Philosophy", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "ES:221", title: "Mechanics of Solids", credits: 4, category: "core" },
      { code: "CE:201", title: "Earth Materials & Processes", credits: 2, category: "core" },
      { code: "CE:203", title: "Geospatial Engineering", credits: 3, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 25,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES:212", title: "Fluid Mechanics", credits: 4, category: "core" },
      { code: "CE:202", title: "Sustainability & Environment", credits: 3, category: "core" },
      { code: "CE:302", title: "Structural Analysis", credits: 4, category: "core" },
      { code: "CE:XXX", title: "CE Design/Applications Basket", credits: 4, category: "basket" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 21,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
      { code: "CE:301", title: "Soil Mechanics", credits: 5, category: "core" },
      { code: "CE:310", title: "Hydrology & Hydraulics", credits: 4, category: "core" },
      { code: "CE:312", title: "Design of Steel Structures", credits: 4, category: "core" },
    ],
  },
  {
    semester: 6,
    credits: 25,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "CE:311", title: "Design of Reinforced Concrete Structures", credits: 5, category: "core" },
      { code: "CE:403", title: "Construction Technology & Management", credits: 4, category: "core" },
      { code: "CE:XXX", title: "CE Design/Applications Basket", credits: 4, category: "basket" },
      { code: "CE:XXX", title: "CE Design/Applications Basket", credits: 4, category: "basket" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 12,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
    ],
  },
  {
    semester: 8,
    credits: 12,
    courses: [
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
];

const CSE_2022: SemesterPlan[] = [
  sem1_2022,
  sem2_2022,
  {
    semester: 3,
    credits: 24,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "HS:221", title: "Introduction to Philosophy", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "ES:214", title: "Discrete Mathematics", credits: 4, category: "core" },
      { code: "ES:242", title: "Data Structures & Algorithms I", credits: 4, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 26,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES:204", title: "Digital Systems", credits: 4, category: "core" },
      { code: "CS:201", title: "Theory of Computing", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Systems Basket", credits: 4, category: "basket" },
      { code: "XX:XXX", title: "Theory & Algorithms Basket", credits: 4, category: "basket" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 24,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
      { code: "ES:336", title: "Computer Organization & Architecture", credits: 4, category: "core" },
      { code: "CS:202", title: "Software Tools & Techniques for CSE", credits: 4, category: "core" },
      { code: "CS:329", title: "Foundations of AI: Multiagent Systems", credits: 4, category: "core" },
      { code: "CS:330", title: "Operating Systems", credits: 4, category: "core" },
    ],
  },
  {
    semester: 6,
    credits: 20,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "CS:331", title: "Computer Networks", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Theory & Algorithms Basket", credits: 4, category: "basket" },
      { code: "XX:XXX", title: "Systems Basket", credits: 4, category: "basket" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 16,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 8,
    credits: 10,
    courses: [
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 2, category: "elective" },
    ],
  },
];

const EE_2022: SemesterPlan[] = [
  sem1_2022,
  sem2_2022,
  {
    semester: 3,
    credits: 28,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "HS:221", title: "Introduction to Philosophy", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "PH:201", title: "Introduction to Electrodynamics (Science Basket)", credits: 4, category: "basic_science" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "ES:244", title: "Signals, Systems & Random Processes", credits: 4, category: "core" },
      { code: "EE:221/226", title: "Electronic / Semiconductor Devices (3 cr till 23–24, 4 cr from 24–25)", credits: 4, category: "core" },
      { code: "EE:223", title: "Electrical Machines", credits: 4, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 22,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES:204", title: "Digital Systems", credits: 4, category: "core" },
      { code: "EE:224", title: "Power Systems", credits: 4, category: "core" },
      { code: "ES:245", title: "Control Systems", credits: 4, category: "core" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 24,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
      { code: "EE:312", title: "Engineering Electromagnetics", credits: 4, category: "core" },
      { code: "EE:322", title: "Analog & Mixed Signal Circuits", credits: 4, category: "core" },
      { code: "EE:323", title: "Digital Signal Processing", credits: 4, category: "core" },
      { code: "EE:333", title: "Power Electronics", credits: 4, category: "core" },
    ],
  },
  {
    semester: 6,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "EE:341", title: "Communication Systems", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 16,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 8,
    credits: 8,
    courses: [
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
    ],
  },
];

const ICDT_2022: SemesterPlan[] = [
  sem1_2022,
  sem2_2022,
  {
    semester: 3,
    credits: 26,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "HS:221", title: "Introduction to Philosophy", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "ES:204", title: "Digital Systems", credits: 4, category: "core" },
      { code: "ES:244", title: "Signals, Systems & Random Processes", credits: 4, category: "core" },
      { code: "EE:225", title: "Unveiling the Semiconductor World", credits: 2, category: "core" },
      { code: "EE:226", title: "Semiconductor Devices", credits: 4, category: "core" },
      { code: "EE:322", title: "Analog & Mixed-Signal Circuits", credits: 4, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "EE:XXX", title: "Integrated Circuits Fabrication & Manufacturing", credits: 4, category: "core" },
      { code: "EE:XXX", title: "Device Fabrication Lab", credits: 4, category: "lab" },
      { code: "EE:227", title: "CMOS Circuit Design", credits: 2, category: "core" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 24,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES:336", title: "Computer Organization & Architecture", credits: 4, category: "core" },
      { code: "ES:XXX", title: "Semiconductor Material & Device Characterization", credits: 4, category: "core" },
      { code: "ES:XXX", title: "Introduction to Thin Film Science & Vacuum Technology", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 6,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
      { code: "ES:XXX", title: "Semiconductor Package Assembly & Manufacturing", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 16,
    courses: [
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 8,
    credits: 8,
    courses: [
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
    ],
  },
];

const MSE_2022: SemesterPlan[] = [
  sem1_2022,
  sem2_2022,
  {
    semester: 3,
    credits: 24,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "HS:221", title: "Introduction to Philosophy", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "MSE:202", title: "Materials Thermodynamics", credits: 4, category: "core" },
      { code: "MSE:204", title: "Transport Phenomena in Materials Engineering", credits: 4, category: "core" },
      { code: "MSE:207", title: "Structure of Materials", credits: 4, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 26,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "MSE:203", title: "Introduction to Computational Materials Engineering", credits: 4, category: "core" },
      { code: "MSE:205", title: "Mechanical Behaviour of Materials", credits: 4, category: "core" },
      { code: "MSE:206", title: "Physics of Materials", credits: 4, category: "core" },
      { code: "MSE:210", title: "Microstructural Engineering", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 24,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
      { code: "MSE:307", title: "Materials Processing", credits: 4, category: "core" },
      { code: "MSE:313", title: "Polymers, Ceramics & Composites", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 6,
    credits: 22,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "MSE:302", title: "Corrosion & Degradation of Materials", credits: 4, category: "core" },
      { code: "MSE:312", title: "Materials & Environment", credits: 2, category: "core" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 16,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 8,
    credits: 8,
    courses: [
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
    ],
  },
];

const ME_2022: SemesterPlan[] = [
  sem1_2022,
  sem2_2022,
  {
    semester: 3,
    credits: 23,
    courses: [
      { code: "GE:201", title: "General Education II", credits: 2, category: "general_education" },
      { code: "HS:221", title: "Introduction to Philosophy", credits: 4, category: "humanities" },
      { code: "MA:203", title: "Numerical Methods", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES:243", title: "Biology for Engineers", credits: 4, category: "engineering_science" },
      { code: "ES:211", title: "Thermodynamics", credits: 3, category: "core" },
      { code: "ME:206", title: "Statics & Dynamics", credits: 4, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 24,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "MA:XXX", title: "Mathematics Basket", credits: 2, category: "math" },
      { code: "BS:XXX", title: "Science Basket", credits: 4, category: "basic_science" },
      { code: "ES:221", title: "Mechanics of Solids", credits: 4, category: "core" },
      { code: "ME:207", title: "Fluid Dynamics", credits: 5, category: "core" },
      { code: "ME:208", title: "Vibrations", credits: 2, category: "core" },
      { code: "ME:209", title: "Principles of Manufacturing Processes", credits: 3, category: "core" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 22,
    courses: [
      { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
      { code: "XX:XXX", title: "Open Project Course", credits: 4, category: "project" },
      { code: "ES:245", title: "Control Systems", credits: 4, category: "core" },
      { code: "ME:333", title: "Mechanics of Materials", credits: 3, category: "core" },
      { code: "ME:334", title: "Heat & Mass Transfer", credits: 4, category: "core" },
      { code: "ME:362", title: "Introduction to Manufacturing Systems & Metrology", credits: 3, category: "core" },
    ],
  },
  {
    semester: 6,
    credits: 21,
    courses: [
      { code: "HS:XXX", title: "Elective", credits: 4, category: "humanities" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "ME:335", title: "Synthesis and Analysis of Mechanisms", credits: 3, category: "core" },
      { code: "ME:337", title: "Mechanical Systems Design", credits: 3, category: "core" },
      { code: "ES:337", title: "Energy Systems", credits: 3, category: "core" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 7,
    credits: 16,
    courses: [
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
  {
    semester: 8,
    credits: 16,
    courses: [
      { code: "BS:XXX", title: "Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
      { code: "XX:XXX", title: "Discipline Elective", credits: 4, category: "elective" },
    ],
  },
];

// ============================================================
// ANNEXURE III — Before AY 2022-23
// ============================================================

const sem1_pre2022: SemesterPlan = {
  semester: 1,
  credits: 26,
  courses: [
    { code: "FP:100", title: "Foundation Programme", credits: 4, category: "foundation" },
    { code: "HS:101-109", title: "Language", credits: 4, category: "humanities" },
    { code: "BE:101", title: "Introduction to Life Sciences", credits: 4, category: "basic_science" },
    { code: "MA:101", title: "Mathematics I", credits: 4, category: "math" },
    { code: "ES:101", title: "Engineering Graphics", credits: 3, category: "engineering_science" },
    { code: "ES:102/112", title: "Introduction to Computing / Computing", credits: 3, category: "engineering_science" },
    { code: "ES:103", title: "Introduction to Electrical Systems", credits: 4, category: "engineering_science" },
    { code: "PE:101", title: "Physical Education", credits: 0, category: "physical_education" },
  ],
};

const sem2_pre2022: SemesterPlan = {
  semester: 2,
  credits: 25,
  courses: [
    { code: "HS:151", title: "Economics", credits: 4, category: "humanities" },
    { code: "MA:102", title: "Mathematics II", credits: 4, category: "math" },
    { code: "PH:101", title: "Physics", credits: 4, category: "basic_science" },
    { code: "CH:202", title: "Chemistry Lab", credits: 2, category: "lab" },
    { code: "ES:104", title: "Introduction to Analog & Digital Electronics", credits: 4, category: "engineering_science" },
    { code: "ES:105", title: "Electrical & Electronics Lab", credits: 2, category: "lab" },
    { code: "ES:106", title: "Manufacturing & Workshop Practice", credits: 4, category: "engineering_science" },
    { code: "FP:101", title: "Intro to Engineering", credits: 1, category: "foundation" },
    { code: "PE:102", title: "Physical Education", credits: 0, category: "physical_education" },
  ],
};

const CH_PRE2022: SemesterPlan[] = [
  sem1_pre2022,
  sem2_pre2022,
  {
    semester: 3,
    credits: 24,
    courses: [
      { code: "HS:221", title: "Introduction to Philosophy", credits: 4, category: "humanities" },
      { code: "MA:201", title: "Mathematics III", credits: 4, category: "math" },
      { code: "CH:201", title: "General Chemistry", credits: 4, category: "basic_science" },
      { code: "PH:102", title: "Physics Lab", credits: 2, category: "lab" },
      { code: "ES:201", title: "Intro to Design & Innovation", credits: 4, category: "engineering_science" },
      { code: "ES:211", title: "Thermodynamics", credits: 4, category: "core" },
      { code: "CL:201", title: "Chemical Process Calculations", credits: 2, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 22,
    courses: [
      { code: "HS:201-209", title: "World Civilization / Culture / History", credits: 4, category: "humanities" },
      { code: "MA:202", title: "Mathematics IV", credits: 4, category: "math" },
      { code: "ES:202", title: "Introduction to Materials", credits: 4, category: "materials" },
      { code: "ES:221", title: "Mechanics of Solids", credits: 4, category: "core" },
      { code: "ES:212", title: "Fluid Mechanics", credits: 4, category: "core" },
      { code: "CL:251", title: "Fluid Mechanics Lab", credits: 2, category: "lab" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 22,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "BS Elective", credits: 4, category: "basic_science" },
      { code: "CL:221", title: "Chemical Engg. Thermodynamics", credits: 4, category: "core" },
      { code: "CL:322", title: "Chemical Reaction Engineering", credits: 4, category: "core" },
      { code: "ES:311", title: "Heat & Mass Transfer", credits: 4, category: "core" },
      { code: "CL:351", title: "Heat Transfer & Thermodynamics Lab", credits: 2, category: "lab" },
    ],
  },
  {
    semester: 6,
    credits: 17,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "CL:321", title: "Separation Processes", credits: 4, category: "core" },
      { code: "CL:422", title: "Process Control", credits: 4, category: "core" },
      { code: "CL:424", title: "Process Analysis & Simulation", credits: 3, category: "core" },
      { code: "CL:352", title: "Mass Transfer & Reaction Engg. Lab", credits: 2, category: "lab" },
    ],
  },
  {
    semester: 7,
    credits: 18,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "CL:425", title: "Process Synthesis & Design", credits: 4, category: "core" },
      { code: "CL:451", title: "Process Dynamics & Control Lab", credits: 2, category: "lab" },
    ],
  },
  {
    semester: 8,
    credits: 16,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "BS Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
    ],
  },
];

const CE_PRE2022: SemesterPlan[] = [
  sem1_pre2022,
  sem2_pre2022,
  {
    semester: 3,
    credits: 22,
    courses: [
      { code: "HS:221", title: "Introduction to Philosophy", credits: 4, category: "humanities" },
      { code: "MA:201", title: "Mathematics III", credits: 4, category: "math" },
      { code: "CH:201", title: "General Chemistry", credits: 4, category: "basic_science" },
      { code: "PH:102", title: "Physics Lab", credits: 2, category: "lab" },
      { code: "ES:201", title: "Intro to Design & Innovation", credits: 4, category: "engineering_science" },
      { code: "CE:201", title: "Earth Materials & Processes", credits: 4, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 23,
    courses: [
      { code: "HS:201-209", title: "World Civilization / Culture / History", credits: 4, category: "humanities" },
      { code: "MA:202", title: "Mathematics IV", credits: 4, category: "math" },
      { code: "ES:202", title: "Introduction to Materials", credits: 4, category: "materials" },
      { code: "ES:212", title: "Fluid Mechanics", credits: 4, category: "core" },
      { code: "ES:221", title: "Mechanics of Solids", credits: 4, category: "core" },
      { code: "CE:202", title: "Sustainability & Environment", credits: 3, category: "core" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 20,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "CE:301", title: "Soil Mechanics", credits: 5, category: "core" },
      { code: "CE:302", title: "Structural Analysis", credits: 4, category: "core" },
      { code: "CE:303", title: "Geospatial Engineering", credits: 3, category: "core" },
      { code: "CE:308", title: "Water Resource Engineering", credits: 4, category: "core" },
    ],
  },
  {
    semester: 6,
    credits: 20,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "CE:304", title: "Concrete Design", credits: 4, category: "core" },
      { code: "CE:305", title: "Steel Design (half sem)", credits: 2, category: "core" },
      { code: "CE:307", title: "Masonry Design (half sem)", credits: 2, category: "core" },
      { code: "CE:306", title: "Civil Engineering Materials Lab", credits: 2, category: "lab" },
      { code: "CE:403", title: "Construction Technology & Management", credits: 4, category: "core" },
      { code: "CE:309", title: "Field Survey Project", credits: 2, category: "project" },
    ],
  },
  {
    semester: 7,
    credits: 20,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "BS Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "CE:401", title: "Comprehensive Project - 1", credits: 4, category: "project" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
    ],
  },
  {
    semester: 8,
    credits: 16,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "BS Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
    ],
  },
];

const CSE_PRE2022: SemesterPlan[] = [
  sem1_pre2022,
  sem2_pre2022,
  {
    semester: 3,
    credits: 25,
    courses: [
      { code: "HS:221", title: "Introduction to Philosophy", credits: 4, category: "humanities" },
      { code: "MA:201", title: "Mathematics III", credits: 4, category: "math" },
      { code: "ES:201", title: "Intro to Design & Innovation", credits: 4, category: "engineering_science" },
      { code: "ES:203", title: "Digital Systems", credits: 4, category: "core" },
      { code: "ES:242", title: "Data Structures & Algorithms I", credits: 3, category: "core" },
      { code: "CH:201", title: "General Chemistry", credits: 4, category: "basic_science" },
      { code: "PH:102", title: "Physics Lab", credits: 2, category: "lab" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 24,
    courses: [
      { code: "HS:201-209", title: "World Civilization / Culture / History", credits: 4, category: "humanities" },
      { code: "MA:202", title: "Mathematics IV", credits: 4, category: "math" },
      { code: "ES:301", title: "Data Structures & Algorithms II", credits: 4, category: "core" },
      { code: "ES:214", title: "Discrete Mathematics", credits: 4, category: "core" },
      { code: "ES:215", title: "Computer Organization & Architecture", credits: 4, category: "core" },
      { code: "ES:202", title: "Introduction to Materials", credits: 4, category: "materials" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 21,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "CS:302", title: "Theory of Computation", credits: 4, category: "core" },
      { code: "CS:301", title: "Operating Systems", credits: 5, category: "core" },
      { code: "CS:XXX", title: "Extended Core", credits: 4, category: "basket" },
      { code: "BS:XXX", title: "BS Elective", credits: 4, category: "basic_science" },
    ],
  },
  {
    semester: 6,
    credits: 21,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "CS:328", title: "Introduction to Data Science", credits: 4, category: "core" },
      { code: "CS:327", title: "Compilers", credits: 5, category: "core" },
      { code: "CS:XXX", title: "Extended Core", credits: 4, category: "basket" },
      { code: "CS:XXX", title: "Extended Core", credits: 4, category: "basket" },
    ],
  },
  {
    semester: 7,
    credits: 16,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "BS:XXX", title: "BS Elective", credits: 4, category: "basic_science" },
    ],
  },
  {
    semester: 8,
    credits: 12,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
    ],
  },
];

const EE_PRE2022: SemesterPlan[] = [
  sem1_pre2022,
  sem2_pre2022,
  {
    semester: 3,
    credits: 25,
    courses: [
      { code: "HS:221", title: "Introduction to Philosophy", credits: 4, category: "humanities" },
      { code: "MA:201", title: "Mathematics III", credits: 4, category: "math" },
      { code: "CH:201", title: "General Chemistry", credits: 4, category: "basic_science" },
      { code: "PH:102", title: "Physics Lab", credits: 2, category: "lab" },
      { code: "ES:201", title: "Intro to Design & Innovation", credits: 4, category: "engineering_science" },
      { code: "ES:203", title: "Digital Systems", credits: 4, category: "core" },
      { code: "EE:221", title: "Electronic Devices", credits: 3, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 20,
    courses: [
      { code: "HS:201-209", title: "World Civilization / Culture / History", credits: 4, category: "humanities" },
      { code: "MA:202", title: "Mathematics IV", credits: 4, category: "math" },
      { code: "ES:202", title: "Introduction to Materials", credits: 4, category: "materials" },
      { code: "EE:331", title: "Electrical Machines", credits: 4, category: "core" },
      { code: "ES:216", title: "Signals, Systems & Networks", credits: 4, category: "core" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 21,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "EE:332", title: "Power Systems", credits: 4, category: "core" },
      { code: "ES:331", title: "Probability & Random Processes", credits: 4, category: "core" },
      { code: "EE:321", title: "Analog Circuits", credits: 5, category: "core" },
      { code: "EE:311", title: "Electromagnetic Waves", credits: 4, category: "core" },
    ],
  },
  {
    semester: 6,
    credits: 20,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "EE:341", title: "Communication Systems", credits: 4, category: "core" },
      { code: "ES:333", title: "Microprocessors & Embedded Systems", credits: 4, category: "core" },
      { code: "ES:332", title: "Control Theory", credits: 4, category: "core" },
      { code: "EE:333", title: "Power Electronics", credits: 4, category: "core" },
    ],
  },
  {
    semester: 7,
    credits: 22,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "BS Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "EE:411", title: "Digital Signal Processing", credits: 4, category: "core" },
      { code: "EE:431", title: "Electrical Systems Lab", credits: 2, category: "lab" },
    ],
  },
  {
    semester: 8,
    credits: 16,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "BS Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
    ],
  },
];

const MSE_PRE2022: SemesterPlan[] = [
  sem1_pre2022,
  sem2_pre2022,
  {
    semester: 3,
    credits: 26,
    courses: [
      { code: "HS:221", title: "Introduction to Philosophy", credits: 4, category: "humanities" },
      { code: "MA:201", title: "Mathematics III", credits: 4, category: "math" },
      { code: "CH:201", title: "General Chemistry", credits: 4, category: "basic_science" },
      { code: "PH:102", title: "Physics Lab", credits: 2, category: "lab" },
      { code: "ES:201", title: "Intro to Design & Innovation", credits: 4, category: "engineering_science" },
      { code: "ES:211", title: "Thermodynamics", credits: 4, category: "core" },
      { code: "ES:202", title: "Introduction to Materials", credits: 4, category: "materials" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 25,
    courses: [
      { code: "HS:201-209", title: "World Civilization / Culture / History", credits: 4, category: "humanities" },
      { code: "MA:202", title: "Mathematics IV", credits: 4, category: "math" },
      { code: "ES:212", title: "Fluid Mechanics", credits: 4, category: "core" },
      { code: "ES:221", title: "Mechanics of Solids", credits: 4, category: "core" },
      { code: "MSE:209", title: "Material Thermodynamics & Kinetics", credits: 4, category: "core" },
      { code: "MSE:201", title: "Microstructural Engineering", credits: 5, category: "core" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 21,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "MSE:303", title: "Mechanical Behaviour of Materials", credits: 5, category: "core" },
      { code: "MSE:304", title: "Principle of Metal Extraction & Refining", credits: 4, category: "core" },
      { code: "MSE:305", title: "Advanced Materials", credits: 4, category: "core" },
      { code: "MSE:310", title: "Physics of Materials", credits: 4, category: "core" },
    ],
  },
  {
    semester: 6,
    credits: 20,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "BS Elective", credits: 4, category: "basic_science" },
      { code: "MSE:307", title: "Materials Processing", credits: 4, category: "core" },
      { code: "MSE:352", title: "Material Characterization Techniques", credits: 4, category: "core" },
      { code: "MSE:302", title: "Corrosion & Degradation of Materials", credits: 4, category: "core" },
    ],
  },
  {
    semester: 7,
    credits: 16,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "MSE:402", title: "Computational Process Design", credits: 4, category: "core" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
    ],
  },
  {
    semester: 8,
    credits: 16,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "BS:XXX", title: "BS Elective", credits: 4, category: "basic_science" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
    ],
  },
];

const ME_PRE2022: SemesterPlan[] = [
  sem1_pre2022,
  sem2_pre2022,
  {
    semester: 3,
    credits: 26,
    courses: [
      { code: "HS:221", title: "Introduction to Philosophy", credits: 4, category: "humanities" },
      { code: "MA:201", title: "Mathematics III", credits: 4, category: "math" },
      { code: "ES:201", title: "Introduction to Design & Innovation", credits: 4, category: "engineering_science" },
      { code: "ES:211", title: "Thermodynamics", credits: 4, category: "core" },
      { code: "CH:201", title: "General Chemistry", credits: 4, category: "basic_science" },
      { code: "PH:102", title: "Physics Lab", credits: 2, category: "lab" },
      { code: "ES:321", title: "Dynamics and Vibration", credits: 4, category: "core" },
      { code: "PE:103", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 4,
    credits: 20,
    courses: [
      { code: "HS:201-209", title: "World Civilization / Culture / History", credits: 4, category: "humanities" },
      { code: "MA:202", title: "Mathematics IV", credits: 4, category: "math" },
      { code: "ES:202", title: "Introduction to Materials", credits: 4, category: "materials" },
      { code: "ES:212", title: "Fluid Mechanics", credits: 4, category: "core" },
      { code: "ES:221", title: "Mechanics of Solids", credits: 4, category: "core" },
      { code: "PE:104", title: "Physical Education", credits: 0, category: "physical_education" },
    ],
  },
  {
    semester: 5,
    credits: 18,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "ES:311", title: "Heat and Mass Transfer", credits: 4, category: "core" },
      { code: "ME:321", title: "Mechanics of Deformable Bodies", credits: 4, category: "core" },
      { code: "ME:331", title: "Manufacturing Processes & Systems", credits: 4, category: "core" },
      { code: "ME:351", title: "Mechanical Engineering Lab - I", credits: 2, category: "lab" },
    ],
  },
  {
    semester: 6,
    credits: 20,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "ES:332", title: "Control Theory", credits: 4, category: "core" },
      { code: "ME:322", title: "Synthesis and Analysis of Mechanisms", credits: 4, category: "core" },
      { code: "ME:332", title: "Industrial Engineering & Operations Research", credits: 4, category: "core" },
      { code: "ME:352", title: "Mechanical Engineering Lab - II", credits: 2, category: "lab" },
      { code: "ME:361", title: "Integrated Design and Manufacturing - I", credits: 2, category: "lab" },
    ],
  },
  {
    semester: 7,
    credits: 18,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "ME:461", title: "Integrated Design & Manufacturing - II", credits: 2, category: "lab" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "BS:XXX", title: "BS Elective", credits: 4, category: "basic_science" },
    ],
  },
  {
    semester: 8,
    credits: 16,
    courses: [
      { code: "HS:XXX", title: "HS Elective", credits: 4, category: "humanities" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "XX:XXX", title: "Open Elective", credits: 4, category: "open_elective" },
      { code: "BS:XXX", title: "BS Elective", credits: 4, category: "basic_science" },
    ],
  },
];

// Unified cohort-wise map
export const CURRICULUM_PLANS: Record<
  CurriculumCohortKey,
  Record<string, SemesterPlan[]>
> = {
  "2026_onwards": {
    "Artificial Intelligence": applyEs112FourCredits(AI_2025),
    "Chemical Engineering": applyEs112FourCredits(CH_2025),
    "Civil Engineering": applyEs112FourCredits(CE_2025),
    "Computer Science & Engineering": applyEs112FourCredits(CSE_2025),
    "Electrical Engineering": applyEs112FourCredits(EE_2025),
    "Integrated Circuit Design & Technology": applyEs112FourCredits(ICDT_2025),
    "Materials Engineering": applyEs112FourCredits(MSE_2025),
    "Mechanical Engineering": applyEs112FourCredits(ME_2025),
  },
  "2025_26": {
    "Artificial Intelligence": AI_2025,
    "Chemical Engineering": CH_2025,
    "Civil Engineering": CE_2025,
    "Computer Science & Engineering": CSE_2025,
    "Electrical Engineering": EE_2025,
    "Integrated Circuit Design & Technology": ICDT_2025,
    "Materials Engineering": MSE_2025,
    "Mechanical Engineering": ME_2025,
  },
  "2022_2024": {
    "Artificial Intelligence": AI_2022,
    "Chemical Engineering": CH_2022,
    "Civil Engineering": CE_2022,
    "Computer Science & Engineering": CSE_2022,
    "Electrical Engineering": EE_2022,
    "Integrated Circuit Design & Technology": ICDT_2022,
    "Materials Engineering": MSE_2022,
    "Mechanical Engineering": ME_2022,
  },
  before_2022: {
    "Chemical Engineering": CH_PRE2022,
    "Civil Engineering": CE_PRE2022,
    "Computer Science & Engineering": CSE_PRE2022,
    "Electrical Engineering": EE_PRE2022,
    "Materials Engineering": MSE_PRE2022,
    "Mechanical Engineering": ME_PRE2022,
  },
};

// Backwards-compatible named exports (used by Details.tsx, SemesterWise.tsx, etc.)
const curriculumPathway1 = AI_2025;
const Chemical = CH_2025;
const Civil = CE_2025;
const ComputerScience = CSE_2025;
const Electrical = EE_2025;
const ICDT = ICDT_2025;
const Materials = MSE_2025;
const Mechanical = ME_2025;

const Semsterdetails = [
  "Remaining Courses",
  "Semester-1",
  "Semester-2",
  "Semester-3",
  "Semester-4",
  "Semester-5",
  "Semester-6",
  "Semester-7",
  "Semester-8",
];

export {
  curriculumPathway1,
  Chemical,
  Civil,
  ComputerScience,
  Electrical,
  ICDT,
  Materials,
  Mechanical,
  Semsterdetails,
};
