-- The public read sends only what a public page shows. The headshots the portraits are drawn from
-- (profile.photo, profile.photo90) are the owner's alone: the page shows the portrait (avatar, avatar90),
-- which is the photo itself only when the owner chose it. Dropped here so a card's raw photo address never
-- leaves the row. profile.email stays: the page's Contact section and the resume show it by design.

create or replace function public.public_card(p_slug text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'data', c.data #- '{profile,photo}' #- '{profile,photo90}',
    'visibility', c.visibility,
    'updated_at', c.updated_at,
    'styles', coalesce((select jsonb_agg(a.style order by a.style) from public.style_access a where a.user_id = c.user_id), '[]'::jsonb)
  )
  from public.cards c
  where c.slug = p_slug and c.visibility in ('unlisted', 'public');
$$;
