create table reviews(order_id bigint primary key references orders,user_id uuid default auth.uid(),rating int check(rating between 1 and 3),note text,created_at timestamptz default now());
alter table reviews enable row level security;
create policy r1 on reviews for select using(user_id=auth.uid() or is_admin());
create policy r2 on reviews for insert with check(user_id=auth.uid() and exists(select 1 from orders o where o.id=order_id and o.user_id=auth.uid() and o.status='selesai'));
grant select,insert on reviews to authenticated;
