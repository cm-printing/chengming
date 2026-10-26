# 任务规划

## 疑问1

```
    <img
      src={resolvedTarget}
      alt={cleanedAlt}
      class={className}
      loading={loading}
      decoding={decoding}
      width={width}
      height={height}
    />
```

为什么这里没有使用`Astor`的`Image`组件来替代原生的`img`呢?

## 疑问2

- 如何动态的做好全部页面的`LCP`呢?让图片动态的知道自己是不是处在首屏.
- 现在的很多页面上面的图片还是懒加载.但是我可能后续添加了内容,他又不是首屏幕图片了.这种问题如何解决?
