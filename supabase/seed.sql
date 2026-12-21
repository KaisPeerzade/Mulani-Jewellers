-- DEMO DATA ONLY. Never present these records as genuine Mulani Jewellers inventory.
insert into public.categories (name, slug, description) values
('Necklaces','necklaces','Demo necklace category'),
('Earrings','earrings','Demo earring category'),
('Bangles','bangles','Demo bangle category')
on conflict (slug) do nothing;

insert into public.products (name, slug, description, price, category_id, availability_status, is_featured, is_new_arrival)
select 'Demo Temple Necklace','demo-temple-necklace','Demo product for development only.',1499,id,'available',true,true
from public.categories where slug='necklaces'
on conflict (slug) do nothing;
