export const DOCUMENT_CATEGORIES = {
  calendar: "Co-curricular Calendar",
  teaching: "Teaching Vacancies",
  nonTeaching: "Non-Teaching Vacancies",
};

// Only absolute HTTP(S) or root-relative file links are rendered.
export const isDocumentUrl = (value: string | null): value is string => {
  if (!value) return false;
  return /^https?:\/\//i.test(value) || /^\/(?!\/|\\)/.test(value);
};

