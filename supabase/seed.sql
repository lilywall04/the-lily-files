-- ==========================================
-- THE LILY FILES
-- Placeholder development data
-- ==========================================

-- FEATURED BLOG POST

insert into public.posts (
    slug,
    title,
    excerpt,
    content,
    category,
    status,
    featured,
    published_at,
    tags
)
values (
    'placeholder-featured-post',
    'Featured Article Placeholder',
    'Featured article description placeholder.',
    'Featured article content placeholder.',
    'life',
    'published',
    true,
    now(),
    array['featured', 'placeholder']
)
on conflict (slug) do nothing;

-- ADDITIONAL BLOG POSTS

insert into public.posts (
    slug,
    title,
    excerpt,
    content,
    category,
    status,
    published_at,
    tags
)
select
    'placeholder-post-' || i,
    'Blog Post Placeholder ' || i,
    'Blog excerpt placeholder.',
    'Blog content placeholder.',
    (array[
        'life',
        'tech',
        'opinions',
        'photo-diary',
        'obsessions'
    ])[((i - 1) % 5) + 1],
    'published',
    now() - (i * interval '1 day'),
    array['placeholder']
from generate_series(1, 6) as i
on conflict (slug) do nothing;

-- PRIVATE DRAFT FOR SECURITY TESTING

insert into public.posts (
    slug,
    title,
    category,
    content,
    status
)
values (
    'private-test-draft',
    'Private Draft Placeholder',
    'life',
    'This should never appear on public pages.',
    'draft'
)
on conflict (slug) do nothing;

-- SPOTTED UPDATES

insert into public.spotted_updates (
    content,
    published,
    created_at
)
select
    'Short update placeholder ' || i,
    true,
    now() - (i * interval '1 hour')
from generate_series(1, 4) as i;

-- PROJECTS

insert into public.projects (
    title,
    description,
    technologies,
    status,
    published,
    sort_order
)
values
(
    'Project Placeholder 1',
    'Project description placeholder.',
    array['React', 'TypeScript'],
    'completed',
    true,
    1
),
(
    'Project Placeholder 2',
    'Project description placeholder.',
    array['Next.js', 'React'],
    'in-progress',
    true,
    2
),
(
    'Project Placeholder 3',
    'Project description placeholder.',
    array['Python'],
    'planned',
    true,
    3
);

-- PHOTOS

insert into public.photos (
    alt,
    caption,
    published,
    created_at
)
select
    'Photo placeholder ' || i,
    'Caption placeholder ' || i,
    true,
    now() - (i * interval '1 day')
from generate_series(1, 6) as i;

-- OBSESSIONS

insert into public.obsessions (
    title,
    description,
    category,
    published,
    sort_order
)
values
    ('Favorite Placeholder 1',
     'Description placeholder.',
     'Books', true, 1),

    ('Favorite Placeholder 2',
     'Description placeholder.',
     'Music', true, 2),

    ('Favorite Placeholder 3',
     'Description placeholder.',
     'Style', true, 3),

    ('Favorite Placeholder 4',
     'Description placeholder.',
     'Tech', true, 4);

-- CURRENT STATUS

insert into public.current_status (
    label,
    value,
    published,
    sort_order
)
values
    ('Current era', 'Placeholder', true, 1),
    ('Mood', 'Placeholder', true, 2),
    ('Listening to', 'Placeholder', true, 3),
    ('Watching', 'Placeholder', true, 4),
    ('Reading', 'Placeholder', true, 5),
    ('Working on', 'Placeholder', true, 6)
on conflict (label) do nothing;

-- TIMELINE

insert into public.timeline (
    date,
    title,
    description,
    published,
    sort_order
)
values
    ('2026', 'Milestone Placeholder 1',
     'Description placeholder.', true, 1),

    ('2025', 'Milestone Placeholder 2',
     'Description placeholder.', true, 2),

    ('2024', 'Milestone Placeholder 3',
     'Description placeholder.', true, 3),

    ('2023', 'Milestone Placeholder 4',
     'Description placeholder.', true, 4);

-- SITE SETTINGS

insert into public.site_settings (
    key,
    value,
    published
)
values
    ('site_name', 'The Lily Files', true),
    ('tagline', 'Tagline placeholder.', true),
    ('biography', 'Biography placeholder.', true),
    ('about_intro', 'Introduction placeholder.', true),
    ('editor_photo', '', true),
    ('location', 'Location placeholder.', true),
    ('education', 'Education placeholder.', true),
    ('occupation', 'Occupation placeholder.', true),
    ('interests', 'Interests placeholder.', true),
    ('favorite_thing', 'Favorite placeholder.', true),
    ('current_goal', 'Goal placeholder.', true)
on conflict (key) do nothing;