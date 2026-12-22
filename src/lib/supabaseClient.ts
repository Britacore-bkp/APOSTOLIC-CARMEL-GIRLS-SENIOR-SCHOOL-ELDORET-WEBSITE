import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://zgqiqwjtxktvtxbpfuvv.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_aco7dUHTSKDGDumfoLIulQ_E1rX6VyW";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    storage: localStorage,
  },
});

export type EventRow = {
  id: string;
  date: string;
  title: string;
  description?: string | null;
  published: boolean;
  sort_order: number;
  created_at?: string;
};

export type MediaVideoRow = {
  id: string;
  title: string;
  description: string | null;
  youtube_url: string;
  published: boolean;
  sort_order: number;
  created_at?: string;
};

export type MediaPhotoRow = {
  id: string;
  caption: string;
  alt_text: string | null;
  image_url: string | null;
  file_path: string | null;
  published: boolean;
  sort_order: number;
  created_at?: string;
};

export const MEDIA_BUCKET = "media";

export type DownloadRow = {
  id: string;
  name: string;
  category: string;
  file_name: string | null;
  file_url: string | null;
  published: boolean;
  sort_order: number;
  created_at?: string;
};

export const DOWNLOADS_BUCKET = "downloads";

export type ContactMessageRow = {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  created_at?: string;
};

export type StaffApplicationRow = {
  id: string;
  name: string;
  qualification: string;
  experience: string;
  cv_file_name: string | null;
  cv_file_path?: string | null;
  read: boolean;
  created_at?: string;
};

export type AdmissionRow = {
  id: string;
  student_name: string;
  parent_name: string;
  contact: string;
  email: string;
  previous_school: string | null;
  grade: string;
  pathway: string;
  heard_about: string;
  read: boolean;
  created_at?: string;
};

export type AlumniAssociationRow = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  graduation_year: string | null;
  current_occupation: string | null;
  location: string | null;
  feedback: string | null;
  support_areas: string[] | null;
  read: boolean;
  created_at?: string;
};
