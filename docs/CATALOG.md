# 技能目录与下载统计

本文说明这个仓库怎样组织技能、怎样发布,以及下载量怎样统计。修改脚本或工作流之前,先读第 5.3 节「不能破坏的前提」。

## 1. 分支

| 分支 | 由谁写 | 内容 |
|---|---|---|
| `main` | 维护者与贡献者 | 技能的源文件 `contributions/`、脚本、工作流与文档 |
| `catalog` | 只由 CI 写 | 目录 `store/catalog.json`、统计账本 `store/stats-history.json`,以及每个技能的 `SKILL.md` |
| `assets` | 只由 CI 写 | 技能中 `SKILL.md` 以外的全部文件 |

文件经 jsDelivr 与 GitHub raw 分发,每个分支先从哪里下载写在目录里(第 4 节)。`SKILL.md` 单独放在 `catalog` 分支是为了统计,见第 5 节。

jsDelivr 有时要几个小时到半天才认到一个分支的新提交。所以目录指向 `assets` 时用发布时的提交号,一发布就取得到;`catalog` 照用分支名,因为下载量按它统计(第 5 节)。

jsDelivr 不分发超过 50 MB 的包(GitHub 上一个分支或提交的全部文件)与超过 20 MB 的单个文件。`assets` 分支只增不删,数据文件每改一次就多存一份,要留意它的大小:超过之后它只剩 GitHub raw 一个来源,中国大陆一些连不上 raw 的网络就装不上技能,下载量则不受影响。

## 2. 技能包

### 2.1 结构

```
contributions/<id>/
├── manifest/
│   ├── meta.json      元数据
│   └── README.md      给人看的介绍,不随技能发布
└── skill/             发布出去的技能本身
    ├── SKILL.md
    └── ...            参考资料、模板、脚本、数据
```

`<id>` 只用小写字母、数字与连字符。下载量按 id 归属,技能发布之后 id 不改。

`manifest/README.md` 用英文;其他语言的版本命名为 `README.<界面语言>.md`,如 `README.zh-CN.md`,GeoCode 先显示界面语言的那一份,没有时显示英文的。README 中的图片与链接用相对路径即可。

### 2.2 `meta.json`

| 字段 | 必填 | 说明 |
|---|---|---|
| `version` | 是 | `MAJOR.MINOR.PATCH` |
| `displayName` | 否 | 显示名,不超过 30 个字符;不写时用 id |
| `description` | 是 | 一句介绍 |
| `author` | 是 | 作者 |
| `tags` | 是 | 非空的字符串数组 |
| `license` | 是 | 技能的许可证 |
| `deprecated` | 否 | `true` 表示弃用 |
| `sourceUrl` | 否 | 收录自别处的技能写原仓库的地址 |

`manifest/README.md` 与 `sourceUrl` 至少要有一个。

### 2.3 `SKILL.md`

遵循 Agent Skills 的格式:开头是 frontmatter,`name` 等于技能 id,`description` 必填。frontmatter 的每一项写在一行。

### 2.4 版本

`skill/` 中的文件有任何改动,`version` 都要比已发布的大;版本不能降低。只改 `meta.json` 的其他字段或 `README.md` 不需要升版本。弃用一个技能,写 `"deprecated": true`;删除 `contributions/<id>/` 则是下架,它在账本里的计数保留。

## 3. 发布

推送到 `main` 后,`publish.yml` 依次:

1. 校验全部技能(`validate-skill.mjs`,PR 上由 `validate.yml` 运行同一个脚本)。
2. 构建两个分支的内容(`build-store.mjs`)。
3. 从 `catalog` 分支取回账本,刷新下载量(`aggregate-stats.mjs`)。
4. 先部署 `assets`,把目录里 `assets` 的地址固定到刚部署的提交,再部署 `catalog`,然后清掉 jsDelivr 缓存的 `catalog.json`。

两个分支只增不删:文件名带内容哈希,旧版本的文件一直保留,只有 `catalog.json` 与 `stats-history.json` 被覆盖。

## 4. 目录

发布的文件名在扩展名之前插入内容 SHA-256 的前 8 位,放在 `core/<id>/` 下,如 `core/pdf/scripts/run.d140872c.py`。

`store/catalog.json` 的结构:

| 字段 | 说明 |
|---|---|
| `schemaVersion` | 目录格式的版本,现在是 `4` |
| `generatedAt` | 构建时间 |
| `lastStatsAt` | 下载量最近一次变化的时间 |
| `bases` | 每个分支的下载地址,按尝试的先后排列;`assets` 的地址用发布时的提交号(第 1 节) |
| `skills` | 技能列表 |

每个技能包含 `id`、`displayName`、`version`、`description`、`tags`、`author`、`license`、`deprecated`、`sourceUrl`(有时)、`size`(全部文件的字节数)、`downloadCount`,以及 `packageFiles`。`packageFiles` 中每一项是 `{ source, dest, ref }`:文件的地址是 `bases[ref]` 中的一个地址加上 `"/" + source`,装到技能文件夹里的 `dest`。客户端按 `bases[ref]` 的顺序下载,取不到或内容与文件名中的哈希不符就换下一个地址。

`bases` 的顺序:`catalog` 分支先 jsDelivr,`SKILL.md` 在那里下载才计数(第 5 节);`assets` 分支先 GitHub raw,它通常更快,这些文件在哪里下载都不计数。jsDelivr 列两个域名:`cdn.jsdelivr.net` 之外,`gcore.jsdelivr.net` 经 Cloudflare 分发,中国大陆一些连不上 `cdn.jsdelivr.net` 与 GitHub raw 的网络能连上它。GeoCode 取目录时按同样的顺序,写在它的 `desktop/packages/web/server/geocode/skill-store.ts`(`CATALOG_URLS`)。

## 5. 下载量

### 5.1 计的是什么

一个技能的下载量,是它各个版本的 `SKILL.md` 经 jsDelivr 从 `catalog` 分支被下载的次数之和。经 GitHub raw 下载的不计。所以客户端应先从 jsDelivr 取目录,目录与其中的 `SKILL.md` 来自同一个分支,一起更新;从 GitHub raw 取到的目录可能比 jsDelivr 上的新,其中新版本的 `SKILL.md` 在 jsDelivr 上还没有,只能从 raw 下载。

### 5.2 怎样统计

`refresh-stats.yml` 每小时运行一次 `aggregate-stats.mjs`,发布时也运行一次:

1. 查询 jsDelivr 统计接口里 `catalog` 分支 `day` 与 `year` 两个窗口的文件,取出 `SKILL.md` 逐日的命中数。
2. 并进账本 `stats-history.json`,结构是「分支 → 路径 → 日期 → 命中数」。同一天取较大的数,不累加:jsDelivr 的数据约滞后两天,最近几天的数还会上涨。旧版客户端经已退役的 `release` 分支的下载,折算后记在各技能当时的 `SKILL.md` 路径下、日期为 `seed` 的一格里,统计不会改写它。
3. 把账本里属于一个技能的全部路径、全部日期相加,写回它的 `downloadCount`。

账本不存在、读不出或是空的,脚本报错退出,不写任何文件:没有账本而照常写回,以前的计数就丢了。

统计接口每次只返回命中最多的 100 个文件,所以 `catalog` 分支上只放 `SKILL.md`。技能更新后,新旧版本的计数在账本里相加。

### 5.3 不能破坏的前提

1. `SKILL.md` 发布在 `catalog` 分支的 `core/<id>/SKILL.<哈希>.md`,`aggregate-stats.mjs` 按这个格式认出它。
2. `catalog` 分支上除目录与账本外只放 `SKILL.md`。
3. 技能 id 不改名;确需改名时,在 `aggregate-stats.mjs` 的 `RENAMED` 中登记旧 id,它的下载量计入新 id。
4. 账本只合并、不重写,不删除 `catalog` 分支。
5. `bases.catalog` 以 jsDelivr 打头,其中 jsDelivr 的地址用分支名:客户端照这个顺序下载 `SKILL.md`,统计只查询 `@catalog`,经其他地址下载的不在其内。
6. 仓库不改名、不换账号:统计接口的地址含仓库的完整名字。
