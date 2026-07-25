# Qodeasy Social Studio

Qodeasy Social Studio is a comprehensive social media marketing and campaign management platform. It allows users to manage brand kits, social accounts, campaigns, and monitor activities.

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, Motion (Framer Motion), Lucide React
- **Backend**: Express, Node.js (via tsx/esbuild)
- **AI Integration**: `@google/genai`

## Getting Started

### Prerequisites

- Node.js (v18+)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/sumannaidur/qodeasy-social-studio.git
   cd qodeasy-social-studio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Environment Setup

Create a `.env` file based on the provided `.env.example`. Make sure you set the required keys like `GEMINI_API_KEY` for AI features:
```bash
cp .env.example .env
```

### Running Locally

To start the development server (which spins up both the Express backend and the Vite frontend):
```bash
npm run dev
```
The app will be available at `http://localhost:3000` (or whatever port Vite maps to).

### Build & Production

To build the project for production:
```bash
npm run build
```

To run the production build locally:
```bash
npm run start
```
