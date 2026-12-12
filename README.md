# BelajarPas

BelajarPas is an interactive web application designed to help
students explore their learning preferences through a simple
eight-question quiz and personalized learning recommendations.

## Live Demo

https://belajarpas-alpha.vercel.app

## Project Overview

BelajarPas was developed as a functional prototype for an
AI Product & Web Developer technical assessment.

The application provides an interactive experience where users
can explore their learning preferences across three categories:

- Visual
- Auditory
- Kinesthetic

The results are based on user responses and are intended
for self-reflection rather than psychological diagnosis.

## Key Features

- Responsive and modern landing page
- Interactive eight-question quiz
- Quiz progress indicator
- Previous and next question navigation
- Automatic learning preference scoring
- Multiple dominant preference handling (tie scores)
- Lead form with input validation
- Personalized learning recommendations
- Answer distribution visualization
- Quiz restart functionality
- Marketing event tracking simulation
- UTM parameter persistence using sessionStorage
- Responsive layouts for mobile, tablet, and desktop

## Tech Stack

| Technology    | Purpose                           |
| ------------- | --------------------------------- |
| Next.js       | Web application framework         |
| React         | User interface development        |
| TypeScript    | Type-safe application development |
| Tailwind CSS  | Styling and responsive design     |
| Framer Motion | Animations and transitions        |
| Lucide React  | User interface icons              |
| Git & GitHub  | Version control                   |
| Vercel        | Application deployment            |
| ChatGPT       | AI-assisted development           |

## User Flow

1. Visit the landing page.
2. Click the quiz call-to-action button.
3. Answer eight interactive questions.
4. Complete the simulated lead form.
5. View learning preference results.
6. Explore personalized learning recommendations.
7. Restart the quiz or return to the landing page.

## Scoring System

Each answer represents one learning preference category.

The application calculates the total score for each category
and identifies the highest-scoring preference.

When multiple categories have the same highest score,
the application displays a combined learning preference result.

The displayed percentages represent the distribution of
selected answers, not a measurement of learning ability.

## Marketing Tracking Simulation

The application includes a client-side tracking simulation
that logs marketing events to the browser console.

| Event        | Trigger                           |
| ------------ | --------------------------------- |
| PageView     | Landing page is visited           |
| ViewContent  | Quiz page is opened               |
| StartQuiz    | First answer is selected          |
| CompleteQuiz | All eight questions are completed |
| Lead         | Valid lead form is submitted      |
| ViewResult   | Quiz result is displayed          |

The tracking system preserves UTM parameters throughout
the user journey using sessionStorage.

### UTM Campaign Examples

Instagram Ads:

https://belajarpas-alpha.vercel.app/?utm_source=instagram&utm_medium=paid_social&utm_campaign=belajarpas

Facebook Ads:

https://belajarpas-alpha.vercel.app/?utm_source=facebook&utm_medium=paid_social&utm_campaign=belajarpas

WhatsApp:

https://belajarpas-alpha.vercel.app/?utm_source=whatsapp&utm_medium=messaging&utm_campaign=belajarpas

This implementation is a tracking simulation.
It is not connected to an actual Meta Pixel or external
analytics service.

## Project Structure

```text
src/
├── app/
│   ├── quiz/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── landing/
│   ├── quiz/
│   └── tracking/
├── data/
│   ├── learningStyles.ts
│   └── questions.ts
├── lib/
│   ├── scoring.ts
│   └── tracking.ts
└── types/
    └── quiz.ts
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/zotacloud/belajarpas.git
```

Navigate to the project directory:

```bash
cd belajarpas
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Production Build

```bash
npm run build
npm run start
```

## Code Quality Checks

```bash
npx tsc --noEmit
npx eslint .
```

## AI-Assisted Development

ChatGPT was used throughout the development process
to assist with:

- Project planning and architecture
- UI/UX design and component development
- Quiz logic and scoring implementation
- Form validation
- Marketing tracking simulation
- Debugging and troubleshooting
- Deployment preparation
- Technical documentation

The development process was conducted iteratively,
with manual implementation, browser testing,
and feedback during each development stage.

## Privacy and Limitations

- This application is a functional prototype.
- No database or authentication system is implemented.
- The lead form is intended for dummy data only.
- Personal information is not sent to an external server.
- Marketing events are simulated through browser console logs.
- Learning preference results are not scientifically
  validated psychological assessments.

## Developer

Muhammad Tauhid Ma'rifatullah

GitHub: https://github.com/zotacloud

## Project Status

Functional prototype deployed on Vercel.
