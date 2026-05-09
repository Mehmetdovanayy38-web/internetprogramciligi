import { query } from "@/database/pgClient";

export async function findAllUsers() {
  const result = await query(
    `SELECT id, full_name, email, phone, created_at, updated_at
     FROM users
     ORDER BY id DESC`
  );

  return result.rows;
}

export async function findUserById(id) {
  const result = await query(
    `SELECT id, full_name, email, phone, created_at, updated_at
     FROM users
     WHERE id = $1`,
    [id]
  );

  return result.rows[0] || null;
}

export async function createUser(data) {
  const result = await query(
    `INSERT INTO users (full_name, email, phone)
     VALUES ($1, $2, $3)
     RETURNING id, full_name, email, phone, created_at, updated_at`,
    [data.fullName, data.email, data.phone]
  );

  return result.rows[0];
}

export async function updateUser(id, data) {
  const result = await query(
    `UPDATE users
     SET
       full_name = COALESCE($2, full_name),
       email = COALESCE($3, email),
       phone = COALESCE($4, phone),
       updated_at = NOW()
     WHERE id = $1
     RETURNING id, full_name, email, phone, created_at, updated_at`,
    [id, data.fullName ?? null, data.email ?? null, data.phone ?? null]
  );

  return result.rows[0] || null;
}

export async function deleteUser(id) {
  const result = await query(`DELETE FROM users WHERE id = $1`, [id]);
  return result.rowCount > 0;
}

export async function findUserByEmail(email) {
  const result = await query(
    `SELECT id, full_name, email, phone, created_at, updated_at
     FROM users
     WHERE email = $1`,
    [email]
  );

  return result.rows[0] || null;
}

