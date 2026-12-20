# Europe

European data are on ETRS89, in the pan-European grids that the EU's INSPIRE rules recommend and in national grids, many of which list the northing first.

## 1. Geographic coordinates

ETRS89 (EPSG:4258) is fixed to the stable part of the Eurasian plate, so WGS 84 positions drift from it, by about 2.5 cm a year since 1989. For maps and for data at 10 m and coarser, such as Sentinel-2 and Copernicus land products, the two are the same; for sub-metre imagery and cadastral data they are not. Older data may be on ED50 (EPSG:4230) or a national datum, and one UTM zone exists on several datums: zone 30N is EPSG:23030 on ED50, EPSG:25830 on ETRS89 and EPSG:32630 on WGS 84.

## 2. Pan-European grids

| Use | CRS | Parameters |
| --- | --- | --- |
| Areas, densities, statistical grids, analysis across Europe | ETRS89-extended / LAEA Europe, EPSG:3035 | Lambert azimuthal equal-area centred at 52°N, 10°E; false easting 4,321,000 m, false northing 3,210,000 m |
| Conformal maps at 1:500,000 and smaller | ETRS89-extended / LCC Europe, EPSG:3034 | Lambert conformal conic, standard parallels 35°N and 65°N, central meridian 10°E |
| Conformal maps at larger scales | ETRS89 / UTM, EPSG:25800 + zone, for zones 28 to 38 | |

Each member state chooses the projection of its territories outside continental Europe. The statistical grids of Eurostat and the European Environment Agency (EEA) are in EPSG:3035, with cells aligned on its false origin, and a cell's code gives its lower left corner, not its centre. The EEA writes the easting first (1kmE4321N3210); INSPIRE and Eurostat write the northing first (1kmN3210E4321, CRS3035RES1000mN3210000E4321000).

## 3. CRS of common data

| Data | CRS |
| --- | --- |
| Eurostat GISCO boundaries, including NUTS | EPSG:4326, EPSG:3035 or EPSG:3857, named in the file name |
| Eurostat population grids, EEA reference grids | EPSG:3035 |
| CORINE Land Cover, Copernicus high-resolution layers | EPSG:3035 |
| Sentinel-2 products | WGS 84 / UTM, in tiles of 110 km by 110 km |
| Copernicus DEM | EPSG:4326, with heights on EGM2008 (EPSG:3855) |

## 4. National grids

| Area | Grid | Older or local data |
| --- | --- | --- |
| Great Britain | British National Grid, EPSG:27700 | |
| Ireland and Northern Ireland | Irish Transverse Mercator, EPSG:2157 | Irish Grid, EPSG:29903 |
| France | Lambert-93, EPSG:2154 | nine regional conformal conics, CC42 to CC50, EPSG:3942 to EPSG:3950 |
| Belgium | Belgian Lambert 72, EPSG:31370, the most used | Belgian Lambert 2008, EPSG:3812 and its successor EPSG:11219; coordinates in the two systems differ by hundreds of kilometres |
| Netherlands | RD New, EPSG:28992 | |
| Germany | ETRS89 / UTM 32N and 33N, EPSG:25832 and EPSG:25833; with the zone number before the easting, EPSG:4647 and EPSG:5650 | DHDN Gauss-Krüger zones 2 to 5, EPSG:31466 to EPSG:31469 |
| Switzerland | LV95, EPSG:2056 | LV03, EPSG:21781 |
| Portugal | PT-TM06, EPSG:3763 | |
| Spain | ETRS89 / UTM 29N to 31N, EPSG:25829 to EPSG:25831; the Canary Islands, REGCAN95 / UTM 27N and 28N, EPSG:4082 and EPSG:4083 | ED50 / UTM |
| Italy | RDN2008 / UTM 32N to 34N, EPSG:7791 to EPSG:7793; ISTAT's boundaries, WGS 84 / UTM 32N for the whole country, EPSG:32632 | Monte Mario / Italy zones 1 and 2, EPSG:3003 and EPSG:3004 |
| Poland | PL-1992, EPSG:2180, for the whole country | PL-2000, EPSG:2176 to EPSG:2179, for maps larger than 1:10,000 |
| Czechia and Slovakia | S-JTSK / Krovak East North, EPSG:5514, with negative coordinates | the legal S-JTSK / Krovak, EPSG:5513, whose axes point south and west |
| Sweden | SWEREF 99 TM, EPSG:3006 | twelve local zones, EPSG:3007 to EPSG:3018 |
| Finland | TM35FIN, EPSG:3067 | local Gauss-Krüger zones GK19 to GK31, EPSG:3873 to EPSG:3885 |
| Norway | ETRS89 / UTM 32N, 33N and 35N; national data often in 33N | |

The EPSG definitions of EPSG:3035, EPSG:3034, the Swedish, Polish and Finnish Gauss-Krüger grids and EPSG:3044 (a variant of UTM 32N) list the northing first; most software shows eastings first.

## 5. Common mistakes

- Matching a CRS by name. EPSG has renamed several, such as EPSG:3035 and EPSG:3034 to "ETRS89-extended" and EPSG:28992 to "RD", while their codes and definitions stayed the same.
- Reading a grid cell code as the position of the cell's centre, or reading an EEA code in INSPIRE's order.
- Giving Northern Ireland's records in a UK file the British National Grid. They may be in the Irish grids.
- Swapping the axes of S-JTSK / Krovak coordinates without changing their signs.
- Taking German UTM eastings with the zone number before them, such as 32,500,000 m, for EPSG:25832.
