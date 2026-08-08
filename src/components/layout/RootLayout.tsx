import { Outlet } from 'react-router-dom';
import Header from '../shared/Header.tsx';

export function RootLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}
