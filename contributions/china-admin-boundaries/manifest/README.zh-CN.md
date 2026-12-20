# 中国行政区划边界

为 GeoAgent 提供一套符合国家标准的中国省、市、县三级行政区划边界。

## GeoAgent 能用它做什么

- 任务需要中国的边界时,GeoAgent 直接使用这份数据,不必上网查找,也就不会用上 OpenStreetMap、Natural Earth、GADM 等不符合国家标准的边界。
- GeoAgent 按行政区划代码找到任意一个省、市、县,或者一个省、市下面的全部区县,不会被重名的区县弄错。

![用这份数据绘制的中国各省、四川各市与成都各区县](overview.zh-CN.png)

## 数据

| 文件                     | 区划 | 要素数 |
| ------------------------ | ---- | ------ |
| `china_province.geojson` | 省级 | 34     |
| `china_city.geojson`     | 地级 | 375    |
| `china_county.geojson`   | 县级 | 2890   |

每个区划带有六位的行政区划代码 `adcode` 与中文名称,坐标系为 WGS 84(EPSG:4326)。数据来自天地图,审图号为 GS(2024)0650号。
