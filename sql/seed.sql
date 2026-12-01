-- Demo data. Both demo accounts use the password: RoomFinder2026!

INSERT INTO users (name, email, password) VALUES
  ('Maria Santos', 'owner@example.com', '$2b$10$EHq.PpTPY/Lq6mJWNFolKOIF1qPYjXj68Js1OYZYP11e15xYA3lOi'),
  ('Paolo Reyes', 'renter@example.com', '$2b$10$EHq.PpTPY/Lq6mJWNFolKOIF1qPYjXj68Js1OYZYP11e15xYA3lOi')
ON CONFLICT (email) DO NOTHING;

INSERT INTO rooms (owner_id, title, description, price, location)
SELECT u.id, r.title, r.description, r.price, r.location
FROM users u
JOIN (VALUES
  ('Solo room near Ortigas', 'Furnished room with aircon, Wi-Fi, and a shared kitchen. Walking distance to offices and malls.', 8500, 'Pasig City, Metro Manila'),
  ('Bedspace for students', 'Shared room for 2 near universities. Water and electricity included. Quiet study area.', 3500, 'Manila, Metro Manila'),
  ('Studio with Taal view', 'Small studio with its own bathroom and a cool climate all year. Good for remote workers.', 12000, 'Tagaytay, Cavite'),
  ('Room near Katipunan', 'Bright room with a study desk, near jeepney routes and coffee shops.', 7000, 'Quezon City, Metro Manila'),
  ('Budget room in Imus', 'Simple room with a fan and shared bathroom. Close to the highway and public market.', 4500, 'Imus, Cavite'),
  ('Condo room in BGC', 'Private room in a shared condo unit with pool and gym access.', 15000, 'Taguig City, Metro Manila')
) AS r(title, description, price, location) ON u.email = 'owner@example.com'
WHERE NOT EXISTS (SELECT 1 FROM rooms);
