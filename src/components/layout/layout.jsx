import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-background)] font-sans text-[var(--color-primary)]">
      <Header />
      {/* Add padding-top to account for fixed header */}
      <main className="flex-grow pt-24 pb-12 w-full">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;