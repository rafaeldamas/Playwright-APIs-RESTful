const { Pool } = require('pg');

const pool = new Pool({
    user: 'dba',
    host: 'localhost',
    database: 'ShortDB',
    password: 'dba',
    port: 5432,
});

async function cleanupTestData() {
  const query = `
    WITH deleted_users AS (
        SELECT id
        FROM users
        WHERE email LIKE '%@rafael.dev'
    ),
    deleted_links AS (
        DELETE FROM links
        WHERE user_id IN (SELECT id FROM deleted_users)
    )
    DELETE FROM users
    WHERE id IN (SELECT id FROM deleted_users);
  `;

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(query);
    await client.query('COMMIT');
    console.log('Test data cleaned successfully.');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Error cleaning test data:', err);
  } finally {
    client.release();
  }
}

module.exports = { cleanupTestData };
