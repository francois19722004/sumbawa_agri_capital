import { NavLink, Link, useLocation } from "react-router-dom";
import {
  ChevronUp,
  LogOut,
  ExternalLink,
  Gauge,
  LineChart,
  Wallet,
  Banknote,
  ArrowLeftRight,
  Sprout,
  Wheat,
  Warehouse,
  FileText,
  FolderOpen,
  Receipt,
  Bell,
  Settings,
  HelpCircle,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

type NavItem = {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  children?: { to: string; label: string }[];
};

type NavGroup = {
  label: string;
  items: NavItem[];
};

const groups: NavGroup[] = [
  {
    label: "Overview",
    items: [
      { to: "/dashboard", label: "Dashboard", icon: Gauge },
      { to: "/dashboard/performance", label: "Performance", icon: LineChart },
    ],
  },
  {
    label: "Portfolio",
    items: [
      { to: "/dashboard/holdings", label: "Holdings", icon: Wallet },
      {
        to: "/dashboard/distributions",
        label: "Distributions",
        icon: Banknote,
        badge: "Q2",
      },
      { to: "/dashboard/transactions", label: "Transactions", icon: ArrowLeftRight },
    ],
  },
  {
    label: "Operations",
    items: [
      {
        to: "/dashboard/operations",
        label: "Operations",
        icon: Sprout,
        children: [
          { to: "/dashboard/operations/land", label: "Land" },
          { to: "/dashboard/operations/crops", label: "Crops" },
          { to: "/dashboard/operations/silo", label: "Silo" },
        ],
      },
      { to: "/dashboard/harvests", label: "Harvests", icon: Wheat },
      { to: "/dashboard/storage", label: "Storage", icon: Warehouse },
    ],
  },
  {
    label: "Documents",
    items: [
      { to: "/dashboard/deck", label: "Investor deck", icon: FileText },
      { to: "/dashboard/reports", label: "Reports", icon: FolderOpen },
      { to: "/dashboard/statements", label: "Statements", icon: Receipt },
    ],
  },
];

const accountItems: NavItem[] = [
  { to: "/dashboard/notifications", label: "Notifications", icon: Bell, badge: "3" },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
  { to: "/dashboard/support", label: "Support", icon: HelpCircle },
];

function initials(email: string): string {
  const local = email.split("@")[0] ?? email;
  const parts = local.split(/[._-]/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return local.slice(0, 2).toUpperCase();
}

function isActiveItem(itemTo: string, pathname: string): boolean {
  if (itemTo === "/dashboard") return pathname === "/dashboard";
  return pathname === itemTo || pathname.startsWith(`${itemTo}/`);
}

export function AppSidebar() {
  const { user, signOut } = useAuth();
  const { pathname } = useLocation();
  const email = user?.email ?? "guest";
  const tag = initials(email);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <Link
          to="/dashboard"
          className="flex items-center gap-2.5 rounded-sm px-1 py-1.5"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-volcanic-900 text-[0.65rem] font-bold text-cream-50">
            S
          </span>
          <div className="flex min-w-0 flex-col gap-0.5 group-data-[collapsible=icon]:hidden">
            <span className="truncate font-display text-sm font-bold leading-none tracking-tight text-volcanic-900">
              Sumbawa Agri Capital
              <span className="text-ochre-500">.</span>
            </span>
            <span className="text-[0.6rem] uppercase tracking-[0.18em] text-volcanic-900/55">
              Investor portal
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-1">
        {groups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const active = isActiveItem(item.to, pathname);
                  if (item.children?.length) {
                    return (
                      <SidebarMenuItem key={item.to}>
                        <SidebarMenuButton
                          asChild
                          isActive={active}
                          tooltip={item.label}
                        >
                          <NavLink to={item.to} end>
                            <item.icon className="shrink-0" />
                            <span>{item.label}</span>
                          </NavLink>
                        </SidebarMenuButton>
                        <SidebarMenuSub>
                          {item.children.map((child) => (
                            <SidebarMenuSubItem key={child.to}>
                              <SidebarMenuSubButton
                                asChild
                                isActive={pathname === child.to}
                              >
                                <NavLink to={child.to}>{child.label}</NavLink>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </SidebarMenuItem>
                    );
                  }

                  return (
                    <SidebarMenuItem key={item.to}>
                      <SidebarMenuButton
                        asChild
                        isActive={active}
                        tooltip={item.label}
                      >
                        <NavLink
                          to={item.to}
                          end={item.to === "/dashboard"}
                        >
                          <item.icon className="shrink-0" />
                          <span>{item.label}</span>
                        </NavLink>
                      </SidebarMenuButton>
                      {item.badge && (
                        <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                      )}
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel>Account</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {accountItems.map((item) => {
                const active = isActiveItem(item.to, pathname);
                return (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      tooltip={item.label}
                    >
                      <NavLink to={item.to}>
                        <item.icon className="shrink-0" />
                        <span>{item.label}</span>
                      </NavLink>
                    </SidebarMenuButton>
                    {item.badge && (
                      <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                );
              })}
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Back to public site">
                  <Link to="/">
                    <ExternalLink className="shrink-0" />
                    <span>Public site</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className={cn(
                    "data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground",
                  )}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-volcanic-900 text-[0.65rem] font-bold text-ochre-300">
                    {tag}
                  </span>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{email}</span>
                    <span className="truncate text-[0.65rem] uppercase tracking-[0.16em] text-sidebar-foreground/55">
                      {user ? "Verified" : "Guest"}
                    </span>
                  </div>
                  <ChevronUp className="ml-auto size-4 text-sidebar-foreground/55" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                align="start"
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56"
              >
                <DropdownMenuLabel>Signed in</DropdownMenuLabel>
                <DropdownMenuItem asChild>
                  <Link to="/dashboard/settings">
                    <Settings size={14} />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/dashboard/notifications">
                    <Bell size={14} />
                    Notifications
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => signOut()}>
                  <LogOut size={14} />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
