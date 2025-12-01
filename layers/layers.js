var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_IndianColonialEraLibraries_1 = new ol.format.GeoJSON();
var features_IndianColonialEraLibraries_1 = format_IndianColonialEraLibraries_1.readFeatures(json_IndianColonialEraLibraries_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IndianColonialEraLibraries_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IndianColonialEraLibraries_1.addFeatures(features_IndianColonialEraLibraries_1);
var lyr_IndianColonialEraLibraries_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IndianColonialEraLibraries_1, 
                style: style_IndianColonialEraLibraries_1,
                popuplayertitle: 'Indian Colonial Era Libraries',
                interactive: true,
                title: '<img src="styles/legend/IndianColonialEraLibraries_1.png" /> Indian Colonial Era Libraries'
            });

lyr_OSMStandard_0.setVisible(true);lyr_IndianColonialEraLibraries_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_IndianColonialEraLibraries_1];
lyr_IndianColonialEraLibraries_1.set('fieldAliases', {'id': 'id', 'Indian Lib': 'Indian Lib', });
lyr_IndianColonialEraLibraries_1.set('fieldImages', {'id': '', 'Indian Lib': '', });
lyr_IndianColonialEraLibraries_1.set('fieldLabels', {'id': 'no label', 'Indian Lib': 'no label', });
lyr_IndianColonialEraLibraries_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});