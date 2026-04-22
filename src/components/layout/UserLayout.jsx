import { Outlet } from 'react-router-dom';
import DemoBanner from './DemoBanner';
import Header from './Header';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import ToastContainer from '../ui/Toast';

export default function UserLayout() {
  return (
    <div className="min-h-screen bg-paper">
      <DemoBanner />
      <div className="flex">
        <Sidebar />
        <div className="flex-1 flex flex-col min-h-screen">
          {/* Header only on mobile/tablet (sidebar has logo on desktop) */}
          <div className="lg:hidden">
            <Header />
          </div>
          <main className="flex-1 pb-16 lg:pb-0">
            <Outlet />
          </main>
          <MobileNav />
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}
