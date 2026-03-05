let map;
let markers = [];

const centros = [
  {
    nombre: "Maria Auxiliadora",
    municipio: "Guajiquiro",
    departamento: "La Paz",
    ubicacion: "San Miguel, Guajiquiro, La Paz, Honduras"
  },
  {
    nombre: "Jesus Pineda",
    municipio: "Guarita",
    departamento: "Lempira",
    ubicacion: "Guarita, Lempira, Honduras"
  },
  {
    nombre: "José Trinidad Cabañas",
    municipio: "Mercedes",
    departamento: "Ocotepeque",
    ubicacion: "Las Vegas del Rio Chiquito, Mercedes, Ocotepeque, Honduras"
  }
  // 👉 Aquí agregas los demás del listado
];

function initMap() {

  map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 14.0723, lng: -87.1921 }, // Centro de Honduras
    zoom: 7
  });

  const input = document.getElementById("searchBox");
  const searchBox = new google.maps.places.SearchBox(input);

  map.addListener("bounds_changed", () => {
    searchBox.setBounds(map.getBounds());
  });

  searchBox.addListener("places_changed", () => {
    const places = searchBox.getPlaces();
    if (places.length == 0) return;

    const place = places[0];
    map.panTo(place.geometry.location);
    map.setZoom(12);
  });

  cargarTabla();
}

function cargarTabla() {
  const tabla = document.getElementById("tablaCentros");

  centros.forEach((centro, index) => {
    const row = tabla.insertRow();

    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${centro.nombre}</td>
      <td>${centro.municipio}</td>
      <td>${centro.departamento}</td>
    `;

    row.addEventListener("click", () => {
      geocodificarDireccion(centro.ubicacion);
    });
  });
}

function geocodificarDireccion(direccion) {

  const geocoder = new google.maps.Geocoder();

  geocoder.geocode({ address: direccion }, (results, status) => {
    if (status === "OK") {

      map.setCenter(results[0].geometry.location);
      map.setZoom(14);

      const marker = new google.maps.Marker({
        map: map,
        position: results[0].geometry.location
      });

      markers.push(marker);

    } else {
      alert("No se pudo encontrar la ubicación.");
    }
  });
}