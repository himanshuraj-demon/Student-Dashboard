export interface Minor {
  code: string;
  name: string;
  requiredCredits: number;
  hasDetailedCourses: boolean;
  note: string | null;
  ref?: string | null;
  summary?: string;
  requirements?: string[];
  projectRule?: string | null;
  nptelRule?: string | null;
  thematicAreas?: string[];
  applicableFrom?: string | null;
}

export interface MinorCourse {
  minorCode: string;
  courseCode: string;
  courseName: string;
  credits: number;
  isMandatory: boolean;
  note: string | null;
  thematicArea?: string | null;
  isTBD?: boolean;
}

export const MINOR_ADVISORY_PDF = "/pdfs/Adv63_Advisory_Minors_Sept 2026.pdf";

export const MINOR_GENERAL_RULES = {
  admitted_2022_onwards: {
    label: "AY 2022–23 onwards",
    credits: 20,
    openElectivesAllowed: 2,
    summary:
      "Complete a minimum of 20 additional credits of courses specified by that discipline/focus area group, over and above the base programme. Up to two open electives from the base programme, if qualifying, may be counted toward the 20 additional credits.",
  },
  before_2022: {
    label: "Before AY 2022–23",
    credits: 20,
    openElectivesAllowed: 1,
    summary:
      "Complete 20 credits of courses from another discipline enhancing core competence in that discipline, in addition to the base BTech degree. One open elective course of the base programme, if qualifying, may count toward the Minor (reducing open electives to 12 credits).",
  },
};

export const MINORS: Minor[] = [
  {
    code: "ARCH",
    name: "Archaeological Sciences",
    requiredCredits: 20,
    hasDetailedCourses: true,
    note: null,
    ref: "Senate 2024.3.6",
    summary: "Complete 20 additional credits from the approved Archaeological Sciences course list (beyond your required base curriculum).",
    requirements: [
      "Choose courses from the approved Archaeological Sciences list below (must be beyond the required curriculum of your individual programme).",
    ],
    projectRule:
      "At most one project course in the area of Archaeological Sciences can be counted towards the minor requirement.",
  },
  {
    code: "AI",
    name: "Artificial Intelligence",
    requiredCredits: 20,
    hasDetailedCourses: true,
    note: null,
    ref: "Senate 2023.5.7",
    applicableFrom: "Applicable for students admitted from AY 2022–23",
    summary: "Requires CS 303 (mandatory), at least 2 core AI courses, and 2 additional AI electives/selected courses.",
    requirements: [
      "CS 303: Mathematical Foundations for AI (4 credits) is mandatory.",
      "At least two core courses of Artificial Intelligence from the listed core table (not required by your base programme) must be taken.",
      "Other two courses can be any from discipline-specific electives of AI / selected other courses, including the core list above.",
    ],
    projectRule:
      "At most one CS 299/399/499 course can be counted. Students are usually expected to take a project course after completing at least two AI courses.",
  },
  {
    code: "BIOENG",
    name: "Biological Engineering",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Biological Engineering beyond the base programme requirements.",
      "Consult the Biological Engineering department and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "BME",
    name: "Biomedical Engineering",
    requiredCredits: 20,
    hasDetailedCourses: true,
    note: null,
    ref: "Senate 2025.1.10",
    summary: "Complete 20 additional credits with at least 16 credits from the approved Biomedical Engineering basket.",
    requirements: [
      "Complete a total of 20 additional credits with at least 16 credits from the listed basket of courses.",
      "Courses must be beyond the required curriculum of your individual programme.",
    ],
    projectRule:
      "At most one project course in the area of Biomedical Engineering can be counted towards the minor requirement.",
  },
  {
    code: "CL",
    name: "Chemical Engineering",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Chemical Engineering beyond the base programme requirements.",
      "Consult the Chemical Engineering department and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "CHEM",
    name: "Chemistry",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Chemistry beyond the base programme requirements.",
      "Consult the Chemistry discipline and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "CE",
    name: "Civil Engineering",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Civil Engineering beyond the base programme requirements.",
      "Consult the Civil Engineering department and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "COGSCI",
    name: "Cognitive Science",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Cognitive Science beyond the base programme requirements.",
      "Consult the Cognitive Science discipline and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "CM",
    name: "Computational Mechanics",
    requiredCredits: 20,
    hasDetailedCourses: true,
    note: null,
    ref: "Senate 2025.4.12",
    summary: "Requires Numerical Methods for Engineers (mandatory), at least 1 of ES 622 / ME 605, and up to 3 elective courses (4–12 cr).",
    requirements: [
      "Numerical Methods for Engineers (4 credits) is mandatory (new course planned to be floated soon).",
      "At least one course from ES 622 (Finite Element Methods) or ME 605 (Computational Fluid Dynamics) must be taken (not a base programme requirement).",
      "Up to three courses (total of 4–12 credits) from the remaining list may be taken (not a base programme requirement).",
    ],
    projectRule:
      "At most one project course on a topic relevant to computational mechanics can be counted towards the minor requirement.",
  },
  {
    code: "CSE",
    name: "Computer Science and Engineering",
    requiredCredits: 20,
    hasDetailedCourses: true,
    note: null,
    ref: "Senate 2023.4.12",
    applicableFrom: "Applicable for students admitted from AY 2022–23",
    summary: "Requires ES 242 (mandatory except for AI majors), at least 2 CSE core courses, and 2 additional CSE/elective courses.",
    requirements: [
      "ES 242: Data Structures & Algorithms I (4 credits) is mandatory, except for students pursuing a BTech with an AI Major (where ES 242 is already mandatory).",
      "At least two core courses of Computer Science and Engineering from the listed core table (not required by your base programme) must be taken.",
      "Other two courses can be any from CS or other courses prescribed by the Department of CSE (discipline-specific electives for BTech CSE), including the core list above.",
    ],
    projectRule:
      "At most one CS 299/399/499 course can be counted. Students are usually expected to take project courses after completing Data Structures & Algorithms I and at least one more CS course.",
    nptelRule:
      "Swayam-NPTEL courses can be counted under the 'other two courses' category. Courses from other online platforms cannot be considered.",
  },
  {
    code: "DA",
    name: "Data Analytics",
    requiredCredits: 20,
    hasDetailedCourses: true,
    note: null,
    ref: "Senate 2025.2.13",
    summary: "Complete 20 additional credits with at least 12 credits from the approved Data Analytics basket.",
    requirements: [
      "Complete a total of 20 additional credits with at least 12 credits from the listed basket of courses.",
      "Courses must be beyond the required curriculum of your individual programme.",
    ],
    projectRule:
      "At most one project course (4 credits) in the area of Data Analytics can be counted towards the minor requirement.",
    nptelRule:
      "Swayam-NPTEL courses of up to 4 credits can be counted towards the minor. Courses from other online platforms cannot be considered. Confirm eligibility with the Department of CSE.",
  },
  {
    code: "DESIGN",
    name: "Design",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Design beyond the base programme requirements.",
      "Consult the Design discipline and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "EARTH",
    name: "Earth Sciences",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Earth Sciences beyond the base programme requirements.",
      "Consult the Earth Sciences discipline and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "EE",
    name: "Electrical Engineering",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Electrical Engineering beyond the base programme requirements.",
      "Consult the Electrical Engineering department and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "HSS",
    name: "Humanities and Social Sciences",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Humanities and Social Sciences beyond the base programme requirements.",
      "Consult the HSS discipline and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "ICDT",
    name: "Integrated Circuit Design and Technology",
    requiredCredits: 20,
    hasDetailedCourses: true,
    note: null,
    ref: "Senate 2024.3.5",
    summary: "Requires at least 2 core ICDT courses, 1 course from Circuits DSE basket, and 1 course from Materials & Devices DSE basket.",
    requirements: [
      "At least two core Integrated Circuit Design and Technology courses from the list below (not required by your base programme) must be taken.",
      "At least one course from the discipline-specific electives (Circuits basket) of BTech in ICDT.",
      "At least one course from the discipline-specific electives (Materials and Devices basket) of BTech in ICDT.",
    ],
    projectRule:
      "At most one EE 299/399/499 course can be counted. Students are usually expected to take project courses after completing at least two ICDT courses.",
  },
  {
    code: "MGMT",
    name: "Management",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Management beyond the base programme requirements.",
      "Consult the Management faculty and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "MSE",
    name: "Materials Engineering",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Materials Engineering beyond the base programme requirements.",
      "Consult the Materials Engineering department and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "MATH",
    name: "Mathematics",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Mathematics beyond the base programme requirements.",
      "Consult the Mathematics discipline and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "ME",
    name: "Mechanical Engineering",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Mechanical Engineering beyond the base programme requirements.",
      "Consult the Mechanical Engineering department and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "PHY",
    name: "Physics",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Physics beyond the base programme requirements.",
      "Consult the Physics discipline and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "QT",
    name: "Quantum Technologies",
    requiredCredits: 20,
    hasDetailedCourses: true,
    note: null,
    ref: "Senate 2025.2.7",
    summary: "Requires 2 mandatory courses (PH 202 & Quantum Technologies - Applications) plus at least 2 courses from the QT basket.",
    requirements: [
      "Two mandatory courses: PH 202 (Introduction to Quantum Physics) and Quantum Technologies – Applications (TBD).",
      "In addition, choose at least two courses from the Quantum Technologies basket to complete 20 credits.",
    ],
    projectRule:
      "At most one project course in the area of quantum technologies can be counted towards the minor requirement.",
  },
  {
    code: "ROBO",
    name: "Robotics",
    requiredCredits: 20,
    hasDetailedCourses: true,
    note: null,
    ref: "Senate 2020.4.15",
    summary: "Complete 20 additional credits from the approved Robotics list; at least one of ME 639 or ES 408 is mandatory.",
    requirements: [
      "At least one out of ME 639 (Introduction to Robotics) and ES 408 (Mechatronics) must be completed.",
      "Remaining credits may be chosen from the permitted courses below (beyond your required base curriculum).",
    ],
    projectRule:
      "Project-heavy area: up to 8 credits of independent project courses or special topics courses may be considered on the recommendation of the Head of Department and Dean of Academic Affairs.",
  },
  {
    code: "SAFETY",
    name: "Safety Engineering",
    requiredCredits: 20,
    hasDetailedCourses: false,
    note: "NOT_PUBLISHED",
    summary: "General 20-credit minor requirement applies. Specific course basket is not listed in Advisory 63 (Version 1.11, Sept 2026).",
    requirements: [
      "Complete 20 additional credits of courses in Safety Engineering beyond the base programme requirements.",
      "Consult the Safety Engineering group and your faculty adviser for approved courses.",
    ],
  },
  {
    code: "SUSDEV",
    name: "Sustainable Development",
    requiredCredits: 20,
    hasDetailedCourses: true,
    note: null,
    ref: "Advisory 63, Section G",
    summary: "Complete 20 credits spanning at least two different thematic areas.",
    thematicAreas: [
      "Water",
      "Pollution & Waste Management",
      "Energy",
      "Environment/Biodiversity/Earth Systems",
    ],
    requirements: [
      "Take 20 credits of courses from the approved Sustainable Development list below.",
      "Must include courses from at least two different thematic areas (Water; Pollution & Waste Management; Energy; Environment/Biodiversity/Earth Systems).",
    ],
  },
];

export const MINOR_COURSES: MinorCourse[] = [
  // --- Archaeological Sciences (Adv 63, section A) ---
  { minorCode: "ARCH", courseCode: "EH628", courseName: "The Prehistory of Homo Sapiens", credits: 4, isMandatory: false, note: null },
  { minorCode: "ARCH", courseCode: "HS326", courseName: "Harappan Civilization", credits: 4, isMandatory: false, note: null },
  { minorCode: "ARCH", courseCode: "HS425", courseName: "Introduction to Archaeology", credits: 4, isMandatory: false, note: null },
  { minorCode: "ARCH", courseCode: "HS508", courseName: "Introduction to Indian Knowledge Systems", credits: 4, isMandatory: false, note: null },
  { minorCode: "ARCH", courseCode: "HS510", courseName: "Perspectives on Indian Civilization", credits: 4, isMandatory: false, note: null },
  { minorCode: "ARCH", courseCode: "HS520", courseName: "Ancient Indian Architecture", credits: 4, isMandatory: false, note: null },
  { minorCode: "ARCH", courseCode: "IN304", courseName: "Ancient Indian Technology", credits: 4, isMandatory: false, note: null },
  { minorCode: "ARCH", courseCode: "IN402", courseName: "Human Evolution", credits: 4, isMandatory: false, note: null },

  // --- Artificial Intelligence (Adv 63, section H) ---
  { minorCode: "AI", courseCode: "CS303", courseName: "Mathematical Foundations for AI", credits: 4, isMandatory: true, note: "Mandatory" },
  { minorCode: "AI", courseCode: "ES204", courseName: "Digital Systems", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "AI", courseCode: "ES242", courseName: "Data Structures & Algorithms I", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "AI", courseCode: "ES244", courseName: "Signals, Systems & Random Processes", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "AI", courseCode: "ES245", courseName: "Control Systems", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "AI", courseCode: "ES335", courseName: "Machine Learning", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "AI", courseCode: "ES336", courseName: "Computer Organization & Architecture", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "AI", courseCode: "CS201", courseName: "Theory of Computing", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "AI", courseCode: "CS203", courseName: "Software Tools & Techniques for AI", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "AI", courseCode: "CS328", courseName: "Introduction to Data Science", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "AI", courseCode: "CS329", courseName: "Foundations for AI: Multiagent Systems", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "AI", courseCode: "CS613", courseName: "Natural Language Processing", credits: 4, isMandatory: false, note: "Elective" },
  { minorCode: "AI", courseCode: "ES666", courseName: "Computer Vision", credits: 4, isMandatory: false, note: "Elective" },
  { minorCode: "AI", courseCode: "ES667", courseName: "Deep Learning", credits: 4, isMandatory: false, note: "Elective" },

  // --- Biomedical Engineering (Adv 63, section B) ---
  { minorCode: "BME", courseCode: "BE303", courseName: "Bionanotechnology - Principles and Applications", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "BE304", courseName: "Introduction to Biomedical Engineering", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "BE403", courseName: "Stem Cells", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "BE601", courseName: "Applied Biological Engineering", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "BE603", courseName: "Biophysical Techniques", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "EE605", courseName: "Digital Image Processing", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "BE614", courseName: "Biostatistics", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "BE616", courseName: "Human Physiology", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "BE617", courseName: "Novel Drug Delivery Technologies: Fundamental Principles and Engineering", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "CL426", courseName: "Introduction to Biochemical Engineering", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "EE323", courseName: "Digital Signal Processing", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "EE606", courseName: "Applied Statistical Bioelectric Signal Analysis", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "ES244", courseName: "Signals, Systems and Random Processes", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "ES606", courseName: "Computational Neuroscience", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "ES623", courseName: "Biomolecular Material Science", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "ES641", courseName: "Electronic Instrumentation", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "ES655", courseName: "Medical Imaging Systems", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "ES656", courseName: "Human Robot Interaction", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "ES657", courseName: "Biomedical Ultrasound", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "HS638", courseName: "Disease, Health and Inequality", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "MS410", courseName: "Medical Products Industry: Quality and Regulations", credits: 4, isMandatory: false, note: null },
  { minorCode: "BME", courseCode: "MSE605", courseName: "Biomaterials for Tissue Regeneration", credits: 4, isMandatory: false, note: null },

  // --- Computational Mechanics (Adv 63, section C) ---
  { minorCode: "CM", courseCode: "MA_NUMENG", courseName: "Numerical Methods for Engineers", credits: 4, isMandatory: true, isTBD: true, note: "Mandatory — planned to be floated" },
  { minorCode: "CM", courseCode: "ES622", courseName: "Finite Element Methods", credits: 4, isMandatory: false, note: "At least 1 of ES622/ME605 required" },
  { minorCode: "CM", courseCode: "ME605", courseName: "Computational Fluid Dynamics", credits: 4, isMandatory: false, note: "At least 1 of ES622/ME605 required" },
  { minorCode: "CM", courseCode: "MSE203", courseName: "Introduction to Computational Materials Engineering", credits: 4, isMandatory: false, note: "Up to 3 courses (4–12 cr)" },
  { minorCode: "CM", courseCode: "MSE402", courseName: "Computational Process Design", credits: 4, isMandatory: false, note: "Up to 3 courses (4–12 cr)" },
  { minorCode: "CM", courseCode: "EH618", courseName: "Computational Tools for Earth System Modeling", credits: 4, isMandatory: false, note: "Up to 3 courses (4–12 cr)" },
  { minorCode: "CM", courseCode: "ES664", courseName: "Scientific Computing using C++", credits: 4, isMandatory: false, note: "Up to 3 courses (4–12 cr)" },
  { minorCode: "CM", courseCode: "CS616", courseName: "Distributed Systems and Cloud Computing", credits: 4, isMandatory: false, note: "Up to 3 courses (4–12 cr)" },
  { minorCode: "CM", courseCode: "ES658", courseName: "Molecular Simulations – Theory and Applications", credits: 4, isMandatory: false, note: "Up to 3 courses (4–12 cr)" },
  { minorCode: "CM", courseCode: "TBD_HPC", courseName: "High Performance Computing", credits: 4, isMandatory: false, isTBD: true, note: "TBD — Up to 3 courses (4–12 cr)" },
  { minorCode: "CM", courseCode: "TBD_DAV", courseName: "Data Analysis and Visualization", credits: 4, isMandatory: false, isTBD: true, note: "TBD — Up to 3 courses (4–12 cr)" },
  { minorCode: "CM", courseCode: "TBD_CMSE", courseName: "Computational Methods in Structural Engineering", credits: 4, isMandatory: false, isTBD: true, note: "TBD — Up to 3 courses (4–12 cr)" },

  // --- Computer Science and Engineering (Adv 63, section I) ---
  { minorCode: "CSE", courseCode: "ES242", courseName: "Data Structures & Algorithms I", credits: 4, isMandatory: true, note: "Mandatory (except AI-major students)" },
  { minorCode: "CSE", courseCode: "ES214", courseName: "Discrete Mathematics", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "CSE", courseCode: "ES204", courseName: "Digital Systems", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "CSE", courseCode: "ES336", courseName: "Computer Organization & Architecture", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "CSE", courseCode: "CS201", courseName: "Theory of Computing", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "CSE", courseCode: "CS202", courseName: "Software Tools & Techniques for CSE", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "CSE", courseCode: "CS329", courseName: "Foundations of AI: Multiagent Systems", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "CSE", courseCode: "CS330", courseName: "Operating Systems", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "CSE", courseCode: "CS331", courseName: "Computer Networks", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },

  // --- Data Analytics (Adv 63, section J) ---
  { minorCode: "DA", courseCode: "BE614", courseName: "Biostatistics", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "CE605", courseName: "Remote Sensing of Land and Water Resources", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "ES606", courseName: "Computational Neuroscience", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "CS328", courseName: "Introduction to Data Science", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "CS432", courseName: "Databases", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "CS613", courseName: "Natural Language Processing", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "EE605", courseName: "Digital Image Processing", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "EE606", courseName: "Applied Statistical Bioelectric Signal Analysis", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "EE609", courseName: "Advanced Signal Processing", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "EE645", courseName: "3D Computer Vision", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "ES242", courseName: "Data Structures and Algorithms I", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "ES301", courseName: "Data Structures and Algorithms II", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "ES404", courseName: "Networks and Complex Systems", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "ES410", courseName: "Introduction to Inverse Modelling in Physical Sciences", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "ES411", courseName: "Topics in Complexity Science", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "ES413", courseName: "Deep Learning", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "ES612", courseName: "Artificial Intelligence", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "ES615", courseName: "Nature Inspired Computing", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "ES617", courseName: "Design of Experiments", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "ES634", courseName: "Applied Multivariate Data Analysis", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "ES645", courseName: "Optimization Methods for Machine Learning", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "HS523", courseName: "Quantitative Research Methods in Social Sciences", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "MA632", courseName: "Applied Statistics", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "ES335", courseName: "Machine Learning", credits: 4, isMandatory: false, note: null },
  { minorCode: "DA", courseCode: "EH615", courseName: "Statistical Seismology", credits: 4, isMandatory: false, note: null },

  // --- ICDT (Adv 63, section D) ---
  { minorCode: "ICDT", courseCode: "EE322", courseName: "Analog & Mixed-Signal Circuits", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "ICDT", courseCode: "EE227", courseName: "CMOS Circuit Design", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "ICDT", courseCode: "ES336", courseName: "Computer Organization & Architecture", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "ICDT", courseCode: "ES204", courseName: "Digital Systems", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "ICDT", courseCode: "ES247", courseName: "Integrated Circuit Fabrication & Manufacturing", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "ICDT", courseCode: "EE226", courseName: "Semiconductor Devices", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "ICDT", courseCode: "EE501", courseName: "Semiconductor Material & Device Characterization", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "ICDT", courseCode: "EE504", courseName: "Semiconductor Package Assembly & Manufacturing", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },
  { minorCode: "ICDT", courseCode: "EE503", courseName: "Thin Film Science & Vacuum Technology", credits: 4, isMandatory: false, note: "Core option (need ≥2)" },

  // --- Quantum Technologies (Adv 63, section E) ---
  { minorCode: "QT", courseCode: "PH202", courseName: "Introduction to Quantum Physics", credits: 4, isMandatory: true, note: "Mandatory" },
  { minorCode: "QT", courseCode: "QT_APPS", courseName: "Quantum Technologies - Applications", credits: 4, isMandatory: true, isTBD: true, note: "Mandatory — TBD" },
  { minorCode: "QT", courseCode: "TBD_QTLAB", courseName: "Basic Laboratory for Quantum Technologies", credits: 4, isMandatory: false, isTBD: true, note: "TBD — Basket (need ≥2)" },
  { minorCode: "QT", courseCode: "TBD_SSP", courseName: "Solid State Physics", credits: 4, isMandatory: false, isTBD: true, note: "TBD — Basket (need ≥2)" },
  { minorCode: "QT", courseCode: "TBD_QMAT", courseName: "Introduction to Quantum Materials", credits: 4, isMandatory: false, isTBD: true, note: "TBD — Basket (need ≥2)" },
  { minorCode: "QT", courseCode: "TBD_QSENS", courseName: "Introduction to Quantum Sensing", credits: 4, isMandatory: false, isTBD: true, note: "TBD — Basket (need ≥2)" },
  { minorCode: "QT", courseCode: "PH616", courseName: "Quantum Optics", credits: 4, isMandatory: false, note: "Basket (need ≥2)" },
  { minorCode: "QT", courseCode: "PH643", courseName: "Quantum Computation and Information", credits: 4, isMandatory: false, note: "Basket (need ≥2)" },

  // --- Robotics (Adv 63, section F) ---
  { minorCode: "ROBO", courseCode: "ES408", courseName: "Mechatronics", credits: 4, isMandatory: false, note: "At least 1 of ES408/ME639 required" },
  { minorCode: "ROBO", courseCode: "ME639", courseName: "Introduction to Robotics", credits: 4, isMandatory: false, note: "At least 1 of ES408/ME639 required" },
  { minorCode: "ROBO", courseCode: "ES321", courseName: "Dynamics and Vibration", credits: 4, isMandatory: false, note: null },
  { minorCode: "ROBO", courseCode: "ES332", courseName: "Control Systems", credits: 4, isMandatory: false, note: null },
  { minorCode: "ROBO", courseCode: "ES613", courseName: "Modern Control Theory", credits: 4, isMandatory: false, note: null },
  { minorCode: "ROBO", courseCode: "ES616", courseName: "Digital Control Systems", credits: 4, isMandatory: false, note: null },
  { minorCode: "ROBO", courseCode: "ES637", courseName: "Mathematical Foundations for Computer Vision and Graphics", credits: 4, isMandatory: false, note: null },
  { minorCode: "ROBO", courseCode: "ES641", courseName: "Electronic Instrumentation", credits: 4, isMandatory: false, note: null },
  { minorCode: "ROBO", courseCode: "ES642", courseName: "Control of Nonlinear Dynamical Systems", credits: 4, isMandatory: false, note: null },
  { minorCode: "ROBO", courseCode: "ES656", courseName: "Human-Robot Interaction", credits: 4, isMandatory: false, note: null },
  { minorCode: "ROBO", courseCode: "ES666", courseName: "Computer Vision", credits: 4, isMandatory: false, note: null },
  { minorCode: "ROBO", courseCode: "ME322", courseName: "Synthesis and Analysis of Mechanisms", credits: 4, isMandatory: false, note: null },

  // --- Sustainable Development (Adv 63, section G) ---
  { minorCode: "SUSDEV", courseCode: "CE605", courseName: "Remote Sensing of Land and Water Resources", credits: 4, isMandatory: false, thematicArea: "Water", note: "Water" },
  { minorCode: "SUSDEV", courseCode: "CE611", courseName: "Advanced Engineering Hydrology", credits: 4, isMandatory: false, thematicArea: "Water", note: "Water" },
  { minorCode: "SUSDEV", courseCode: "CE634", courseName: "Air Pollution Control Engineering", credits: 4, isMandatory: false, thematicArea: "Pollution & Waste Management", note: "Pollution & Waste Management" },
  { minorCode: "SUSDEV", courseCode: "CE637", courseName: "Infrastructure Systems: Planning and Management", credits: 4, isMandatory: false, thematicArea: "Water", note: "Water" },
  { minorCode: "SUSDEV", courseCode: "CE691-VI", courseName: "Special Topics in Civil Engineering: Domestic Wastewater Engineering (Treatment and Reuse)", credits: 4, isMandatory: false, thematicArea: "Pollution & Waste Management", note: "Pollution & Waste Management" },
  { minorCode: "SUSDEV", courseCode: "CE691-VII", courseName: "Special Topics in Civil Engineering: Engineering Practices in Drinking Water Treatment", credits: 4, isMandatory: false, thematicArea: "Pollution & Waste Management", note: "Pollution & Waste Management" },
  { minorCode: "SUSDEV", courseCode: "EE426", courseName: "Electric Vehicle Technology", credits: 4, isMandatory: false, thematicArea: "Energy", note: "Energy" },
  { minorCode: "SUSDEV", courseCode: "EE691-V", courseName: "Special Topics in Electrical Engineering: Regulation of Electric Sector", credits: 4, isMandatory: false, thematicArea: "Energy", note: "Energy" },
  { minorCode: "SUSDEV", courseCode: "EE691-VII", courseName: "Special Topics in Electrical Engineering: Economics of Regulation in India", credits: 4, isMandatory: false, thematicArea: "Energy", note: "Energy" },
  { minorCode: "SUSDEV", courseCode: "EH602", courseName: "River Morphology and Ecology", credits: 4, isMandatory: false, thematicArea: "Water", note: "Water" },
  { minorCode: "SUSDEV", courseCode: "EH605", courseName: "Modelling of Earth System & Sustainability", credits: 4, isMandatory: false, thematicArea: "Environment/Biodiversity/Earth Systems", note: "Environment/Biodiversity/Earth Systems" },
  { minorCode: "SUSDEV", courseCode: "EH608", courseName: "Biodiversity Conservation and Sustainable Development", credits: 4, isMandatory: false, thematicArea: "Environment/Biodiversity/Earth Systems", note: "Environment/Biodiversity/Earth Systems" },
  { minorCode: "SUSDEV", courseCode: "EH612", courseName: "Ocean and Global Change", credits: 4, isMandatory: false, thematicArea: "Water", note: "Water" },
  { minorCode: "SUSDEV", courseCode: "EH691", courseName: "Data Analysis for Earth System Sciences", credits: 4, isMandatory: false, thematicArea: "Environment/Biodiversity/Earth Systems", note: "Environment/Biodiversity/Earth Systems" },
  { minorCode: "SUSDEV", courseCode: "ES632", courseName: "Energy Systems", credits: 4, isMandatory: false, thematicArea: "Energy", note: "Energy" },
  { minorCode: "SUSDEV", courseCode: "ES635", courseName: "Water Quality Engineering", credits: 4, isMandatory: false, thematicArea: "Pollution & Waste Management", note: "Pollution & Waste Management" },
  { minorCode: "SUSDEV", courseCode: "ES663", courseName: "Smart Renewable Energy Systems", credits: 4, isMandatory: false, thematicArea: "Energy", note: "Energy" },
  { minorCode: "SUSDEV", courseCode: "ES665", courseName: "Advanced Transportation Electrification Technology", credits: 4, isMandatory: false, thematicArea: "Energy", note: "Energy" },
  { minorCode: "SUSDEV", courseCode: "HS515", courseName: "Politics of the Environment", credits: 4, isMandatory: false, thematicArea: "Environment/Biodiversity/Earth Systems", note: "Environment/Biodiversity/Earth Systems" },
  { minorCode: "SUSDEV", courseCode: "IN304", courseName: "Ancient Indian Technology", credits: 4, isMandatory: false, thematicArea: "Environment/Biodiversity/Earth Systems", note: "Environment/Biodiversity/Earth Systems" },
];
