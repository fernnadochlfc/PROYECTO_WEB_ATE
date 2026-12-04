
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
// CAPAS GEOJSON
// ==========================================

// COLEGIOS
var colegios = L.geoJSON(null, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 6,
            color: '#ffffff',
            weight: 1,
            fillColor: '#e63946',
            fillOpacity: 0.9
        });
    }
});

// COMISARIAS
var comisarias = L.geoJSON(null, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 6,
            color: '#ffffff',
            weight: 1,
            fillColor: '#4361ee',
            fillOpacity: 0.9
        });
    }
});

// HOSPITALES
var hospitales = L.geoJSON(null, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 6,
            color: '#ffffff',
            weight: 1,
            fillColor: '#2a9d8f',
            fillOpacity: 0.9
        });
    }
});

// INDUSTRIAS
var industrias = L.geoJSON(null, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 6,
            color: '#ffffff',
            weight: 1,
            fillColor: '#f4a261',
            fillOpacity: 0.9
        });
    }
});

// MERCADOS
var mercados = L.geoJSON(null, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 6,
            color: '#ffffff',
            weight: 1,
            fillColor: '#8338ec',
            fillOpacity: 0.9
        });
    }
});

// PARADEROS DE BUSES
var paraderodebuses = L.geoJSON(null, {
    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 6,
            color: '#ffffff',
            weight: 1,
            fillColor: '#ffbe0b',
            fillOpacity: 0.9
        });
    }
});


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


