// ===== DATA ===== (null = not publicly verified / not confirmed here)
const CARS = [
{id:"ferrari-f2004",name:"Ferrari F2004",year:2004,team:"Scuderia Ferrari",color:"#d80000",
 drivers:["Michael Schumacher","Rubens Barrichello"],numbers:"1 (Schumacher), 2 (Barrichello)",
 wins:15,
 general:[["Model designation","F2004"],["Constructor","Ferrari"],["Chassis designation",null],["Team principal","Jean Todt"],["Technical director","Ross Brawn"],["Chief designer","Rory Byrne"],["Debut","2004 Australian GP"],["Grands Prix entered","18 (2004 season)"],["Wins","15 (Schumacher 13, Barrichello 2)"],["Poles / podiums / fastest laps",null],["Championship result","Won both Drivers' (Schumacher) and Constructors' titles"],["In-season upgrades",null]],
 engine:[["Engine manufacturer","Ferrari (Tipo 053)"],["Power-unit supplier","Ferrari (engine only; no hybrid system existed)"],["Configuration","V10, 90° bank angle"],["Capacity","3.0 litres, naturally aspirated"],["Turbo / ERS / MGU / battery","None — not part of 2004 regulations"],["Fuel","Shell (team partner)"],["Regulations","2004 FIA: 3.0 L V10 max, naturally aspirated"],["Gearbox","Longitudinal semi-automatic, 7 forward gears + reverse (verify)"],["Drivetrain","Rear-wheel drive, rear mid-engine"],["Power output",null]],
 tyre:{supplier:"Bridgestone",wheel:"13-inch wheels (era regulation)",dims:null,dry:"Grooved dry tyres; compounds chosen per race from a supplier range",wet:"Intermediate and full-wet grooved tyres",marks:"Softer compound identified by a white mark in a groove (verify)",regs:"One-tyre-for-qualifying-and-race rule applied from 2005; 2004 allowed tyre changes"}},
{id:"mclaren-mp4-4",name:"McLaren MP4/4",year:1988,team:"Honda Marlboro McLaren",color:"#d8d8d8",
 drivers:["Ayrton Senna","Alain Prost"],numbers:"11 (Prost), 12 (Senna)",
 wins:15,
 general:[["Model designation","MP4/4"],["Constructor","McLaren"],["Team principal","Ron Dennis"],["Designers","Steve Nichols and Gordon Murray"],["Debut","1988 Brazilian GP"],["Grands Prix entered","16 (1988 season)"],["Wins","15 of 16 races (Senna 8, Prost 7)"],["Poles","15 (Senna 13, Prost 2)"],["Fastest laps / podiums",null],["Championship result","Won both titles — Drivers' (Senna) and Constructors'"],["In-season upgrades",null]],
 engine:[["Engine manufacturer","Honda (RA168-E)"],["Power-unit supplier","Honda (engine only; no hybrid system)"],["Configuration","V6, twin-turbocharged"],["Capacity","1.5 litres"],["Turbo / ERS","Turbocharged; boost limited to 2.5 bar by 1988 rules; no energy recovery"],["Fuel","Fuel quantity capped at 150 litres per race in 1988 (supplier not verified here)"],["Regulations","1988 FIA turbo-era limits (reduced boost and fuel)"],["Gearbox","Manual, gear count not verified here"],["Drivetrain","Rear-wheel drive, rear mid-engine"],["Power output",null]],
 tyre:{supplier:"Goodyear",wheel:"13-inch wheels (era)",dims:null,dry:"Slick dry tyres in several compounds",wet:"Grooved wet-weather tyres",marks:null,regs:"Tyre changes allowed; no refuelling in 1988"}},
{id:"williams-fw14b",name:"Williams FW14B",year:1992,team:"Canon Williams Renault",color:"#1c4cd8",
 drivers:["Nigel Mansell","Riccardo Patrese"],numbers:"5 (Mansell), 6 (Patrese)",
 wins:10,
 general:[["Model designation","FW14B"],["Constructor","Williams"],["Team principal","Frank Williams"],["Technical leadership","Patrick Head (technical director), Adrian Newey (chief designer)"],["Debut","1992 season (British GP-era evolution of the FW14; verify exact race)"],["Grands Prix entered","16 (1992 season)"],["Wins","10 (Mansell 9, Patrese 1)"],["Poles","15 (verify)"],["Fastest laps / podiums",null],["Championship result","Won both Drivers' (Mansell) and Constructors' titles"],["Notable technology","Active suspension, traction control, semi-automatic gearbox"]],
 engine:[["Engine manufacturer","Renault (RS4)"],["Power-unit supplier","Renault (engine only; no hybrid)"],["Configuration","V10, 67° bank angle"],["Capacity","3.5 litres, naturally aspirated"],["Turbo / ERS","None"],["Fuel","Elf (verify)"],["Regulations","1992 FIA: 3.5 L naturally aspirated"],["Gearbox","Semi-automatic transverse gearbox, gear count verify"],["Drivetrain","Rear-wheel drive, rear mid-engine"],["Power output",null]],
 tyre:{supplier:"Goodyear",wheel:"13-inch wheels (era)",dims:null,dry:"Slick dry tyres",wet:"Grooved wet tyres",marks:null,regs:"Tyre changes allowed; no refuelling"}},
{id:"brawn-bgp001",name:"Brawn BGP 001",year:2009,team:"Brawn GP",color:"#e8e8e8",
 drivers:["Jenson Button","Rubens Barrichello"],numbers:"22 (Button), 23 (Barrichello)",
 wins:8,
 general:[["Model designation","BGP 001"],["Constructor","Brawn GP"],["Team principal","Ross Brawn"],["Technical leadership",null],["Debut","2009 Australian GP"],["Grands Prix entered","17 (2009 season)"],["Wins","8 (Button 6, Barrichello 2)"],["Poles / podiums / fastest laps",null],["Championship result","Won both Drivers' (Button) and Constructors' titles"],["Notable design","Double diffuser"]],
 engine:[["Engine manufacturer","Mercedes-Benz (FO 108W)"],["Power-unit supplier","Mercedes (engine only); KERS was optional in 2009 and not used by Brawn (verify)"],["Configuration","V8, 90°"],["Capacity","2.4 litres, naturally aspirated"],["Turbo / ERS","None fitted"],["Fuel",null],["Regulations","2009 FIA: 2.4 L V8, rev limit 18,000 rpm"],["Gearbox","Seamless semi-automatic, 7 gears (verify)"],["Drivetrain","Rear-wheel drive, rear mid-engine"],["Power output",null]],
 tyre:{supplier:"Bridgestone",wheel:"13-inch wheels",dims:null,dry:"Slick dry tyres returned in 2009; two compounds per weekend (prime and option)",wet:"Intermediate and full-wet grooved tyres",marks:"Softer (option) compound marked with a green stripe in the groove (verify)",regs:"Refuelling allowed in 2009; must use both dry compounds in a dry race"}},
{id:"mercedes-w11",name:"Mercedes-AMG F1 W11 EQ Performance",year:2020,team:"Mercedes-AMG Petronas",color:"#00d2be",
 drivers:["Lewis Hamilton","Valtteri Bottas"],numbers:"44 (Hamilton), 77 (Bottas)",
 wins:13,
 general:[["Model designation","W11"],["Constructor","Mercedes"],["Team principal","Toto Wolff"],["Technical director","James Allison"],["Debut","2020 Austrian GP"],["Grands Prix entered","17 (2020 season)"],["Wins","13 (Hamilton 11, Bottas 2)"],["Poles",null],["Podiums / fastest laps",null],["Championship result","Won both Drivers' (Hamilton) and Constructors' titles"],["Notable design","Dual-Axis Steering (DAS)"]],
 engine:[["Engine manufacturer","Mercedes-AMG High Performance Powertrains (M11 EQ Performance)"],["Power-unit supplier","Mercedes (complete hybrid power unit)"],["Configuration","V6, 90°, single turbocharger"],["Capacity","1.6 litres"],["Energy recovery","MGU-K (kinetic) and MGU-H (heat)"],["Battery","Lithium-ion energy store"],["Fuel","Petronas"],["Regulations","2014–2025 hybrid rules: 15,000 rpm limit, 100 kg/h fuel flow"],["Gearbox","8 forward gears + reverse, seamless shift"],["Drivetrain","Rear-wheel drive, rear mid-engine"],["Power output",null]],
 tyre:{supplier:"Pirelli",wheel:"13-inch wheels",dims:"Front width 305 mm, rear 405 mm (era widths; verify full size code)",dry:"C1 (hardest) to C5 (softest) range; three compounds nominated per race",wet:"Intermediate (green) and full wet (blue)",marks:"Hard = white, Medium = yellow, Soft = red",regs:"Mandatory use of two dry compounds in dry races; set allocation per weekend"}},
{id:"redbull-rb19",name:"Red Bull RB19",year:2023,team:"Oracle Red Bull Racing",color:"#1e2a8a",
 drivers:["Max Verstappen","Sergio Pérez"],numbers:"1 (Verstappen), 11 (Pérez)",
 wins:21,
 general:[["Model designation","RB19"],["Constructor","Red Bull Racing"],["Team principal","Christian Horner"],["Technical leadership","Adrian Newey (Chief Technical Officer), Pierre Waché (Technical Director)"],["Debut","2023 Bahrain GP"],["Grands Prix entered","22 (2023 season)"],["Wins","21 of 22 (Verstappen 19, Pérez 2)"],["Poles","14 (Verstappen 12, Pérez 2)"],["Fastest laps / podiums",null],["Championship result","Won both Drivers' (Verstappen) and Constructors' titles"],["Notable","Ground-effect aerodynamics under the 2022 rules"]],
 engine:[["Engine manufacturer","Honda RBPT (H002)"],["Power-unit supplier","Red Bull Powertrains-branded Honda-developed unit"],["Configuration","V6, single turbocharger"],["Capacity","1.6 litres"],["Energy recovery","MGU-K and MGU-H"],["Battery","Lithium-ion energy store"],["Fuel","Esso (ExxonMobil)"],["Regulations","2023 hybrid rules; E10 sustainable-blend fuel introduced from 2022"],["Gearbox","8 forward gears + reverse"],["Drivetrain","Rear-wheel drive, rear mid-engine"],["Power output",null]],
 tyre:{supplier:"Pirelli",wheel:"18-inch wheels (introduced 2022) with wheel covers",dims:"Front 305 mm width, rear 405 mm (verify full size code)",dry:"C0 (hardest) to C5 (softest); three compounds chosen per race",wet:"Intermediate (green) and full wet (blue)",marks:"Hard = white, Medium = yellow, Soft = red",regs:"Two dry compounds mandatory in dry races; tyre blankets limited to 70°C (verify)"}}
];

// Era-independent tyre concepts (apply to every car)
const TYRE_CONCEPTS = [
["Operating window","Every compound grips best in a temperature range. Too cold: little grip. Too hot: rubber overheats and wears quickly."],
["Degradation and wear","Grip drops as tread rubber wears and heat cycles build up. Softer compounds are faster but wear sooner."],
["Graining","Tiny rubber rolls form on the surface of a tyre that is too cold or sliding, reducing grip until they clear."],
["Blistering","Overheating forms bubbles inside the tread, damaging the tyre and giving a sudden loss of grip."],
["Tyre management","Drivers limit sliding, braking and cornering load to preserve tyres for longer stints."],
["Qualifying vs race","Qualifying uses the softest tyre for one fast lap. Races need a balance of pace and durability."],
["Wet and intermediate","Intermediates suit a damp track; full wets clear large amounts of water. Choice depends on water depth."],
["Pit-stop strategy","Teams choose when to change tyres and which compound to fit. An undercut is stopping earlier for fresher, faster tyres."]
];

// ===== HELPERS =====
const $ = id => document.getElementById(id);
const val = v => v === null ? '<span class="na">Not publicly verified</span>' : v;
const rows = arr => '<table>' + arr.map(r => `<tr><td>${r[0]}</td><td>${val(r[1])}</td></tr>`).join('') + '</table>';
const carSVG = c => `<svg viewBox="0 0 300 120"><rect width="300" height="120" fill="none"/>
<rect x="40" y="62" width="220" height="18" rx="9" fill="${c.color}"/><polygon points="40,62 8,72 40,80" fill="#bbb"/>
<rect x="250" y="55" width="36" height="6" fill="#ccc"/><rect x="2" y="58" width="22" height="5" fill="#ccc"/>
<ellipse cx="90" cy="84" rx="20" ry="20" fill="#111" stroke="#888" stroke-width="3"/>
<ellipse cx="225" cy="84" rx="22" ry="22" fill="#111" stroke="#888" stroke-width="3"/>
<rect x="125" y="48" width="40" height="16" rx="6" fill="#222"/></svg>`;

// ===== GALLERY =====
function fillFilters(){
  [...new Set(CARS.map(c => c.year))].sort().forEach(y => $('season').innerHTML += `<option>${y}</option>`);
  [...new Set(CARS.map(c => c.team))].sort().forEach(t => $('team').innerHTML += `<option>${t}</option>`);
}
function renderGrid(){
  const q = $('search').value.toLowerCase(), s = $('season').value, t = $('team').value, so = $('sort').value;
  let list = CARS.filter(c =>
    (s === 'all' || c.year == s) && (t === 'all' || c.team === t) &&
    (c.name + c.team + c.drivers.join(' ')).toLowerCase().includes(q));
  list.sort((a, b) => so === 'year-desc' ? b.year - a.year : so === 'year-asc' ? a.year - b.year : so === 'wins' ? b.wins - a.wins : a.name.localeCompare(b.name));
  $('count').textContent = `> ${list.length} CAR(S) FOUND`;
  $('grid').innerHTML = list.map(c => `<article class="card" onclick="location.hash='${c.id}'">
    <div class="img">${carSVG(c)}</div><div class="body"><h3>${c.name}</h3>
    <div class="meta">${c.team} · ${c.year}</div><div class="drivers">${c.drivers.join(' / ')}</div>
    <div class="extra">Wins that season: ${c.wins}<br>Engine: ${c.engine[0][1]}</div>
    <button>View Full Specifications</button></div></article>`).join('') || '<p>No cars match your search.</p>';
}

// ===== DETAIL PAGE =====
function renderDetail(c){
  const t = c.tyre;
  $('detail-view').innerHTML = `<button onclick="location.hash=''">&larr; Back to archive</button>
  <div class="hero"><div class="img">${carSVG(c)}</div><div><div class="sub">${c.year} SEASON</div><h1>${c.name}</h1>
  <p>${c.team}</p><p>Drivers: ${c.drivers.join(', ')}</p><p>Race numbers: ${c.numbers}</p></div></div>
  <nav class="nav"><a href="#${c.id}" onclick="jump('a');return false">A. General</a><a href="#${c.id}" onclick="jump('b');return false">B. Engine</a><a href="#${c.id}" onclick="jump('c');return false">C. Tyres</a></nav>
  <section class="sec" id="a"><h2>A. GENERAL INFORMATION</h2>${rows(c.general)}</section>
  <section class="sec" id="b"><h2>B. ENGINE &amp; POWER UNIT</h2>${rows(c.engine)}
  <p>Note: the <b>engine manufacturer</b> builds the combustion engine. The <b>power-unit supplier</b> provides the full system; since 2014 this includes the turbo, MGU-K, MGU-H and battery. Earlier eras had engines only.</p></section>
  <section class="sec" id="c"><h2>C. TYRES &amp; WHEELS</h2>${rows([["Tyre supplier",t.supplier],["Wheel specification",t.wheel],["Tyre dimensions",t.dims],["Dry compounds",t.dry],["Wet options",t.wet],["Compound colours",t.marks],["Tyre pressures",null],["Applicable regulations",t.regs]])}
  <div class="chips"><span class="chip" style="background:#eee">Hard</span><span class="chip" style="background:#ffd300">Medium</span><span class="chip" style="background:#ff1e2d">Soft</span><span class="chip" style="background:#3bb54a">Intermediate</span><span class="chip" style="background:#1e90ff">Full wet</span></div>
  <p>Colour chips show the modern Pirelli scheme and apply only to recent seasons.</p>
  <h3>Tyre concepts</h3>${rows(TYRE_CONCEPTS)}</section>`;
}
function jump(id){ $(id).scrollIntoView({behavior:'smooth'}); }

// ===== ROUTER =====
function route(){
  const car = CARS.find(c => c.id === location.hash.slice(1));
  $('gallery-view').hidden = !!car; $('detail-view').hidden = !car;
  if (car){ renderDetail(car); window.scrollTo(0, 0); }
}
['search','season','team','sort'].forEach(id => $(id).addEventListener('input', renderGrid));
window.addEventListener('hashchange', route);
fillFilters(); renderGrid(); route();