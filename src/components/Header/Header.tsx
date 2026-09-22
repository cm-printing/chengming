import { ModeToggle } from "./ModeToggle"
import { Logo } from "./logo"
import { NavMenu } from "./nav-menu"
import { NavigationSheet } from "./navigation-sheet"

export default function Header() {
  return (
    <header className="sticky top-0 z-30 w-full border-b bg-background">
      <div className="container mx-auto flex h-18 w-full items-center justify-between gap-2 px-3 sm:gap-6 sm:px-6">
        {/* 左侧 Logo */}
        <div>
          <Logo />
        </div>
        {/* 中间搜索栏 (仅在 lg 及以上展示，宽度居中自适应) */}
        <div className="mx-4 hidden max-w-md flex-1 justify-center md:flex">
          <NavMenu />
        </div>

        {/* 右侧功能操作区 (语言切换器 + 主题模式切换) */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <ModeToggle />
          <div className="md:hidden">
            <NavigationSheet />
          </div>
        </div>
      </div>
    </header>
  )
}
