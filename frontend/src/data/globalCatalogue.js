import { institutions } from "./institutions";
import { countries } from "./countries";

export const catalogueHierarchy = [
  "Country",
  "Institution",
  "Institution Type",
  "Programme",
  "Qualification",
  "Academic Level/Year",
  "Semester/Term",
  "Course",
  "Topic",
  "Subtopic",
  "Learning Resources",
];

export const institutionTypes = [
  "University",
  "Polytechnic",
  "College",
  "Recognised Professional Training Institution",
];

export const programmes = [
  { id: "med", name: "Medicine and Surgery", category: "Clinical Sciences" },
  { id: "nursing", name: "Nursing", category: "Allied Health Sciences" },
  { id: "dentistry", name: "Dentistry", category: "Clinical Sciences" },
  { id: "pharmacy", name: "Pharmacy", category: "Pharmaceutical Sciences" },
  { id: "optometry", name: "Optometry", category: "Clinical Sciences" },
  { id: "midwifery", name: "Midwifery", category: "Allied Health Sciences" },
  { id: "vet", name: "Veterinary Medicine", category: "Clinical Sciences" },
  { id: "physio", name: "Physiotherapy", category: "Allied Health Sciences" },
  { id: "occupational", name: "Occupational Therapy", category: "Allied Health Sciences" },
  { id: "medlab", name: "Medical Laboratory Science", category: "Laboratory Sciences" },
  { id: "publichealth", name: "Public Health", category: "Public Health Sciences" },
  { id: "radiography", name: "Radiography and Medical Imaging", category: "Imaging Sciences" },
  { id: "nutrition", name: "Human Nutrition and Dietetics", category: "Health Sciences" },
  { id: "audiology", name: "Audiology", category: "Allied Health Sciences" },
  { id: "speech", name: "Speech and Language Therapy", category: "Allied Health Sciences" },
  { id: "biomed", name: "Biomedical Science", category: "Biomedical Sciences" },
  { id: "biomedicalengineering", name: "Biomedical Engineering", category: "Engineering and Health Technology" },
  { id: "anatomy", name: "Human Anatomy", category: "Basic Medical Sciences" },
  { id: "physiology", name: "Human Physiology", category: "Basic Medical Sciences" },
  { id: "biochemistry", name: "Medical Biochemistry", category: "Basic Medical Sciences" },
];

export const qualifications = [
  "Certificate",
  "Diploma",
  "Higher National Diploma",
  "Bachelor's Degree",
  "Professional Degree",
  "Postgraduate Diploma",
  "Master's Degree",
  "Doctoral Degree",
  "Professional Certification",
];

export const academicLevels = [
  "Foundation or Preparatory Level",
  "Year 1",
  "Year 2",
  "Year 3",
  "Year 4",
  "Year 5",
  "Year 6",
  "Postgraduate Level",
  "Professional Training Level",
];

export const globalCatalogue = {
  countries,
  institutions,
  institutionTypes,
  programmes,
  qualifications,
  academicLevels,
  semesters: [],
  courses: [
    { id: 1, name: "Anatomy", category: "Basic Medical Sciences", programme: "Multiple programmes" },
    { id: 2, name: "Physiology", category: "Basic Medical Sciences", programme: "Multiple programmes" },
    { id: 3, name: "Biochemistry", category: "Basic Medical Sciences", programme: "Multiple programmes" },
    { id: 4, name: "Pharmacology", category: "Medical Sciences", programme: "Medicine and Pharmacy" },
    { id: 5, name: "Community Health", category: "Public Health Sciences", programme: "Multiple programmes" },
    { id: 6, name: "Nursing Science", category: "Nursing Sciences", programme: "Nursing" },
    { id: 7, name: "Histology", category: "Basic Medical Sciences", programme: "Medicine and Biomedical Science" },
    { id: 8, name: "Embryology", category: "Basic Medical Sciences", programme: "Medicine and Dentistry" },
    { id: 9, name: "Medical Genetics", category: "Basic Medical Sciences", programme: "Medicine and Biomedical Science" },
    { id: 10, name: "Neuroscience", category: "Basic Medical Sciences", programme: "Multiple programmes" },
    { id: 11, name: "Medical Microbiology", category: "Medical Sciences", programme: "Medicine and Medical Laboratory Science" },
    { id: 12, name: "Immunology", category: "Medical Sciences", programme: "Medicine and Biomedical Science" },
    { id: 13, name: "Pathology", category: "Medical Sciences", programme: "Medicine and Medical Laboratory Science" },
    { id: 14, name: "Haematology", category: "Medical Laboratory Sciences", programme: "Medicine and Medical Laboratory Science" },
    { id: 15, name: "Clinical Chemistry", category: "Medical Laboratory Sciences", programme: "Medical Laboratory Science" },
    { id: 16, name: "Histopathology", category: "Medical Laboratory Sciences", programme: "Medical Laboratory Science" },
    { id: 17, name: "Medical Parasitology", category: "Medical Laboratory Sciences", programme: "Medicine and Medical Laboratory Science" },
    { id: 18, name: "Internal Medicine", category: "Clinical Sciences", programme: "Medicine and Surgery" },
    { id: 19, name: "General Surgery", category: "Clinical Sciences", programme: "Medicine and Surgery" },
    { id: 20, name: "Paediatrics", category: "Clinical Sciences", programme: "Medicine and Nursing" },
    { id: 21, name: "Obstetrics and Gynaecology", category: "Clinical Sciences", programme: "Medicine and Midwifery" },
    { id: 22, name: "Psychiatry", category: "Clinical Sciences", programme: "Medicine and Mental Health" },
    { id: 23, name: "Dermatology", category: "Clinical Sciences", programme: "Medicine and Surgery" },
    { id: 24, name: "Ophthalmology", category: "Clinical Sciences", programme: "Medicine and Optometry" },
    { id: 25, name: "Emergency Medicine", category: "Clinical Sciences", programme: "Medicine and Emergency Medical Care" },
    { id: 26, name: "Clinical Pharmacy", category: "Pharmaceutical Sciences", programme: "Pharmacy" },
    { id: 27, name: "Pharmaceutics", category: "Pharmaceutical Sciences", programme: "Pharmacy" },
    { id: 28, name: "Pharmaceutical Chemistry", category: "Pharmaceutical Sciences", programme: "Pharmacy" },
    { id: 29, name: "Pharmacognosy", category: "Pharmaceutical Sciences", programme: "Pharmacy" },
    { id: 30, name: "Optics and Refraction", category: "Optometry Sciences", programme: "Optometry" },
    { id: 31, name: "Ocular Anatomy and Physiology", category: "Optometry Sciences", programme: "Optometry" },
    { id: 32, name: "Musculoskeletal Physiotherapy", category: "Rehabilitation Sciences", programme: "Physiotherapy" },
    { id: 33, name: "Neurological Physiotherapy", category: "Rehabilitation Sciences", programme: "Physiotherapy" },
    { id: 34, name: "Occupational Therapy Practice", category: "Rehabilitation Sciences", programme: "Occupational Therapy" },
    { id: 35, name: "Medical Imaging", category: "Imaging Sciences", programme: "Radiography" },
    { id: 36, name: "Radiographic Anatomy", category: "Imaging Sciences", programme: "Radiography" },
    { id: 37, name: "Human Nutrition", category: "Health Sciences", programme: "Nutrition and Dietetics" },
    { id: 38, name: "Maternal and Child Health", category: "Public Health Sciences", programme: "Nursing and Midwifery" },
    { id: 39, name: "Epidemiology", category: "Public Health Sciences", programme: "Public Health" },
    { id: 40, name: "Biostatistics", category: "Public Health Sciences", programme: "Public Health" },
    { id: 41, name: "Biomedical Instrumentation", category: "Engineering and Health Technology", programme: "Biomedical Engineering" },
    { id: 42, name: "Veterinary Anatomy", category: "Veterinary Sciences", programme: "Veterinary Medicine" },
    { id: 43, name: "Veterinary Pathology", category: "Veterinary Sciences", programme: "Veterinary Medicine" },
    { id: 44, name: "Audiology and Hearing Science", category: "Allied Health Sciences", programme: "Audiology" },
    { id: 45, name: "Speech and Language Development", category: "Allied Health Sciences", programme: "Speech and Language Therapy" },
  ],
  topics: [],
  subtopics: [],
  learningResources: [],
};

export function searchGlobalCatalogue(searchTerm) {
  const query = searchTerm.trim().toLowerCase();

  if (!query) return [];

  return [
    ...globalCatalogue.courses.map((item) => ({
      ...item,
      type: "Course",
    })),
    ...globalCatalogue.programmes.map((item) => ({
      ...item,
      type: "Programme",
    })),
  ].filter((item) =>
    `${item.name} ${item.category || ""} ${item.programme || ""}`
      .toLowerCase()
      .includes(query)
  );
}
