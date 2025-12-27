let map = L.map("map").setView([18.5204, 73.8567], 12);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors",
}).addTo(map);

let icon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [35, 35],
});

const locations = [
  // List of major tourist locations in Maharashtra used for demonstration

  // -------- PUNE --------
  { name: "Aga Khan Palace", coords: [18.5523, 73.8976], description: "Historic monument in Pune.", category: "monuments" },
  { name: "Shaniwar Wada", coords: [18.5195, 73.8553], description: "18th-century fortification.", category: "monuments" },
  { name: "Vetal Tekdi", coords: [18.5362, 73.8140], description: "Popular trekking hill.", category: "nature" },

  // -------- MUMBAI --------
  { name: "Gateway of India", coords: [18.921984, 72.834654], description: "Iconic monument of Mumbai.", category: "monuments" },
  { name: "Marine Drive", coords: [18.9432, 72.8238], description: "Beautiful sea promenade.", category: "nature" },
  { name: "Siddhivinayak Temple", coords: [19.0169, 72.8303], description: "Famous Hindu temple.", category: "religious" },
  { name: "Haji Ali Dargah", coords: [18.9820, 72.8089], description: "Historic mosque and tomb.", category: "religious" },

  // -------- NAGPUR --------
  { name: "Deeksha Bhoomi", coords: [21.1276, 79.0717], description: "Sacred Buddhist site.", category: "religious" },
  { name: "Ambazari Lake", coords: [21.1423, 79.0480], description: "Beautiful lake in Nagpur.", category: "nature" },
  { name: "Futala Lake", coords: [21.1646, 79.0502], description: "Famous lake with fountains.", category: "nature" },

  // -------- LATUR --------
  { name: "Udgir Fort", coords: [18.3925, 77.1175], description: "Historic fort in Latur district.", category: "monuments" },
  { name: "Ashtavinayak Temple Latur", coords: [18.4088, 76.5604], description: "Popular Ganesh temple.", category: "religious" },

  // -------- NANDED --------
  { name: "Hazur Sahib Gurudwara", coords: [19.1485, 77.3148], description: "Holy Sikh pilgrimage place.", category: "religious" },
  { name: "Nanded Fort", coords: [19.1522, 77.3020], description: "Historical fort near Godavari River.", category: "monuments" },

  // -------- AURANGABAD (SAMBHAJINAGAR) --------
  { name: "Ajanta Caves", coords: [20.5519, 75.7033], description: "Ancient Buddhist caves.", category: "heritage" },
  { name: "Ellora Caves", coords: [20.0268, 75.1791], description: "UNESCO World Heritage caves.", category: "heritage" },
  { name: "Bibi Ka Maqbara", coords: [19.9019, 75.3180], description: "Taj Mahal of the Deccan.", category: "monuments" },

  // -------- KOLHAPUR --------
  { name: "Mahalaxmi Temple", coords: [16.6956, 74.2333], description: "One of the Shakti Peethas.", category: "religious" },
  { name: "Rankala Lake", coords: [16.6858, 74.2132], description: "Popular lake in Kolhapur.", category: "nature" },

  // -------- SOLAPUR --------
  { name: "Solapur Bhuikot Fort", coords: [17.6715, 75.9070], description: "Historic fort in Solapur.", category: "monuments" },

  // -------- SATARA --------
  { name: "Kaas Plateau", coords: [17.7202, 73.8150], description: "Valley of flowers of Maharashtra.", category: "nature" },
  { name: "Ajinkyatara Fort", coords: [17.6782, 73.9890], description: "Historic hill fort.", category: "monuments" },

  // -------- RATNAGIRI --------
  { name: "Ganpatipule Beach", coords: [17.1458, 73.2629], description: "Beautiful clean beach.", category: "nature" },
  { name: "Ratnadurga Fort", coords: [16.9820, 73.2699], description: "Seaside fort overlooking the Arabian Sea.", category: "monuments" },

  // -------- SINDHUDURG --------
  { name: "Sindhudurg Fort", coords: [16.0040, 73.4742], description: "Iconic sea fort built by Shivaji Maharaj.", category: "heritage" },

  // -------- ALIBAUG --------
  { name: "Alibaug Beach", coords: [18.6481, 72.8758], description: "Popular weekend beach.", category: "nature" },

  // -------- AMRAVATI --------
  { name: "Ambadevi Temple", coords: [20.9337, 77.7523], description: "Famous ancient temple.", category: "religious" },

  // -------- CHANDRAPUR --------
  { name: "Tadoba National Park", coords: [20.1950, 79.3470], description: "Tiger reserve and wildlife sanctuary.", category: "nature" },

  // -------- DHULE --------
  { name: "Laling Fort", coords: [20.8693, 74.7863], description: "Hilltop fort near Dhule.", category: "monuments" },

  // -------- AKOLA --------
  { name: "Narnala Fort", coords: [21.2611, 77.0500], description: "Historic fort in Akola district.", category: "heritage" },

  // -------- JALGAON --------
  { name: "Mehrun Lake", coords: [21.0286, 75.5604], description: "Calm natural lake in Jalgaon.", category: "nature" },

  // -------- WARDHA --------
  { name: "Sevagram Ashram", coords: [20.7401, 78.6219], description: "Gandhi's historic ashram.", category: "heritage" },

  // -------- SHIRPUR --------
  { name: "Shirpur Fort", coords: [21.4478, 74.7500], description: "Historic fort located in Shirpur, Dhule district.", category: "monuments" },

  // -------- Additional major cities --------
  { name: "Mahabaleshwar Point", coords: [17.9250, 73.6580], description: "Popular hill station.", category: "nature" },
  { name: "Lonavala Lion's Point", coords: [18.7483, 73.4340], description: "Scenic viewpoint.", category: "nature" },
  { name: "Pashan Lake Pune", coords: [18.5466, 73.7867], description: "Scenic lake view.", category: "nature" },
  { name: "Sula Vineyards Nashik", coords: [19.9777, 73.7339], description: "Famous vineyard in Nashik.", category: "food" },
  { name: "Trimbakeshwar Temple", coords: [19.9272, 73.5300], description: "One of the 12 Jyotirlingas.", category: "religious" },
  { name: "Elephant's Head Point Mahabaleshwar", coords: [17.9460, 73.6476], description: "Famous viewpoint in Mahabaleshwar.", category: "nature" }
];


let markers = [];

locations.forEach((loc) => {
  let marker = L.marker(loc.coords, { icon })
    .addTo(map)
    .bindPopup(
      `<b>${loc.name}</b><br>${loc.description}<br><i>Category: ${loc.category}</i>`
    );

  marker.category = loc.category;
  markers.push(marker);
});

function searchLocation() {
  let input = document.getElementById("searchInput").value.toLowerCase();

  let found = locations.find((loc) =>
    loc.name.toLowerCase().includes(input)
  );

  if (found) {
    map.setView(found.coords, 15);

    L.popup()
      .setLatLng(found.coords)
      .setContent(`<b>${found.name}</b><br>${found.description}`)
      .openOn(map);
  } else {
    alert("Location not found!");
  }
}

function filterMarkers(category) {
  markers.forEach((marker) => {
    if (category === "all" || marker.category === category) {
      map.addLayer(marker);
    } else {
      map.removeLayer(marker);
    }
  });
}

function locateMe() {
  map.locate({ setView: true, maxZoom: 16 });

  map.on("locationfound", (e) => {
    L.marker(e.latlng)
      .addTo(map)
      .bindPopup("You are here!")
      .openPopup();
  });

  map.on("locationerror", () => {
    alert("Unable to access location");
  });
}
