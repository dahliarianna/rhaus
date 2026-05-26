import { ReactNode, useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  LogOut,
  Search,
  ChevronsUpDown,
  Settings,
  Home as HomeIcon,
  User as UserIcon,
} from "lucide-react";
import { useAuth } from "@/contexts/ConnectAuth";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import ThemeToggle from "@/components/ThemeToggle";
import { formatDistanceToNow } from "date-fns";
import { CommandPalette, CommandTriggerButton, useCommandPalette } from "@/components/connect/CommandPalette";

export interface PortalNavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  group?: string;
  end?: boolean;
}

const NavList = ({ nav }: { nav: PortalNavItem[] }) => {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { pathname } = useLocation();
  const groups = nav.reduce<Record<string, PortalNavItem[]>>((acc, item) => {
    const g = item.group ?? "main";
    (acc[g] = acc[g] ?? []).push(item);
    return acc;
  }, {});

  return (
    <>
      {Object.entries(groups).map(([group, items]) => (
        <SidebarGroup key={group}>
          {!collapsed && (
            <SidebarGroupLabel className="text-[10px] font-mono uppercase tracking-spaced text-foreground/40">
              {group}
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const active = item.end
                  ? pathname === item.to
                  : pathname === item.to || pathname.startsWith(item.to + "/");
                return (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton asChild isActive={active} tooltip={item.label}>
                      <NavLink to={item.to} end={item.end} className="lowercase">
                        <item.icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </>
  );
};

const NotificationsBell = () => {
  const { user } = useAuth();
  const [items, setItems] = useState<any[]>([]);
  const [open, setOpen] = useState(false);

  const load = () => {
    if (!user) return;
    supabase
      .from("notifications")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(10)
      .then(({ data }) => setItems(data ?? []));
  };

  useEffect(() => {
    load();
    if (!user) return;
    const ch = supabase
      .channel("notif-bell-" + user.id)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "notifications", filter: `user_id=eq.${user.id}` },
        load
      )
      .subscribe();
    return () => {
      supabase.removeChannel(ch);
    };
  }, [user]);

  const unread = items.filter((n) => !n.read).length;

  const markAllRead = async () => {
    if (!user) return;
    await supabase.from("notifications").update({ read: true }).eq("user_id", user.id).eq("read", false);
    load();
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          aria-label="notifications"
          className="relative h-9 px-3 flex items-center gap-2 rounded-md bg-foreground/5 border border-transparent hover:border-foreground/15 transition-colors"
        >
          <Bell className="w-4 h-4 text-foreground/60" />
          <span className="hidden md:inline text-sm text-foreground/50">notifications</span>
          {unread > 0 && (
            <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-mono grid place-items-center">
              {unread}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between px-4 py-3 border-b border-foreground/10">
          <div className="text-xs font-mono uppercase tracking-spaced text-foreground/50">
            notifications
          </div>
          {unread > 0 && (
            <button onClick={markAllRead} className="text-xs text-primary lowercase">
              mark all read
            </button>
          )}
        </div>
        <div className="max-h-96 overflow-y-auto">
          {items.length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-foreground/50">
              You're all caught up.
            </div>
          )}
          {items.map((n) => (
            <div
              key={n.id}
              className={cn(
                "px-4 py-3 border-b border-foreground/5 last:border-0",
                !n.read && "bg-primary/5"
              )}
            >
              <div className="text-sm font-medium">{n.title}</div>
              {n.message && <div className="text-xs text-foreground/60 mt-1">{n.message}</div>}
              <div className="text-[10px] font-mono uppercase tracking-wider text-foreground/40 mt-1.5">
                {formatDistanceToNow(new Date(n.created_at), { addSuffix: true })}
              </div>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

const UserMenu = () => {
  const { user, role, signOut } = useAuth();
  const navigate = useNavigate();
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !role) return;
    const table = role === "influencer" ? "influencer_profiles" : role === "brand" ? "brand_profiles" : null;
    const photoCol = role === "influencer" ? "photo_url" : "logo_url";
    if (!table) return;
    supabase
      .from(table)
      .select(photoCol)
      .eq("user_id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data && (data as any)[photoCol]) setPhotoUrl((data as any)[photoCol]);
      });
  }, [user, role]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2 h-9 px-3 rounded-md bg-foreground/5 border border-transparent hover:border-foreground/15 transition-colors">
        <div className="w-6 h-6 rounded-full overflow-hidden shrink-0 bg-foreground/10 grid place-items-center">
          {photoUrl ? (
            <img src={photoUrl} alt="avatar" className="w-full h-full object-cover" />
          ) : (
            <UserIcon className="w-3.5 h-3.5 text-foreground/50" />
          )}
        </div>
        <div className="hidden md:flex flex-col items-start leading-tight">
          <div className="text-xs truncate max-w-[140px] text-foreground/70">{user?.email}</div>
        </div>
        <ChevronsUpDown className="w-3.5 h-3.5 text-foreground/40" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="font-mono text-[10px] uppercase tracking-spaced text-foreground/50">
          signed in as
        </DropdownMenuLabel>
        <DropdownMenuLabel className="text-xs font-normal truncate">{user?.email}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => navigate("/")} className="lowercase">
          <HomeIcon className="w-3.5 h-3.5 mr-2" /> back to site
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={async () => {
            await signOut();
            navigate("/connect/auth");
          }}
          className="lowercase text-red-500 focus:text-red-500"
        >
          <LogOut className="w-3.5 h-3.5 mr-2" /> sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const PortalShell = ({
  brandLabel,
  nav,
  children,
}: {
  brandLabel?: string;
  nav: PortalNavItem[];
  children: ReactNode;
}) => {
  const { open, setOpen } = useCommandPalette();
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background text-foreground">
        <Sidebar collapsible="icon" className="border-r border-foreground/10 [&_[data-sidebar=sidebar]]:bg-background [&_[data-mobile=true]]:!bg-background [&_[data-mobile=true]]:!text-foreground">
          <SidebarHeader className="border-b border-foreground/10 px-3 py-4">
            <Link to="/connect" className="flex items-center gap-2 px-1">
              <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />
              <span className="font-display text-lg lowercase truncate inline-flex items-baseline gap-1">
                revenhaus
                <span className="text-primary text-[0.5rem] font-semibold tracking-wider uppercase relative -top-1.5">
                  connect
                </span>
              </span>
            </Link>
            {brandLabel && (
              <div className="text-[10px] font-mono uppercase tracking-spaced text-foreground/40 px-1 mt-1 group-data-[collapsible=icon]:hidden">
                {brandLabel}
              </div>
            )}
          </SidebarHeader>
          <SidebarContent>
            <NavList nav={nav} />
          </SidebarContent>
          <SidebarFooter className="border-t border-foreground/10 p-2">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="settings" disabled>
                  <Settings className="w-4 h-4" />
                  <span>settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-20 h-14 border-b border-foreground/10 bg-background/80 backdrop-blur-md flex items-center px-4">
            <SidebarTrigger className="-ml-1" />
            <CommandTriggerButton onOpen={() => setOpen(true)} />
            <div className="flex-1" />
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <NotificationsBell />
              <UserMenu />
            </div>
          </header>

          <main className="flex-1 p-6 md:p-10 max-w-[1400px] w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
      <CommandPalette open={open} setOpen={setOpen} />
    </SidebarProvider>
  );
};
