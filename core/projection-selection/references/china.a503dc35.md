# China

China uses a geodetic datum, a Gauss-Krüger zone system and map conventions of its own, which decide how Chinese data are read, combined and mapped.

## 1. Geographic coordinates

China's official datum is the China Geodetic Coordinate System 2000 (CGCS2000), whose geographic CRS is EPSG:4490. Its coordinates differ from WGS 84's by decimetres: nothing for maps and most GIS analysis, but not negligible in high-precision work.

Older data may be in Beijing 1954 (EPSG:4214) or Xian 1980 (EPSG:4610); Beijing 1954 coordinates differ from WGS 84's by tens of metres. EPSG has no transformation from either to CGCS2000, so PROJ, and the GIS software built on it, falls back to a zero offset that leaves the difference in place without warning. Correcting it takes regional transformation parameters or control points.

Coordinates from Chinese web maps are deliberately offset. AMap (Gaode) and Tencent Maps give GCJ-02, which shifts WGS 84 positions by hundreds of metres, by an amount that varies from place to place; Baidu Maps adds a further shift on top, as BD-09. Neither is in the EPSG registry. Tianditu uses CGCS2000.

## 2. Gauss-Krüger zones

Most projected data in China are in Gauss-Krüger, a transverse Mercator, in 3° or 6° zones:

| Zones | Zone n at longitude L | Central meridian | Across China |
| --- | --- | --- | --- |
| 3° | round(L / 3) | 3n | 25 to 45 |
| 6° | floor(L / 6) + 1 | 6n − 3 | 13 to 23 |

Large-scale data, at 1:10,000 and larger, are in 3° zones; data from 1:25,000 to 1:500,000 are in 6° zones.

Each zone has two EPSG codes on each datum, which differ only in the false easting. One puts the zone number before the easting, making the central meridian n × 1,000,000 + 500,000 m; the other leaves it out, making it 500,000 m. Eastings of eight digits are of the first kind.

| Datum | 3°, with the zone number | 3°, without | 6°, with the zone number | 6°, without |
| --- | --- | --- | --- | --- |
| CGCS2000 | EPSG:4513 + (n − 25) | EPSG:4534 + (n − 25) | EPSG:4491 + (n − 13) | EPSG:4502 + (n − 13) |
| Beijing 1954 | EPSG:2401 + (n − 25) | EPSG:2422 + (n − 25) | EPSG:21413 + (n − 13) | EPSG:21453 + (n − 13) |
| Xian 1980 | EPSG:2349 + (n − 25) | EPSG:2370 + (n − 25) | EPSG:2327 + (n − 13) | EPSG:2338 + (n − 13) |

In Chinese surveying, and in these EPSG definitions, X is the northing and Y the easting: the reverse of the easting-first order of most GIS software. Coordinate tables from Chinese surveys list X first.

Data from city planning and surveying departments may instead be in the city's own independent CRS, which is usually not in the EPSG registry; its parameters come from the data's provider.

## 3. Maps of the whole country

A map of the whole of China comes in one of two layouts: landscape, with the South China Sea islands in an inset, or portrait, with them in the main map at the same scale as the mainland.

| Layout | Common projection | Typical parameters |
| --- | --- | --- |
| Landscape, main map | Lambert conformal conic; Albers equal-area conic for quantities by area | standard parallels 25°N and 47°N, central meridian 105°E |
| Landscape, South China Sea islands inset | the same kind of conic, fitted to the inset | standard parallels 7°N and 19°N, central meridian 115°E |
| Portrait, as China's standard map | azimuthal equidistant | centred at 105°E, 35°N |
| Portrait, for quantities by area | oblique Lambert azimuthal equal-area | centred at 105°E, 30°N |

The standard parallels at 25°N and 47°N cross southern and northern China, so distortion stays small over nearly all of the mainland. With the South China Sea islands, the country reaches from about 4°N to 54°N and is about as tall as it is wide, about 5,500 km each way, which suits an azimuthal projection centred on it.

Under China's rules for public maps (公开地图内容表示规范), a map of the whole of China shows the South China Sea islands and the Diaoyu Islands along with the mainland, Hainan, Taiwan, Hong Kong and Macao, with some exceptions at small scales, and nothing on the map may cover important islands. In a landscape map the inset is named 南海诸岛, and the main map then reaches the southern tip of Hainan Island.

## 4. Provinces and cities

Provincial maps commonly use a Lambert conformal conic with standard parallels chosen for each province; the one-sixth rule gives values close to those in use, such as 27.5°N and 33°N for Sichuan. Maps of quantities by area use an Albers with the same parameters. A province narrow from east to west can use a Gauss-Krüger with its central meridian through its middle instead.

A city in one 3° zone uses Gauss-Krüger in that zone; one across a zone boundary, such as Shanghai, a Gauss-Krüger with its central meridian through the middle of the city.

## 5. World maps made in China

World maps made in China generally centre on the Pacific, with a central meridian of 150°E, which shows the Pacific whole between Asia and the Americas. China's standard world maps generally use an equal-difference parallel polyconic projection (等差分纬线多圆锥投影), a Chinese projection that PROJ does not implement.

## 6. Common mistakes

- Taking the zone number from the wrong zone width. Wuhan lies in 3° zone 38, but across 6° zones 19 and 20.
- Taking UTM for Gauss-Krüger. UTM zone n + 30 has the same central meridian as 6° zone n, but UTM scales lengths by 0.9996 on it, so their northings differ by more the farther north: about 0.8 km at 18°N and 2.4 km at 53°N.
- Giving data a code of the wrong kind. Eight-digit eastings under a code without the zone number, or the reverse, put the data tens of thousands of kilometres from the central meridian.
- Swapping easting and northing in coordinates from Chinese surveys, whose X is the northing.
- Reprojecting Beijing 1954 or Xian 1980 data to CGCS2000 and taking the result as converted: the zero offset that PROJ falls back to leaves the datum difference in place.
- Taking GCJ-02 or BD-09 coordinates from a web map for WGS 84, which leaves them hundreds of metres off.
