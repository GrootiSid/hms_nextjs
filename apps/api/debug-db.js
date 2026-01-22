const { Client } = require('pg');

const client = new Client({
    connectionString: 'postgresql://postgres:320723@localhost:5432/hotel_db?schema=public',
});

async function main() {
    try {
        await client.connect();
        console.log('✅ Connected to hotel_db.');

        const res = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);

        console.log('Tables found:', res.rows.map(r => r.table_name));

    } catch (err) {
        console.error('❌ Error:', err.message);
    } finally {
        await client.end();
    }
}

main();
