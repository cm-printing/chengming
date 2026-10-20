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

  // 封面占位图：优先选用机台封面或视频封面，附带占位底色防 CLS
  const previewPoster =
    coverImage ||
    video.src ||
    "https://picsum.photos/seed/mac-vid/1920/1080.webp"

  // 判断是否为真正可播放的视频媒体文件
  const isPlayableVideo = Boolean(
    video.src &&
      (video.src.includes(".mp4") ||
        video.src.includes(".webm") ||
        video.src.includes(".ogg") ||
        video.src.includes(".mov"))
  )

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-border/80 bg-muted/80 shadow-xs">
        <div
          className="group relative cursor-pointer"
          onClick={() => setIsOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              setIsOpen(true)
            }
          }}
          aria-label={videoTitle}
        >
          <AspectRatio ratio={16 / 9}>
            <img
              src={previewPoster}
              alt={videoTitle}
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </AspectRatio>

          {/* 暗色渐变遮罩 */}
          <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/85 via-black/35 to-black/25 p-4 sm:p-5" />

          {/* 顶部标签 */}
          <div className="absolute left-3 top-3 flex items-center gap-2 sm:left-4 sm:top-4">
            <Badge className="bg-primary/95 text-primary-foreground text-xs font-semibold shadow-xs sm:text-sm">
              <Video className="mr-1.5 size-3.5 sm:size-4" />
              {lang === "zh" ? "运转实况演示" : "Live Demo"}
            </Badge>
            <Badge
              variant="outline"
              className="border-white/20 bg-black/60 text-xs font-medium text-white backdrop-blur-xs sm:text-sm"
            >
              1080P Full HD
            </Badge>
          </div>

          {/* 中间播放按钮 (支持悬浮缩放动效) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-lg transition-transform duration-300 group-hover:scale-110 sm:size-16">
              <Play className="ml-1 size-7 fill-current sm:size-8" />
            </div>
          </div>

          {/* 底部标题与说明文字 */}
          <div className="absolute inset-x-3 bottom-3 text-left sm:inset-x-4 sm:bottom-4">
            <p className="line-clamp-1 text-sm font-bold text-white drop-shadow-sm sm:text-base">
              {videoTitle}
            </p>
            <p className="line-clamp-1 text-xs text-white/90 sm:text-sm">
              {lang === "zh"
                ? "点击全屏观看机台在高速工况下的送纸、印刷与飞达套准精度"
                : "Click to watch feeder, sheet transport, and color registration in motion"}
            </p>
          </div>
        </div>
      </div>

      {/* 弹窗播放器 (采用舒适大容器尺寸) */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-3xl bg-background/95 p-4 backdrop-blur-md sm:max-w-4xl sm:p-6">
          <DialogHeader className="flex flex-col gap-1 pb-2">
            <DialogTitle className="text-base font-bold text-foreground sm:text-lg">
              {videoTitle}
            </DialogTitle>
          </DialogHeader>

          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-black">
            {isPlayableVideo && video.src ? (
              <video
                src={video.src}
                controls
                playsInline
                autoPlay
                preload="metadata"
                poster={previewPoster}
                className="size-full object-contain"
              />
            ) : (
              <div className="relative size-full">
                <img
                  src={previewPoster}
                  alt={videoTitle}
                  className="size-full object-cover opacity-80"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/60 p-6 text-center">
                  <div className="flex size-12 items-center justify-center rounded-full bg-primary/90 text-primary-foreground">
                    <Play className="ml-0.5 size-6 fill-current" />
                  </div>
                  <p className="max-w-md text-sm font-medium text-white sm:text-base">
                    {lang === "zh"
                      ? "实况视频正在车间私有云服务器转码中。您亦可联系客服预约进行实时高清远程验机。"
                      : "Live stream is available on request. Please contact technical sales for a direct virtual workshop inspection."}
                  </p>
                  <a
                    href="tel:+8675788886666"
                    className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-xs hover:bg-primary/90 sm:text-sm"
                  >
                    {lang === "zh"
                      ? "拨打工务电话预约 (+86 757-8888-6666)"
                      : "Call to Schedule Inspection (+86 757-8888-6666)"}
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
