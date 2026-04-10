-- Cours de démonstration
-- Remplacer 'ADMIN_USER_ID' par le vrai UUID après création du compte admin

INSERT INTO public.courses (title, description, category, instructor, duration_min, capacity, price, level, is_active) VALUES
('Hatha Yoga Doux', 'Un cours accessible à tous pour débuter le yoga dans un cadre bienveillant.', 'Hatha', 'Sophie Martin', 60, 12, 25.00, 'débutant', true),
('Vinyasa Flow', 'Enchaînements dynamiques synchronisés avec la respiration.', 'Vinyasa', 'Lucas Dupont', 60, 10, 30.00, 'intermédiaire', true),
('Yin Yoga', 'Postures tenues longtemps pour travailler en profondeur les fascias.', 'Yin', 'Sophie Martin', 75, 15, 28.00, 'débutant', true),
('Yoga Restaurateur', 'Cours ultra-doux avec supports pour une récupération profonde.', 'Restaurateur', 'Maya Bernard', 60, 10, 25.00, 'débutant', true);
