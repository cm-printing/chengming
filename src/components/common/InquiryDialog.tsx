import * as React from "react"
import { Phone, CheckCircle2, Send } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Field, FieldLabel } from "@/components/ui/field"
import type { Lang } from "@/lib/meta"

export interface InquiryDialogProps {
  lang: Lang
  productTitle?: string
  sku?: string
  triggerText?: string
  triggerVariant?: "default" | "outline" | "secondary"
  triggerClassName?: string
}

export function InquiryDialog({
  lang,
  productTitle,
  sku,
  triggerText,
  triggerVariant = "default",
  triggerClassName = "",
}: InquiryDialogProps) {
  const [open, setOpen] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)
  const [formData, setFormData] = React.useState({
    name: "",
    phone: "",
    company: "",
    quantity: "",
    notes: "",
  })

  const defaultTriggerText =
    triggerText ||
    (lang === "zh" ? "申请免费打样 & 询价" : "Request Free Proof & Quote")

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    // 模拟提交
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setOpen(false)
      setFormData({ name: "", phone: "", company: "", quantity: "", notes: "" })
    }, 2500)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant={triggerVariant}
            className={triggerClassName}
          />
        }
      >
        <Send className="mr-2 size-4" />
        {defaultTriggerText}
      </DialogTrigger>

      <DialogContent className="sm:max-w-3xl w-[95vw] p-6 sm:p-8 rounded-2xl border-border/80 shadow-2xl">
        <DialogHeader className="text-left flex flex-col gap-2">
          <div className="flex items-center gap-2.5">
            <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs px-2.5 py-1 font-medium">
              {lang === "zh" ? "工务快速通道" : "Direct Factory Support"}
            </Badge>
            {sku && (
              <span className="font-mono text-xs sm:text-sm text-muted-foreground">
                SKU: {sku}
              </span>
            )}
          </div>
          <DialogTitle className="text-xl sm:text-2xl font-bold font-heading text-foreground">
            {lang === "zh"
              ? "申请免费打样 / 商务采购询价"
              : "Request Custom Dummy & Price Quote"}
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {productTitle
              ? `${lang === "zh" ? "针对产品：" : "Product: "}${productTitle}`
              : lang === "zh"
                ? "提交您的印品规格，资深印务工程师将在 2 小时内响应并提供工艺建议"
                : "Submit your print specifications and our engineers will respond within 2 hours"}
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
            <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 className="size-8" />
            </div>
            <h4 className="text-lg font-bold text-foreground">
              {lang === "zh" ? "打样需求已成功提交！" : "Request Submitted Successfully!"}
            </h4>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              {lang === "zh"
                ? "我们已收到您的询价与样品申请，专业工程师将尽快致电并寄出色谱纸样。"
                : "Our technical team will review your specs and contact you with sample proofs."}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5 pt-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field className="gap-1.5">
                <FieldLabel className="text-xs sm:text-sm font-semibold text-foreground">
                  {lang === "zh" ? "您的姓名 *" : "Contact Name *"}
                </FieldLabel>
                <Input
                  required
                  placeholder={lang === "zh" ? "例如：张经理" : "e.g. John Doe"}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="h-10 text-sm"
                />
              </Field>
              <Field className="gap-1.5">
                <FieldLabel className="text-xs sm:text-sm font-semibold text-foreground">
                  {lang === "zh" ? "联系电话 / 微信 *" : "Phone / Mobile *"}
                </FieldLabel>
                <Input
                  required
                  placeholder={
                    lang === "zh" ? "13800000000" : "+86 138 0000 0000"
                  }
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="h-10 text-sm"
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field className="gap-1.5">
                <FieldLabel className="text-xs sm:text-sm font-semibold text-foreground">
                  {lang === "zh" ? "企业 / 机构名称" : "Company / Organization"}
                </FieldLabel>
                <Input
                  placeholder={
                    lang === "zh" ? "企业全称" : "Company legal name"
                  }
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  className="h-10 text-sm"
                />
              </Field>
              <Field className="gap-1.5">
                <FieldLabel className="text-xs sm:text-sm font-semibold text-foreground">
                  {lang === "zh" ? "预估印量 (本/套)" : "Estimated Quantity"}
                </FieldLabel>
                <Input
                  placeholder={lang === "zh" ? "如：500本" : "e.g. 1,000 pcs"}
                  value={formData.quantity}
                  onChange={(e) =>
                    setFormData({ ...formData, quantity: e.target.value })
                  }
                  className="h-10 text-sm"
                />
              </Field>
            </div>

            <Field className="gap-1.5">
              <FieldLabel className="text-xs sm:text-sm font-semibold text-foreground">
                {lang === "zh"
                  ? "定制需求与特殊工艺备注"
                  : "Specifications & Custom Requirements"}
              </FieldLabel>
              <Textarea
                rows={4}
                placeholder={
                  lang === "zh"
                    ? "如纸张克重、特殊烫金、UV工艺、期望交期或需要寄送实体色样..."
                    : "Paper stock, binding style, finishes (hot foil, spot UV), delivery timeline..."
                }
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                className="text-sm leading-relaxed resize-none p-3"
              />
            </Field>

            <div className="flex items-center justify-between pt-4 border-t border-border/60">
              <a
                href="tel:+8675788886666"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="size-4 text-primary" />
                <span>+86 (757) 8888-6666</span>
              </a>

              <Button type="submit" size="lg" className="h-11 px-8 text-sm sm:text-base font-bold shadow-md cursor-pointer">
                {lang === "zh" ? "立即提交申请" : "Submit Request"}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
