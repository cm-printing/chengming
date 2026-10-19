import * as React from "react"
import { Printer, Mail, Phone, Clock, MapPin } from "lucide-react"
import type { Lang } from "@/lib/meta"
import { cn } from "@/lib/utils"

export interface FooterColumnLink {
  label: string
  url: string
}

export interface FooterColumn {
  title: string
  links: FooterColumnLink[]
}

export interface FooterSocial {
  platform: string
  url: string
}

export interface FooterData {
  slogan?: string
  company_intro?: string
  columns?: FooterColumn[]
  email?: string
  phone?: string
  business_hours?: string
  address?: string
  certifications?: string[]
  socials?: FooterSocial[]
  copyright?: string
  privacy_url?: string
  terms_url?: string
}

export interface FooterProps {
  lang: Lang
  data: FooterData
}

// 10 大受支持的社交媒体矢量图标与专属品牌主题色库
interface SocialBrandDef {
  key: string
  label: string
  hoverClass: string
  icon: React.ReactNode
}

const SUPPORTED_SOCIAL_BRANDS: SocialBrandDef[] = [
  {
    key: "linkedin",
    label: "LinkedIn",
    hoverClass: "hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2] hover:shadow-sm hover:shadow-[#0A66C2]/30",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    hoverClass: "hover:bg-[#25D366] hover:text-white hover:border-[#25D366] hover:shadow-sm hover:shadow-[#25D366]/30",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08 0 1.23.9 2.41 1.02 2.58.13.17 1.76 2.69 4.27 3.77.6.26 1.06.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.11-.23-.17-.48-.29z" />
      </svg>
    ),
  },
  {
    key: "wechat",
    label: "WeChat",
    hoverClass: "hover:bg-[#07C160] hover:text-white hover:border-[#07C160] hover:shadow-sm hover:shadow-[#07C160]/30",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
        <path d="M8.5 2C4.36 2 1 4.91 1 8.5c0 1.99.96 3.77 2.48 4.97L2.5 17l4.02-1.34c.63.18 1.3.28 1.98.28.21 0 .42-.01.63-.03-.27-.76-.43-1.57-.43-2.41 0-3.87 3.58-7 8-7 .25 0 .5.01.75.04C16.32 3.92 12.72 2 8.5 2M6 5.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5m5 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M16 8c-3.87 0-7 2.69-7 6s3.13 6 7 6c.64 0 1.25-.08 1.83-.24L21 21l-.87-2.61C21.91 17.26 23 15.73 23 14c0-3.31-3.13-6-7-6m-2.5 3a1 1 0 1 1 0 2 1 1 0 0 1 0-2m5 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
      </svg>
    ),
  },
  {
    key: "qq",
    label: "QQ",
    hoverClass: "hover:bg-[#12B7F5] hover:text-white hover:border-[#12B7F5] hover:shadow-sm hover:shadow-[#12B7F5]/30",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.38 5.07L2 22l5.07-1.34C8.53 21.52 10.21 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 16.5c-1.8 0-3.4-.64-4.66-1.72l-.33-.28-2.65.7.72-2.58-.29-.36A7.94 7.94 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" />
      </svg>
    ),
  },
  {
    key: "red",
    label: "小红书",
    hoverClass: "hover:bg-[#FF2442] hover:text-white hover:border-[#FF2442] hover:shadow-sm hover:shadow-[#FF2442]/30",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.1 14.5c-1.2.5-3.3.6-4.6.3-1.6-.4-2.5-1.5-2.5-3 0-1.7 1.3-3.1 3.2-3.1 2 0 3.3 1.3 3.3 3.1 0 .6-.1 1.2-.4 1.7l1.7.5-.7.5zM12 8.5c-.7 0-1.3.5-1.3 1.2 0 .7.6 1.2 1.3 1.2s1.3-.5 1.3-1.2c0-.7-.6-1.2-1.3-1.2z" />
      </svg>
    ),
  },
  {
    key: "douyin",
    label: "抖音",
    hoverClass: "hover:bg-[#FE2C55] hover:text-white hover:border-[#FE2C55] hover:shadow-sm hover:shadow-[#FE2C55]/30",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
        <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.58 2.5 2.54 2.54 0 0 1-2.54-2.5 2.54 2.54 0 0 1 2.54-2.5c.36 0 .71.07 1.02.2V9.92a5.717 5.717 0 0 0-1.02-.09 5.64 5.64 0 0 0-5.63 5.64 5.64 5.64 0 0 0 5.63 5.64 5.64 5.64 0 0 0 5.63-5.64V8.75c1.46 1.04 3.25 1.66 5.18 1.66v-3.1a5.614 5.614 0 0 1-3.68-1.49z" />
      </svg>
    ),
  },
  {
    key: "youtube",
    label: "YouTube",
    hoverClass: "hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000] hover:shadow-sm hover:shadow-[#FF0000]/30",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
        <path d="M21.58 7.19a2.506 2.506 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.87.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.9 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.506 2.506 0 0 0 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
      </svg>
    ),
  },
  {
    key: "facebook",
    label: "Facebook",
    hoverClass: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] hover:shadow-sm hover:shadow-[#1877F2]/30",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95C18.05 21.45 22 17.19 22 12z" />
      </svg>
    ),
  },
  {
    key: "instagram",
    label: "Instagram",
    hoverClass: "hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:text-white hover:border-transparent hover:shadow-sm hover:shadow-[#DD2A7B]/30",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    key: "x",
    label: "X",
    hoverClass: "hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black hover:border-black dark:hover:border-white hover:shadow-sm hover:shadow-black/20",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-3" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
]

function resolveSocialBrand(platform: string): SocialBrandDef {
  const p = platform.toLowerCase()
  const matched = SUPPORTED_SOCIAL_BRANDS.find((brand) => {
    if (brand.key === "linkedin" && (p.includes("linkedin") || p.includes("领英"))) return true
    if (brand.key === "whatsapp" && p.includes("whatsapp")) return true
    if (brand.key === "wechat" && (p.includes("wechat") || p.includes("微信"))) return true
    if (brand.key === "qq" && p.includes("qq")) return true
    if (brand.key === "red" && (p.includes("小红书") || p.includes("red"))) return true
    if (brand.key === "douyin" && (p.includes("抖音") || p.includes("tiktok") || p.includes("douyin"))) return true
    if (brand.key === "youtube" && p.includes("youtube")) return true
    if (brand.key === "facebook" && (p.includes("facebook") || p.includes("fb"))) return true
    if (brand.key === "instagram" && (p.includes("instagram") || p.includes("ins"))) return true
    if (brand.key === "x" && (p.includes("twitter") || p === "x" || p.includes("推特"))) return true
    return false
  })

  return (
    matched ?? {
      key: "generic",
      label: platform,
      hoverClass: "hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-sm",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
    }
  )
}

export function Footer({ lang, data }: FooterProps) {
  const formatUrl = (url: string) => {
    if (
      url.startsWith("http://") ||
      url.startsWith("https://") ||
      url.startsWith("#")
    ) {
      return url
    }
    const clean = url.startsWith("/") ? url : `/${url}`
    return `/${lang}${clean}`
  }

  return (
    <footer className="w-full border-t border-border bg-muted/20 text-foreground">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* 严格按照 2 : 6 : 2 比例划分的 10 列栅格系统 */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-10 items-start">
          {/* 左侧：企业品牌标识与用户配置的社交平台 (占 2/10 比例) */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                <Printer className="size-5" />
              </div>

              <div className="flex flex-col">
                <h3 className="font-heading text-sm leading-tight font-bold text-foreground">
                  {lang === "zh"
                    ? "佛山市诚铭印刷有限公司"
                    : "Foshan Chengming Printing Co., Ltd."}
                </h3>
                {data.slogan && (
                  <span className="text-[11px] text-muted-foreground mt-0.5 leading-snug">
                    {data.slogan}
                  </span>
                )}
              </div>
            </div>

            {/* 仅展示用户在 CMS 中配置的社交平台 */}
            {data.socials && data.socials.length > 0 && (
              <div className="flex flex-col gap-2 pt-1">
                <span className="text-[11px] font-semibold text-foreground/80 tracking-wide uppercase">
                  {lang === "zh" ? "关注与联络" : "Follow Us"}
                </span>
                <div className="flex flex-wrap gap-2">
                  {data.socials.map((social, idx) => {
                    const brand = resolveSocialBrand(social.platform)
                    return (
                      <a
                        key={idx}
                        href={formatUrl(social.url)}
                        target={social.url.startsWith("http") ? "_blank" : undefined}
                        rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                        title={social.platform}
                        aria-label={social.platform}
                        className={cn(
                          "flex size-8 items-center justify-center rounded-md border border-border/70 bg-background text-muted-foreground transition-all duration-200 cursor-pointer",
                          brand.hoverClass
                        )}
                      >
                        {brand.icon}
                      </a>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 中间：多栏结构化导航 (占据大部分空间：占 6/10 比例) */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-6 px-0 lg:px-4">
            {data.columns?.map((col, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-3">
                <h4 className="text-xs font-semibold tracking-wider text-foreground uppercase">
                  {col.title}
                </h4>
                <ul className="flex flex-col gap-2 text-xs">
                  {col.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <a
                        href={formatUrl(link.url)}
                        className="link-underline-slide text-muted-foreground transition-colors hover:text-primary"
                      >
                        <span>{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 右侧：服务与工务支持卡片 (占 2/10 比例) */}
          <div className="flex flex-col gap-3 lg:col-span-2">
            <h4 className="text-xs font-semibold tracking-wider text-foreground uppercase">
              {lang === "zh" ? "服务与工务支持" : "Support & Contacts"}
            </h4>
            <div className="flex flex-col gap-3 rounded-lg border border-border/60 bg-card p-3.5 text-xs shadow-xs">
              {data.phone && (
                <div className="flex items-start gap-2">
                  <Phone className="mt-0.5 size-3.5 shrink-0 text-primary" />
                  <div>
                    <span className="block text-[10px] text-muted-foreground uppercase">
                      {lang === "zh" ? "服务专线" : "Service Hotline"}
                    </span>
                    <a
                      href={`tel:${data.phone.replace(/[^0-9+]/g, "")}`}
                      className="font-medium text-foreground transition-colors hover:text-primary text-[11px]"
                    >
                      {data.phone}
                    </a>
                  </div>
                </div>
              )}

              {data.email && (
                <div className="flex items-start gap-2">
                  <Mail className="mt-0.5 size-3.5 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <span className="block text-[10px] text-muted-foreground uppercase">
                      {lang === "zh" ? "接单与询价" : "Inquiries"}
                    </span>
                    <a
                      href={`mailto:${data.email}`}
                      className="font-medium text-foreground transition-colors hover:text-primary text-[11px] break-all"
                    >
                      {data.email}
                    </a>
                  </div>
                </div>
              )}

              {data.business_hours && (
                <div className="flex items-start gap-2">
                  <Clock className="mt-0.5 size-3.5 shrink-0 text-primary" />
                  <div>
                    <span className="block text-[10px] text-muted-foreground uppercase">
                      {lang === "zh" ? "响应时间" : "Hours"}
                    </span>
                    <span className="text-muted-foreground text-[11px] leading-tight block">
                      {data.business_hours}
                    </span>
                  </div>
                </div>
              )}

              {data.address && (
                <div className="flex items-start gap-2 border-t border-border/50 pt-2">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary" />
                  <span className="leading-relaxed text-muted-foreground text-[10px]">
                    {data.address}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 底部版权与海外隐私/条款链接 (彻底移除国内备案号) */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <div>
            <span>
              {data.copyright ||
                `© ${new Date().getFullYear()} Foshan Chengming Printing Co., Ltd. All rights reserved.`}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {data.privacy_url && (
              <a
                href={formatUrl(data.privacy_url)}
                className="link-underline-slide transition-colors hover:text-foreground"
              >
                <span>{lang === "zh" ? "隐私政策" : "Privacy Policy"}</span>
              </a>
            )}
            {data.terms_url && (
              <a
                href={formatUrl(data.terms_url)}
                className="link-underline-slide transition-colors hover:text-foreground"
              >
                <span>{lang === "zh" ? "服务条款" : "Terms of Service"}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
