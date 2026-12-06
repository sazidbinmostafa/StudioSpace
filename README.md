# StudioSpace – Creative Workspace & Studio Booking Platform

**Live Website:** (https://studio-space-bd.vercel.app)

StudioSpace is a peer-to-peer creative workspace marketplace where creators can discover and book professional studios for photography, filmmaking, podcasting, music production, art, and other creative projects. Studio owners can list and manage their creative spaces, while users can explore available studios and manage their bookings.

## ✨ Key Features

- **User Authentication:** Secure registration and login using Better Auth, including Google authentication.
- **Browse Studios:** Explore creative studios across multiple categories, including Photo Studio, Film Stage, Podcast Lounge, Music Suite, Workshop, Art Studio, and Dance Studio.
- **Category-Based Filtering:** Find studios easily by selecting a specific category.
- **Studio Details:** View studio images, descriptions, locations, hourly rates, security deposits, capacity, and available amenities.
- **Studio Management:** Authenticated users can add, update, view, and delete their studio listings.
- **Booking System:** Book studios directly and manage personal bookings from the dashboard.
- **Booking Management:** View booking details and track booking statuses.
- **User Dashboard:** Access personalized dashboard information, studio listings, bookings, and profile settings.
- **Profile Management:** Update profile information and profile images.
- **Responsive Design:** Enjoy a responsive interface across desktop, tablet, and mobile devices.
- **Dark and Light Theme:** Switch between dark and light themes.

## 🛠️ Technology Stack

### Frontend
- Next.js 16 (App Router)
- React
- TypeScript
- Tailwind CSS 4
- Shadcn UI
- Better Auth
- Next Themes
- Sonner
- Swiper

### Backend
- Node.js
- Express.js
- MongoDB

### Other Services
- ImgBB – Image hosting
- Vercel – Deployment
- Better Auth – Authentication

## ⚙️ Local Installation and Setup

Follow these steps to run StudioSpace locally.

### 1. Clone the Repository

```bash
git clone https://github.com/sazidbinmostafa/StudioSpace
```

### 2. Navigate to the Project Folder

```bash
cd StudioSpace
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and configure the required environment variables.

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000

IMGBB_API_KEY=your_imgbb_api_key
MongoDB_URI=your_mongodb_connection_string

BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_GOOGLE_CLIENT_ID=your_google_client_id
BETTER_AUTH_GOOGLE_CLIENT_SECRET=your_google_client_secret

```

Use the actual variable names configured in your authentication setup.

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Backend Setup

Clone your backend repository in a separate terminal:

```bash
git clone https://github.com/sazidbinmostafa/Studio-Space-Server
```

Navigate to the backend folder:

```bash
cd studio-space-server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend root directory:

```env
MongoDB_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend server:

```bash
npm run dev
```

The backend API will run at:

`http://localhost:5000`

## 🔐 Examiner Test Credentials

Use the following credentials to explore the authenticated features of StudioSpace.

| Field | Details |
|---|---|
| Website URL | https://studio-space-bd.vercel.app |
| Email | Sazid@gmail.com |
| Password | Admin-Web-14 |

## 📁 Project Structure

```text
studio-space/
├── app/
│   ├── (auth)/
│   ├── (user)/
│   ├── studios/
│   ├── dashboard/
│   ├── about-us/
│   ├── how-it-works/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── home/
│   ├── shared/
│   ├── studios/
│   └── ui/
├── lib/
├── providers/
├── public/
├── types/
├── .env
├── proxy.ts
├── next.config.ts
└── package.json
```

## 🚀 Deployment

- Frontend deployed using Vercel.
- Backend API deployed using Vercel.
- MongoDB Atlas is used for database hosting.
- ImgBB is used for image uploads.

## 👨‍💻 Project Purpose

StudioSpace aims to make creative workspace discovery and booking easier by connecting studio owners with photographers, filmmakers, podcasters, musicians, artists, and other creators.

**StudioSpace – Find Your Space. Create Your Vision.**