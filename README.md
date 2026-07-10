# Notice Board Application

A production-ready Notice Board web application built using Next.js (Pages Router), Prisma, Tailwind CSS, and Formidable for local image uploads.

## Setup Instructions

### 1. Configure Environment Variables
Create a `.env` file in the root of the `notice-board` directory:
```env
DATABASE_URL="mysql://<user>:<password>@<host>:4000/<database>?sslaccept=strict"
```
*Note: If using Postgres (Neon/Supabase) instead of TiDB Cloud (MySQL), update the `provider` in `prisma/schema.prisma` to `postgresql` and change the `DATABASE_URL` format to `postgresql://...`.*

### 2. Install Dependencies
If you need to re-install dependencies:
```bash
npm install
```

### 3. Run Database Migrations
Run the migrations to create the database schema:
```bash
npx prisma migrate dev --name init
```

### 4. Optional: Seed the Database
To populate the database with 3 mock notices (including one Urgent notice) for testing:
```bash
npx prisma db seed
```

### 5. Run the Development Server
Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## Technical Verification: Urgent-First Ordering

The notice sorting logic uses the Prisma query `orderBy: [{ priority: 'desc' }, { publishDate: 'desc' }]`. In both MySQL and PostgreSQL, database enum types sort values based on their definition order in the schema declaration. Since our schema declares `enum Priority { Normal, Urgent }`, `Normal` has index/order weight 1 and `Urgent` has index/order weight 2. Sorting by `priority: 'desc'` ensures that `Urgent` (weight 2) always sorts before `Normal` (weight 1). Within the same priority tier, notices are sorted chronologically by their `publishDate` in descending order, ensuring the most recent notices appear first. This creates a clean dashboard layout where important alerts remain at the top.

---

## Future Improvements

If given more time, I would migrate the local file upload mechanism to a cloud-based object storage service (such as AWS S3 or Cloudinary). The current local directory upload (`public/uploads`) works perfectly in a local dev environment but is incompatible with serverless environments (like Vercel) where the filesystem is read-only or ephemeral.

---

## AI Usage

- **Where AI was used**: The entire codebase, including configuration files, API endpoints, styling animations, database seeders, shared validator modules, reusable UI cards/forms, and custom error screens, was created and iterated in pair-programming sessions with Google DeepMind's Antigravity AI coding assistant.
- **How AI was used**: The AI scaffolded the Next.js Pages router layout, set up Prisma configurations, wrote the server-side validator, generated clean Tailwind CSS responsive layouts, verified database migrations, and implemented error recovery toast panels.
