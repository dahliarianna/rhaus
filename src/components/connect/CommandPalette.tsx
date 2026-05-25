import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { useAuth, AppRole } from "@/contexts/ConnectAuth";
import {
  LayoutDashboard,
  User as UserIcon,
  FileText,
  Sparkles,
  Bell,
  Users,
  Building2,
  Inbox,
  CreditCard,
  Kanban,
  DollarSign,
  ShieldCheck,
  MessageSquare,
  Search,
  LogOut,
} from "lucide-react";

type Item = { label: string; to?: string; action?: () => void; icon: any; group: string };

const itemsByRole = (role: AppRole | null): Item[] => {
  if (role === "influencer") {
    return [
      { label: "Dashboard", to: "/connect/influencer", icon: LayoutDashboard, group: "Go to" },
      { label: "Edit profile", to: "/connect/influencer/profile", icon: UserIcon, group: "Go to" },
      { label: "Media kit", to: "/connect/influencer/media-kit", icon: FileText, group: "Go to" },
      { label: "Opportunities", to: "/connect/influencer/opportunities", icon: Sparkles, group: "Go to" },
      { label: "Earnings", to: "/connect/influencer/earnings", icon: DollarSign, group: "Go to" },
      { label: "Messages", to: "/connect/influencer/messages", icon: MessageSquare, group: "Go to" },
      { label: "Notifications", to: "/connect/influencer/notifications", icon: Bell, group: "Go to" },
    ];
  }
  if (role === "brand") {
    return [
      { label: "Dashboard", to: "/connect/brand", icon: LayoutDashboard, group: "Go to" },
      { label: "Discover creators", to: "/connect/brand/discover", icon: Users, group: "Go to" },
      { label: "Shortlists", to: "/connect/brand/shortlists", icon: Sparkles, group: "Go to" },
      { label: "Briefs", to: "/connect/brand/briefs", icon: FileText, group: "Go to" },
      { label: "Proposals", to: "/connect/brand/proposals", icon: Inbox, group: "Go to" },
      { label: "Campaigns", to: "/connect/brand/campaigns", icon: Kanban, group: "Go to" },
      { label: "Company profile", to: "/connect/brand/profile", icon: Building2, group: "Go to" },
      { label: "Billing", to: "/connect/brand/billing", icon: CreditCard, group: "Go to" },
    ];
  }
  if (role === "admin") {
    return [
      { label: "Dashboard", to: "/connect/admin", icon: LayoutDashboard, group: "Go to" },
      { label: "Creators", to: "/connect/admin/influencers", icon: Users, group: "Go to" },
      { label: "Brands", to: "/connect/admin/brands", icon: Building2, group: "Go to" },
      { label: "Proposals builder", to: "/connect/admin/proposals", icon: Inbox, group: "Go to" },
      { label: "Campaign board", to: "/connect/admin/kanban", icon: Kanban, group: "Go to" },
      { label: "Payouts", to: "/connect/admin/payouts", icon: DollarSign, group: "Go to" },
      { label: "Audit log", to: "/connect/admin/audit", icon: ShieldCheck, group: "Go to" },
      { label: "Notifications", to: "/connect/admin/notifications", icon: Bell, group: "Go to" },
    ];
  }
  return [];
};

export const useCommandPalette = () => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return { open, setOpen };
};

export const CommandPalette = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) => {
  const { role, signOut } = useAuth();
  const navigate = useNavigate();
  const items = itemsByRole(role);
  const grouped = items.reduce<Record<string, Item[]>>((acc, i) => {
    (acc[i.group] = acc[i.group] ?? []).push(i);
    return acc;
  }, {});

  const run = (it: Item) => {
    setOpen(false);
    if (it.to) navigate(it.to);
    else it.action?.();
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search or jump to…" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        {Object.entries(grouped).map(([g, list]) => (
          <CommandGroup key={g} heading={g}>
            {list.map((it) => (
              <CommandItem key={it.label} onSelect={() => run(it)}>
                <it.icon className="mr-2 h-4 w-4" />
                {it.label}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
        <CommandSeparator />
        <CommandGroup heading="Account">
          <CommandItem
            onSelect={() => {
              setOpen(false);
              signOut().then(() => navigate("/connect/auth"));
            }}
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign out
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export const CommandTriggerButton = ({ onOpen }: { onOpen: () => void }) => (
  <button
    onClick={onOpen}
    className="hidden md:flex items-center gap-2 flex-1 max-w-md ml-2 h-9 px-3 rounded-md bg-foreground/5 border border-transparent hover:border-foreground/15 transition-colors text-left"
  >
    <Search className="w-3.5 h-3.5 text-foreground/40" />
    <span className="text-sm text-foreground/40">Search or jump to…</span>
    <kbd className="ml-auto text-[10px] font-mono px-1.5 py-0.5 rounded bg-foreground/10 text-foreground/50">
      ⌘K
    </kbd>
  </button>
);
