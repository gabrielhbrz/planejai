import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from './components/layout/RootLayout.tsx';
import { SimulationFormPage } from './pages/SimulationFormPage.tsx';
import { SimulationHistoryPage } from './pages/SimulationHistoryPage';
import { SimulationResultPage } from './pages/SimulationResultPage.tsx';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <SimulationFormPage />,
      },
      {
        path: '/resultado/:id',
        element: <SimulationResultPage />,
      },
      {
        path: '/historico',
        element: <SimulationHistoryPage />,
      },
    ],
  },
]);
