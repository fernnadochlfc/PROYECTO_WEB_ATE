var map = L.map('map', {
    center: [-12.024095, -76.894398],
    zoom: 13,
    minZoom: 10,
    maxZoom: 20,
});

// Cargar mapa base de OpenStreetMap
var basemapOSM = L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }
);

basemapOSM.addTo(map);
var googleSat = L.tileLayer('https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',{ maxZoom:20, subdomains:['mt0','mt1','mt2','mt3']});
googleSat.addTo(map);

var ortofoto = L.tileLayer.wms(
    "https://www.idep.gob.pe/geoportal/services/IMAGENES/IMAGEN_DRONE/MapServer/WMSServer",
    {
        layers: "0",
        format: "image/png",
        transparent: true,
        version: "1.3.0",
        attribution: "IGN - Perú"
    }
);
ortofoto.addTo(map);

var colegios = L.tileLayer.wms("http://localhost:8080/geoserver/webate/wms?", {
	   layers: "	webate:colegios", //gisweb:colegios
	   format: 'image/png',
	   transparent: true,
	   version: '1.1.1',
	   attribution: "SENCICO"
	});
colegios.addTo(map);

var comisarias = L.tileLayer.wms("http://localhost:8080/geoserver/webate/wms?", {
	   layers: "webate:comisarias", //gisweb:comisarias
	   format: 'image/png',
	   transparent: true,
	   version: '1.1.1',
	   attribution: "SENCICO"
	});
comisarias.addTo(map);

var hospitales = L.tileLayer.wms("http://localhost:8080/geoserver/webate/wms?", {
	   layers: "webate:hospitales", //gisweb:hospitales
	   format: 'image/png',
	   transparent: true,
	   version: '1.1.1',
	   attribution: "SENCICO"
	});
hospitales.addTo(map);

var industrias = L.tileLayer.wms("http://localhost:8080/geoserver/webate/wms?", {
	   layers: "	webate:industrias", //gisweb:industrias
	   format: 'image/png',
	   transparent: true,
	   version: '1.1.1',
	   attribution: "SENCICO"
	});
industrias.addTo(map);

var mercados = L.tileLayer.wms("http://localhost:8080/geoserver/webate/wms?", {
	   layers: "	webate:mercados", //gisweb:mercados
	   format: 'image/png',
	   transparent: true,
	   version: '1.1.1',
	   attribution: "SENCICO"
	});
mercados.addTo(map);

var paraderodebuses = L.tileLayer.wms("http://localhost:8080/geoserver/webate/wms?", {
	   layers: "	webate:paraderodebuses", //gisweb:paraderodebuses
	   format: 'image/png',
	   transparent: true,
	   version: '1.1.1',
	   attribution: "SENCICO"
	});
paraderodebuses.addTo(map);

var baseMaps = {
    "OSM": basemapOSM,
    "Satellite":googleSat,
	"Ortofoto":ortofoto
};

var overlayMaps = {
    "Colegios":colegios,
    "Comisarias":comisarias,
    "Hospitales":hospitales,
    "Industrias":industrias,
    "Mercados":mercados,
    "Buses":paraderodebuses


};

L.control.layers(baseMaps, overlayMaps,{
    position: 'topright', // 'topleft', 'bottomleft', 'bottomright'
    collapsed: false // true
}).addTo(map);

L.control.scale({
  imperial: false
}).addTo(map);



