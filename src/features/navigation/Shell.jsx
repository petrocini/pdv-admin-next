"use client";

import { useState, useMemo } from 'react';
import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import HeaderBar from './HeaderBar';

export default function Shell({ children }) {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const pathname = usePathname();

  const pageTitle = useMemo(() => {
    if (!pathname || pathname === '/') return 'Dashboard';
    const seg = pathname.split('/').filter(Boolean).slice(-1)[0];
    return seg ? seg.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : 'Dashboard';
  }, [pathname]);

  const toggleSidebar = () => setIsSidebarExpanded((s) => !s);
  const isNewOrderPage = pathname === '/new-order';

  return (
    <div className="flex h-screen bg-white font-sans">
      <Sidebar isExpanded={isSidebarExpanded} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <HeaderBar toggleSidebar={toggleSidebar} pageTitle={pageTitle} isNewOrderPage={isNewOrderPage} />
        <main className={`flex-1 overflow-y-auto bg-churro-bg ${isNewOrderPage ? '' : 'p-6 lg:p-8'}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
