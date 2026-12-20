# Japan

Japanese data are on JGD2024, the datum formerly named JGD2011, in 19 plane rectangular zones assigned by prefecture and in UTM zones, and the Geospatial Information Authority of Japan (GSI) chooses the projection of its maps by their scale.

## 1. Geographic coordinates

The geographic CRS is EPSG:6668, now named JGD2024 and in older software and some agencies' data still JGD2011: the two names have the same latitudes, longitudes and plane coordinates, so data under either need no transformation. JGD2024 agrees with WGS 84 to within about 1 m. Heights were revised along with the name: GSI's 1 m and 5 m DEMs carry the new heights (EPSG:11317), its 10 m and 50 m DEMs the old ones (EPSG:6695), which differ from them by up to several tens of centimetres.

Older data may be on JGD2000 (EPSG:4612) or on the Tokyo Datum (EPSG:4301), whose coordinates are about 450 m off around Tokyo.

## 2. Plane rectangular coordinate systems

Municipal plans and large-scale data use the Japan Plane Rectangular Coordinate System (平面直角座標系): 19 transverse Mercator zones, each with a scale of 0.9999 on its central meridian and both coordinates zero at its origin. X is the northing and Y the easting, and points south or west of the origin have negative coordinates. Zones are assigned by prefecture, municipality and island group, not by longitude:

| Zone | Origin | Area |
| --- | --- | --- |
| I | 129°30′E, 33°N | Nagasaki, and some of Kagoshima's islands, including Amami |
| II | 131°E, 33°N | Fukuoka, Saga, Kumamoto, Ōita, Miyazaki and the rest of Kagoshima |
| III | 132°10′E, 36°N | Yamaguchi, Shimane, Hiroshima |
| IV | 133°30′E, 33°N | Shikoku |
| V | 134°20′E, 36°N | Hyōgo, Tottori, Okayama |
| VI | 136°E, 36°N | Kyoto, Osaka, Fukui, Shiga, Mie, Nara, Wakayama |
| VII | 137°10′E, 36°N | Ishikawa, Toyama, Gifu, Aichi |
| VIII | 138°30′E, 36°N | Niigata, Nagano, Yamanashi, Shizuoka |
| IX | 139°50′E, 36°N | Tokyo except the islands in XIV, XVIII and XIX, the rest of Kantō, Fukushima |
| X | 140°50′E, 40°N | Aomori, Akita, Yamagata, Iwate, Miyagi |
| XI | 140°15′E, 44°N | southwestern Hokkaidō, including Hakodate and Otaru |
| XII | 142°15′E, 44°N | the rest of Hokkaidō, including Sapporo |
| XIII | 144°15′E, 44°N | eastern Hokkaidō, including Obihiro, Kushiro and Nemuro |
| XIV | 142°E, 26°N | Tokyo's islands south of 28°N between 140°30′E and 143°E, including Chichijima |
| XV | 127°30′E, 26°N | Okinawa between 126°E and 130°E, including Naha |
| XVI | 124°E, 26°N | Okinawa west of 126°E, including Miyako and Ishigaki |
| XVII | 131°E, 26°N | Okinawa east of 130°E, the Daitō Islands |
| XVIII | 136°E, 20°N | Tokyo's islands south of 28°N and west of 140°30′E, including Okinotorishima |
| XIX | 154°E, 26°N | Tokyo's islands south of 28°N and east of 143°E, including Minamitorishima |

Zone n is EPSG:6668 + n on JGD2024, EPSG:2442 + n on JGD2000 and EPSG:30160 + n on the Tokyo Datum. UTM zones 51N to 55N, which cover Japan, are EPSG:6688 to EPSG:6692 on JGD2024 and EPSG:3097 to EPSG:3101 on JGD2000.

## 3. Maps and areas

GSI's maps change projection with scale: its 1:25,000, 1:50,000 and 1:200,000 maps use UTM; its 1:500,000 and 1:1,000,000 maps a Lambert conformal conic; its 1:5,000,000 map of Japan and its surroundings an azimuthal equidistant centred on Tokyo; and its web map (地理院地図) Web Mercator. GSI computes the official areas of Japan's prefectures and municipalities in an Albers equal-area conic on GRS80 with standard parallels 33°N and 44°N and central meridian 135°E, which has no EPSG code.

So areas and densities take that Albers; a conformal map of the whole country, a Lambert conformal conic; a region, its UTM zone; and municipal and large-scale work, the plane rectangular zone.

## 4. CRS of common data

| Data | CRS |
| --- | --- |
| GSI's Fundamental Geospatial Data (基盤地図情報) | JGD2024 geographic, in GML |
| GSI tiles (地理院タイル) | Web Mercator, EPSG:3857 |
| MLIT's National Land Numerical Information (国土数値情報) | geographic, labelled JGD2011 |
| e-Stat boundaries | geographic, or plane rectangular |
| e-Stat mesh statistics | the JIS X 0410 grid of latitude–longitude cells of about 80 km, 10 km and 1 km, and halves of these; a mesh code can cover a slightly different area on JGD2000 and on JGD2011 |

## 5. Common mistakes

- Reading plane rectangular coordinates as easting first. X is the northing.
- Choosing a plane rectangular zone by longitude. Zones follow prefectures and islands: Okinawa alone spans zones XV to XVII.
- Joining the coordinates of neighbouring zones as they are. Each zone starts again at zero.
- Transforming data between JGD2011 and JGD2024, which have the same coordinates.
- Taking Tokyo Datum coordinates for JGD, about 450 m off.
