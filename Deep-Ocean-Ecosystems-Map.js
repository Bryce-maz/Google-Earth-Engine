// Module 5 Deep Ocean Ecosystem Mapping Assignment using the ETOPO1 dataset

var dataset = ee.Image('NOAA/NGDC/ETOPO1');
// Import dataset

var bedrock = dataset.select('bedrock');
// Selected bedrock band

print('ETOPO1 dataset', dataset);
print('Bedrock band', bedrock);
// Viewing imported dataset and selected band for confirmation


var bathymetry = {
  min: -11000,
  max: 0,
  palette: ['080345', '225ea8', '41b6c4', 'D0F5BC']
};
// Visualization of bathymetry layer

Map.addLayer(bedrock, bathymetry);
// Adding base layers

var hadal = bedrock
  .lt(-6000)
  .selfMask();
// Creation of hadal layer, deeper than 6000m
  
var abyssal = bedrock
  .gt(-6000)
  .and(bedrock.lt(-3000))
  .selfMask();
// Creation of abyssal layer, between 6000 and 3000m
  
var continentalSlopes = bedrock
  .gt(-3000)
  .and(bedrock.lt(-250))
  .selfMask();
// Creation of continental slopes layer, between 3000 and 250m
  
var terrain = ee.Terrain.products(bedrock);
var slope = terrain.select('slope');
// Calculate slope

print('Seabed slope', slope);
// Check slope layer

var canyons = bedrock
  .lt(-200)
  .and(slope.gt(6))
  .selfMask();
// Creation of submarine canyon layer, deeper than 200m and with a slope of 6 degrees

Map.addLayer(continentalSlopes, {palette: ['41b6c4']}, 'Continental and island slopes between 250 and 3000m');

Map.addLayer(abyssal, {palette: ['225ea8']}, 'Abyssal plains between 3000 and 6000m');

Map.addLayer(hadal, {palette: ['080345']}, 'Hadal trenches and troughs deeper than 6000m');

Map.addLayer(canyons, {palette: ['D0F5BC']}, 'Submarine canyons deeper than 200m');
// Adding each depth layer to map

var hydrothermalVents = ee.FeatureCollection(
  'projects/mb5370-module-5-514304/assets/Global_2020_HydrothermalVents_InterRidgeVentsDatabase'
);

print('Hydrothermal vent fields', hydrothermalVents);
print('Number of vent fields', hydrothermalVents.size());
// Adding additional vector dataset to map
// Hydrothermal vent data taken from https://rmi-data.sprep.org/resource/hydrothermal-vents-gis-data-interridge-global-database-active-submarine-hydrothermal-vent

Map.addLayer(hydrothermalVents, {color: 'BA2929'}, 'Hydrothermal vent fields');
// Adding the new dataset to the map
