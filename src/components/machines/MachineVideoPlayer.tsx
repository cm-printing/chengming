"use client"

import * as React from "react"
import { Play, Video } from "lucide-react"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { Lang } from "@/lib/meta"

export interface MachineVideoProps {
  lang: Lang
  video: {
    src?: string
    title?: string
  }
  coverImage?: string
}

export function MachineVideoPlayer({ lang, video, coverImage }: MachineVideoProps) {
  const [isOpen, setIsOpen] = React.useState(false)

  const videoTitle =
    video.title ||
    (lang === "zh"
      ? "机台高速运转实况高清工况演示"
      : "Pressroom High-Speed Operation Demo")

  const previewPoster = video.src || coverImage || "https://picsum.photos/seed/mac-vid/1920/1080.webp"

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-border/80 bg-card shadow-xs">
        <div className="relative group cursor-pointer" onClick={() => setIsOpen(true)}>
          <AspectRatio ratio={16 / 9}>
            <img
              src={previewPoster}
              alt={videoTitle}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </AspectRatio>

          {/* 暗色渐变遮罩 */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 flex flex-col justify-between p-4" />

          {/* 顶部标签 */}
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <Badge className="bg-primary/90 text-primary-foreground text-xs shadow-sm">
              <Video className="mr-1 size-3.5" />
              {lang === "zh" ? "运转实况演示" : "Live Demo"}
            </Badge>
            <Badge variant="outline" className="bg-black/60 text-white border-white/20 text-xs backdrop-blur-xs">
              1080P Full HD
            </Badge>
          </div>

          {/* 中间播放按钮 */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex size-14 sm:size-16 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-lg transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-1 size-7 sm:size-8 fill-current" />
            </div>
          </div>

          {/* 底部标题 */}
          <div className="absolute bottom-3 inset-x-3 text-left">
            <p className="text-sm font-semibold text-white line-clamp-1 drop-shadow-sm">
              {videoTitle}
            </p>
            <p className="text-[11px] text-white/80">
              {lang === "zh"
                ? "点击全屏观看机台在高速工况下的送纸、印刷与飞达套准精度"
                : "Click to watch feeder, sheet transport, and color registration in motion"}
            </p>
          </div>
        </div>
      </div>

      {/* 弹窗播放器 */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-3xl p-4 bg-background/95 backdrop-blur-md">
          <DialogHeader className="flex flex-col gap-1 pb-2">
            <DialogTitle className="text-base font-bold text-foreground">
              {videoTitle}
            </DialogTitle>
          </DialogHeader>

          <div className="relative overflow-hidden rounded-lg bg-black aspect-video flex items-center justify-center">
            {video.src?.endsWith(".mp4") || video.src?.endsWith(".webm") ? (
              <video
                src={video.src}
                controls
                autoPlay
                className="size-full object-contain"
              />
            ) : (
              <div className="relative size-full">
                <img
                  src={previewPoster}
                  alt={videoTitle}
                  className="size-full object-cover opacity-80"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center bg-black/50">
                  <div className="flex size-12 items-center justify-center rounded-full bg-primary/80 text-primary-foreground">
                    <Play className="ml-0.5 size-6 fill-current" />
                  </div>
                  <p className="text-sm font-medium text-white max-w-md">
                    {lang === "zh"
                      ? "实况视频正在车间私有云服务器转码中。您亦可联系客服预约进行实时高清远程验机。"
                      : "Live stream is available on request. Please contact technical sales for a direct virtual workshop inspection."}
                  </p>
                  <a
                    href="tel:+8675788886666"
                    className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    {lang === "zh" ? "拨打工务电话预约" : "Call to Schedule Inspection"}
                  </a>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
