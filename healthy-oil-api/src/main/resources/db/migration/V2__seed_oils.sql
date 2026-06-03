INSERT INTO oils (id, name, slug, description, image_url, price, currency, stock_quantity, active, created_at, updated_at)
VALUES
  ('00000000-0000-0000-0000-000000000101', 'Cold Pressed Coconut Oil', 'cold-pressed-coconut-oil', 'Aromatic coconut oil made for everyday cooking, hair care, and traditional wellness routines.', '/assets/oils/coconut-oil.jpg', 280.00, 'INR', 50, true, now(), now()),
  ('00000000-0000-0000-0000-000000000102', 'Cold Pressed Groundnut Oil', 'cold-pressed-groundnut-oil', 'Nutty, full-bodied groundnut oil suited for Indian cooking, sauteing, and frying.', '/assets/oils/groundnut-oil.jpg', 310.00, 'INR', 45, true, now(), now()),
  ('00000000-0000-0000-0000-000000000103', 'Cold Pressed Sesame Oil', 'cold-pressed-sesame-oil', 'Rich sesame oil with a deep traditional flavor for cooking and wellness use.', '/assets/oils/sesame-oil.jpg', 330.00, 'INR', 40, true, now(), now()),
  ('00000000-0000-0000-0000-000000000104', 'Extra Virgin Olive Oil', 'extra-virgin-olive-oil', 'Smooth extra virgin olive oil for salads, dressings, low-heat cooking, and finishing dishes.', '/assets/oils/olive-oil.jpg', 520.00, 'INR', 35, true, now(), now()),
  ('00000000-0000-0000-0000-000000000105', 'Mustard Oil', 'mustard-oil', 'Bold mustard oil with a sharp aroma for classic regional cooking.', '/assets/oils/mustard-oil.jpg', 260.00, 'INR', 55, true, now(), now());

INSERT INTO oil_health_infos (id, oil_id, benefit_title, benefit_description, nutrition_notes, usage_notes, created_at, updated_at)
VALUES
  ('00000000-0000-0000-0000-000000001101', '00000000-0000-0000-0000-000000000101', 'Traditional daily wellness', 'Often chosen for its natural aroma and use in balanced home cooking.', 'Contains naturally occurring fats from coconut.', 'Use for cooking, hair oiling, or traditional recipes.', now(), now()),
  ('00000000-0000-0000-0000-000000001102', '00000000-0000-0000-0000-000000000102', 'High-heat cooking favorite', 'Groundnut oil is valued for its familiar taste and cooking versatility.', 'Contains monounsaturated and polyunsaturated fats.', 'Use for sauteing, frying, and everyday Indian meals.', now(), now()),
  ('00000000-0000-0000-0000-000000001103', '00000000-0000-0000-0000-000000000103', 'Rich sesame profile', 'Sesame oil brings depth and a traditional flavor to many dishes.', 'Naturally contains sesame-derived compounds and fats.', 'Use in gravies, pickles, and finishing dishes.', now(), now()),
  ('00000000-0000-0000-0000-000000001104', '00000000-0000-0000-0000-000000000104', 'Light finishing oil', 'Olive oil is popular for dressings and lighter meals.', 'Known for monounsaturated fat content.', 'Use in salads, dressings, dips, and low-heat cooking.', now(), now()),
  ('00000000-0000-0000-0000-000000001105', '00000000-0000-0000-0000-000000000105', 'Bold regional flavor', 'Mustard oil adds a strong aroma and classic taste to many traditional recipes.', 'Contains naturally occurring mustard oil compounds.', 'Use in regional curries, pickles, and marinades.', now(), now());

