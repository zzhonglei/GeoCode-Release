---
name: china-statistics-data
description: "Guidance for getting official statistics from China's National Bureau of Statistics. Use it whenever a task needs socio-economic data of China or of its provinces and cities, such as population or GDP."
---

# China's official statistics

The National Bureau of Statistics (国家统计局, NBS) publishes its statistics on two sites:

- 国家数据, its data portal at https://data.stats.gov.cn/dg/website/page.html, holds tables that can be queried by indicator, region and time; each page opens directly at `https://data.stats.gov.cn/dg/website/page.html#/pc/national/` followed by its name in the table below. Its older addresses, such as `easyquery.htm`, are closed.
- The data section of its main site, https://www.stats.gov.cn/sj/, holds the 统计公报, the 中国统计年鉴 and the census results.

Open the portal in the browser and transcribe the figures from its tables: fetched as text, its pages hold no figures, and its tables show without signing in, though downloading needs an account. Use the yearbooks only for what the portal lacks.

## What NBS has, by level

| Level | Where |
| --- | --- |
| Country | the portal's 月度数据 (`monthData`), 季度数据 (`quarterData`) and 年度数据 (`yearData`) |
| Provinces | the portal's 分省月度数据 (`fsMonthData`), 分省季度数据 (`fsQuarterData`) and 分省年度数据 (`fsYearData`), and the yearbooks' tables titled 分地区 or 各地区 |
| Cities | only 36, the four municipalities, 27 provincial capitals and five 计划单列市, on the portal's 主要城市年度数据 (`mainYearData`) and 主要城市月度价格 (`mainMonthData`) |
| Hong Kong, Macao, Taiwan | their own pages under the portal's 地区数据 (`hongKongYearData`, `macaoYearData`, `taiwanYearData`); the provinces' tables cover the 31 provinces of the mainland only |

NBS's sites have no tables of every prefecture-level city or every county, and the population and economic census results on them go down to provinces only.

## The portal

On the regional pages (分省月度数据, 分省季度数据, 分省年度数据, 主要城市年度数据 and 主要城市月度价格), the region selector opens on 北京 and lists **序列** above the regions. 序列 means all regions: the table then shows one indicator for every province, or for every one of the 36 cities. Choose 序列 whenever more than a few regions are needed; going through the regions one by one gives the same numbers at many times the clicks and transcriptions.

Many tables have a 指标解释 that defines their indicators.

## The yearbooks

The editions of the 中国统计年鉴 are listed at https://www.stats.gov.cn/sj/ndsj/, those from 2005 on at `https://www.stats.gov.cn/sj/ndsj/<year>/indexch.htm`. An edition holds the figures of the year before: the latest in the 2025 edition are for 2024. From the 2015 edition on, its tables are images.

## Definitions that change the figures

These differences change what the figures mean without showing in them:

- Population: the provinces' tables give 年末常住人口, the people who have lived in a province for half a year or more wherever they are registered, and those registered there who have been away for less than half a year. The cities' tables give 年末户籍人口, the people registered in a city wherever they live. In cities that draw many migrants the two differ widely, so a table or a ratio that mixes them compares different populations.
- GDP: after the fifth national economic census, NBS revised the provinces' GDP for 1992 to 2023. The portal holds the revised figures, while 统计公报 and yearbooks published before the revision hold the old ones, so a series pieced together from both jumps where its source changes.
- The provinces' GDP adds up to slightly less than the national GDP, as some activities, such as embassies abroad and the armed forces, are counted only nationally. National figures therefore come from the national tables, not from adding up the provinces.
- Tables under 人口抽样调查样本数据, which the portal's search can return first, count the people in the survey's sample, a small share of the population, not the population itself.
- Taiwan's population is 户籍登记人口, and the GDP of Hong Kong, Macao and Taiwan is in Hong Kong dollars, patacas and New Taiwan dollars, so their figures do not line up with the provinces' as they stand.

## Transcribing

- Leave a value missing where the page has none: an estimate written into the table reads as an NBS figure to everyone who uses it later.
- Record the page's address, the table, the indicator with its unit, and the date of transcription: NBS revises its figures, and the date tells which version they are.
- Mark any value that does not come from NBS with its source, so that it is not taken for one.
