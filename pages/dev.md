---
title: Dev Notes
zone: information
---

::: details 2020-08-22 · 建站：使用 Typecho
:::

::: details 2020-08-26 · 上线
:::

::: details 2021-05-23 · 把站点迁移到GitHub
## 起因

原因很简单，为了节省服务器经费~~（钱包空空）~~，服务器摆在那里，资源也没有充分利用起来。

## 导出

把文章从Typecho导出到Hugo主要是通过这个插件来完成的：[Typecho 博客文章导出至 Hugo 插件](https://github.com/lizheming/typecho-export-hugo)。

然而我得到的zip文件老是无法解压，看了[issue](https://github.com/lizheming/typecho-export-hugo/issues/2)之后去`/tmp/Export2Hugo`下面找才找到导出的文件。把导出的content文件夹扔到Hugo的目录下面，嗯，最基本的部分就完成了。

### 然而

经过一番折腾还是换了Hexo，不过之前导出的文件倒是可以直接用。

有一说一，就生成文章的速度来看，还是Hugo更胜一筹。

## 主题和配置

使用了云游君大佬的[Yun](https://github.com/YunYouJun/hexo-theme-yun)主题。

在`source`目录下面新建目录`_data`，新建一个`yun.yml`，按照主题说明文档来改就可以。

安装的必要插件和额外依赖库：

```shell
# 渲染器
npm install hexo-render-pug hexo-renderer-stylus --save
# 标签
npm install hexo-generator-tag
# 分类
npm install hexo-generator-category
# 部署
npm install hexo-deployer-git
# 字数统计
npm install hexo-wordcount
# RSS
npm install hexo-generator-feed --save
```

暂时就这些，要用到别的以后还可以再配嘛。

## 启用GitHub Pages

这个就不多说了，建仓库开Pages服务还有域名解析。域名解析记录可以直接用**CNAME**指向GitHub给的默认域名。

## 图床

使用了**SM.MS**免费版和**PicGo**的组合，先这样吧~~（钱包空空）~~。

## 今后的打算

之前发的那些题解水文就不删了，~~不然没有内容，~~今后题解水文如果发也可能只有一些思路，更具体的应该会放到CSDN上吧。学习笔记什么的会用语雀之类的平台。用主题提供的post type做成外部链接也不错。

还是希望这里能够成为更个性化的空间。
:::

::: details 2023-04-10 · 使用 Valaxy
## 为什么用 valaxy

- 快，想在本地看到效果的话比 hexo 快太多了。yyj 赛高！
- 部署更方便，自带 workflow，只要更新源文件就能自动在指定分支生成页面文件。懒人福音。~~（这个人竟然已经懒到连 workflow 都不愿意自己写了。）~~

~~不过博客迁移太多次了很多地方变得比较混乱，比方说你可以在源文件中看到不同格式的文件名和 `frontmatter`，这都是 typecho、hexo 和 valaxy 留下的岁月痕迹（确信）。~~

## 整理 Blog 之后发现的问题

- 如果文章的 `frontmatter` 里没有 `updated`，valaxy 会把生成页面的时间当作文章最后一次更新的时间，而每 push 一次都会重新生成所有的页面。所以一定要写 `updated`，否则你有可能看到“今天上传了一点更新，结果所有文章的更新时间都变成了今天”这样的场景。
- 我的 twikoo 数据库似乎在某一次更新部署的时候刷新了，以前的评论都看不到了，只得手动导入。另外云函数部署在 vercel 上，但是默认的域名貌似被屏蔽了，不用科学手段根本看不了评论，遂在自己的域名上加一条 CNAME 解析，目前评论加载速度还可以。
- valaxy 的默认主题用 `<YunLinks :links="frontmatter.links" :random="frontmatter.random" />` 的方式（是主题定义的吧）来在页面中插入友链，之前用 hexo 把友链写在 `frontmatter` 里的形式失效。把友链内容放到一个 `json` 文件扔到 `public` 下面，在 `frontmatter` 里面加上 `links` 属性引用一下完事。~~虽然我到目前为止只交换过一次友链……~~

~~或许之后自己给 valaxy 写个主题？~~
:::

暂时就这些。
