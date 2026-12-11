create table products(id uuid primary key default gen_random_uuid(), name text not null, description text, price int not null, images text[] default '{}', sizes text[] default '{}', colours text[] default '{}', stock int default 0, collection text default 'AVAILABLE', featured bool default false, is_new bool default false, created_at timestamptz default now());
create table orders(id uuid primary key default gen_random_uuid(), reference text unique not null, name text, email text, phone text, address text, city text, state text, notes text, items jsonb not null, subtotal int, delivery int, total int not null, payment_status text default 'unpaid', fulfilment_status text default 'pending', created_at timestamptz default now());
alter table products enable row level security; alter table orders enable row level security;
create policy "public read products" on products for select using (true);
-- orders: no public policies; only the server (service role) touches them.
create function decrement_stock(pid uuid, q int) returns void language sql as $$ update products set stock = greatest(stock-q,0) where id=pid $$;

-- Admin login throttling (server-only; RLS on with no policies)
create table login_attempts(id bigserial primary key, ip text not null, created_at timestamptz default now());
create index on login_attempts(ip, created_at);
alter table login_attempts enable row level security;
