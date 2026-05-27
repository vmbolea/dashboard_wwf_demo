/* app.data.js — project data & config */

const AREA_CONFIG = {
  forests:  { label: "Forests",    color: "#1D9E75", bg: "var(--green-bg)",  text: "var(--green-text)"  },
  water:    { label: "Freshwater", color: "#378ADD", bg: "var(--blue-bg)",   text: "var(--blue-text)"   },
  marine:   { label: "Marine",     color: "#534AB7", bg: "var(--purple-bg)", text: "var(--purple-text)" },
  farming:  { label: "Farming",    color: "#BA7517", bg: "var(--amber-bg)",  text: "var(--amber-text)"  },
  species:  { label: "Species",    color: "#D85A30", bg: "var(--red-bg)",    text: "var(--red-text)"    },
};

const STATUS_CONFIG = {
  ok:   { label: "On track",    color: "#1D9E75" },
  warn: { label: "At risk",     color: "#BA7517" },
  risk: { label: "Off track",   color: "#D85A30" },
};

const PROJECTS = [
  { id:1,  country:"Brazil",       area:"forests",  name:"Amazon Restoration Corridor",   ha:48000, haT:55000, sp:28, budget:82, hits:85, status:"ok",   lat:-8,   lon:-55  },
  { id:2,  country:"Colombia",     area:"water",    name:"Andean River Basins",            ha:18000, haT:22000, sp:14, budget:71, hits:78, status:"ok",   lat:4,    lon:-74  },
  { id:3,  country:"Peru",         area:"forests",  name:"Amazon Forest Corridor",         ha:35000, haT:40000, sp:22, budget:65, hits:70, status:"warn", lat:-10,  lon:-75  },
  { id:4,  country:"Mexico",       area:"marine",   name:"Mesoamerican Reef",              ha:12000, haT:15000, sp:18, budget:58, hits:62, status:"warn", lat:20,   lon:-87  },
  { id:5,  country:"Honduras",     area:"marine",   name:"Caribbean Coast",                ha:8500,  haT:10000, sp:11, budget:72, hits:80, status:"ok",   lat:15,   lon:-87  },
  { id:6,  country:"Guatemala",    area:"farming",  name:"Sustainable Agriculture",        ha:5200,  haT:6000,  sp:7,  budget:88, hits:90, status:"ok",   lat:15,   lon:-90  },
  { id:7,  country:"Ecuador",      area:"forests",  name:"Cloud Forest Conservation",      ha:22000, haT:28000, sp:31, budget:55, hits:58, status:"risk", lat:-1,   lon:-78  },
  { id:8,  country:"Bolivia",      area:"water",    name:"Pantanal Wetlands",              ha:31000, haT:35000, sp:19, budget:74, hits:76, status:"ok",   lat:-17,  lon:-65  },
  { id:9,  country:"Paraguay",     area:"farming",  name:"Sustainable Chaco",              ha:14000, haT:16000, sp:8,  budget:80, hits:83, status:"ok",   lat:-23,  lon:-58  },
  { id:10, country:"Kenya",        area:"species",  name:"Big Cat Conservation",           ha:9000,  haT:10000, sp:6,  budget:69, hits:72, status:"ok",   lat:0,    lon:37   },
  { id:11, country:"Tanzania",     area:"species",  name:"Elephant Corridor",              ha:17000, haT:20000, sp:9,  budget:63, hits:68, status:"warn", lat:-6,   lon:34   },
  { id:12, country:"Mozambique",   area:"marine",   name:"Mozambique Channel Coasts",      ha:7500,  haT:9000,  sp:13, budget:51, hits:55, status:"risk", lat:-18,  lon:35   },
  { id:13, country:"South Africa", area:"water",    name:"Cape Water Basins",              ha:6800,  haT:8000,  sp:10, budget:76, hits:79, status:"ok",   lat:-30,  lon:25   },
  { id:14, country:"Madagascar",   area:"forests",  name:"Littoral Forest",                ha:11000, haT:13000, sp:24, budget:60, hits:63, status:"warn", lat:-19,  lon:46   },
  { id:15, country:"India",        area:"species",  name:"Ganges Tiger Programme",         ha:8200,  haT:9000,  sp:7,  budget:84, hits:88, status:"ok",   lat:25,   lon:82   },
  { id:16, country:"Indonesia",    area:"forests",  name:"Sumatra Forest Protection",      ha:26000, haT:30000, sp:20, budget:66, hits:69, status:"warn", lat:0,    lon:101  },
  { id:17, country:"Philippines",  area:"marine",   name:"Coral Triangle Reefs",           ha:5300,  haT:6000,  sp:16, budget:70, hits:74, status:"ok",   lat:12,   lon:122  },
];