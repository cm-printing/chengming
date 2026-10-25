import * as React from "react"
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { TurnstileWidget, type TurnstileWidgetRef } from "./TurnstileWidget"
import {
  ContactFormSchema,
  type ContactFormData,
} from "@/lib/schema/contact"
import type { Lang } from "@/lib/content"

export interface ContactFormProps {
  lang: Lang
  title?: string
  description?: string
  source?: string
  productSku?: string
  productTitle?: string
  siteKey?: string
  onSuccess?: () => void
  className?: string
}

export function ContactForm({
  lang,
  title,
  description,
  source = "contact_page",
  productSku,
  productTitle,
  siteKey,
  onSuccess,
  className = "",
}: ContactFormProps) {
  const [formData, setFormData] = React.useState<Partial<ContactFormData>>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    acceptTerms: false,
    source,
    productSku,
    productTitle,
    company_website: "", // 蜜罐
    turnstileToken: "",
  })

  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSuccess, setIsSuccess] = React.useState(false)
  const [submitError, setSubmitError] = React.useState<string | null>(null)
  const turnstileRef = React.useRef<TurnstileWidgetRef>(null)

  const defaultTitle =
    title || (lang === "zh" ? "在线留言 / 业务咨询" : "Contact Us")
  const defaultDesc =
    description ||
    (lang === "zh"
      ? "填写下方表单，我们的资深工务工程师将在 2 小时内响应并提供工艺建议。"
      : "We'd love to hear from you. Please fill out this form.")

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // 清除当前字段错误
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleCheckboxChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, acceptTerms: checked }))
    if (fieldErrors.acceptTerms) {
      setFieldErrors((prev) => {
        const next = { ...prev }
        delete next.acceptTerms
        return next
      })
    }
  }

  const handleTurnstileVerify = React.useCallback((token: string) => {
    setFormData((prev) => {
      if (prev.turnstileToken === token) return prev
      return { ...prev, turnstileToken: token }
    })
    setSubmitError(null)
  }, [])

  const handleTurnstileExpire = React.useCallback(() => {
    setFormData((prev) => {
      if (!prev.turnstileToken) return prev
      return { ...prev, turnstileToken: undefined }
    })
  }, [])

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitError(null)

    // 前端 Zod 预校验
    const validation = ContactFormSchema.safeParse(formData)
    if (!validation.success) {
      const errors: Record<string, string> = {}
      for (const issue of validation.error.issues) {
        const path = issue.path[0]?.toString()
        if (path && !errors[path]) {
          errors[path] = issue.message
        }
      }
      setFieldErrors(errors)
      return
    }

    // 检查是否已完成 Turnstile 人机验证
    if (!formData.turnstileToken) {
      setSubmitError(
        lang === "zh"
          ? "请等待安全验证（Cloudflare Turnstile）完成后再提交"
          : "Please wait for Turnstile security verification to complete."
      )
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      interface ApiResponse {
        success?: boolean
        error?: string
        fields?: Record<string, string | string[]>
      }

      const data = (await response.json().catch(() => null)) as ApiResponse | null

      if (!response.ok || !data?.success) {
        // 校验失败或人机校验失效时，清除单次失效 Token 并重置 Widget
        turnstileRef.current?.reset()
        setFormData((prev) => ({ ...prev, turnstileToken: undefined }))

        if (data?.fields) {
          const apiErrors: Record<string, string> = {}
          for (const key of Object.keys(data.fields)) {
            const val = data.fields[key]
            apiErrors[key] = Array.isArray(val) ? val[0] : val
          }
          setFieldErrors(apiErrors)
        }
        setSubmitError(
          data?.error ||
            (lang === "zh"
              ? "表单提交失败，请检查填写内容后重试"
              : "Submission failed, please check your inputs.")
        )
        return
      }

      setIsSuccess(true)
      if (onSuccess) onSuccess()
    } catch (err: any) {
      console.error("Form submit network error:", err)
      setSubmitError(
        lang === "zh"
          ? "网络通讯异常，请稍后重试或直接致电客服"
          : "Network error occurred. Please try again later."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className={`w-full max-w-lg rounded-xl border bg-muted p-1 ${className}`}>
        <Card className="relative isolate rounded-lg bg-background p-8 text-center shadow-none dark:border-foreground/20">
          <div className="flex flex-col items-center justify-center gap-4 py-8">
            <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 className="size-8" />
            </div>
            <h3 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              {lang === "zh" ? "提交成功！" : "Message Sent Successfully!"}
            </h3>
            <p className="max-w-md text-sm text-muted-foreground leading-relaxed">
              {lang === "zh"
                ? "我们已收到您的定制需求，资深工务工程师将在 2 小时内与您联络并提供打样方案。"
                : "Thank you for reaching out. Our engineering consultants will be in touch within 2 hours."}
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setIsSuccess(false)
                setFormData({
                  firstName: "",
                  lastName: "",
                  email: "",
                  phone: "",
                  company: "",
                  message: "",
                  acceptTerms: false,
                  source,
                  productSku,
                  productTitle,
                  company_website: "",
                  turnstileToken: "",
                })
              }}
            >
              {lang === "zh" ? "再发一条留言" : "Send Another Message"}
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className={`w-full max-w-lg rounded-xl border bg-muted p-1 ${className}`}>
      <Card className="relative isolate rounded-lg bg-background shadow-none lg:ms-auto dark:border-foreground/20">
        <CardHeader className="gap-1">
          <CardTitle className="font-medium text-xl">{defaultTitle}</CardTitle>
          <CardDescription className="text-base">{defaultDesc}</CardDescription>
        </CardHeader>
        <CardContent className="mt-2">
          <form onSubmit={handleSubmit} noValidate>
            {/* 蜜罐字段（对机器人不可见，人类不会填写） */}
            <div className="sr-only opacity-0 absolute -z-10 pointer-events-none" aria-hidden="true">
              <label htmlFor="company_website">Do not fill this</label>
              <input
                type="text"
                id="company_website"
                name="company_website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.company_website || ""}
                onChange={handleChange}
              />
            </div>

            <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
              {/* 名 (First Name) */}
              <div className="col-span-2 sm:col-span-1">
                <Label htmlFor="firstName" className={fieldErrors.firstName ? "text-destructive" : ""}>
                  {lang === "zh" ? "名字 (First Name)" : "First Name"} *
                </Label>
                <Input
                  className="mt-2 bg-white shadow-none dark:bg-muted/40"
                  id="firstName"
                  name="firstName"
                  placeholder={lang === "zh" ? "您的名字" : "First name"}
                  autoComplete="given-name"
                  required
                  value={formData.firstName || ""}
                  onChange={handleChange}
                  aria-invalid={!!fieldErrors.firstName}
                />
                {fieldErrors.firstName && (
                  <p className="mt-1 text-xs text-destructive">{fieldErrors.firstName}</p>
                )}
              </div>

              {/* 姓 (Last Name) */}
              <div className="col-span-2 sm:col-span-1">
                <Label htmlFor="lastName" className={fieldErrors.lastName ? "text-destructive" : ""}>
                  {lang === "zh" ? "姓氏 (Last Name)" : "Last Name"} *
                </Label>
                <Input
                  className="mt-2 bg-white shadow-none dark:bg-muted/40"
                  id="lastName"
                  name="lastName"
                  placeholder={lang === "zh" ? "您的姓氏" : "Last name"}
                  autoComplete="family-name"
                  required
                  value={formData.lastName || ""}
                  onChange={handleChange}
                  aria-invalid={!!fieldErrors.lastName}
                />
                {fieldErrors.lastName && (
                  <p className="mt-1 text-xs text-destructive">{fieldErrors.lastName}</p>
                )}
              </div>

              {/* 邮箱 (Email) */}
              <div className="col-span-2">
                <Label htmlFor="email" className={fieldErrors.email ? "text-destructive" : ""}>
                  {lang === "zh" ? "电子邮箱" : "Email"} *
                </Label>
                <Input
                  className="mt-2 bg-white shadow-none dark:bg-muted/40"
                  id="email"
                  name="email"
                  placeholder={lang === "zh" ? "name@company.com" : "Email"}
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email || ""}
                  onChange={handleChange}
                  aria-invalid={!!fieldErrors.email}
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-destructive">{fieldErrors.email}</p>
                )}
              </div>

              {/* 电话 (Phone) */}
              <div className="col-span-2 sm:col-span-1">
                <Label htmlFor="phone">
                  {lang === "zh" ? "联系电话" : "Phone"}
                </Label>
                <Input
                  className="mt-2 bg-white shadow-none dark:bg-muted/40"
                  id="phone"
                  name="phone"
                  placeholder={lang === "zh" ? "+86 138-0000-0000" : "+1 (555) 000-0000"}
                  type="tel"
                  autoComplete="tel"
                  value={formData.phone || ""}
                  onChange={handleChange}
                />
              </div>

              {/* 公司 (Company) */}
              <div className="col-span-2 sm:col-span-1">
                <Label htmlFor="company">
                  {lang === "zh" ? "公司 / 机构" : "Company"}
                </Label>
                <Input
                  className="mt-2 bg-white shadow-none dark:bg-muted/40"
                  id="company"
                  name="company"
                  placeholder={lang === "zh" ? "公司或机构全称" : "Company name"}
                  autoComplete="organization"
                  value={formData.company || ""}
                  onChange={handleChange}
                />
              </div>

              {/* 留言内容 (Message) */}
              <div className="col-span-2">
                <Label htmlFor="message" className={fieldErrors.message ? "text-destructive" : ""}>
                  {lang === "zh" ? "需求描述 / 留言内容" : "Message"} *
                </Label>
                <Textarea
                  className="mt-2 bg-white shadow-none dark:bg-muted/40"
                  id="message"
                  name="message"
                  placeholder={
                    lang === "zh"
                      ? "请简要描述您的印品要求（如画册开本、页数、材质克重、数量或期望交付时间）..."
                      : "Please specify print requirements (format, page count, paper type, quantity)..."
                  }
                  rows={5}
                  required
                  value={formData.message || ""}
                  onChange={handleChange}
                  aria-invalid={!!fieldErrors.message}
                />
                {fieldErrors.message && (
                  <p className="mt-1 text-xs text-destructive">{fieldErrors.message}</p>
                )}
              </div>

              {/* Cloudflare Turnstile 验证 */}
              <div className="col-span-2">
                <TurnstileWidget
                  ref={turnstileRef}
                  siteKey={siteKey}
                  onVerify={handleTurnstileVerify}
                  onExpire={handleTurnstileExpire}
                />
              </div>

              {/* 条款勾选 (Terms & Conditions) */}
              <div className="col-span-2 flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="acceptTerms"
                    checked={formData.acceptTerms === true}
                    onCheckedChange={(checked) => handleCheckboxChange(checked === true)}
                  />
                  <Label htmlFor="acceptTerms" className="text-xs sm:text-sm font-normal cursor-pointer leading-tight">
                    {lang === "zh" ? (
                      <>
                        我已阅读并同意诚铭印刷的
                        <a className="ml-1 text-primary underline" href="/help" target="_blank" rel="noreferrer">
                          服务条款与隐私政策
                        </a>
                        。
                      </>
                    ) : (
                      <>
                        You agree to our
                        <a className="ml-1 text-primary underline" href="/en/help" target="_blank" rel="noreferrer">
                          terms and conditions
                        </a>
                        .
                      </>
                    )}
                  </Label>
                </div>
                {fieldErrors.acceptTerms && (
                  <p className="text-xs text-destructive">{fieldErrors.acceptTerms}</p>
                )}
              </div>
            </div>

            {/* 总体错误提示 */}
            {submitError && (
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-xs text-destructive sm:text-sm">
                <AlertCircle className="size-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            {/* 提交按钮 */}
            <Button
              className="mt-6 w-full font-semibold"
              size="lg"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  {lang === "zh" ? "正在提交..." : "Submitting..."}
                </>
              ) : (
                lang === "zh" ? "立即提交咨询" : "Submit"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
