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
  "ds, tp, perc",
  "NL"
 ],
 "palle-danielsson": [
  "Palle Danielsson",
  "b",
  "SE"
 ],
 "joachim-kuhn": [
  "Joachim Kühn",
  "p, key, as",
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
  "b, vo",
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
 ],
 "louie-bellson": [
  "Louie Bellson",
  "ds",
  "US"
 ],
 "benny-carter": [
  "Benny Carter",
  "as",
  "US"
 ],
 "art-tatum": [
  "Art Tatum",
  "p",
  "US"
 ],
 "eric-dolphy": [
  "Eric Dolphy",
  "as, bcl, fl",
  "US"
 ],
 "george-duvivier": [
  "George Duvivier",
  "b",
  "US"
 ],
 "charlie-persip": [
  "Charlie Persip",
  "ds",
  "US"
 ],
 "mal-waldron": [
  "Mal Waldron",
  "p",
  "US"
 ],
 "jimmy-heath": [
  "Jimmy Heath",
  "ts",
  "US"
 ],
 "don-sleet": [
  "Don Sleet",
  "tp",
  "US"
 ],
 "sam-brown": [
  "Sam Brown",
  "g",
  "US"
 ],
 "hubert-laws": [
  "Hubert Laws",
  "fl",
  "US"
 ],
 "grady-tate": [
  "Grady Tate",
  "ds",
  "US"
 ],
 "ralph-macdonald": [
  "Ralph MacDonald",
  "perc",
  "US"
 ],
 "richard-tee": [
  "Richard Tee",
  "ep",
  "US"
 ],
 "bob-james": [
  "Bob James",
  "ep",
  "US"
 ],
 "gene-bertoncini": [
  "Gene Bertoncini",
  "g",
  "US"
 ],
 "eddie-gomez": [
  "Eddie Gomez",
  "b",
  "PR"
 ],
 "mb-76326c33": [
  "Hideo Ichikawa",
  "p",
  "JP",
  "市川秀男"
 ],
 "gary-peacock": [
  "Gary Peacock",
  "b",
  "US"
 ],
 "mb-b4a601fc": [
  "Mitsuaki Furuno",
  "b",
  "",
  "古野光昭"
 ],
 "mb-d9ea8995": [
  "George Ohtsuka",
  "perc",
  "JP",
  "ジョージ大塚"
 ],
 "curtis-fuller": [
  "Curtis Fuller",
  "tb",
  "US"
 ],
 "blue-mitchell": [
  "Blue Mitchell",
  "tp",
  "US"
 ],
 "art-davis": [
  "Art Davis",
  "b",
  "US"
 ],
 "frank-foster": [
  "Frank Foster",
  "ts, sax",
  "US"
 ],
 "thad-jones": [
  "Thad Jones",
  "tp",
  "US"
 ],
 "frank-wess": [
  "Frank Wess",
  "fl, woodwind",
  "US"
 ],
 "andrew-hill": [
  "Andrew Hill",
  "p",
  "US"
 ],
 "carmell-jones": [
  "Carmell Jones",
  "tp",
  "US"
 ],
 "harold-land": [
  "Harold Land",
  "ts",
  "US"
 ],
 "george-tucker": [
  "George Tucker",
  "b",
  "US"
 ],
 "jimmy-woods": [
  "Jimmy Woods",
  "as",
  "US"
 ],
 "charles-davis": [
  "Charles Davis",
  "bs",
  "US"
 ],
 "prince-lasha": [
  "Prince Lasha",
  "woodwind",
  "US"
 ],
 "sonny-simmons": [
  "Sonny Simmons",
  "woodwind",
  "US"
 ],
 "jaki-byard": [
  "Jaki Byard",
  "p",
  "US"
 ],
 "rahsaan-roland-kirk": [
  "Rahsaan Roland Kirk",
  "sax, castanets",
  "US"
 ],
 "wilbur-bad-bascomb": [
  "Wilbur “Bad” Bascomb",
  "b",
  "US"
 ],
 "selwart-clarke": [
  "Selwart Clarke",
  "strings",
  "US"
 ],
 "buddy-williams": [
  "Buddy Williams",
  "ds",
  "US"
 ],
 "george-davis": [
  "George Davis",
  "g",
  "US"
 ],
 "richie-resnicoff": [
  "Richie Resnicoff",
  "g",
  "US"
 ],
 "jimmy-young": [
  "Jimmy Young",
  "ds",
  ""
 ],
 "paul-meyers": [
  "Paul Meyers",
  "g",
  "US"
 ],
 "peter-washington": [
  "Peter Washington",
  "b",
  "US"
 ],
 "geri-allen": [
  "Geri Allen",
  "p",
  "US"
 ],
 "annabelle-hoffman": [
  "Annabelle Hoffman",
  "cello",
  ""
 ],
 "dennis-james": [
  "Dennis James",
  "b",
  ""
 ],
 "andy-stein": [
  "Andy Stein",
  "vln",
  "US"
 ],
 "kenny-washington": [
  "Kenny Washington",
  "ds",
  "US"
 ],
 "vito-lesczak": [
  "Vito Lesczak",
  "ds",
  "US"
 ],
 "eddie-marshall": [
  "Eddie Marshall",
  "perc",
  "US"
 ],
 "mike-nock": [
  "Mike Nock",
  "p",
  "NZ"
 ],
 "george-adams": [
  "George Adams",
  "ts, ss, woodwind",
  "US"
 ],
 "tex-allen": [
  "Tex Allen",
  "tp, flh",
  "US"
 ],
 "alan-braufman": [
  "Alan Braufman",
  "as",
  "US"
 ],
 "michael-carvin": [
  "Michael Carvin",
  "perc",
  "US"
 ],
 "onaje-allan-gumbs": [
  "Onaje Allan Gumbs",
  "arr, key, p",
  "US"
 ],
 "jimmy-hopps": [
  "Jimmy Hopps",
  "ds, perc",
  "US"
 ],
 "lawrence-killian": [
  "Lawrence Killian",
  "perc, bell",
  "US"
 ],
 "cecil-mcbee-jr": [
  "Cecil McBee, Jr.",
  "b",
  ""
 ],
 "allen-nelson": [
  "Allen Nelson",
  "ds",
  ""
 ],
 "artie-webb": [
  "Artie Webb",
  "fl",
  ""
 ],
 "dee-dee-bridgewater": [
  "Dee Dee Bridgewater",
  "vo",
  "US"
 ],
 "donald-smith": [
  "Donald Smith",
  "p",
  "US"
 ],
 "ed-blackwell": [
  "Ed Blackwell",
  "ds",
  "US"
 ],
 "booker-little": [
  "Booker Little",
  "tp",
  "US"
 ],
 "pepper-adams": [
  "Pepper Adams",
  "bs",
  "US"
 ],
 "dizzy-gillespie": [
  "Dizzy Gillespie",
  "tp",
  "US"
 ],
 "mel-lewis": [
  "Mel Lewis",
  "ds",
  "US"
 ],
 "ray-nance": [
  "Ray Nance",
  "vln",
  "US"
 ],
 "billy-greene": [
  "Billy Greene",
  "p",
  ""
 ],
 "walt-dickerson": [
  "Walt Dickerson",
  "vib",
  "US"
 ],
 "ronnie-burrage": [
  "Ronnie Burrage",
  "ds",
  "US"
 ],
 "clifford-jordan": [
  "Clifford Jordan",
  "ts",
  "US"
 ],
 "james-williams": [
  "James Williams",
  "p",
  "US"
 ],
 "sir-roland-hanna": [
  "“Sir” Roland Hanna",
  "p",
  "US"
 ],
 "george-mraz": [
  "George Mraz",
  "b",
  "US"
 ],
 "rufus-reid": [
  "Rufus Reid",
  "b",
  "US"
 ],
 "rob-schneiderman": [
  "Rob Schneiderman",
  "p",
  "US"
 ],
 "bob-kindred": [
  "Bob Kindred",
  "ts",
  "US"
 ],
 "john-di-martino": [
  "John Di Martino",
  "p",
  "US"
 ],
 "ray-bryant": [
  "Ray Bryant",
  "p",
  "US"
 ],
 "jimmy-rowser": [
  "Jimmy Rowser",
  "b",
  "US"
 ],
 "guilherme-franco": [
  "Guilherme Franco",
  "perc",
  "BR"
 ],
 "earl-turbinton-jr": [
  "Earl Turbinton, Jr.",
  "ss, bcl",
  "US"
 ],
 "suzanne-klewan": [
  "Suzanne Klewan",
  "vo",
  ""
 ],
 "roy-ayers": [
  "Roy Ayers",
  "vib",
  "US"
 ],
 "nobu-urushiyama": [
  "Nobu Urushiyama",
  "perc",
  ""
 ],
 "jimmy-rowles": [
  "Jimmy Rowles",
  "p",
  "US"
 ],
 "chet-baker": [
  "Chet Baker",
  "tp, vo",
  "US"
 ],
 "larry-coryell": [
  "Larry Coryell",
  "g",
  "US"
 ],
 "wolfgang-lackerschmid": [
  "Wolfgang Lackerschmid",
  "vib",
  "DE"
 ],
 "mb-0253d7ad": [
  "Nobu Saitō",
  "perc",
  "JP",
  "斎藤ノブ"
 ],
 "micha-urbaniak": [
  "Michał Urbaniak",
  "arr, vln",
  "PL"
 ],
 "ted-dunbar": [
  "Ted Dunbar",
  "g",
  "US"
 ],
 "frank-lowe": [
  "Frank Lowe",
  "fl, ts, perc",
  "US"
 ],
 "jaco-pastorius": [
  "Jaco Pastorius",
  "b",
  "US"
 ],
 "charles-gayle": [
  "Charles Gayle",
  "ts",
  "US"
 ],
 "william-parker": [
  "William Parker",
  "b",
  "US"
 ],
 "louis-belogenis": [
  "Louis Belogenis",
  "ts",
  "US"
 ],
 "allan-chase": [
  "Allan Chase",
  "as",
  "US"
 ],
 "joe-gallant": [
  "Joe Gallant",
  "b",
  ""
 ],
 "greg-murphy": [
  "Greg Murphy",
  "p",
  "US"
 ],
 "joe-mcphee": [
  "Joe McPhee",
  "flh, ts, wind instruments",
  "US"
 ],
 "borah-bergman": [
  "Borah Bergman",
  "p",
  "US"
 ],
 "wilber-morris": [
  "Wilber Morris",
  "b",
  "US"
 ],
 "lindsey-horner": [
  "Lindsey Horner",
  "b",
  "US"
 ],
 "myra-melford": [
  "Myra Melford",
  "p",
  "US"
 ],
 "tom-rainey": [
  "Tom Rainey",
  "ds",
  "US"
 ],
 "pete-la-roca": [
  "Pete La Roca",
  "ds",
  "US"
 ],
 "tony-scott": [
  "Tony Scott",
  "cl",
  "IT"
 ],
 "warne-marsh": [
  "Warne Marsh",
  "ts",
  "US"
 ],
 "paul-motian": [
  "Paul Motian",
  "ds",
  "US"
 ],
 "peter-ind": [
  "Peter Ind",
  "b",
  "GB"
 ],
 "al-levitt": [
  "Al Levitt",
  "ds",
  "US"
 ],
 "richard-landrum": [
  "Richard Landrum",
  "perc",
  "US"
 ],
 "little-rock": [
  "Little Rock",
  "ts",
  "US"
 ],
 "russ-andrews": [
  "Russ Andrews",
  "ts",
  "US"
 ],
 "al-hall": [
  "Al Hall",
  "b",
  "US"
 ],
 "lawrence-lucie": [
  "Lawrence Lucie",
  "g",
  "US"
 ],
 "eddie-cleanhead-vinson": [
  "Eddie “Cleanhead” Vinson",
  "as, vo",
  "US"
 ],
 "t-bone-walker": [
  "T-Bone Walker",
  "g, vo",
  "US"
 ],
 "big-joe-turner": [
  "Big Joe Turner",
  "vo",
  "US"
 ],
 "neal-creque": [
  "Neal Creque",
  "p, org",
  "US"
 ],
 "sherman-ferguson": [
  "Sherman Ferguson",
  "ds",
  "US"
 ],
 "jim-phillips": [
  "Jim Phillips",
  "b",
  "US"
 ],
 "sonny-morgan": [
  "Sonny Morgan",
  "perc",
  "US"
 ],
 "oliver-nelson": [
  "Oliver Nelson",
  "arr, cond",
  "US"
 ],
 "pee-wee-ellis": [
  "Pee Wee Ellis",
  "arr, cond, org",
  "US"
 ],
 "cornell-dupree": [
  "Cornell Dupree",
  "g",
  "US"
 ],
 "john-eckert": [
  "John Eckert",
  "tp",
  "US"
 ],
 "gordon-edwards": [
  "Gordon Edwards",
  "b",
  "US"
 ],
 "dick-griffin": [
  "Dick Griffin",
  "tb",
  "US"
 ],
 "cecil-payne": [
  "Cecil Payne",
  "sax",
  "US"
 ],
 "bernard-pretty-purdie": [
  "Bernard “Pretty” Purdie",
  "ds",
  "US"
 ],
 "gene-golden": [
  "Gene Golden",
  "perc",
  "US"
 ],
 "john-blair": [
  "John Blair",
  "vln",
  "US"
 ],
 "baba-feme": [
  "Baba Feme",
  "perc",
  ""
 ],
 "jesse-kilpatrick": [
  "Jesse Kilpatrick",
  "ds",
  ""
 ],
 "don-pate": [
  "Don Pate",
  "b",
  ""
 ],
 "larry-klein": [
  "Larry Klein",
  "b",
  "US"
 ],
 "carl-burnett": [
  "Carl Burnett",
  "ds",
  "US"
 ],
 "hadley-caliman": [
  "Hadley Caliman",
  "ts",
  "US"
 ],
 "billy-childs": [
  "Billy Childs",
  "key",
  "US"
 ],
 "phineas-newborn-jr": [
  "Phineas Newborn, Jr.",
  "p",
  "US"
 ],
 "eddie-de-haas": [
  "Eddie de Haas",
  "b",
  "NL"
 ],
 "richard-wyands": [
  "Richard Wyands",
  "p",
  "US"
 ],
 "ronnie-mathews": [
  "Ronnie Mathews",
  "p",
  "US"
 ],
 "larry-ridley": [
  "Larry Ridley",
  "b",
  "US"
 ],
 "frank-strozier": [
  "Frank Strozier",
  "as, fl",
  "US"
 ],
 "booker-ervin": [
  "Booker Ervin",
  "ts",
  "US"
 ],
 "hannibal-marvin-peterson": [
  "Hannibal Marvin Peterson",
  "tp",
  "US"
 ],
 "carl-schroeder": [
  "Carl Schroeder",
  "p",
  ""
 ],
 "lars-m-ller": [
  "Lars Møller",
  "ts",
  "DK"
 ],
 "niels-henning-rsted-pedersen": [
  "Niels-Henning Ørsted Pedersen",
  "b",
  "DK"
 ],
 "joel-weiskopf": [
  "Joel Weiskopf",
  "p",
  "US"
 ],
 "ben-wolfe": [
  "Ben Wolfe",
  "b",
  "US"
 ],
 "hans-henrik-bay": [
  "Hans Henrik Bay",
  "g",
  "DK"
 ],
 "svend-erik-n-rregaard": [
  "Svend-Erik Nørregaard",
  "ds",
  ""
 ],
 "jesper-thilo": [
  "Jesper Thilo",
  "ts",
  "DK"
 ],
 "mads-vinding": [
  "Mads Vinding",
  "b",
  "DK"
 ],
 "ann-farholt": [
  "Ann Farholt",
  "vo",
  "DK"
 ],
 "karsten-bagge": [
  "Karsten Bagge",
  "ds",
  "DK"
 ],
 "thomas-fonnesb-k": [
  "Thomas Fonnesbæk",
  "b",
  ""
 ],
 "peter-fuglsang": [
  "Peter Fuglsang",
  "reeds",
  "DK"
 ],
 "per-gade": [
  "Per Gade",
  "g",
  "DK"
 ],
 "paolo-russo": [
  "Paolo Russo",
  "bandoneón",
  ""
 ],
 "severi-pyysalo": [
  "Severi Pyysalo",
  "vib",
  "FI"
 ],
 "jerry-bergonzi": [
  "Jerry Bergonzi",
  "ts",
  "US"
 ],
 "michael-brecker": [
  "Michael Brecker",
  "ts",
  "US"
 ],
 "niels-lan-doky": [
  "Niels Lan Doky",
  "p",
  "DK"
 ],
 "chris-minh-doky": [
  "Chris Minh Doky",
  "b",
  "DK"
 ],
 "kenny-werner": [
  "Kenny Werner",
  "p",
  "US"
 ],
 "wolf-kerschek": [
  "Wolf Kerschek",
  "p, ep",
  "DE"
 ],
 "ulf-meyer": [
  "Ulf Meyer",
  "g",
  "DE"
 ],
 "martin-wind": [
  "Martin Wind",
  "b",
  "US"
 ],
 "benjamin-koppel": [
  "Benjamin Koppel",
  "sax, as",
  "DK"
 ],
 "jon-balke": [
  "Jon Balke",
  "p",
  "NO"
 ],
 "hans-ulrik": [
  "Hans Ulrik",
  "sax",
  "DK"
 ],
 "terri-lyne-carrington": [
  "Terri Lyne Carrington",
  "ds",
  "US"
 ],
 "ole-kock-hansen": [
  "Ole Kock Hansen",
  "p, strings",
  "DK"
 ],
 "bobo-moreno": [
  "Bobo Moreno",
  "vo",
  "DK"
 ],
 "carsten-dahl": [
  "Carsten Dahl",
  "p",
  "DK"
 ],
 "willem-breuker": [
  "Willem Breuker",
  "reeds",
  "NL"
 ],
 "misha-mengelberg": [
  "Misha Mengelberg",
  "p",
  "NL"
 ],
 "john-tchicai": [
  "John Tchicai",
  "as",
  "DK"
 ],
 "derek-bailey": [
  "Derek Bailey",
  "g",
  "GB"
 ],
 "evan-parker": [
  "Evan Parker",
  "sax",
  "GB"
 ],
 "peter-brotzmann": [
  "Peter Brötzmann",
  "ts",
  "DE"
 ],
 "fred-van-hove": [
  "Fred Van Hove",
  "p",
  "BE"
 ],
 "jon-christensen": [
  "Jon Christensen",
  "ds, perc",
  "NO"
 ],
 "jan-garbarek": [
  "Jan Garbarek",
  "ss, ts, sax",
  "NO"
 ],
 "bobo-stenson": [
  "Bobo Stenson",
  "p",
  "SE"
 ],
 "wolfgang-engstfeld": [
  "Wolfgang Engstfeld",
  "sax, ss, ts",
  "DE"
 ],
 "michel-herr": [
  "Michel Herr",
  "p",
  "BE"
 ],
 "leroy-lowe": [
  "Leroy Lowe",
  "ds",
  "US"
 ],
 "joel-allouche": [
  "Joël Allouche",
  "perc",
  "DZ"
 ],
 "serge-lazarevitch": [
  "Serge Lazarevitch",
  "g",
  "FR"
 ],
 "maurice-magnoni": [
  "Maurice Magnoni",
  "ts",
  ""
 ],
 "enrico-rava": [
  "Enrico Rava",
  "flh",
  "IT"
 ],
 "jean-francois-jenny-clark": [
  "Jean-François Jenny-Clark",
  "b, fl, bell",
  "FR"
 ],
 "aldo-romano": [
  "Aldo Romano",
  "ds, fl, perc",
  "IT"
 ],
 "volker-kriegel": [
  "Volker Kriegel",
  "g",
  "DE"
 ],
 "rolf-kuhn": [
  "Rolf Kühn",
  "cl",
  "DE"
 ],
 "gunter-lenz": [
  "Günter Lenz",
  "b",
  "DE"
 ],
 "stu-martin": [
  "Stu Martin",
  "ds",
  "US"
 ],
 "john-surman": [
  "John Surman",
  "bs, sax",
  "GB"
 ],
 "eje-thelin": [
  "Eje Thelin",
  "tb",
  "SE"
 ],
 "barre-phillips": [
  "Barre Phillips",
  "b",
  "US"
 ],
 "jacques-thollot": [
  "Jacques Thollot",
  "ds",
  "FR"
 ],
 "tony-oxley": [
  "Tony Oxley",
  "ds",
  "DE"
 ],
 "alan-skidmore": [
  "Alan Skidmore",
  "ts",
  "GB"
 ],
 "peter-warren": [
  "Peter Warren",
  "b",
  "US"
 ],
 "johnny-hodges": [
  "Johnny Hodges",
  "",
  "US"
 ]
});
  add(D.groups ||= {}, {
 "richie-vitale-quintet": [
  "Richie Vitale Quintet",
  "bartz:as:;tardo-hammer:p:;mb-144db89d:ds:;john-ray:b:;richie-vitale:flh:"
 ],
 "jimmy-woods-sextet": [
  "Jimmy Woods Sextet",
  "andrew-hill:p:;carmell-jones:tp:;elvin:ds:;harold-land:ts:;george-tucker:b:;jimmy-woods:as:"
 ],
 "the-roland-kirk-quartet": [
  "The Roland Kirk Quartet",
  "jaki-byard:p:;rdavis:b:;elvin:ds:;rahsaan-roland-kirk:castanets:"
 ],
 "ray-bryant-trio": [
  "Ray Bryant Trio",
  "ray-bryant:p:;briley:ds:;jimmy-rowser:b:"
 ],
 "ny5": [
  "NY5",
  "barron:ep:;micha-urbaniak:arr:;ted-dunbar:g:;roy-haynes:ds:;buster-williams:b:"
 ],
 "prima-materia": [
  "Prima Materia",
  "rali:ds:;louis-belogenis:ts:;allan-chase:as:;joe-gallant:b:;greg-murphy:p:"
 ],
 "myra-melford-trio": [
  "Myra Melford Trio",
  "joe-mcphee:flh:;rali:ds:;borah-bergman:p:;wilber-morris:b:;lindsey-horner:b:;myra-melford:p:;tom-rainey:ds:"
 ],
 "jan-garbarek-bobo-stenson-quartet": [
  "Jan Garbarek - Bobo Stenson Quartet",
  "jon-christensen:perc:;palle-danielsson:b:;jan-garbarek:ss:;bobo-stenson:p:"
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
 "mb-76326c33": "",
 "mb-b4a601fc": "",
 "mb-d9ea8995": "",
 "george-tucker": "George Tucker (musician)",
 "selwart-clarke": "",
 "richie-resnicoff": "",
 "jimmy-young": "",
 "paul-meyers": "",
 "annabelle-hoffman": "",
 "dennis-james": "",
 "vito-lesczak": "",
 "tex-allen": "",
 "lawrence-killian": "",
 "cecil-mcbee-jr": "",
 "allen-nelson": "",
 "artie-webb": "",
 "billy-greene": "",
 "john-di-martino": "",
 "suzanne-klewan": "",
 "nobu-urushiyama": "",
 "joe-gallant": "",
 "greg-murphy": "",
 "lindsey-horner": "",
 "richard-landrum": "",
 "little-rock": "",
 "russ-andrews": "",
 "al-hall": "Al Hall (musician)",
 "jim-phillips": "",
 "john-eckert": "",
 "gordon-edwards": "",
 "gene-golden": "",
 "john-blair": "",
 "baba-feme": "",
 "jesse-kilpatrick": "",
 "don-pate": "",
 "carl-schroeder": "",
 "hans-henrik-bay": "",
 "svend-erik-n-rregaard": "",
 "ann-farholt": "",
 "karsten-bagge": "",
 "thomas-fonnesb-k": "",
 "peter-fuglsang": "",
 "per-gade": "",
 "paolo-russo": "",
 "jon-christensen": "Jon Christensen (musician)",
 "leroy-lowe": "",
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
 "michael-white": "Michael White (violinist)",
 "louie-bellson": "",
 "benny-carter": "",
 "art-tatum": "",
 "eric-dolphy": "",
 "george-duvivier": "",
 "charlie-persip": "",
 "mal-waldron": "",
 "jimmy-heath": "",
 "don-sleet": "",
 "sam-brown": "",
 "hubert-laws": "",
 "grady-tate": "",
 "ralph-macdonald": "",
 "richard-tee": "",
 "bob-james": "Bob James (musician)",
 "eddie-gomez": "Eddie Gómez",
 "art-davis": "Art Davis (bassist)",
 "frank-foster": "Frank Foster (jazz musician)",
 "andrew-hill": "Andrew Hill (pianist)",
 "charles-davis": "Charles Davis (saxophonist)",
 "wilbur-bad-bascomb": "Wilbur Bascomb",
 "buddy-williams": "Buddy Williams (jazz drummer)",
 "george-davis": "",
 "kenny-washington": "Kenny Washington (musician)",
 "george-adams": "George Adams (musician)",
 "alan-braufman": "Alan Michael Braufman",
 "donald-smith": "",
 "james-williams": "James Williams (musician)",
 "sir-roland-hanna": "Roland Hanna",
 "rob-schneiderman": "Rob Schneiderman (mathematician)",
 "earl-turbinton-jr": "Earl Turbinton",
 "mb-0253d7ad": "",
 "william-parker": "William Parker (musician)",
 "louis-belogenis": "",
 "tony-scott": "Tony Scott (musician)",
 "eddie-cleanhead-vinson": "Eddie Vinson",
 "sonny-morgan": "",
 "bernard-pretty-purdie": "Bernard Purdie",
 "carl-burnett": "",
 "phineas-newborn-jr": "Phineas Newborn Jr.",
 "eddie-de-haas": "",
 "hannibal-marvin-peterson": "Hannibal Lokumbe",
 "lars-m-ller": "",
 "joel-weiskopf": "",
 "severi-pyysalo": "",
 "wolf-kerschek": "",
 "ulf-meyer": "",
 "martin-wind": "",
 "benjamin-koppel": "",
 "ole-kock-hansen": "",
 "bobo-moreno": "",
 "derek-bailey": "Derek Bailey (guitarist)",
 "wolfgang-engstfeld": "",
 "joel-allouche": "",
 "serge-lazarevitch": "",
 "maurice-magnoni": "",
 "stu-martin": "Stu Martin (drummer)",
 "jacques-thollot": "",
 "peter-warren": "Peter Warren (American musician)"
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
  "ESP-Disk’",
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
 ],
 [
  "tatum-carter-bellson",
  "Tatum, Carter, Bellson",
  1954,
  "Clef Records",
  "art-tatum,rcarter,louie-bellson",
  "louie-bellson:ds;benny-carter:as;art-tatum:p"
 ],
 [
  "where",
  "Where?",
  1961,
  "New Jazz",
  "rcarter,eric-dolphy,mal-waldron",
  "rcarter:cello, b;eric-dolphy:fl, bcl, as;george-duvivier:b;charlie-persip:ds;mal-waldron:p"
 ],
 [
  "all-members",
  "All Members",
  1961,
  "Jazzland",
  "don-sleet",
  "rcarter:b;cobb:ds;jimmy-heath:ts;wkelly:p;don-sleet:tp"
 ],
 [
  "uptown-conversation",
  "Uptown Conversation",
  1969,
  "Embryo Records",
  "rcarter",
  "sam-brown:g;rcarter:b;cobham:ds;hancock:p, ep;hubert-laws:fl;grady-tate:ds"
 ],
 [
  "blues-farm",
  "Blues Farm",
  1973,
  "CTI",
  "rcarter",
  "rcarter:arr, cond, b;sam-brown:g;cobham:ds;hubert-laws:fl;ralph-macdonald:perc;richard-tee:ep;bob-james:ep;gene-bertoncini:g"
 ],
 [
  "the-dejohnette-complex",
  "The Dejohnette Complex",
  1969,
  "",
  "dejohnette",
  "cowell:p, ep;dejohnette:ds, melodica;roy-haynes:ds;maupin:ts, fl, end-blown flute;vitous:b;eddie-gomez:b"
 ],
 [
  "have-you-heard",
  "Have You Heard?",
  1970,
  "CBS/Sony",
  "dejohnette",
  "dejohnette:ds;mb-76326c33:p;maupin:woodwind;gary-peacock:b"
 ],
 [
  "ruta-and-daitya",
  "Ruta and Daitya",
  1973,
  "ECM Records",
  "jarrett,dejohnette",
  "dejohnette:perc;jarrett:fl, org, p"
 ],
 [
  "jackeyboard",
  "Jackeyboard",
  1973,
  "Trio",
  "dejohnette",
  "dejohnette:p;mb-b4a601fc:b;mb-d9ea8995:perc"
 ],
 [
  "together",
  "Together!",
  1961,
  "Atlantic",
  "elvin,pjjones",
  "pchambers:b;curtis-fuller:tb;elvin:ds;pjjones:ds;wkelly:p;blue-mitchell:tp;mobley:ts"
 ],
 [
  "elvin",
  "Elvin!",
  1962,
  "Riverside",
  "elvin",
  "art-davis:b;frank-foster:sax, ts;elvin:ds;hjones:p;thad-jones:tp;frank-wess:fl"
 ],
 [
  "conflict",
  "Conflict",
  1963,
  "Contemporary",
  "jimmy-woods-sextet,elvin",
  "andrew-hill:p;carmell-jones:tp;elvin:ds;harold-land:ts;george-tucker:b;jimmy-woods:as"
 ],
 [
  "illumination",
  "Illumination!",
  1964,
  "Impulse!",
  "elvin,garrison,tyner",
  "charles-davis:bs;garrison:b;elvin:ds;prince-lasha:woodwind;sonny-simmons:woodwind;tyner:p"
 ],
 [
  "rip-rig-and-panic",
  "Rip, Rig & Panic",
  1965,
  "Limelight",
  "the-roland-kirk-quartet,elvin",
  "jaki-byard:p;rdavis:b;elvin:ds;rahsaan-roland-kirk:sax, castanets"
 ],
 [
  "experience-and-judgment",
  "Experience and Judgment",
  1974,
  "Atlantic",
  "bey",
  "wilbur-bad-bascomb:b;selwart-clarke:strings;buddy-williams:ds;bey:vo, p;george-davis:g;richie-resnicoff:g;jimmy-young:ds"
 ],
 [
  "ballads-blues-and-bey",
  "Ballads, Blues & Bey",
  1996,
  "Evidence",
  "bey",
  "bey:p, vo"
 ],
 [
  "shades-of-bey",
  "Shades of Bey",
  1998,
  "Evidence",
  "bey",
  "paul-meyers:g;bey:vo, p;bartz:as;victor-lewis:ds;peter-washington:b;geri-allen:p;annabelle-hoffman:cello;dennis-james:b;andy-stein:vln"
 ],
 [
  "chillin-with-andy-bey",
  "Chillin' with Andy Bey",
  2003,
  "Minor Music",
  "bey",
  "bey:p, vo"
 ],
 [
  "aint-necessarily-so",
  "Ain't Necessarily So",
  2007,
  "12th Street Records",
  "bey",
  "bey:p, vo;kenny-washington:ds;peter-washington:b;vito-lesczak:ds"
 ],
 [
  "almanac",
  "Almanac",
  1967,
  "",
  "mike-nock",
  "eddie-marshall:perc;maupin:woodwind;cecil-mcbee:b;mike-nock:p"
 ],
 [
  "mutima",
  "Mutima",
  1974,
  "Strata-East",
  "cecil-mcbee",
  "george-adams:ts, ss;tex-allen:tp, flh;alan-braufman:as;michael-carvin:perc;onaje-allan-gumbs:p, ep;bhart:perc;jimmy-hopps:ds, perc;lawrence-killian:perc, bell;cecil-mcbee:b;cecil-mcbee-jr:b;allen-nelson:ds;artie-webb:fl;dee-dee-bridgewater:vo"
 ],
 [
  "luv",
  "Luv",
  1976,
  "Trio",
  "donald-smith,cecil-mcbee,dejohnette",
  "dejohnette:ds;cecil-mcbee:b;donald-smith:p"
 ],
 [
  "time-speaks",
  "Time Speaks",
  1983,
  "Baystate",
  "golson",
  "barron:p;golson:ts;hubbard:tp;cecil-mcbee:b;briley:ds;wshaw:tp"
 ],
 [
  "power-trio",
  "Power Trio",
  1991,
  "Novus",
  "jhicks,cecil-mcbee,elvin",
  "jhicks:p;elvin:ds;cecil-mcbee:b"
 ],
 [
  "at-the-five-spot-volume-1",
  "At the Five Spot, Volume 1",
  1961,
  "Prestige",
  "eric-dolphy",
  "ed-blackwell:ds;rdavis:b;eric-dolphy:as, bcl;booker-little:tp;mal-waldron:p"
 ],
 [
  "jazz-for-a-sunday-afternoon",
  "Jazz for a Sunday Afternoon",
  1968,
  "Solid State Records",
  "pepper-adams,corea,rdavis,dizzy-gillespie,elvin,mel-lewis,ray-nance",
  "pepper-adams:bs;corea:p;rdavis:b;dizzy-gillespie:tp;mel-lewis:ds;ray-nance:vln;elvin:ds"
 ],
 [
  "heavy-sounds",
  "Heavy Sounds",
  1968,
  "",
  "elvin,rdavis",
  "rdavis:b;frank-foster:ts;billy-greene:p;elvin:ds, g"
 ],
 [
  "tenderness",
  "Tenderness",
  1985,
  "SteepleChase",
  "walt-dickerson,rdavis",
  "rdavis:b;walt-dickerson:vib"
 ],
 [
  "four-play",
  "Four Play",
  1986,
  "DIW",
  "clifford-jordan,rdavis,james-williams,ronnie-burrage",
  "ronnie-burrage:ds;rdavis:b;clifford-jordan:ts;james-williams:p"
 ],
 [
  "the-new-york-jazz-quartet-in-chicago",
  "The New York Jazz Quartet in Chicago",
  1983,
  "Bee Hive Records",
  "sir-roland-hanna,frank-wess,george-mraz,briley",
  "sir-roland-hanna:p;george-mraz:b;briley:ds;frank-wess:woodwind"
 ],
 [
  "standards",
  "Standards",
  1993,
  "Reservoir",
  "rob-schneiderman,rufus-reid,briley",
  "rufus-reid:b;briley:ds;rob-schneiderman:p"
 ],
 [
  "weaver-of-dreams",
  "Weaver of Dreams",
  1996,
  "Joken Records",
  "briley",
  "sir-roland-hanna:p;george-mraz:b;briley:ds;frank-wess:woodwind"
 ],
 [
  "blue-moon",
  "Blue Moon",
  2004,
  "Venus Records",
  "bob-kindred,john-di-martino,george-mraz,briley",
  "bob-kindred:ts;john-di-martino:p;george-mraz:b;briley:ds"
 ],
 [
  "complete-recordings",
  "Complete Recordings",
  2006,
  "Lone Hill Jazz",
  "ray-bryant-trio,jimmy-rowser,briley",
  "ray-bryant:p;briley:ds;jimmy-rowser:b"
 ],
 [
  "pinnacle",
  "Pinnacle",
  1975,
  "32 Jazz",
  "buster-williams",
  "sfortune:fl, ss;guilherme-franco:perc;onaje-allan-gumbs:key;bhart:ds;earl-turbinton-jr:ss, bcl;buster-williams:b, vo;suzanne-klewan:vo;wshaw:tp"
 ],
 [
  "crystal-reflections",
  "Crystal Reflections",
  1976,
  "Muse Records",
  "buster-williams",
  "roy-ayers:vib;barron:p;bhart:ds;nobu-urushiyama:perc;buster-williams:b;suzanne-klewan:vo;jimmy-rowles:p"
 ],
 [
  "chet-baker-and-wolfgang-lackerschmid",
  "Chet Baker & Wolfgang Lackerschmid",
  1980,
  "Sandra Music Productions",
  "chet-baker,wolfgang-lackerschmid,larry-coryell,buster-williams,tony",
  "chet-baker:tp, vo;larry-coryell:g;wolfgang-lackerschmid:vib;buster-williams:b;tony:ds"
 ],
 [
  "dreams-come-true",
  "Dreams Come True",
  1980,
  "Buddah Records",
  "buster-williams",
  "buster-williams:b;onaje-allan-gumbs:arr;hubert-laws:fl;mb-0253d7ad:perc"
 ],
 [
  "music-for-violin-and-jazz-quartet",
  "Music for Violin & Jazz Quartet",
  1981,
  "Jazz America Marketing",
  "ny5,micha-urbaniak,roy-haynes,barron,buster-williams,ted-dunbar",
  "barron:p, ep;micha-urbaniak:arr, vln;ted-dunbar:g;roy-haynes:ds;buster-williams:b"
 ],
 [
  "duo-exchange",
  "Duo Exchange",
  1973,
  "Survival Records",
  "rali,frank-lowe",
  "rali:ds, perc;frank-lowe:fl, ts, perc"
 ],
 [
  "blackbird",
  "Blackbird",
  1991,
  "Timeless Records",
  "jaco-pastorius,rali",
  "rali:ds;jaco-pastorius:b"
 ],
 [
  "touchin-on-trane",
  "Touchin’ on Trane",
  1993,
  "FMP",
  "charles-gayle,william-parker,rali",
  "rali:ds;charles-gayle:ts;william-parker:b"
 ],
 [
  "meditations",
  "Meditations",
  1995,
  "Knitting Factory Works",
  "prima-materia,rali",
  "rali:ds;louis-belogenis:ts;allan-chase:as;joe-gallant:b;greg-murphy:p"
 ],
 [
  "the-october-revolution",
  "The October Revolution",
  1996,
  "Evidence",
  "rali,borah-bergman,joe-mcphee,wilber-morris,myra-melford-trio",
  "joe-mcphee:flh, ts, wind instruments;rali:ds;borah-bergman:p;wilber-morris:b;lindsey-horner:b;myra-melford:p;tom-rainey:ds"
 ],
 [
  "golden-moments",
  "Golden Moments",
  1982,
  "Muse Records",
  "tony-scott,bevans,garrison,pete-la-roca",
  "bevans:p;garrison:b;pete-la-roca:ds;tony-scott:cl"
 ],
 [
  "live-at-the-half-note",
  "Live at the Half Note",
  2008,
  "Jazz Lips",
  "bevans,warne-marsh,garrison,paul-motian",
  "bevans:p;garrison:b;konitz:as;warne-marsh:ts;paul-motian:ds;peter-ind:b;al-levitt:ds"
 ],
 [
  "spirits-known-and-unknown",
  "Spirits Known and Unknown",
  1969,
  "Flying Dutchman",
  "leon",
  "rdavis:b;roy-haynes:ds;richard-landrum:perc;little-rock:ts;cecil-mcbee:b;lonnie:p;leon:vo"
 ],
 [
  "super-black-blues-volume-ii",
  "Super Black Blues, Volume II",
  1970,
  "BluesTime",
  "leon,t-bone-walker,eddie-cleanhead-vinson,big-joe-turner",
  "russ-andrews:ts;al-hall:b;elvin:ds;wkelly:p;lawrence-lucie:g;eddie-cleanhead-vinson:as, vo;t-bone-walker:g, vo;big-joe-turner:vo;neal-creque:p;sherman-ferguson:ds;richard-landrum:perc;jim-phillips:b;sonny-morgan:perc;leon:vo"
 ],
 [
  "3-shades-of-blue",
  "3 Shades of Blue",
  1970,
  "Philips",
  "johnny-hodges,leon,oliver-nelson",
  "oliver-nelson:arr, cond"
 ],
 [
  "blues-and-the-soulful-truth",
  "Blues and the Soulful Truth",
  1973,
  "Flying Dutchman",
  "leon",
  "pee-wee-ellis:arr, cond, org, sax;neal-creque:org, p;cornell-dupree:g;john-eckert:tp;gordon-edwards:b;dick-griffin:tb;cecil-payne:sax;bernard-pretty-purdie:ds;leon:vo, perc;sclarke:b;gene-golden:perc;airto:ds;john-blair:vln;baba-feme:perc;jesse-kilpatrick:ds;don-pate:b;larry-coryell:g"
 ],
 [
  "a-piece-of-cake",
  "A Piece of Cake",
  1980,
  "Palcoscenico Records",
  "leon,hubbard",
  "hubbard:flh, tp, brass;larry-klein:b;leon:vo;carl-burnett:ds;hadley-caliman:ts;billy-childs:key"
 ],
 [
  "we-three",
  "We Three",
  1959,
  "New Jazz",
  "roy-haynes,phineas-newborn-jr,pchambers",
  "pchambers:b;roy-haynes:ds;phineas-newborn-jr:p"
 ],
 [
  "just-us",
  "Just Us",
  1960,
  "Prestige",
  "roy-haynes",
  "eddie-de-haas:b;roy-haynes:ds;richard-wyands:p"
 ],
 [
  "cymbalism",
  "Cymbalism",
  1963,
  "New Jazz",
  "roy-haynes",
  "roy-haynes:ds;ronnie-mathews:p;larry-ridley:b;frank-strozier:as, fl"
 ],
 [
  "cracklin",
  "Cracklin’",
  1963,
  "New Jazz",
  "roy-haynes",
  "booker-ervin:ts;roy-haynes:ds;ronnie-mathews:p;larry-ridley:b"
 ],
 [
  "hip-ensemble",
  "Hip Ensemble",
  1971,
  "Mainstream Records",
  "roy-haynes",
  "george-adams:woodwind;roy-haynes:perc;hannibal-marvin-peterson:tp;carl-schroeder:p"
 ],
 [
  "copenhagen-groove",
  "Copenhagen Groove",
  1989,
  "Stunt Records",
  "lars-m-ller,thomas-clausen,niels-henning-rsted-pedersen,cobb",
  "thomas-clausen:p;cobb:ds;lars-m-ller:ts;niels-henning-rsted-pedersen:b;joel-weiskopf:p;ben-wolfe:b"
 ],
 [
  "piano-music",
  "Piano Music",
  1989,
  "M•A Music International",
  "thomas-clausen",
  "thomas-clausen:p"
 ],
 [
  "meets-thomas-clausen",
  "Meets Thomas Clausen",
  1997,
  "Music Mecca",
  "jesper-thilo,ann-farholt,thomas-clausen",
  "hans-henrik-bay:g;thomas-clausen:p;svend-erik-n-rregaard:ds;jesper-thilo:ts;mads-vinding:b;ann-farholt:vo"
 ],
 [
  "spanish-blue",
  "Spanish Blue",
  2010,
  "Stunt Records",
  "thomas-clausen",
  "karsten-bagge:ds;thomas-clausen:p;thomas-fonnesb-k:b;peter-fuglsang:reeds;per-gade:g;paolo-russo:bandoneón"
 ],
 [
  "turn-out-of-the-stars",
  "Turn Out of the Stars",
  2020,
  "",
  "thomas-clausen,severi-pyysalo",
  "thomas-clausen:p;severi-pyysalo:vib"
 ],
 [
  "unriel",
  "UnRiel",
  1997,
  "Stunt Records",
  "alex-riel",
  "jerry-bergonzi:ts;michael-brecker:ts;eddie-gomez:b;alex-riel:ds;mstern:g;niels-lan-doky:p"
 ],
 [
  "rielatin",
  "Rielatin’",
  2000,
  "Stunt Records",
  "alex-riel",
  "jerry-bergonzi:ts;michael-brecker:ts;chris-minh-doky:b;alex-riel:ds;kenny-werner:p;mstern:g"
 ],
 [
  "kinnings",
  "Kinnings",
  2003,
  "Storyville Records",
  "ulf-meyer,martin-wind,alex-riel",
  "wolf-kerschek:p, ep;ulf-meyer:g;alex-riel:ds;martin-wind:b"
 ],
 [
  "feels-like-home",
  "Feels Like Home",
  2005,
  "Cowbell Music",
  "ulf-meyer,martin-wind,alex-riel,benjamin-koppel",
  "ulf-meyer:g;alex-riel:ds;martin-wind:b;benjamin-koppel:as"
 ],
 [
  "the-adventures-of-a-polar-expedition",
  "The Adventures of a Polar Expedition",
  2010,
  "Cowbell Music",
  "hans-ulrik,benjamin-koppel,jon-balke,palle-danielsson,alex-riel",
  "jon-balke:p;palle-danielsson:b;benjamin-koppel:sax;alex-riel:ds;hans-ulrik:sax"
 ],
 [
  "the-truth-live-at-montmartre",
  "The Truth - Live at Montmartre",
  1988,
  "Storyville Records",
  "niels-lan-doky,bberg,bo-stief,terri-lyne-carrington",
  "bberg:ts;terri-lyne-carrington:ds;niels-lan-doky:p;bo-stief:b"
 ],
 [
  "50-ways-to-leave-your-lover",
  "50 Ways to Leave Your Lover",
  2010,
  "Stunt Records",
  "bo-stief,bobo-moreno,ole-kock-hansen",
  "ole-kock-hansen:p, strings;bo-stief:b;bobo-moreno:vo"
 ],
 [
  "our-songs",
  "Our Songs",
  2021,
  "",
  "alex-riel,bo-stief,carsten-dahl",
  "carsten-dahl:p;alex-riel:ds;bo-stief:b"
 ],
 [
  "new-acoustic-swing-duo",
  "New Acoustic Swing Duo",
  1967,
  "Instant Composers Pool",
  "han-bennink,willem-breuker",
  "han-bennink:perc;willem-breuker:reeds"
 ],
 [
  "instant-composers-pool",
  "Instant Composers Pool",
  1968,
  "Instant Composers Pool",
  "han-bennink,misha-mengelberg,john-tchicai",
  "han-bennink:ds;misha-mengelberg:p;john-tchicai:as"
 ],
 [
  "the-topography-of-the-lungs",
  "The Topography of the Lungs",
  1970,
  "Incus Records",
  "evan-parker,derek-bailey,han-bennink",
  "derek-bailey:g;han-bennink:perc;evan-parker:sax"
 ],
 [
  "balls",
  "Balls",
  1970,
  "FMP",
  "peter-brotzmann,fred-van-hove,han-bennink",
  "han-bennink:perc;peter-brotzmann:ts;fred-van-hove:p"
 ],
 [
  "han-bennink-and-derek-bailey",
  "Han Bennink & Derek Bailey",
  1971,
  "Instant Composers Pool",
  "derek-bailey,han-bennink",
  "han-bennink:ds, tp, natural trumpet, other instruments;derek-bailey:g"
 ],
 [
  "witchi-tai-to",
  "Witchi-Tai-To",
  1973,
  "ECM Records",
  "jan-garbarek-bobo-stenson-quartet",
  "jon-christensen:perc;palle-danielsson:b;jan-garbarek:ss, ts;bobo-stenson:p"
 ],
 [
  "belonging",
  "Belonging",
  1974,
  "ECM Records",
  "jan-garbarek,jarrett,palle-danielsson,jon-christensen",
  "jon-christensen:ds, perc;palle-danielsson:b;jan-garbarek:ss, ts, sax;jarrett:p"
 ],
 [
  "continuous-flow",
  "Continuous Flow",
  1980,
  "MOOD Records",
  "wolfgang-engstfeld,michel-herr,palle-danielsson,leroy-lowe",
  "wolfgang-engstfeld:sax, ss, ts;palle-danielsson:b;michel-herr:p;leroy-lowe:ds"
 ],
 [
  "andata-senza-ritorno",
  "Andata Senza Ritorno",
  1988,
  "Plainisphare",
  "joel-allouche,palle-danielsson,serge-lazarevitch,maurice-magnoni,enrico-rava",
  "joel-allouche:perc;palle-danielsson:b;serge-lazarevitch:g;maurice-magnoni:ts;enrico-rava:flh"
 ],
 [
  "personal-mountains",
  "Personal Mountains",
  1989,
  "ECM Records",
  "jarrett",
  "jon-christensen:ds;palle-danielsson:b;jan-garbarek:sax;jarrett:p"
 ],
 [
  "sound-of-feelings",
  "Sound of Feelings",
  1969,
  "BYG Records",
  "joachim-kuhn",
  "jean-francois-jenny-clark:fl, b, bell;joachim-kuhn:p, fl, as, perc, bell, shehnai;aldo-romano:ds, fl, perc, bell"
 ],
 [
  "bloody-rockers",
  "Bloody Rockers",
  1969,
  "BYG Records",
  "joachim-kuhn,rolf-kuhn",
  "joachim-kuhn:org, p, as, shehnai;volker-kriegel:g;rolf-kuhn:cl;gunter-lenz:b;stu-martin:ds"
 ],
 [
  "monday-morning",
  "Monday Morning",
  1969,
  "Hör Zu Black Label",
  "rolf-kuhn,joachim-kuhn",
  "joachim-kuhn:p;rolf-kuhn:cl;john-surman:bs;eje-thelin:tb;stu-martin:ds;barre-phillips:b;jacques-thollot:ds"
 ],
 [
  "paris-is-wonderful",
  "Paris is Wonderful",
  1970,
  "BYG Records",
  "joachim-kuhn",
  "joachim-kuhn:p, as;aldo-romano:ds;jacques-thollot:ds;jean-francois-jenny-clark:b"
 ],
 [
  "going-to-the-rainbow",
  "Going to the Rainbow",
  1971,
  "BASF",
  "rolf-kuhn",
  "corea:ep;joachim-kuhn:key;rolf-kuhn:cl;tony-oxley:ds;alan-skidmore:ts;john-surman:sax;peter-warren:b"
 ]
]) if (!have.has(r[0])) D.records.push(r);
  add(D.tracks ||= {}, {"ode-to-super":[["Monk's Dance",392],["Ode to Super",500],["Great Rainstreet Blues",610],["Watercircle",650],["Red Cross",721]],"altissimo":[["Another Hairdo",225],["Mode for Jay Mac",585],["Love Choral",452],["Fanfare",369],["Du (Rain)",212],["Hymn",187],["Telieledu Rama",453]],"infinite-jones":[["Infinite Jones",402],["Deliverance",823],["Jua",424],["Absitively Posolutely",177],["Rise On",197],["Who Can See the Shadow of the Moon",317],["Bamboo Madness",150]],"the-shadow-do":[["Winding Roads",199],["Mother Nature",395],["Love Tones",316],["Gentle Smiles (Saxy)",261],["Make Me Feel Better",281],["Sea Gypsy",377],["For My Baby",299],["Incident",180]],"music-is-my-sanctuary":[["Music Is My Sanctuary",382],["Carnaval De L'esprit",358],["Love Ballad",251],["Swing Thing",413],["Oo Baby Baby",355],["Macaroni",402]],"shadows":[["Marion's Theme",585],["Shadows",746],["Song of the Underground Railroad",623],["Peresina",871],["How Do You Keep the Music Playing",287],["Children of the Night",569],["Holiday for Strings",461]],"dreamsville":[["My Turn",339],["Saudade",474],["Namely You",558],["Dreamsville",427],["Asiatic Raes",377],["Bibbo’s Tune",375],["Eclipso",415],["When Last I Saw You",278],["Sound for Sore Ears",412]],"harlem-sunset":[["Another Planet",692],["Excuse Me Now",392],["I Want to Talk About You",441],["Club",253],["The Wizard",523],["Circle Dance",424],["We (To Kristen and Me)",318],["Harlem Sunset",152]],"alto-memories":[["Stolen Moments",516],["UFO",313],["Jeanine",554],["Minority",340],["Billie Bounce",229],["Embraceable You",360],["Capuchin Swing",371],["Lonely Woman",591],["When Lights Are Low",296],["Warm Valley",452]],"episode-one-children-of-harlem":[["Amos ’n’ Andy Theme One & Spoken Intro",188],["Tap Dancer",422],["If This Isn’t Love",640],["Tico Tico",525],["Ezekial Saw the Wheel",533],["Children of Harlem",456],["Crazy She Calls Me",775],["Heavy Blue",312],["Ruby Begonia & Amos ’n’ Andy Theme Two",91]],"homeland":[["New Life Blues",388],["Leira",568],["Guys and Dolls",426],["Falling",342],["Doron",524],["More Than That",649],["J.C.",452],["Homeland",717],["Kiki",446]],"harlem-bush-music-taifa-and-uhuru":[["Rise",327],["People Dance",636],["Du (Rain)",260],["Drinking Song",317],["Taifa",257],["Parted",122],["The Warrior's Song",368],["Blue (A Folk Tale)",987],["Uhuru Sasa",408],["Vietcong",315],["Celestial Blues",454],["The Planets",308]],"pharoahs-first":[["Seven by Seven",1585],["Bethera",1424]],"tauhid":[["Upper Egypt & Lower Egypt",976],["Japan",204],["Aum / Venus / Capricorn Rising",887]],"jewels-of-thought":[["Hum-Allah-Hum-Allah-Hum-Allah",904],["Sun in Aquarius, Part 1",502],["Sun in Aquarius, Part 2",1196]],"deaf-dumb-blind-summun-bukmun-umyun":[["Summun, Bukmun, Umyun",1281],["Let Us Go Into the House of the Lord",1067]],"thembi":[["Astral Traveling",350],["Red, Black & Green",536],["Thembi",425],["Love",313],["Morning Prayer",551],["Bailophone Dance",344]],"live-in-seattle":[["Cosmos",649,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Out of This World, Part 1",524,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Out of This World, Part 2",934,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Evolution, Part 1",1273,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Evolution, Part 2",909,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Tapestry in Sound",367,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"]],"journey-in-satchidananda":[["Journey in Satchidananda",400],["Shiva-Loka",398],["Stopover Bombay",174],["Something About John Coltrane",585],["Isis and Osiris",690,"live, 1970-07-04: The Village Gate, New York, NY, United States"]],"tatum-carter-bellson":[["My Blue Heaven",253],["Blues in B Flat",353],["Street of Dreams",238],["Idaho",264],["'s Wonderful",209],["Hands Across the Table",227],["Old Fashioned Love",309],["(I'm Left with the) Blues in My Heart",369]],"where":[["Rally",343,"studio, \"Where?\", 1961/06/20"],["Bass Duet",344,"studio, \"Where?\", 1961/06/20"],["Softly, as in a Morning Sunrise",458,"studio, \"Where?\", 1961/06/20"],["Where?",362,"studio, \"Where?\", 1961/06/20"],["Yes Indeed",352,"studio, \"Where?\", 1961/06/20"],["Saucer Eyes",307,"studio, \"Where?\", 1961/06/20"]],"all-members":[["Brooklyn Bridge",343],["Secret Love",413],["Softly as in a Morning Sunrise",218],["Fast Company",357],["But Beautiful",459],["All Members",371],["The Hearing",382]],"uptown-conversation":[["Uptown Conversation",368],["Ten Strings",259],["Half a Row",545],["R.J.",172],["Little Waltz",445],["Einbahnstrasse",443],["Doom",365]],"blues-farm":[["Blues Farm",482],["A Small Ballad",341],["Django",333],["A Hymn for Him",494],["Two-Beat Johnson",172],["R2, M1",367]],"the-dejohnette-complex":[["Equipoise",241],["The Major General",397],["Miles' Mode",398],["Requiem Number 1",146],["Mirror Image",313],["Papa-Daddy and Me",475],["Brown, Warm and Wintry",306],["Requiem Number 2",101]],"have-you-heard":[["Have You Heard?",1385],["For Jane",481],["Neophilia (Love of the New)",597],["Papa Daddy",1205]],"ruta-and-daitya":[["Overture Communion",360],["Ruta and Daitya",675],["All We Got",120],["Sounds of Peru (Submergence; Awakening)",391],["Algeria",347],["You Know, You Know",464],["Pastel Morning",124]],"jackeyboard":[["McCoy's Tune",682],["Fun Calypso",709],["Minority Blues",739],["Jack's Blues",612]],"together":[["Le Roi",360,"mono"],["Beau-Ty",773,"mono"],["Brown Sugar",898,"mono"]],"elvin":[["Lady Luck",379],["Buzz-At",391],["Shadowland",246],["Pretty Brown",210],["Ray-El",483],["Four and Six",301],["You Are Too Beautiful",260]],"conflict":[["Conflict",345],["Coming Home",360],["Aim",475],["Apart Together",403],["Look to Your Heart",349],["Pazmuerte",390]],"illumination":[["Nuttin' Out Jones",337],["Oriental Flower",230],["Half and Half",389],["Aborigine Dance in Scotland",253],["Gettin' on Way",315],["Just Us Blues",356]],"rip-rig-and-panic":[["No Tonic Pres",270],["Once in a While",235],["From Bechet, Byas and Fats",445],["Mystical Dream",155],["Rip, Rig and Panic",418],["Black Diamond",320],["Slippery, Hippery, Flippery",290]],"experience-and-judgment":[["Celestial Blues",206],["Experience",179],["Judgment",180],["I Know This Love Can’t Be Wrong",264],["Hibiscus",281],["You Should’ve Seen the Way",154],["Tune Up",252],["Rosemary Blue",207],["Being Uptight",188],["A Place Where Love Is",280],["Trust Us to Find the Way",161],["The Power of My Mind",175]],"ballads-blues-and-bey":[["Someone to Watch Over Me",383],["You'd Be So Nice to Come Home To",490],["I Let a Song Go Out of My Heart",462],["In a Sentimental Mood",426],["Willow Weep for Me",407],["Yesterdays",462],["If You Could See Me Now",378],["I'm Just a Lucky So & So",325],["Day Dream",444],["Embraceable You",394]],"shades-of-bey":[["Like a Lover (O Cantador)",284],["Midnight Blue",351],["Get It Straight (Straight, No Chaser)",390],["Pretty Girl (The Star Crossed Lovers)",321],["River Man",263],["Dark Shadows",382],["Believin' It (Half & Half)",226],["Some Other Time",254],["The Last Light of Evening (Blood Count)",420],["Drume Negrita (Afro-Cuban Lullaby)",176]],"chillin-with-andy-bey":[["Mountain Greenery",380],["With a Song in My Heart",302],["When Your Lover Has Gone",346],["My Heart Stood Still",280],["There Will Never Be Another You",307],["The Other Half of Me",407],["You Stepped Out of a Dream",225],["Sophisticated Lady",295],["More Love Than Your Love",407],["I've Got a Crush on You",364]],"aint-necessarily-so":[["Intro",30],["Ain’t Necessarily So",420],["Hey, Love",564],["All the Things You Are",322],["I Let a Song Go Out of My Heart",549],["If I Should Lose You",542],["On Second Thought",560],["Brother, Can You Spare a Dime?",518],["Someone to Watch Over Me",495]],"almanac":[["Specific Gravity One",382],["Symbiosis",332],["Emotivations",241],["Almanac",373],["Hallucinogen",222],["Double Split",225],["J.C. Dudley",172]],"mutima":[["From Within",681],["Voice of the 7th Angel",122],["Life Waves",553],["Mutima",821],["A Feeling",158],["Tulsa Black",370]],"luv":[["Mystic Man",401],["Stillness",394],["Nameless",428],["Call of Liberation",275],["The Magnetic \"A\"",380],["To Yaisa and Wanda With Luv",513]],"time-speaks":[["I’ll Remember April",480],["Time Speaks",632],["No Dancin’",419],["Jordu",638],["Blues for Duane",313],["Theme for Maxine",498]],"power-trio":[["Cousin Mary",396],["After the Rain",489],["\"D\" Bass-IC Blues",409],["Duke's Place",579],["Chelsea Bridge",518],["After the Morning",447]],"at-the-five-spot-volume-1":[["Fire Waltz",825,"live, \"Five Spot\", 1961/07/16"],["Bee Vamp",748,"live, \"Five Spot\", 1961/07/16, main take"],["The Prophet",1279]],"jazz-for-a-sunday-afternoon":[["Blues For Max",550],["Lullaby Of The Leaves",565],["Lover Come Back To Me",1155]],"heavy-sounds":[["Raunchy Rita",695],["Shiny Stockings",313],["M.E.",160],["Summertime",695],["Elvin's Guitar Blues",209],["Here's That Rainy Day",422]],"tenderness":[["Tenderness",580],["Devine Gemini",219],["So Thoughtful",287],["The Road Must Bend",542],["Play Son Play",488]],"four-play":[["Tokyo Road",442],["Japanese Dream",701],["I Mean You",364],["For My Nephews",506],["Hi-Fly",617],["Misako - Beautiful Shore",385]],"the-new-york-jazz-quartet-in-chicago":[["Four the Hard Way",0],["Wisteria",449],["Raise a Ruckus",0],["H & T Blues",0],["Ain't Nothin New",0],["You Don't Know What Love Is",469]],"standards":[["Love Letters",458],["So in Love",499],["Slow Boat to China",313],["Without a Song",535],["I Should Care",315],["Fly Me to the Moon",365],["Disritmia",449],["With a Song in My Heart",366],["When You Wish Upon a Star",285],["No One Else but Me",287]],"weaver-of-dreams":[["Black Nile",366],["Sweet and Lovely",516],["Witchcraft",388],["Tokudo",472],["Weaver of Dreams",393],["Solar",478],["You Don't Know What Love Is",469],["I Mean You",387],["Doonda",218]],"blue-moon":[["Do Nothin' Till You Hear From Me",355],["In a Sentimental Mood",314],["Crazy He Calls Me",361],["Moon and Sand",427],["Body and Soul",376],["The Things We Did Last Summer",378],["If You Could See Me Now",498],["Time on My Hands",373],["Blue Moon",445],["Warm Valley",329],["With the Wind and Rain in Your Hair",349]],"complete-recordings":[["What Is This Thing Called Love",237],["C-Jam Blues",231],["Sister Suzi",283],["This Is All I Ask",157],["Love For Sale",265],["Blowin' In The Wind",261],["Satin Doll",295],["Days Of Wine And Roses",253],["Blue Azure (aka Azure Te)",156],["All The Young Ladies",205],["Cold Turkey",159],["Shake A Lady",166],["Favela",160],["Chicago Serenade",137],["Congolese Children",163],["Blues March",151],["O Morro",229],["Mandecee",144],["Sometime Ago",194],["Slip-up",164],["Hello Dolly",209],["I Wish You Love",197]],"pinnacle":[["The Hump",691],["Noble Ego",418],["Pinnacle",287],["Tayamisha",393],["Batuki",859]],"crystal-reflections":[["Prism",433],["The Enchanted Flower",566],["I Love You",316],["I Dream Too Much",332],["Vibrations",702],["My Funny Valentine",204]],"chet-baker-and-wolfgang-lackerschmid":[["Mr. Biko",543],["Balzwaltz",376],["The Latin One",145],["Rue Gregoire du Tour",392],["Here’s That Rainy Day",254],["Toku Do",388]],"dreams-come-true":[["When the Sky Is Clear",521],["Betcha by Golly Wow",404],["Ain't Misbehavin'",436],["Seascape",532],["So Falls the Past",576],["Dreams Come True",455]],"music-for-violin-and-jazz-quartet":[["Yeah",357],["Sugar",383],["Pretext",171],["House of Jade",389],["Silver Serenade",268],["Cookin' At The Continental",288],["Kasha",344],["Deadline",357]],"duo-exchange":[["Exchange, Part 1",814],["Exchange, Part 2",908]],"blackbird":[["Broadway Blues",246],["Slang",334],["Purple Haze",939],["Fannie Mae",185],["Blackbird",380],["Donna Lee",437],["Continuum",306],["Naima",352]],"touchin-on-trane":[["Touchin’ on Trane, Part A",881,"live, 1991: Total Music Meeting ’91, Haus der jungen Talente, Berlin, Germany"],["Touchin’ on Trane, Part B",425,"live, 1991: Total Music Meeting ’91, Haus der jungen Talente, Berlin, Germany"],["Touchin’ on Trane, Part C",748,"live, 1991: Total Music Meeting ’91, Haus der jungen Talente, Berlin, Germany"],["Touchin’ on Trane, Part D",1662,"live, 1991: Total Music Meeting ’91, Haus der jungen Talente, Berlin, Germany"],["Touchin’ on Trane, Part E",288,"live, 1991: Total Music Meeting ’91, Haus der jungen Talente, Berlin, Germany"]],"meditations":[["The Father and the Son and the Holy Ghost",689,"live, 1995-06-23: What is Jazz? Festival, Knitting Factory"],["Compassion",433,"live, 1995-06-23: What is Jazz? Festival, Knitting Factory"],["Love",820,"live, 1995-06-23: What is Jazz? Festival, Knitting Factory"],["Consequences",818,"live, 1995-06-23: What is Jazz? Festival, Knitting Factory"],["Serenity",112,"live, 1995-06-23: What is Jazz? Festival, Knitting Factory"],["Band Introductions",114,"live, 1995-06-23: What is Jazz? Festival, Knitting Factory"]],"the-october-revolution":[["For Bill Dixon I",2454,"live, 1994-10-22: Fez Room Under the Time Cafe, New York, NY, USA"],["The Death of Danny Love",454,"live, 1994-10-22: Fez Room Under the Time Cafe, New York, NY, USA"],["For Bill Dixon II",1513,"live, 1994-10-22: Fez Room Under the Time Cafe, New York, NY, USA"]],"golden-moments":[["Like Someone in Love",335],["Walkin'",746],["I Can't Get Started",210],["Free and Easy Blues",528],["My Melancholy Baby",735]],"live-at-the-half-note":[["Palo Alto",556],["How About You",558],["My Melancholy Baby",417],["Scrapple From the Apple",476],["You Stepped Out of a Dream",462],["317 East 32nd Street",464],["April",527],["It's You or No One",492],["Just Friends",341],["Baby, Baby All the Time",0],["Lennie-Bird",0],["Subconscious-Lee",0],["Background Music",0],["It's You or Noone",0],["Body and Soul",0],["All the Things You Are",0],["You Go To My Head",0],["Invention in A minor",0],["Easy Livin'",0],["Star Eyes",0]],"spirits-known-and-unknown":[["The Creator Has a Master Plan (Peace)",266],["One",190],["Echoes",342],["Song for My Father",320],["Damn Nam (Ain't Goin' to Vietnam)",286],["Malcolm's Gone",525],["Let the Rain Fall on Me",339]],"super-black-blues-volume-ii":[["Honey Hush",197],["Yakety Yak",265],["Cleanhead Blues",248],["I Had a Dream",243],["Person to Person",212],["Welcome to New York",308],["Disillusion Blues",263],["Damn Nam (Ain't Goin' to Vietnam)",191],["Stormy Monday Blues",319],["Sail On",146]],"3-shades-of-blue":[["Empty Ballroom Blues",294],["Duke's Place",215],["Echoes of Harlem",260],["Disillusion Blues",236],["Yearning",320],["Welcome to New York",250],["Black, Brown and Beautiful",230],["Rockin' in Rhythm",189],["Creole Love Call",296],["It's Glory",175]],"blues-and-the-soulful-truth":[["Let's Go Down to Lucy",265],["L-O-V-E",173],["Gypsy Queen",619],["Love Each Other",194],["Shape Your Mind to Die",321],["Boom-Boom-Boom",292],["China Doll",306],["C.C. Rider",382]],"a-piece-of-cake":[["Introduction",40],["One",303,"live, 1979-11-05: CIAK, Milano, Italy"],["Sunflower",525,"live, 1979-11-05: CIAK, Milano, Italy"],["Let the Rain Fall on Me",455,"live, 1979-11-05: CIAK, Milano, Italy"],["Boom! Boom! Boom!",250,"live, 1979-11-05: CIAK, Milano, Italy"],["Yo-Yo Blues",480,"live, 1979-11-05: CIAK, Milano, Italy"],["Night in Tunisia",395,"live, 1979-11-05: CIAK, Milano, Italy"],["Cousin Mary",390,"live, 1979-11-05: CIAK, Milano, Italy"]],"we-three":[["Reflection",262,"mono"],["Sugar Ray",384,"mono"],["Solitaire",530,"mono"],["After Hours",678,"mono"],["Sneakin’ Around",262,"mono"],["Our Delight",240,"mono"]],"just-us":[["Down Home",449],["Sweet and Lovely",419],["As Long as There's Music",226],["Well Now",119],["Cymbalism",422],["Con Alma",394],["Speak Low",424]],"cymbalism":[["Modette",587],["I'm Getting Sentimental Over You",336],["Go'n' Git It!",232],["La Palomeinding",400],["Medley: Hag/Cymbalism/Oleo",665]],"cracklin":[["Scoochie",353,"mono"],["Dorian",407,"mono"],["Sketch of Melba",0,"mono"],["Honeydew",0,"mono"],["Under Paris Skies",0,"mono"],["Bad News Blues",0,"mono"]],"hip-ensemble":[["Equipoise",258],["I’m So High",250],["Tangiers",359],["Nothing Ever Changes for You My Love",253],["Satan’s Mysterious Feeling",398],["Medley: You Name It / List Ev’ry Voice and Sing",566]],"copenhagen-groove":[["Being There",297],["The Pyramid",372],["Teenage Blues",325],["Ingen Mas (No Sweat)",400],["The Night Has a Thousand Eyes",445],["Christmas Waltz",399],["Lower East Side Blues",549]],"piano-music":[["What Is This Thing Called Love",275],["You and the Night and the Music",240],["I Fall in Love Too Easily",325],["Nice Work If You Can Get It",212],["My Funny Valentine",291],["Ballad in G-major",180],["Sous les ponts de Paris",106],["Where Am I Going",181],["Lullaby",227],["Liza",150],["Dankeschoen",187],["Pomona",320],["Stella by Starlight",360],["Hymn to a Better World",250]],"meets-thomas-clausen":[["Groove Merchant",0],["September Song",0],["Five Bebop Tunes",0],["It Might as Well Be Spring",0],["Satin Doll",0],["Sophisticated Lady",0],["Svinninge Blues",0],["Beautiful Love",0],["Rabbits Res",0],["Shiny Stockings",0]],"spanish-blue":[["Elegy",327],["Homecoming",443],["Melancolia",467],["P M",461],["Nardis",417],["Twelve Little Soldiers",202],["Spanish Blue",460]],"turn-out-of-the-stars":[["Everything I Love",245],["Someday My Prince Will Come",446],["Willow Weep for Me",605],["Motion Picture",307],["Turn Out the Stars",386],["The Turnaround",308],["All the Things You Are",283],["Enkeli",297],["Leaves",292],["Green Eyes",334],["All Blues",301],["Toy Joy",330]],"unriel":[["Gecko Plex",441],["He's Dead Too",443],["On Again Off Again",478],["Amethyst",346],["Bruze",461],["Moment's Notice",451],["Channeling",604],["Invisible Light",342],["Unriel",337]],"rielatin":[["Did You Call Her Today",420],["Bessie’s Blues",693],["Committed",458],["Dexterity",502],["In My Own “Sweets” Way",238],["I Fall in Love Too Easily",501],["The Bat",489],["High Tops",390],["Lille Empum",313]],"kinnings":[["Kinnings",0],["The Soccerball",0],["O grande amor",0],["Biji",0],["Ain't Got Nothing but the Blues",0],["Birkelunden",0],["Pete's Repeat",0],["Fuglsang",0],["Groove Merchant",0],["Taylor's Test",0],["Do You Know What It Means to Miss New Orleans",0]],"feels-like-home":[["Gandhi",377],["The Old Country",382],["The Nearness of You",363],["Bluesette",233],["The Cruise Blues",318],["Locomotive Blues",488],["Blues in Klues",252],["Big Al",423],["Samba Rapido",179]],"the-adventures-of-a-polar-expedition":[["Nothing but Ice",391],["Time Piece",271],["The Great Sled Journey",393],["The Balloon Launch",143],["Floundering on the Pack Ice",177],["Struggling Homewards, in Good Spirits",151],["Kvitøya, the Findal Destination",221],["Hallucinating Optimism, Yet Realizing the End",125],["Quietness Before Departure",285],["The Legend of Fram",267],["Destination Home",323],["Farewell My Heart, My House",252],["Friendship",276],["The Great Open",220]],"the-truth-live-at-montmartre":[["The Truth",397],["I Tought About You",912],["Panduro",619],["Love and Passion",767]],"50-ways-to-leave-your-lover":[["Bless You",253],["I Do It for Your Love",332],["A Hard Day’s Night",193],["People Get Ready",217],["50 Ways to Leave Your Lover",199],["Both Sides Now",306],["Manic Depression",188],["Everytime We Say Goodbye",316],["Felicia",187],["Mais que nada",190],["Together Forever",212],["Yesterday",152]],"our-songs":[["My Song",225],["Høstdansen",178],["Moon River",322],["Den milde dag er lys og lang",146],["The Poet",315],["Vem kan segla forutan vind",241],["My Funny Valentine",284],["Stella by Starlight",314],["Giant Steps",208],["Jag vet en dejlig rosa",151],["Drømte mig en drøm",188]],"new-acoustic-swing-duo":[["Music for John Tchicai",465],["Felix Meritis and B.V.",275],["I.C.P. 1 for Maarten Derksen",100],["Singing the Impalpable Blues",195],["Mr M.A. de R. in A.",200],["Gamut",1276]],"instant-composers-pool":[["Amagabowl, Part I: No. A",173],["Amagabowl, Part I: No. B",289],["Amagabowl, Part I: No. C",160],["Amagabowl, Part I: No. D",600],["Amagabowl, Part I: No. E",192],["Amagabowl, Part II: No. F/G",434],["Amagabowl, Part II: No. H/I",208],["Amagabowl, Part II: No. J",146],["Sweet Smells",278],["Vietcong",451]],"the-topography-of-the-lungs":[["Titan Moon",1253],["For Peter B & Peter K",279],["Fixed Elsewhere",309],["Dogmeat",747]],"balls":[["Balls",873],["Garten - für Angelika",373],["Filet Americain",497],["De daag waarop Sipke eindelijk zijn nagels knipte, en verder alle andere A moten voor hem openstonden I.C.P. 17",674]],"han-bennink-and-derek-bailey":[["An old woman is shelling beans inside her privy parts. It sounds “Like the deep croaking of a frog”",880],["Suki",155],["Gachi = long tin african trumpet",95],["Kst, Kst",90],["Good Morning, Derek !",645],["Chonkichonki",320],["Tsk, Tsk",150]],"witchi-tai-to":[["A. I. R.",500],["Kukka",278],["Hasta Siempre",495],["Witchi-Tai-To",267],["Desireless",1225]],"belonging":[["Spiral Dance",248],["Blossom",738],["'Long as You Know You're Living Yours",371],["Belonging",132],["The Windup",506],["Solstice",795]],"continuous-flow":[["Make It Count",491],["Continuous Flow",466],["Munia",303],["Anika",455],["Long Nights",300],["Double Talk",485]],"andata-senza-ritorno":[["M-H-W",273],["L'arche",433],["Poussière D'étoile",456],["Trois Oiseaux Rouges",437],["L'enfant Doué, Zab",480],["Andata Senza Ritorno",276]],"personal-mountains":[["Personal Mountains",962],["Prism",676],["Oasis",1084],["Innocence",437],["Late Night Willie",526]],"sound-of-feelings":[["Shadows, Where Ever We Turn",400],["Scandal",230],["Wester Meaning",501],["Gaby Love",247],["El Dorado",366],["In the Middle of the Way",397],["Wellcome",278]],"bloody-rockers":[["Funny Bird",160],["Circus Life",264],["Sounds of Feelings",364],["To Our Father",234],["Bloody Rockers",227],["El Dorado",362],["Crazy Lusly",185],["Out of Traffic",275]],"monday-morning":[["Black Out",51],["Strangulation of a Monkey",343],["Dance of the Spaceman",554],["Reflections of a Monday Morning",178],["Oh! Grand Pa",438],["Don't Think",342]],"paris-is-wonderful":[["It's Only For You",300],["Love Is Here, Is There, Everywhere",868],["Paris Is Wonderful",1040]],"going-to-the-rainbow":[["Houndhouse Rock",290],["Sad Ballade",219],["T.C.B.",585],["Going to the Rainbow",775],["Racing It Down",415]]});
})(window.DB);
