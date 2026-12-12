export const resourceTypes = [
  "PDF",
  "Image",
  "Document",
  "Video",
  "Lecture Notes",
  "Interactive Lesson",
  "Quiz",
  "Reference",
];

export const resourceSources = [
  "Founder-uploaded",
  "Educator-uploaded",
  "Student-contributed",
  "AI-generated",
  "External video",
];

export const resourceStatuses = [
  "Draft",
  "Under review",
  "Reviewed",
  "Approved",
  "Rejected",
  "Institution-specific",
];

export const learningResources = [];

export function createLearningResource({
  title,
  type,
  course,
  topic,
  source,
  uploadedBy,
  originalFile,
}) {
  if (!title || !type || !course || !source) {
    throw new Error("Title, type, course and source are required.");
  }

  return {
    id: crypto.randomUUID(),
    title,
    type,
    course,
    topic: topic || "",
    source,
    uploadedBy: uploadedBy || "Unassigned",
    originalFile: originalFile || null,
    originalPreserved: true,
    aiDerivative: null,
    status: "Draft",
    createdAt: new Date().toISOString(),
    reviewedBy: null,
    approvedAt: null,
    institutionId: null,
    visibility: "Private until approved",
  };
}

export function updateResourceStatus(resource, status, reviewer = null) {
  if (!resourceStatuses.includes(status)) {
    throw new Error("Invalid resource status.");
  }

  return {
    ...resource,
    status,
    reviewedBy: reviewer,
    approvedAt:
      status === "Approved" ? new Date().toISOString() : null,
    visibility:
      status === "Approved" ? "Approved for publication" : "Private until approved",
  };
}
