"use client";

import { IoMenuOutline, IoLogOutOutline } from 'react-icons/io5';
import { useRouter } from 'next/navigation';

export default function HeaderBar({ toggleSidebar, pageTitle, isNewOrderPage }) {
  const router = useRouter();

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
    }
    router.push('/login');
  };

  return (
    <header className="h-20 flex items-center justify-between px-6 lg:px-8 shrink-0 z-10 bg-(--brand-primary)">
      <button onClick={toggleSidebar} className="text-white hover:text-(--brand-cream) focus:outline-none">
        <IoMenuOutline className="text-3xl" />
      </button>

      <h1 className="text-2xl font-bold text-white hidden sm:block">{pageTitle}</h1>

      <div className="flex items-center gap-4">
        <button
          onClick={handleLogout}
          className="text-white hover:text-(--brand-accent) focus:outline-none flex items-center gap-2"
          title="Sair"
        >
          <IoLogOutOutline className="text-2xl" />
          <span className="hidden md:block font-medium">Sair</span>
        </button>
      </div>
    </header>
  );
}
