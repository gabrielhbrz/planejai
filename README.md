# Planejai

> **This project was developed as a coding challenge for a DIO (Digital Innovation One) bootcamp.**

Planejai is a personal finance planning web application. Based on a user's income, fixed expenses, debts, and financial goal, it calculates how much should be saved each month to reach that goal within the desired timeframe.

The application also provides an AI-powered financial diagnosis, a contextual financial educator chat, and a history of saved plans.

## Features

- Six-step guided form for creating a financial goal.
- Monthly available balance and required monthly savings calculations.
- Personalized diagnosis covering feasibility, budgeting, extra income, and investments.
- Contextual financial educator chat powered by AI.
- Simulation history with dates, values, status, and details.
- Deletion of saved simulations.
- Local persistence for simulations, insights, and chat messages.
- Light and dark themes.
- Responsive layout for desktop and mobile devices.

## Technologies

- **React 19** and **TypeScript** for the user interface and application logic.
- **Vite** for local development and production builds.
- **React Router** for navigation between the form, results, and history pages.
- **Tailwind CSS 4** for responsive styling.
- **Lucide React** for interface icons.
- **React Loading Skeleton** for loading states.
- **Google Gemini API** for financial insights and chat responses.
- **Web Storage API (`localStorage`)** for local data persistence.
- **ESLint** and **Prettier** for code quality and formatting.

## Prerequisites

- Node.js 20 or later.
- npm, installed with Node.js.
- A Google Gemini API key for the AI features.

## Getting Started

1. Clone the repository and enter the project directory:

   ```bash
   git clone <REPOSITORY_URL>
   cd planejai
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file in the project root:

   ```env
   VITE_GEMINI_API_KEY=your_google_gemini_api_key
   ```

   You can create a key in [Google AI Studio](https://aistudio.google.com/app/apikey). Never publish this file or commit a real API key.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the URL shown by Vite, usually `http://localhost:5173`.

### Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Type-check and create a production build
npm run preview  # Serve the production build locally
npm run lint     # Run ESLint
npm run format   # Format files with Prettier
```

## Testing the Main Flow

1. Enter your gross monthly income on the home page.
2. Enter your fixed living expenses and monthly debts or installments.
3. Enter the goal name, goal cost, and desired timeframe in months.
4. Select **Generate simulation**.
5. Review the goal cost, timeframe, and required monthly savings.
6. Wait for the AI diagnosis and review the feasibility, suggestions, extra income, and investment sections.
7. Send a question in the financial chat to receive a contextual response.
8. Open **History** in the header to revisit, inspect, or delete the simulation.

The calculation and history can be tested without an API key. Without a valid Gemini key, only the AI diagnosis and chat will show an error state.

## Implemented Improvements

The project goes beyond the basic goal calculation by offering a complete financial follow-up experience:

- Structured AI diagnosis with feasibility criteria and personalized recommendations.
- Financial education chat connected to the selected goal.
- Persistent insights and chat messages in `localStorage`, preserving context after a page reload.
- History status indicators showing **On track** or **Attention**, based on the monthly savings capacity.
- Responsive navigation and light/dark theme switching.

## Learning Outcomes and Challenges

The main learning outcomes were:

- Building a progressive form with state shared across multiple steps.
- Modeling simulation records and persisting data in the browser without a backend.
- Integrating a generative API with structured prompts and JSON responses.
- Handling loading, error, and retry states for asynchronous requests.
- Using parameterized routes to open a specific simulation.
- Creating a responsive and accessible interface with reusable components.
- Isolating business rules, such as currency parsing and monthly savings calculations, in utility modules.

## Project Structure

```text
src/
├── components/       # Shared and feature-specific UI components
├── context/          # Global contexts, such as the theme
├── data/             # Form data and AI prompts
├── hooks/            # Reusable state, persistence, and integration logic
├── pages/            # Application route pages
├── services/         # External service integrations, such as Gemini
├── styles/           # Theme and global styles
└── utils/            # Formatting and calculation rules
```

## Screenshots

### Form Page

![Form](./screenshots/form.png)`

### History

![History](./screenshots/history.png)

## Usage Example

```text
Monthly income: R$ 5,000.00
Fixed expenses: R$ 2,000.00
Debts/installments: R$ 500.00
Goal: Trip to Japan
Goal cost: R$ 15,000.00
Timeframe: 12 months
```

In this scenario, the application calculates the monthly savings capacity, compares it with the amount required to reach the goal, and presents the corresponding analysis.

## Notes

- Data is stored only in the current browser and is not synchronized across devices.
- The API key is exposed in a frontend application bundle. For production, the Gemini integration should be moved to a secure backend.
- AI-generated recommendations are educational and do not replace professional financial advice.

## License

This project was developed for educational purposes as part of a DIO coding challenge.
