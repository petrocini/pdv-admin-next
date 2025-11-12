'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  if (pathname === '/login') return null;

  const nav = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Products', href: '/products' },
    { title: 'Adicionais', href: '/adicionais' },
    { title: 'Cupons', href: '/coupons' },
    { title: 'Pedidos', href: '/orders' },
    { title: 'Novo Pedido', href: '/new-order' },
    { title: 'Horários', href: '/schedules' },
  ];

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
    }
    router.push('/login');
  };

  return (
    <header className="w-full bg-(--brand-cream) border-b border-(--brand-secondary)">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="shrink-0">
              <button
                onClick={() => router.push('/')}
                className="flex items-center gap-2 text-lg font-semibold text-(--brand-primary)"
              >
                <span className="inline-block w-8 h-8 rounded-md bg-(--brand-primary) mr-2" />
                PDV Admin
              </button>
            </div>
            <nav
              className="hidden md:flex md:items-center md:space-x-2"
              aria-label="Primary Navigation"
            >
              {nav.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      active
                        ? 'bg-(--brand-primary) text-(--brand-cream)'
                        : 'text-gray-700 hover:bg-(--brand-secondary) hover:text-white'
                    }`}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="md:hidden">
              <button
                aria-label="Open menu"
                onClick={() => setOpen(!open)}
                className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-(--brand-cream) border-t border-(--brand-secondary)">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-3 py-2 rounded-md text-base font-medium ${pathname === item.href ? 'bg-(--brand-primary) text-(--brand-cream)' : 'text-gray-700 hover:bg-(--brand-secondary) hover:text-white'}`}
                onClick={() => setOpen(false)}
              >
                {item.title}
              </Link>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                router.push('/new-order');
              }}
              className="w-full text-left px-3 py-2 rounded-md bg-(--brand-accent) text-white font-medium"
            >
              New Order
            </button>
            <button
              onClick={() => {
                setOpen(false);
                handleLogout();
              }}
              className="w-full text-left px-3 py-2 rounded-md border border-(--brand-primary) text-(--brand-primary)"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
