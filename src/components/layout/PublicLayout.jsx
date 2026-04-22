import { Outlet } from 'react-router-dom';
import DemoBanner from './DemoBanner';
import ToastContainer from '../ui/Toast';

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-paper">
      <DemoBanner />
      <Outlet />
      <ToastContainer />
    </div>
  );
}
