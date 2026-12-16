import type { VariableFieldType } from "@sveltia/cms"

/**
 * 1. 全屏大图首屏 (Hero Image Banner - 无视频)
 */
export const heroImageBannerBlock: VariableFieldType = {
  name: "hero_image_banner",
  label: "全屏大图首屏 (Hero Image Banner)",
  widget: "object",
  summary: "Hero Image: {{fields.title}}",
  fields: [
    {
      label: "主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "简介说明 (Description)",
      name: "description",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "全屏背景图 (Image)",
      name: "image",
      widget: "image",
      required: true,
      i18n: "duplicate",
    },
    {
      label: "图片 Alt 替代文本",
      name: "image_alt",
      widget: "string",
      required: false,
      i18n: true,
    },
  ],
}

/**
 * 2. 全屏视频首屏 (Hero Video Banner - 首页提取)
 */
export const heroVideoBannerBlock: VariableFieldType = {
  name: "hero_video_banner",
  label: "全屏视频首屏 (Hero Video Banner)",
  widget: "object",
  summary: "Hero Video: {{fields.title}}",
  fields: [
    {
      label: "主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "简介说明 (Description)",
      name: "description",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "首帧占位封面图 (Poster Image)",
      name: "poster_image",
      widget: "image",
      required: true,
      i18n: "duplicate",
      hint: "视频加载前立即可见的高清封面图（同时保障首屏 LCP 与减弱动画模式降级）",
    },
    {
      label: "背景循环视频 (Video File)",
      name: "video_src",
      widget: "file",
      required: false,
      i18n: "duplicate",
      hint: "上传或选择 MP4/WebM 视频文件（支持 @/assets/media/... 本地路径或直链）",
    },
    {
      label: "封面图 Alt 替代文本",
      name: "image_alt",
      widget: "string",
      required: false,
      i18n: true,
    },
  ],
}

/**
 * 3. 三叠阶梯人像首屏 (Hero Staggered Cards - hero207)
 */
export const heroStaggeredCardsBlock: VariableFieldType = {
  name: "hero_staggered_cards",
  label: "三叠阶梯画册首屏 (Hero Staggered Cards)",
  widget: "object",
  summary: "Staggered Hero: {{fields.title}}",
  fields: [
    {
      label: "顶部徽章 (Badge)",
      name: "badge",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "副标题说明 (Subtitle)",
      name: "subtitle",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "按钮文案 (CTA Text)",
      name: "cta_text",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "按钮链接 (CTA Link)",
      name: "cta_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
    },
    {
      label: "三张阶梯竖卡 (Cards，建议恰好 3 张)",
      name: "cards",
      widget: "list",
      required: true,
      min: 1,
      max: 3,
      i18n: true,
      summary: "{{fields.title}}",
      fields: [
        {
          label: "卡片标题",
          name: "title",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "卡片简述",
          name: "description",
          widget: "text",
          required: false,
          i18n: true,
        },
        {
          label: "竖版实拍图 (3:4)",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图片 Alt",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "跳转链接（可选）",
          name: "url",
          widget: "string",
          required: false,
          i18n: "duplicate",
        },
      ],
    },
  ],
}

/**
 * 4. 错落悬挂画廊首屏 (Hero Hanging Gallery - hero584)
 */
export const heroHangingGalleryBlock: VariableFieldType = {
  name: "hero_hanging_gallery",
  label: "错落悬挂画廊首屏 (Hero Hanging Gallery)",
  widget: "object",
  summary: "Hanging Gallery: {{fields.wordmark}}",
  fields: [
    {
      label: "巨幅展示字标 (Wordmark)",
      name: "wordmark",
      widget: "string",
      required: true,
      i18n: true,
      hint: "建议使用简短有力的品牌/工艺大字（如 CHENGMING 或 诚铭精印）",
    },
    {
      label: "右侧品牌简述 (Description)",
      name: "description",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "按钮文案 (CTA Text)",
      name: "cta_text",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "按钮链接 (CTA Link)",
      name: "cta_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
    },
    {
      label: "顶部错落悬挂摄影条 (Photos，建议 4 张)",
      name: "photos",
      widget: "list",
      required: true,
      min: 2,
      max: 4,
      i18n: true,
      summary: "{{fields.alt}}",
      fields: [
        {
          label: "展示图片",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图片 Alt 说明",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
      ],
    },
  ],
}

/**
 * 5. 12×6 呼吸马赛克便当首屏 (Hero Mosaic Bento - hero509)
 */
export const heroMosaicBentoBlock: VariableFieldType = {
  name: "hero_mosaic_bento",
  label: "呼吸马赛克网格首屏 (Hero Mosaic Bento)",
  widget: "object",
  summary: "Mosaic Bento: {{fields.brand_title}}",
  fields: [
    {
      label: "左上巨幅字标 (Brand Title)",
      name: "brand_title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "品牌副标题说明 (Subtitle)",
      name: "subtitle",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "行动链接文案 (CTA Text)",
      name: "cta_text",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "行动链接地址 (CTA Link)",
      name: "cta_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
    },
    {
      label: "6 块双图呼吸马赛克方格 (Tiles，建议恰好 6 块)",
      name: "tiles",
      widget: "list",
      required: true,
      min: 1,
      max: 6,
      i18n: true,
      summary: "{{fields.alt}}",
      fields: [
        {
          label: "第一展示图 (Primary Image)",
          name: "primary_image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "第二交替呼吸图 (Secondary Image，可选)",
          name: "secondary_image",
          widget: "image",
          required: false,
          i18n: "duplicate",
        },
        {
          label: "图片 Alt 说明",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
      ],
    },
  ],
}

/**
 * 7. 编号工艺手风琴图文区 (Feature Accordion Image - feature426)
 */
export const featureAccordionImageBlock: VariableFieldType = {
  name: "feature_accordion_image",
  label: "编号手风琴联动大图 (Feature Accordion Image)",
  widget: "object",
  summary: "Feature Accordion: {{fields.title}}",
  fields: [
    {
      label: "区块主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "区块引言 (Description)",
      name: "description",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "底部外链文案 (CTA Text)",
      name: "cta_text",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "底部外链地址 (CTA Link)",
      name: "cta_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
    },
    {
      label: "编号手风琴条目列表 (Items)",
      name: "items",
      widget: "list",
      required: true,
      min: 2,
      i18n: true,
      summary: "{{fields.title}}",
      fields: [
        {
          label: "条目标题",
          name: "title",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "展开详情说明",
          name: "description",
          widget: "text",
          required: true,
          i18n: true,
        },
        {
          label: "核心亮点短语 (Highlights)",
          name: "highlights",
          widget: "list",
          required: false,
          i18n: true,
          field: {
            label: "要点",
            name: "text",
            widget: "string",
            i18n: true,
          },
        },
        {
          label: "右侧联动竖图 (4:5)",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图片底部图注 (Caption)",
          name: "caption",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "图片 Alt",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
      ],
    },
  ],
}

/**
 * 8. 极简标题索引展开宽幅画廊 (Gallery Title Accordion - gallery22)
 */
export const galleryTitleAccordionBlock: VariableFieldType = {
  name: "gallery_title_accordion",
  label: "索引手风琴宽幅画廊 (Gallery Title Accordion)",
  widget: "object",
  summary: "Gallery Accordion: {{fields.title}}",
  fields: [
    {
      label: "眉标文字 (Eyebrow)",
      name: "eyebrow",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "区块主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "宽幅摄影条目列表 (Items)",
      name: "items",
      widget: "list",
      required: true,
      min: 1,
      i18n: true,
      summary: "{{fields.title}}",
      fields: [
        {
          label: "大号索引标题",
          name: "title",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "右侧元信息（工艺 / 年份 / 产线）",
          name: "meta",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "展开宽幅图 (21:9)",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图注说明 (Caption)",
          name: "caption",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "图片 Alt",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
      ],
    },
  ],
}

/**
 * 9. 数据优先三列标杆项目展板 (Projects KPI Columns - projects33)
 */
export const projectsKpiColumnsBlock: VariableFieldType = {
  name: "projects_kpi_columns",
  label: "数据优先三列标杆案例 (Projects KPI Columns)",
  widget: "object",
  summary: "Projects KPI: {{fields.title}}",
  fields: [
    {
      label: "区块主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "区块说明 (Subtitle)",
      name: "subtitle",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "右上按钮文案 (CTA Text)",
      name: "cta_text",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "右上按钮链接 (CTA Link)",
      name: "cta_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
    },
    {
      label: "三列标杆项目 (Projects，建议恰好 3 项)",
      name: "projects",
      widget: "list",
      required: true,
      min: 1,
      max: 3,
      i18n: true,
      summary: "{{fields.metric}} · {{fields.client}}",
      fields: [
        {
          label: "核心 KPI 巨型数字",
          name: "metric",
          widget: "string",
          required: true,
          i18n: true,
          hint: "如：ΔE < 1.5、120万册、99.8%",
        },
        {
          label: "指标成果简述",
          name: "explanation",
          widget: "text",
          required: true,
          i18n: true,
        },
        {
          label: "竖版项目实拍图 (3:4)",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图片 Alt",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "客户 / 项目名称",
          name: "client",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "所属行业 / 品类",
          name: "sector",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "右下角辅助指标",
          name: "secondary_metric",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "跳转详情链接（可选）",
          name: "url",
          widget: "string",
          required: false,
          i18n: "duplicate",
        },
      ],
    },
  ],
}

/**
 * 10. 3D 圆柱滚轮联动图集 (Coverflow Picker Wheel - coverflow36)
 */
export const coverflowPickerWheelBlock: VariableFieldType = {
  name: "coverflow_picker_wheel",
  label: "3D 圆柱滚轮工艺选型器 (Coverflow Picker Wheel)",
  widget: "object",
  summary: "Picker Wheel: {{fields.title}}",
  fields: [
    {
      label: "区块主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "区块说明 (Description)",
      name: "description",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "滚轮条目列表 (Items，建议 5–9 项)",
      name: "items",
      widget: "list",
      required: true,
      min: 3,
      i18n: true,
      summary: "{{fields.title}}",
      fields: [
        {
          label: "条目标题",
          name: "title",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "滚轮右侧简短标签 (Meta)",
          name: "meta",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "大图底部工艺参数 (Detail)",
          name: "detail",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "右侧联动竖图 (4:5)",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图片 Alt",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
      ],
    },
  ],
}

/**
 * 10. 不对称 2×2 线框矩阵特性 (Feature Matrix Bento - feature166)
 */
export const featureMatrixBentoBlock: VariableFieldType = {
  name: "feature_matrix_bento",
  label: "不对称四宫格矩阵 (Feature Matrix Bento)",
  widget: "object",
  summary: "Feature Matrix: {{fields.title}}",
  fields: [
    {
      label: "区块主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "区块副标题 (Subtitle)",
      name: "subtitle",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "四个矩阵模块 (Items，建议恰好 4 项)",
      name: "items",
      widget: "list",
      required: true,
      min: 2,
      max: 4,
      i18n: true,
      summary: "{{fields.title}}",
      fields: [
        {
          label: "模块标题",
          name: "title",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "模块说明",
          name: "description",
          widget: "text",
          required: true,
          i18n: true,
        },
        {
          label: "实拍展示图",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图片 Alt",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
      ],
    },
  ],
}

/**
 * 11. 四角圆点双列特性展板 (Feature Two-Up Dots - feature77)
 */
export const featureTwoUpDotsBlock: VariableFieldType = {
  name: "feature_two_up_dots",
  label: "四角圆点双列展板 (Feature Two-Up Dots)",
  widget: "object",
  summary: "Two-Up Dots: {{fields.title}}",
  fields: [
    {
      label: "区块主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "区块副标题 (Subtitle)",
      name: "subtitle",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "双列特性项 (Items，建议恰好 2 项)",
      name: "items",
      widget: "list",
      required: true,
      min: 2,
      max: 2,
      i18n: true,
      summary: "{{fields.title}}",
      fields: [
        {
          label: "特性标题",
          name: "title",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "特性说明",
          name: "description",
          widget: "text",
          required: true,
          i18n: true,
        },
        {
          label: "方形配图 (1:1)",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图片 Alt",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "跳转链接（可选）",
          name: "url",
          widget: "string",
          required: false,
          i18n: "duplicate",
        },
      ],
    },
  ],
}

/**
 * 12. 六宫格图标选项卡宽幅预览 (Feature Icon Tabs - feature52)
 */
export const featureIconTabsBlock: VariableFieldType = {
  name: "feature_icon_tabs",
  label: "六图标选项卡预览 (Feature Icon Tabs)",
  widget: "object",
  summary: "Icon Tabs: {{fields.title}}",
  fields: [
    {
      label: "区块主标题（可选）",
      name: "title",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "区块说明（可选）",
      name: "subtitle",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "图标选项卡列表 (Tabs，建议 4–6 项)",
      name: "tabs",
      widget: "list",
      required: true,
      min: 2,
      max: 6,
      i18n: true,
      summary: "{{fields.label}}",
      fields: [
        {
          label: "选项卡名称 (Label)",
          name: "label",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "Lucide 图标名称 (Icon)",
          name: "icon",
          widget: "string",
          required: false,
          i18n: "duplicate",
          hint: "如：Printer, Layers, Palette, ShieldCheck, Truck, Sparkles, BookOpen, Cpu, Workflow",
        },
        {
          label: "16:9 宽幅预览图",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "预览图底部图注（可选）",
          name: "caption",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "图片 Alt",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
      ],
    },
  ],
}

/**
 * 13. 十字瞄准框卡片横向轮播 (Feature Crosshair Carousel - feature244)
 */
export const featureCrosshairCarouselBlock: VariableFieldType = {
  name: "feature_crosshair_carousel",
  label: "十字线框卡片轮播 (Feature Crosshair Carousel)",
  widget: "object",
  summary: "Crosshair Carousel: {{fields.title}}",
  fields: [
    {
      label: "区块主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "区块说明 (Subtitle)",
      name: "subtitle",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "轮播卡片列表 (Items，建议 4–6 项)",
      name: "items",
      widget: "list",
      required: true,
      min: 3,
      i18n: true,
      summary: "{{fields.title}}",
      fields: [
        {
          label: "卡片标题",
          name: "title",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "卡片简述",
          name: "description",
          widget: "text",
          required: true,
          i18n: true,
        },
        {
          label: "方形缩略图 (1:1)",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图片 Alt",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
      ],
    },
  ],
}

/**
 * 14. 纵向图标选项卡联动大图面板 (Feature Vertical Tabs - feature175)
 */
export const featureVerticalTabsBlock: VariableFieldType = {
  name: "feature_vertical_tabs",
  label: "纵向选项卡大图面板 (Feature Vertical Tabs)",
  widget: "object",
  summary: "Vertical Tabs: {{fields.title}}",
  fields: [
    {
      label: "左上主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "右下导语说明 (Subtitle)",
      name: "subtitle",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "纵向选项卡条目 (Items，建议 4 项)",
      name: "items",
      widget: "list",
      required: true,
      min: 2,
      max: 6,
      i18n: true,
      summary: "{{fields.title}}",
      fields: [
        {
          label: "选项卡标题",
          name: "title",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "选项卡短摘要 (Blurb)",
          name: "blurb",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "Lucide 图标名称 (Icon)",
          name: "icon",
          widget: "string",
          required: false,
          i18n: "duplicate",
          hint: "如：CircleDot, Blend, Diamond, ChartNoAxesColumn, Printer, ShieldCheck",
        },
        {
          label: "右侧面板加粗导句 (Panel Title)",
          name: "panel_title",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "右侧面板详情正文 (Panel Description)",
          name: "panel_description",
          widget: "text",
          required: true,
          i18n: true,
        },
        {
          label: "右侧展示大图",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图片 Alt",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
      ],
    },
  ],
}

/**
 * 15. 数据指标与竖幅视频分栏 (Feature Stats Video Split - feature220)
 */
export const featureStatsVideoSplitBlock: VariableFieldType = {
  name: "feature_stats_video_split",
  label: "数据指标与竖幅视频分栏 (Feature Stats Video Split)",
  widget: "object",
  summary: "Stats Video Split: {{fields.title}}",
  fields: [
    {
      label: "左侧主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "左侧说明文案 (Description)",
      name: "description",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "行动按钮文案 (CTA Text)",
      name: "cta_text",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "行动按钮链接 (CTA Link)",
      name: "cta_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
    },
    {
      label: "底部三项指标白卡 (Stats，建议 3 项)",
      name: "stats",
      widget: "list",
      required: false,
      max: 3,
      i18n: true,
      summary: "{{fields.value}} · {{fields.label}}",
      fields: [
        {
          label: "指标数值 (Value)",
          name: "value",
          widget: "string",
          required: true,
          i18n: true,
          hint: "如：99.8%、48h、20年+",
        },
        {
          label: "指标名称 (Label)",
          name: "label",
          widget: "string",
          required: true,
          i18n: true,
        },
      ],
    },
    {
      label: "右侧封面占位图 (Poster Image)",
      name: "poster_image",
      widget: "image",
      required: true,
      i18n: "duplicate",
    },
    {
      label: "右侧自动循环视频 (Video File，可选)",
      name: "video_src",
      widget: "file",
      required: false,
      i18n: "duplicate",
      hint: "支持 MP4/WebM 文件或 @/assets/media/... 路径",
    },
    {
      label: "图片 Alt",
      name: "image_alt",
      widget: "string",
      required: false,
      i18n: true,
    },
  ],
}

/**
 * 16. 渐隐大图优秀产品推荐网格 (Feature Mask Cards - CalmUI Features 13，全宽两行四列)
 */
export const featureMaskCardsBlock: VariableFieldType = {
  name: "feature_mask_cards",
  label: "渐隐大图产品推荐网格 (Feature Mask Cards / Features 13 · 2×4 全宽)",
  widget: "object",
  summary: "Mask Cards: {{fields.title}}",
  fields: [
    {
      label: "主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "副标题说明 (Subtitle)",
      name: "subtitle",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "卡片列表 (Items，推荐 8 项两行四列)",
      name: "items",
      widget: "list",
      required: true,
      min: 1,
      i18n: true,
      summary: "{{fields.title}}",
      fields: [
        {
          label: "产品 / 特性标题 (Title)",
          name: "title",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "工艺标签 / 副标 (Subtitle，可选)",
          name: "subtitle",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "核心说明 (Description)",
          name: "description",
          widget: "text",
          required: true,
          i18n: true,
        },
        {
          label: "适用规格 / 搭配建议 (Pairing，可选)",
          name: "pairing",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "1:1 方图视觉 (Image)",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图片 Alt",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "卡片跳转链接（可选）",
          name: "url",
          widget: "string",
          required: false,
          i18n: "duplicate",
        },
      ],
    },
    {
      label: "底部按钮文案 (CTA Text，可选)",
      name: "cta_text",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "底部按钮链接 (CTA Link，可选)",
      name: "cta_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
    },
  ],
}

/**
 * 17. 全宽轮播装备展示区块 (Feature Carousel Split - CalmUI Features 03)
 */
export const featureCarouselSplitBlock: VariableFieldType = {
  name: "feature_carousel_split",
  label: "全宽轮播装备展示 (Feature Carousel Split / Features 03)",
  widget: "object",
  summary: "Equipment Carousel: {{fields.title}}",
  fields: [
    {
      label: "主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "第二行浅色副标 (Subtitle)",
      name: "subtitle",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "装备分组行 (Rows，推荐 2 组：印刷机器 + 装订机器)",
      name: "rows",
      widget: "list",
      required: true,
      min: 1,
      i18n: true,
      summary: "{{fields.title}}",
      fields: [
        {
          label: "分组微标签 (Badge，可选)",
          name: "badge",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "产线 / 装备组标题 (Title)",
          name: "title",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "简要说明 (Description，可选)",
          name: "description",
          widget: "text",
          required: false,
          i18n: true,
        },
        {
          label: "轮播图位置",
          name: "media_position",
          widget: "select",
          required: false,
          default: "left",
          options: [
            { label: "左侧轮播 (Left)", value: "left" },
            { label: "右侧轮播 (Right)", value: "right" },
          ],
          i18n: "duplicate",
        },
        {
          label: "轮播图片集 (Slides)",
          name: "slides",
          widget: "list",
          required: true,
          min: 1,
          i18n: true,
          summary: "{{fields.caption}}",
          fields: [
            {
              label: "设备 / 车间实拍图",
              name: "image",
              widget: "image",
              required: true,
              i18n: "duplicate",
            },
            {
              label: "图片说明 (Caption)",
              name: "caption",
              widget: "string",
              required: false,
              i18n: true,
            },
            {
              label: "图片 Alt",
              name: "alt",
              widget: "string",
              required: false,
              i18n: true,
            },
          ],
        },
        {
          label: "核心参数要点 (Features)",
          name: "features",
          widget: "list",
          required: true,
          min: 1,
          i18n: true,
          summary: "{{fields.text}}",
          fields: [
            {
              label: "图标 (Icon)",
              name: "icon",
              widget: "select",
              required: false,
              default: "settings",
              options: [
                { label: "印刷机 (printer)", value: "printer" },
                { label: "高速产能 (gauge)", value: "gauge" },
                { label: "多色/材质 (layers)", value: "layers" },
                { label: "精密调校 (settings)", value: "settings" },
                { label: "模块联动 (blocks)", value: "blocks" },
                { label: "书刊装订 (book)", value: "book" },
                { label: "智能控制 (cpu)", value: "cpu" },
                { label: "品质保障 (shield)", value: "shield" },
              ],
              i18n: "duplicate",
            },
            {
              label: "要点文案 (Text)",
              name: "text",
              widget: "text",
              required: true,
              i18n: true,
            },
          ],
        },
        {
          label: "按钮文案 (CTA Text)",
          name: "cta_text",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "按钮链接 (CTA Link)",
          name: "cta_link",
          widget: "string",
          required: false,
          i18n: "duplicate",
        },
      ],
    },
  ],
}

/**
 * 18. 非对称四格核心服务 Bento (Feature Asymmetric Bento - CalmUI Pro Features 04)
 */
export const featureAsymmetricBentoBlock: VariableFieldType = {
  name: "feature_asymmetric_bento",
  label: "非对称四格核心服务 Bento (Features 04 · 2+1 / 1+2)",
  widget: "object",
  summary: "Core Services Bento: {{fields.title}}",
  fields: [
    {
      label: "主标题第一行 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "主标题第二行浅色副标 (Subtitle)",
      name: "subtitle",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "右上角全部服务按钮文案 (CTA Text)",
      name: "cta_text",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "右上角全部服务按钮链接 (CTA Link)",
      name: "cta_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
    },
    {
      label: "四项核心服务卡片 (Items，固定展示 4 项：宽-窄 / 窄-宽)",
      name: "items",
      widget: "list",
      required: true,
      min: 1,
      max: 4,
      i18n: true,
      summary: "{{fields.title}}",
      fields: [
        {
          label: "服务标题 (Title)",
          name: "title",
          widget: "string",
          required: true,
          i18n: true,
        },
        {
          label: "服务说明 (Description)",
          name: "description",
          widget: "text",
          required: true,
          i18n: true,
        },
        {
          label: "核心标签 (Tags，可选 2-3 个)",
          name: "tags",
          widget: "list",
          required: false,
          i18n: true,
          field: { label: "标签", name: "text", widget: "string" },
        },
        {
          label: "展示图片 (Image)",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图片 Alt",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
        {
          label: "对应服务跳转链接 (URL)",
          name: "url",
          widget: "string",
          required: true,
          i18n: "duplicate",
        },
      ],
    },
  ],
}

/**
 * 19. 双排反向滚动工厂画廊 (Factory Gallery Marquee - CalmUI Pro Gallery 10)
 */
export const factoryGalleryMarqueeBlock: VariableFieldType = {
  name: "factory_gallery_marquee",
  label: "双排滚动工厂实景画廊 (Factory Gallery Marquee / Gallery 10)",
  widget: "object",
  summary: "Factory Gallery: {{fields.title}}",
  fields: [
    {
      label: "主标题 (Title)",
      name: "title",
      widget: "string",
      required: true,
      i18n: true,
    },
    {
      label: "简介说明 (Description)",
      name: "description",
      widget: "text",
      required: false,
      i18n: true,
    },
    {
      label: "次按钮文案 - 查看工厂 (Secondary CTA Text)",
      name: "secondary_cta_text",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "次按钮链接 (Secondary CTA Link)",
      name: "secondary_cta_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
    },
    {
      label: "主按钮文案 - 联系我们 (Primary CTA Text)",
      name: "primary_cta_text",
      widget: "string",
      required: false,
      i18n: true,
    },
    {
      label: "主按钮链接 (Primary CTA Link)",
      name: "primary_cta_link",
      widget: "string",
      required: false,
      i18n: "duplicate",
    },
    {
      label: "第一排正向滚动图集 (Row 1，建议 6 张混合比例)",
      name: "row_one_images",
      widget: "list",
      required: true,
      min: 1,
      i18n: true,
      summary: "{{fields.alt}}",
      fields: [
        {
          label: "图片 (Image)",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图片 Alt",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
      ],
    },
    {
      label: "第二排反向滚动图集 (Row 2，建议 6 张混合比例)",
      name: "row_two_images",
      widget: "list",
      required: true,
      min: 1,
      i18n: true,
      summary: "{{fields.alt}}",
      fields: [
        {
          label: "图片 (Image)",
          name: "image",
          widget: "image",
          required: true,
          i18n: "duplicate",
        },
        {
          label: "图片 Alt",
          name: "alt",
          widget: "string",
          required: false,
          i18n: true,
        },
      ],
    },
  ],
}

export const editorialBlocksTypes: VariableFieldType[] = [
  heroImageBannerBlock,
  heroVideoBannerBlock,
  heroStaggeredCardsBlock,
  heroHangingGalleryBlock,
  heroMosaicBentoBlock,
  featureAccordionImageBlock,
  galleryTitleAccordionBlock,
  projectsKpiColumnsBlock,
  coverflowPickerWheelBlock,
  featureMatrixBentoBlock,
  featureTwoUpDotsBlock,
  featureIconTabsBlock,
  featureCrosshairCarouselBlock,
  featureVerticalTabsBlock,
  featureStatsVideoSplitBlock,
  featureMaskCardsBlock,
  featureCarouselSplitBlock,
  featureAsymmetricBentoBlock,
  factoryGalleryMarqueeBlock,
]
