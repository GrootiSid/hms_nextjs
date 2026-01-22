
import { PrismaClient, RoleType, UserStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding Super Admin...');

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
            type: RoleType.SUPER_ADMIN,
            permissions: ["*"], // All permissions
            isSystem: true,
            description: 'Platform Super Administrator with full access',
        },
    });

    console.log(`✅ Role ensured: ${role.name}`);

    // 3. Create/Update Super Admin User
    const email = 'superadmin@hotel.com';
    const password = 'superadmin123';
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.upsert({
        where: { email },
        update: {
            passwordHash: hashedPassword,
            roleId: role.id,
            organizationId: org.id,
            status: UserStatus.ACTIVE,
        },
        create: {
            email,
            passwordHash: hashedPassword,
            firstName: 'Super',
            lastName: 'Admin',
            roleId: role.id,
            organizationId: org.id, // Linked to System Org
            status: UserStatus.ACTIVE,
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
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
