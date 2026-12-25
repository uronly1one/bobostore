create table profiles(id uuid primary key references auth.users,name text not null,ktp_address text not null,ship_address text not null,wa text not null,photo text not null);
create table admins(id uuid primary key references auth.users);
create table products(id bigint generated always as identity primary key,name text not null,price int not null check(price>=0),available boolean not null default true,category text,color text,image text,active boolean default true,created_at timestamptz default now());
create table settings(id int primary key,delivery boolean not null default false);insert into settings values(1,false);
create table orders(id bigint generated always as identity primary key,user_id uuid references profiles,items jsonb,total int,method text check(method in('pickup','delivery')),pay text check(pay in('cod','qris')),status text default 'baru',proof text,note text,due timestamptz default now()+interval '24 hours',created_at timestamptz default now());
create function is_admin() returns boolean language sql security definer set search_path=public as $$select exists(select 1 from admins where id=auth.uid())$$;
alter table profiles enable row level security;alter table admins enable row level security;alter table products enable row level security;alter table settings enable row level security;alter table orders enable row level security;
create policy a on profiles for select using(id=auth.uid() or is_admin());
create policy b on profiles for insert with check(id=auth.uid());
create policy c on products for select using(true);
create policy d on products for all using(is_admin()) with check(is_admin());
create policy e on settings for select using(true);
create policy f on settings for update using(is_admin());
create policy g on orders for select using(user_id=auth.uid() or is_admin());
create policy h on orders for update using(is_admin());
create function place_order(cart jsonb,p_method text,p_pay text) returns bigint language plpgsql security definer set search_path=public as $$
declare k text;v text;p products;n int;t int:=0;l jsonb:='[]';o bigint;
begin
 if auth.uid() is null then raise exception 'Login dulu';end if;
 if p_method='delivery' and not(select delivery from settings) then raise exception 'Delivery belum tersedia';end if;
 for k,v in select * from jsonb_each_text(cart) loop
  n:=v::int;if n<1 then raise exception 'Jumlah tidak valid';end if;
  select * into p from products where id=k::bigint and active and available;
  if not found then raise exception 'Ada barang yang habis';end if;
  t:=t+p.price*n;l:=l||jsonb_build_object('id',p.id,'name',p.name,'qty',n,'price',p.price);
 end loop;
 if t=0 then raise exception 'Keranjang kosong';end if;
 insert into orders(user_id,items,total,method,pay,status) values(auth.uid(),l,t,p_method,p_pay,case p_pay when 'qris' then 'menunggu bukti' else 'baru' end) returning id into o;return o;
end$$;
insert into storage.buckets(id,name,public) values('products','products',true);
create policy i on storage.objects for insert with check(bucket_id='products' and public.is_admin());
create function expire_orders() returns void language sql security definer set search_path=public as $$update orders set status='batal' where status='menunggu bukti' and due<now()$$;
create function upload_proof(oid bigint,img text) returns void language plpgsql security definer set search_path=public as $$begin
 if img !~ '^data:image/(jpeg|png);base64,' or length(img)>2000000 then raise exception 'File tidak valid';end if;
 update orders set proof=img,status='menunggu persetujuan' where id=oid and user_id=auth.uid() and status='menunggu bukti' and due>now();
 if not found then raise exception 'Pesanan tidak bisa diupload';end if;end$$;
-- Izin akses Data API (RLS di atas tetap membatasi baris yang boleh dibuka)
grant usage on schema public to anon,authenticated;
grant select on products,settings to anon,authenticated;
grant insert,update,delete on products to authenticated;
grant update on settings to authenticated;
grant select,insert on profiles to authenticated;
grant select,update on orders to authenticated;
grant execute on function is_admin() to anon,authenticated;
grant execute on function place_order(jsonb,text,text),expire_orders(),upload_proof(bigint,text) to authenticated;
create table reviews(order_id bigint primary key references orders,user_id uuid default auth.uid(),rating int check(rating between 1 and 3),note text,created_at timestamptz default now());
alter table reviews enable row level security;
create policy r1 on reviews for select using(user_id=auth.uid() or is_admin());
create policy r2 on reviews for insert with check(user_id=auth.uid() and exists(select 1 from orders o where o.id=order_id and o.user_id=auth.uid() and o.status='selesai'));
grant select,insert on reviews to authenticated;
create function popular() returns table(id bigint,n bigint) language sql security definer set search_path=public as $$select (i->>'id')::bigint,sum((i->>'qty')::int) from orders,jsonb_array_elements(items) i where status<>'batal' group by 1$$;
grant execute on function popular() to authenticated;
