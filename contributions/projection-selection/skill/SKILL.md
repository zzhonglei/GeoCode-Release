---
name: projection-selection
description: "Guidance for choosing a projected coordinate reference system for measuring and mapping geographic data, following the projection conventions of China and of regions around the world. Use it whenever a task measures areas, lengths or distances, reprojects data or makes a map, even when no projection is mentioned, instead of falling back on EPSG:4326, Web Mercator or a single UTM zone."
---

# Choosing a projection

A wrong projection rarely raises an error: the numbers just come out quietly wrong. Measured on the ellipsoid, Sichuan covers 485,800 km². An Albers equal-area conic fitted to the province gives the same, Web Mercator gives a third more, and a single UTM zone stretched over all of China makes Xinjiang 13% too large.

Three things decide a projection: what it has to keep for the task; the extent, shape and latitude of the area; and the conventions of the place and of the map's readers. Some places have conventions of their own; when the area includes any part of one of them, read its reference as well:

| Area | Reference |
| --- | --- |
| China | `references/china.md` |
| Japan | `references/japan.md` |
| United States | `references/united-states.md` |
| Canada | `references/canada.md` |
| Europe | `references/europe.md` |
| Australia | `references/australia.md` |

## 1. Distortion: what a projection can keep

Flattening the curved Earth onto a plane always distorts it, so every projection chooses what to keep:

| Property | Keeps | Gives up | Used for |
| --- | --- | --- | --- |
| Conformal | angles and local shapes | area: regions far from the standard lines are enlarged | navigation, maps of wind and currents, surveying, topographic maps |
| Equal-area | area everywhere | shape, which is sheared far from the standard lines | areas and densities, and maps of quantities by area such as land cover and population |
| Equidistant | distances from one or two points, or along certain lines, but never between all points | some of both angle and area | distances from a centre, such as flight ranges and service areas |
| Compromise | nothing exactly | a little of everything | general and reference maps of the world |

- No projection can be both conformal and equal-area.
- Scale is true on a projection's standard point or lines, and distortion grows with distance from them, which is why they are placed through the area of interest.
- The scale factor k is a length on the map divided by the same length on the ellipsoid. It is 1 on the standard lines, and in a conformal projection areas scale by k². UTM has k = 0.9996 on its central meridian, so its two lines of true scale run about 180 km either side of it.
- The smaller the area, the less the choice matters. Across a city, a projection centred on it keeps lengths and areas within about 0.01%, and the city's UTM zone within 0.1% for lengths and 0.2% for areas, most at the zone's edges. Across a continent or the world, the property decides whether the numbers are right.

## 2. Projection families

Projections are grouped by the surface the Earth is projected onto, which sets the pattern of distortion and the shape of area each family suits.

### Cylindrical

The Earth is projected onto a cylinder. In the normal aspect, meridians and parallels are straight lines at right angles, and distortion is least along the equator, or along two standard parallels, and grows toward the poles. A transverse cylinder touches a meridian instead and suits areas long from north to south; an oblique one follows any other great circle.

| Projection | Property | Use | Code |
| --- | --- | --- | --- |
| Mercator | conformal | navigation, since a line of constant bearing is straight; areas grow 1.33 times at 30°, 2 times at 45° and 4 times at 60° | EPSG:3395 |
| Web Mercator | nearly conformal | web map tiles only | EPSG:3857 |
| Transverse Mercator | conformal | areas long from north to south; the basis of UTM, of China's Gauss-Krüger zones and of many national grids | one per zone or grid |
| Oblique Mercator | conformal | areas long along an oblique line | one per area |
| Cylindrical equal-area | equal-area | areas near the equator, global grids | EPSG:6933, ESRI:54034 |
| Transverse cylindrical equal-area | equal-area | areas long from north to south | one per area |
| Equirectangular (Plate Carrée) | equidistant along meridians | the look of longitude–latitude data drawn as they are; not for measuring | EPSG:4087 |

UTM divides the world from 80°S to 84°N into 60 zones 6° wide, each a transverse Mercator; the zones around Norway and Svalbard are widened. Inside a zone, lengths are true to between −0.04% and +0.1%. The polar regions beyond take UPS, a polar stereographic: EPSG:5041 in the north and EPSG:5042 in the south.

### Conic

The Earth is projected onto a cone, usually cutting it along two standard parallels. Meridians are straight lines meeting at the cone's apex, parallels are concentric arcs, and distortion is least along and between the standard parallels. Conics suit mid-latitude areas wider from east to west: most countries and continents away from the tropics and the poles.

| Projection | Property | Use | Ready-made CRSs |
| --- | --- | --- | --- |
| Albers equal-area conic | equal-area | areas, and maps of quantities by area | NAD83 / Conus Albers (EPSG:5070), GDA2020 / Australian Albers (EPSG:9473), Africa (ESRI:102022), South America (ESRI:102033), Asia North (ESRI:102025) |
| Lambert conformal conic | conformal | aeronautical charts, weather maps and models, many national grids | LCC Europe (EPSG:3034), Asia (ESRI:102012) |
| Equidistant conic | equidistant along meridians and the standard parallels | general maps of mid-latitude regions | none in common use |

### Azimuthal

The Earth is projected onto a plane touching it at one point. Directions from that centre are true, and distortion grows in rings around it, so azimuthal projections suit polar regions and roughly round areas.

| Projection | Property | Use | Code |
| --- | --- | --- | --- |
| Stereographic | conformal | polar regions, as polar stereographic | Arctic: EPSG:3995, and NSIDC's sea ice grids EPSG:3413 (WGS 84) and EPSG:3411 (Hughes 1980, in older products); Antarctic: EPSG:3031, and NSIDC's EPSG:3976 and EPSG:3412 |
| Lambert azimuthal equal-area | equal-area | areas around a centre, polar grids, continents | EPSG:6931 (north), EPSG:6932 (south), LAEA Europe (EPSG:3035) |
| Azimuthal equidistant | distances and directions from the centre | ranges and routes from one place | centred on the place |
| Gnomonic | neither | great circles drawn straight, showing shortest routes | centred on the area |
| Orthographic | neither | the globe as seen from space | centred on the view |

### World projections

In pseudocylindrical projections parallels are straight but meridians curve toward the poles, spreading the world's distortion more evenly than a cylinder does; the Winkel tripel is built differently but serves the same maps.

| Projection | Property | Use | Code |
| --- | --- | --- | --- |
| Equal Earth | equal-area | world maps of quantities by area | EPSG:8857; centred on the Pacific, EPSG:8859 |
| Mollweide | equal-area | world maps of quantities, global data | ESRI:54009 |
| Sinusoidal | equal-area | MODIS land products; strongly sheared toward the map's edges | ESRI:54008, on WGS 84; MODIS's is on a sphere of radius 6,371,007.181 m and has no EPSG code |
| Robinson | compromise | general world maps | ESRI:54030 |
| Winkel tripel | compromise | general world maps, as National Geographic's since 1998 | ESRI:54042 |
| Natural Earth | compromise | general world maps | ESRI:54077 |

## 3. How to choose

1. The purpose picks the property. Areas, densities and maps of quantities by area need an equal-area projection, or measurement on the ellipsoid; directions and local shapes, such as of wind and currents, a conformal one. Distances over a small area are near enough true in a local zone; distances from one point need an azimuthal equidistant centred on it; distances over a large area hold in no projection, so they are measured on the ellipsoid instead. A general map takes a compromise or the local convention.
2. The area picks the family and its centre: a cylinder near the equator, or turned to follow an area long from north to south; a cone at mid-latitudes; a plane at the poles or around a point. The standard point or lines go through the area, and the central meridian through its middle.
3. The size of the area sets how much each weighs. In a small area the property hardly matters and conventions decide; over a continent or the world, the property decides.
4. Conventions: a map of one country, or data delivered to its users, follows the country's official CRS where it has one, such as the British National Grid (EPSG:27700), since its readers and its other data expect it. On a map to be published, the convention generally comes before the projection the theme would favour; in an analysis, the measurement comes first.
5. An analysis and its map can use different projections: measure in one that keeps what the measurement needs, then draw the result in one that suits the map.
6. A projected CRS is built on a datum, and it should be the data's own, such as ETRS89 in Europe, NAD83 in North America or CGCS2000 in China: changing the datum moves the coordinates.

## 4. Quick reference

| Area | Equal-area | Conformal | General map |
| --- | --- | --- | --- |
| The world | Equal Earth (EPSG:8857), Mollweide (ESRI:54009) | Mercator (EPSG:3395), for navigation only | Robinson (ESRI:54030), Winkel tripel (ESRI:54042) |
| Mid-latitudes, wider east to west | Albers equal-area conic | Lambert conformal conic | either |
| Near the equator, wider east to west | cylindrical equal-area | Mercator | Mercator |
| Longer north to south | transverse cylindrical equal-area | transverse Mercator | transverse Mercator |
| Along an oblique line | | oblique Mercator | oblique Mercator |
| Roughly round, or around a point | Lambert azimuthal equal-area | stereographic | azimuthal equidistant |
| A polar region | Lambert azimuthal equal-area (EPSG:6931, EPSG:6932) | polar stereographic (EPSG:3995 or EPSG:3413, EPSG:3031) | polar stereographic |
| A city or smaller | Lambert azimuthal equal-area centred on it; its UTM zone is within 0.2% | its UTM zone or national grid | its UTM zone or national grid |

## 5. Parameters

- Conic: the central meridian runs through the middle of the extent, and the two standard parallels lie one sixth of the latitude span inside its southern and northern edges, a rule of thumb that spreads the distortion evenly over the area. The latitude of origin only shifts the northings; the middle of the area will do. Each value is rounded to 0.5° or 1°, so the CRS is easy to name and reuse.
- Azimuthal: centred on the middle of the area, or on the point that distances are measured from.
- Transverse Mercator for an area of its own: the central meridian runs through the middle of the area.
- UTM: the zone is floor((longitude + 180) / 6) + 1, with 180° in zone 60, and its central meridian 6 × zone − 183; the widened zones around Norway and Svalbard are exceptions. On WGS 84 the code is EPSG:326 followed by the zone in two digits north of the equator, and EPSG:327 south of it.

## 6. Common mistakes

- Measuring in degrees, in EPSG:4326 or another geographic CRS. A degree of longitude is 111 km at the equator and 56 km at 60°, so areas and distances in degrees mean nothing.
- Taking areas from a raster in degrees by counting cells. Its cells shrink toward the poles, so each cell's area depends on its latitude.
- Web Mercator for anything but web tiles: its areas are a third too large at 30° and four times too large at 60°.
- One UTM or Gauss-Krüger zone stretched over a large area. Distortion grows fast outside the zone's band: China's provinces measured in a single UTM zone come out up to 13% too large.
- Reprojecting a raster to suit vector data. Reprojection resamples a raster and changes its values and cells; for zonal statistics and overlays, the vectors go to the raster's CRS instead.
- A projection centred away from an area across the 180° meridian, such as the Pacific, eastern Russia or Fiji, which splits the area in two. The central meridian goes inside the area, as in Equal Earth's Pacific version, EPSG:8859.
- Taking MODIS's sinusoidal grid for ESRI:54008, which is on WGS 84 rather than MODIS's sphere: at 30°N, points come out about 17 km off.
- Mixing datums. Coordinates move by about a metre or two between WGS 84 and modern regional datums such as ETRS89 and NAD83, and by tens to hundreds of metres for older ones such as NAD27.

