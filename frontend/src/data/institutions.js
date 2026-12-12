export const institutions = [
  {
    id: "NG-ABSU",
    name: "Abia State University",
    country: "NG",
    institutionType: "University",
    status: "Under Review",
  },
  {
    id: "NG-UNILAG",
    name: "University of Lagos",
    country: "NG",
    institutionType: "University",
    status: "Under Review",
  },
  {
    id: "GH-UG",
    name: "University of Ghana",
    country: "GH",
    institutionType: "University",
    status: "Under Review",
  },
  {
    id: "KE-UON",
    name: "University of Nairobi",
    country: "KE",
    institutionType: "University",
    status: "Under Review",
  },
  {
    id: "ZA-UOC",
    name: "University of Cape Town",
    country: "ZA",
    institutionType: "University",
    status: "Under Review",
  },
  {
    id: "GB-UCL",
    name: "University College London",
    country: "GB",
    institutionType: "University",
    status: "Under Review",
  },
  {
    id: "GB-OXF",
    name: "University of Oxford",
    country: "GB",
    institutionType: "University",
    status: "Under Review",
  },
  {
    id: "US-HARVARD",
    name: "Harvard University",
    country: "US",
    institutionType: "University",
    status: "Under Review",
  },
  {
    id: "CA-TORONTO",
    name: "University of Toronto",
    country: "CA",
    institutionType: "University",
    status: "Under Review",
  },
  {
    id: "IN-AIIMS",
    name: "All India Institute of Medical Sciences, New Delhi",
    country: "IN",
    institutionType: "Recognised Professional Training Institution",
    status: "Under Review",
  },
  {
    id: "AU-SYDNEY",
    name: "The University of Sydney",
    country: "AU",
    institutionType: "University",
    status: "Under Review",
  },
  {
    id: "BR-USP",
    name: "University of São Paulo",
    country: "BR",
    institutionType: "University",
    status: "Under Review",
  },
];

export function getInstitutionsByCountry(countryCode) {
  return institutions.filter(
    (institution) => institution.country === countryCode
  );
}

export function searchInstitutions(searchTerm = "") {
  const term = searchTerm.trim().toLowerCase();

  if (!term) return institutions;

  return institutions.filter((institution) =>
    institution.name.toLowerCase().includes(term)
  );
}
