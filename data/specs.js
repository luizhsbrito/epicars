// Ficha e valores por carro. Chave: "idDaMarca|Nome do modelo" (igual a cars.js).
// Números de referência de fábrica: confira antes de usar. preco = seu valor, ex.: "R$ 1.250.000".
function S(engine, cc, nm, cambio, tracao, a, v, kg, preco) {
  return { engine:engine, displacement:cc && cc+' cm³', torque_nm:nm, transmission:cambio, drivetrain:tracao,
           acceleration_0_100:a, top_speed_kmh:v, weight_kg:kg, price_brl:preco };
}
const CarSpecs = {
  "ferrari|F40":                S("V8 biturbo",2936,577,"Manual 5","Traseira",4.1,324,1100),
  "ferrari|Enzo":               S("V12 aspirado",5998,657,"Automatizado 6","Traseira",3.65,350,1255),
  "ferrari|458 Italia":         S("V8 aspirado",4497,540,"Dupla embreagem 7","Traseira",3.4,325,1380),
  "lamborghini|Aventador":      S("V12 aspirado",6498,690,"Automatizado 7","Integral",2.9,350,1575),
  "lamborghini|Huracán":        S("V10 aspirado",5204,560,"Dupla embreagem 7","Integral",3.2,325,1422),
  "porsche|Carrera GT":         S("V10 aspirado",5733,590,"Manual 6","Traseira",3.9,330,1380),
  "porsche|918 Spyder":         S("V8 híbrido plug-in",4593,1280,"PDK 7","Integral",2.6,345,1640),
  "audi|R8 V10 Plus":           S("V10 aspirado",5204,560,"Dupla embreagem 7","Integral",3.2,330,1555),
};
function getSpecs(brandId, model) {
  var s = Object.assign({}, CarSpecs[brandId + '|' + model.name]);
  s.power_hp = parseInt(model.power, 10) || null;
  s.price_brl = s.price_brl || 'A cadastrar';
  if (s.engine) s.fuel_type = /elétric/.test(s.engine) ? 'Elétrico' : /híbrido/.test(s.engine) ? 'Híbrido' : 'Gasolina';
  return s;
}

// [motor, cm³, Nm, câmbio, tração(T/D/I), 0-100 s, km/h, kg]
(function (d) {
  var T = { T:'Traseira', D:'Dianteira', I:'Integral' };
  Object.keys(d).forEach(function (k) { var x = d[k]; CarSpecs[k] = S(x[0],x[1],x[2],x[3],T[x[4]],x[5],x[6],x[7]); });
})({
  "ferrari|250 GTO":["V12", 2953, 294, "Manual 5", "T", 6.1, 280, 880],
  "ferrari|360 Modena":["V8", 3586, 373, "Manual 6", "T", 4.5, 295, 1390],
  "ferrari|430 Scuderia":["V8", 4308, 470, "Automático 6", "T", 3.6, 320, 1350],
  "ferrari|296 GTB":["V6 biturbo híbrido", 2992, 740, "Dupla embreagem 8", "T", 2.9, 330, 1470],
  "ferrari|Purosangue":["V12", 6496, 716, "Dupla embreagem 8", "I", 3.3, 310, 2033],
  "ferrari|Daytona SP3":["V12", 6496, 697, "Dupla embreagem 7", "T", 2.85, 340, 1485],
  "lamborghini|350 GT":["V12", 3464, 325, "Manual 5", "T", 6.8, 254, 1450],
  "lamborghini|Countach":["V12", 3929, 361, "Manual 5", "T", 5.4, 288, 1065],
  "lamborghini|Murciélago":["V12", 6192, 650, "Manual 6", "I", 3.8, 330, 1650],
  "lamborghini|Reventón":["V12", 6496, 660, "Automático 6", "I", 3.4, 340, 1665],
  "lamborghini|Centenario":["V12", 6498, 690, "Automático 7", "I", 2.8, 350, 1520],
  "lamborghini|Sián":["V12 híbrido leve", 6498, 720, "Automático 7", "I", 2.8, 350, 1595],
  "lamborghini|Huracán STO":["V10", 5204, 565, "Dupla embreagem 7", "T", 3, 310, 1339],
  "lamborghini|Revuelto":["V12 híbrido plug-in", 6498, 725, "Dupla embreagem 8", "I", 2.5, 350, 1772],
  "lamborghini|Essenza SCV12":["V12", 6498, 678, "Sequencial 6", "T", null, null, null],
  "porsche|356":["Boxer 4", 1086, null, "Manual 4", "T", null, 140, null],
  "porsche|911 Classic":["Boxer 6", 1991, 174, "Manual 5", "T", 8.7, 210, 1080],
  "porsche|Cayman GT4":["Boxer 6", 3800, 420, "Manual 6", "T", 4.4, 295, 1340],
  "porsche|Panamera Turbo":["V8 biturbo", 3996, 820, "PDK 8", "I", 3.1, 315, null],
  "porsche|Cayenne GTS":["V8 biturbo", 3996, 620, "Automático 8", "I", 4.5, 270, null],
  "porsche|Boxster Spyder":["Boxer 6", 3995, 420, "Manual 6", "T", 4.4, 301, 1420],
  "porsche|Macan EV":["2 motores elétricos", null, 1130, "1 marcha", "I", 3.3, 260, 2330],
  "porsche|924":["4 em linha", 1984, 165, "Manual 4", "T", 9.9, 200, 1080],
  "porsche|928":["V8", 4474, 350, "Manual 5", "T", 7.2, 230, 1450],
  "mercedes|300 SL Gullwing":["6 em linha", 2996, 275, "Manual 4", "T", 8.8, 260, 1295],
  "mercedes|CLK GTR":["V12", 6898, 775, "Sequencial 6", "T", 3.8, 320, 1440],
  "mercedes|SLR McLaren":["V8 supercharger", 5439, 780, "Automático 5", "T", 3.8, 334, 1750],
  "mercedes|AMG GT Black":["V8 biturbo", 3982, 800, "Dupla embreagem 7", "T", 3.2, 325, 1540],
  "mercedes|AMG ONE":["V6 híbrido", 1599, null, "Automatizado 7", "I", 2.9, 352, 1695],
  "mercedes|G63 AMG":["V8 biturbo", 3982, 850, "Automático 9", "I", 4.5, 220, null],
  "mercedes|EQS 580":["2 motores elétricos", null, 855, "1 marcha", "I", 4.3, 210, 2585],
  "mercedes|C63 S AMG":["4 em linha híbrido plug-in", 1991, 1020, "Automático 9", "I", 3.4, 280, null],
  "mercedes|E63 S AMG":["V8 biturbo", 3982, 850, "Automático 9", "I", 3.4, 300, null],
  "mercedes|CLA 45 AMG":["4 em linha turbo", 1991, 500, "Dupla embreagem 8", "I", 4.1, 270, null],
  "mercedes|190 E 2.3-16":["4 em linha", 2299, 235, "Manual 5", "T", 7.5, 230, null],
  "bmw|507":["V8", 3168, 235, "Manual 4", "T", 11, 200, 1330],
  "bmw|850CSi":["V12", 5576, 550, "Manual 6", "T", 6, 250, null],
  "bmw|Z8":["V8", 4941, 500, "Manual 6", "T", 4.7, 250, 1585],
  "bmw|i8":["3 cilindros híbrido plug-in", 1499, 570, "Automático 6", "I", 4.4, 250, 1485],
  "bmw|M4 GTS":["6 em linha biturbo", 2979, 600, "Dupla embreagem 7", "T", 3.8, 305, 1510],
  "bmw|M8 Competition":["V8 biturbo", 4395, 750, "Automático 8", "I", 3.2, 250, null],
  "bmw|iX M60":["2 motores elétricos", null, 1100, "1 marcha", "I", 3.8, 250, null],
  "bmw|M3 G80":["6 em linha biturbo", 2993, 650, "Automático 8", "T", 3.9, 250, null],
  "bmw|M4 CSL":["6 em linha biturbo", 2993, 650, "Automático 8", "T", 3.7, 307, 1625],
  "bmw|M2 G87":["6 em linha biturbo", 2993, 550, "Automático 8", "T", 4.1, 250, null],
  "bmw|M5 G90":["V8 híbrido plug-in", 4395, 1000, "Automático 8", "I", 3.5, 250, 2435],
  "bmw|M3 GTS":["V8", 4361, 440, "Dupla embreagem 7", "T", 4.4, 305, 1530],
  "ferrari|Testarossa":["V12 boxer",4942,490,"Manual 5","T",5.8,290,1506],
  "ferrari|F50":["V12 aspirado",4698,471,"Manual 6","T",3.9,325,1230],
  "ferrari|LaFerrari":["V12 híbrido",6262,900,"Dupla embreagem 7","T",3,350,1255],
  "ferrari|488 GTB":["V8 biturbo",3902,760,"Dupla embreagem 7","T",3,330,1370],
  "ferrari|812 Superfast":["V12 aspirado",6496,718,"Dupla embreagem 7","T",2.9,340,1525],
  "ferrari|SF90 Stradale":["V8 biturbo híbrido",3990,800,"Dupla embreagem 8","I",2.5,340,1570],
  "ferrari|Roma":["V8 biturbo",3855,760,"Dupla embreagem 8","T",3.4,320,1472],
  "lamborghini|Miura":["V12",3929,355,"Manual 5","T",6.7,275,1125],
  "lamborghini|Diablo":["V12",5707,580,"Manual 5","T",4.1,325,1576],
  "lamborghini|Gallardo":["V10",4961,510,"Manual 6","I",4.2,309,1430],
  "lamborghini|Urus":["V8 biturbo",3996,850,"Automático 8","I",3.6,305,2200],
  "porsche|959":["6 boxer biturbo",2849,500,"Manual 6","I",3.7,317,1450],
  "porsche|911 Turbo S":["6 boxer biturbo",3745,800,"PDK 8","I",2.7,330,1640],
  "porsche|911 GT3 RS":["6 boxer aspirado",3996,465,"PDK 7","T",3.2,296,1450],
  "porsche|Taycan Turbo S":["2 motores elétricos",null,1050,"2 marchas","I",2.8,260,2295],
  "mercedes|SLS AMG":["V8 aspirado",6208,650,"Dupla embreagem 7","T",3.8,317,1620],
  "bmw|M3 E30":["4 em linha",2302,240,"Manual 5","T",6.7,235,1200],
  "bmw|M1":["6 em linha",3453,330,"Manual 5","T",5.6,260,1300],
  "bmw|M5 E60":["V10 aspirado",4999,520,"SMG 7","T",4.7,250,1830],
  "audi|RS6 Avant":["V8 biturbo híbrido leve",3996,800,"Automático 8","I",3.6,250,2075],
});
