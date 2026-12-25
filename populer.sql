create function popular() returns table(id bigint,n bigint) language sql security definer set search_path=public as $$select (i->>'id')::bigint,sum((i->>'qty')::int) from orders,jsonb_array_elements(items) i where status<>'batal' group by 1$$;
grant execute on function popular() to authenticated;
