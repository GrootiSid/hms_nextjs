const { spawn } = require('child_process');
const path = require('path');

const cmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const args = ['prisma', 'db', 'push', '--schema', 'prisma/schema.prisma'];

console.log(`Running: ${cmd} ${args.join(' ')}`);

const child = spawn(cmd, args, {
    cwd: __dirname,
    env: {
        ...process.env,
        DATABASE_URL: "postgresql://postgres:320723@localhost:5432/hotel_db?schema=public"
    },
    stdio: 'inherit'
});

child.on('close', (code) => {
    console.log(`Prisma process exited with code ${code}`);
    if (code !== 0) process.exit(code);
});
