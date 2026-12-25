# Elmalı Drive · Road network and navigation

**Joint project by [Beril Akoğuz](https://github.com/berilakoguz) and [Emre Yel](https://github.com/EmreYel141202).**

An Unreal Engine C++ driving prototype with Python map processing, offline routing and a road connectivity validator for Elmalı, Türkiye.

[View the route highlighted in the portfolio](../../images/elmali-route.png) · The path follows 190 segments from the Topdağ area to the hospital.

## Check the road graph without Unreal Engine

```sh
python Tools/check_routes.py
```

The checker uses Python’s standard library. It walks turn instructions for **11,460 road segments** and **9 destinations**, checking continuity, route cycles and terminal distance. For each destination, 11,220 segments have a route and 240 are disconnected. The exported graph totals 165.24 km of modeled segments.

## Inspect the implementation

| Layer | Code |
| --- | --- |
| Geographic data and terrain | [geo.py](Tools/geo.py) |
| Offline navigation tables | [nav.py](Tools/nav.py) |
| Navigation HUD and road recovery | [ElmaliDrive.cpp](Source/Elmali/ElmaliDrive.cpp) |
| Early editor driving experiment | [elmali_slx.py](prototype/elmali_slx.py) |

The C++ module targets Unreal Engine 5.7 with Chaos Vehicles. This source edition includes project code, processed map data and tooling. It excludes the game package, engine binaries, vehicle template assets and cooked levels. Opening the full driving scene requires the matching Unreal content.

## Data credits

Road data © OpenStreetMap contributors, ODbL 1.0. The derived map data and exported navigation tables retain those terms. Additional building footprints come from Microsoft Global ML Building Footprints under [CDLA-Permissive-2.0](SourceData/CDLA-Permissive-2.0.txt). Terrain data © Mapzen. See [source notes and attribution](KAYNAKLAR.txt) for the full project's sources and references.
