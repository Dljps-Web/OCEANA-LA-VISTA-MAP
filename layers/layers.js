var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_texts_1 = new ol.format.GeoJSON();
var features_texts_1 = format_texts_1.readFeatures(json_texts_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_texts_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_texts_1.addFeatures(features_texts_1);
cluster_texts_1 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_texts_1
});
var lyr_texts_1 = new ol.layer.Vector({
                declutter: false,
                source:cluster_texts_1, 
                style: style_texts_1,
                popuplayertitle: 'texts',
                interactive: true,
                title: 'texts'
            });
var format_PLSLOLSDPcopy_2 = new ol.format.GeoJSON();
var features_PLSLOLSDPcopy_2 = format_PLSLOLSDPcopy_2.readFeatures(json_PLSLOLSDPcopy_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PLSLOLSDPcopy_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PLSLOLSDPcopy_2.addFeatures(features_PLSLOLSDPcopy_2);
var lyr_PLSLOLSDPcopy_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PLSLOLSDPcopy_2, 
                style: style_PLSLOLSDPcopy_2,
                popuplayertitle: 'PL-SL-OLSDP copy',
                interactive: false,
                title: '<img src="styles/legend/PLSLOLSDPcopy_2.png" /> PL-SL-OLSDP copy'
            });
var format_PLSLOLSDP_3 = new ol.format.GeoJSON();
var features_PLSLOLSDP_3 = format_PLSLOLSDP_3.readFeatures(json_PLSLOLSDP_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PLSLOLSDP_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PLSLOLSDP_3.addFeatures(features_PLSLOLSDP_3);
var lyr_PLSLOLSDP_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PLSLOLSDP_3, 
                style: style_PLSLOLSDP_3,
                popuplayertitle: 'PL-SL-OLSDP',
                interactive: true,
                title: '<img src="styles/legend/PLSLOLSDP_3.png" /> PL-SL-OLSDP'
            });
var format_PLSDPBDRYcopy_4 = new ol.format.GeoJSON();
var features_PLSDPBDRYcopy_4 = format_PLSDPBDRYcopy_4.readFeatures(json_PLSDPBDRYcopy_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PLSDPBDRYcopy_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PLSDPBDRYcopy_4.addFeatures(features_PLSDPBDRYcopy_4);
var lyr_PLSDPBDRYcopy_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PLSDPBDRYcopy_4, 
                style: style_PLSDPBDRYcopy_4,
                popuplayertitle: 'PL-SDP-BDRY copy',
                interactive: false,
                title: '<img src="styles/legend/PLSDPBDRYcopy_4.png" /> PL-SDP-BDRY copy'
            });
var format_PLSDPBDRY_5 = new ol.format.GeoJSON();
var features_PLSDPBDRY_5 = format_PLSDPBDRY_5.readFeatures(json_PLSDPBDRY_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PLSDPBDRY_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PLSDPBDRY_5.addFeatures(features_PLSDPBDRY_5);
var lyr_PLSDPBDRY_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PLSDPBDRY_5, 
                style: style_PLSDPBDRY_5,
                popuplayertitle: 'PL-SDP-BDRY',
                interactive: true,
                title: '<img src="styles/legend/PLSDPBDRY_5.png" /> PL-SDP-BDRY'
            });
var group_OCEANALAVISTASITEDEVELOPMENTPLAN = new ol.layer.Group({
                                layers: [lyr_texts_1,lyr_PLSLOLSDPcopy_2,lyr_PLSLOLSDP_3,lyr_PLSDPBDRYcopy_4,lyr_PLSDPBDRY_5,],
                                fold: 'open',
                                title: 'OCEANA LAVISTA SITE DEVELOPMENT PLAN'});

lyr_OpenStreetMap_0.setVisible(true);lyr_texts_1.setVisible(true);lyr_PLSLOLSDPcopy_2.setVisible(true);lyr_PLSLOLSDP_3.setVisible(true);lyr_PLSDPBDRYcopy_4.setVisible(true);lyr_PLSDPBDRY_5.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,group_OCEANALAVISTASITEDEVELOPMENTPLAN];
lyr_texts_1.set('fieldAliases', {'fid': 'fid', 'handle': 'handle', 'block': 'block', 'etype': 'etype', 'space': 'space', 'layer': 'layer', 'olinetype': 'olinetype', 'linetype': 'linetype', 'color': 'color', 'ocolor': 'ocolor', 'color24': 'color24', 'transparency': 'transparency', 'lweight': 'lweight', 'linewidth': 'linewidth', 'ltscale': 'ltscale', 'visible': 'visible', 'thickness': 'thickness', 'ext': 'ext', 'height': 'height', 'text': 'text', 'angle': 'angle', 'widthscale': 'widthscale', 'oblique': 'oblique', 'style': 'style', 'textgen': 'textgen', 'alignh': 'alignh', 'alignv': 'alignv', 'interlin': 'interlin', });
lyr_PLSLOLSDPcopy_2.set('fieldAliases', {'PL-SL-OLSD': 'PL-SL-OLSD', });
lyr_PLSLOLSDP_3.set('fieldAliases', {'PL-SL-OLSD': 'PL-SL-OLSD', });
lyr_PLSDPBDRYcopy_4.set('fieldAliases', {'PL-SDP-BDR': 'PL-SDP-BDR', });
lyr_PLSDPBDRY_5.set('fieldAliases', {'PL-SDP-BDR': 'PL-SDP-BDR', });
lyr_texts_1.set('fieldImages', {'fid': '', 'handle': '', 'block': '', 'etype': '', 'space': '', 'layer': '', 'olinetype': '', 'linetype': '', 'color': '', 'ocolor': '', 'color24': '', 'transparency': '', 'lweight': '', 'linewidth': '', 'ltscale': '', 'visible': '', 'thickness': '', 'ext': '', 'height': '', 'text': '', 'angle': '', 'widthscale': '', 'oblique': '', 'style': '', 'textgen': '', 'alignh': '', 'alignv': '', 'interlin': '', });
lyr_PLSLOLSDPcopy_2.set('fieldImages', {'PL-SL-OLSD': 'TextEdit', });
lyr_PLSLOLSDP_3.set('fieldImages', {'PL-SL-OLSD': 'TextEdit', });
lyr_PLSDPBDRYcopy_4.set('fieldImages', {'PL-SDP-BDR': 'TextEdit', });
lyr_PLSDPBDRY_5.set('fieldImages', {'PL-SDP-BDR': 'TextEdit', });
lyr_texts_1.set('fieldLabels', {'fid': 'inline label - always visible', 'handle': 'inline label - always visible', 'block': 'inline label - always visible', 'etype': 'inline label - always visible', 'space': 'inline label - always visible', 'layer': 'inline label - always visible', 'olinetype': 'inline label - always visible', 'linetype': 'inline label - always visible', 'color': 'inline label - always visible', 'ocolor': 'inline label - always visible', 'color24': 'inline label - always visible', 'transparency': 'inline label - always visible', 'lweight': 'inline label - always visible', 'linewidth': 'inline label - always visible', 'ltscale': 'inline label - always visible', 'visible': 'inline label - always visible', 'thickness': 'inline label - always visible', 'ext': 'inline label - always visible', 'height': 'inline label - always visible', 'text': 'inline label - always visible', 'angle': 'inline label - always visible', 'widthscale': 'inline label - always visible', 'oblique': 'inline label - always visible', 'style': 'inline label - always visible', 'textgen': 'inline label - always visible', 'alignh': 'inline label - always visible', 'alignv': 'inline label - always visible', 'interlin': 'inline label - always visible', });
lyr_PLSLOLSDPcopy_2.set('fieldLabels', {'PL-SL-OLSD': 'inline label - visible with data', });
lyr_PLSLOLSDP_3.set('fieldLabels', {'PL-SL-OLSD': 'inline label - always visible', });
lyr_PLSDPBDRYcopy_4.set('fieldLabels', {'PL-SDP-BDR': 'inline label - visible with data', });
lyr_PLSDPBDRY_5.set('fieldLabels', {'PL-SDP-BDR': 'inline label - always visible', });
lyr_PLSDPBDRY_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});