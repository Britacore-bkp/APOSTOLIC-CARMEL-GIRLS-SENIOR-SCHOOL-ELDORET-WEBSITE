// Add school-approved details here when supplied. Empty lists render no profile placeholders.
export type StaffProfile = {
  name: string;
  image: string;
  role: string;
  subjects?: string;
  boardingMistress?: boolean;
};
export const academicStaff: StaffProfile[] = [];
export const supportStaff: StaffProfile[] = [];

export type AlumniStory = {
  name: string;
  title: string;
  videoUrl: string; // A YouTube watch/share URL or school-hosted MP4/WebM.
};
export const alumniStories: AlumniStory[] = [];
export const alumniContact: { name: string; email?: string; phone?: string } | null = null;
