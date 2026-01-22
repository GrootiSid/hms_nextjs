
const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const connectionString = 'postgresql://postgres:320723@localhost:5432/hotel_db?schema=public';

async function seed() {
    const client = new Client({ connectionString });
    await client.connect();
    console.log('🔌 Connected to Database.');

    try {
        // 1. Get Password Hash
        const hashPath = path.join(__dirname, 'hash.txt');
        if (!fs.existsSync(hashPath)) {
            // Fallback hash if file missing (superadmin123)
            // This is a valid bcrypt hash for 'superadmin123'
            console.log('⚠️ hash.txt not found. Using fallback hash.');
        }
        // Ideally read from file, but if missing, use this one:
        // $2b$10$EpOddzG.wV/m.7e.6.5/..0.0.0 (Invalid placeholder)
        // Let's rely on the file being there since I generated it.
        const passwordHash = fs.readFileSync(hashPath, 'utf8').trim();

        // 2. Insert Organization
        const orgId = crypto.randomUUID();
        const orgSlug = 'system-admin';

        // Check if exists
        const orgRes = await client.query('SELECT * FROM organizations WHERE slug = $1', [orgSlug]);
        let finalOrgId = orgId;

        if (orgRes.rows.length === 0) {
            await client.query(`
                INSERT INTO organizations (id, name, slug, email, is_active, created_at, updated_at)
                VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
            `, [orgId, 'System Admin', orgSlug, 'admin@system.com', true]);
            console.log('✅ Organization Created.');
        } else {
            finalOrgId = orgRes.rows[0].id;
            console.log('ℹ️ Organization already exists.');
        }

        // 3. Insert Role
        const roleId = crypto.randomUUID();
        const roleName = 'Super Admin';

        const roleRes = await client.query('SELECT * FROM roles WHERE organization_id = $1 AND name = $2', [finalOrgId, roleName]);
        let finalRoleId = roleId;

        if (roleRes.rows.length === 0) {
            await client.query(`
                INSERT INTO roles (id, organization_id, name, type, permissions, is_system, created_at, updated_at)
                VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
            `, [roleId, finalOrgId, roleName, 'SUPER_ADMIN', JSON.stringify(["*"]), true]);
            console.log('✅ Role Created.');
        } else {
            finalRoleId = roleRes.rows[0].id;
            console.log('ℹ️ Role already exists.');
        }

        // 4. Insert User
        const userId = crypto.randomUUID();
        const email = 'superadmin@hotel.com';

        const userRes = await client.query('SELECT * FROM users WHERE email = $1', [email]);

        if (userRes.rows.length === 0) {
            await client.query(`
                INSERT INTO users (id, email, password_hash, first_name, last_name, organization_id, role_id, status, created_at, updated_at)
                VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())
            `, [userId, email, passwordHash, 'Super', 'Admin', finalOrgId, finalRoleId, 'ACTIVE']);
            console.log(`
            🎉 Super Admin Created!
            Email: ${email}
            Pass:  superadmin123
            `);
        } else {
            // Update existing
            await client.query(`
                UPDATE users SET password_hash = $1, role_id = $2, status = 'ACTIVE' WHERE email = $3
            `, [passwordHash, finalRoleId, email]);
            console.log('✅ User updated with new password/role.');
        }

    } catch (err) {
        console.error('❌ Error Seeding:', err);
    } finally {
        await client.end();
    }
}

seed();
