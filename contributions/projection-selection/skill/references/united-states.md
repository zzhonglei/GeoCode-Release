# United States

US data are on NAD83, in national Albers grids whose versions differ only in their origin or datum, and in State Plane zones, often in feet. A map of all 50 states usually has one projection for the contiguous states and one each for Alaska and Hawaii.

## 1. Geographic coordinates

US data are on NAD83 (EPSG:4269) or one of its realizations: NAD83(2011) (EPSG:6318) for the contiguous states, Alaska, Puerto Rico and the US Virgin Islands; NAD83(PA11) (EPSG:6322) for Hawaii and American Samoa; NAD83(MA11) (EPSG:6325) for Guam and the Northern Mariana Islands. NAD83 differs from WGS 84 by a metre or two, which PROJ ignores by default. Older data may be on NAD27 (EPSG:4267), tens of metres or more away. Heights are on NAVD88, except in Hawaii, Puerto Rico and the Pacific territories, which use local mean sea level. The datums that are to replace NAD83 and NAVD88, and the State Plane zones on them (SPCS2022), are not yet official.

## 2. National grids

| Area and use | CRS | Parameters |
| --- | --- | --- |
| Contiguous states, equal-area | NAD83 / Conus Albers, EPSG:5070 (also ESRI:102039; on NAD83(2011), EPSG:6350) | standard parallels 29°30′N and 45°30′N, central meridian 96°W, origin 23°N |
| The same, Esri's version | ESRI:102003 | origin 37°30′N, so northings 1,606,786 m smaller |
| Alaska, equal-area | NAD83 / Alaska Albers, EPSG:3338 (on NAD83(2011), EPSG:6393) | standard parallels 55°N and 65°N, central meridian 154°W, origin 50°N |
| Hawaii, equal-area | USGS's Hawaii Albers, on WGS 84, with no EPSG code; Esri's ESRI:102007, on NAD83 | standard parallels 8°N and 18°N, central meridian 157°W; origin 3°N in USGS's version, 13°N in Esri's |
| Contiguous states, conformal | Lambert conformal conic, as ESRI:102004 | standard parallels 33°N and 45°N, central meridian 96°W |
| Puerto Rico and the US Virgin Islands | NAD83 / Puerto Rico & Virgin Is., EPSG:32161 | Lambert conformal conic |

In a map of all 50 states, Alaska and Hawaii are moved into insets, often at another scale: D3's `geoAlbersUsa` shows Alaska at 0.35 times its relative area. Distances and areas are measured before moving them.

## 3. CRS of common data

| Data | CRS |
| --- | --- |
| Census Bureau TIGER/Line | NAD83 geographic, EPSG:4269 |
| Census Bureau statistical grid | 1 km cells in an Albers specific to each of its six regions, on NAD83 |
| USGS 3DEP DEMs | 1/3, 1 and 2 arc-second: NAD83 geographic; 1 m: UTM on NAD83; Alaska's 5 m: Alaska Albers |
| NLCD, Annual NLCD, Landsat US ARD | Conus Albers parameters on WGS 84, not exactly EPSG:5070; Hawaii in USGS's Hawaii Albers |
| NHDPlus HR rasters | by region: EPSG:5070, EPSG:6393 in Alaska, UTM 4N (EPSG:26904) in Hawaii, EPSG:32161 in Puerto Rico; their vectors are geographic |
| The National Map and TIGERweb services | Web Mercator, EPSG:3857 |

## 4. State Plane

City and county GIS data are usually in the State Plane Coordinate System (SPCS 83): conformal grids, one or more per state, the zones often following county lines; east–west zones use a Lambert conformal conic, north–south zones a transverse Mercator, and Alaska's panhandle an oblique Mercator. A zone's number, such as 3104 for New York Long Island, is not an EPSG code: each zone has separate codes for each unit, such as EPSG:32118 in metres and EPSG:2263 in US survey feet for that zone.

Feet are of two kinds. The US survey foot is 1200/3937 m and the international foot 0.3048 m; they differ by 2 parts per million, 2 ft in a coordinate of 1,000,000 ft. Most states that use feet use US survey feet; Arizona, Michigan, Montana, North Dakota, Oregon, South Carolina and Utah use international feet.

## 5. Common mistakes

- Taking ESRI:102003 for EPSG:5070, or Esri's Hawaii Albers for USGS's: the same name, a different origin.
- Labelling NLCD or Landsat US ARD rasters as EPSG:5070. Their parameters match but their datum is WGS 84.
- Measuring distances or areas on a map after moving Alaska and Hawaii into insets.
- Reading a State Plane zone number as an EPSG code, or US survey feet as international feet.
- Assuming a raster and its companion vector data share a CRS.
