var wms_layers = [];

var format_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0 = new ol.format.GeoJSON();
var features_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0 = format_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0.readFeatures(json_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0.addFeatures(features_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0);
var lyr_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0, 
                style: style_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0,
                popuplayertitle: 'Limbazu_novada_teritorija — administrativas_teritorijas_202',
                interactive: false,
                title: '<img src="styles/legend/Limbazu_novada_teritorijaadministrativas_teritorijas_202_0.png" /> Limbazu_novada_teritorija — administrativas_teritorijas_202'
            });
var format_Valstsautocei_1 = new ol.format.GeoJSON();
var features_Valstsautocei_1 = format_Valstsautocei_1.readFeatures(json_Valstsautocei_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Valstsautocei_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Valstsautocei_1.addFeatures(features_Valstsautocei_1);
var lyr_Valstsautocei_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Valstsautocei_1, 
                style: style_Valstsautocei_1,
                popuplayertitle: 'Valsts autoceļi',
                interactive: true,
    title: 'Valsts autoceļi<br />\
    <img src="styles/legend/Valstsautocei_1_0.png" /> Valsts galvenie autoceļi (A)<br />\
    <img src="styles/legend/Valstsautocei_1_1.png" /> Valsts reģionālie autoceļi (P)<br />\
    <img src="styles/legend/Valstsautocei_1_2.png" /> Valsts vietējie autoceļi (V)<br />\
    <img src="styles/legend/Valstsautocei_1_3.png" /> <br />' });
var format_Pilstas_2 = new ol.format.GeoJSON();
var features_Pilstas_2 = format_Pilstas_2.readFeatures(json_Pilstas_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pilstas_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pilstas_2.addFeatures(features_Pilstas_2);
var lyr_Pilstas_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pilstas_2, 
                style: style_Pilstas_2,
                popuplayertitle: 'Pilsētas',
                interactive: true,
                title: '<img src="styles/legend/Pilstas_2.png" /> Pilsētas'
            });
var format_Ciemi_3 = new ol.format.GeoJSON();
var features_Ciemi_3 = format_Ciemi_3.readFeatures(json_Ciemi_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ciemi_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ciemi_3.addFeatures(features_Ciemi_3);
var lyr_Ciemi_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ciemi_3, 
                style: style_Ciemi_3,
                popuplayertitle: 'Ciemi',
                interactive: true,
                title: '<img src="styles/legend/Ciemi_3.png" /> Ciemi'
            });

lyr_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0.setVisible(true);lyr_Valstsautocei_1.setVisible(true);lyr_Pilstas_2.setVisible(true);lyr_Ciemi_3.setVisible(true);
var layersList = [lyr_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0,lyr_Valstsautocei_1,lyr_Pilstas_2,lyr_Ciemi_3];
lyr_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0.set('fieldAliases', {'fid': 'fid', 'VEIDS': 'VEIDS', 'NOSAUKUMS': 'NOSAUKUMS', 'LABEL': 'LABEL', });
lyr_Valstsautocei_1.set('fieldAliases', {'fid': 'fid', 'KODS': 'KODS', 'TIPS_CD': 'TIPS_CD', 'NOSAUKUMS': 'NOSAUKUMS', 'VKUR_CD': 'VKUR_CD', 'VKUR_TIPS': 'VKUR_TIPS', 'APSTIPR': 'APSTIPR', 'APST_PAK': 'APST_PAK', 'STATUSS': 'STATUSS', 'SORT_NOS': 'SORT_NOS', 'DAT_SAK': 'DAT_SAK', 'DAT_MOD': 'DAT_MOD', 'DAT_BEIG': 'DAT_BEIG', 'ATRIB': 'ATRIB', });
lyr_Pilstas_2.set('fieldAliases', {'fid': 'fid', 'KODS': 'KODS', 'TIPS_CD': 'TIPS_CD', 'NOSAUKUMS': 'NOSAUKUMS', 'VKUR_CD': 'VKUR_CD', 'VKUR_TIPS': 'VKUR_TIPS', 'APSTIPR': 'APSTIPR', 'APST_PAK': 'APST_PAK', 'STATUSS': 'STATUSS', 'SORT_NOS': 'SORT_NOS', 'DAT_SAK': 'DAT_SAK', 'DAT_MOD': 'DAT_MOD', 'DAT_BEIG': 'DAT_BEIG', 'ATRIB': 'ATRIB', 'STD': 'STD', 'Platiba_km2': 'Platiba_km2', });
lyr_Ciemi_3.set('fieldAliases', {'fid': 'fid', 'KODS': 'KODS', 'TIPS_CD': 'TIPS_CD', 'NOSAUKUMS': 'NOSAUKUMS', 'VKUR_CD': 'VKUR_CD', 'VKUR_TIPS': 'VKUR_TIPS', 'APSTIPR': 'APSTIPR', 'APST_PAK': 'APST_PAK', 'STATUSS': 'STATUSS', 'SORT_NOS': 'SORT_NOS', 'DAT_SAK': 'DAT_SAK', 'DAT_MOD': 'DAT_MOD', 'DAT_BEIG': 'DAT_BEIG', 'ATRIB': 'ATRIB', 'STD': 'STD', });
lyr_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0.set('fieldImages', {'fid': 'TextEdit', 'VEIDS': 'TextEdit', 'NOSAUKUMS': 'TextEdit', 'LABEL': 'TextEdit', });
lyr_Valstsautocei_1.set('fieldImages', {'fid': 'TextEdit', 'KODS': 'TextEdit', 'TIPS_CD': 'Range', 'NOSAUKUMS': 'TextEdit', 'VKUR_CD': 'TextEdit', 'VKUR_TIPS': 'Range', 'APSTIPR': 'TextEdit', 'APST_PAK': 'Range', 'STATUSS': 'TextEdit', 'SORT_NOS': 'TextEdit', 'DAT_SAK': 'TextEdit', 'DAT_MOD': 'TextEdit', 'DAT_BEIG': 'TextEdit', 'ATRIB': 'TextEdit', });
lyr_Pilstas_2.set('fieldImages', {'fid': 'TextEdit', 'KODS': 'TextEdit', 'TIPS_CD': 'Range', 'NOSAUKUMS': 'TextEdit', 'VKUR_CD': 'TextEdit', 'VKUR_TIPS': 'Range', 'APSTIPR': 'TextEdit', 'APST_PAK': 'Range', 'STATUSS': 'TextEdit', 'SORT_NOS': 'TextEdit', 'DAT_SAK': 'TextEdit', 'DAT_MOD': 'TextEdit', 'DAT_BEIG': 'TextEdit', 'ATRIB': 'TextEdit', 'STD': 'TextEdit', 'Platiba_km2': 'TextEdit', });
lyr_Ciemi_3.set('fieldImages', {'fid': 'TextEdit', 'KODS': 'TextEdit', 'TIPS_CD': 'Range', 'NOSAUKUMS': 'TextEdit', 'VKUR_CD': 'TextEdit', 'VKUR_TIPS': 'Range', 'APSTIPR': 'TextEdit', 'APST_PAK': 'Range', 'STATUSS': 'TextEdit', 'SORT_NOS': 'TextEdit', 'DAT_SAK': 'TextEdit', 'DAT_MOD': 'TextEdit', 'DAT_BEIG': 'TextEdit', 'ATRIB': 'TextEdit', 'STD': 'TextEdit', });
lyr_Limbazu_novada_teritorijaadministrativas_teritorijas_202_0.set('fieldLabels', {'fid': 'no label', 'VEIDS': 'no label', 'NOSAUKUMS': 'no label', 'LABEL': 'no label', });
lyr_Valstsautocei_1.set('fieldLabels', {'fid': 'hidden field', 'KODS': 'hidden field', 'TIPS_CD': 'hidden field', 'NOSAUKUMS': 'inline label - visible with data', 'VKUR_CD': 'hidden field', 'VKUR_TIPS': 'hidden field', 'APSTIPR': 'hidden field', 'APST_PAK': 'hidden field', 'STATUSS': 'hidden field', 'SORT_NOS': 'hidden field', 'DAT_SAK': 'hidden field', 'DAT_MOD': 'hidden field', 'DAT_BEIG': 'hidden field', 'ATRIB': 'hidden field', });
lyr_Pilstas_2.set('fieldLabels', {'fid': 'hidden field', 'KODS': 'hidden field', 'TIPS_CD': 'hidden field', 'NOSAUKUMS': 'inline label - visible with data', 'VKUR_CD': 'hidden field', 'VKUR_TIPS': 'hidden field', 'APSTIPR': 'hidden field', 'APST_PAK': 'hidden field', 'STATUSS': 'hidden field', 'SORT_NOS': 'hidden field', 'DAT_SAK': 'hidden field', 'DAT_MOD': 'hidden field', 'DAT_BEIG': 'hidden field', 'ATRIB': 'hidden field', 'STD': 'hidden field', 'Platiba_km2': 'hidden field', });
lyr_Ciemi_3.set('fieldLabels', {'fid': 'hidden field', 'KODS': 'hidden field', 'TIPS_CD': 'hidden field', 'NOSAUKUMS': 'inline label - visible with data', 'VKUR_CD': 'hidden field', 'VKUR_TIPS': 'hidden field', 'APSTIPR': 'hidden field', 'APST_PAK': 'hidden field', 'STATUSS': 'hidden field', 'SORT_NOS': 'hidden field', 'DAT_SAK': 'hidden field', 'DAT_MOD': 'hidden field', 'DAT_BEIG': 'hidden field', 'ATRIB': 'hidden field', 'STD': 'hidden field', });
lyr_Ciemi_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});