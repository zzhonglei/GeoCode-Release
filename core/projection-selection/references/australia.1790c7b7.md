# Australia

Australian data are on GDA2020 or the older GDA94, in MGA zones that share their numbers across datums, and in national and state conics whose parameters look alike.

## 1. Geographic coordinates

GDA2020 (EPSG:7844) is the current datum, and GDA94 (EPSG:4283) is still common. Both are fixed to the Australian plate, which moves about 7 cm a year to the northeast, and the same point differs between them by 1.5 to 1.8 m. Relabelling data from one to the other without transforming leaves that offset, enough to misalign imagery and land parcels. PROJ treats both datums as equal to WGS 84, so a web map that mixes GDA94 and GDA2020 data shows the same offset.

Older data may be on AGD66 (EPSG:4202) or AGD84 (EPSG:4203), whose coordinates differ from GDA94's by about 200 m. AGD84 was used only in Queensland, South Australia and Western Australia; the other states and territories stayed on AGD66.

## 2. MGA zones

The Map Grid of Australia (MGA) is UTM, south of the equator: a scale of 0.9996 on the central meridian, a false easting of 500,000 m and a false northing of 10,000,000 m. The same zone exists on several datums, with the same parameters:

| Grid | Datum | Zone n | Zones |
| --- | --- | --- | --- |
| MGA2020 | GDA2020 | EPSG:7800 + n | 46 to 59 |
| MGA94 | GDA94 | EPSG:28300 + n | 48 to 58 |
| AMG66 | AGD66 | EPSG:20200 + n | 49 to 58 |
| AMG84 | AGD84 | EPSG:20300 + n | 49 to 56 |
| UTM, south | WGS 84 | EPSG:32700 + n | |

The mainland spans zones 49 (central meridian 111°E) to 56 (153°E): Perth is in 50, Darwin 52, Adelaide 54, Melbourne, Canberra and Hobart 55, Sydney and Brisbane 56. Lord Howe Island is in 57, Norfolk Island 58, Christmas Island 48 and the Cocos Islands 47.

## 3. National and state grids

| Grid | Use | GDA94 | GDA2020 | Parameters |
| --- | --- | --- | --- | --- |
| Australian Albers | areas, land cover, statistical grids | EPSG:3577 | EPSG:9473 | equal-area conic, standard parallels 18°S and 36°S, central meridian 132°E |
| Geoscience Australia Lambert | national reference maps | EPSG:3112 | EPSG:7845 | conformal conic, the same standard parallels, central meridian 134°E |
| NSW Lambert | statewide data of New South Wales, which crosses zones 54 to 56 | EPSG:3308 | EPSG:8058 | conformal conic, 30°45′S and 35°45′S, 147°E |
| Vicgrid | Victoria | EPSG:3111 | EPSG:7899 | conformal conic, 36°S and 38°S, 145°E |
| SA Lambert | South Australia | EPSG:3107 | EPSG:8059 | conformal conic, 28°S and 36°S, 135°E |

A third national conic, the Australian Centre for Remote Sensing Lambert (EPSG:4462, on WGS 84), has the same standard parallels, central meridian 132°E and origin 27°S.

## 4. CRS of common data

| Data | CRS |
| --- | --- |
| ABS statistical boundaries (ASGS) | GDA2020 geographic; earlier editions also, or only, GDA94. Each polygon carries its area in AREA_ALBERS_SQKM |
| ABS National Land Cover Account | GDA2020 / Australian Albers, EPSG:9473 |
| Digital Earth Australia summary products | GDA94 / Australian Albers, EPSG:3577; the 30 m Landsat and 10 m Sentinel-2 grids share one origin |
| Digital Earth Australia ARD scenes | their native UTM: Landsat in WGS 84 UTM north zones, with negative northings; Sentinel-2 in UTM south zones |
| State elevation data from ELVIS | usually MGA zones on GDA2020, with heights on AHD (EPSG:5711) |

## 5. Common mistakes

- Taking "zone 56" as a complete CRS. MGA2020, MGA94 and WGS 84 / UTM 56S share their projection and differ in datum.
- Relabelling GDA94 data as GDA2020, or EPSG:3577 rasters as EPSG:9473, without transforming them.
- Using Australian Albers' central meridian of 132°E for Geoscience Australia Lambert, whose central meridian is 134°E, or taking either for ACRES Lambert.
- Taking a Digital Earth Australia summary grid for the native grid of its input scenes.
