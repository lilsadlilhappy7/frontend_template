"use client"

import { useEffect, useState } from "react" // Added hooks
import {
  LayoutDashboard,
  Users,
  Database,
  FileText,
  Bot,
  ChevronsUpDown,
  LogOut,
  CreditCard,
  Bell,
  Folder,
  FolderTreeIcon,
  User,
  Layers,
} from "lucide-react"
import Link from "next/link"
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
} from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Image from "next/image"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"


const homeItems = [
  { title: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { title: "Admin", icon: User, href: "/admins" },
  { title: "Users", icon: Users, href: "/users" },
  { title: "Category", icon: Folder, href: "/category" },
  { title: "Subcategory", icon: FolderTreeIcon, href: "/subcategory" },
  { title: "Attributes", icon: Layers, href: "/attribute" },
]

const documentItems = [
  { title: "Reports", icon: FileText, href: "/report" },
  // { title: "Data Library", icon: Database, href: "/dajs" },
  // { title: "Word Assistant", icon: Bot, href: "/word-assistant" },
]

export function AppSidebar() {
  // 1. Add mounted state
  const [mounted, setMounted] = useState(false)
  const params = useParams()
  // 1. Move the lang definition inside the component using it
  const lang = params?.lang || "en"
  // 2. Set mounted to true after initial render
  useEffect(() => {
    setMounted(true)
  }, [])

  // 3. Return a placeholder or null during server-side rendering
  // to prevent ID mismatches
  if (!mounted) {
    return (
      <Sidebar collapsible="icon">
        <SidebarHeader className="p-4" />
        <SidebarContent />
        <SidebarFooter className="p-2" />
      </Sidebar>
    )
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4">
        <div className="flex items-center justify-between">
          <Link href={`/${lang}/`} className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background">
              <Image
                src="/logo/psa-npic.png"
                alt="PSA NPIC"
                width={20}
                height={20}
                className="size-5 object-contain"
              />
            </div>
            <span className="font-semibold group-data-[collapsible=icon]:hidden">
              PSA NPIC
            </span>
          </Link>
          <div className="group-data-[collapsible=icon]:hidden">
            <Button
              size="icon"
              className="size-8 group-data-[collapsible=icon]:opacity-0 flex items-center justify-center"
              variant="outline"
            >
              <Bell className="size-4" />
            </Button>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Home</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {homeItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <Link href={item.href}>
                      <item.icon className="size-4" />
                      <span>{item.title}</span>

                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}

            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Documents</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {documentItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <Link href={item.href}>
                      <item.icon className="size-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="size-8 rounded-lg">
                <AvatarImage src="/logo/pf.png" alt="Admin" />
                <AvatarFallback className="rounded-lg">AD</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate font-semibold">Dararith</span>
                <span className="truncate text-xs text-muted-foreground">
                  Dararith@gmail.com
                </span>
              </div>
              <ChevronsUpDown className="ml-auto size-4 group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
            side="right"
            align="end"
            sideOffset={4}
          >
            <DropdownMenuItem>
              <Users className="mr-2 size-4" />
              Account
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CreditCard className="mr-2 size-4" />
              Billing
            </DropdownMenuItem>
            {/* <DropdownMenuItem>
              <Bell className="mr-2 size-4" />
              Notifications
            </DropdownMenuItem> */}
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="mr-2 size-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  )
}