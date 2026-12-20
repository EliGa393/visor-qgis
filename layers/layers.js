var wms_layers = [];

var format_ComunidadesAutnomas_0 = new ol.format.GeoJSON();
var features_ComunidadesAutnomas_0 = format_ComunidadesAutnomas_0.readFeatures(json_ComunidadesAutnomas_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ComunidadesAutnomas_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ComunidadesAutnomas_0.addFeatures(features_ComunidadesAutnomas_0);
var lyr_ComunidadesAutnomas_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ComunidadesAutnomas_0, 
                style: style_ComunidadesAutnomas_0,
                popuplayertitle: 'Comunidades Autónomas',
                interactive: true,
                title: '<img src="styles/legend/ComunidadesAutnomas_0.png" /> Comunidades Autónomas'
            });
var format_ParquesNacionales_1 = new ol.format.GeoJSON();
var features_ParquesNacionales_1 = format_ParquesNacionales_1.readFeatures(json_ParquesNacionales_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ParquesNacionales_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ParquesNacionales_1.addFeatures(features_ParquesNacionales_1);
var lyr_ParquesNacionales_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ParquesNacionales_1, 
                style: style_ParquesNacionales_1,
                popuplayertitle: 'Parques Nacionales',
                interactive: true,
                title: '<img src="styles/legend/ParquesNacionales_1.png" /> Parques Nacionales'
            });
var format_Ros_2 = new ol.format.GeoJSON();
var features_Ros_2 = format_Ros_2.readFeatures(json_Ros_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ros_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ros_2.addFeatures(features_Ros_2);
var lyr_Ros_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ros_2, 
                style: style_Ros_2,
                popuplayertitle: 'Ríos',
                interactive: true,
                title: '<img src="styles/legend/Ros_2.png" /> Ríos'
            });
var group_COPIA = new ol.layer.Group({
                                layers: [lyr_ComunidadesAutnomas_0,lyr_ParquesNacionales_1,lyr_Ros_2,],
                                fold: 'open',
                                title: 'COPIA'});
var group_ORIGINALES = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'ORIGINALES'});

lyr_ComunidadesAutnomas_0.setVisible(true);lyr_ParquesNacionales_1.setVisible(true);lyr_Ros_2.setVisible(true);
var layersList = [group_COPIA];
lyr_ComunidadesAutnomas_0.set('fieldAliases', {'ID': 'ID', 'TIPO_0101': 'TIPO_0101', 'CODIGO_INE': 'CODIGO_INE', 'ETIQUETA': 'ETIQUETA', 'COD_INE': 'COD_INE', 'TOT_FOR': 'TOT_FOR', 'ARB': 'ARB', 'NO_ARB': 'NO_ARB', 'AREA': 'Área (Hectáreas)', });
lyr_ParquesNacionales_1.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Declaracio': 'Declaracio', 'Reclasific': 'Reclasific', 'Ampliacion': 'Ampliacion', 'Fecha de d': 'Fecha de d', 'Modificaci': 'Modificaci', });
lyr_Ros_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Texto': 'Texto', 'Longitud': 'Longitud', 'Categoria': 'Categoria', 'Imagen': 'Imagen', 'Shape_Leng': 'Shape_Leng', });
lyr_ComunidadesAutnomas_0.set('fieldImages', {'ID': 'TextEdit', 'TIPO_0101': 'TextEdit', 'CODIGO_INE': 'TextEdit', 'ETIQUETA': 'TextEdit', 'COD_INE': 'Range', 'TOT_FOR': 'Hidden', 'ARB': 'Hidden', 'NO_ARB': 'Hidden', 'AREA': 'TextEdit', });
lyr_ParquesNacionales_1.set('fieldImages', {'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'Declaracio': '', 'Reclasific': '', 'Ampliacion': '', 'Fecha de d': '', 'Modificaci': '', });
lyr_Ros_2.set('fieldImages', {'OBJECTID': 'Hidden', 'Texto': 'TextEdit', 'Longitud': 'Range', 'Categoria': 'TextEdit', 'Imagen': 'ExternalResource', 'Shape_Leng': 'TextEdit', });
lyr_ComunidadesAutnomas_0.set('fieldLabels', {'ID': 'no label', 'TIPO_0101': 'no label', 'CODIGO_INE': 'no label', 'ETIQUETA': 'no label', 'COD_INE': 'no label', 'AREA': 'no label', });
lyr_ParquesNacionales_1.set('fieldLabels', {'Name': 'inline label - always visible', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'Declaracio': 'no label', 'Reclasific': 'no label', 'Ampliacion': 'no label', 'Fecha de d': 'no label', 'Modificaci': 'no label', });
lyr_Ros_2.set('fieldLabels', {'Texto': 'no label', 'Longitud': 'no label', 'Categoria': 'no label', 'Imagen': 'no label', 'Shape_Leng': 'no label', });
lyr_Ros_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});