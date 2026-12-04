


// ==========================================
// CONFIGURACION DEL MAPA
// ==========================================

var map = L.map('map', {
    center: [-12.024095, -76.894398],
    zoom: 13,
    minZoom: 10,
    maxZoom: 20
});


// ==========================================
// MAPAS BASE
// ==========================================

// OPENSTREETMAP
var basemapOSM = L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }
);

// GOOGLE SATELLITE
var googleSat = L.tileLayer(
    'https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
    {
        maxZoom: 20,
        subdomains: ['mt0', 'mt1', 'mt2', 'mt3']
    }
);

// ORTOFOTO IGN
var ortofoto = L.tileLayer.wms(
    'https://www.idep.gob.pe/geoportal/services/IMAGENES/IMAGEN_DRONE/MapServer/WMSServer',
    {
        layers: '0',
        format: 'image/png',
        transparent: true,
        version: '1.3.0',
        attribution: 'IGN - Perú'
    }
);

// MAPA BASE INICIAL
basemapOSM.addTo(map);


// ==========================================
// ICONOS SVG
// ==========================================

var iconoColegio = L.icon({
    iconUrl: './svg/colegio.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

var iconoComisaria = L.icon({
    iconUrl: './svg/comisaria.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

var iconoHospital = L.icon({
    iconUrl: './svg/hospital.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

var iconoIndustria = L.icon({
    iconUrl: './svg/industria.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

var iconoMercado = L.icon({
    iconUrl: './svg/mercado.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

var iconoTransporte = L.icon({
    iconUrl: './svg/transporte.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});


// ==========================================
// FUNCION PARA CREAR CAPAS GEOJSON
// ==========================================

function crearCapaPuntos(icono) {
    return L.geoJSON(null, {
        pointToLayer: function(feature, latlng) {
            return L.marker(latlng, {
                icon: icono
            });
        }
    });
}


// ==========================================
// CAPAS GEOJSON
// ==========================================

var colegios = crearCapaPuntos(iconoColegio);

var comisarias = crearCapaPuntos(iconoComisaria);

var hospitales = crearCapaPuntos(iconoHospital);

var industrias = crearCapaPuntos(iconoIndustria);

var mercados = crearCapaPuntos(iconoMercado);

var paraderodebuses = crearCapaPuntos(iconoTransporte);


// ==========================================
// CARGAR ARCHIVOS GEOJSON
// ==========================================

function cargarGeoJSON(ruta, capa) {

    fetch(ruta)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al cargar: ' + ruta);
            }
            return response.json();
        })
        .then(data => {
            capa.addData(data);
            console.log('Capa cargada correctamente:', ruta);
        })
        .catch(error => {
            console.error(error);
        });
}

// RUTAS DE LOS ARCHIVOS
cargarGeoJSON('./data/colegios.geojson', colegios);

cargarGeoJSON('./data/comisarias.geojson', comisarias);

cargarGeoJSON('./data/hospitales.geojson', hospitales);

cargarGeoJSON('./data/industrias.geojson', industrias);

cargarGeoJSON('./data/mercados.geojson', mercados);

cargarGeoJSON('./data/paraderodebuses.geojson', paraderodebuses);


// ==========================================
// CONTROL DE MAPAS BASE
// ==========================================

var baseMaps = {
    "OSM": basemapOSM,
    "Satellite": googleSat,
    "Ortofoto": ortofoto
};


// ==========================================
// CONTROL DE CAPAS TEMATICAS
// ==========================================

var overlayMaps = {
    "Colegios": colegios,
    "Comisarias": comisarias,
    "Hospitales": hospitales,
    "Industrias": industrias,
    "Mercados": mercados,
    "Buses": paraderodebuses
};

L.control.layers(baseMaps, overlayMaps, {
    position: 'topright',
    collapsed: false
}).addTo(map);


// ==========================================
// ESCALA DEL MAPA
// ==========================================

L.control.scale({
    imperial: false
}).addTo(map);

