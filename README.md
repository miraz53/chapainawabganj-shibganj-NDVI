# 10m NDVI Pipeline for Chapainawabganj and Shibganj Municipalities

This repository contains the cloud-computing workflow and functional codebase used to extract high-resolution **10-meter Normalized Difference Vegetation Index (NDVI)** datasets for Chapainawabganj and Shibganj Municipalities, Bangladesh. This pipeline acts as a primary index to map surface permeability, green infrastructure distribution, and urban "sponginess".

## Technical Specifications
* **Data Source:** European Space Agency (ESA) Sentinel-2 (Level-2A Bottom-of-Atmosphere Reflectance)
* **Spatial Resolution:** 10 Meters (Native pixel alignment of Band 4 and Band 8)
* **Temporal Window:** November 1, 2025 – March 31, 2026 (Optimal clear dry-winter window)
* **Output Coordinate Reference System:** WGS 84 / UTM Zone 45N (EPSG:32645)

## Repository Architecture
* `src/ndvi_pipeline.js`: Complete JavaScript engine script ready to execute in the Google Earth Engine console workspace.

## Algorithmic Workflow
1. **Cloud Exclusion:** Scans the Sentinel-2 `QA60` metadata band to clear out cirrus and opaque cloud features via bitwise masking logic.
2. **Median Composition:** Compiles multiple cloud-cleared satellite scenes captured across the 5-month window into a single gap-free raster layout.
3. **Index Execution:** Computes the localized greenness array using the standard normalized difference equation:
   $$\text{NDVI} = \frac{\text{Band 8 (NIR)} - \text{Band 4 (Red)}}{\text{Band 8 (NIR)} + \text{Band 4 (Red)}}$$
4. **Data Export:** Clips the final computed index array to user boundaries and exports an analysis-ready GeoTIFF file directly to Google Drive.

## How to Execute and Reproduce
1. Copy the code from `src/ndvi_pipeline.js`.
2. Go to the [Google Earth Engine Code Editor](https://google.com).
3. Paste the code into the center editor canvas.
4. On **Line 11**, replace the Asset path ID string with your target municipal or ward feature collection asset.
5. Click **Run**, navigate to the **Tasks** panel on the top right, and click the blue **Run** button to launch the download process.
## Final Cartographic Map Layouts

### Chapainawabganj Municipality NDVI Map
![Chapainawabganj NDVI Map](chapainawabganj_ndvi.png)

### Shibganj Municipality NDVI Map
![Shibganj NDVI Map](shibganj_ndvi.png)

***
