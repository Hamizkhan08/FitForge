# Home Workout - No Equipment Web App

Build a comprehensive home workout web application with React, Supabase, and Vercel—all on free tiers! 💪

## 🌟 Features

- **User Authentication**: Secure signup/login with Supabase Auth
- **Workout Programs**: Pre-built programs for Abs, Chest, Arms, Legs, Shoulders
- **3-Level System**: Beginner, Intermediate, Advanced difficulty levels
- **Progress Tracking**: Calendar streaks, workout history, weight/BMI logging
- **Custom Workouts**: Build your own routines from the exercise library
- **Audio Coach**: Web Speech API for real-time workout guidance
- **Reminders**: Browser notifications to stay consistent
- **Responsive Design**: Mobile, tablet, and desktop optimized

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier)
- Vercel account (free tier, for deployment)

### 1. Clone & Install

```bash
cd workout-app
npm install
```

### 2. Set Up Supabase

1. **Create Supabase Project**: Go to [supabase.com](https://supabase.com) and create a new project
2. **Run Database Schema**:
   - Open your Supabase project dashboard
   - Navigate to SQL Editor
   - Copy the contents of `supabase_schema.sql`
   - Run the SQL script
   
3. **Get API Keys**:
   - In Supabase dashboard, go to Settings > API
   - Copy your `Project URL` and `anon/public key`

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser!

## 📊 Database Setup

The app uses the following Supabase tables:

1. **profiles** - User profile data (weight, height, age, gender)
2. **exercises** - Exercise library with videos/GIFs
3. **workout_programs** - Pre-built workout programs
4. **workout_program_days** - Day-by-day program structure
5. **workout_exercises** - Exercises in each program day
6. **user_workouts** - Workout history
7. **user_workout_exercises** - Individual exercise logs
8. **user_progress** - Program progress tracking
9. **weight_logs** - Weight and BMI tracking
10. **user_reminders** - Workout reminders

All tables have Row Level Security (RLS) enabled for data protection.

## 🗂️ Project Structure

```
workout-app/
├── src/
│   ├── components/      # React components
│   │   ├── Auth/       # Login, Signup
│   │   ├── Layout/     # Navbar, Footer (to be added)
│   │   ├── Workout/    # Exercise cards, timers (to be added)
│   │   ├── Progress/   # Calendar, stats (to be added)
│   │   └── Settings/   # User settings (to be added)
│   ├── pages/          # Page components
│   │   ├── Home.jsx    # Landing page
│   │   └── Dashboard.jsx # User dashboard
│   ├── services/       # API/Database services
│   │   ├── exerciseService.js
│   │   ├── workoutService.js
│   │   └── progressService.js
│   ├── stores/         # Zustand state management
│   │   └── authStore.js
│   ├── lib/            # Utilities
│   │   └── supabase.js # Supabase client
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── supabase_schema.sql # Database schema
├── .env.example        # Environment variables template
└── README.md           # This file
```

## 🎨 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **State Management**: Zustand
- **Routing**: React Router v6
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## 🚢 Deployment to Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and log in
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Click "Deploy"

### Option 2: Deploy via Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

Follow the prompts and add your environment variables when asked.

## 📝 Next Steps - Additional Features to Build

The current version includes:
- ✅ Authentication (Login/Signup)
- ✅ Database schema and services
- ✅ Landing page
- ✅ Dashboard with stats

Still to implement:
- [ ] Workout Programs Page (list all programs by muscle group)
- [ ] Program Detail Page (show exercises for each day)
- [ ] Workout Session Page (actual workout execution with timer)
- [ ] Custom Workout Builder
- [ ] Progress/Calendar Page
- [ ] Weight Tracker Page
- [ ] Settings Page with reminders
- [ ] Exercise library seeding with real data

## 🐛 Troubleshooting

### Supabase Connection Issues

- Verify your `.env` file has correct values
- Check that you've run the `supabase_schema.sql` script
- Ensure RLS policies are enabled in Supabase dashboard

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Permission Errors in Supabase

- Check Row Level Security policies in Supabase > Authentication > Policies
- Ensure you're logged in when trying to access protected data

## 💰 Cost Breakdown (Free!)

- **Vercel Free Tier**: 100GB bandwidth/month, unlimited projects
- **Supabase Free Tier**: 500MB database, 1GB storage, 2GB bandwidth
- **Total Monthly Cost**: $0

## 🤝 Contributing

This is a personal project, but feel free to fork and customize for your own needs!

## 📄 License

MIT License - feel free to use for personal projects

---

**Built with ❤️ using React, Supabase, and Vercel**

Need help? Check the Supabase docs: https://supabase.com/docs
