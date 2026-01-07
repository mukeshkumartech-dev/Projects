/**
 * Application Sidebar Component
 * 
 * A collapsible sidebar that provides:
 * - Navigation menu with active route highlighting
 * - User profile section with avatar
 * - AI Assistant section (coming soon)
 * - Sign out functionality
 * - Responsive design with icon-only collapsed state
 */

import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  FileText,
  History,
  Settings,
  LogOut,
  User,
  Layout,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { auth } from "@/lib/firebase";
import { SupportWidget } from "@/components/support/SupportWidget";

// Navigation menu configuration
const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: FileText, label: "My Portfolios", path: "/portfolios" },
  { icon: Layout, label: "Templates", path: "/templates" },
  { icon: History, label: "History", path: "/history" },
  { icon: User, label: "Profile", path: "/profile" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export const AppSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { state } = useSidebar();
  const [supportOpen, setSupportOpen] = useState(false);

  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser({
          name: currentUser.displayName || "User",
          email: currentUser.email || "",
        });
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const isCollapsed = state === "collapsed";
  const isActive = (path: string) => location.pathname === path;

  const handleSignOut = async () => {
    try {
      await auth.signOut();
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <>
      <Sidebar collapsible="icon" className="border-r">
        <SidebarHeader className="border-b p-4">
          <div className="flex items-center gap-2 px-2">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Layout className="w-6 h-6 text-primary" />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-none">Portfolio</span>
                <span className="text-xs text-muted-foreground">Builder</span>
              </div>
            )}
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Menu</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {menuItems.map((item) => (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive(item.path)}
                      tooltip={item.label}
                      className="w-full"
                    >
                      <div
                        onClick={() => navigate(item.path)}
                        className="flex items-center gap-3 cursor-pointer"
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>

            {/* 24/7 Support */}
            <SidebarGroup>
              <SidebarGroupLabel>Support</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      onClick={() => setSupportOpen(true)}
                      tooltip="24/7 Support"
                      className="w-full"
                    >
                      <div className="flex items-center gap-3 cursor-pointer">
                        <MessageSquare className="w-4 h-4" />
                        <span>Get Support</span>
                      </div>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup></SidebarGroup>

        </SidebarContent>

        <SidebarFooter className="border-t p-4">
          <div className="flex items-center gap-3 mb-3">
            {!isCollapsed && (
              <>
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {(user?.name === "User" && user?.email ? user.email.charAt(0).toUpperCase() : user?.name?.[0]) || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {user?.name === "User" && user?.email ? user.email.split("@")[0] : (user?.name || "User")}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">{user?.email || "No Email"}</p>
                </div>
              </>
            )}
            {isCollapsed && (
              <Avatar className="w-8 h-8 mx-auto">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {(user?.name === "User" && user?.email ? user.email.charAt(0).toUpperCase() : user?.name?.[0]) || "U"}
                </AvatarFallback>
              </Avatar>
            )}
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={handleSignOut}
          >
            <LogOut className="w-4 h-4 mr-2" />
            {!isCollapsed && "Sign Out"}
          </Button>
        </SidebarFooter>
      </Sidebar>

      {/* 24/7 Support Widget */}
      {supportOpen && <SupportWidget onClose={() => setSupportOpen(false)} />}
    </>
  );
};

