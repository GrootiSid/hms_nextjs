const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding database...');

    // Create default super admin organization
    const org = await prisma.organization.upsert({
        where: { slug: 'admin-org' },
        update: {},
        create: {
            name: 'Platform Administration',
            slug: 'admin-org',
            email: 'admin@hms.com',
        },
    });

    console.log({ org });
    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
