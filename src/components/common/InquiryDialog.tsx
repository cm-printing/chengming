import * as React from "react"
import { Send } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ContactForm } from "@/components/common/ContactForm"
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

  const defaultTriggerText =
    triggerText ||
    (lang === "zh" ? "申请免费打样 & 询价" : "Request Free Proof & Quote")

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant={triggerVariant} className={triggerClassName} />
        }
      >
        <Send className="mr-2 size-4" />
        {defaultTriggerText}
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto w-[95vw] rounded-2xl border-border/80 p-6 shadow-2xl sm:max-w-2xl sm:p-8">
        <DialogHeader className="flex flex-col gap-2 text-left">
          {sku && (
            <span className="font-mono text-xs text-muted-foreground sm:text-sm">
              SKU: {sku}
            </span>
          )}
          <DialogTitle className="font-heading text-xl font-bold text-foreground sm:text-2xl">
            {lang === "zh"
              ? "申请免费打样 / 商务采购询价"
              : "Request Custom Dummy & Price Quote"}
          </DialogTitle>
          <DialogDescription className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {productTitle
              ? `${lang === "zh" ? "针对产品：" : "Product: "}${productTitle}`
              : lang === "zh"
                ? "提交您的印品规格，资深印务工程师将在 2 小时内响应并提供工艺建议"
                : "Submit your print specifications and our engineers will respond within 2 hours"}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 w-full flex justify-center">
          <ContactForm
            lang={lang}
            source="inquiry_dialog"
            productSku={sku}
            productTitle={productTitle}
            className="w-full max-w-none border-none bg-transparent p-0"
            onSuccess={() => {
              setTimeout(() => setOpen(false), 2500)
            }}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
