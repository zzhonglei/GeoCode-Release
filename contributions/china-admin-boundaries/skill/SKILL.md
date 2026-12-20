---
name: china-admin-boundaries
description: "Polygons of China's provinces, cities and counties from Tianditu, drawn to China's official standard. Use them whenever a task needs the boundaries of China or of its divisions, such as clipping data to a province, city or county, zonal statistics by division, or joining statistics to divisions, instead of boundaries from OpenStreetMap, Natural Earth or GADM, which do not follow the standard."
---

# China administrative boundaries

These are Tianditu's boundaries, under its map approval number (审图号) GS(2024)0650号. The files are in `data/`, in EPSG:4326:

| File | Divisions | Features |
| --- | --- | --- |
| `china_province.geojson` | provinces | 34 |
| `china_city.geojson` | cities | 375 |
| `china_county.geojson` | counties | 2890 |

## Selecting divisions

Each feature has `adcode`, the six-digit division code, as text; `name`, in Chinese; `gb`, `156` followed by the adcode; and `level`.

- Select divisions by `adcode`, not by `name`: county names repeat.
- The code is the province's two digits, the city's two and the county's two, so a prefix selects every county under a division: `51` is all of Sichuan, `5101` all of Chengdu.
- In the city file, Beijing, Tianjin, Shanghai, Chongqing, Taiwan, Hong Kong and Macao are each one feature under their province's code, and the county-level divisions a province governs directly, such as Xiantao and Jiyuan, are features under their own code.
