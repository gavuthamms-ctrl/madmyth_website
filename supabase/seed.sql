-- MADMYTH Local Development Seed (Idempotent — structural categories only, no fake data)

INSERT INTO public.categories (slug, name, kind, sort_order)
VALUES
  ('iot', 'IoT & Wireless', 'project', 1),
  ('robotics', 'Robotics & Automation', 'project', 2),
  ('embedded', 'Embedded Systems', 'project', 3),
  ('pcb', 'Custom PCB & Power', 'project', 4),
  ('microcontrollers', 'Microcontrollers & Dev Boards', 'component', 10),
  ('sensors', 'Sensors & Modules', 'component', 11),
  ('actuators', 'Motors & Actuators', 'component', 12),
  ('power', 'Power & Batteries', 'component', 13)
ON CONFLICT (slug) DO NOTHING;
