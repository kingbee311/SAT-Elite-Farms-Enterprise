-- Run once in the Supabase SQL Editor, then sign in and change the password
create extension if not exists pgcrypto with schema extensions;
create table products (
  id text primary key,
  name text not null,
  description text not null default '',
  price numeric,
  image text not null default '',
  available boolean not null default true
);
alter table products enable row level security;
create policy "everyone can view" on products for select using (true);

create table admins (username text primary key, password text not null);
create table sessions (token uuid primary key default gen_random_uuid(), username text not null references admins, expires timestamptz not null default now() + interval '12 hours');
alter table admins enable row level security;
alter table sessions enable row level security;
insert into admins values ('admin', extensions.crypt('ChangeMe123!', extensions.gen_salt('bf')));

create function who(t uuid) returns text language plpgsql security definer set search_path = public as $$
declare name text;
begin
  select username into name from sessions where token = t and expires > now();
  if name is null then raise exception 'Please sign in again'; end if;
  return name;
end $$;

create function admin_login(u text, p text) returns uuid language sql security definer set search_path = public, extensions as $$
  insert into sessions (username) select username from admins where username = u and password = crypt(p, password) returning token;
$$;

create function add_admin(t uuid, u text, p text) returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  perform who(t);
  if length(p) < 8 then raise exception 'Password too short'; end if;
  insert into admins values (u, crypt(p, gen_salt('bf')));
end $$;

create function change_password(t uuid, p text) returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if length(p) < 8 then raise exception 'Password too short'; end if;
  update admins set password = crypt(p, gen_salt('bf')) where username = who(t);
end $$;

create function save_product(t uuid, p jsonb) returns void language plpgsql security definer set search_path = public as $$
begin
  perform who(t);
  insert into products select * from jsonb_populate_record(null::products, p)
  on conflict (id) do update set name = excluded.name, description = excluded.description,
    price = excluded.price, image = excluded.image, available = excluded.available;
end $$;

create function remove_product(t uuid, pid text) returns void language plpgsql security definer set search_path = public as $$
begin
  perform who(t);
  delete from products where id = pid;
end $$;

-- Sample prices: edit them in the dashboard
insert into products (id, name, description, price, image) values
('1','Snake Gourd','Snake Tomato',500,'/products/tomato.jpg'),
('2','Rabbit','New Zealand White',12000,'/products/rabbit.jpg'),
('3','Snail','Fresh snails',300,'/products/snail.jpg'),
('4','Smoked Fish','Smoked catfish',3500,'/products/smokedfish.jpg'),
('5','Catfish','Fresh catfish',2500,'/products/catfish.jpg');
