"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Book, Search, MessageCircle, Users, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/home", icon: Home, label: "Home" },
  { href: "/books", icon: Book, label: "Books" },
  { href: "/search", icon: Search, label: "Search" },
  { href: "/messages", icon: MessageCircle, label: "Messages" },
  { href: "/friends", icon: Users, label: "Friends" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around p-2 bg-card border-t shadow-[0_-2px_10px_rgba(0,0,0,0.05)] dark:shadow-none">
      {navItems.map((item) => {
        const isActive = pathname.startsWith(item.href);
        return (
          <Link href={item.href} key={item.href} className="flex flex-col items-center justify-center gap-1 p-1 rounded-md w-16">
            <item.icon className={cn("h-6 w-6 transition-colors", isActive ? "text-primary" : "text-muted-foreground")} />
            <span className={cn("text-xs transition-colors", isActive ? "text-primary font-semibold" : "text-muted-foreground")}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
