/* DaydreamAir data: one gateway (major) airport per country + smaller airports.
   COUNTRIES: ISO|Name|Region|UTC offset|IATA|City|lat|lon
   EXTRA:     ISO|IATA|City|lat|lon|parent airport|UTC offset
   Rule: every airport hangs off a parent. Gateways hang off MEL (the hub);
   smaller airports hang off a major airport in the same country, so you
   always land at the major airport first, then connect on. */
window.COUNTRY_DATA = `
AU|Australia|Oceania|11|MEL|Melbourne|-37.67|144.84
DZ|Algeria|Africa|1|ALG|Algiers|36.69|3.22
AO|Angola|Africa|1|LAD|Luanda|-8.86|13.23
BJ|Benin|Africa|1|COO|Cotonou|6.36|2.38
BW|Botswana|Africa|2|GBE|Gaborone|-24.56|25.92
BF|Burkina Faso|Africa|0|OUA|Ouagadougou|12.35|-1.51
BI|Burundi|Africa|2|BJM|Bujumbura|-3.32|29.32
CV|Cabo Verde|Africa|-1|RAI|Praia|14.92|-23.49
CM|Cameroon|Africa|1|DLA|Douala|4.01|9.72
CF|Central African Republic|Africa|1|BGF|Bangui|4.40|18.52
TD|Chad|Africa|1|NDJ|N'Djamena|12.13|15.03
KM|Comoros|Africa|3|HAH|Moroni|-11.54|43.27
CG|Congo|Africa|1|BZV|Brazzaville|-4.25|15.25
CD|DR Congo|Africa|1|FIH|Kinshasa|-4.39|15.44
CI|Côte d'Ivoire|Africa|0|ABJ|Abidjan|5.26|-3.93
DJ|Djibouti|Africa|3|JIB|Djibouti|11.55|43.16
EG|Egypt|Africa|2|CAI|Cairo|30.12|31.41
GQ|Equatorial Guinea|Africa|1|SSG|Malabo|3.76|8.71
ER|Eritrea|Africa|3|ASM|Asmara|15.29|38.91
SZ|Eswatini|Africa|2|SHO|Manzini|-26.36|31.72
ET|Ethiopia|Africa|3|ADD|Addis Ababa|8.98|38.80
GA|Gabon|Africa|1|LBV|Libreville|0.46|9.41
GM|Gambia|Africa|0|BJL|Banjul|13.34|-16.65
GH|Ghana|Africa|0|ACC|Accra|5.61|-0.17
GN|Guinea|Africa|0|CKY|Conakry|9.58|-13.61
GW|Guinea-Bissau|Africa|0|OXB|Bissau|11.89|-15.65
KE|Kenya|Africa|3|NBO|Nairobi|-1.32|36.93
LS|Lesotho|Africa|2|MSU|Maseru|-29.46|27.55
LR|Liberia|Africa|0|ROB|Monrovia|6.23|-10.36
LY|Libya|Africa|2|TIP|Tripoli|32.66|13.16
MG|Madagascar|Africa|3|TNR|Antananarivo|-18.80|47.48
MW|Malawi|Africa|2|LLW|Lilongwe|-13.79|33.78
ML|Mali|Africa|0|BKO|Bamako|12.53|-7.95
MR|Mauritania|Africa|0|NKC|Nouakchott|18.10|-15.95
MU|Mauritius|Africa|4|MRU|Port Louis|-20.43|57.68
MA|Morocco|Africa|1|CMN|Casablanca|33.37|-7.59
MZ|Mozambique|Africa|2|MPM|Maputo|-25.92|32.57
NA|Namibia|Africa|2|WDH|Windhoek|-22.48|17.46
NE|Niger|Africa|1|NIM|Niamey|13.48|2.18
NG|Nigeria|Africa|1|LOS|Lagos|6.58|3.32
RW|Rwanda|Africa|2|KGL|Kigali|-1.97|30.14
ST|São Tomé and Príncipe|Africa|0|TMS|São Tomé|0.38|6.71
SN|Senegal|Africa|0|DSS|Dakar|14.67|-17.07
SC|Seychelles|Africa|4|SEZ|Victoria|-4.67|55.52
SL|Sierra Leone|Africa|0|FNA|Freetown|8.62|-13.20
SO|Somalia|Africa|3|MGQ|Mogadishu|2.01|45.30
ZA|South Africa|Africa|2|JNB|Johannesburg|-26.14|28.25
SS|South Sudan|Africa|2|JUB|Juba|4.87|31.60
SD|Sudan|Africa|2|KRT|Khartoum|15.59|32.55
TZ|Tanzania|Africa|3|DAR|Dar es Salaam|-6.88|39.20
TG|Togo|Africa|0|LFW|Lomé|6.17|1.25
TN|Tunisia|Africa|1|TUN|Tunis|36.85|10.23
UG|Uganda|Africa|3|EBB|Entebbe|0.04|32.44
ZM|Zambia|Africa|2|LUN|Lusaka|-15.33|28.45
ZW|Zimbabwe|Africa|2|HRE|Harare|-17.93|31.09
AF|Afghanistan|Asia|4.5|KBL|Kabul|34.57|69.21
AM|Armenia|Asia|4|EVN|Yerevan|40.15|44.40
AZ|Azerbaijan|Asia|4|GYD|Baku|40.47|50.05
BH|Bahrain|Asia|3|BAH|Manama|26.27|50.63
BD|Bangladesh|Asia|6|DAC|Dhaka|23.84|90.40
BT|Bhutan|Asia|6|PBH|Paro|27.40|89.42
BN|Brunei|Asia|8|BWN|Bandar Seri Begawan|4.94|114.93
KH|Cambodia|Asia|7|PNH|Phnom Penh|11.55|104.84
CN|China|Asia|8|PEK|Beijing|40.08|116.58
GE|Georgia|Asia|4|TBS|Tbilisi|41.67|44.95
HK|Hong Kong|Asia|8|HKG|Hong Kong|22.31|113.91
IN|India|Asia|5.5|DEL|Delhi|28.56|77.10
ID|Indonesia|Asia|7|CGK|Jakarta|-6.13|106.66
IR|Iran|Asia|3.5|IKA|Tehran|35.42|51.15
IQ|Iraq|Asia|3|BGW|Baghdad|33.26|44.23
IL|Israel|Asia|2|TLV|Tel Aviv|32.01|34.89
JP|Japan|Asia|9|HND|Tokyo|35.55|139.78
JO|Jordan|Asia|3|AMM|Amman|31.72|35.99
KZ|Kazakhstan|Asia|5|ALA|Almaty|43.35|77.04
KW|Kuwait|Asia|3|KWI|Kuwait City|29.23|47.97
KG|Kyrgyzstan|Asia|6|FRU|Bishkek|43.06|74.48
LA|Laos|Asia|7|VTE|Vientiane|17.99|102.56
LB|Lebanon|Asia|2|BEY|Beirut|33.82|35.49
MO|Macao|Asia|8|MFM|Macao|22.15|113.59
MY|Malaysia|Asia|8|KUL|Kuala Lumpur|2.75|101.71
MV|Maldives|Asia|5|MLE|Malé|4.19|73.53
MN|Mongolia|Asia|8|UBN|Ulaanbaatar|47.65|106.82
MM|Myanmar|Asia|6.5|RGN|Yangon|16.91|96.13
NP|Nepal|Asia|5.75|KTM|Kathmandu|27.70|85.36
KP|North Korea|Asia|9|FNJ|Pyongyang|39.22|125.67
OM|Oman|Asia|4|MCT|Muscat|23.59|58.28
PK|Pakistan|Asia|5|KHI|Karachi|24.91|67.16
PH|Philippines|Asia|8|MNL|Manila|14.51|121.02
QA|Qatar|Asia|3|DOH|Doha|25.27|51.61
SA|Saudi Arabia|Asia|3|RUH|Riyadh|24.96|46.70
SG|Singapore|Asia|8|SIN|Singapore|1.36|103.99
KR|South Korea|Asia|9|ICN|Seoul|37.46|126.44
LK|Sri Lanka|Asia|5.5|CMB|Colombo|7.18|79.88
SY|Syria|Asia|2|DAM|Damascus|33.41|36.52
TW|Taiwan|Asia|8|TPE|Taipei|25.08|121.23
TJ|Tajikistan|Asia|5|DYU|Dushanbe|38.54|68.82
TH|Thailand|Asia|7|BKK|Bangkok|13.69|100.75
TL|Timor-Leste|Asia|9|DIL|Dili|-8.55|125.52
TR|Türkiye|Asia|3|IST|Istanbul|41.26|28.74
TM|Turkmenistan|Asia|5|ASB|Ashgabat|37.99|58.36
AE|United Arab Emirates|Asia|4|DXB|Dubai|25.25|55.36
UZ|Uzbekistan|Asia|5|TAS|Tashkent|41.26|69.28
VN|Vietnam|Asia|7|SGN|Ho Chi Minh City|10.82|106.65
YE|Yemen|Asia|3|ADE|Aden|12.83|45.03
AL|Albania|Europe|1|TIA|Tirana|41.41|19.72
AD|Andorra|Europe|1|LEU|Andorra la Vella|42.34|1.41
AT|Austria|Europe|1|VIE|Vienna|48.11|16.57
BY|Belarus|Europe|3|MSQ|Minsk|53.88|28.03
BE|Belgium|Europe|1|BRU|Brussels|50.90|4.48
BA|Bosnia and Herzegovina|Europe|1|SJJ|Sarajevo|43.82|18.33
BG|Bulgaria|Europe|2|SOF|Sofia|42.70|23.41
HR|Croatia|Europe|1|ZAG|Zagreb|45.74|16.07
CY|Cyprus|Europe|2|LCA|Larnaca|34.88|33.62
CZ|Czechia|Europe|1|PRG|Prague|50.10|14.26
DK|Denmark|Europe|1|CPH|Copenhagen|55.62|12.66
EE|Estonia|Europe|2|TLL|Tallinn|59.41|24.83
FI|Finland|Europe|2|HEL|Helsinki|60.32|24.96
FR|France|Europe|1|CDG|Paris|49.01|2.55
DE|Germany|Europe|1|FRA|Frankfurt|50.03|8.57
GR|Greece|Europe|2|ATH|Athens|37.94|23.94
HU|Hungary|Europe|1|BUD|Budapest|47.44|19.26
IS|Iceland|Europe|0|KEF|Reykjavík|63.99|-22.62
IE|Ireland|Europe|0|DUB|Dublin|53.43|-6.25
IT|Italy|Europe|1|FCO|Rome|41.80|12.25
XK|Kosovo|Europe|1|PRN|Pristina|42.57|21.04
LV|Latvia|Europe|2|RIX|Riga|56.92|23.97
LT|Lithuania|Europe|2|VNO|Vilnius|54.63|25.29
LU|Luxembourg|Europe|1|LUX|Luxembourg|49.63|6.20
MT|Malta|Europe|1|MLA|Valletta|35.86|14.48
MD|Moldova|Europe|2|KIV|Chișinău|46.93|28.93
ME|Montenegro|Europe|1|TGD|Podgorica|42.36|19.25
NL|Netherlands|Europe|1|AMS|Amsterdam|52.31|4.76
MK|North Macedonia|Europe|1|SKP|Skopje|41.96|21.62
NO|Norway|Europe|1|OSL|Oslo|60.19|11.10
PL|Poland|Europe|1|WAW|Warsaw|52.17|20.97
PT|Portugal|Europe|0|LIS|Lisbon|38.77|-9.13
RO|Romania|Europe|2|OTP|Bucharest|44.57|26.08
RU|Russia|Europe|3|SVO|Moscow|55.97|37.41
RS|Serbia|Europe|1|BEG|Belgrade|44.82|20.31
SK|Slovakia|Europe|1|BTS|Bratislava|48.17|17.21
SI|Slovenia|Europe|1|LJU|Ljubljana|46.22|14.46
ES|Spain|Europe|1|MAD|Madrid|40.47|-3.56
SE|Sweden|Europe|1|ARN|Stockholm|59.65|17.92
CH|Switzerland|Europe|1|ZRH|Zürich|47.46|8.55
UA|Ukraine|Europe|2|KBP|Kyiv|50.35|30.89
GB|United Kingdom|Europe|0|LHR|London|51.47|-0.45
AG|Antigua and Barbuda|North America|-4|ANU|St. John's|17.14|-61.79
BS|Bahamas|North America|-5|NAS|Nassau|25.04|-77.47
BB|Barbados|North America|-4|BGI|Bridgetown|13.07|-59.49
BZ|Belize|North America|-6|BZE|Belize City|17.54|-88.31
CA|Canada|North America|-8|YVR|Vancouver|49.19|-123.18
CR|Costa Rica|North America|-6|SJO|San José|9.99|-84.21
CU|Cuba|North America|-5|HAV|Havana|22.99|-82.41
DM|Dominica|North America|-4|DOM|Marigot|15.55|-61.30
DO|Dominican Republic|North America|-4|SDQ|Santo Domingo|18.43|-69.67
SV|El Salvador|North America|-6|SAL|San Salvador|13.44|-89.06
GD|Grenada|North America|-4|GND|St. George's|12.00|-61.79
GT|Guatemala|North America|-6|GUA|Guatemala City|14.58|-90.53
HT|Haiti|North America|-5|PAP|Port-au-Prince|18.58|-72.29
HN|Honduras|North America|-6|TGU|Tegucigalpa|14.06|-87.22
JM|Jamaica|North America|-5|KIN|Kingston|17.94|-76.79
MX|Mexico|North America|-6|MEX|Mexico City|19.44|-99.07
NI|Nicaragua|North America|-6|MGA|Managua|12.14|-86.17
PA|Panama|North America|-5|PTY|Panama City|9.07|-79.38
KN|Saint Kitts and Nevis|North America|-4|SKB|Basseterre|17.31|-62.72
LC|Saint Lucia|North America|-4|UVF|Vieux Fort|13.73|-60.95
VC|Saint Vincent and the Grenadines|North America|-4|SVD|Kingstown|13.14|-61.21
TT|Trinidad and Tobago|North America|-4|POS|Port of Spain|10.60|-61.34
US|United States|North America|-8|LAX|Los Angeles|33.94|-118.41
AR|Argentina|South America|-3|EZE|Buenos Aires|-34.82|-58.54
BO|Bolivia|South America|-4|VVI|Santa Cruz|-17.64|-63.14
BR|Brazil|South America|-3|GRU|São Paulo|-23.43|-46.47
CL|Chile|South America|-3|SCL|Santiago|-33.39|-70.79
CO|Colombia|South America|-5|BOG|Bogotá|4.70|-74.15
EC|Ecuador|South America|-5|UIO|Quito|-0.13|-78.36
GY|Guyana|South America|-4|GEO|Georgetown|6.50|-58.25
PY|Paraguay|South America|-4|ASU|Asunción|-25.24|-57.52
PE|Peru|South America|-5|LIM|Lima|-12.02|-77.11
SR|Suriname|South America|-3|PBM|Paramaribo|5.45|-55.19
UY|Uruguay|South America|-3|MVD|Montevideo|-34.84|-56.03
VE|Venezuela|South America|-4|CCS|Caracas|10.60|-66.99
FJ|Fiji|Oceania|12|NAN|Nadi|-17.76|177.44
KI|Kiribati|Oceania|12|TRW|Tarawa|1.38|173.15
MH|Marshall Islands|Oceania|12|MAJ|Majuro|7.07|171.27
FM|Micronesia|Oceania|11|PNI|Pohnpei|6.98|158.21
NR|Nauru|Oceania|12|INU|Nauru|-0.55|166.92
NZ|New Zealand|Oceania|13|AKL|Auckland|-37.01|174.79
PW|Palau|Oceania|9|ROR|Koror|7.37|134.54
PG|Papua New Guinea|Oceania|10|POM|Port Moresby|-9.44|147.22
WS|Samoa|Oceania|13|APW|Apia|-13.83|-172.01
SB|Solomon Islands|Oceania|11|HIR|Honiara|-9.43|160.05
TO|Tonga|Oceania|13|TBU|Nuku'alofa|-21.24|-175.15
TV|Tuvalu|Oceania|12|FUN|Funafuti|-8.52|179.20
VU|Vanuatu|Oceania|11|VLI|Port Vila|-17.70|168.32
`;

window.EXTRA_DATA = `
AU|SYD|Sydney|-33.94|151.18|MEL|11
AU|BNE|Brisbane|-27.38|153.12|MEL|10
AU|PER|Perth|-31.94|115.97|MEL|8
AU|ADL|Adelaide|-34.95|138.53|MEL|10.5
AU|CBR|Canberra|-35.31|149.19|MEL|11
AU|HBA|Hobart|-42.84|147.51|MEL|11
AU|DRW|Darwin|-12.41|130.88|MEL|9.5
AU|OOL|Gold Coast|-28.16|153.51|MEL|10
AU|CNS|Cairns|-16.89|145.76|MEL|10
AU|LST|Launceston|-41.54|147.21|HBA|11
AU|ASP|Alice Springs|-23.81|133.90|ADL|9.5
AU|AYQ|Uluru|-25.19|130.98|ADL|9.5
AU|MQL|Mildura|-34.23|142.09|ADL|10.5
AU|TSV|Townsville|-19.25|146.77|BNE|10
AU|MCY|Sunshine Coast|-26.60|153.09|BNE|10
AU|PPP|Whitsunday Coast|-20.50|148.55|BNE|10
AU|BME|Broome|-17.95|122.23|PER|8
AU|KTA|Karratha|-20.71|116.77|PER|8
AU|KGI|Kalgoorlie|-30.79|121.46|PER|8
AU|ZNE|Newman|-23.42|119.80|PER|8
AU|ABX|Albury|-36.07|146.96|SYD|11
AU|BNK|Ballina Byron|-28.83|153.56|OOL|10
US|JFK|New York|40.64|-73.78|LAX|-5
US|SFO|San Francisco|37.62|-122.38|LAX|-8
US|SEA|Seattle|47.45|-122.31|LAX|-8
US|LAS|Las Vegas|36.08|-115.15|LAX|-8
US|HNL|Honolulu|21.32|-157.92|LAX|-10
US|ORD|Chicago|41.98|-87.90|LAX|-6
US|DFW|Dallas|32.90|-97.04|LAX|-6
US|ATL|Atlanta|33.64|-84.43|LAX|-5
US|MIA|Miami|25.79|-80.29|LAX|-5
US|DEN|Denver|39.86|-104.67|LAX|-7
US|BOS|Boston|42.36|-71.01|LAX|-5
US|ANC|Anchorage|61.17|-150.00|SEA|-9
CA|YYZ|Toronto|43.68|-79.63|YVR|-5
CA|YUL|Montréal|45.47|-73.74|YVR|-5
CA|YYC|Calgary|51.11|-114.02|YVR|-7
CA|YEG|Edmonton|53.31|-113.58|YYC|-7
CA|YHZ|Halifax|44.88|-63.51|YYZ|-4
CA|YXY|Whitehorse|60.71|-135.07|YVR|-8
GB|MAN|Manchester|53.35|-2.27|LHR|0
GB|EDI|Edinburgh|55.95|-3.37|LHR|0
GB|BHX|Birmingham|52.45|-1.75|LHR|0
GB|GLA|Glasgow|55.87|-4.43|EDI|0
GB|BFS|Belfast|54.66|-6.22|LHR|0
FR|NCE|Nice|43.66|7.22|CDG|1
FR|LYS|Lyon|45.73|5.08|CDG|1
FR|MRS|Marseille|43.44|5.22|CDG|1
FR|TLS|Toulouse|43.63|1.37|CDG|1
FR|BIA|Bastia|42.55|9.48|NCE|1
DE|MUC|Munich|48.35|11.79|FRA|1
DE|BER|Berlin|52.36|13.50|FRA|1
DE|HAM|Hamburg|53.63|9.99|FRA|1
DE|DUS|Düsseldorf|51.29|6.77|FRA|1
IT|MXP|Milan|45.63|8.72|FCO|1
IT|VCE|Venice|45.51|12.35|FCO|1
IT|NAP|Naples|40.89|14.29|FCO|1
IT|CTA|Catania|37.47|15.07|FCO|1
IT|OLB|Olbia|40.90|9.52|FCO|1
ES|BCN|Barcelona|41.30|2.08|MAD|1
ES|AGP|Málaga|36.67|-4.50|MAD|1
ES|PMI|Palma|39.55|2.74|BCN|1
ES|SVQ|Seville|37.42|-5.90|MAD|1
ES|TFS|Tenerife South|28.04|-16.57|MAD|0
JP|KIX|Osaka|34.43|135.24|HND|9
JP|NGO|Nagoya|34.86|136.81|HND|9
JP|CTS|Sapporo|42.78|141.69|HND|9
JP|FUK|Fukuoka|33.59|130.45|HND|9
JP|OKA|Okinawa|26.20|127.65|HND|9
CN|PVG|Shanghai|31.14|121.81|PEK|8
CN|CAN|Guangzhou|23.39|113.30|PEK|8
CN|CTU|Chengdu|30.58|103.95|PEK|8
CN|SZX|Shenzhen|22.64|113.81|CAN|8
CN|XIY|Xi'an|34.45|108.75|PEK|8
CN|URC|Ürümqi|43.91|87.47|PEK|8
IN|BOM|Mumbai|19.09|72.87|DEL|5.5
IN|BLR|Bengaluru|13.20|77.71|DEL|5.5
IN|MAA|Chennai|12.99|80.17|DEL|5.5
IN|CCU|Kolkata|22.65|88.45|DEL|5.5
IN|GOI|Goa|15.38|73.83|BOM|5.5
ID|DPS|Bali|-8.75|115.17|CGK|8
ID|SUB|Surabaya|-7.38|112.79|CGK|7
ID|JOG|Yogyakarta|-7.79|110.43|CGK|7
ID|MDC|Manado|1.55|124.93|CGK|8
ID|DJJ|Jayapura|-2.58|140.52|CGK|9
NZ|CHC|Christchurch|-43.49|172.53|AKL|13
NZ|WLG|Wellington|-41.33|174.81|AKL|13
NZ|ZQN|Queenstown|-45.02|168.74|AKL|13
NZ|DUD|Dunedin|-45.93|170.20|CHC|13
PH|CEB|Cebu|10.31|123.98|MNL|8
PH|DVO|Davao|7.13|125.65|MNL|8
PH|MPH|Boracay (Caticlan)|11.92|121.95|MNL|8
TH|HKT|Phuket|8.11|98.31|BKK|7
TH|CNX|Chiang Mai|18.77|98.96|BKK|7
TH|USM|Koh Samui|9.55|100.06|BKK|7
MY|PEN|Penang|5.30|100.28|KUL|8
MY|BKI|Kota Kinabalu|5.94|116.05|KUL|8
MY|KCH|Kuching|1.49|110.34|KUL|8
VN|HAN|Hanoi|21.22|105.81|SGN|7
VN|DAD|Da Nang|16.04|108.20|SGN|7
VN|PQC|Phú Quốc|10.17|103.99|SGN|7
KR|PUS|Busan|35.18|128.94|ICN|9
KR|CJU|Jeju|33.51|126.49|ICN|9
ZA|CPT|Cape Town|-33.97|18.60|JNB|2
ZA|DUR|Durban|-29.61|31.12|JNB|2
ZA|PLZ|Gqeberha|-33.98|25.62|CPT|2
BR|GIG|Rio de Janeiro|-22.81|-43.25|GRU|-3
BR|BSB|Brasília|-15.87|-47.92|GRU|-3
BR|SSA|Salvador|-12.91|-38.33|GRU|-3
BR|FOR|Fortaleza|-3.78|-38.53|GRU|-3
BR|MAO|Manaus|-3.04|-60.05|BSB|-4
AR|COR|Córdoba|-31.32|-64.21|EZE|-3
AR|MDZ|Mendoza|-32.83|-68.80|EZE|-3
AR|BRC|Bariloche|-41.15|-71.16|EZE|-3
AR|USH|Ushuaia|-54.84|-68.30|EZE|-3
MX|CUN|Cancún|21.04|-86.87|MEX|-5
MX|GDL|Guadalajara|20.52|-103.31|MEX|-6
MX|MTY|Monterrey|25.78|-100.11|MEX|-6
MX|SJD|Los Cabos|23.15|-109.72|MEX|-7
TR|AYT|Antalya|36.90|30.80|IST|3
TR|ESB|Ankara|40.13|32.99|IST|3
TR|ADB|İzmir|38.29|27.15|IST|3
EG|HRG|Hurghada|27.18|33.80|CAI|2
EG|SSH|Sharm El Sheikh|27.98|34.39|CAI|2
EG|LXR|Luxor|25.67|32.71|CAI|2
AE|AUH|Abu Dhabi|24.43|54.65|DXB|4
AE|SHJ|Sharjah|25.33|55.52|DXB|4
SA|JED|Jeddah|21.68|39.16|RUH|3
SA|DMM|Dammam|26.47|49.80|RUH|3
RU|LED|Saint Petersburg|59.80|30.26|SVO|3
RU|SVX|Yekaterinburg|56.74|60.80|SVO|5
RU|VVO|Vladivostok|43.40|132.15|SVO|10
PG|LAE|Lae|-6.57|146.73|POM|10
PG|RAB|Rabaul|-4.34|152.38|POM|10
PG|HGU|Mount Hagen|-5.83|144.30|POM|10
FJ|SUV|Suva|-18.04|178.56|NAN|12
FJ|LBS|Labasa|-16.47|179.34|NAN|12
CL|PMC|Puerto Montt|-41.44|-73.09|SCL|-3
CL|PUQ|Punta Arenas|-53.00|-70.85|SCL|-3
CL|IPC|Easter Island|-27.16|-109.42|SCL|-6
PE|CUZ|Cusco|-13.54|-71.94|LIM|-5
PE|AQP|Arequipa|-16.34|-71.58|LIM|-5
CO|MDE|Medellín|6.16|-75.42|BOG|-5
CO|CTG|Cartagena|10.44|-75.51|BOG|-5
GR|JTR|Santorini|36.40|25.48|ATH|2
GR|HER|Heraklion|35.34|25.18|ATH|2
GR|RHO|Rhodes|36.41|28.09|ATH|2
GR|CFU|Corfu|39.60|19.91|ATH|2
PT|OPO|Porto|41.24|-8.68|LIS|0
PT|FAO|Faro|37.01|-7.97|LIS|0
PT|FNC|Madeira|32.69|-16.77|LIS|0
NO|BGO|Bergen|60.29|5.22|OSL|1
NO|TOS|Tromsø|69.68|18.92|OSL|1
SE|GOT|Gothenburg|57.66|12.28|ARN|1
SE|KRN|Kiruna|67.82|20.34|ARN|1
CH|GVA|Geneva|46.24|6.11|ZRH|1
AT|SZG|Salzburg|47.79|13.00|VIE|1
AT|INN|Innsbruck|47.26|11.34|VIE|1
IE|SNN|Shannon|52.70|-8.92|DUB|0
IE|ORK|Cork|51.84|-8.49|DUB|0
NG|ABV|Abuja|9.01|7.26|LOS|1
KE|MBA|Mombasa|-4.03|39.59|NBO|3
TZ|JRO|Kilimanjaro|-3.43|37.07|DAR|3
TZ|ZNZ|Zanzibar|-6.22|39.22|DAR|3
MA|RAK|Marrakesh|31.61|-8.04|CMN|1
MA|FEZ|Fès|33.93|-4.98|CMN|1
ET|LLI|Lalibela|11.98|38.98|ADD|3
IS|AEY|Akureyri|65.66|-18.07|KEF|0
FI|RVN|Rovaniemi|66.56|25.83|HEL|2
DK|BLL|Billund|55.74|9.15|CPH|1
MV|GAN|Gan Island|-0.69|73.16|MLE|5
NP|PKR|Pokhara|28.20|83.98|KTM|5.75
UZ|SKD|Samarkand|39.70|66.98|TAS|5
KZ|NQZ|Astana|51.02|71.47|ALA|5
PK|LHE|Lahore|31.52|74.40|KHI|5
PK|ISB|Islamabad|33.55|72.83|KHI|5
BD|CGP|Chittagong|22.25|91.81|DAC|6
MM|MDL|Mandalay|21.70|95.98|RGN|6.5
KH|REP|Siem Reap|13.41|103.81|PNH|7
LA|LPQ|Luang Prabang|19.90|102.16|VTE|7
TW|KHH|Kaohsiung|22.58|120.35|TPE|8
ZW|VFA|Victoria Falls|-18.10|25.84|HRE|2
BW|MUB|Maun|-19.97|23.43|GBE|2
MG|NOS|Nosy Be|-13.31|48.31|TNR|3
SC|PRI|Praslin|-4.32|55.69|SEZ|4
CV|SID|Sal|16.74|-22.95|RAI|-1
EC|GPS|Galápagos|-0.45|-90.27|UIO|-6
CU|VRA|Varadero|23.03|-81.44|HAV|-5
DO|PUJ|Punta Cana|18.57|-68.36|SDQ|-4
JM|MBJ|Montego Bay|18.50|-77.91|KIN|-5
BS|FPO|Freeport|26.56|-78.70|NAS|-5
TT|TAB|Tobago|11.15|-60.83|POS|-4
PA|BOC|Bocas del Toro|9.34|-82.25|PTY|-5
CR|LIR|Liberia|10.59|-85.54|SJO|-6
PL|KRK|Kraków|50.08|19.78|WAW|1
RO|CLJ|Cluj-Napoca|46.79|23.69|OTP|2
BG|VAR|Varna|43.23|27.83|SOF|2
HR|SPU|Split|43.54|16.30|ZAG|1
HR|DBV|Dubrovnik|42.56|18.27|ZAG|1
UA|ODS|Odesa|46.43|30.68|KBP|2
`;
