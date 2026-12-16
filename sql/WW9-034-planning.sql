begin;
create table public.weekend_plan_drafts (
 weekend_id uuid primary key references public.weekends(id),
 entries jsonb not null default '[]'::jsonb,
 revision bigint not null default 0
);
create table public.weekend_plan_published (
 weekend_id uuid primary key references public.weekends(id),
 entries jsonb not null default '[]'::jsonb
);
alter table public.weekend_plan_drafts enable row level security;
alter table public.weekend_plan_published enable row level security;
revoke all on public.weekend_plan_drafts, public.weekend_plan_published from public, anon, authenticated;
grant select on public.weekend_plan_drafts, public.weekend_plan_published to authenticated;
create policy plan_draft_read on public.weekend_plan_drafts for select to authenticated using (public.has_weekend_role(weekend_id,array['owner','game_master']::text[]));
create policy plan_public_read on public.weekend_plan_published for select to authenticated using (public.has_weekend_role(weekend_id,array['player','owner','game_master']::text[]));
create function public.save_weekend_plan(p_weekend_id uuid,p_entries jsonb,p_revision bigint,p_publish boolean)
returns bigint language plpgsql security definer set search_path = '' as $$
declare v_revision bigint; x jsonb; k text;
begin
 if not coalesce(public.has_weekend_role(p_weekend_id,array['owner','game_master']::text[]),false) then raise exception 'Geen beheerrechten'; end if;
 if p_entries is null or jsonb_typeof(p_entries) <> 'array' or octet_length(p_entries::text)>1000000 or p_publish is null or p_revision is null then raise exception 'Ongeldige planning'; end if;
 if jsonb_array_length(p_entries)>500 then raise exception 'Te veel activiteiten'; end if;
 for x in select value from jsonb_array_elements(p_entries) loop
 if jsonb_typeof(x) <> 'object' or not coalesce(jsonb_typeof(x->'day')='number' and (x->>'day') ~ '^[0-3]$' and (x->>'Start') ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' and length(trim(x->>'Title')) between 1 and 160 and jsonb_typeof(x->'visible')='boolean',false) then raise exception 'Ongeldige activiteit'; end if;
 foreach k in array array['id','Start','End','Title','Location','Description','Notes'] loop
 if jsonb_typeof(x->k) is distinct from 'string' or length(x->>k)>2000 then raise exception 'Ongeldig veld'; end if;
 end loop;
 if x->>'End' <> '' and not ((x->>'End') ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' and (x->>'End') > (x->>'Start')) then raise exception 'Ongeldige eindtijd'; end if;
 end loop;
 if (select count(distinct e->>'id') from jsonb_array_elements(p_entries) e) <> jsonb_array_length(p_entries) then raise exception 'Dubbele activiteit'; end if;
 insert into public.weekend_plan_drafts(weekend_id) values(p_weekend_id) on conflict do nothing;
 update public.weekend_plan_drafts set entries=p_entries,revision=revision+1 where weekend_id=p_weekend_id and revision=p_revision returning revision into v_revision;
 if v_revision is null then raise exception 'Planning gewijzigd door iemand anders. Heropen de planning.'; end if;
 if p_publish then
 insert into public.weekend_plan_published(weekend_id,entries) values(p_weekend_id,coalesce((select jsonb_agg(jsonb_build_object('day',e->'day','Start',e->'Start','End',e->'End','Title',e->'Title','Location',e->'Location','Description',e->'Description')) from jsonb_array_elements(p_entries) e where e->'visible'='true'::jsonb),'[]'::jsonb)) on conflict(weekend_id) do update set entries=excluded.entries;
 end if;
 return v_revision;
end $$;
revoke all on function public.save_weekend_plan(uuid,jsonb,bigint,boolean) from public,anon,authenticated;
grant execute on function public.save_weekend_plan(uuid,jsonb,bigint,boolean) to authenticated;
commit;
select 'WW9-034 installatie voltooid' as status;
