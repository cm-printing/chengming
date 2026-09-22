// src/components/Header/nav-menu.tsx
"use client"

import type { ComponentProps } from "react"
import { cn } from "cn"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

export interface NavItem {
  title: string
  href: string
}

const defaultNavItems: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "Product", href: "/" },
  { title: "Machine", href: "/" },
  { title: "About Us", href: "/" },
]

export const NavMenu = ({
  orientation = "horizontal",
  className,
  items = defaultNavItems,
  ...props
}: ComponentProps<typeof NavigationMenu> & {
  items?: NavItem[]
}) => {
  const isVertical = orientation === "vertical"

  return (
    <NavigationMenu
      orientation={orientation}
      className={cn(
        isVertical && "w-full max-w-none items-start justify-start",
        className
      )}
      {...props}
    >
      <NavigationMenuList
        className={cn(
          "gap-4",
          isVertical && "w-full flex-col items-start justify-start"
        )}
      >
        {items.map((item, index) => (
          <NavigationMenuItem
            key={`${item.title}-${index}`}
            className={cn(isVertical && "w-full")}
          >
            <NavigationMenuLink
              render={<a href={item.href}>{item.title} </a>}
              className={cn(isVertical && "w-full justify-start")}
            />
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}
