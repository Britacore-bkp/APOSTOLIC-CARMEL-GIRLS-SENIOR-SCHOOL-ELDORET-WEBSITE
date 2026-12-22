-- Apostolic Carmel website schema for Supabase
-- Covers the current public site + admin dashboard data flows.

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  date text not null,
  title text not null,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.downloads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'General',
  file_name text,
  file_url text,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.staff_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  qualification text not null,
  experience text not null,
  cv_file_name text,
  cv_file_path text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.staff_applications add column if not exists cv_file_path text;

create index if not exists events_sort_order_idx on public.events (sort_order);
create index if not exists events_published_sort_order_idx on public.events (published, sort_order);
create index if not exists downloads_sort_order_idx on public.downloads (sort_order);
create index if not exists downloads_published_sort_order_idx on public.downloads (published, sort_order);
create index if not exists contact_messages_created_at_idx on public.contact_messages (created_at desc);
create index if not exists contact_messages_read_idx on public.contact_messages (read);
create index if not exists staff_applications_created_at_idx on public.staff_applications (created_at desc);
create index if not exists staff_applications_read_idx on public.staff_applications (read);

drop trigger if exists set_events_updated_at on public.events;
create trigger set_events_updated_at
before update on public.events
for each row
execute function public.set_updated_at();

drop trigger if exists set_downloads_updated_at on public.downloads;
create trigger set_downloads_updated_at
before update on public.downloads
for each row
execute function public.set_updated_at();

alter table public.admin_users enable row level security;
alter table public.events enable row level security;
alter table public.downloads enable row level security;
alter table public.contact_messages enable row level security;
alter table public.staff_applications enable row level security;

drop policy if exists "admins can view own admin record" on public.admin_users;
create policy "admins can view own admin record"
on public.admin_users
for select
to authenticated
using (user_id = auth.uid());

drop policy if exists "public can read published events" on public.events;
create policy "public can read published events"
on public.events
for select
to anon, authenticated
using (published = true or public.is_admin());

drop policy if exists "admins can insert events" on public.events;
create policy "admins can insert events"
on public.events
for insert
to authenticated
with check (public.is_admin());

drop policy if exists "admins can update events" on public.events;
create policy "admins can update events"
on public.events
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "admins can delete events" on public.events;
create policy "admins can delete events"
on public.events
for delete
to authenticated
using (public.is_admin());

drop policy if exists "public can read published downloads" on public.downloads;
create policy "public can read published downloads"
on public.downloads
for select
to anon, authenticated
using (published = true or public.is_admin());

drop policy if exists "admins can insert downloads" on public.downloads;
create policy "admins can insert downloads"
on public.downloads
for insert
to authenticated
with check (public.is_admin());

drop policy if exists "admins can update downloads" on public.downloads;
create policy "admins can update downloads"
on public.downloads
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "admins can delete downloads" on public.downloads;
create policy "admins can delete downloads"
on public.downloads
for delete
to authenticated
using (public.is_admin());

drop policy if exists "public can insert contact messages" on public.contact_messages;
create policy "public can insert contact messages"
on public.contact_messages
for insert
to anon, authenticated
with check (
  char_length(trim(name)) > 0
  and char_length(trim(email)) > 0
  and char_length(trim(message)) > 0
);

drop policy if exists "admins can read contact messages" on public.contact_messages;
create policy "admins can read contact messages"
on public.contact_messages
for select
to authenticated
using (public.is_admin());

drop policy if exists "admins can update contact messages" on public.contact_messages;
create policy "admins can update contact messages"
on public.contact_messages
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "admins can delete contact messages" on public.contact_messages;
create policy "admins can delete contact messages"
on public.contact_messages
for delete
to authenticated
using (public.is_admin());

drop policy if exists "public can insert staff applications" on public.staff_applications;
create policy "public can insert staff applications"
on public.staff_applications
for insert
to anon, authenticated
with check (
  char_length(trim(name)) > 0
  and char_length(trim(qualification)) > 0
  and char_length(trim(experience)) > 0
);

drop policy if exists "admins can read staff applications" on public.staff_applications;
create policy "admins can read staff applications"
on public.staff_applications
for select
to authenticated
using (public.is_admin());

drop policy if exists "admins can update staff applications" on public.staff_applications;
create policy "admins can update staff applications"
on public.staff_applications
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "admins can delete staff applications" on public.staff_applications;
create policy "admins can delete staff applications"
on public.staff_applications
for delete
to authenticated
using (public.is_admin());

insert into storage.buckets (id, name, public)
values ('downloads', 'downloads', true)
on conflict (id) do nothing;

drop policy if exists "public can read downloads bucket" on storage.objects;
create policy "public can read downloads bucket"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'downloads');

drop policy if exists "admins can upload downloads bucket files" on storage.objects;
create policy "admins can upload downloads bucket files"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'downloads'
  and public.is_admin()
);

drop policy if exists "admins can update downloads bucket files" on storage.objects;
create policy "admins can update downloads bucket files"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'downloads'
  and public.is_admin()
)
with check (
  bucket_id = 'downloads'
  and public.is_admin()
);

drop policy if exists "admins can delete downloads bucket files" on storage.objects;
create policy "admins can delete downloads bucket files"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'downloads'
  and public.is_admin()
);

drop policy if exists "public can upload cv files" on storage.objects;
create policy "public can upload cv files"
on storage.objects
for insert
to anon, authenticated
with check (
  bucket_id = 'downloads'
  and name like 'applications/%'
);

-- Optional cleanup if the old legal document exists in your downloads table.
delete from public.downloads
where lower(trim(name)) = 'data privacy policy';

-- After creating an auth user for the administrator in Supabase Auth,
-- grant dashboard access with:
-- insert into public.admin_users (user_id) values ('YOUR-AUTH-USER-UUID');
--
-- Or, if you know the admin email address, use:
-- insert into public.admin_users (user_id)
-- select id
-- from auth.users
-- where email = 'your-admin-email@example.com'
-- on conflict (user_id) do nothing;

-- ============================================================
-- Student Admissions (from the Student Admission Form)
-- ============================================================
create table if not exists public.admissions (
  id uuid primary key default gen_random_uuid(),
  student_name text not null,
  parent_name text not null,
  contact text not null,
  email text not null,
  previous_school text,
  grade text not null,
  pathway text not null,
  heard_about text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists admissions_created_at_idx on public.admissions (created_at desc);
create index if not exists admissions_read_idx on public.admissions (read);

alter table public.admissions enable row level security;

drop policy if exists "public can insert admissions" on public.admissions;
create policy "public can insert admissions"
on public.admissions
for insert
to anon, authenticated
with check (
  char_length(trim(student_name)) > 0
  and char_length(trim(parent_name)) > 0
  and char_length(trim(contact)) > 0
  and char_length(trim(email)) > 0
  and char_length(trim(grade)) > 0
  and char_length(trim(pathway)) > 0
  and char_length(trim(heard_about)) > 0
);

drop policy if exists "admins can read admissions" on public.admissions;
create policy "admins can read admissions"
on public.admissions
for select
to authenticated
using (public.is_admin());

drop policy if exists "admins can update admissions" on public.admissions;
create policy "admins can update admissions"
on public.admissions
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "admins can delete admissions" on public.admissions;
create policy "admins can delete admissions"
on public.admissions
for delete
to authenticated
using (public.is_admin());

-- ============================================================
-- Alumni Association (from "Join Alumni Association" form)
-- ============================================================
create table if not exists public.alumni_association (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  graduation_year text,
  current_occupation text,
  location text,
  feedback text,
  support_areas text[] not null default '{}',
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists alumni_association_created_at_idx on public.alumni_association (created_at desc);
create index if not exists alumni_association_read_idx on public.alumni_association (read);

alter table public.alumni_association enable row level security;

drop policy if exists "public can insert alumni" on public.alumni_association;
create policy "public can insert alumni"
on public.alumni_association
for insert
to anon, authenticated
with check (
  char_length(trim(full_name)) > 0
  and char_length(trim(email)) > 0
);

drop policy if exists "admins can read alumni" on public.alumni_association;
create policy "admins can read alumni"
on public.alumni_association
for select
to authenticated
using (public.is_admin());

drop policy if exists "admins can update alumni" on public.alumni_association;
create policy "admins can update alumni"
on public.alumni_association
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "admins can delete alumni" on public.alumni_association;
create policy "admins can delete alumni"
on public.alumni_association
for delete
to authenticated
using (public.is_admin());

-- ============================================================
-- Events & News CMS (managed at /admin/events-news)
-- ============================================================

-- Add an optional description column to existing events table
-- (used by the dedicated /events-news page; homepage Events component ignores it)
alter table public.events add column if not exists description text;

-- YouTube video embeds shown in the Media Gallery
create table if not exists public.media_videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  youtube_url text not null,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists media_videos_sort_order_idx on public.media_videos (sort_order);
create index if not exists media_videos_published_sort_order_idx on public.media_videos (published, sort_order);

drop trigger if exists set_media_videos_updated_at on public.media_videos;
create trigger set_media_videos_updated_at
before update on public.media_videos
for each row execute function public.set_updated_at();

alter table public.media_videos enable row level security;

drop policy if exists "public can read published videos" on public.media_videos;
create policy "public can read published videos"
on public.media_videos for select to anon, authenticated
using (published = true or public.is_admin());

drop policy if exists "admins can insert videos" on public.media_videos;
create policy "admins can insert videos"
on public.media_videos for insert to authenticated
with check (public.is_admin());

drop policy if exists "admins can update videos" on public.media_videos;
create policy "admins can update videos"
on public.media_videos for update to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins can delete videos" on public.media_videos;
create policy "admins can delete videos"
on public.media_videos for delete to authenticated
using (public.is_admin());

-- Photo Highlights grid
create table if not exists public.media_photos (
  id uuid primary key default gen_random_uuid(),
  caption text not null,
  alt_text text,
  image_url text,
  file_path text,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists media_photos_sort_order_idx on public.media_photos (sort_order);
create index if not exists media_photos_published_sort_order_idx on public.media_photos (published, sort_order);

drop trigger if exists set_media_photos_updated_at on public.media_photos;
create trigger set_media_photos_updated_at
before update on public.media_photos
for each row execute function public.set_updated_at();

alter table public.media_photos enable row level security;

drop policy if exists "public can read published photos" on public.media_photos;
create policy "public can read published photos"
on public.media_photos for select to anon, authenticated
using (published = true or public.is_admin());

drop policy if exists "admins can insert photos" on public.media_photos;
create policy "admins can insert photos"
on public.media_photos for insert to authenticated
with check (public.is_admin());

drop policy if exists "admins can update photos" on public.media_photos;
create policy "admins can update photos"
on public.media_photos for update to authenticated
using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins can delete photos" on public.media_photos;
create policy "admins can delete photos"
on public.media_photos for delete to authenticated
using (public.is_admin());

-- Public storage bucket for media (photo highlights)
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "public can read media bucket" on storage.objects;
create policy "public can read media bucket"
on storage.objects for select to anon, authenticated
using (bucket_id = 'media');

drop policy if exists "admins can upload media bucket files" on storage.objects;
create policy "admins can upload media bucket files"
on storage.objects for insert to authenticated
with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "admins can update media bucket files" on storage.objects;
create policy "admins can update media bucket files"
on storage.objects for update to authenticated
using (bucket_id = 'media' and public.is_admin())
with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "admins can delete media bucket files" on storage.objects;
create policy "admins can delete media bucket files"
on storage.objects for delete to authenticated
using (bucket_id = 'media' and public.is_admin());
