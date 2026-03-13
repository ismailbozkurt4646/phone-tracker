// Harita oluştur
var map = L.map('map').setView([37.5753, 36.9228], 13);

// OpenStreetMap tile layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution:'© OpenStreetMap'
}).addTo(map);

var markers = {};

// Firebase’den cihazları yükle
function loadDevices() {
    fetch("/devices")
    .then(res => res.json())
    .then(data => {
        document.getElementById("deviceList").innerHTML = "";

        for (let id in data) {
            let device = data[id];
            let lat = device.lat;
            let lng = device.lng;

            // Marker varsa güncelle, yoksa oluştur
            if(markers[id]){
                markers[id].setLatLng([lat,lng]);
            } else {
                let marker = L.marker([lat,lng]).addTo(map)
                    .bindPopup(device.name);
                markers[id] = marker;
            }

            // Sol panel listesi
            let li = document.createElement("li");
            li.innerText = device.name;
            li.onclick = function(){
                map.setView([lat,lng],16);
                markers[id].openPopup();
            };
            document.getElementById("deviceList").appendChild(li);
        }
    })
    .catch(err => console.error(err));
}

// İlk yükleme ve 3 saniyede bir güncelleme
loadDevices();
setInterval(loadDevices, 3000);