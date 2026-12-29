# 广东省空天网络与智能感知重点实验室网站

本仓库用于维护实验室官网。网站由 Jekyll 生成，当前维护分支为 `cxl_dev`；所有面向网站的更新应提交并推送到该分支。

## 日常维护入口

| 要更新的内容 | 编辑位置 | 上传资源位置 |
| --- | --- | --- |
| 首页简介与近期动态 | `_pages/about.md` | `assets/images/` |
| 新闻动态 | `_pages/news.md` | 如有配图，放入 `assets/images/` |
| 人员构成 | `_pages/architecture.md` | 成员头像放入 `assets/images/authors/` |
| 研究方向、案例视频、最新文章 | `_pages/research.html`、`_data/articles.yml` | 方向背景放入 `assets/images/research/` |
| 具身智能体网络与基础设施 | `_pages/embodied-agent-networks.html` | `assets/images/research/embodied-networks.webp` |
| 具身智能体专题的产品目录 | `_data/agent_products.yml` | 每项链接到公开的产品详情或咨询页面 |
| 开放资源、数据集、代码与平台 | `_pages/datasets.md` | 下载文件放入 `files/` |
| 近期成果 | `_pages/achievements.md` | 成果图放入 `assets/images/diagrams/` 或相关子目录 |
| 导航栏名称与顺序 | `_data/navigation.yml` | 无 |

## 新闻动态

在 `_pages/news.md` 的 `<ol class="news-list">` 内新增一条 `<li>`，建议按时间从新到旧排列：

```html
<li>
  <time datetime="2026">2026</time>
  <div>
    <h2>新闻标题</h2>
    <p>新闻正文。<a href="https://example.com" target="_blank" rel="noopener">查看详情</a></p>
  </div>
</li>
```

无明确年份的征稿或专题活动可使用 `<time>专题征稿</time>`。

## 课题组最新文章

文章数据集中维护在 `_data/articles.yml`。每篇文章必须包含 `title`、`authors`、`year`、`direction`、`type` 和 `venue`；`url` 可选。研究方向页会自动生成列表，并按方向、年份和类型筛选。

```yml
articles:
  - title: "Article title"
    authors: "Author A, Author B"
    year: "2025"
    direction: "isac"       # isac | uav | vitals | agents
    related_directions: [agents]  # 可选，跨方向展示时使用
    type: "journal"         # journal | conference | magazine | preprint
    venue: "Journal or conference name"
    url: "https://doi.org/..."
```

方向取值：`isac` 为通信感知定位一体化，`uav` 为智能无人机与具身系统，`vitals` 为无线生命体征感知，`agents` 为具身智能体网络与基础设施。每篇论文只录入一次。上例以 `isac` 为主方向，加入 `related_directions: [agents]` 后，两种方向均可筛选到这篇文章，具身智能体专题也会自动收录。未设置关联方向的旧条目仍按主方向展示。文章类型会直接映射到筛选控件，请保持小写。获奖论文可用 `award` 记录奖项名称。公开预印本使用 `preprint` 并链接到公开版本，正式发表后更新原条目。

## 具身智能体专题

专题页位于 `/research/embodied-agent-networks/`。可在原研究方向的案例下链接到具体能力，也可从专题页链接回原案例。保留案例原有的视频与论文来源。

| 内容 | 专题页锚点 |
| --- | --- |
| 具身基础能力 | `#capabilities`、`#perception`、`#localization`、`#mapping`、`#navigation`、`#avoidance`、`#control` |
| 网络与时空基础设施 | `#networks`、`#leo`、`#cooperative-pnt`、`#integrated-networks` |
| Harness 和空间记忆 | `#harness`、`#spatial-memory` |
| 硬件平台、仿真器、评测与案例 | `#hardware`、`#platforms`、`#evaluation`、`#cases` |

## 研究案例与视频

研究方向与案例分组位于 `_pages/research.html`。新增视频时，放入对应的 `<details class="case-group">`：

- 通信感知定位一体化：`id="isac"`
- 智能无人机与具身系统：`id="uav"`
- 无线生命体征感知：`id="vitals"`

Bilibili 视频使用 iframe，并保留 `autoplay=0`；本地 MP4 放入 `_pages/search_videos/` 或 `assets/video/` 后使用 `<video controls>` 引用。方向背景图分别存放为：

- `assets/images/research/isac.png`
- `assets/images/research/uav-mas.png`
- `assets/images/research/wireless-vitals.png`

## 专题成果与视频

专题的 `#highlights` 汇总成果，具体实验嵌入相应栏目。短片使用 `_includes/agent-video.html`，例如 `{% include agent-video.html clip="uwb-flight" caption="室内飞行实验" %}`。同名的 MP4 和 WebP 封面分别放入 `assets/video/agents/` 和 `assets/images/research/agents/`。页面按需加载视频。

## 硬件平台与产品目录

研究设备和实验用途在专题页的 `#hardware` 中维护。产品目录单独读取 `_data/agent_products.yml`，不从研究设备自动生成。首次添加产品时，将 `items: []` 改成以下结构。产品名称、用途及链接确认可以对外公开后，再把 `published` 改为 `true`。

```yaml
items:
  - name: "产品名称或型号"
    summary: "适用场景和交付内容"
    url: "https://example.org/product"
    link_text: "产品详情"
    published: false
```

有已发布条目时，专题导航和硬件平台页会显示通往 `#products` 的入口。移除全部条目或全部设为 `false` 后入口自动隐藏。仓库公开，未发布条目的源文件仍可见，请勿写入内部报价或非公开联系方式。

## 开放资源

在 `_pages/datasets.md` 中新增资源卡片。大文件、压缩包、报告等先上传到 `files/`，再将下载地址填入卡片按钮的 `href`。外部平台、代码仓库或在线仿真系统可直接使用完整 HTTPS 地址。

## 图片与命名

- 使用 PNG、JPG 或 WebP；文件名使用英文小写和连字符，例如 `uwb-localization.png`。
- 人员头像使用 `assets/images/authors/`；研究方向卡片背景使用 `assets/images/research/`。
- 不覆盖已有图片。需要替换时创建新文件名，再更新页面引用。
- 图片应避免嵌入难以裁切的文字；方向背景会以半透明方式覆盖在卡片中。

## 发布流程

1. 修改页面、数据或资源文件。
2. 检查链接、图片路径和 YAML 缩进。
3. 提交并推送到 `cxl_dev`。
4. GitHub Pages 完成构建后，访问 `https://sanis-hitsz.github.io/` 检查页面。

若网站未更新，先确认 GitHub 仓库 `Settings` -> `Pages` 的发布分支为 `cxl_dev`，目录为 `/(root)`。
