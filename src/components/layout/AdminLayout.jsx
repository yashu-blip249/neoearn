import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import DemoBanner from './DemoBanner';
import AdminSidebar from './AdminSidebar';
import Header from './Header';
import ToastContainer from '../ui/Toast';

export default function AdminLayout() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-paper">
      {/* Admin demo banner (dark variant) */}
      <div className="bg-admin-dark border-b border-admin-border px-4 py-2 text-center">
        <span className="text-xs font-medium text-warn-bg">{t('admin.banner')}</span>
      </div>
      <DemoBanner />
      <div className="flex">
        <AdminSidebar />
        <div className="flex-1 flex flex-col min-h-screen">
          <div className="lg:hidden">
            <Header />
          </div>
          <main className="flex-1 p-4 lg:p-6">
            <Outlet />
          </main>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}
