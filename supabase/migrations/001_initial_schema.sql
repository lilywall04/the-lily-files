-- ==========================================
-- THE LILY FILES
-- Initial database schema
-- ==========================================

-- BLOG POSTS

create table public.posts (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique,
    title text not null,
    excerpt text not null default '',
    content text not null default '',
    category text not null check (
        category in (
            'life',
            'tech',
            'opinions',
            'photo-diary',
            'obsessions'
        )
    ),
    cover_image text,
    image_alt text not null default '',
    status text not null default 'draft'
        check (status in ('draft', 'published')),
    featured boolean not null default false,
    tags text[] not null default '{}',
    published_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),

    constraint published_post_requires_date
        check (
            status <> 'published'
            or published_at is not null
        )
);

-- SPOTTED MICROBLOG

create table public.spotted_updates (
    id uuid primary key default gen_random_uuid(),
    content text not null,
    published boolean not null default false,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- PROJECTS

create table public.projects (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    description text not null default '',
    image_url text,
    technologies text[] not null default '{}',
    status text not null default 'planned'
        check (
            status in (
                'planned',
                'in-progress',
                'completed'
            )
        ),
    github_url text,
    live_url text,
    published boolean not null default false,
    sort_order integer not null default 0,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- PHOTO DIARY

create table public.photos (
    id uuid primary key default gen_random_uuid(),
    image_url text,
    alt text not null default '',
    caption text not null default '',
    published boolean not null default false,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- OBSESSIONS

create table public.obsessions (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    description text not null default '',
    category text not null,
    image_url text,
    link text,
    published boolean not null default false,
    sort_order integer not null default 0,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- CURRENT STATUS

create table public.current_status (
    id uuid primary key default gen_random_uuid(),
    label text not null unique,
    value text not null default '',
    published boolean not null default false,
    sort_order integer not null default 0,
    updated_at timestamptz not null default now()
);

-- ABOUT PAGE TIMELINE

create table public.timeline (
    id uuid primary key default gen_random_uuid(),
    date text not null,
    title text not null,
    description text not null default '',
    published boolean not null default false,
    sort_order integer not null default 0,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- WEBSITE SETTINGS

create table public.site_settings (
    key text primary key,
    value text not null default '',
    published boolean not null default false,
    updated_at timestamptz not null default now()
);

-- INDEXES

create index posts_published_at_idx
    on public.posts (published_at desc)
    where status = 'published';

create index posts_category_idx
    on public.posts (category);

create index spotted_created_at_idx
    on public.spotted_updates (created_at desc);

create index photos_created_at_idx
    on public.photos (created_at desc);

-- AUTOMATIC UPDATED_AT TIMESTAMPS

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

do $$
declare
    table_name text;
begin
    foreach table_name in array array[
        'posts',
        'spotted_updates',
        'projects',
        'photos',
        'obsessions',
        'current_status',
        'timeline',
        'site_settings'
    ]
    loop
        execute format(
            'create trigger set_updated_at
             before update on public.%I
             for each row
             execute function public.set_updated_at()',
            table_name
        );
    end loop;
end;
$$;

-- ENABLE ROW LEVEL SECURITY

alter table public.posts enable row level security;
alter table public.spotted_updates enable row level security;
alter table public.projects enable row level security;
alter table public.photos enable row level security;
alter table public.obsessions enable row level security;
alter table public.current_status enable row level security;
alter table public.timeline enable row level security;
alter table public.site_settings enable row level security;

-- RESTRICT API PERMISSIONS

revoke all on table
    public.posts,
    public.spotted_updates,
    public.projects,
    public.photos,
    public.obsessions,
    public.current_status,
    public.timeline,
    public.site_settings
from anon, authenticated;

grant select on table
    public.posts,
    public.spotted_updates,
    public.projects,
    public.photos,
    public.obsessions,
    public.current_status,
    public.timeline,
    public.site_settings
to anon, authenticated;

-- PUBLIC READ POLICIES

create policy "Public can read published posts"
on public.posts
for select
to anon, authenticated
using (
    status = 'published'
    and published_at <= now()
);

create policy "Public can read published updates"
on public.spotted_updates
for select
to anon, authenticated
using (published = true);

create policy "Public can read published projects"
on public.projects
for select
to anon, authenticated
using (published = true);

create policy "Public can read published photos"
on public.photos
for select
to anon, authenticated
using (published = true);

create policy "Public can read published obsessions"
on public.obsessions
for select
to anon, authenticated
using (published = true);

create policy "Public can read published current status"
on public.current_status
for select
to anon, authenticated
using (published = true);

create policy "Public can read published timeline"
on public.timeline
for select
to anon, authenticated
using (published = true);

create policy "Public can read published settings"
on public.site_settings
for select
to anon, authenticated
using (published = true);