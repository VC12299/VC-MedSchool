export const courseRelationships = {
  "Anatomy": [
    "Medicine and Surgery",
    "Nursing",
    "Dentistry",
    "Physiotherapy",
    "Occupational Therapy",
    "Veterinary Medicine",
    "Optometry",
    "Biomedical Science",
  ],

  "Physiology": [
    "Medicine and Surgery",
    "Nursing",
    "Dentistry",
    "Pharmacy",
    "Physiotherapy",
    "Optometry",
    "Biomedical Science",
  ],

  "Biochemistry": [
    "Medicine and Surgery",
    "Pharmacy",
    "Nursing",
    "Medical Laboratory Science",
    "Biomedical Science",
    "Veterinary Medicine",
  ],

  "Pharmacology": [
    "Medicine and Surgery",
    "Pharmacy",
    "Nursing",
    "Dentistry",
    "Veterinary Medicine",
  ],

  "Medical Microbiology": [
    "Medicine and Surgery",
    "Medical Laboratory Science",
    "Nursing",
    "Pharmacy",
    "Biomedical Science",
  ],

  "Immunology": [
    "Medicine and Surgery",
    "Medical Laboratory Science",
    "Pharmacy",
    "Nursing",
    "Biomedical Science",
  ],

  "Pathology": [
    "Medicine and Surgery",
    "Medical Laboratory Science",
    "Dentistry",
    "Nursing",
    "Veterinary Medicine",
  ],

  "Histology": [
    "Medicine and Surgery",
    "Dentistry",
    "Nursing",
    "Biomedical Science",
  ],

  "Embryology": [
    "Medicine and Surgery",
    "Nursing",
    "Midwifery",
    "Dentistry",
  ],

  "Neuroscience": [
    "Medicine and Surgery",
    "Physiotherapy",
    "Occupational Therapy",
    "Nursing",
    "Biomedical Science",
  ],

  "Epidemiology": [
    "Public Health",
    "Medicine and Surgery",
    "Nursing",
    "Medical Laboratory Science",
    "Veterinary Medicine",
  ],

  "Biostatistics": [
    "Public Health",
    "Medicine and Surgery",
    "Nursing",
    "Biomedical Science",
  ],

  "Human Nutrition": [
    "Human Nutrition and Dietetics",
    "Medicine and Surgery",
    "Nursing",
    "Public Health",
  ],

  "Medical Imaging": [
    "Radiography and Medical Imaging",
    "Medicine and Surgery",
    "Nursing",
  ],

  "Clinical Pharmacy": [
    "Pharmacy",
    "Medicine and Surgery",
    "Nursing",
  ],

  "Optics and Refraction": [
    "Optometry",
  ],

  "Musculoskeletal Physiotherapy": [
    "Physiotherapy",
    "Medicine and Surgery",
    "Occupational Therapy",
  ],

  "Audiology and Hearing Science": [
    "Audiology",
    "Medicine and Surgery",
    "Speech and Language Therapy",
  ],
};

export function getRelatedProgrammes(courseName) {
  return courseRelationships[courseName] || [];
}
