var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_STREAM_1 = new ol.format.GeoJSON();
var features_STREAM_1 = format_STREAM_1.readFeatures(json_STREAM_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_STREAM_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_STREAM_1.addFeatures(features_STREAM_1);
var lyr_STREAM_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_STREAM_1, 
                style: style_STREAM_1,
                popuplayertitle: 'STREAM',
                interactive: false,
                title: '<img src="styles/legend/STREAM_1.png" /> STREAM'
            });
var format_MAINSTREAM_2 = new ol.format.GeoJSON();
var features_MAINSTREAM_2 = format_MAINSTREAM_2.readFeatures(json_MAINSTREAM_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MAINSTREAM_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MAINSTREAM_2.addFeatures(features_MAINSTREAM_2);
var lyr_MAINSTREAM_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MAINSTREAM_2, 
                style: style_MAINSTREAM_2,
                popuplayertitle: 'MAIN STREAM',
                interactive: false,
                title: '<img src="styles/legend/MAINSTREAM_2.png" /> MAIN STREAM'
            });
var format_P_Water_L100up_3 = new ol.format.GeoJSON();
var features_P_Water_L100up_3 = format_P_Water_L100up_3.readFeatures(json_P_Water_L100up_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_P_Water_L100up_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_P_Water_L100up_3.addFeatures(features_P_Water_L100up_3);
var lyr_P_Water_L100up_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_P_Water_L100up_3, 
                style: style_P_Water_L100up_3,
                popuplayertitle: 'P_Water_L(100up)',
                interactive: false,
                title: '<img src="styles/legend/P_Water_L100up_3.png" /> P_Water_L(100up)'
            });
var format_TAM_PING_4 = new ol.format.GeoJSON();
var features_TAM_PING_4 = format_TAM_PING_4.readFeatures(json_TAM_PING_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TAM_PING_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TAM_PING_4.addFeatures(features_TAM_PING_4);
var lyr_TAM_PING_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TAM_PING_4, 
                style: style_TAM_PING_4,
                popuplayertitle: 'TAM_PING',
                interactive: true,
                title: '<img src="styles/legend/TAM_PING_4.png" /> TAM_PING'
            });
var format_AMP_PING_5 = new ol.format.GeoJSON();
var features_AMP_PING_5 = format_AMP_PING_5.readFeatures(json_AMP_PING_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AMP_PING_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AMP_PING_5.addFeatures(features_AMP_PING_5);
var lyr_AMP_PING_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AMP_PING_5, 
                style: style_AMP_PING_5,
                popuplayertitle: 'AMP_PING',
                interactive: false,
                title: '<img src="styles/legend/AMP_PING_5.png" /> AMP_PING'
            });
var format_MainBasin_ping_6 = new ol.format.GeoJSON();
var features_MainBasin_ping_6 = format_MainBasin_ping_6.readFeatures(json_MainBasin_ping_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MainBasin_ping_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MainBasin_ping_6.addFeatures(features_MainBasin_ping_6);
var lyr_MainBasin_ping_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MainBasin_ping_6, 
                style: style_MainBasin_ping_6,
                popuplayertitle: 'MainBasin_ping',
                interactive: false,
                title: '<img src="styles/legend/MainBasin_ping_6.png" /> MainBasin_ping'
            });
var format_WATERR_7 = new ol.format.GeoJSON();
var features_WATERR_7 = format_WATERR_7.readFeatures(json_WATERR_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WATERR_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WATERR_7.addFeatures(features_WATERR_7);
cluster_WATERR_7 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_WATERR_7
});
var lyr_WATERR_7 = new ol.layer.Vector({
                declutter: false,
                source:cluster_WATERR_7, 
                style: style_WATERR_7,
                popuplayertitle: 'WATER R',
                interactive: true,
                title: '<img src="styles/legend/WATERR_7.png" /> WATER R'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_STREAM_1.setVisible(true);lyr_MAINSTREAM_2.setVisible(true);lyr_P_Water_L100up_3.setVisible(true);lyr_TAM_PING_4.setVisible(true);lyr_AMP_PING_5.setVisible(true);lyr_MainBasin_ping_6.setVisible(true);lyr_WATERR_7.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_STREAM_1,lyr_MAINSTREAM_2,lyr_P_Water_L100up_3,lyr_TAM_PING_4,lyr_AMP_PING_5,lyr_MainBasin_ping_6,lyr_WATERR_7];
lyr_STREAM_1.set('fieldAliases', {'str_code': 'str_code', 'str_name': 'str_name', 'MAIN_ID': 'MAIN_ID', 'SUB_ID': 'SUB_ID', 'EFF_CODE': 'EFF_CODE', 'STREFFCODE': 'STREFFCODE', 'EFF_KM': 'EFF_KM', 'SUBBASIN': 'SUBBASIN', 'MBASIN': 'MBASIN', 'Descp': 'Descp', 'Shape_Leng': 'Shape_Leng', 'Shape_Le_1': 'Shape_Le_1', 'STR_NAM_T': 'STR_NAM_T', 'STR_NAM_E': 'STR_NAM_E', 'NAME_1': 'NAME_1', 'KM': 'KM', });
lyr_MAINSTREAM_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'STREAM_ID': 'STREAM_ID', 'STREAM_NAM': 'STREAM_NAM', 'STREAM_ENN': 'STREAM_ENN', 'LOCAL_NAME': 'LOCAL_NAME', 'STREAM_COD': 'STREAM_COD', 'STREAM_CLA': 'STREAM_CLA', 'Hy_use': 'Hy_use', 'Hy_use_des': 'Hy_use_des', 'STR_Class': 'STR_Class', 'STR_CL_T': 'STR_CL_T', 'MB': 'MB', 'STRCLAS_DE': 'STRCLAS_DE', 'SHAPE_Leng': 'SHAPE_Leng', 'KM': 'KM', });
lyr_P_Water_L100up_3.set('fieldAliases', {'name': 'name', 'lat': 'lat', 'lng': 'lng', 'tambol': 'tambol', 'amphoe': 'amphoe', 'province': 'province', 'sml': 'sml', 'storage': 'storage', 'agency': 'agency', 'agency2': 'agency2', 'resp_st': 'resp_st', 'start_c': 'start_c', 'stop_c': 'stop_c', 'myid': 'myid', 'v2_lat': 'v2_lat', 'v2_lng': 'v2_lng', 'Basin25': 'Basin25', 'geohash': 'geohash', 'nwcc_id': 'nwcc_id', });
lyr_TAM_PING_4.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'POLYTYPE': 'POLYTYPE', 'PROV_CODE': 'PROV_CODE', 'AMP_CODE': 'AMP_CODE', 'TAM_CODE': 'TAM_CODE', 'PROV_NAMT': 'PROV_NAMT', 'PROV_NAME': 'PROV_NAME', 'AMP_NAMT': 'AMP_NAMT', 'AMP_NAME': 'AMP_NAME', 'TAM_NAMT': 'TAM_NAMT', 'TAM_NAME': 'TAM_NAME', 'YEAR': 'YEAR', 'MALE': 'MALE', 'FEMALE': 'FEMALE', 'TOTAL': 'TOTAL', 'HOUSE': 'HOUSE', 'VERSION': 'VERSION', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LEN': 'SHAPE_LEN', 'AREA_RAI': 'AREA_RAI', });
lyr_AMP_PING_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'DISTRICT_I': 'DISTRICT_I', 'PROV_CODE': 'PROV_CODE', 'AMP_CODE': 'AMP_CODE', 'PROV_NAMT': 'PROV_NAMT', 'PROV_NAME': 'PROV_NAME', 'AMP_NAMT': 'AMP_NAMT', 'AMP_NAME': 'AMP_NAME', 'VERSION': 'VERSION', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LEN': 'SHAPE_LEN', 'AREA_RAI': 'AREA_RAI', 'AMPCON': 'AMPCON', 'ARE': 'ARE', });
lyr_MainBasin_ping_6.set('fieldAliases', {'MB_CODE': 'MB_CODE', 'MBASIN_T': 'MBASIN_T', 'MBASIN_E': 'MBASIN_E', 'AREA_SQKM': 'AREA_SQKM', });
lyr_WATERR_7.set('fieldAliases', {'ลำดับ': 'ลำดับ', 'ชื่อแหล่งน้ำ': 'ชื่อแหล่งน้ำ', 'หมู่ที่': 'หมู่ที่', 'หมู่บ้าน': 'หมู่บ้าน', 'ตำบล': 'ตำบล', 'อำเภอ': 'อำเภอ', 'จังหวัด': 'จังหวัด', 'LAT': 'LAT', 'LONG': 'LONG', 'ความจุ': 'ความจุ', });
lyr_STREAM_1.set('fieldImages', {'str_code': 'TextEdit', 'str_name': 'TextEdit', 'MAIN_ID': 'TextEdit', 'SUB_ID': 'TextEdit', 'EFF_CODE': 'TextEdit', 'STREFFCODE': 'TextEdit', 'EFF_KM': 'TextEdit', 'SUBBASIN': 'TextEdit', 'MBASIN': 'TextEdit', 'Descp': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'STR_NAM_T': 'TextEdit', 'STR_NAM_E': 'TextEdit', 'NAME_1': 'TextEdit', 'KM': 'TextEdit', });
lyr_MAINSTREAM_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'STREAM_ID': 'TextEdit', 'STREAM_NAM': 'TextEdit', 'STREAM_ENN': 'TextEdit', 'LOCAL_NAME': 'TextEdit', 'STREAM_COD': 'TextEdit', 'STREAM_CLA': 'Range', 'Hy_use': 'TextEdit', 'Hy_use_des': 'TextEdit', 'STR_Class': 'TextEdit', 'STR_CL_T': 'TextEdit', 'MB': 'TextEdit', 'STRCLAS_DE': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'KM': 'TextEdit', });
lyr_P_Water_L100up_3.set('fieldImages', {'name': 'TextEdit', 'lat': 'TextEdit', 'lng': 'TextEdit', 'tambol': 'TextEdit', 'amphoe': 'TextEdit', 'province': 'TextEdit', 'sml': 'TextEdit', 'storage': 'TextEdit', 'agency': 'TextEdit', 'agency2': 'TextEdit', 'resp_st': 'TextEdit', 'start_c': 'TextEdit', 'stop_c': 'TextEdit', 'myid': 'TextEdit', 'v2_lat': 'TextEdit', 'v2_lng': 'TextEdit', 'Basin25': 'TextEdit', 'geohash': 'TextEdit', 'nwcc_id': 'TextEdit', });
lyr_TAM_PING_4.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'POLYTYPE': 'TextEdit', 'PROV_CODE': 'TextEdit', 'AMP_CODE': 'TextEdit', 'TAM_CODE': 'TextEdit', 'PROV_NAMT': 'TextEdit', 'PROV_NAME': 'TextEdit', 'AMP_NAMT': 'TextEdit', 'AMP_NAME': 'TextEdit', 'TAM_NAMT': 'TextEdit', 'TAM_NAME': 'TextEdit', 'YEAR': 'TextEdit', 'MALE': 'TextEdit', 'FEMALE': 'TextEdit', 'TOTAL': 'TextEdit', 'HOUSE': 'TextEdit', 'VERSION': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'SHAPE_LEN': 'TextEdit', 'AREA_RAI': 'TextEdit', });
lyr_AMP_PING_5.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'DISTRICT_I': 'TextEdit', 'PROV_CODE': 'TextEdit', 'AMP_CODE': 'TextEdit', 'PROV_NAMT': 'TextEdit', 'PROV_NAME': 'TextEdit', 'AMP_NAMT': 'TextEdit', 'AMP_NAME': 'TextEdit', 'VERSION': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'SHAPE_LEN': 'TextEdit', 'AREA_RAI': 'TextEdit', 'AMPCON': 'TextEdit', 'ARE': 'TextEdit', });
lyr_MainBasin_ping_6.set('fieldImages', {'MB_CODE': 'TextEdit', 'MBASIN_T': 'TextEdit', 'MBASIN_E': 'TextEdit', 'AREA_SQKM': 'TextEdit', });
lyr_WATERR_7.set('fieldImages', {'ลำดับ': 'Range', 'ชื่อแหล่งน้ำ': 'TextEdit', 'หมู่ที่': 'Range', 'หมู่บ้าน': 'TextEdit', 'ตำบล': 'TextEdit', 'อำเภอ': 'TextEdit', 'จังหวัด': 'TextEdit', 'LAT': 'TextEdit', 'LONG': 'TextEdit', 'ความจุ': 'Range', });
lyr_STREAM_1.set('fieldLabels', {'str_code': 'no label', 'str_name': 'no label', 'MAIN_ID': 'no label', 'SUB_ID': 'no label', 'EFF_CODE': 'no label', 'STREFFCODE': 'no label', 'EFF_KM': 'no label', 'SUBBASIN': 'no label', 'MBASIN': 'no label', 'Descp': 'no label', 'Shape_Leng': 'no label', 'Shape_Le_1': 'no label', 'STR_NAM_T': 'no label', 'STR_NAM_E': 'no label', 'NAME_1': 'no label', 'KM': 'no label', });
lyr_MAINSTREAM_2.set('fieldLabels', {'OBJECTID': 'no label', 'STREAM_ID': 'no label', 'STREAM_NAM': 'no label', 'STREAM_ENN': 'no label', 'LOCAL_NAME': 'no label', 'STREAM_COD': 'no label', 'STREAM_CLA': 'no label', 'Hy_use': 'no label', 'Hy_use_des': 'no label', 'STR_Class': 'no label', 'STR_CL_T': 'no label', 'MB': 'no label', 'STRCLAS_DE': 'no label', 'SHAPE_Leng': 'no label', 'KM': 'no label', });
lyr_P_Water_L100up_3.set('fieldLabels', {'name': 'no label', 'lat': 'no label', 'lng': 'no label', 'tambol': 'no label', 'amphoe': 'no label', 'province': 'no label', 'sml': 'no label', 'storage': 'no label', 'agency': 'no label', 'agency2': 'no label', 'resp_st': 'no label', 'start_c': 'no label', 'stop_c': 'no label', 'myid': 'no label', 'v2_lat': 'no label', 'v2_lng': 'no label', 'Basin25': 'no label', 'geohash': 'no label', 'nwcc_id': 'no label', });
lyr_TAM_PING_4.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'POLYTYPE': 'no label', 'PROV_CODE': 'no label', 'AMP_CODE': 'no label', 'TAM_CODE': 'no label', 'PROV_NAMT': 'no label', 'PROV_NAME': 'no label', 'AMP_NAMT': 'no label', 'AMP_NAME': 'no label', 'TAM_NAMT': 'no label', 'TAM_NAME': 'no label', 'YEAR': 'hidden field', 'MALE': 'hidden field', 'FEMALE': 'hidden field', 'TOTAL': 'hidden field', 'HOUSE': 'hidden field', 'VERSION': 'hidden field', 'SHAPE_AREA': 'hidden field', 'SHAPE_LEN': 'hidden field', 'AREA_RAI': 'no label', });
lyr_AMP_PING_5.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'DISTRICT_I': 'no label', 'PROV_CODE': 'no label', 'AMP_CODE': 'no label', 'PROV_NAMT': 'no label', 'PROV_NAME': 'no label', 'AMP_NAMT': 'no label', 'AMP_NAME': 'no label', 'VERSION': 'no label', 'SHAPE_AREA': 'no label', 'SHAPE_LEN': 'no label', 'AREA_RAI': 'no label', 'AMPCON': 'no label', 'ARE': 'no label', });
lyr_MainBasin_ping_6.set('fieldLabels', {'MB_CODE': 'no label', 'MBASIN_T': 'no label', 'MBASIN_E': 'no label', 'AREA_SQKM': 'no label', });
lyr_WATERR_7.set('fieldLabels', {'ลำดับ': 'no label', 'ชื่อแหล่งน้ำ': 'header label - visible with data', 'หมู่ที่': 'header label - visible with data', 'หมู่บ้าน': 'header label - visible with data', 'ตำบล': 'header label - visible with data', 'อำเภอ': 'header label - visible with data', 'จังหวัด': 'header label - visible with data', 'LAT': 'header label - visible with data', 'LONG': 'header label - visible with data', 'ความจุ': 'header label - visible with data', });
lyr_WATERR_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});