# **To-Do-Next** 📝

> Aplikasi manajemen tugas modern dengan role-based access control, dibangun menggunakan Next.js 15, TypeScript, dan SQLite.

[![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.13-38B2AC)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6.15.0-2D3748)](https://prisma.io/)

## **📋 Table of Contents**

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Environment Setup](#-environment-setup)
- [Database Setup](#-database-setup)
- [API Documentation](#-api-documentation)
- [Deployment](#-deployment)
- [Contributing](#-contributing)

## **🎯 Overview**

**To-Do-Next** adalah aplikasi manajemen tugas berbasis web yang mendukung dua role: **Admin** dan **Member**. Aplikasi ini dibangun dengan fokus pada keamanan, performa, dan kemudahan penggunaan.

### **Key Highlights:**
- 🔐 **Secure Authentication** dengan NextAuth.js dan SHA256 hashing
- 👥 **Role-based Access Control** (Admin vs Member)
- 📱 **Responsive Design** dengan Tailwind CSS
- 🗄️ **SQLite Database** untuk development yang cepat
- ⚡ **Next.js 15** dengan App Router dan Server Components
- 🎨 **Modern UI** dengan Shadcn UI components

## **✨ Features**

### **🔐 Authentication & Security**
- Email/password authentication
- SHA256 password hashing
- Strong password requirements
- Session management
- Role-based access control

### **👤 User Management**
- **Admin Role:**
  - View all tasks and users
  - Manage user accounts
  - Full CRUD operations on all tasks
  - User statistics and analytics

- **Member Role:**
  - Manage personal tasks only
  - Create, edit, delete own tasks
  - Mark tasks as complete/incomplete
  - View task history

### **📝 Task Management**
- Create, read, update, delete tasks
- Task descriptions and metadata
- Completion status tracking
- Real-time updates
- Task filtering and sorting

### **🎨 User Interface**
- Modern, clean design
- Responsive layout (mobile-first)
- Dark/light mode support
- Intuitive navigation
- Loading states and error handling

## **🛠 Tech Stack**

### **Frontend**
- **Next.js 15** - React framework with App Router
- **React 19** - Latest React with Server Components
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn UI** - Modern component library
- **Lucide React** - Beautiful icons

### **Backend**
- **Next.js API Routes** - Serverless API endpoints
- **NextAuth.js** - Authentication framework
- **Prisma ORM** - Database toolkit
- **Zod** - Schema validation

### **Database**
- **SQLite** - Lightweight, file-based database
- **Prisma Client** - Type-safe database access

### **Development Tools**
- **pnpm** - Fast, disk space efficient package manager
- **ESLint** - Code linting
- **TypeScript** - Static type checking
- **Prisma Studio** - Database GUI

## **📁 Project Structure**

```
to-do-next/
├── 📁 prisma/
│   ├── schema.prisma          # Database schema
│   └── dev.db                 # SQLite database file
├── 📁 src/
│   ├── 📁 app/                # Next.js App Router
│   │   ├── 📁 api/            # API routes
│   │   │   ├── 📁 auth/       # Authentication endpoints
│   │   │   ├── 📁 tasks/      # Task CRUD endpoints
│   │   │   └── 📁 users/      # User management endpoints
│   │   ├── 📁 auth/           # Authentication pages
│   │   │   ├── signin/        # Login page
│   │   │   └── signup/        # Registration page
│   │   ├── 📁 admin/          # Admin dashboard
│   │   ├── 📁 dashboard/      # Member dashboard
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── 📁 components/         # Reusable components
│   │   ├── 📁 ui/             # Shadcn UI components
│   │   ├── 📁 providers/      # Context providers
│   │   ├── TaskCard.tsx       # Task display component
│   │   └── TaskForm.tsx       # Task form component
│   ├── 📁 lib/                # Utility functions
│   │   ├── auth.ts            # NextAuth configuration
│   │   ├── crypto.ts          # Password hashing utilities
│   │   ├── db.ts              # Prisma client
│   │   └── utils.ts           # General utilities
│   └── 📁 types/              # TypeScript type definitions
│       └── next-auth.d.ts     # NextAuth type extensions
├── 📁 scripts/                # Utility scripts
│   ├── seed.ts                # Database seeding
│   └── setup-env.js           # Environment setup
├── 📄 .env.local              # Development environment
├── 📄 .env.prod               # Production environment
├── 📄 .env.example            # Environment template
├── 📄 package.json            # Dependencies and scripts
├── 📄 tsconfig.json           # TypeScript configuration
└── 📄 README.md               # This file
```

## **🚀 Quick Start**

### **Prerequisites**
- Node.js 18+ 
- pnpm (recommended) or npm
- Git

### **1. Clone Repository**
```bash
git clone https://github.com/NojinNojs/to-do-next.git
cd to-do-next
```

### **2. Install Dependencies**
```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install
```

### **3. Environment Setup**
```bash
# Create environment files
npm run setup-env

# Or manually create .env.local with the content below
```

### **4. Database Setup**
```bash
# Run migrations
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate

# Seed database with admin user
npx tsx scripts/seed.ts
```

### **5. Start Development Server**
```bash
pnpm dev
# or
npm run dev
```

### **6. Open Application**
Navigate to [http://localhost:3000](http://localhost:3000)

## **⚙️ Environment Setup**

### **Development Environment (.env.local)**
```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth.js
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-generated-secret-here"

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
```

### **Production Environment (.env.prod)**
```env
# Database
DATABASE_URL="file:./prod.db"

# NextAuth.js
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-production-secret-here"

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
```

### **🔐 Generate NextAuth Secret**
```bash
# Method 1: OpenSSL
openssl rand -base64 32

# Method 2: Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Method 3: Online generator
# Visit: https://generate-secret.vercel.app/32
```

## **🗄️ Database Setup**

### **Database Schema**
```prisma
model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  password  String
  role      Role     @default(MEMBER)
  tasks     Task[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Task {
  id          Int      @id @default(autoincrement())
  title       String
  description String?
  completed   Boolean  @default(false)
  user        User     @relation(fields: [userId], references: [id])
  userId      Int
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

enum Role {
  ADMIN
  MEMBER
}
```

### **Database Commands**
```bash
# Create migration
npx prisma migrate dev --name migration_name

# Reset database
npx prisma migrate reset

# Generate Prisma client
npx prisma generate

# Open Prisma Studio (Database GUI)
npx prisma studio

# Seed database
npx tsx scripts/seed.ts
```

### **View Database**
1. **Prisma Studio** (Recommended):
   ```bash
   npx prisma studio
   ```
   Open [http://localhost:5555](http://localhost:5555)

2. **SQLite Browser**:
   - Download: [SQLite Browser](https://sqlitebrowser.org/)
   - Open file: `./prisma/dev.db`

3. **Command Line**:
   ```bash
   sqlite3 prisma/dev.db
   .tables
   SELECT * FROM User;
   .quit
   ```

## **🔌 API Documentation**

### **Authentication Endpoints**

#### **POST /api/auth/register**
Register a new user
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

#### **POST /api/auth/signin**
Sign in with credentials (handled by NextAuth.js)

### **Task Endpoints**

#### **GET /api/tasks**
Get all tasks (filtered by user role)
- **Admin**: Returns all tasks
- **Member**: Returns own tasks only

#### **POST /api/tasks**
Create a new task
```json
{
  "title": "Complete project",
  "description": "Finish the project documentation"
}
```

#### **GET /api/tasks/[id]**
Get specific task by ID

#### **PUT /api/tasks/[id]**
Update task
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

#### **DELETE /api/tasks/[id]**
Delete task

### **User Endpoints**

#### **GET /api/users**
Get all users (Admin only)

## **🚀 Deployment**

### **Vercel (Recommended)**
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### **Manual Deployment**
1. Build the application:
   ```bash
   pnpm build
   ```

2. Start production server:
   ```bash
   pnpm start
   ```

### **Environment Variables for Production**
Set these in your deployment platform:
- `DATABASE_URL`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `ADMIN_NAME`

## **📝 Available Scripts**

```bash
# Development
pnpm dev              # Start development server
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint

# Database
pnpm db:migrate       # Run database migrations
pnpm db:seed          # Seed database
pnpm db:studio        # Open Prisma Studio

# Setup
pnpm setup-env        # Create environment files
pnpm setup            # Complete setup (env + db + seed)
```

## **🔧 Development**

### **Code Style**
- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Functional components with hooks
- Server Components where possible

### **File Naming**
- Components: `PascalCase.tsx`
- Pages: `page.tsx`
- API routes: `route.ts`
- Utilities: `camelCase.ts`

### **Git Workflow**
```bash
# Create feature branch
git checkout -b feature/new-feature

# Commit changes
git add .
git commit -m "feat: add new feature"

# Push and create PR
git push origin feature/new-feature
```

## **🐛 Troubleshooting**

### **Common Issues**

1. **Environment variables not loading**:
   ```bash
   # Ensure .env.local exists
   ls -la .env.local
   
   # Restart development server
   pnpm dev
   ```

2. **Database connection error**:
   ```bash
   # Reset database
   npx prisma migrate reset
   npx prisma generate
   ```

3. **Build errors**:
   ```bash
   # Clear Next.js cache
   rm -rf .next
   pnpm build
   ```

4. **TypeScript errors**:
   ```bash
   # Check types
   npx tsc --noEmit
   ```

## **🤝 Contributing**

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## **📄 License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## **👥 Authors**

- **Nojin** - *Initial work* - [GitHub](https://github.com/NojsNojin)

## **🙏 Acknowledgments**

- Next.js team for the amazing framework
- Prisma team for the excellent ORM
- Shadcn UI for the beautiful components
- Tailwind CSS for the utility-first approach

---

**Happy Coding! 🚀**
