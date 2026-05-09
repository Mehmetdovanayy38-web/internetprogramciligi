import { query } from "@/database/pgClient";

let initialized = false;

// Idempotent bootstrap to keep API routes lightweight and safe.
export async function ensureDatabaseReady() {
  if (initialized) {
    return;
  }

  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(120) NOT NULL,
      email VARCHAR(160) UNIQUE NOT NULL,
      phone VARCHAR(30),
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  // Older classroom/demo versions used name instead of full_name.
  await query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS full_name VARCHAR(120);`);
  await query(`
    DO $$
    BEGIN
      IF EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'users' AND column_name = 'name'
      ) THEN
        UPDATE users SET full_name = name WHERE full_name IS NULL;
      END IF;
    END $$;
  `);
  await query(`UPDATE users SET full_name = 'CargoLink Kullanıcısı' WHERE full_name IS NULL OR full_name = '';`);
  await query(`ALTER TABLE users ALTER COLUMN full_name SET NOT NULL;`);
  await query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP NOT NULL DEFAULT NOW();`);

  await query(`
    CREATE TABLE IF NOT EXISTS shipments (
      id SERIAL PRIMARY KEY,
      title VARCHAR(160) NOT NULL,
      origin VARCHAR(80) NOT NULL,
      destination VARCHAR(80) NOT NULL,
      pickup_date DATE NOT NULL,
      weight NUMERIC(8, 2),
      size VARCHAR(1) NOT NULL CHECK (size IN ('S', 'M', 'L')),
      package_width_cm NUMERIC(8, 2) NOT NULL DEFAULT 10,
      package_length_cm NUMERIC(8, 2) NOT NULL DEFAULT 20,
      package_height_cm NUMERIC(8, 2) NOT NULL DEFAULT 10,
      notes TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  // Existing local databases created before the dimension update are migrated safely here.
  await query(`ALTER TABLE shipments ADD COLUMN IF NOT EXISTS package_width_cm NUMERIC(8, 2) NOT NULL DEFAULT 10;`);
  await query(`ALTER TABLE shipments ADD COLUMN IF NOT EXISTS package_length_cm NUMERIC(8, 2) NOT NULL DEFAULT 20;`);
  await query(`ALTER TABLE shipments ADD COLUMN IF NOT EXISTS package_height_cm NUMERIC(8, 2) NOT NULL DEFAULT 10;`);
  await query(`ALTER TABLE shipments ALTER COLUMN weight DROP NOT NULL;`);
  await query(`ALTER TABLE shipments ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP NOT NULL DEFAULT NOW();`);

  await query(`
    DO $$
    BEGIN
      IF NOT EXISTS (SELECT 1 FROM shipments LIMIT 1) THEN
        INSERT INTO shipments (
          title, origin, destination, pickup_date, size,
          package_width_cm, package_length_cm, package_height_cm, notes
        )
        VALUES
          ('Acil evrak teslimatı', 'Ankara', 'İstanbul', CURRENT_DATE + INTERVAL '1 day', 'S', 24, 32, 2, 'Evrak teslimatı, aynı gün iletişim gerekli.'),
          ('Kırılabilir elektronik kutusu', 'İzmir', 'Bursa', CURRENT_DATE + INTERVAL '2 day', 'M', 38, 44, 18, 'Elektronik ürün, dikkatli taşıma isteniyor.'),
          ('Numune paketi', 'Ankara', 'İstanbul', CURRENT_DATE + INTERVAL '2 day', 'S', 20, 28, 10, 'Laboratuvar numunesi, zaman hassasiyetli teslimat.');
      END IF;
    END $$;
  `);

  initialized = true;
}

