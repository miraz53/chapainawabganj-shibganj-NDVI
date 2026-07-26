/**
 * @title High-Resolution NDVI Extraction Pipeline
 * @location Chapainawabganj & Shibganj Municipalities, Bangladesh
 * @sensor Sentinel-2 (ESA) 10-Meter Spatial Resolution
 * @timeline Winter/Dry Season Window (Nov 1, 2025 - Mar 31, 2026)
 */

// Define the Area of Interest using your Google Earth Engine Asset pathway
var roi = ee.FeatureCollection('projects/disco-glow-455905-b8/assets/Shibganj_ward_boundary');

// Sentinel-2 Cloud Masking Function
function maskS2clouds(image) {
  var qa = image.select('QA60');
  var cloudBitMask = 1 << 10;
  var cirrusBitMask = 1 << 11;
  var mask = qa.bitwiseAnd(cloudBitMask).eq(0).and(qa.bitwiseAnd(cirrusBitMask).eq(0));
  return image.updateMask(mask).divide(10000); 
}

// Image Collection Filtering & Reduction
var dataset = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
                  .filterDate('2025-11-01', '2026-03-31') 
                  .filterBounds(roi)
                  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 10)) 
                  .map(maskS2clouds);

var finalImage = dataset.median().clip(roi);

// Calculate NDVI (B8 = NIR, B4 = Red)
var ndvi = finalImage.normalizedDifference(['B8', 'B4']).rename('NDVI');

// View Layout Configurations
Map.centerObject(roi, 13); 
var ndviPalette = ['#d7191c', '#fdae61', '#ffffbf', '#a6d96a', '#1a9641'];
Map.addLayer(ndvi, {min: 0, max: 0.8, palette: ndviPalette}, '10m Surface Sponginess NDVI');

// Export Configuration to Google Drive Folder
Export.image.toDrive({
  image: ndvi,
  description: 'Municipal_10m_NDVI_Output',
  folder: 'Sponginess of Chapainawabganj and Shibganj Municipality', 
  scale: 10, 
  region: roi,
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF'
});
