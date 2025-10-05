var size = 0;
var placement = 'point';

var style_AMP_PING_5 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("");
    var labelFont = "10.4px \'Chulabhorn Likit Text Medium\', sans-serif";
    var labelFill = "#ff00ae";
    var bufferColor = "#ffffff";
    var bufferWidth = 3.0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'point';
    if (feature.get("AMP_NAMT") !== null) {
        labelText = String(feature.get("AMP_NAMT"));
    }
    var style = [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(255,0,208,1.0)', lineDash: [6.6499999999999995,1.3299999999999998], lineCap: 'butt', lineJoin: 'miter', width: 1.3299999999999998}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];

    return style;
};
