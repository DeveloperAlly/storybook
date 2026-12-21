import { Navigate, Route, Routes } from 'react-router-dom';
import { HomeScreen } from '../screens/home';

/** One route per approved screen. Increment 1: Home only. */
export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<HomeScreen />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
