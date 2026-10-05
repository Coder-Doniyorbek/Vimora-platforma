"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  CalendarDays,
  CreditCard,
  FileImage,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageSquare,
  HelpCircle,
  Settings,
  Shapes,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "../logo";

const links = [
  ["/admin", "Dashboard", LayoutDashboard],
  ["/admin/orders", "Buyurtmalar", Mail],
  ["/admin/messages", "Xabarlar", MessageSquare],
  ["/admin/questions", "Savollar", HelpCircle],
  ["/admin/customers", "Mijozlar", Users],
  ["/admin/invitations", "Taklifnomalar", CalendarDays],
  ["/admin/templates", "Dizaynlar", Shapes],
  ["/admin/payments", "To‘lovlar", CreditCard],
  ["/admin/media", "Media", FileImage],
  ["/admin/analytics", "Analitika", BarChart3],
  ["/admin/settings", "Sozlamalar", Settings],
] as const;

export function AdminSidebar() {
  const path = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activePath = mounted ? path ?? "" : "";

  const isActiveLink = (href: string) =>
    activePath === href || (href !== "/admin" && activePath.startsWith(href));

  return (
    <aside className="admin-sidebar">
      <Logo admin />
      <nav className="admin-menu">
        {links.map(([href, label, Icon]) => (
          <Link
            className={`admin-link ${isActiveLink(href) ? "active" : ""}`}
            href={href}
            key={href}
          >
            <Icon size={18} />
            <span>{label}</span>
          </Link>
        ))}

        <button
          className="admin-link"
          style={{ border: 0, background: "transparent", width: "100%" }}
          onClick={async () => {
            await fetch("/api/auth/logout", { method: "POST" });
            router.replace("/admin/login");
            router.refresh();
          }}
        >
          <LogOut size={18} />
          <span>Chiqish</span>
        </button>
      </nav>
    </aside>
  );
}


