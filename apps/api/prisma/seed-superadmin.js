
const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

// Explicit connection string to avoid env loading issues in standalone script
const prisma = new PrismaClient({
    datasources: {
        db: {
            url: 'postgresql://postgres:320723@localhost:5432/hotel_db?schema=public',
        },
    },
});

async function main() {
    console.log('🌱 Seeding Super Admin...');

    try {
        // Read hash from file
        const hashPath = path.join(__dirname, '..', 'hash.txt');
        if (!fs.existsSync(hashPath)) {
            throw new Error('hash.txt not found. Run hash generator first.');
        }
        const hashedPassword = fs.readFileSync(hashPath, 'utf8').trim();
        console.log('🔑 Password hash loaded.');

        // 1. Ensure a default Organization exists (System Org)
        const org = await prisma.organization.upsert({
            where: { slug: 'system-admin' },
            update: {},
            create: {
                name: 'System Admin',
                slug: 'system-admin',
                email: 'admin@system.com',
            },
        });

        console.log(`✅ Organization ensured: ${org.name}`);

        // 2. Ensure Super Admin Role exists
        const role = await prisma.role.upsert({
            where: {
                organizationId_name: {
                    organizationId: org.id,
                    name: 'Super Admin',
                }
            },
            update: {},
            create: {
                organizationId: org.id,
                name: 'Super Admin',
                type: 'SUPER_ADMIN',
                permissions: ["*"],
                isSystem: true,
                description: 'Platform Super Administrator with full access',
            },
        });

        console.log(`✅ Role ensured: ${role.name}`);

        // 3. Create/Update Super Admin User
        const email = 'superadmin@hotel.com';
        const password = 'superadmin123';

        const user = await prisma.user.upsert({
            where: { email },
            update: {
                passwordHash: hashedPassword,
                roleId: role.id,
                organizationId: org.id,
                status: 'ACTIVE',
            },
            create: {
                email,
                passwordHash: hashedPassword,
                firstName: 'Super',
                lastName: 'Admin',
                roleId: role.id,
                organizationId: org.id,
                status: 'ACTIVE',
            },
        });

        console.log(`
        🎉 Super Admin Created Successfully!
        -----------------------------------
        Email:    ${user.email}
        Password: ${password}
        Org:      ${org.name}
        Role:     ${role.name}
        -----------------------------------
        `);

    } catch (error) {
        console.error("Error during seeding:", error);
    }
}

main()
    .finally(async () => {
        await prisma.$disconnect();
    });
