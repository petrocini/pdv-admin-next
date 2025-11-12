'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  IoStatsChartOutline,
  IoGridOutline,
  IoAddCircleOutline,
  IoFastFoodOutline,
  IoLayersOutline,
  IoTicketOutline,
  IoCalendarOutline,
} from 'react-icons/io5';

export default function Sidebar({ isExpanded = true }) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === '/login') return null;

  const nav = [
    { title: 'Dashboard', href: '/dashboard', icon: IoStatsChartOutline },
    { title: 'Pedidos', href: '/orders', icon: IoGridOutline },
    { title: 'Novo Pedido', href: '/new-order', icon: IoAddCircleOutline },
    { title: 'Produtos', href: '/products', icon: IoFastFoodOutline },
    { title: 'Grupos de Adicionais', href: '/adicionais', icon: IoLayersOutline },
    { title: 'Cupons', href: '/coupons', icon: IoTicketOutline },
    { title: 'Horários', href: '/schedules', icon: IoCalendarOutline },
  ];

  const linkClasses =
    'flex items-center justify-center lg:justify-start px-4 py-3 text-(--brand-cream) hover:bg-(--brand-secondary)/30 rounded-lg group';
  const activeBg = 'bg-(--brand-secondary)/40';

  return (
    <aside
      className={`shrink-0 shadow-lg flex flex-col transition-all duration-300 ease-in-out ${isExpanded ? 'w-64' : 'w-20'} h-screen bg-(--brand-primary) text-(--brand-cream)`}
    >
      <div className="h-20 flex items-center justify-center border-b shrink-0 px-4 border-(--brand-secondary)">
        <img src="/logo-plain.png" alt="Logo" className="rounded-full w-10 h-10 bg-white" />
        <h1
          className={`text-xl font-bold text-white ml-3 whitespace-nowrap overflow-hidden transition-all duration-300 ${
            isExpanded ? 'w-auto opacity-100' : 'w-0 opacity-0'
          }`}
        >
          Churros PDV
        </h1>
      </div>

      <nav className="flex-1 px-2 py-4 space-y-2 overflow-y-auto">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${linkClasses} ${active ? activeBg : ''}`}
            >
              <Icon
                className={`text-2xl transition-colors ${active ? 'text-white' : 'text-(--brand-cream) group-hover:text-white'}`}
              />
              <span
                className={`ml-4 whitespace-nowrap overflow-hidden font-semibold ${isExpanded ? 'block' : 'hidden'} ${active ? 'text-white' : 'text-(--brand-cream)'}`}
              >
                {item.title}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
