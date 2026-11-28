/* Countries with their gl code, sensible default language(s),
 * and canonical city names for uule targeting.
 * Canonical names must match Google's geotargets format:
 * "City,Region,Country" (or "City,Country"). A name Google does not
 * recognize is silently ignored and the search falls back to country-level.
 *
 * The original detailed multi-city entries are kept; the bulk-added
 * countries carry their capital as a best-effort canonical name — verify
 * against Google's geotargets CSV if you need reliable city-level uule.
 *
 * Sorted alphabetically by country name for an easy-to-scan dropdown. */
const COUNTRIES = [
  { gl: "af", name: "Afghanistan", langs: ["fa", "ps", "en"], cities: [
    { label: "Kabul", canonical: "Kabul,Kabul,Afghanistan" }
  ]},
  { gl: "al", name: "Albania", langs: ["sq", "en"], cities: [
    { label: "Tirana", canonical: "Tirana,Tirana,Albania" }
  ]},
  { gl: "dz", name: "Algeria", langs: ["ar", "fr"], cities: [
    { label: "Algiers", canonical: "Algiers,Algiers,Algeria" }
  ]},
  { gl: "ad", name: "Andorra", langs: ["ca", "es", "fr"], cities: [
    { label: "Andorra la Vella", canonical: "Andorra la Vella,Andorra" }
  ]},
  { gl: "ao", name: "Angola", langs: ["pt"], cities: [
    { label: "Luanda", canonical: "Luanda,Luanda,Angola" }
  ]},
  { gl: "ar", name: "Argentina", langs: ["es", "en"], cities: [
    { label: "Buenos Aires", canonical: "Buenos Aires,Buenos Aires,Argentina" },
    { label: "Cordoba", canonical: "Cordoba,Cordoba,Argentina" }
  ]},
  { gl: "am", name: "Armenia", langs: ["hy", "ru", "en"], cities: [
    { label: "Yerevan", canonical: "Yerevan,Yerevan,Armenia" }
  ]},
  { gl: "au", name: "Australia", langs: ["en"], cities: [
    { label: "Sydney", canonical: "Sydney,New South Wales,Australia" },
    { label: "Melbourne", canonical: "Melbourne,Victoria,Australia" }
  ]},
  { gl: "at", name: "Austria", langs: ["de", "en"], cities: [
    { label: "Vienna", canonical: "Vienna,Vienna,Austria" }
  ]},
  { gl: "az", name: "Azerbaijan", langs: ["az", "ru", "en"], cities: [
    { label: "Baku", canonical: "Baku,Baku,Azerbaijan" }
  ]},
  { gl: "bs", name: "Bahamas", langs: ["en"], cities: [
    { label: "Nassau", canonical: "Nassau,Bahamas" }
  ]},
  { gl: "bh", name: "Bahrain", langs: ["ar", "en"], cities: [
    { label: "Manama", canonical: "Manama,Bahrain" }
  ]},
  { gl: "bd", name: "Bangladesh", langs: ["bn", "en"], cities: [
    { label: "Dhaka", canonical: "Dhaka,Dhaka Division,Bangladesh" }
  ]},
  { gl: "bb", name: "Barbados", langs: ["en"], cities: [
    { label: "Bridgetown", canonical: "Bridgetown,Barbados" }
  ]},
  { gl: "by", name: "Belarus", langs: ["be", "ru"], cities: [
    { label: "Minsk", canonical: "Minsk,Minsk,Belarus" }
  ]},
  { gl: "be", name: "Belgium", langs: ["nl", "fr", "de", "en"], cities: [
    { label: "Brussels", canonical: "Brussels,Brussels,Belgium" }
  ]},
  { gl: "bz", name: "Belize", langs: ["en", "es"], cities: [
    { label: "Belmopan", canonical: "Belmopan,Belize" }
  ]},
  { gl: "bj", name: "Benin", langs: ["fr"], cities: [
    { label: "Porto-Novo", canonical: "Porto-Novo,Benin" }
  ]},
  { gl: "bt", name: "Bhutan", langs: ["en"], cities: [
    { label: "Thimphu", canonical: "Thimphu,Bhutan" }
  ]},
  { gl: "bo", name: "Bolivia", langs: ["es"], cities: [
    { label: "La Paz", canonical: "La Paz,La Paz,Bolivia" }
  ]},
  { gl: "ba", name: "Bosnia and Herzegovina", langs: ["bs", "hr", "sr"], cities: [
    { label: "Sarajevo", canonical: "Sarajevo,Bosnia and Herzegovina" }
  ]},
  { gl: "bw", name: "Botswana", langs: ["en"], cities: [
    { label: "Gaborone", canonical: "Gaborone,Botswana" }
  ]},
  { gl: "br", name: "Brazil", langs: ["pt", "en"], cities: [
    { label: "Sao Paulo", canonical: "Sao Paulo,State of Sao Paulo,Brazil" },
    { label: "Rio de Janeiro", canonical: "Rio de Janeiro,State of Rio de Janeiro,Brazil" }
  ]},
  { gl: "bn", name: "Brunei", langs: ["ms", "en"], cities: [
    { label: "Bandar Seri Begawan", canonical: "Bandar Seri Begawan,Brunei" }
  ]},
  { gl: "bg", name: "Bulgaria", langs: ["bg", "en"], cities: [
    { label: "Sofia", canonical: "Sofia,Sofia City Province,Bulgaria" }
  ]},
  { gl: "bf", name: "Burkina Faso", langs: ["fr"], cities: [
    { label: "Ouagadougou", canonical: "Ouagadougou,Burkina Faso" }
  ]},
  { gl: "bi", name: "Burundi", langs: ["fr", "en"], cities: [
    { label: "Gitega", canonical: "Gitega,Burundi" }
  ]},
  { gl: "kh", name: "Cambodia", langs: ["km", "en"], cities: [
    { label: "Phnom Penh", canonical: "Phnom Penh,Cambodia" }
  ]},
  { gl: "cm", name: "Cameroon", langs: ["fr", "en"], cities: [
    { label: "Yaounde", canonical: "Yaounde,Cameroon" }
  ]},
  { gl: "ca", name: "Canada", langs: ["en", "fr"], cities: [
    { label: "Toronto", canonical: "Toronto,Ontario,Canada" },
    { label: "Vancouver", canonical: "Vancouver,British Columbia,Canada" },
    { label: "Montreal", canonical: "Montreal,Quebec,Canada" }
  ]},
  { gl: "cv", name: "Cape Verde", langs: ["pt"], cities: [
    { label: "Praia", canonical: "Praia,Cape Verde" }
  ]},
  { gl: "cf", name: "Central African Republic", langs: ["fr"], cities: [
    { label: "Bangui", canonical: "Bangui,Central African Republic" }
  ]},
  { gl: "td", name: "Chad", langs: ["fr", "ar"], cities: [
    { label: "N'Djamena", canonical: "N'Djamena,Chad" }
  ]},
  { gl: "cl", name: "Chile", langs: ["es", "en"], cities: [
    { label: "Santiago", canonical: "Santiago,Santiago Metropolitan Region,Chile" }
  ]},
  { gl: "cn", name: "China", langs: ["zh", "en"], cities: [
    { label: "Beijing", canonical: "Beijing,Beijing,China" },
    { label: "Shanghai", canonical: "Shanghai,Shanghai,China" }
  ]},
  { gl: "co", name: "Colombia", langs: ["es", "en"], cities: [
    { label: "Bogota", canonical: "Bogota,Bogota,Colombia" }
  ]},
  { gl: "km", name: "Comoros", langs: ["ar", "fr"], cities: [
    { label: "Moroni", canonical: "Moroni,Comoros" }
  ]},
  { gl: "cg", name: "Congo (Republic)", langs: ["fr"], cities: [
    { label: "Brazzaville", canonical: "Brazzaville,Congo" }
  ]},
  { gl: "cd", name: "Congo (DR)", langs: ["fr"], cities: [
    { label: "Kinshasa", canonical: "Kinshasa,Democratic Republic of the Congo" }
  ]},
  { gl: "cr", name: "Costa Rica", langs: ["es", "en"], cities: [
    { label: "San Jose", canonical: "San Jose,San Jose Province,Costa Rica" }
  ]},
  { gl: "hr", name: "Croatia", langs: ["hr", "en"], cities: [
    { label: "Zagreb", canonical: "Zagreb,Croatia" }
  ]},
  { gl: "cu", name: "Cuba", langs: ["es"], cities: [
    { label: "Havana", canonical: "Havana,Cuba" }
  ]},
  { gl: "cy", name: "Cyprus", langs: ["el", "tr", "en"], cities: [
    { label: "Nicosia", canonical: "Nicosia,Cyprus" }
  ]},
  { gl: "cz", name: "Czechia", langs: ["cs", "en"], cities: [
    { label: "Prague", canonical: "Prague,Prague,Czechia" }
  ]},
  { gl: "dk", name: "Denmark", langs: ["da", "en"], cities: [
    { label: "Copenhagen", canonical: "Copenhagen,Capital Region of Denmark,Denmark" }
  ]},
  { gl: "dj", name: "Djibouti", langs: ["fr", "ar"], cities: [
    { label: "Djibouti", canonical: "Djibouti,Djibouti" }
  ]},
  { gl: "do", name: "Dominican Republic", langs: ["es"], cities: [
    { label: "Santo Domingo", canonical: "Santo Domingo,Dominican Republic" }
  ]},
  { gl: "ec", name: "Ecuador", langs: ["es"], cities: [
    { label: "Quito", canonical: "Quito,Pichincha,Ecuador" }
  ]},
  { gl: "eg", name: "Egypt", langs: ["ar", "en"], cities: [
    { label: "Cairo", canonical: "Cairo,Cairo Governorate,Egypt" }
  ]},
  { gl: "sv", name: "El Salvador", langs: ["es"], cities: [
    { label: "San Salvador", canonical: "San Salvador,El Salvador" }
  ]},
  { gl: "gq", name: "Equatorial Guinea", langs: ["es", "fr"], cities: [
    { label: "Malabo", canonical: "Malabo,Equatorial Guinea" }
  ]},
  { gl: "er", name: "Eritrea", langs: ["ti", "ar", "en"], cities: [
    { label: "Asmara", canonical: "Asmara,Eritrea" }
  ]},
  { gl: "ee", name: "Estonia", langs: ["et", "ru", "en"], cities: [
    { label: "Tallinn", canonical: "Tallinn,Estonia" }
  ]},
  { gl: "sz", name: "Eswatini", langs: ["en"], cities: [
    { label: "Mbabane", canonical: "Mbabane,Eswatini" }
  ]},
  { gl: "et", name: "Ethiopia", langs: ["am", "en"], cities: [
    { label: "Addis Ababa", canonical: "Addis Ababa,Ethiopia" }
  ]},
  { gl: "fj", name: "Fiji", langs: ["en"], cities: [
    { label: "Suva", canonical: "Suva,Fiji" }
  ]},
  { gl: "fi", name: "Finland", langs: ["fi", "sv", "en"], cities: [
    { label: "Helsinki", canonical: "Helsinki,Uusimaa,Finland" }
  ]},
  { gl: "fr", name: "France", langs: ["fr", "en"], cities: [
    { label: "Paris", canonical: "Paris,Ile-de-France,France" },
    { label: "Lyon", canonical: "Lyon,Auvergne-Rhone-Alpes,France" }
  ]},
  { gl: "ga", name: "Gabon", langs: ["fr"], cities: [
    { label: "Libreville", canonical: "Libreville,Gabon" }
  ]},
  { gl: "gm", name: "Gambia", langs: ["en"], cities: [
    { label: "Banjul", canonical: "Banjul,Gambia" }
  ]},
  { gl: "ge", name: "Georgia", langs: ["ka", "ru", "en"], cities: [
    { label: "Tbilisi", canonical: "Tbilisi,Tbilisi,Georgia" }
  ]},
  { gl: "de", name: "Germany", langs: ["de", "en"], cities: [
    { label: "Berlin", canonical: "Berlin,Berlin,Germany" },
    { label: "Munich", canonical: "Munich,Bavaria,Germany" }
  ]},
  { gl: "gh", name: "Ghana", langs: ["en"], cities: [
    { label: "Accra", canonical: "Accra,Greater Accra Region,Ghana" }
  ]},
  { gl: "gr", name: "Greece", langs: ["el", "en"], cities: [
    { label: "Athens", canonical: "Athens,Attica,Greece" }
  ]},
  { gl: "gt", name: "Guatemala", langs: ["es"], cities: [
    { label: "Guatemala City", canonical: "Guatemala City,Guatemala" }
  ]},
  { gl: "gn", name: "Guinea", langs: ["fr"], cities: [
    { label: "Conakry", canonical: "Conakry,Guinea" }
  ]},
  { gl: "gw", name: "Guinea-Bissau", langs: ["pt"], cities: [
    { label: "Bissau", canonical: "Bissau,Guinea-Bissau" }
  ]},
  { gl: "gy", name: "Guyana", langs: ["en"], cities: [
    { label: "Georgetown", canonical: "Georgetown,Guyana" }
  ]},
  { gl: "ht", name: "Haiti", langs: ["fr"], cities: [
    { label: "Port-au-Prince", canonical: "Port-au-Prince,Haiti" }
  ]},
  { gl: "hn", name: "Honduras", langs: ["es"], cities: [
    { label: "Tegucigalpa", canonical: "Tegucigalpa,Honduras" }
  ]},
  { gl: "hk", name: "Hong Kong", langs: ["zh", "en"], cities: [
    { label: "Hong Kong", canonical: "Hong Kong,Hong Kong" }
  ]},
  { gl: "hu", name: "Hungary", langs: ["hu", "en"], cities: [
    { label: "Budapest", canonical: "Budapest,Budapest,Hungary" }
  ]},
  { gl: "is", name: "Iceland", langs: ["is", "en"], cities: [
    { label: "Reykjavik", canonical: "Reykjavik,Iceland" }
  ]},
  { gl: "in", name: "India", langs: ["en", "hi"], cities: [
    { label: "Mumbai", canonical: "Mumbai,Maharashtra,India" },
    { label: "Delhi", canonical: "Delhi,Delhi,India" }
  ]},
  { gl: "id", name: "Indonesia", langs: ["id", "en"], cities: [
    { label: "Jakarta", canonical: "Jakarta,Jakarta,Indonesia" }
  ]},
  { gl: "ir", name: "Iran", langs: ["fa", "en"], cities: [
    { label: "Tehran", canonical: "Tehran,Tehran Province,Iran" }
  ]},
  { gl: "iq", name: "Iraq", langs: ["ar", "en"], cities: [
    { label: "Baghdad", canonical: "Baghdad,Baghdad,Iraq" }
  ]},
  { gl: "ie", name: "Ireland", langs: ["en"], cities: [
    { label: "Dublin", canonical: "Dublin,County Dublin,Ireland" }
  ]},
  { gl: "il", name: "Israel", langs: ["he", "ar", "en"], cities: [
    { label: "Tel Aviv", canonical: "Tel Aviv-Yafo,Tel Aviv District,Israel" },
    { label: "Jerusalem", canonical: "Jerusalem,Jerusalem District,Israel" }
  ]},
  { gl: "it", name: "Italy", langs: ["it", "en"], cities: [
    { label: "Rome", canonical: "Rome,Lazio,Italy" },
    { label: "Milan", canonical: "Milan,Lombardy,Italy" }
  ]},
  { gl: "ci", name: "Ivory Coast", langs: ["fr"], cities: [
    { label: "Abidjan", canonical: "Abidjan,Cote d'Ivoire" }
  ]},
  { gl: "jm", name: "Jamaica", langs: ["en"], cities: [
    { label: "Kingston", canonical: "Kingston,Jamaica" }
  ]},
  { gl: "jp", name: "Japan", langs: ["ja", "en"], cities: [
    { label: "Tokyo", canonical: "Tokyo,Tokyo,Japan" }
  ]},
  { gl: "jo", name: "Jordan", langs: ["ar", "en"], cities: [
    { label: "Amman", canonical: "Amman,Amman Governorate,Jordan" }
  ]},
  { gl: "kz", name: "Kazakhstan", langs: ["kk", "ru", "en"], cities: [
    { label: "Astana", canonical: "Astana,Kazakhstan" }
  ]},
  { gl: "ke", name: "Kenya", langs: ["en", "sw"], cities: [
    { label: "Nairobi", canonical: "Nairobi,Nairobi,Kenya" }
  ]},
  { gl: "xk", name: "Kosovo", langs: ["sq", "sr"], cities: [
    { label: "Pristina", canonical: "Pristina,Kosovo" }
  ]},
  { gl: "kw", name: "Kuwait", langs: ["ar", "en"], cities: [
    { label: "Kuwait City", canonical: "Kuwait City,Al Asimah,Kuwait" }
  ]},
  { gl: "kg", name: "Kyrgyzstan", langs: ["ky", "ru", "en"], cities: [
    { label: "Bishkek", canonical: "Bishkek,Kyrgyzstan" }
  ]},
  { gl: "la", name: "Laos", langs: ["lo", "en"], cities: [
    { label: "Vientiane", canonical: "Vientiane,Laos" }
  ]},
  { gl: "lv", name: "Latvia", langs: ["lv", "ru", "en"], cities: [
    { label: "Riga", canonical: "Riga,Latvia" }
  ]},
  { gl: "lb", name: "Lebanon", langs: ["ar", "fr", "en"], cities: [
    { label: "Beirut", canonical: "Beirut,Beirut Governorate,Lebanon" }
  ]},
  { gl: "ls", name: "Lesotho", langs: ["en"], cities: [
    { label: "Maseru", canonical: "Maseru,Lesotho" }
  ]},
  { gl: "lr", name: "Liberia", langs: ["en"], cities: [
    { label: "Monrovia", canonical: "Monrovia,Liberia" }
  ]},
  { gl: "ly", name: "Libya", langs: ["ar"], cities: [
    { label: "Tripoli", canonical: "Tripoli,Libya" }
  ]},
  { gl: "li", name: "Liechtenstein", langs: ["de"], cities: [
    { label: "Vaduz", canonical: "Vaduz,Liechtenstein" }
  ]},
  { gl: "lt", name: "Lithuania", langs: ["lt", "ru", "en"], cities: [
    { label: "Vilnius", canonical: "Vilnius,Lithuania" }
  ]},
  { gl: "lu", name: "Luxembourg", langs: ["fr", "de", "en"], cities: [
    { label: "Luxembourg", canonical: "Luxembourg,Luxembourg" }
  ]},
  { gl: "mo", name: "Macau", langs: ["zh", "pt", "en"], cities: [
    { label: "Macau", canonical: "Macau,Macau" }
  ]},
  { gl: "mg", name: "Madagascar", langs: ["fr", "en"], cities: [
    { label: "Antananarivo", canonical: "Antananarivo,Madagascar" }
  ]},
  { gl: "mw", name: "Malawi", langs: ["en"], cities: [
    { label: "Lilongwe", canonical: "Lilongwe,Malawi" }
  ]},
  { gl: "my", name: "Malaysia", langs: ["ms", "en"], cities: [
    { label: "Kuala Lumpur", canonical: "Kuala Lumpur,Kuala Lumpur,Malaysia" }
  ]},
  { gl: "mv", name: "Maldives", langs: ["en"], cities: [
    { label: "Male", canonical: "Male,Maldives" }
  ]},
  { gl: "ml", name: "Mali", langs: ["fr"], cities: [
    { label: "Bamako", canonical: "Bamako,Mali" }
  ]},
  { gl: "mt", name: "Malta", langs: ["mt", "en"], cities: [
    { label: "Valletta", canonical: "Valletta,Malta" }
  ]},
  { gl: "mh", name: "Marshall Islands", langs: ["en"], cities: [
    { label: "Majuro", canonical: "Majuro,Marshall Islands" }
  ]},
  { gl: "mr", name: "Mauritania", langs: ["ar", "fr"], cities: [
    { label: "Nouakchott", canonical: "Nouakchott,Mauritania" }
  ]},
  { gl: "mu", name: "Mauritius", langs: ["en", "fr"], cities: [
    { label: "Port Louis", canonical: "Port Louis,Mauritius" }
  ]},
  { gl: "mx", name: "Mexico", langs: ["es", "en"], cities: [
    { label: "Mexico City", canonical: "Mexico City,Mexico City,Mexico" }
  ]},
  { gl: "fm", name: "Micronesia", langs: ["en"], cities: [
    { label: "Palikir", canonical: "Palikir,Micronesia" }
  ]},
  { gl: "md", name: "Moldova", langs: ["ro", "ru", "en"], cities: [
    { label: "Chisinau", canonical: "Chisinau,Moldova" }
  ]},
  { gl: "mc", name: "Monaco", langs: ["fr", "en"], cities: [
    { label: "Monaco", canonical: "Monaco,Monaco" }
  ]},
  { gl: "mn", name: "Mongolia", langs: ["mn", "en"], cities: [
    { label: "Ulaanbaatar", canonical: "Ulaanbaatar,Mongolia" }
  ]},
  { gl: "me", name: "Montenegro", langs: ["sr", "en"], cities: [
    { label: "Podgorica", canonical: "Podgorica,Montenegro" }
  ]},
  { gl: "ma", name: "Morocco", langs: ["ar", "fr"], cities: [
    { label: "Casablanca", canonical: "Casablanca,Casablanca-Settat,Morocco" }
  ]},
  { gl: "mz", name: "Mozambique", langs: ["pt"], cities: [
    { label: "Maputo", canonical: "Maputo,Mozambique" }
  ]},
  { gl: "mm", name: "Myanmar", langs: ["my", "en"], cities: [
    { label: "Naypyidaw", canonical: "Naypyidaw,Myanmar" }
  ]},
  { gl: "na", name: "Namibia", langs: ["en"], cities: [
    { label: "Windhoek", canonical: "Windhoek,Namibia" }
  ]},
  { gl: "nr", name: "Nauru", langs: ["en"], cities: [
    { label: "Yaren", canonical: "Yaren,Nauru" }
  ]},
  { gl: "np", name: "Nepal", langs: ["ne", "en"], cities: [
    { label: "Kathmandu", canonical: "Kathmandu,Nepal" }
  ]},
  { gl: "nl", name: "Netherlands", langs: ["nl", "en"], cities: [
    { label: "Amsterdam", canonical: "Amsterdam,North Holland,Netherlands" }
  ]},
  { gl: "nz", name: "New Zealand", langs: ["en"], cities: [
    { label: "Auckland", canonical: "Auckland,Auckland,New Zealand" },
    { label: "Wellington", canonical: "Wellington,Wellington,New Zealand" }
  ]},
  { gl: "ni", name: "Nicaragua", langs: ["es"], cities: [
    { label: "Managua", canonical: "Managua,Nicaragua" }
  ]},
  { gl: "ne", name: "Niger", langs: ["fr"], cities: [
    { label: "Niamey", canonical: "Niamey,Niger" }
  ]},
  { gl: "ng", name: "Nigeria", langs: ["en"], cities: [
    { label: "Lagos", canonical: "Lagos,Lagos,Nigeria" },
    { label: "Abuja", canonical: "Abuja,Federal Capital Territory,Nigeria" }
  ]},
  { gl: "kp", name: "North Korea", langs: ["ko"], cities: [
    { label: "Pyongyang", canonical: "Pyongyang,North Korea" }
  ]},
  { gl: "mk", name: "North Macedonia", langs: ["mk", "sq", "en"], cities: [
    { label: "Skopje", canonical: "Skopje,North Macedonia" }
  ]},
  { gl: "no", name: "Norway", langs: ["no", "en"], cities: [
    { label: "Oslo", canonical: "Oslo,Oslo,Norway" }
  ]},
  { gl: "om", name: "Oman", langs: ["ar", "en"], cities: [
    { label: "Muscat", canonical: "Muscat,Muscat Governorate,Oman" }
  ]},
  { gl: "pk", name: "Pakistan", langs: ["ur", "en"], cities: [
    { label: "Karachi", canonical: "Karachi,Sindh,Pakistan" },
    { label: "Islamabad", canonical: "Islamabad,Islamabad Capital Territory,Pakistan" }
  ]},
  { gl: "pw", name: "Palau", langs: ["en"], cities: [
    { label: "Ngerulmud", canonical: "Ngerulmud,Palau" }
  ]},
  { gl: "ps", name: "Palestine", langs: ["ar", "en"], cities: [
    { label: "Ramallah", canonical: "Ramallah,Palestine" },
    { label: "Gaza", canonical: "Gaza,Palestine" }
  ]},
  { gl: "pa", name: "Panama", langs: ["es", "en"], cities: [
    { label: "Panama City", canonical: "Panama City,Panama" }
  ]},
  { gl: "pg", name: "Papua New Guinea", langs: ["en"], cities: [
    { label: "Port Moresby", canonical: "Port Moresby,Papua New Guinea" }
  ]},
  { gl: "py", name: "Paraguay", langs: ["es"], cities: [
    { label: "Asuncion", canonical: "Asuncion,Paraguay" }
  ]},
  { gl: "pe", name: "Peru", langs: ["es", "en"], cities: [
    { label: "Lima", canonical: "Lima,Lima Region,Peru" }
  ]},
  { gl: "ph", name: "Philippines", langs: ["en", "tl"], cities: [
    { label: "Manila", canonical: "Manila,Metro Manila,Philippines" }
  ]},
  { gl: "pl", name: "Poland", langs: ["pl", "en"], cities: [
    { label: "Warsaw", canonical: "Warsaw,Masovian Voivodeship,Poland" }
  ]},
  { gl: "pt", name: "Portugal", langs: ["pt", "en"], cities: [
    { label: "Lisbon", canonical: "Lisbon,Lisbon,Portugal" }
  ]},
  { gl: "pr", name: "Puerto Rico", langs: ["es", "en"], cities: [
    { label: "San Juan", canonical: "San Juan,Puerto Rico" }
  ]},
  { gl: "qa", name: "Qatar", langs: ["ar", "en"], cities: [
    { label: "Doha", canonical: "Doha,Doha,Qatar" }
  ]},
  { gl: "ro", name: "Romania", langs: ["ro", "en"], cities: [
    { label: "Bucharest", canonical: "Bucharest,Bucharest,Romania" }
  ]},
  { gl: "ru", name: "Russia", langs: ["ru", "en"], cities: [
    { label: "Moscow", canonical: "Moscow,Moscow,Russia" },
    { label: "Saint Petersburg", canonical: "Saint Petersburg,Saint Petersburg,Russia" }
  ]},
  { gl: "rw", name: "Rwanda", langs: ["en", "fr"], cities: [
    { label: "Kigali", canonical: "Kigali,Rwanda" }
  ]},
  { gl: "ws", name: "Samoa", langs: ["en"], cities: [
    { label: "Apia", canonical: "Apia,Samoa" }
  ]},
  { gl: "sm", name: "San Marino", langs: ["it"], cities: [
    { label: "San Marino", canonical: "San Marino,San Marino" }
  ]},
  { gl: "st", name: "Sao Tome and Principe", langs: ["pt"], cities: [
    { label: "Sao Tome", canonical: "Sao Tome,Sao Tome and Principe" }
  ]},
  { gl: "sa", name: "Saudi Arabia", langs: ["ar", "en"], cities: [
    { label: "Riyadh", canonical: "Riyadh,Riyadh Province,Saudi Arabia" },
    { label: "Jeddah", canonical: "Jeddah,Makkah Province,Saudi Arabia" }
  ]},
  { gl: "sn", name: "Senegal", langs: ["fr"], cities: [
    { label: "Dakar", canonical: "Dakar,Senegal" }
  ]},
  { gl: "rs", name: "Serbia", langs: ["sr", "en"], cities: [
    { label: "Belgrade", canonical: "Belgrade,Serbia" }
  ]},
  { gl: "sc", name: "Seychelles", langs: ["en", "fr"], cities: [
    { label: "Victoria", canonical: "Victoria,Seychelles" }
  ]},
  { gl: "sl", name: "Sierra Leone", langs: ["en"], cities: [
    { label: "Freetown", canonical: "Freetown,Sierra Leone" }
  ]},
  { gl: "sg", name: "Singapore", langs: ["en", "zh", "ms"], cities: [
    { label: "Singapore", canonical: "Singapore,Singapore" }
  ]},
  { gl: "sk", name: "Slovakia", langs: ["sk", "en"], cities: [
    { label: "Bratislava", canonical: "Bratislava,Slovakia" }
  ]},
  { gl: "si", name: "Slovenia", langs: ["sl", "en"], cities: [
    { label: "Ljubljana", canonical: "Ljubljana,Slovenia" }
  ]},
  { gl: "sb", name: "Solomon Islands", langs: ["en"], cities: [
    { label: "Honiara", canonical: "Honiara,Solomon Islands" }
  ]},
  { gl: "so", name: "Somalia", langs: ["so", "ar"], cities: [
    { label: "Mogadishu", canonical: "Mogadishu,Somalia" }
  ]},
  { gl: "za", name: "South Africa", langs: ["en"], cities: [
    { label: "Johannesburg", canonical: "Johannesburg,Gauteng,South Africa" },
    { label: "Cape Town", canonical: "Cape Town,Western Cape,South Africa" }
  ]},
  { gl: "kr", name: "South Korea", langs: ["ko", "en"], cities: [
    { label: "Seoul", canonical: "Seoul,Seoul,South Korea" }
  ]},
  { gl: "ss", name: "South Sudan", langs: ["en"], cities: [
    { label: "Juba", canonical: "Juba,South Sudan" }
  ]},
  { gl: "es", name: "Spain", langs: ["es", "en"], cities: [
    { label: "Madrid", canonical: "Madrid,Community of Madrid,Spain" },
    { label: "Barcelona", canonical: "Barcelona,Catalonia,Spain" }
  ]},
  { gl: "lk", name: "Sri Lanka", langs: ["si", "ta", "en"], cities: [
    { label: "Colombo", canonical: "Colombo,Western Province,Sri Lanka" }
  ]},
  { gl: "sd", name: "Sudan", langs: ["ar", "en"], cities: [
    { label: "Khartoum", canonical: "Khartoum,Sudan" }
  ]},
  { gl: "sr", name: "Suriname", langs: ["nl"], cities: [
    { label: "Paramaribo", canonical: "Paramaribo,Suriname" }
  ]},
  { gl: "se", name: "Sweden", langs: ["sv", "en"], cities: [
    { label: "Stockholm", canonical: "Stockholm,Stockholm County,Sweden" }
  ]},
  { gl: "ch", name: "Switzerland", langs: ["de", "fr", "it", "en"], cities: [
    { label: "Zurich", canonical: "Zurich,Canton of Zurich,Switzerland" }
  ]},
  { gl: "sy", name: "Syria", langs: ["ar"], cities: [
    { label: "Damascus", canonical: "Damascus,Syria" }
  ]},
  { gl: "tw", name: "Taiwan", langs: ["zh", "en"], cities: [
    { label: "Taipei", canonical: "Taipei,Taiwan" }
  ]},
  { gl: "tj", name: "Tajikistan", langs: ["tg", "ru"], cities: [
    { label: "Dushanbe", canonical: "Dushanbe,Tajikistan" }
  ]},
  { gl: "tz", name: "Tanzania", langs: ["sw", "en"], cities: [
    { label: "Dodoma", canonical: "Dodoma,Tanzania" },
    { label: "Dar es Salaam", canonical: "Dar es Salaam,Tanzania" }
  ]},
  { gl: "th", name: "Thailand", langs: ["th", "en"], cities: [
    { label: "Bangkok", canonical: "Bangkok,Bangkok,Thailand" }
  ]},
  { gl: "tl", name: "Timor-Leste", langs: ["pt"], cities: [
    { label: "Dili", canonical: "Dili,Timor-Leste" }
  ]},
  { gl: "tg", name: "Togo", langs: ["fr"], cities: [
    { label: "Lome", canonical: "Lome,Togo" }
  ]},
  { gl: "to", name: "Tonga", langs: ["en"], cities: [
    { label: "Nuku'alofa", canonical: "Nuku'alofa,Tonga" }
  ]},
  { gl: "tt", name: "Trinidad and Tobago", langs: ["en"], cities: [
    { label: "Port of Spain", canonical: "Port of Spain,Trinidad and Tobago" }
  ]},
  { gl: "tn", name: "Tunisia", langs: ["ar", "fr"], cities: [
    { label: "Tunis", canonical: "Tunis,Tunisia" }
  ]},
  { gl: "tr", name: "Turkey", langs: ["tr", "en"], cities: [
    { label: "Istanbul", canonical: "Istanbul,Istanbul,Turkiye" },
    { label: "Ankara", canonical: "Ankara,Ankara,Turkiye" }
  ]},
  { gl: "tm", name: "Turkmenistan", langs: ["tk", "ru"], cities: [
    { label: "Ashgabat", canonical: "Ashgabat,Turkmenistan" }
  ]},
  { gl: "ug", name: "Uganda", langs: ["en", "sw"], cities: [
    { label: "Kampala", canonical: "Kampala,Uganda" }
  ]},
  { gl: "ua", name: "Ukraine", langs: ["uk", "ru", "en"], cities: [
    { label: "Kyiv", canonical: "Kyiv,Kyiv,Ukraine" }
  ]},
  { gl: "ae", name: "United Arab Emirates", langs: ["ar", "en"], cities: [
    { label: "Dubai", canonical: "Dubai,Dubai,United Arab Emirates" },
    { label: "Abu Dhabi", canonical: "Abu Dhabi,Abu Dhabi,United Arab Emirates" }
  ]},
  { gl: "gb", name: "United Kingdom", langs: ["en"], cities: [
    { label: "London", canonical: "London,England,United Kingdom" },
    { label: "Manchester", canonical: "Manchester,England,United Kingdom" }
  ]},
  { gl: "us", name: "United States", langs: ["en", "es"], cities: [
    { label: "New York", canonical: "New York,New York,United States" },
    { label: "Los Angeles", canonical: "Los Angeles,California,United States" },
    { label: "Chicago", canonical: "Chicago,Illinois,United States" }
  ]},
  { gl: "uy", name: "Uruguay", langs: ["es"], cities: [
    { label: "Montevideo", canonical: "Montevideo,Uruguay" }
  ]},
  { gl: "uz", name: "Uzbekistan", langs: ["uz", "ru"], cities: [
    { label: "Tashkent", canonical: "Tashkent,Uzbekistan" }
  ]},
  { gl: "vu", name: "Vanuatu", langs: ["en", "fr"], cities: [
    { label: "Port Vila", canonical: "Port Vila,Vanuatu" }
  ]},
  { gl: "va", name: "Vatican City", langs: ["it"], cities: [
    { label: "Vatican City", canonical: "Vatican City,Vatican City" }
  ]},
  { gl: "ve", name: "Venezuela", langs: ["es"], cities: [
    { label: "Caracas", canonical: "Caracas,Capital District,Venezuela" }
  ]},
  { gl: "vn", name: "Vietnam", langs: ["vi", "en"], cities: [
    { label: "Ho Chi Minh City", canonical: "Ho Chi Minh City,Vietnam" },
    { label: "Hanoi", canonical: "Hanoi,Vietnam" }
  ]},
  { gl: "ye", name: "Yemen", langs: ["ar"], cities: [
    { label: "Sana'a", canonical: "Sana'a,Yemen" }
  ]},
  { gl: "zm", name: "Zambia", langs: ["en"], cities: [
    { label: "Lusaka", canonical: "Lusaka,Zambia" }
  ]},
  { gl: "zw", name: "Zimbabwe", langs: ["en"], cities: [
    { label: "Harare", canonical: "Harare,Zimbabwe" }
  ]}
];

const LANG_NAMES = {
  en: "English", es: "Spanish", fr: "French", de: "German", it: "Italian",
  nl: "Dutch", sv: "Swedish", pl: "Polish", tr: "Turkish", ar: "Arabic",
  hi: "Hindi", ja: "Japanese", ko: "Korean", pt: "Portuguese", ru: "Russian",
  zh: "Chinese", fa: "Persian", ps: "Pashto", sq: "Albanian", ca: "Catalan",
  hy: "Armenian", az: "Azerbaijani", be: "Belarusian", bn: "Bengali",
  bs: "Bosnian", bg: "Bulgarian", km: "Khmer", hr: "Croatian", cs: "Czech",
  da: "Danish", el: "Greek", et: "Estonian", fi: "Finnish", ka: "Georgian",
  am: "Amharic", he: "Hebrew", hu: "Hungarian", is: "Icelandic",
  id: "Indonesian", kk: "Kazakh", ky: "Kyrgyz", lo: "Lao", lv: "Latvian",
  lt: "Lithuanian", mk: "Macedonian", ms: "Malay", mt: "Maltese",
  mn: "Mongolian", my: "Burmese", ne: "Nepali", no: "Norwegian",
  ro: "Romanian", sr: "Serbian", si: "Sinhala", sk: "Slovak", sl: "Slovenian",
  so: "Somali", sw: "Swahili", ta: "Tamil", tg: "Tajik", th: "Thai",
  ti: "Tigrinya", tk: "Turkmen", tl: "Filipino", uk: "Ukrainian", ur: "Urdu",
  uz: "Uzbek", vi: "Vietnamese"
};
