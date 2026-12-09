// MusicBrainz（https://musicbrainz.org, CC0）から取り込んだデータ。手で編集しない: node tools/mbimport.js build で作り直す
// 形は data.js / tracks.js と同じ。手入力のデータに追加する（同じ id は手入力が優先）
(function (D) {
  const add = (to, from) => { for (const [k, v] of Object.entries(from)) if (!(k in to)) to[k] = v; };
  add(D.musicians, {
 "thomas-clausen": [
  "Thomas Clausen",
  "p",
  "DK"
 ],
 "alex-riel": [
  "Alex Riel",
  "ds",
  "DK"
 ],
 "bo-stief": [
  "Bo Stief",
  "b",
  "DK"
 ],
 "han-bennink": [
  "Han Bennink",
  "ds",
  "NL"
 ],
 "palle-danielsson": [
  "Palle Danielsson",
  "b",
  "SE"
 ],
 "joachim-kuhn": [
  "Joachim Kühn",
  "p",
  "DE"
 ],
 "charlie-mariano": [
  "Charlie Mariano",
  "as",
  "DE"
 ],
 "rob-van-den-broeck": [
  "Rob van den Broeck",
  "p",
  "NL"
 ],
 "gerry-brown": [
  "Gerry Brown",
  "perc",
  "US"
 ],
 "chris-hinze": [
  "Chris Hinze",
  "fl",
  "NL"
 ],
 "john-lee": [
  "John Lee",
  "b",
  "US"
 ],
 "jasper-van-t-hof": [
  "Jasper van ’t Hof",
  "org, ep",
  "NL"
 ],
 "wim-stolwijk": [
  "Wim Stolwijk",
  "p, vo",
  "NL"
 ],
 "larry-mizell": [
  "Larry Mizell",
  "key, vo, arr",
  "US"
 ],
 "sigidi-bashir-abdullah": [
  "Sigidi Bashir Abdullah",
  "vo",
  ""
 ],
 "syreeta": [
  "Syreeta",
  "vo",
  "US"
 ],
 "benny-green": [
  "Benny Green",
  "p",
  "US"
 ],
 "victor-lewis": [
  "Victor Lewis",
  "ds",
  "US"
 ],
 "christian-mcbride": [
  "Christian McBride",
  "b",
  "US"
 ],
 "willie-williams": [
  "Willie Williams",
  "ts",
  "US"
 ],
 "tardo-hammer": [
  "Tardo Hammer",
  "p",
  "US"
 ],
 "john-ray": [
  "John Ray",
  "b",
  ""
 ],
 "richie-vitale": [
  "Richie Vitale",
  "flh, flumpet",
  "US"
 ],
 "robin-eubanks": [
  "Robin Eubanks",
  "tb",
  "US"
 ],
 "steve-nelson": [
  "Steve Nelson",
  "vib",
  "US"
 ],
 "claudio-roditi": [
  "Claudio Roditi",
  "tp, flh",
  "BR"
 ],
 "chip-white": [
  "Chip White",
  "perc",
  "US"
 ],
 "buster-williams": [
  "Buster Williams",
  "b",
  "US"
 ],
 "larry-willis": [
  "Larry Willis",
  "p",
  "US"
 ],
 "bernie-senensky": [
  "Bernie Senensky",
  "p",
  "CA"
 ],
 "harvie-swartz": [
  "Harvie Swartz",
  "b",
  "US"
 ],
 "akira-tana": [
  "Akira Tana",
  "perc",
  "US"
 ],
 "stan-foster": [
  "Stan Foster",
  "tp",
  ""
 ],
 "jane-getz": [
  "Jane Getz",
  "p",
  "US"
 ],
 "marvin-pattillo": [
  "Marvin Pattillo",
  "perc",
  ""
 ],
 "roger-blank": [
  "Roger Blank",
  "ds",
  "US"
 ],
 "dave-burrell": [
  "Dave Burrell",
  "p",
  "US"
 ],
 "henry-grimes": [
  "Henry Grimes",
  "b",
  "US"
 ],
 "sonny-sharrock": [
  "Sonny Sharrock",
  "g",
  "US"
 ],
 "roy-haynes": [
  "Roy Haynes",
  "ds, perc",
  "US"
 ],
 "cecil-mcbee": [
  "Cecil McBee",
  "b, perc, effects",
  "US"
 ],
 "idris-muhammad": [
  "Idris Muhammad",
  "ds, perc",
  "US"
 ],
 "clifford-jarvis": [
  "Clifford Jarvis",
  "ds, perc, bell",
  "US"
 ],
 "michael-white": [
  "Michael White",
  "vln, vo, perc",
  "US"
 ],
 "james-jordan": [
  "James Jordan",
  "perc",
  ""
 ],
 "chief-bey": [
  "Chief Bey",
  "perc",
  "US"
 ],
 "majid-shabazz": [
  "Majid Shabazz",
  "perc, bell",
  ""
 ],
 "anthony-wiles": [
  "Anthony Wiles",
  "perc",
  ""
 ],
 "donald-garrett": [
  "Donald Garrett",
  "b",
  "US"
 ],
 "tulsi": [
  "Tulsi",
  "tambura, lute",
  ""
 ],
 "charlie-haden": [
  "Charlie Haden",
  "b",
  "US"
 ],
 "vishnu-wood": [
  "Vishnu Wood",
  "oud",
  ""
 ],
 "mb-144db89d": [
  "Taro Okamoto",
  "ds",
  "",
  "岡本太郎"
 ]
});
  add(D.groups ||= {}, {
 "richie-vitale-quintet": [
  "Richie Vitale Quintet",
  "bartz:as:;tardo-hammer:p:;mb-144db89d:ds:;john-ray:b:;richie-vitale:flh:"
 ]
});
  add(D.wiki ||= {}, {
 "wim-stolwijk": "",
 "sigidi-bashir-abdullah": "",
 "willie-williams": "",
 "john-ray": "",
 "chip-white": "",
 "stan-foster": "",
 "marvin-pattillo": "",
 "james-jordan": "",
 "majid-shabazz": "",
 "anthony-wiles": "",
 "tulsi": "",
 "vishnu-wood": "",
 "mb-144db89d": "",
 "thomas-clausen": "Thomas Clausen (musician)",
 "rob-van-den-broeck": "",
 "gerry-brown": "Gerry Brown (drummer)",
 "john-lee": "John Lee (bassist)",
 "jasper-van-t-hof": "Jasper van 't Hof",
 "larry-mizell": "",
 "syreeta": "Syreeta Wright",
 "benny-green": "Benny Green (pianist)",
 "steve-nelson": "Steve Nelson (vibraphonist)",
 "harvie-swartz": "Harvie S",
 "michael-white": "Michael White (violinist)"
});
  const have = new Set(D.records.map(r => r[0]));
  for (const r of [
 [
  "ode-to-super",
  "Ode to Super",
  1973,
  "SteepleChase",
  "mclean,bartz",
  "bartz:as;thomas-clausen:p;mclean:as;alex-riel:ds;bo-stief:b"
 ],
 [
  "altissimo",
  "Altissimo",
  1973,
  "Philips",
  "bartz,konitz,charlie-mariano,mclean",
  "bartz:as;han-bennink:ds;palle-danielsson:b;konitz:as;joachim-kuhn:p;charlie-mariano:as;mclean:as"
 ],
 [
  "infinite-jones",
  "Infinite Jones",
  1974,
  "Keytone Records",
  "john-lee,gerry-brown,chris-hinze,bartz",
  "bartz:sax;rob-van-den-broeck:p;gerry-brown:perc;eaves:p, perc;chris-hinze:fl;hking:perc;john-lee:b;jasper-van-t-hof:org, ep;wim-stolwijk:p, vo"
 ],
 [
  "the-shadow-do",
  "The Shadow Do",
  1975,
  "Prestige",
  "bartz",
  "mhenderson:b, vo;rlucas:g;larry-mizell:key;mtume:perc;bartz:as, vo;hking:ds"
 ],
 [
  "music-is-my-sanctuary",
  "Music Is My Sanctuary",
  1977,
  "Capitol Records",
  "bartz",
  "bartz:vo, arr, p, ep, ss, as;sigidi-bashir-abdullah:vo;larry-mizell:vo, arr;syreeta:vo"
 ],
 [
  "shadows",
  "Shadows",
  1992,
  "Timeless Records",
  "bartz",
  "benny-green:p;victor-lewis:ds;christian-mcbride:b;willie-williams:ts"
 ],
 [
  "dreamsville",
  "Dreamsville",
  1993,
  "TCB Records",
  "richie-vitale-quintet,bartz",
  "bartz:as;tardo-hammer:p;mb-144db89d:ds;john-ray:b;richie-vitale:flh, flumpet"
 ],
 [
  "harlem-sunset",
  "Harlem Sunset",
  1994,
  "Postcards",
  "chip-white",
  "bartz:as, ss;robin-eubanks:tb;steve-nelson:vib;claudio-roditi:tp, flh;chip-white:perc;buster-williams:b"
 ],
 [
  "alto-memories",
  "Alto Memories",
  1994,
  "Verve",
  "bartz,sfortune",
  "bartz:as;dejohnette:ds;sfortune:as;buster-williams:b"
 ],
 [
  "episode-one-children-of-harlem",
  "Episode One - Children Of Harlem",
  1994,
  "Challenge Records",
  "bartz",
  "bartz:as;briley:ds;buster-williams:b;larry-willis:p"
 ],
 [
  "homeland",
  "Homeland",
  2000,
  "",
  "bernie-senensky,bartz,harvie-swartz,akira-tana",
  "bartz:sax;bernie-senensky:p;harvie-swartz:b;akira-tana:perc"
 ],
 [
  "harlem-bush-music-taifa-and-uhuru",
  "Harlem Bush Music: Taifa & Uhuru",
  2008,
  "Milestone",
  "bartz",
  "bartz:sax, vo, p;bettis:perc;jbooth:b;hwhite:ds;bey:vo;rcarter:b"
 ],
 [
  "pharoahs-first",
  "Pharoah’s First",
  1965,
  "ESP‐Disk’",
  "pharoah",
  "stan-foster:tp;jane-getz:p;marvin-pattillo:perc;pharoah:ts"
 ],
 [
  "tauhid",
  "Tauhid",
  1967,
  "Impulse!",
  "pharoah",
  "bettis:perc;roger-blank:ds;dave-burrell:p;henry-grimes:b;pharoah:sax;sonny-sharrock:g"
 ],
 [
  "jewels-of-thought",
  "Jewels of Thought",
  1969,
  "Impulse!",
  "pharoah",
  "rdavis:b;roy-haynes:ds, perc;cecil-mcbee:b, perc;idris-muhammad:ds, perc;pharoah:ts, perc, bell, contrabass clarinet;lonnie:fl, p, perc, mbira;leon:vo, perc"
 ],
 [
  "deaf-dumb-blind-summun-bukmun-umyun",
  "Deaf, Dumb, Blind: Summun, Bukmun, Umyun",
  1970,
  "Impulse!",
  "pharoah",
  "bartz:as, perc, bell, shakers;clifford-jarvis:ds;cecil-mcbee:b;pharoah:fl, ss, whistle, perc, bell;wshaw:tp, perc;lonnie:perc, piano accordion"
 ],
 [
  "thembi",
  "Thembi",
  1971,
  "Impulse!",
  "pharoah",
  "clifford-jarvis:ds, perc, bell;cecil-mcbee:b, perc, effects;pharoah:ts, ss, fl, perc, bell, koto, balafon, fife;lonnie:p, ep, perc, claves, balafon;michael-white:vln, vo, perc;james-jordan:perc;bettis:perc;chief-bey:perc;roy-haynes:ds;majid-shabazz:perc;anthony-wiles:perc"
 ],
 [
  "live-in-seattle",
  "Live in Seattle",
  1971,
  "Impulse!",
  "coltrane,pharoah",
  "coltrane:ss, ts;donald-garrett:b;garrison:b;elvin:ds;pharoah:ts;tyner:p"
 ],
 [
  "journey-in-satchidananda",
  "Journey in Satchidananda",
  1971,
  "Impulse!",
  "acoltrane,pharoah",
  "rali:ds;acoltrane:p, harp;cecil-mcbee:b;pharoah:ss, perc;majid-shabazz:perc, bell;tulsi:tambura, lute;charlie-haden:b;vishnu-wood:oud"
 ]
]) if (!have.has(r[0])) D.records.push(r);
  add(D.tracks ||= {}, {"ode-to-super":[["Monk's Dance",392],["Ode to Super",500],["Great Rainstreet Blues",610],["Watercircle",650],["Red Cross",721]],"altissimo":[["Another Hairdo",225],["Mode for Jay Mac",585],["Love Choral",452],["Fanfare",369],["Du (Rain)",212],["Hymn",187],["Telieledu Rama",453]],"infinite-jones":[["Infinite Jones",402],["Deliverance",823],["Jua",424],["Absitively Posolutely",177],["Rise On",197],["Who Can See the Shadow of the Moon",317],["Bamboo Madness",150]],"the-shadow-do":[["Winding Roads",199],["Mother Nature",395],["Love Tones",316],["Gentle Smiles (Saxy)",261],["Make Me Feel Better",281],["Sea Gypsy",377],["For My Baby",299],["Incident",180]],"music-is-my-sanctuary":[["Music Is My Sanctuary",382],["Carnaval De L'esprit",358],["Love Ballad",251],["Swing Thing",413],["Oo Baby Baby",355],["Macaroni",402]],"shadows":[["Marion's Theme",585],["Shadows",746],["Song of the Underground Railroad",623],["Peresina",871],["How Do You Keep the Music Playing",287],["Children of the Night",569],["Holiday for Strings",461]],"dreamsville":[["My Turn",339],["Saudade",474],["Namely You",558],["Dreamsville",427],["Asiatic Raes",377],["Bibbo’s Tune",375],["Eclipso",415],["When Last I Saw You",278],["Sound for Sore Ears",412]],"harlem-sunset":[["Another Planet",692],["Excuse Me Now",392],["I Want to Talk About You",441],["Club",253],["The Wizard",523],["Circle Dance",424],["We (To Kristen and Me)",318],["Harlem Sunset",152]],"alto-memories":[["Stolen Moments",516],["UFO",313],["Jeanine",554],["Minority",340],["Billie Bounce",229],["Embraceable You",360],["Capuchin Swing",371],["Lonely Woman",591],["When Lights Are Low",296],["Warm Valley",452]],"episode-one-children-of-harlem":[["Amos ’n’ Andy Theme One & Spoken Intro",188],["Tap Dancer",422],["If This Isn’t Love",640],["Tico Tico",525],["Ezekial Saw the Wheel",533],["Children of Harlem",456],["Crazy She Calls Me",775],["Heavy Blue",312],["Ruby Begonia & Amos ’n’ Andy Theme Two",91]],"homeland":[["New Life Blues",388],["Leira",568],["Guys and Dolls",426],["Falling",342],["Doron",524],["More Than That",649],["J.C.",452],["Homeland",717],["Kiki",446]],"harlem-bush-music-taifa-and-uhuru":[["Rise",327],["People Dance",636],["Du (Rain)",260],["Drinking Song",317],["Taifa",257],["Parted",122],["The Warrior's Song",368],["Blue (A Folk Tale)",987],["Uhuru Sasa",408],["Vietcong",315],["Celestial Blues",454],["The Planets",308]],"pharoahs-first":[["Seven by Seven",1585],["Bethera",1424]],"tauhid":[["Upper Egypt & Lower Egypt",976],["Japan",204],["Aum / Venus / Capricorn Rising",887]],"jewels-of-thought":[["Hum-Allah-Hum-Allah-Hum-Allah",904],["Sun in Aquarius, Part 1",502],["Sun in Aquarius, Part 2",1196]],"deaf-dumb-blind-summun-bukmun-umyun":[["Summun, Bukmun, Umyun",1281],["Let Us Go Into the House of the Lord",1067]],"thembi":[["Astral Traveling",350],["Red, Black & Green",536],["Thembi",425],["Love",313],["Morning Prayer",551],["Bailophone Dance",344]],"live-in-seattle":[["Cosmos",649,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Out of This World, Part 1",524,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Out of This World, Part 2",934,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Evolution, Part 1",1273,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Evolution, Part 2",909,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Tapestry in Sound",367,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"]],"journey-in-satchidananda":[["Journey in Satchidananda",400],["Shiva‐Loka",398],["Stopover Bombay",174],["Something About John Coltrane",585],["Isis and Osiris",690,"live, 1970-07-04: The Village Gate, New York, NY, United States"]]});
})(window.DB);
