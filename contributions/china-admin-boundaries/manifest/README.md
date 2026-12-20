# China Admin Boundaries

Gives GeoAgent China's province, city and county boundaries, drawn to China's official standard.

## What GeoAgent can do with it

- When a task needs China's boundaries, GeoAgent uses this data directly instead of searching the web for them, and so never uses boundaries from OpenStreetMap, Natural Earth or GADM, which do not follow the standard.
- GeoAgent finds any province, city or county, or every county under a province or city, by its administrative code, so counties that share a name are not mixed up.

![China's provinces, Sichuan's cities and Chengdu's counties, drawn from this data](overview.png)

## Data

| File                     | Divisions | Features |
| ------------------------ | --------- | -------- |
| `china_province.geojson` | Provinces | 34       |
| `china_city.geojson`     | Cities    | 375      |
| `china_county.geojson`   | Counties  | 2890     |

Each division carries its six-digit administrative code `adcode` and its Chinese name. The files are in WGS 84 (EPSG:4326). They come from Tianditu, China's national map service, under the map approval number (审图号) GS(2024)0650号.
