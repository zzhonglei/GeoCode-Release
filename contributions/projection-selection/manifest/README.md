# Projection Selection

Gives GeoAgent the knowledge and conventions for choosing a projected coordinate system: how to choose anywhere in the world, and the conventions of China, Japan, the United States, Canada, Europe and Australia.

## What GeoAgent can do with it

- When a task measures areas, lengths or distances or makes a map, GeoAgent chooses a projection and parameters that suit the purpose and the area, instead of falling back on longitude and latitude, Web Mercator or a single UTM zone, so the results do not come out quietly wrong.
- GeoAgent recognizes the coordinate system that data come in, including China's Gauss-Krüger zones and zone numbers, the offset coordinates of Chinese web maps, and the common grids and data products of each region.
- For maps of China, GeoAgent follows the usual projections of landscape and portrait maps and the convention of the South China Sea islands inset.

![The same circles on the ground in three projections](overview.png)

## Contents

| Part                                            | Contents                                                                                                                 |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| General                                         | Distortion, families of projections, how to choose, a quick reference, parameters, common mistakes                       |
| China                                           | CGCS2000, Gauss-Krüger zones and their EPSG codes, projections for national, provincial and city maps, world maps made in China |
| Japan, United States, Canada, Europe, Australia | Datums, grids and EPSG codes, the coordinate systems of common data, common mistakes                                     |

The EPSG codes and projection parameters were checked with PROJ.
