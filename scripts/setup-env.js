const fs = require('fs');
const path = require('path');

// Development environment template
const devEnv = `# Database
DATABASE_URL="file:./dev.db"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-change-this-in-production"

# Admin User (Development)
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="Admin@2024!Secure"
ADMIN_NAME="Admin User"

# Password Requirements
MIN_PASSWORD_LENGTH=8
REQUIRE_UPPERCASE=true
REQUIRE_LOWERCASE=true
REQUIRE_NUMBERS=true
REQUIRE_SPECIAL_CHARS=true

# Environment
NODE_ENV="development"
`;

// Production environment template
const prodEnv = `# Database
DATABASE_URL="file:./prod.db"

# NextAuth.js
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-production-secret-key"

# Admin User (Production)
ADMIN_EMAIL="admin@your-domain.com"
ADMIN_PASSWORD="YourSecurePassword123!"
ADMIN_NAME="Admin User"

# Password Requirements
MIN_PASSWORD_LENGTH=12
REQUIRE_UPPERCASE=true
REQUIRE_LOWERCASE=true
REQUIRE_NUMBERS=true
REQUIRE_SPECIAL_CHARS=true

# Environment
NODE_ENV="production"
`;

// Create .env.local if it doesn't exist
if (!fs.existsSync('.env.local')) {
  fs.writeFileSync('.env.local', devEnv);
  console.log('✅ Created .env.local file for development');
} else {
  console.log('⚠️  .env.local already exists, skipping...');
}

// Create .env.prod if it doesn't exist
if (!fs.existsSync('.env.prod')) {
  fs.writeFileSync('.env.prod', prodEnv);
  console.log('✅ Created .env.prod file for production');
} else {
  console.log('⚠️  .env.prod already exists, skipping...');
}

// Create .env.example
fs.writeFileSync('.env.example', devEnv);
console.log('✅ Created .env.example file');

console.log('\n🎉 Environment files setup complete!');
console.log('\nNext steps:');
console.log('1. Review and modify .env.local for your development needs');
console.log('2. Review and modify .env.prod for your production needs');
console.log('3. Run: npx prisma migrate dev --name init');
console.log('4. Run: npx tsx scripts/seed.ts');
console.log('5. Run: pnpm dev');
