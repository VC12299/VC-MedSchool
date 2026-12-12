export const courseContent = [
  {
    id: "anatomy",
    course: "Anatomy",
    topics: [
      {
        id: "anatomical-terminology",
        name: "Introduction to Human Anatomy",
        subtopics: [
          "Definition and branches of anatomy",
          "Anatomical position",
          "Anatomical planes and sections",
          "Directional and positional terms",
          "Body cavities",
        ],
        learningResources: [],
      },
      {
        id: "skeletal-system",
        name: "Skeletal System",
        subtopics: [
          "Classification of bones",
          "Structure of a typical bone",
          "Axial skeleton",
          "Appendicular skeleton",
          "Joints and articulations",
        ],
        learningResources: [],
      },
      {
        id: "muscular-system",
        name: "Muscular System",
        subtopics: [
          "Classification of muscles",
          "Skeletal muscle structure",
          "Muscles of the upper limb",
          "Muscles of the lower limb",
          "Muscles of the trunk",
        ],
        learningResources: [],
      },
    ],
  },
  {
    id: "physiology",
    course: "Physiology",
    topics: [
      {
        id: "cell-physiology",
        name: "Cell Physiology",
        subtopics: [
          "Cell structure and function",
          "Cell membrane",
          "Membrane transport",
          "Resting membrane potential",
          "Cell signalling",
        ],
        learningResources: [],
      },
      {
        id: "blood-physiology",
        name: "Blood Physiology",
        subtopics: [
          "Composition and functions of blood",
          "Red blood cells",
          "White blood cells",
          "Platelets",
          "Blood groups and haemostasis",
        ],
        learningResources: [],
      },
      {
        id: "cardiovascular-physiology",
        name: "Cardiovascular Physiology",
        subtopics: [
          "Structure and function of the heart",
          "Cardiac cycle",
          "Cardiac output",
          "Blood pressure",
          "Regulation of circulation",
        ],
        learningResources: [],
      },
    ],
  },
  {
    id: "biochemistry",
    course: "Biochemistry",
    topics: [
      {
        id: "carbohydrates",
        name: "Carbohydrate Biochemistry",
        subtopics: [
          "Classification of carbohydrates",
          "Monosaccharides",
          "Disaccharides",
          "Polysaccharides",
          "Carbohydrate metabolism",
        ],
        learningResources: [],
      },
      {
        id: "proteins",
        name: "Protein Biochemistry",
        subtopics: [
          "Amino acids",
          "Peptide bonds",
          "Levels of protein structure",
          "Protein functions",
          "Enzymes",
        ],
        learningResources: [],
      },
    ],
  },
  {
    id: "pharmacology",
    course: "Pharmacology",
    topics: [
      {
        id: "general-pharmacology",
        name: "General Pharmacology",
        subtopics: [
          "Introduction to pharmacology",
          "Drug classification",
          "Routes of drug administration",
          "Pharmacokinetics",
          "Pharmacodynamics",
          "Drug safety and adverse effects",
        ],
        learningResources: [],
      },
    ],
  },
  {
    id: "medical-microbiology",
    course: "Medical Microbiology",
    topics: [
      {
        id: "bacteriology",
        name: "Bacteriology",
        subtopics: [
          "Introduction to bacteria",
          "Bacterial structure",
          "Bacterial classification",
          "Bacterial growth",
          "Bacterial pathogenesis",
        ],
        learningResources: [],
      },
      {
        id: "virology",
        name: "Virology",
        subtopics: [
          "Introduction to viruses",
          "Viral structure",
          "Viral replication",
          "Viral classification",
          "Viral diseases",
        ],
        learningResources: [],
      },
    ],
  },
];

export const learningResourceTypes = [
  "PDF",
  "Image",
  "Video",
  "Lecture Notes",
  "Interactive Lesson",
  "Quiz",
  "Reference",
];

export const learningResourceStatuses = [
  "AI-generated",
  "Founder-uploaded",
  "Educator-uploaded",
  "Student-contributed",
  "Under review",
  "Reviewed",
  "Approved",
  "Institution-specific",
];

export function getCourseContent(courseName) {
  return courseContent.find(
    (item) => item.course.toLowerCase() === courseName.toLowerCase()
  );
}

export function getTopicContent(courseName, topicId) {
  const course = getCourseContent(courseName);
  return course?.topics.find((topic) => topic.id === topicId);
}
