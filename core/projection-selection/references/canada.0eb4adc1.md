# Canada

Canadian data are on NAD83, in national Lambert and Albers grids that are easily confused by name, and in grids of each province.

## 1. Geographic coordinates

Canadian data are on NAD83 (EPSG:4269) or on its Canadian realization, NAD83(CSRS) (EPSG:4617, which covers all its versions to about 1 m). The versions and epochs of NAD83(CSRS) differ by too little to matter for maps. Heights do differ: current elevation data are on CGVD2013, older products on CGVD28, and the two do not mix in one DEM.

## 2. National grids

| Grid | Use | NAD83 | NAD83(CSRS) | Parameters |
| --- | --- | --- | --- | --- |
| Canada Atlas Lambert | NRCan's national maps and rasters | EPSG:3978 | EPSG:3979 | Lambert conformal conic, standard parallels 49°N and 77°N, central meridian 95°W, origin 49°N |
| Statistics Canada Lambert | census boundary files | EPSG:3347 | EPSG:3348 | the same standard parallels; central meridian 91°52′W, origin 63.390675°N, false easting 6,200,000 m, false northing 3,000,000 m |

Esri's "Canada Lambert Conformal Conic" (ESRI:102002), with standard parallels 50°N and 70°N and central meridian 96°W, is a third grid. Grids named "Canada Albers" differ as much:

| Grid | Standard parallels | Central meridian | Use |
| --- | --- | --- | --- |
| Canada Albers (ESRI:102001), on NAD83 | 50°N, 70°N | 96°W | countrywide equal-area maps |
| Agriculture Canada Albers (EPSG:10820), on WGS 84 | 44°45′N, 55°45′N | 96°W | AAFC's crop inventory |
| Statistical Ecosystem Register Albers (EPSG:11899), on NAD83 | 49°N, 90°N | 91°52′W | Statistics Canada's ecosystem grid |

## 3. CRS of common data

| Data | CRS |
| --- | --- |
| CanVec | NAD83(CSRS) geographic, EPSG:4617 |
| MRDEM, the HRDEM mosaic, Land Cover of Canada | Canada Atlas Lambert on NAD83(CSRS), EPSG:3979 |
| HRDEM tiles | UTM zones on NAD83(CSRS); in the far north, polar stereographic on WGS 84 |
| NRCan's basemap (CBMT) | EPSG:3978, or Web Mercator |
| Statistics Canada boundary files | Statistics Canada Lambert, EPSG:3347 |
| AAFC Annual Crop Inventory | AAFC's Albers on WGS 84, given as parameters without an EPSG code; they match EPSG:10820 |

Statistics Canada's published land area, the denominator of its population densities, is computed in an equal-area projection after removing inland water. The polygons of its boundary files, even in an equal-area grid, give other areas.

## 4. Provinces and territories

| Area | Grid | NAD83 | NAD83(CSRS) |
| --- | --- | --- | --- |
| British Columbia | BC Albers | EPSG:3005 | EPSG:3153 |
| Alberta | 10-TM, a transverse Mercator 10° wide on 115°W: Forest with a false easting of 500,000 m, Resource with none | EPSG:3400, EPSG:3401 | EPSG:3402, EPSG:3403 |
| Ontario | Ontario MNR Lambert | EPSG:3161 | EPSG:3162 |
| Quebec | Quebec Lambert; Quebec Albers for areas | EPSG:32198, EPSG:6623 | EPSG:6622, EPSG:6624 |
| New Brunswick | New Brunswick Stereographic | | EPSG:2953 |
| Prince Edward Island | Prince Edward Island Stereographic | | EPSG:2954 |
| Yukon | Yukon Albers | EPSG:3578 | EPSG:3579 |
| Northwest Territories | NWT Lambert | EPSG:3580 | EPSG:3581 |

Municipal and provincial data in Quebec, Ontario and Newfoundland and Labrador are often in MTM, the Modified Transverse Mercator: zones 3° wide, a scale of 0.9999 on the central meridian and a false easting of 304,800 m. On NAD83 zone n is EPSG:32180 + n; the versions of NAD83(CSRS) have codes of their own, in no sequence. Nova Scotia uses MTM NS 2010 zones 4 and 5 (EPSG:8082, EPSG:8083).

## 5. Common mistakes

- Taking the atlas grid for the census grid, or either for ESRI:102002: all three are called Canada Lambert.
- Computing population density from the area of boundary polygons instead of the published land area.
- Labelling the Annual Crop Inventory as ESRI:102001 because both are a Canada Albers.
- Reading Alberta 10-TM as UTM zone 10. The 10 is the grid's width in degrees.
- Taking MTM coordinates for UTM. MTM eastings are near 304,800 m on the central meridian, UTM's 500,000 m.
- Mosaicking DEMs on CGVD28 and CGVD2013 together.
