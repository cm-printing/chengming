import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Logo } from "./logo"
import { NavMenu } from "./nav-menu"

export const NavigationSheet = () => {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button size="icon" variant="outline">
            <Menu />
          </Button>
        }
      ></SheetTrigger>
      <SheetContent className="px-6 py-3">
        <Logo />
        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
        <NavMenu orientation="vertical" />
        <SheetFooter>Footer</SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
