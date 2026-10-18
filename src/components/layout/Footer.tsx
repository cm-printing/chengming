import {
  Printer,
  Mail,
  Phone,
  Clock,
  MapPin,
  ShieldCheck,
  ExternalLink,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { Lang } from "@/lib/meta"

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
  icp_beian?: string
  gongan_beian?: string
  privacy_url?: string
  terms_url?: string
}

export interface FooterProps {
  lang: Lang
  data: FooterData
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
      {/* 1. 资质认证与核心标准横栏 (ISO 9001, FSC, ISO 12647-2) */}
      {data.certifications && data.certifications.length > 0 && (
        <div className="border-b border-border/60 bg-muted/40 py-4">
          <div className="container mx-auto flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              <ShieldCheck className="size-4 text-primary" />
              <span>{lang === "zh" ? "国际制造与色彩标准认证" : "Certified Manufacturing Standards"}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {data.certifications.map((cert, idx) => (
                <Badge
                  key={idx}
                  variant="outline"
                  className="bg-background text-xs font-normal text-muted-foreground border-border/80"
                >
                  {cert}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. 主体多栏导航与公司介绍 */}
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* 左侧：企业品牌介绍与直连 */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                <Printer className="size-5" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold leading-tight text-foreground">
                  {lang === "zh" ? "佛山市诚铭印刷有限公司" : "Foshan Chengming Printing Co., Ltd."}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {data.slogan || (lang === "zh" ? "精工智印 · 毫厘质感 · 全球交付" : "Precision Print Engineering · Global Delivery")}
                </p>
              </div>
            </div>

            {data.company_intro && (
              <p className="text-xs leading-relaxed text-muted-foreground">
                {data.company_intro}
              </p>
            )}

            {/* 社交平台 / 即时联络 */}
            {data.socials && data.socials.length > 0 && (
              <div className="pt-2">
                <p className="text-xs font-semibold text-foreground/80 mb-2">
                  {lang === "zh" ? "官方通道与即时咨询" : "Official Channels"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {data.socials.map((social, sIdx) => (
                    <a
                      key={sIdx}
                      href={formatUrl(social.url)}
                      target={social.url.startsWith("http") ? "_blank" : undefined}
                      rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1 rounded-md border border-border/60 bg-background px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <span>{social.platform}</span>
                      {social.url.startsWith("http") && (
                        <ExternalLink className="size-3 text-muted-foreground" />
                      )}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 中间：四列结构化导航 */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:col-span-5">
            {data.columns?.map((col, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-3">
                <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider">
                  {col.title}
                </h4>
                <ul className="flex flex-col gap-2 text-xs">
                  {col.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <a
                        href={formatUrl(link.url)}
                        className="text-muted-foreground transition-colors hover:text-primary hover:underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 右侧：联系方式卡片 */}
          <div className="flex flex-col gap-3 lg:col-span-3">
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider">
              {lang === "zh" ? "服务与工务支持" : "Support & Contacts"}
            </h4>
            <div className="rounded-lg border border-border/60 bg-card p-4 flex flex-col gap-3 text-xs shadow-xs">
              {data.phone && (
                <div className="flex items-start gap-2.5">
                  <Phone className="size-4 shrink-0 text-primary mt-0.5" />
                  <div>
                    <span className="block text-[10px] text-muted-foreground uppercase">
                      {lang === "zh" ? "全国服务热线" : "Service Hotline"}
                    </span>
                    <a
                      href={`tel:${data.phone.replace(/[^0-9+]/g, "")}`}
                      className="font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {data.phone}
                    </a>
                  </div>
                </div>
              )}

              {data.email && (
                <div className="flex items-start gap-2.5">
                  <Mail className="size-4 shrink-0 text-primary mt-0.5" />
                  <div>
                    <span className="block text-[10px] text-muted-foreground uppercase">
                      {lang === "zh" ? "业务接单与询价" : "Inquiries Email"}
                    </span>
                    <a
                      href={`mailto:${data.email}`}
                      className="font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {data.email}
                    </a>
                  </div>
                </div>
              )}

              {data.business_hours && (
                <div className="flex items-start gap-2.5">
                  <Clock className="size-4 shrink-0 text-primary mt-0.5" />
                  <div>
                    <span className="block text-[10px] text-muted-foreground uppercase">
                      {lang === "zh" ? "工作响应时间" : "Business Hours"}
                    </span>
                    <span className="text-muted-foreground">{data.business_hours}</span>
                  </div>
                </div>
              )}

              {data.address && (
                <div className="flex items-start gap-2.5 pt-1 border-t border-border/50">
                  <MapPin className="size-4 shrink-0 text-primary mt-0.5" />
                  <span className="text-muted-foreground leading-relaxed">
                    {data.address}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3. 底部版权与合规备案区 */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <div>
            <span>{data.copyright || `© ${new Date().getFullYear()} 佛山市诚铭印刷有限公司. All rights reserved.`}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {data.icp_beian && (
              <a
                href="https://beian.miit.gov.cn"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                {data.icp_beian}
              </a>
            )}
            {data.gongan_beian && (
              <span className="hover:text-foreground transition-colors">
                {data.gongan_beian}
              </span>
            )}
            {data.privacy_url && (
              <a
                href={formatUrl(data.privacy_url)}
                className="hover:text-foreground transition-colors underline"
              >
                {lang === "zh" ? "隐私政策" : "Privacy Policy"}
              </a>
            )}
            {data.terms_url && (
              <a
                href={formatUrl(data.terms_url)}
                className="hover:text-foreground transition-colors underline"
              >
                {lang === "zh" ? "服务条款" : "Terms of Service"}
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
