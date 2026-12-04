# Stash

A full-stack personal cloud file and folder storage web app built with Node.js, Express, PostgreSQL, Prisma, and Supabase Storage.

**Live Demo:** [https://stash-dmkh.onrender.com](https://stash-dmkh.onrender.com)

> Note: Hosted on Render's free tier—may take ~30 seconds to wake up on the first request.

## Features

- **Authentication:** Session-based sign-up and login with persistent PostgreSQL sessions.
- **Nested Folders:** Create nested folders, move through folder hierarchies, and delete folders with an option to keep files.
- **Cloud File Storage:** Upload files, view file metadata, download via temporary signed links, and delete files.
- **Validation & Limits:** Input validation and file upload size limit handling with toast feedback.

## Tech Stack

- **Backend:** Node.js, Express
- **Database & ORM:** PostgreSQL, Prisma
- **Auth & Sessions:** Passport.js, `express-session`, `PrismaSessionStore`, `bcryptjs`
- **Storage & Uploads:** Supabase Storage, Multer
- **Frontend:** EJS, HTML, CSS, Vanilla JavaScript

## Local Setup

1. Clone the repo and install dependencies:
   ```bash
   cd stash
   npm install
   ```
