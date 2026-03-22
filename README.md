# CareerPath AI

An AI-powered career assistant web application designed to help recent graduates find their ideal career path and land their dream jobs.

![CareerPath AI](https://img.shields.io/badge/CareerPath-AI-blue)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss)

## Features

- **Career Assessment** - Take a comprehensive 10-question personality test to discover your strengths, personality type, and recommended career paths
- **Smart Job Search** - Browse and search job listings with personalized recommendations based on your assessment results
- **Task Management** - Create job search goals, break them down into actionable tasks, and track your progress
- **AI Assistant** - Get career advice, resume tips, interview preparation guidance, and more from our AI-powered assistant
- **Profile Management** - Manage your education, skills, and job preferences

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 3.4 + shadcn/ui
- **State Management**: React Hooks + Local Storage
- **Icons**: Lucide React

## Design Philosophy

Inspired by Apple's minimalist design language:
- Clean white backgrounds with generous whitespace
- Blue accent color (#007AFF) for interactive elements
- Smooth animations and transitions
- Glass morphism effects
- Responsive design for all devices

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/careerpath-ai.git
cd careerpath-ai
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/careerpath-ai)

1. Push your code to GitHub
2. Import your repository on Vercel
3. Vercel will automatically detect the Vite configuration and deploy your app
4. Your app will be live with a custom `.vercel.app` domain

### Environment Variables

No environment variables are required for basic deployment. The app uses local storage for data persistence.

## Project Structure

```
careerpath-ai/
├── src/
│   ├── components/     # Reusable UI components
│   ├── sections/       # Page sections (Dashboard, Jobs, etc.)
│   ├── hooks/          # Custom React hooks
│   ├── data/           # Mock data and constants
│   ├── types/          # TypeScript type definitions
│   ├── App.tsx         # Main application component
│   └── main.tsx        # Application entry point
├── public/             # Static assets
├── dist/               # Build output
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── vite.config.ts      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
└── vercel.json         # Vercel deployment configuration
```

## Features in Detail

### Career Assessment
- 10 carefully crafted questions to understand your personality
- Analysis of your strengths and traits
- Personalized career recommendations
- Industry and role suggestions

### Job Search
- Browse job listings from various industries
- Filter by job type, location, and keywords
- Save favorite jobs for later
- View detailed job descriptions and requirements

### Task Management
- Create structured job search goals
- Automatic task generation based on goals
- Track progress with visual indicators
- Categorize tasks (Resume, Application, Interview, etc.)

### AI Assistant
- Get answers to career-related questions
- Resume and cover letter advice
- Interview preparation tips
- Job search strategy recommendations

## Data Persistence

All user data is stored locally in the browser's localStorage:
- User profile information
- Career assessment results
- Saved jobs
- Goals and tasks
- Chat history with AI assistant

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Design inspired by [Apple](https://www.apple.com)
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide](https://lucide.dev)

## Contact

For questions or feedback, please open an issue on GitHub.

---

Built with ❤️ for recent graduates navigating their career journey.
