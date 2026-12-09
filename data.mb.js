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
  "b, vo, perc",
  "US"
 ],
 "larry-willis": [
  "Larry Willis",
  "p, arr",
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
  "ds, arr, perc",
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
  "b, perc, steelpan",
  "US"
 ],
 "vishnu-wood": [
  "Vishnu Wood",
  "b, oud",
  ""
 ],
 "louie-bellson": [
  "Louie Bellson",
  "ds",
  "US"
 ],
 "benny-carter": [
  "Benny Carter",
  "as, cond, arr",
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
  "p, ep, vo",
  "US"
 ],
 "jimmy-heath": [
  "Jimmy Heath",
  "ts, arr, sax",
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
  "fl, woodwind",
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
  "p, ep, org",
  "US"
 ],
 "bob-james": [
  "Bob James",
  "ep, p, key",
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
 "gary-peacock": [
  "Gary Peacock",
  "b",
  "US"
 ],
 "curtis-fuller": [
  "Curtis Fuller",
  "tb, perc",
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
  "ts, sax, arr",
  "US"
 ],
 "thad-jones": [
  "Thad Jones",
  "tp, arr, flh",
  "US"
 ],
 "frank-wess": [
  "Frank Wess",
  "fl, ts, sax",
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
  "ts, fl, oboe",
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
  "bs, sax, woodwind",
  "US"
 ],
 "prince-lasha": [
  "Prince Lasha",
  "fl, woodwind",
  "US"
 ],
 "sonny-simmons": [
  "Sonny Simmons",
  "as, woodwind",
  "US"
 ],
 "jaki-byard": [
  "Jaki Byard",
  "p",
  "US"
 ],
 "rahsaan-roland-kirk": [
  "Rahsaan Roland Kirk",
  "ts, fl, sax",
  "US"
 ],
 "wilbur-bad-bascomb": [
  "Wilbur “Bad” Bascomb",
  "b",
  "US"
 ],
 "selwart-clarke": [
  "Selwart Clarke",
  "vln, strings",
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
  "ds, perc",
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
  "ds, perc",
  "US"
 ],
 "onaje-allan-gumbs": [
  "Onaje Allan Gumbs",
  "p, arr, key",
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
  "ds, rhythm sticks",
  "US"
 ],
 "booker-little": [
  "Booker Little",
  "tp, arr",
  "US"
 ],
 "pepper-adams": [
  "Pepper Adams",
  "bs, sax",
  "US"
 ],
 "dizzy-gillespie": [
  "Dizzy Gillespie",
  "tp, vo, p",
  "US"
 ],
 "mel-lewis": [
  "Mel Lewis",
  "ds",
  "US"
 ],
 "ray-nance": [
  "Ray Nance",
  "tp, vln",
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
  "ts, sax, ss",
  "US"
 ],
 "james-williams": [
  "James Williams",
  "p",
  "US"
 ],
 "sir-roland-hanna": [
  "“Sir” Roland Hanna",
  "p, ep",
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
  "b, perc",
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
  "tp, vo, flh",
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
  "ts, fl, vo",
  "US"
 ],
 "jaco-pastorius": [
  "Jaco Pastorius",
  "b, arr, key",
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
  "ds, perc, steelpan",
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
  "arr, cond, ts",
  "US"
 ],
 "johnny-hodges": [
  "Johnny Hodges",
  "as, sax",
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
  "tp, brass",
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
  "bs, sax",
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
  "ts, fl, woodwind",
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
  "tp, vo, brass",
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
  "ts, sax, ss",
  "US"
 ],
 "michael-brecker": [
  "Michael Brecker",
  "ts, sax, key",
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
  "as, ts",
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
  "p, org",
  "BE"
 ],
 "jon-christensen": [
  "Jon Christensen",
  "ds, perc",
  "NO"
 ],
 "jan-garbarek": [
  "Jan Garbarek",
  "sax, ss, ts",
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
  "tp, flh",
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
  "ds, perc",
  "US"
 ],
 "john-surman": [
  "John Surman",
  "sax, bs, key",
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
  "ts, reeds",
  "GB"
 ],
 "peter-warren": [
  "Peter Warren",
  "b, cello",
  "US"
 ],
 "louis-armstrong": [
  "Louis Armstrong",
  "vo, tp",
  "US"
 ],
 "mancy-peck-carr": [
  "Mancy \"Peck\" Carr",
  "banjo",
  "US"
 ],
 "earl-hines": [
  "Earl Hines",
  "p, vo",
  "US"
 ],
 "fred-robinson": [
  "Fred Robinson",
  "tb",
  "US"
 ],
 "zutty-singleton": [
  "Zutty Singleton",
  "perc",
  "US"
 ],
 "jimmy-strong": [
  "Jimmy Strong",
  "cl",
  "US"
 ],
 "boyd-atkins": [
  "Boyd Atkins",
  "cl, ss, as",
  "US"
 ],
 "rip-bassett": [
  "Rip Bassett",
  "g, banjo",
  "US"
 ],
 "pete-briggs": [
  "Pete Briggs",
  "tuba",
  "US"
 ],
 "honore-dutrey": [
  "Honoré Dutrey",
  "tb",
  "US"
 ],
 "tubby-hall": [
  "Tubby Hall",
  "ds",
  "US"
 ],
 "joe-walker": [
  "Joe Walker",
  "as, bs",
  "US"
 ],
 "albert-washington": [
  "Albert Washington",
  "ts",
  "US"
 ],
 "bill-wilson": [
  "Bill Wilson",
  "tp",
  ""
 ],
 "barney-bigard": [
  "Barney Bigard",
  "cl",
  "US"
 ],
 "barrett-deems": [
  "Barrett Deems",
  "ds",
  "US"
 ],
 "billy-kyle": [
  "Billy Kyle",
  "p",
  "US"
 ],
 "arvell-shaw": [
  "Arvell Shaw",
  "b",
  "US"
 ],
 "trummy-young": [
  "Trummy Young",
  "tb, vo",
  "US"
 ],
 "velma-middleton": [
  "Velma Middleton",
  "vo",
  "US"
 ],
 "ray-brown": [
  "Ray Brown",
  "b",
  "US"
 ],
 "herb-ellis": [
  "Herb Ellis",
  "g",
  "US"
 ],
 "oscar-peterson": [
  "Oscar Peterson",
  "p, vo",
  "CA"
 ],
 "buddy-rich": [
  "Buddy Rich",
  "ds, perc",
  "US"
 ],
 "ella-fitzgerald": [
  "Ella Fitzgerald",
  "vo",
  "US"
 ],
 "edward-r-murrow": [
  "Edward R. Murrow",
  "vo",
  "US"
 ],
 "edmond-hall": [
  "Edmond Hall",
  "cl",
  "US"
 ],
 "dale-jones": [
  "Dale Jones",
  "b",
  "US"
 ],
 "leonard-bernstein": [
  "Leonard Bernstein",
  "cond",
  "US"
 ],
 "russell-garcia": [
  "Russell Garcia",
  "cond, arr",
  "NZ"
 ],
 "victor-arno": [
  "Victor Arno",
  "vln",
  ""
 ],
 "frank-beach": [
  "Frank Beach",
  "tp",
  "US"
 ],
 "buddy-childers": [
  "Buddy Childers",
  "tb",
  "US"
 ],
 "vincent-derosa": [
  "Vincent DeRosa",
  "frh, flh",
  "US"
 ],
 "joe-mondragon": [
  "Joe Mondragon",
  "b",
  "US"
 ],
 "tony-rizzi": [
  "Tony Rizzi",
  "g",
  "US"
 ],
 "paul-smith": [
  "Paul Smith",
  "p, arr",
  "US"
 ],
 "alvin-stoller": [
  "Alvin Stoller",
  "ds",
  "US"
 ],
 "sy-oliver": [
  "Sy Oliver",
  "cond, arr",
  "US"
 ],
 "george-barnes": [
  "George Barnes",
  "g",
  "US"
 ],
 "mort-herbert": [
  "Mort Herbert",
  "b",
  "US"
 ],
 "dave-mcrae": [
  "Dave McRae",
  "cl",
  "US"
 ],
 "nick-tagg": [
  "Nick Tagg",
  "org",
  ""
 ],
 "everett-barksdale": [
  "Everett Barksdale",
  "g",
  "US"
 ],
 "hank-damico": [
  "Hank D'Amico",
  "cl",
  "US"
 ],
 "billy-may": [
  "Billy May",
  "arr, cond",
  "US"
 ],
 "dick-cathcart": [
  "Dick Cathcart",
  "tp",
  "US"
 ],
 "morty-corb": [
  "Morty Corb",
  "b",
  "US"
 ],
 "george-van-eps": [
  "George van Eps",
  "g",
  "US"
 ],
 "nick-fatool": [
  "Nick Fatool",
  "ds",
  "US"
 ],
 "chuck-gentry": [
  "Chuck Gentry",
  "bs, bcl, bassoon",
  "US"
 ],
 "justin-gordon": [
  "Justin Gordon",
  "reeds",
  ""
 ],
 "abe-lincoln": [
  "Abe Lincoln",
  "tb",
  "US"
 ],
 "matty-matlock": [
  "Matty Matlock",
  "sax, reeds",
  "US"
 ],
 "pullman-tommy-pederson": [
  "Pullman “Tommy” Pederson",
  "tb",
  "US"
 ],
 "moe-schneider": [
  "Moe Schneider",
  "tb",
  ""
 ],
 "wilbur-schwartz": [
  "Wilbur Schwartz",
  "fl, woodwind, reeds",
  "US"
 ],
 "shorty-sherock": [
  "Shorty Sherock",
  "tp",
  "US"
 ],
 "stan-wrightsman": [
  "Stan Wrightsman",
  "p",
  "US"
 ],
 "bing-crosby": [
  "Bing Crosby",
  "vo",
  "US"
 ],
 "the-jud-conlon-chorus": [
  "The Jud Conlon Chorus",
  "vo",
  ""
 ],
 "danny-barcelona": [
  "Danny Barcelona",
  "ds, perc",
  "US"
 ],
 "duke-ellington": [
  "Duke Ellington",
  "p",
  "US"
 ],
 "joe-darensbourg": [
  "Joe Darensbourg",
  "cl",
  "US"
 ],
 "anthony-gottuso": [
  "Anthony Gottuso",
  "g, banjo",
  "US"
 ],
 "russell-moore": [
  "Russell Moore",
  "tb",
  "US"
 ],
 "stan-levey": [
  "Stan Levey",
  "ds",
  "US"
 ],
 "linton-garner": [
  "Linton Garner",
  "p",
  "CA"
 ],
 "james-johnson": [
  "James Johnson",
  "b",
  "US"
 ],
 "don-lanphere": [
  "Don Lanphere",
  "ts",
  "US"
 ],
 "fats-navarro": [
  "Fats Navarro",
  "tp",
  "US"
 ],
 "jimmy-bunn": [
  "Jimmy Bunn",
  "p",
  "US"
 ],
 "bob-kesterson": [
  "Bob Kesterson",
  "b",
  "US"
 ],
 "howard-mcghee": [
  "Howard McGhee",
  "tp",
  "US"
 ],
 "roy-porter": [
  "Roy Porter",
  "ds",
  "US"
 ],
 "duke-jordan": [
  "Duke Jordan",
  "p",
  "DK"
 ],
 "charlie-parker": [
  "Charlie Parker",
  "as",
  "US"
 ],
 "kenny-dorham": [
  "Kenny Dorham",
  "tp, vo, p",
  "US"
 ],
 "j-c-heard": [
  "J.C. Heard",
  "ds",
  "US"
 ],
 "red-norvo": [
  "Red Norvo",
  "vib, xylophone",
  "US"
 ],
 "flip-phillips": [
  "Flip Phillips",
  "ts",
  "US"
 ],
 "slam-stewart": [
  "Slam Stewart",
  "b",
  "US"
 ],
 "teddy-wilson": [
  "Teddy Wilson",
  "p",
  "US"
 ],
 "specs-powell": [
  "Specs Powell",
  "ds",
  "US"
 ],
 "curley-russell": [
  "Curley Russell",
  "b",
  "US"
 ],
 "tommy-turk": [
  "Tommy Turk",
  "tb",
  "US"
 ],
 "carlos-vidal": [
  "Carlos Vidal",
  "perc",
  "CU"
 ],
 "nick-fenton": [
  "Nick Fenton",
  "b",
  "US"
 ],
 "ken-kersey": [
  "Ken Kersey",
  "p, ts",
  "US"
 ],
 "benny-bailey": [
  "Benny Bailey",
  "tp, brass",
  "US"
 ],
 "john-brown": [
  "John Brown",
  "as",
  ""
 ],
 "john-brown-2": [
  "John Brown",
  "b",
  ""
 ],
 "dave-burns": [
  "Dave Burns",
  "tp",
  "US"
 ],
 "joe-gayles": [
  "Joe Gayles",
  "ts",
  "US"
 ],
 "howard-johnson": [
  "Howard Johnson",
  "tuba, bs, cl",
  "US"
 ],
 "howard-johnson-2": [
  "Howard Johnson",
  "as",
  "US"
 ],
 "ted-kelly": [
  "Ted Kelly",
  "tb",
  "US"
 ],
 "al-mckibbon": [
  "Al McKibbon",
  "b",
  "US"
 ],
 "james-moody": [
  "James Moody",
  "ts, sax, woodwind",
  "US"
 ],
 "george-nicholas": [
  "George Nicholas",
  "ts",
  "AU"
 ],
 "chano-pozo": [
  "Chano Pozo",
  "perc",
  "CU"
 ],
 "william-sheperd": [
  "William Sheperd",
  "tb",
  ""
 ],
 "william-shepherd": [
  "William Shepherd",
  "tb",
  "US"
 ],
 "elmon-wright": [
  "Elmon Wright",
  "tp",
  "US"
 ],
 "lammar-wright-jr": [
  "Lammar Wright, Jr.",
  "tp",
  "US"
 ],
 "kenny-hagood": [
  "Kenny Hagood",
  "vo",
  "US"
 ],
 "lou-hackney": [
  "Lou Hackney",
  "b",
  "US"
 ],
 "wade-legge": [
  "Wade Legge",
  "p",
  "US"
 ],
 "roy-eldridge": [
  "Roy Eldridge",
  "tp",
  "US"
 ],
 "kenny-burrell": [
  "Kenny Burrell",
  "g",
  "US"
 ],
 "kansas-fields": [
  "Kansas Fields",
  "ds",
  "US"
 ],
 "bill-graham": [
  "Bill Graham",
  "sax, bs, as",
  "US"
 ],
 "al-jones": [
  "Al Jones",
  "ds",
  "US"
 ],
 "joe-carroll-2": [
  "Joe Carroll",
  "vo",
  "US"
 ],
 "stuff-smith": [
  "Stuff Smith",
  "vln",
  "US"
 ],
 "bernie-griggs": [
  "Bernie Griggs",
  "b",
  ""
 ],
 "melvin-moore": [
  "Melvin Moore",
  "vo",
  "US"
 ],
 "nelson-boyd": [
  "Nelson Boyd",
  "b",
  "US"
 ],
 "walter-davis-jr": [
  "Walter Davis Jr.",
  "p",
  "US"
 ],
 "marty-flax": [
  "Marty Flax",
  "bs",
  "US"
 ],
 "joe-gordon": [
  "Joe Gordon",
  "tp",
  "US"
 ],
 "quincy-jones": [
  "Quincy Jones",
  "arr, tp, cond",
  "US"
 ],
 "rod-levitt": [
  "Rod Levitt",
  "tb",
  "US"
 ],
 "melba-liston": [
  "Melba Liston",
  "tb, arr, cond",
  "US"
 ],
 "billy-mitchell": [
  "Billy Mitchell",
  "ts, sax, reeds",
  "US"
 ],
 "ermit-perry": [
  "Ermit Perry",
  "tp",
  "US"
 ],
 "jimmy-powell": [
  "Jimmy Powell",
  "as",
  "US"
 ],
 "frank-rehak": [
  "Frank Rehak",
  "tb",
  "US"
 ],
 "carl-warwick": [
  "Carl Warwick",
  "tp",
  "US"
 ],
 "ernie-wilkins": [
  "Ernie Wilkins",
  "ts, arr, cond",
  "US"
 ],
 "phil-woods": [
  "Phil Woods",
  "as, cl, reeds",
  "US"
 ],
 "unknown": [
  "[unknown]",
  "vln, b, ds",
  ""
 ],
 "a-k-salim": [
  "A.K. Salim",
  "arr",
  "US"
 ],
 "joe-harris": [
  "Joe Harris",
  "ds",
  "US"
 ],
 "sonny-stitt": [
  "Sonny Stitt",
  "sax, ts, as",
  "US"
 ],
 "johnny-richards": [
  "Johnny Richards",
  "arr, cond",
  "US"
 ],
 "cy-bernard": [
  "Cy Bernard",
  "cello",
  ""
 ],
 "jack-cascales": [
  "Jack Cascales",
  "b",
  ""
 ],
 "henry-coker": [
  "Henry Coker",
  "tb",
  "US"
 ],
 "walter-edelstein": [
  "Walter Edelstein",
  "vln",
  "US"
 ],
 "john-graas": [
  "John Graas",
  "frh",
  "US"
 ],
 "askell-issenbuth": [
  "Askell Issenbuth",
  "fl",
  ""
 ],
 "dick-kenny": [
  "Dick Kenny",
  "tb",
  ""
 ],
 "philip-shuken": [
  "Philip Shuken",
  "fl",
  ""
 ],
 "jake-shulman-ment": [
  "Jake Shulman-Ment",
  "vln",
  ""
 ],
 "eleanor-slatkin": [
  "Eleanor Slatkin",
  "cello",
  "US"
 ],
 "felix-slatkin": [
  "Felix Slatkin",
  "vln",
  "US"
 ],
 "harold-smith": [
  "Harold Smith",
  "tb",
  ""
 ],
 "harry-steinfeld": [
  "Harry Steinfeld",
  "oboe",
  ""
 ],
 "shirley-thompson": [
  "Shirley Thompson",
  "bassoon",
  "US"
 ],
 "barbara-whitney": [
  "Barbara Whitney",
  "harp",
  ""
 ],
 "charles-specs-wright": [
  "Charles “Specs” Wright",
  "ds, timpani",
  "US"
 ],
 "walter-gil-fuller": [
  "Walter “Gil” Fuller",
  "arr",
  "US"
 ],
 "tadd-dameron": [
  "Tadd Dameron",
  "p, arr",
  "US"
 ],
 "talib-daawud": [
  "Talib Daawud",
  "tp",
  "US"
 ],
 "ernie-henry": [
  "Ernie Henry",
  "as",
  "US"
 ],
 "al-grey": [
  "Al Grey",
  "tb",
  "US"
 ],
 "billy-root": [
  "Billy Root",
  "bs, sax, ts",
  "US"
 ],
 "paul-west": [
  "Paul West",
  "b",
  "US"
 ],
 "joe-benjamin": [
  "Joe Benjamin",
  "b",
  "US"
 ],
 "don-byas": [
  "Don Byas",
  "ts",
  "NL"
 ],
 "bill-clark": [
  "Bill Clark",
  "ds",
  "US"
 ],
 "arnold-ross": [
  "Arnold Ross",
  "p",
  "US"
 ],
 "humberto-morales": [
  "Humberto Morales",
  "perc",
  ""
 ],
 "art-simmons": [
  "Art Simmons",
  "p",
  "US"
 ],
 "humberto-canto": [
  "Humberto Canto",
  "perc",
  "CU"
 ],
 "jerome-richardson": [
  "Jerome Richardson",
  "fl, ts, ss",
  "US"
 ],
 "ermet-perry": [
  "Ermet Perry",
  "tp",
  ""
 ],
 "curtis-amy": [
  "Curtis Amy",
  "ts",
  "US"
 ],
 "al-bartee": [
  "Al Bartee",
  "ds",
  "US"
 ],
 "george-bledsoe": [
  "George Bledsoe",
  "b",
  "US"
 ],
 "clyde-dunn": [
  "Clyde Dunn",
  "as",
  "US"
 ],
 "harry-sweets-edison": [
  "Harry “Sweets” Edison",
  "tp",
  "US"
 ],
 "carl-perkins": [
  "Carl Perkins",
  "p",
  "US"
 ],
 "willie-smith": [
  "Willie Smith",
  "as",
  "US"
 ],
 "danny-bank": [
  "Danny Bank",
  "bs, fl, sax",
  "US"
 ],
 "billy-byers": [
  "Billy Byers",
  "arr, tb, cond",
  "US"
 ],
 "jimmy-cleveland": [
  "Jimmy Cleveland",
  "tb",
  "US"
 ],
 "ernie-royal": [
  "Ernie Royal",
  "tp, brass",
  "US"
 ],
 "sahib-shihab": [
  "Sahib Shihab",
  "bs, as, fl",
  "US"
 ],
 "idrees-sulieman": [
  "Idrees Sulieman",
  "tp",
  "US"
 ],
 "lou-donaldson": [
  "Lou Donaldson",
  "as",
  "US"
 ],
 "gene-ramey": [
  "Gene Ramey",
  "b",
  "US"
 ],
 "keter-betts": [
  "Keter Betts",
  "b",
  "US"
 ],
 "clifford-brown": [
  "Clifford Brown",
  "tp, p",
  "US"
 ],
 "maynard-ferguson": [
  "Maynard Ferguson",
  "tp",
  "US"
 ],
 "herb-geller": [
  "Herb Geller",
  "as, ts",
  "US"
 ],
 "junior-mance": [
  "Junior Mance",
  "p",
  "US"
 ],
 "george-morrow": [
  "George Morrow",
  "b",
  "US"
 ],
 "clark-terry": [
  "Clark Terry",
  "tp, flh, vo",
  "US"
 ],
 "richie-powell": [
  "Richie Powell",
  "p",
  "US"
 ],
 "dinah-washington": [
  "Dinah Washington",
  "vo",
  "US"
 ],
 "neal-hefti": [
  "Neal Hefti",
  "arr",
  "US"
 ],
 "barry-galbraith": [
  "Barry Galbraith",
  "g",
  "US"
 ],
 "osie-johnson": [
  "Osie Johnson",
  "ds",
  "US"
 ],
 "eddie-lambert": [
  "Eddie Lambert",
  "g",
  ""
 ],
 "chris-powell": [
  "Chris Powell",
  "vo, perc",
  "US"
 ],
 "duke-wells": [
  "Duke Wells",
  "p",
  ""
 ],
 "vance-wilson": [
  "Vance Wilson",
  "as, ts",
  "US"
 ],
 "sam-dockery": [
  "Sam Dockery",
  "p",
  "US"
 ],
 "ace-tisone": [
  "Ace Tisone",
  "b",
  "US"
 ],
 "ellis-tollin": [
  "Ellis Tollin",
  "ds",
  "US"
 ],
 "mel-vines": [
  "Mel Vines",
  "ts",
  ""
 ],
 "pee-wee-marquette": [
  "Pee Wee Marquette",
  "vo",
  "US"
 ],
 "william-boucaya": [
  "William Boucaya",
  "bs",
  ""
 ],
 "art-farmer": [
  "Art Farmer",
  "tp, flh",
  "US"
 ],
 "gigi-gryce": [
  "Gigi Gryce",
  "as, arr, fl",
  "US"
 ],
 "al-hayes": [
  "Al Hayes",
  "tb",
  "US"
 ],
 "anthony-ortega": [
  "Anthony Ortega",
  "as, ts",
  "US"
 ],
 "henri-renaud": [
  "Henri Renaud",
  "p",
  "FR"
 ],
 "clifford-solomon": [
  "Clifford Solomon",
  "ts",
  "US"
 ],
 "benny-vasseur": [
  "Benny Vasseur",
  "tb",
  "FR"
 ],
 "jean-louis-viale": [
  "Jean-Louis Viale",
  "ds",
  "FR"
 ],
 "henri-bernard": [
  "Henri Bernard",
  "ts",
  ""
 ],
 "alan-dawson": [
  "Alan Dawson",
  "ds",
  "US"
 ],
 "fred-gerard": [
  "Fred Gérard",
  "tp",
  "FR"
 ],
 "henri-jouot": [
  "Henri Jouot",
  "bs",
  "FR"
 ],
 "bill-tamper": [
  "Bill Tamper",
  "tb",
  ""
 ],
 "fernand-verstraete": [
  "Fernand Verstraëte",
  "tp",
  "FR"
 ],
 "walter-williams": [
  "Walter Williams",
  "tp",
  "US"
 ],
 "jimmy-gourley": [
  "Jimmy Gourley",
  "p, g",
  "FR"
 ],
 "andre-debonneville": [
  "Andre Debonneville",
  "ts",
  "FR"
 ],
 "elmo-hope": [
  "Elmo Hope",
  "p",
  "US"
 ],
 "charlie-rouse": [
  "Charlie Rouse",
  "ts",
  "US"
 ],
 "herb-mullins": [
  "Herb Mullins",
  "tb",
  ""
 ],
 "teddy-edwards": [
  "Teddy Edwards",
  "ts",
  "US"
 ],
 "rob-mcconnell": [
  "Rob McConnell",
  "tb",
  "CA"
 ],
 "leo-blevins": [
  "Leo Blevins",
  "g",
  ""
 ],
 "nicky-hill": [
  "Nicky Hill",
  "ts",
  ""
 ],
 "billy-wallace": [
  "Billy Wallace",
  "p",
  "US"
 ],
 "kenny-rodgers": [
  "Kenny Rodgers",
  "as",
  ""
 ],
 "clarence-sharpe": [
  "Clarence Sharpe",
  "as",
  "US"
 ],
 "wilbur-ware": [
  "Wilbur Ware",
  "b",
  "US"
 ],
 "doug-watkins": [
  "Doug Watkins",
  "b, cello, perc",
  "US"
 ],
 "wilfred-middlebrooks": [
  "Wilfred Middlebrooks",
  "b",
  "US"
 ],
 "red-mitchell": [
  "Red Mitchell",
  "b",
  "US"
 ],
 "frank-rosolino": [
  "Frank Rosolino",
  "tb",
  "US"
 ],
 "dick-shreve": [
  "Dick Shreve",
  "p",
  ""
 ],
 "conte-candoli": [
  "Conte Candoli",
  "tp, flh",
  "US"
 ],
 "bob-cooper": [
  "Bob Cooper",
  "ts, oboe, fl",
  "US"
 ],
 "sonny-clark": [
  "Sonny Clark",
  "p",
  "US"
 ],
 "tommy-bryant": [
  "Tommy Bryant",
  "b",
  "US"
 ],
 "eddie-higgins": [
  "Eddie Higgins",
  "p",
  "US"
 ],
 "grant-green": [
  "Grant Green",
  "g",
  "US"
 ],
 "tina-brooks": [
  "Tina Brooks",
  "ts",
  "US"
 ],
 "julian-priester": [
  "Julian Priester",
  "tb, arr, perc",
  "US"
 ],
 "cedar-walton": [
  "Cedar Walton",
  "p, key",
  "US"
 ],
 "waymon-atkinson": [
  "Waymon Atkinson",
  "ts, sax",
  ""
 ],
 "joe-bradley": [
  "Joe Bradley",
  "p",
  ""
 ],
 "alonzo-johnson": [
  "Alonzo Johnson",
  "ts, sax",
  "US"
 ],
 "buddy-montgomery": [
  "Buddy Montgomery",
  "p, vib",
  "US"
 ],
 "monk-montgomery": [
  "Monk Montgomery",
  "b",
  "US"
 ],
 "wes-montgomery": [
  "Wes Montgomery",
  "g, b, guitar family",
  "US"
 ],
 "paul-parker": [
  "Paul Parker",
  "ds",
  ""
 ],
 "tony-bazley": [
  "Tony Bazley",
  "ds",
  ""
 ],
 "richie-crabtree": [
  "Richie Crabtree",
  "p",
  "US"
 ],
 "benny-barth": [
  "Benny Barth",
  "ds",
  "US"
 ],
 "kiane-zawadi": [
  "Kiane Zawadi",
  "tb, euphonium",
  "US"
 ],
 "louis-hayes": [
  "Louis Hayes",
  "ds, perc",
  "US"
 ],
 "seldon-powell": [
  "Seldon Powell",
  "ts, fl, sax",
  "US"
 ],
 "al-de-risi": [
  "Al De Risi",
  "tp",
  "US"
 ],
 "ed-armour": [
  "Ed Armour",
  "tp",
  "US"
 ],
 "richard-williams": [
  "Richard Williams",
  "tp",
  "US"
 ],
 "tommy-flanagan": [
  "Tommy Flanagan",
  "p, ep",
  "US"
 ],
 "john-gilmore": [
  "John Gilmore",
  "ts, vo, reeds",
  "US"
 ],
 "eddie-khan": [
  "Eddie Khan",
  "b",
  "US"
 ],
 "albert-tootie-heath": [
  "Albert “Tootie” Heath",
  "ds",
  "US"
 ],
 "big-black": [
  "Big Black",
  "perc",
  "US"
 ],
 "harold-mabern": [
  "Harold Mabern",
  "p",
  "US"
 ],
 "lex-humphries": [
  "Lex Humphries",
  "ds, perc, timpani",
  "US"
 ],
 "duke-pearson": [
  "Duke Pearson",
  "p, arr, ep",
  "US"
 ],
 "willie-wilson": [
  "Willie Wilson",
  "tb",
  ""
 ],
 "ray-appleton": [
  "Ray Appleton",
  "ds",
  "US"
 ],
 "ray-barretto": [
  "Ray Barretto",
  "perc",
  "US"
 ],
 "larry-bunker": [
  "Larry Bunker",
  "ds, perc",
  "US"
 ],
 "russ-freeman": [
  "Russ Freeman",
  "p",
  "US"
 ],
 "carson-smith": [
  "Carson Smith",
  "b",
  "US"
 ],
 "bob-neel": [
  "Bob Neel",
  "ds",
  "US"
 ],
 "james-e-bond": [
  "James E. Bond",
  "b",
  "US"
 ],
 "peter-littman": [
  "Peter Littman",
  "ds",
  ""
 ],
 "lawrence-marable": [
  "Lawrence Marable",
  "ds",
  "US"
 ],
 "shelly-manne": [
  "Shelly Manne",
  "ds",
  "US"
 ],
 "sam-cytron": [
  "Sam Cytron",
  "vln",
  "US"
 ],
 "jacques-gasselin": [
  "Jacques Gasselin",
  "vln",
  ""
 ],
 "victor-gottlieb": [
  "Victor Gottlieb",
  "cello",
  ""
 ],
 "george-kast": [
  "George Kast",
  "vln",
  "US"
 ],
 "lou-kievman": [
  "Lou Kievman",
  "vln",
  ""
 ],
 "paul-robyn": [
  "Paul Robyn",
  "vln",
  "US"
 ],
 "eudice-shapiro": [
  "Eudice Shapiro",
  "vln",
  "US"
 ],
 "paul-shure": [
  "Paul Shure",
  "vln",
  "US"
 ],
 "zoot-sims": [
  "Zoot Sims",
  "ts, as",
  "US"
 ],
 "bud-shank": [
  "Bud Shank",
  "as, fl, bs",
  "US"
 ],
 "marty-paich": [
  "Marty Paich",
  "arr, cond",
  "US"
 ],
 "corky-hale": [
  "Corky Hale",
  "harp",
  "US"
 ],
 "ray-kramer": [
  "Ray Kramer",
  "cello",
  "US"
 ],
 "edgar-lustgarten": [
  "Edgar Lustgarten",
  "cello",
  ""
 ],
 "kurt-reher": [
  "Kurt Reher",
  "cello",
  "US"
 ],
 "johnny-mandel": [
  "Johnny Mandel",
  "arr",
  "US"
 ],
 "frank-campo": [
  "Frank Campo",
  "arr",
  "US"
 ],
 "bob-brookmeyer": [
  "Bob Brookmeyer",
  "tb, p, arr",
  "US"
 ],
 "bob-gordon": [
  "Bob Gordon",
  "bs",
  "US"
 ],
 "jack-montrose": [
  "Jack Montrose",
  "ts, arr",
  "US"
 ],
 "bobby-white": [
  "Bobby White",
  "ds",
  ""
 ],
 "bob-whitlock": [
  "Bob Whitlock",
  "b",
  "US"
 ],
 "curtis-counce": [
  "Curtis Counce",
  "b",
  "US"
 ],
 "art-pepper": [
  "Art Pepper",
  "as, ts, cl",
  "US"
 ],
 "phil-urso": [
  "Phil Urso",
  "ts",
  "US"
 ],
 "leroy-vinnegar": [
  "Leroy Vinnegar",
  "b",
  "US"
 ],
 "kenny-drew": [
  "Kenny Drew",
  "p",
  "US"
 ],
 "dannie-richmond": [
  "Dannie Richmond",
  "ds, vo",
  "US"
 ],
 "johnny-griffin": [
  "Johnny Griffin",
  "ts",
  "US"
 ],
 "connie-kay": [
  "Connie Kay",
  "ds",
  "US"
 ],
 "herbie-mann": [
  "Herbie Mann",
  "fl, ts",
  "US"
 ],
 "bob-corwin": [
  "Bob Corwin",
  "p",
  "US"
 ],
 "earl-may": [
  "Earl May",
  "b",
  "US"
 ],
 "giulio-libano": [
  "Giulio Libano",
  "arr",
  "IT"
 ],
 "gianni-basso": [
  "Gianni Basso",
  "ts",
  "IT"
 ],
 "franco-cerri": [
  "Franco Cerri",
  "b",
  "IT"
 ],
 "glauco-masetti": [
  "Glauco Masetti",
  "as",
  "IT"
 ],
 "renato-sellani": [
  "Renato Sellani",
  "p",
  "IT"
 ],
 "gene-voctory": [
  "Gene Voctory",
  "ds",
  ""
 ],
 "daniel-humair": [
  "Daniel Humair",
  "ds",
  "CH"
 ],
 "bobby-jaspar": [
  "Bobby Jaspar",
  "fl, ts, reeds",
  "BE"
 ],
 "benoit-quersin": [
  "Benoît Quersin",
  "b",
  "BE"
 ],
 "rene-thomas": [
  "René Thomas",
  "g",
  "BE"
 ],
 "amedeo-tommasi": [
  "Amedeo Tommasi",
  "p",
  "IT"
 ],
 "amadeo-thommasi": [
  "Amadeo Thommasi",
  "p",
  ""
 ],
 "hal-galper": [
  "Hal Galper",
  "p",
  "US"
 ],
 "charlie-rice": [
  "Charlie Rice",
  "ds, perc",
  "US"
 ],
 "pino-urso": [
  "Pino Urso",
  "reeds",
  ""
 ],
 "jimmy-mundy": [
  "Jimmy Mundy",
  "arr",
  "US"
 ],
 "leon-cohen": [
  "Leon Cohen",
  "reeds",
  "US"
 ],
 "hank-freeman": [
  "Hank Freeman",
  "reeds",
  "US"
 ],
 "bill-holcombe": [
  "Bill Holcombe",
  "reeds",
  "US"
 ],
 "alan-ross": [
  "Alan Ross",
  "reeds",
  ""
 ],
 "richie-goldberg": [
  "Richie Goldberg",
  "perc",
  "US"
 ],
 "oscar-pettiford": [
  "Oscar Pettiford",
  "b, cello",
  "US"
 ],
 "carlos-patato-valdes": [
  "Carlos “Patato” Valdés",
  "perc, güiro",
  "CU"
 ],
 "arthur-edgehill": [
  "Arthur Edgehill",
  "ds, perc",
  "US"
 ],
 "j-r-monterose": [
  "J. R. Monterose",
  "ts",
  "US"
 ],
 "buster-cooper": [
  "Buster Cooper",
  "tb",
  "US"
 ],
 "betty-glamann": [
  "Betty Glamann",
  "harp",
  ""
 ],
 "g-t-hogan": [
  "G. T. Hogan",
  "ds",
  "US"
 ],
 "wendell-marshall": [
  "Wendell Marshall",
  "b",
  "US"
 ],
 "clarence-jones": [
  "Clarence Jones",
  "b",
  "US"
 ],
 "amos-trice": [
  "Amos Trice",
  "p",
  "US"
 ],
 "arnold-buddy-enlow": [
  "Arnold \"Buddy\" Enlow",
  "ds, perc",
  ""
 ],
 "steve-kuhn": [
  "Steve Kuhn",
  "p",
  "US"
 ],
 "butch-warren": [
  "Butch Warren",
  "b",
  "US"
 ],
 "charlie-davis": [
  "Charlie Davis",
  "bs",
  ""
 ],
 "j-c-moses": [
  "J.C. Moses",
  "ds, perc",
  "US"
 ],
 "theodore-teddy-smith": [
  "Theodore \"Teddy\" Smith",
  "b",
  "US"
 ],
 "nat-adderley": [
  "Nat Adderley",
  "tp",
  "US"
 ],
 "donald-byrd": [
  "Donald Byrd",
  "tp",
  "US"
 ],
 "teddy-kotick": [
  "Teddy Kotick",
  "b, as",
  "US"
 ],
 "frank-gant": [
  "Frank Gant",
  "ds, perc",
  "US"
 ],
 "alvin-jackson": [
  "Alvin Jackson",
  "b",
  "US"
 ],
 "yusef-lateef": [
  "Yusef Lateef",
  "ts, fl, oboe",
  "US"
 ],
 "ray-santisi": [
  "Ray Santisi",
  "p",
  "US"
 ],
 "jimmy-zitano": [
  "Jimmy Zitano",
  "ds",
  "US"
 ],
 "jackie-paris": [
  "Jackie Paris",
  "vo, banjo",
  "US"
 ],
 "john-jenkins": [
  "John Jenkins",
  "as",
  "US"
 ],
 "don-butterfield": [
  "Don Butterfield",
  "tuba",
  "US"
 ],
 "benny-powell": [
  "Benny Powell",
  "tb",
  "US"
 ],
 "herman-foster": [
  "Herman Foster",
  "p",
  "US"
 ],
 "john-peck-morrison": [
  "John \"Peck\" Morrison",
  "b",
  "US"
 ],
 "tony-waters": [
  "Tony Waters",
  "perc",
  "US"
 ],
 "ron-mcclure": [
  "Ron McClure",
  "b",
  "US"
 ],
 "mickey-bass": [
  "Mickey Bass",
  "b",
  "US"
 ],
 "carter-jefferson": [
  "Carter Jefferson",
  "sax, ts, ss",
  "US"
 ],
 "steve-turre": [
  "Steve Turre",
  "tb",
  "US"
 ],
 "michael-howell": [
  "Michael Howell",
  "g",
  ""
 ],
 "azar-lawrence": [
  "Azar Lawrence",
  "sax",
  "US"
 ],
 "junior-cook": [
  "Junior Cook",
  "ts",
  "US"
 ],
 "joe-bonner": [
  "Joe Bonner",
  "p",
  "US"
 ],
 "billy-harper": [
  "Billy Harper",
  "ts, fl, woodwind",
  "US"
 ],
 "rene-mclean": [
  "René McLean",
  "sax, as",
  "US"
 ],
 "lois-colin": [
  "Lois Colin",
  "harp",
  ""
 ],
 "sammy-figueroa": [
  "Sammy Figueroa",
  "perc",
  "US"
 ],
 "armen-halburian": [
  "Armen Halburian",
  "perc",
  "US"
 ],
 "janice-robinson": [
  "Janice Robinson",
  "tb",
  "US"
 ],
 "james-vass": [
  "James Vass",
  "sax, woodwind",
  ""
 ],
 "eddie-moore": [
  "Eddie Moore",
  "ds, perc",
  "US"
 ],
 "akua-dixon": [
  "Akua Dixon",
  "cello",
  "US"
 ],
 "gayle-dixon": [
  "Gayle Dixon",
  "vln",
  "US"
 ],
 "winterton-garvey": [
  "Winterton Garvey",
  "vln",
  ""
 ],
 "richard-locker": [
  "Richard Locker",
  "cello",
  "US"
 ],
 "maxine-roach": [
  "Maxine Roach",
  "vln, vertical viola",
  "US"
 ],
 "veronica-salas": [
  "Veronica Salas",
  "vln",
  ""
 ],
 "veronica-sales": [
  "Veronica Sales",
  "vln",
  ""
 ],
 "nana-vasconcelos": [
  "Naná Vasconcelos",
  "ds, vo, perc",
  "BR"
 ],
 "judi-singh": [
  "Judi Singh",
  "vo",
  ""
 ],
 "muhal-richard-abrams": [
  "Muhal Richard Abrams",
  "p",
  "US"
 ],
 "arthur-blythe": [
  "Arthur Blythe",
  "as, sax",
  "US"
 ],
 "anthony-braxton": [
  "Anthony Braxton",
  "as, sax, cl",
  "US"
 ],
 "tony-reedus": [
  "Tony Reedus",
  "ds",
  "US"
 ],
 "victor-jones": [
  "Victor Jones",
  "ds, perc",
  "US"
 ],
 "roy-brooks": [
  "Roy Brooks",
  "ds, perc",
  "US"
 ],
 "burt-collins": [
  "Burt Collins",
  "tp, brass",
  "US"
 ],
 "bernie-glow": [
  "Bernie Glow",
  "tp",
  "US"
 ],
 "urbie-green": [
  "Urbie Green",
  "tb",
  "US"
 ],
 "willie-ruff": [
  "Willie Ruff",
  "frh",
  "US"
 ],
 "tommy-williams": [
  "Tommy Williams",
  "b",
  "US"
 ],
 "britt-woodman": [
  "Britt Woodman",
  "tb",
  "US"
 ],
 "pat-patrick": [
  "Pat Patrick",
  "bs, b, vo",
  "US"
 ],
 "gene-taylor": [
  "Gene Taylor",
  "b",
  "US"
 ],
 "jerry-dodgion": [
  "Jerry Dodgion",
  "fl, as, cl",
  "US"
 ],
 "mickey-roker": [
  "Mickey Roker",
  "ds, perc",
  "US"
 ],
 "don-pickett": [
  "Don Pickett",
  "arr",
  "US"
 ],
 "monk-higgins": [
  "Monk Higgins",
  "arr, p, cond",
  "US"
 ],
 "bobby-bryant": [
  "Bobby Bryant",
  "tp, brass",
  "US"
 ],
 "buddy-collette": [
  "Buddy Collette",
  "fl, woodwind",
  "US"
 ],
 "dee-ervin": [
  "Dee Ervin",
  "p, org, perc",
  ""
 ],
 "king-errisson": [
  "King Errisson",
  "perc",
  "BS"
 ],
 "wilton-felder": [
  "Wilton Felder",
  "b",
  "US"
 ],
 "william-green": [
  "William Green",
  "fl, as, woodwind",
  "US"
 ],
 "paul-humphrey": [
  "Paul Humphrey",
  "ds",
  "US"
 ],
 "plas-johnson": [
  "Plas Johnson",
  "ts, ss, fl",
  "US"
 ],
 "charles-loper": [
  "Charles Loper",
  "tb",
  "US"
 ],
 "freddie-robinson": [
  "Freddie Robinson",
  "g",
  "US"
 ],
 "al-vescovo": [
  "Al Vescovo",
  "g",
  ""
 ],
 "alan-estes": [
  "Alan Estes",
  "perc",
  "US"
 ],
 "john-guerin": [
  "John Guerin",
  "ds",
  "US"
 ],
 "bob-west": [
  "Bob West",
  "b",
  "US"
 ],
 "miles-grayson": [
  "Miles Grayson",
  "p, perc",
  "US"
 ],
 "john-cyr": [
  "John Cyr",
  "perc",
  ""
 ],
 "jim-horn": [
  "Jim Horn",
  "fl",
  "US"
 ],
 "dick-hyde": [
  "Dick Hyde",
  "tb",
  "US"
 ],
 "jack-redmond": [
  "Jack Redmond",
  "tb",
  ""
 ],
 "stanley-gilbert": [
  "Stanley Gilbert",
  "b",
  ""
 ],
 "doug-sides": [
  "Doug Sides",
  "perc",
  "US"
 ],
 "susaye-greene": [
  "Susaye Greene",
  "vo",
  "US"
 ],
 "jimmy-forrest": [
  "Jimmy Forrest",
  "ts",
  "US"
 ],
 "larry-gales": [
  "Larry Gales",
  "b",
  "US"
 ],
 "addison-farmer": [
  "Addison Farmer",
  "b",
  "US"
 ],
 "freddie-redd": [
  "Freddie Redd",
  "p",
  "US"
 ],
 "al-cohn": [
  "Al Cohn",
  "ts, arr, cond",
  "US"
 ],
 "hal-mckusick": [
  "Hal McKusick",
  "as",
  "US"
 ],
 "ed-thigpen": [
  "Ed Thigpen",
  "ds",
  "US"
 ],
 "dave-bailey": [
  "Dave Bailey",
  "ds",
  "US"
 ],
 "john-benson-brooks": [
  "John Benson Brooks",
  "arr, p",
  "US"
 ],
 "milt-hinton": [
  "Milt Hinton",
  "b",
  "US"
 ],
 "wayne-andre": [
  "Wayne Andre",
  "tb, baritone horn",
  "US"
 ],
 "tom-mcintosh": [
  "Tom McIntosh",
  "tb, arr",
  "US"
 ],
 "herb-lovelle": [
  "Herb Lovelle",
  "ds",
  "US"
 ],
 "martial-solal": [
  "Martial Solal",
  "p",
  "FR"
 ],
 "henri-texier": [
  "Henri Texier",
  "b",
  "FR"
 ],
 "james-forman": [
  "James Forman",
  "perc",
  ""
 ],
 "warren-smith": [
  "Warren Smith",
  "perc",
  "US"
 ],
 "hans-salomon": [
  "Hans Salomon",
  "arr, as, bcl",
  "AT"
 ],
 "erich-bachtragl": [
  "Erich Bachträgl",
  "perc",
  "AT"
 ],
 "wladi-cermac": [
  "Wladi Cermac",
  "vln",
  ""
 ],
 "robert-demmer": [
  "Robert Demmer",
  "tp",
  "AT"
 ],
 "paul-fickl": [
  "Paul Fickl",
  "vln",
  "AT"
 ],
 "johann-fuchs": [
  "Johann Fuchs",
  "vln",
  "AT"
 ],
 "heinz-fussganger": [
  "Heinz Fussgänger",
  "cello",
  ""
 ],
 "rudolf-hansen": [
  "Rudolf Hansen",
  "b",
  "AT"
 ],
 "herbert-heide": [
  "Herbert Heide",
  "vln",
  "AT"
 ],
 "garney-hicks": [
  "Garney Hicks",
  "tb",
  "US"
 ],
 "jula-koch": [
  "Jula Koch",
  "perc",
  "AT"
 ],
 "erich-koritschoner": [
  "Erich Koritschoner",
  "vln",
  "AT"
 ],
 "hans-low": [
  "Hans Löw",
  "fl",
  "AT"
 ],
 "bruno-mayr": [
  "Bruno Mayr",
  "vln",
  "AT"
 ],
 "richard-oesterreicher": [
  "Richard Oesterreicher",
  "g",
  "AT"
 ],
 "fritz-pauer": [
  "Fritz Pauer",
  "p",
  "AT"
 ],
 "kurt-plaschka": [
  "Kurt Plaschka",
  "vln",
  ""
 ],
 "robert-politzer": [
  "Robert Politzer",
  "tp",
  "AT"
 ],
 "wolfgang-reichert": [
  "Wolfgang Reichert",
  "vln",
  "AT"
 ],
 "julius-scheybal": [
  "Julius Scheybal",
  "g",
  "AT"
 ],
 "bruno-schimann": [
  "Bruno Schimann",
  "cello",
  ""
 ],
 "dagmar-sothje": [
  "Dagmar Söthje",
  "cello",
  ""
 ],
 "walter-topf": [
  "Walter Topf",
  "vln",
  ""
 ],
 "jimmy-woode": [
  "Jimmy Woode",
  "b",
  "US"
 ],
 "leszek-zadlo": [
  "Leszek Zadlo",
  "sax",
  "DE"
 ],
 "gerhard-zatschek": [
  "Gerhard Zatschek",
  "cello",
  "AT"
 ],
 "tony-inzalaco": [
  "Tony Inzalaco",
  "ds",
  "US"
 ],
 "louis-sabu-martinez": [
  "Louis “Sabu” Martinez",
  "vo, perc",
  "CU"
 ],
 "island-ostlund": [
  "Island Östlund",
  "ds",
  ""
 ],
 "janne-schaffer": [
  "Janne Schaffer",
  "g",
  "SE"
 ],
 "goran-strandberg": [
  "Göran Strandberg",
  "p",
  "SE"
 ],
 "illinois-jacquet": [
  "Illinois Jacquet",
  "ts",
  "US"
 ],
 "joe-newman": [
  "Joe Newman",
  "tp",
  "US"
 ],
 "jack-six": [
  "Jack Six",
  "b",
  "US"
 ],
 "jimmy-smith": [
  "Jimmy Smith",
  "org, key",
  "US"
 ],
 "scott-lafaro": [
  "Scott LaFaro",
  "b",
  "US"
 ],
 "don-ellis": [
  "Don Ellis",
  "tp",
  "US"
 ],
 "willie-rodriguez": [
  "Willie Rodriguez",
  "perc",
  "US"
 ],
 "ed-shaughnessy": [
  "Ed Shaughnessy",
  "ds, vib",
  "US"
 ],
 "marcus-belgrave": [
  "Marcus Belgrave",
  "tp",
  "US"
 ],
 "armando-peraza": [
  "Armando Peraza",
  "perc",
  "CU"
 ],
 "earl-zindars": [
  "Earl Zindars",
  "timpani",
  "US"
 ],
 "teddy-charles": [
  "Teddy Charles",
  "vib, p",
  "US"
 ],
 "don-friedman": [
  "Don Friedman",
  "p",
  "US"
 ],
 "orville-harrison": [
  "Orville Harrison",
  "b",
  ""
 ],
 "don-cherry": [
  "Don Cherry",
  "tp, fl, vo",
  "US"
 ],
 "fred-lyman": [
  "Fred Lyman",
  "flh",
  ""
 ],
 "charles-moffett": [
  "Charles Moffett",
  "ds",
  "US"
 ],
 "cameron-brown": [
  "Cameron Brown",
  "b",
  "US"
 ],
 "bertil-lovgren": [
  "Bertil Lövgren",
  "tp",
  "SE"
 ],
 "ray-pitts": [
  "Ray Pitts",
  "ts",
  "DK"
 ],
 "george-russell": [
  "George Russell",
  "p",
  "US"
 ],
 "brian-trentham": [
  "Brian Trentham",
  "tb",
  "US"
 ],
 "gato-barbieri": [
  "Gato Barbieri",
  "ts, cl",
  "AR"
 ],
 "albert-ayler": [
  "Albert Ayler",
  "ts, vo, sax",
  "US"
 ],
 "roswell-rudd": [
  "Roswell Rudd",
  "tb",
  "US"
 ],
 "sunny-murray": [
  "Sunny Murray",
  "ds, perc",
  "US"
 ],
 "karl-berger": [
  "Karl Berger",
  "vib, p, ep",
  "DE"
 ],
 "albert-mangelsdorff": [
  "Albert Mangelsdorff",
  "tb",
  "DE"
 ],
 "moki-cherry": [
  "Moki Cherry",
  "tambura",
  "SE"
 ],
 "loes-macgillycutty": [
  "Loes Macgillycutty",
  "vo",
  "NL"
 ],
 "krzysztof-penderecki": [
  "Krzysztof Penderecki",
  "cond",
  "PL"
 ],
 "dewey-redman": [
  "Dewey Redman",
  "ts, sax, vo",
  "US"
 ],
 "carlos-ward": [
  "Carlos Ward",
  "as, fl, vo",
  "PA"
 ],
 "carla-bley": [
  "Carla Bley",
  "p, arr",
  "US"
 ],
 "pat-dixon": [
  "Pat Dixon",
  "cello",
  "US"
 ],
 "sharon-freeman": [
  "Sharon Freeman",
  "frh",
  "US"
 ],
 "jack-jeffers": [
  "Jack Jeffers",
  "tuba, tb",
  "US"
 ],
 "leroy-jenkins": [
  "Leroy Jenkins",
  "vln",
  "US"
 ],
 "joan-kalisch": [
  "Joan Kalisch",
  "vln",
  "US"
 ],
 "nan-newton": [
  "Nan Newton",
  "vln",
  ""
 ],
 "jane-robertson": [
  "Jane Robertson",
  "cello",
  ""
 ],
 "johnny-dyani": [
  "Johnny Dyani",
  "b, bell",
  "ZA"
 ],
 "okay-temiz": [
  "Okay Temiz",
  "ds, perc",
  "TR"
 ],
 "selcuk-sun": [
  "Selçuk Sun",
  "b",
  "TR"
 ],
 "hamid-drake": [
  "Hamid Drake",
  "ds, vo, perc",
  "US"
 ],
 "adam-rudolph": [
  "Adam Rudolph",
  "vo, perc, bell",
  "US"
 ],
 "foday-musa-suso": [
  "Foday Musa Suso",
  "vo, donso ngɔni, kora",
  "GM"
 ],
 "joe-thomas": [
  "Joe Thomas",
  "b, vo, shakers",
  ""
 ],
 "jimmy-knepper": [
  "Jimmy Knepper",
  "tb",
  "US"
 ],
 "budd-johnson": [
  "Budd Johnson",
  "ts, arr, sax",
  "US"
 ],
 "raymond-fol": [
  "Raymond Fol",
  "p",
  "FR"
 ],
 "paul-gonsalves": [
  "Paul Gonsalves",
  "ts, sax, vo",
  "US"
 ],
 "sam-woodyard": [
  "Sam Woodyard",
  "ds, perc",
  "US"
 ],
 "buddy-tate": [
  "Buddy Tate",
  "ts",
  "US"
 ],
 "coleman-hawkins": [
  "Coleman Hawkins",
  "ts",
  "US"
 ],
 "major-holley": [
  "Major Holley",
  "b",
  "US"
 ],
 "gary-burton": [
  "Gary Burton",
  "vib",
  "US"
 ],
 "hank-garland": [
  "Hank Garland",
  "g",
  "US"
 ],
 "joe-morello": [
  "Joe Morello",
  "ds",
  "US"
 ],
 "murrey-harman": [
  "Murrey Harman",
  "ds",
  ""
 ],
 "john-neves": [
  "John Neves",
  "b",
  "US"
 ],
 "roger-kellaway": [
  "Roger Kellaway",
  "p, harpsichord",
  "US"
 ],
 "walter-perkins": [
  "Walter Perkins",
  "ds",
  "US"
 ],
 "ben-webster": [
  "Ben Webster",
  "ts, sax",
  "US"
 ],
 "al-epstein": [
  "Al Epstein",
  "ts, perc",
  "US"
 ],
 "buddy-lucas": [
  "Buddy Lucas",
  "bs, ts, harmonica",
  "US"
 ],
 "joe-cain": [
  "Joe Cain",
  "arr",
  "US"
 ],
 "frank-anderson": [
  "Frank Anderson",
  "key",
  "US"
 ],
 "bob-bushnell": [
  "Bob Bushnell",
  "b",
  "US"
 ],
 "gary-mcfarland": [
  "Gary McFarland",
  "arr, vib, cond",
  "US"
 ],
 "toots-thielemans": [
  "Toots Thielemans",
  "g, harmonica",
  "BE"
 ],
 "ed-soph": [
  "Ed Soph",
  "ds",
  "US"
 ],
 "victor-sproles": [
  "Victor Sproles",
  "b",
  "US"
 ],
 "joe-pass": [
  "Joe Pass",
  "g",
  "US"
 ],
 "bobby-durham": [
  "Bobby Durham",
  "ds",
  "US"
 ],
 "charles-fambrough": [
  "Charles Fambrough",
  "b",
  "US"
 ],
 "wynton-marsalis": [
  "Wynton Marsalis",
  "tp, arr",
  "US"
 ],
 "billy-pierce": [
  "Billy Pierce",
  "sax, ss, ts",
  "US"
 ],
 "raymond-leppard": [
  "Raymond Leppard",
  "cond",
  "GB"
 ],
 "ellis-marsalis": [
  "Ellis Marsalis",
  "p",
  "US"
 ],
 "edita-gruberova": [
  "Edita Gruberová",
  "vo",
  "SK"
 ],
 "charles-tunnell": [
  "Charles Tunnell",
  "cello",
  ""
 ],
 "jeffrey-tain-watts": [
  "Jeffrey “Tain” Watts",
  "ds, arr",
  "US"
 ],
 "kenny-kirkland": [
  "Kenny Kirkland",
  "p, key",
  "US"
 ],
 "charnett-moffett": [
  "Charnett Moffett",
  "b",
  "US"
 ],
 "robert-hurst": [
  "Robert Hurst",
  "b",
  "US"
 ],
 "marcus-roberts": [
  "Marcus Roberts",
  "p",
  "US"
 ],
 "donald-hunsberger": [
  "Donald Hunsberger",
  "cond",
  "US"
 ],
 "wes-anderson": [
  "Wes Anderson",
  "as",
  "US"
 ],
 "herlin-riley": [
  "Herlin Riley",
  "ds, perc",
  "US"
 ],
 "reginald-veal": [
  "Reginald Veal",
  "b",
  "US"
 ],
 "todd-williams": [
  "Todd Williams",
  "ts, sax, ss",
  ""
 ],
 "danny-barker": [
  "Danny Barker",
  "banjo",
  "US"
 ],
 "frederick-lonzo": [
  "Frederick Lonzo",
  "tb",
  "US"
 ],
 "teddy-riley": [
  "Teddy Riley",
  "tp",
  "US"
 ],
 "dr-michael-white": [
  "Dr. Michael White",
  "cl",
  "US"
 ],
 "wessell-anderson": [
  "Wessell Anderson",
  "as, sopranino",
  "US"
 ],
 "john-nelson": [
  "John Nelson",
  "cond",
  "US"
 ],
 "kathleen-battle": [
  "Kathleen Battle",
  "vo",
  "US"
 ],
 "anthony-newman": [
  "Anthony Newman",
  "harpsichord",
  "US"
 ],
 "robert-sadin": [
  "Robert Sadin",
  "cond",
  "US"
 ],
 "roy-hargrove": [
  "Roy Hargrove",
  "tp, flh, arr",
  "US"
 ],
 "antonio-hart": [
  "Antonio Hart",
  "as",
  "US"
 ],
 "geoffrey-keezer": [
  "Geoffrey Keezer",
  "p",
  "US"
 ],
 "ralph-moore": [
  "Ralph Moore",
  "ts",
  "GB"
 ],
 "ralph-peterson": [
  "Ralph Peterson",
  "ds",
  "US"
 ],
 "scott-colley": [
  "Scott Colley",
  "b",
  "US"
 ],
 "stephen-scott": [
  "Stephen Scott",
  "p",
  "US"
 ],
 "tomoyuki-shima": [
  "Tomoyuki Shima",
  "b",
  "JP"
 ],
 "james-l-mack": [
  "James L. Mack",
  "arr, cond",
  "US"
 ],
 "bobby-watson": [
  "Bobby Watson",
  "as",
  "US"
 ],
 "marc-cary": [
  "Marc Cary",
  "p",
  "US"
 ],
 "gregory-hutchinson": [
  "Gregory Hutchinson",
  "ds, perc",
  "US"
 ],
 "rodney-whitaker": [
  "Rodney Whitaker",
  "b",
  "US"
 ],
 "david-fathead-newman": [
  "David “Fathead” Newman",
  "ts, fl",
  "US"
 ],
 "frank-lacy": [
  "Frank Lacy",
  "tb",
  "US"
 ],
 "brother-jack-mcduff": [
  "“Brother” Jack McDuff",
  "org",
  "US"
 ],
 "ron-blake": [
  "Ron Blake",
  "sax, ts, ss",
  "US"
 ],
 "andre-hayward": [
  "Andre Hayward",
  "tb",
  "US"
 ],
 "walter-booker": [
  "Walter Booker",
  "b, g",
  "US"
 ],
 "jesse-davis": [
  "Jesse Davis",
  "as",
  "US"
 ],
 "karriem-riggins": [
  "Karriem Riggins",
  "ds",
  "US"
 ],
 "lewis-nash": [
  "Lewis Nash",
  "ds, perc",
  "US"
 ],
 "karen-andrie": [
  "Karen Andrie",
  "cello",
  ""
 ],
 "eleanor-angel": [
  "Eleanor Angel",
  "vln",
  ""
 ],
 "cynthia-baer": [
  "Cynthia Baer",
  "vln",
  ""
 ],
 "jenny-bifano": [
  "Jenny Bifano",
  "vln",
  ""
 ],
 "ben-blechman": [
  "Ben Blechman",
  "vln",
  ""
 ],
 "pat-burnham": [
  "Pat Burnham",
  "vln",
  ""
 ],
 "gerald-cannon": [
  "Gerald Cannon",
  "b",
  "US"
 ],
 "sally-dalke": [
  "Sally Dalke",
  "vln",
  ""
 ],
 "tom-derthick": [
  "Tom Derthick",
  "b",
  "US"
 ],
 "aria-disalvio": [
  "Aria DiSalvio",
  "cello",
  ""
 ],
 "kenneth-harrison": [
  "Kenneth Harrison",
  "vln",
  ""
 ],
 "sarah-hart": [
  "Sarah Hart",
  "vln",
  ""
 ],
 "sherman-irby": [
  "Sherman Irby",
  "as",
  "US"
 ],
 "willie-jones-iii": [
  "Willie Jones III",
  "ds",
  "US"
 ],
 "carol-kutsch": [
  "Carol Kutsch",
  "vln",
  ""
 ],
 "daniel-levitov": [
  "Daniel Levitov",
  "cello",
  ""
 ],
 "stan-poplin": [
  "Stan Poplin",
  "b",
  ""
 ],
 "st-bass": [
  "St. Bass",
  "cello",
  ""
 ],
 "alice-talbot": [
  "Alice Talbot",
  "vln",
  ""
 ],
 "ray-brown-2": [
  "Ray Brown",
  "cond",
  "US"
 ],
 "gil-goldstein": [
  "Gil Goldstein",
  "key, cond, arr",
  "US"
 ],
 "brian-blade": [
  "Brian Blade",
  "ds",
  "US"
 ],
 "john-patitucci": [
  "John Patitucci",
  "b",
  "US"
 ],
 "dwayne-burno": [
  "Dwayne Burno",
  "b",
  "US"
 ],
 "justin-robinson": [
  "Justin Robinson",
  "as, fl",
  "US"
 ],
 "slide-hampton": [
  "Slide Hampton",
  "tb, arr",
  "US"
 ],
 "anke-helfrich": [
  "Anke Helfrich",
  "arr, p",
  "DE"
 ],
 "dejan-terzic": [
  "Dejan Terzic",
  "perc",
  "DE"
 ],
 "martin-gjakonovski": [
  "Martin Gjakonovski",
  "b",
  "MK"
 ],
 "maria-pia-de-vito": [
  "Maria Pia De Vito",
  "p",
  "IT"
 ],
 "carla-casarano": [
  "Carla Casarano",
  "vo",
  "IT"
 ],
 "lester-young": [
  "Lester Young",
  "ts, cl",
  "US"
 ],
 "irving-ashby": [
  "Irving Ashby",
  "g",
  "US"
 ],
 "buck-clayton": [
  "Buck Clayton",
  "tp",
  "US"
 ],
 "billy-hadnott": [
  "Billy Hadnott",
  "b",
  "US"
 ],
 "jimmy-carroll": [
  "Jimmy Carroll",
  "arr, cond",
  "US"
 ],
 "frank-brieff": [
  "Frank Brieff",
  "vln",
  "US"
 ],
 "stan-freeman": [
  "Stan Freeman",
  "p",
  "US"
 ],
 "bronislaw-gimpel": [
  "Bronislaw Gimpel",
  "vln",
  "PL"
 ],
 "max-hollander": [
  "Max Hollander",
  "vln",
  ""
 ],
 "milton-lomask": [
  "Milton Lomask",
  "vln",
  ""
 ],
 "frank-miller": [
  "Frank Miller",
  "cello",
  "US"
 ],
 "mitch-miller": [
  "Mitch Miller",
  "oboe, cor anglais",
  "US"
 ],
 "meyer-rosen": [
  "Meyer Rosen",
  "harp",
  ""
 ],
 "myor-rosen": [
  "Myor Rosen",
  "harp",
  "US"
 ],
 "jose-mangual": [
  "José Mangual",
  "perc",
  "PR"
 ],
 "luis-miranda": [
  "Luis Miranda",
  "perc",
  ""
 ],
 "benny-harris": [
  "Benny Harris",
  "tp",
  "US"
 ],
 "bud-powell": [
  "Bud Powell",
  "p",
  "US"
 ],
 "sadik-hakim": [
  "Sadik Hakim",
  "p",
  "US"
 ],
 "jerome-darr": [
  "Jerome Darr",
  "g",
  "US"
 ],
 "billy-bauer": [
  "Billy Bauer",
  "g",
  "US"
 ],
 "wardell-gray": [
  "Wardell Gray",
  "ts",
  "US"
 ],
 "jack-lawlor": [
  "Jack Lawlor",
  "b",
  "US"
 ],
 "joe-macdonald": [
  "Joe MacDonald",
  "ds",
  ""
 ],
 "nat-pierce": [
  "Nat Pierce",
  "p",
  "US"
 ],
 "charles-mingus": [
  "Charles Mingus",
  "b, arr, p",
  "US"
 ],
 "richard-twardzik": [
  "Richard Twardzik",
  "p",
  "US"
 ],
 "bill-wellington": [
  "Bill Wellington",
  "ts",
  ""
 ],
 "mundell-lowe": [
  "Mundell Lowe",
  "g",
  "US"
 ],
 "red-callender": [
  "Red Callender",
  "b, tuba",
  "US"
 ],
 "barney-kessel": [
  "Barney Kessel",
  "g",
  "US"
 ],
 "don-lamond": [
  "Don Lamond",
  "ds",
  "US"
 ],
 "dodo-marmarosa": [
  "Dodo Marmarosa",
  "p",
  "US"
 ],
 "arnold-fishkind": [
  "Arnold Fishkind",
  "b",
  "US"
 ],
 "jimmy-pratt": [
  "Jimmy Pratt",
  "ds",
  "US"
 ],
 "woody-herman": [
  "Woody Herman",
  "cond, reeds",
  "US"
 ],
 "roy-caton": [
  "Roy Caton",
  "tp",
  "US"
 ],
 "jerry-dorn": [
  "Jerry Dorn",
  "tb",
  ""
 ],
 "don-fagerquist": [
  "Don Fagerquist",
  "tp",
  "US"
 ],
 "dick-hafer": [
  "Dick Hafer",
  "ts",
  "US"
 ],
 "sonny-igoe": [
  "Sonny Igoe",
  "ds",
  "US"
 ],
 "johnny-macombe": [
  "Johnny Macombe",
  "tp",
  ""
 ],
 "dave-mckenna": [
  "Dave McKenna",
  "p",
  "US"
 ],
 "doug-mettome": [
  "Doug Mettome",
  "tp",
  "US"
 ],
 "bill-perkins": [
  "Bill Perkins",
  "ts",
  "US"
 ],
 "kenny-pinson": [
  "Kenny Pinson",
  "ts",
  ""
 ],
 "sam-staff": [
  "Sam Staff",
  "bs",
  ""
 ],
 "red-wootten": [
  "Red Wootten",
  "b",
  "US"
 ],
 "chubby-newsom": [
  "Chubby Newsom",
  "vo",
  "US"
 ],
 "harry-babasin": [
  "Harry Babasin",
  "b",
  "US"
 ],
 "sonny-criss": [
  "Sonny Criss",
  "as",
  "US"
 ],
 "john-simmons": [
  "John Simmons",
  "b",
  "US"
 ],
 "johnny-splawn": [
  "Johnny Splawn",
  "tp",
  "US"
 ],
 "julian-euell": [
  "Julian Euell",
  "b",
  "US"
 ],
 "bill-hardman": [
  "Bill Hardman",
  "tp",
  "US"
 ],
 "webster-young": [
  "Webster Young",
  "tp",
  "US"
 ],
 "paul-quinichette": [
  "Paul Quinichette",
  "ts, sax",
  "US"
 ],
 "gil-coggins": [
  "Gil Coggins",
  "p",
  "US"
 ],
 "jimmy-spanky-debrest": [
  "Jimmy \"Spanky\" DeBrest",
  "b",
  "US"
 ],
 "ray-draper": [
  "Ray Draper",
  "tuba",
  "US"
 ],
 "larry-ritchie": [
  "Larry Ritchie",
  "ds",
  "US"
 ],
 "george-joyner": [
  "George Joyner",
  "b",
  "US"
 ],
 "shadow-wilson": [
  "Shadow Wilson",
  "ds",
  "US"
 ],
 "ray-copeland": [
  "Ray Copeland",
  "tp",
  "US"
 ],
 "willie-jones": [
  "Willie Jones",
  "ds",
  "US"
 ],
 "donald-bailey": [
  "Donald Bailey",
  "b",
  "US"
 ],
 "reunald-jones": [
  "Reunald Jones",
  "tp",
  "US"
 ],
 "dick-katz": [
  "Dick Katz",
  "p",
  "US"
 ],
 "marshall-thompson": [
  "Marshall Thompson",
  "ds",
  "US"
 ],
 "grachan-moncur-iii": [
  "Grachan Moncur III",
  "tb",
  "US"
 ],
 "alan-shorter": [
  "Alan Shorter",
  "flh",
  "US"
 ],
 "maria-booker": [
  "Maria Booker",
  "vo",
  ""
 ],
 "frank-cuomo": [
  "Frank Cuomo",
  "perc",
  "US"
 ],
 "david-friedman": [
  "David Friedman",
  "vib, perc, crotales",
  "DE"
 ],
 "alphonse-mouzon": [
  "Alphonse Mouzon",
  "ds, tp, perc",
  "US"
 ],
 "michelin-prell": [
  "Michelin Prell",
  "ds, perc",
  ""
 ],
 "jay-graydon": [
  "Jay Graydon",
  "g, b",
  "US"
 ],
 "dave-mcdaniel": [
  "Dave McDaniel",
  "b",
  "US"
 ],
 "roberto-silva": [
  "Roberto Silva",
  "ds, perc",
  "BR"
 ],
 "wagner-tiso": [
  "Wagner Tiso",
  "ep, org, b",
  "BR"
 ],
 "milton-nascimento": [
  "Milton Nascimento",
  "vo, g",
  "BR"
 ],
 "david-amaro": [
  "David Amaro",
  "g",
  ""
 ],
 "lenny-castro": [
  "Lenny Castro",
  "perc",
  "US"
 ],
 "ralph-humphrey": [
  "Ralph Humphrey",
  "ds",
  "US"
 ],
 "joseph-vitarelli": [
  "Joseph Vitarelli",
  "key",
  ""
 ],
 "alex-acuna": [
  "Alex Acuña",
  "ds, perc",
  "US"
 ],
 "yaron-gershovsky": [
  "Yaron Gershovsky",
  "p",
  ""
 ],
 "michiko-hill": [
  "Michiko Hill",
  "p",
  "US"
 ],
 "jim-walker": [
  "Jim Walker",
  "fl",
  "US"
 ],
 "dexter-gordon": [
  "Dexter Gordon",
  "ts",
  "US"
 ],
 "al-harewood": [
  "Al Harewood",
  "ds",
  "US"
 ],
 "horace-parlan": [
  "Horace Parlan",
  "p",
  "US"
 ],
 "dizzy-reece": [
  "Dizzy Reece",
  "tp",
  "JM"
 ],
 "gene-ammons": [
  "Gene Ammons",
  "ts",
  "US"
 ],
 "hampton-hawes": [
  "Hampton Hawes",
  "p, ep",
  "US"
 ],
 "franklin-skeete": [
  "Franklin Skeete",
  "b",
  "US"
 ],
 "lee-moran": [
  "Lee Moran",
  "tp",
  ""
 ],
 "ronnie-ball": [
  "Ronnie Ball",
  "p",
  "GB"
 ],
 "john-laporta": [
  "John LaPorta",
  "as, cl, reeds",
  "US"
 ],
 "shafi-hadi": [
  "Shafi Hadi",
  "sax, as, ts",
  "US"
 ],
 "john-ore": [
  "John Ore",
  "b",
  "US"
 ],
 "sonny-red": [
  "Sonny Red",
  "as",
  "US"
 ],
 "william-russo": [
  "William Russo",
  "arr, cond",
  "US"
 ],
 "richard-hayman": [
  "Richard Hayman",
  "cond",
  "US"
 ],
 "john-williams": [
  "John Williams",
  "p",
  "US"
 ],
 "bobby-byrne": [
  "Bobby Byrne",
  "tb",
  "US"
 ],
 "emmett-berry": [
  "Emmett Berry",
  "tp",
  "US"
 ],
 "leo-kruczek": [
  "Leo Kruczek",
  "vln, strings",
  ""
 ],
 "gene-orloff": [
  "Gene Orloff",
  "vln, strings",
  "US"
 ],
 "george-ricci": [
  "George Ricci",
  "cello, vln",
  "US"
 ],
 "david-schwartz": [
  "David Schwartz",
  "vln",
  "US"
 ],
 "joe-bennett": [
  "Joe Bennett",
  "tb",
  "US"
 ],
 "johnny-coles": [
  "Johnny Coles",
  "tp, flh",
  "US"
 ],
 "tom-mitchell": [
  "Tom Mitchell",
  "tb",
  "US"
 ],
 "louis-r-mucci": [
  "Louis R. Mucci",
  "tp",
  "US"
 ],
 "harvey-philips": [
  "Harvey Philips",
  "tuba",
  ""
 ],
 "jerry-sanfino": [
  "Jerry Sanfino",
  "sax, fl, reeds",
  ""
 ],
 "chuck-wayne": [
  "Chuck Wayne",
  "g",
  "US"
 ],
 "phil-bodner": [
  "Phil Bodner",
  "fl, oboe, woodwind",
  "US"
 ],
 "clyde-reasinger": [
  "Clyde Reasinger",
  "tp",
  "US"
 ],
 "david-amram": [
  "David Amram",
  "frh",
  "US"
 ],
 "ornette-coleman": [
  "Ornette Coleman",
  "as, tp, sax",
  "US"
 ],
 "walter-norris": [
  "Walter Norris",
  "piano accordion",
  "US"
 ],
 "don-payne": [
  "Don Payne",
  "b",
  "US"
 ],
 "david-izenzon": [
  "David Izenzon",
  "b",
  "US"
 ],
 "denardo-coleman": [
  "Denardo Coleman",
  "ds, perc, electronic drum set",
  "US"
 ],
 "asha-puthli": [
  "Asha Puthli",
  "vo",
  "IN"
 ],
 "bobby-bradford": [
  "Bobby Bradford",
  "tp",
  "US"
 ],
 "ken-mcintyre": [
  "Ken McIntyre",
  "as, oboe, bcl",
  "US"
 ],
 "juan-amalbert": [
  "Juan Amalbert",
  "perc",
  ""
 ],
 "gene-casey": [
  "Gene Casey",
  "p",
  ""
 ],
 "bill-ellington": [
  "Bill Ellington",
  "b",
  ""
 ],
 "manuel-ramos": [
  "Manuel Ramos",
  "ds, perc",
  ""
 ],
 "charlie-simons": [
  "Charlie Simons",
  "vib",
  ""
 ],
 "bent-axen": [
  "Bent Axen",
  "p",
  "DK"
 ],
 "jorn-elniff": [
  "Jørn Elniff",
  "ds",
  "DK"
 ],
 "erik-moseholm": [
  "Erik Moseholm",
  "b",
  "DK"
 ],
 "chuck-israels": [
  "Chuck Israels",
  "b",
  "US"
 ],
 "jacques-schols": [
  "Jacques Schols",
  "b",
  "NL"
 ],
 "garvin-bushell": [
  "Garvin Bushell",
  "contrabassoon",
  "US"
 ],
 "eeko": [
  "Eeko",
  "vo",
  "NL"
 ],
 "mike-lawrence": [
  "Mike Lawrence",
  "tp",
  "US"
 ],
 "pete-yellin": [
  "Pete Yellin",
  "woodwind",
  "US"
 ],
 "david-horowitz": [
  "David Horowitz",
  "key, ep",
  "US"
 ],
 "georg-jojje-wadenius": [
  "Georg “Jojje” Wadenius",
  "g",
  "SE"
 ],
 "arthur-jenkins": [
  "Arthur Jenkins",
  "perc",
  "US"
 ],
 "james-blood-ulmer": [
  "James Blood Ulmer",
  "g",
  "US"
 ],
 "leon-ndugu-chancler": [
  "Leon Ndugu Chancler",
  "ds",
  "US"
 ],
 "kousuke-mine": [
  "Kousuke Mine",
  "sax",
  ""
 ],
 "yoshiyuki-nakamura": [
  "Yoshiyuki Nakamura",
  "perc",
  ""
 ],
 "bill-summers": [
  "Bill Summers",
  "perc",
  "US"
 ],
 "don-waldrop": [
  "Don Waldrop",
  "brass",
  ""
 ],
 "snooky-young": [
  "Snooky Young",
  "tp, brass",
  "US"
 ],
 "gene-quill": [
  "Gene Quill",
  "as, reeds",
  "US"
 ],
 "nick-stabulas": [
  "Nick Stabulas",
  "ds",
  "US"
 ],
 "george-syran": [
  "George Syran",
  "p",
  "US"
 ],
 "eddie-costa": [
  "Eddie Costa",
  "p",
  "US"
 ],
 "arthur-phipps": [
  "Arthur Phipps",
  "b",
  ""
 ],
 "tommy-turrentine": [
  "Tommy Turrentine",
  "tp",
  "US"
 ],
 "jo-jones": [
  "Jo Jones",
  "ds, timpani",
  "US"
 ],
 "joe-shulman": [
  "Joe Shulman",
  "b",
  "US"
 ],
 "jamil-nasser": [
  "Jamil Nasser",
  "b",
  "US"
 ],
 "jim-lucht": [
  "Jim Lucht",
  "ds",
  ""
 ],
 "bill-potts": [
  "Bill Potts",
  "p",
  "US"
 ],
 "norman-williams": [
  "Norman Williams",
  "b",
  "US"
 ],
 "ted-muttonleg-donnelly": [
  "Ted \"Muttonleg\" Donnelly",
  "tb",
  "US"
 ],
 "freddie-green": [
  "Freddie Green",
  "g",
  "US"
 ],
 "clyde-hart": [
  "Clyde Hart",
  "p",
  "US"
 ],
 "al-killian": [
  "Al Killian",
  "tp",
  "US"
 ],
 "ed-lewis": [
  "Ed Lewis",
  "tp",
  "US"
 ],
 "rodney-richardson": [
  "Rodney Richardson",
  "b",
  "US"
 ],
 "eli-robinson": [
  "Eli Robinson",
  "tb",
  "US"
 ],
 "rudy-rutherford": [
  "Rudy Rutherford",
  "bs",
  "US"
 ],
 "louis-taylor": [
  "Louis Taylor",
  "tb",
  "US"
 ],
 "earle-warren": [
  "Earle Warren",
  "as, vo",
  "US"
 ],
 "dicky-wells": [
  "Dicky Wells",
  "tb",
  "US"
 ],
 "billy-butterfield": [
  "Billy Butterfield",
  "tp",
  "US"
 ],
 "cozy-cole": [
  "Cozy Cole",
  "ds",
  "US"
 ],
 "johnny-guarnieri": [
  "Johnny Guarnieri",
  "p",
  "US"
 ],
 "dexter-hall": [
  "Dexter Hall",
  "g",
  ""
 ],
 "billy-taylor-sr": [
  "Billy Taylor Sr.",
  "b",
  "US"
 ],
 "count-basie": [
  "Count Basie",
  "p, org, key",
  "US"
 ],
 "jesse-drakes": [
  "Jesse Drakes",
  "tp",
  "US"
 ],
 "jerry-elliott": [
  "Jerry Elliott",
  "tb",
  "US"
 ],
 "leroy-jackson": [
  "Leroy Jackson",
  "b",
  "US"
 ],
 "sid-catlett": [
  "Sid Catlett",
  "ds",
  "US"
 ],
 "vic-dickenson": [
  "Vic Dickenson",
  "tb",
  "US"
 ],
 "nat-king-cole": [
  "Nat King Cole",
  "p",
  "US"
 ],
 "clifford-juicy-owens": [
  "Clifford \"Juicy\" Owens",
  "ds",
  ""
 ],
 "walter-page": [
  "Walter Page",
  "b",
  "US"
 ],
 "carl-smith": [
  "Carl Smith",
  "tp",
  "US"
 ],
 "eddie-durham": [
  "Eddie Durham",
  "g, tb",
  "US"
 ],
 "aaron-bell": [
  "Aaron Bell",
  "b, tuba",
  "US"
 ],
 "steve-jordan": [
  "Steve Jordan",
  "g",
  "US"
 ],
 "benny-morton": [
  "Benny Morton",
  "tb",
  "US"
 ],
 "sir-charles-thompson": [
  "Sir Charles Thompson",
  "p",
  "US"
 ],
 "les-strand": [
  "Les Strand",
  "org",
  ""
 ],
 "sun-ra": [
  "Sun Ra",
  "p, key, arr",
  "US"
 ],
 "jim-buffington": [
  "Jim Buffington",
  "frh",
  "US"
 ],
 "arnold-eidus": [
  "Arnold Eidus",
  "vln",
  "US"
 ],
 "bert-fisch": [
  "Bert Fisch",
  "vln",
  ""
 ],
 "bernie-greenhouse": [
  "Bernie Greenhouse",
  "cello",
  ""
 ],
 "sid-jekowsky": [
  "Sid Jekowsky",
  "cl, fl",
  ""
 ],
 "stan-kraft": [
  "Stan Kraft",
  "vln",
  ""
 ],
 "phil-kraus": [
  "Phil Kraus",
  "perc, bell",
  "US"
 ],
 "jack-lesberg": [
  "Jack Lesberg",
  "b",
  "US"
 ],
 "seymour-miroff": [
  "Seymour Miroff",
  "vln",
  ""
 ],
 "dave-newman": [
  "Dave Newman",
  "vln",
  ""
 ],
 "alvin-rudnitsky": [
  "Alvin Rudnitsky",
  "vln",
  ""
 ],
 "dave-sarser": [
  "Dave Sarser",
  "vln",
  "US"
 ],
 "ed-sodero": [
  "Ed Sodero",
  "cello",
  ""
 ],
 "marty-wilson": [
  "Marty Wilson",
  "vib, glockenspiel, xylophone",
  ""
 ],
 "harry-lookofsky": [
  "Harry Lookofsky",
  "vln",
  "US"
 ],
 "jimmy-nottingham": [
  "Jimmy Nottingham",
  "tp",
  "US"
 ],
 "fred-ohms": [
  "Fred Ohms",
  "tb",
  "US"
 ],
 "jack-satterfield": [
  "Jack Satterfield",
  "tb",
  "US"
 ],
 "alan-shulman": [
  "Alan Shulman",
  "cello",
  "US"
 ],
 "isadore-zir": [
  "Isadore Zir",
  "vln",
  ""
 ],
 "sam-marowitz": [
  "Sam Marowitz",
  "as, sax",
  "US"
 ],
 "lou-oles": [
  "Lou Oles",
  "tp",
  "US"
 ],
 "sol-schlinger": [
  "Sol Schlinger",
  "bs",
  "US"
 ],
 "charlie-shavers": [
  "Charlie Shavers",
  "tp, tb",
  "US"
 ],
 "nick-travis": [
  "Nick Travis",
  "tp, tb",
  "US"
 ],
 "chauncey-welsch": [
  "Chauncey Welsch",
  "tb",
  "US"
 ],
 "julius-baker": [
  "Julius Baker",
  "fl",
  "US"
 ],
 "max-cahn": [
  "Max Cahn",
  "vln",
  ""
 ],
 "edgardo-sodero": [
  "Edgardo Sodero",
  "cello",
  "US"
 ],
 "mickey-sheen": [
  "Mickey Sheen",
  "ds",
  "US"
 ],
 "teagle-fleming": [
  "Teagle Fleming",
  "ds",
  ""
 ],
 "tiny-grimes": [
  "Tiny Grimes",
  "g",
  "US"
 ],
 "earl-wormack": [
  "Earl Wormack",
  "b",
  ""
 ],
 "musa-kaleem": [
  "Musa Kaleem",
  "fl, ts",
  "US"
 ],
 "eddie-lockjaw-davis": [
  "Eddie “Lockjaw” Davis",
  "ts, sax, reeds",
  "US"
 ],
 "shirley-scott": [
  "Shirley Scott",
  "org",
  "US"
 ],
 "jimmy-hamilton": [
  "Jimmy Hamilton",
  "cl, ts, sax",
  "US"
 ],
 "jimmy-jones": [
  "Jimmy Jones",
  "p, arr, cond",
  "US"
 ],
 "les-spann": [
  "Les Spann",
  "g, fl",
  "US"
 ],
 "harold-ashby": [
  "Harold Ashby",
  "ts",
  "US"
 ],
 "jim-hall": [
  "Jim Hall",
  "g",
  "US"
 ],
 "dave-barbour": [
  "Dave Barbour",
  "g",
  "US"
 ],
 "ernie-freeman": [
  "Ernie Freeman",
  "p",
  "US"
 ],
 "jimmy-miller": [
  "Jimmy Miller",
  "perc",
  "US"
 ],
 "gerald-wilson": [
  "Gerald Wilson",
  "tp",
  "US"
 ],
 "bill-crow": [
  "Bill Crow",
  "b",
  "US"
 ],
 "tony-crombie": [
  "Tony Crombie",
  "ds",
  "GB"
 ],
 "spike-heatley": [
  "Spike Heatley",
  "b",
  "GB"
 ],
 "dick-katz-2": [
  "Dick Katz",
  "p",
  "GB"
 ],
 "alan-haven": [
  "Alan Haven",
  "org",
  "GB"
 ],
 "tete-montoliu": [
  "Tete Montoliu",
  "p",
  "ES"
 ],
 "peter-trunk": [
  "Peter Trunk",
  "b",
  "DE"
 ],
 "john-engels": [
  "John Engels",
  "ds",
  "NL"
 ],
 "cees-slinger": [
  "Cees Slinger",
  "p",
  "NL"
 ],
 "bill-anthony": [
  "Bill Anthony",
  "b",
  "US"
 ],
 "art-mardigan": [
  "Art Mardigan",
  "ds",
  "US"
 ],
 "frank-isola": [
  "Frank Isola",
  "ds",
  "US"
 ],
 "lou-levy": [
  "Lou Levy",
  "p",
  "US"
 ],
 "sanford-gold": [
  "Sanford Gold",
  "p",
  "US"
 ],
 "eddie-safranski": [
  "Eddie Safranski",
  "b",
  "US"
 ],
 "johnny-smith": [
  "Johnny Smith",
  "g",
  "US"
 ],
 "allen-eager": [
  "Allen Eager",
  "ts",
  "US"
 ],
 "brew-moore": [
  "Brew Moore",
  "ts",
  "US"
 ],
 "charlie-perry": [
  "Charlie Perry",
  "ds, arr",
  ""
 ],
 "george-wallington": [
  "George Wallington",
  "p",
  "US"
 ],
 "anders-burman": [
  "Anders Burman",
  "ds",
  "SE"
 ],
 "bengt-hallberg": [
  "Bengt Hallberg",
  "p",
  "SE"
 ],
 "gunnar-johnson": [
  "Gunnar Johnson",
  "b",
  "SE"
 ],
 "eddie-duran": [
  "Eddie Duran",
  "g",
  "US"
 ],
 "vince-guaraldi": [
  "Vince Guaraldi",
  "p",
  "US"
 ],
 "cal-tjader": [
  "Cal Tjader",
  "vib",
  "US"
 ],
 "tony-aless": [
  "Tony Aless",
  "p",
  "US"
 ],
 "blanchie-birdsong": [
  "Blanchie Birdsong",
  "harp",
  ""
 ],
 "freddy-dutton": [
  "Freddy Dutton",
  "b",
  "US"
 ],
 "dave-hildinger": [
  "Dave Hildinger",
  "vib",
  "US"
 ],
 "jan-johansson": [
  "Jan Johansson",
  "p",
  "SE"
 ],
 "sperie-karas": [
  "Sperie Karas",
  "ds",
  ""
 ],
 "eddie-sauter": [
  "Eddie Sauter",
  "arr",
  "US"
 ],
 "hershy-kay": [
  "Hershy Kay",
  "cond",
  "US"
 ],
 "norman-carr": [
  "Norman Carr",
  "vln",
  "US"
 ],
 "jacob-glick": [
  "Jacob Glick",
  "vln",
  "US"
 ],
 "alan-martin": [
  "Alan Martin",
  "vln",
  ""
 ],
 "bruce-rogers": [
  "Bruce Rogers",
  "cello",
  ""
 ],
 "gerald-tarack": [
  "Gerald Tarack",
  "vln",
  "US"
 ],
 "luiz-bonfa": [
  "Luiz Bonfá",
  "arr",
  "BR"
 ],
 "ray-alonge": [
  "Ray Alonge",
  "frh",
  "US"
 ],
 "ray-beckenstein": [
  "Ray Beckenstein",
  "fl, sax, cl",
  "US"
 ],
 "eddie-caine": [
  "Eddie Caine",
  "fl, woodwind, reeds",
  ""
 ],
 "carmen-costa": [
  "Carmen Costa",
  "cabasa",
  "BR"
 ],
 "arthur-clarke": [
  "Arthur Clarke",
  "cl, tb, bs",
  "US"
 ],
 "willie-dennis": [
  "Willie Dennis",
  "tb",
  "US"
 ],
 "joe-ferrante": [
  "Joe Ferrante",
  "tp, tb",
  "US"
 ],
 "walt-levinsky": [
  "Walt Levinsky",
  "cl",
  "US"
 ],
 "jose-paulo": [
  "José Paulo",
  "perc",
  ""
 ],
 "romeo-penque": [
  "Romeo Penque",
  "fl, bcl, woodwind",
  "US"
 ],
 "johnny-rae": [
  "Johnny Rae",
  "ds",
  "US"
 ],
 "doc-severinsen": [
  "Doc Severinsen",
  "tp",
  "US"
 ],
 "tony-studd": [
  "Tony Studd",
  "tb",
  "US"
 ],
 "antonio-carlos-jobim": [
  "Antônio Carlos Jobim",
  "arr",
  "BR"
 ],
 "vinicius-de-moraes": [
  "Vinicius de Moraes",
  "arr",
  "BR"
 ],
 "jack-sheldon": [
  "Jack Sheldon",
  "tp",
  "US"
 ],
 "monty-budwig": [
  "Monty Budwig",
  "b",
  "US"
 ],
 "claude-williamson": [
  "Claude Williamson",
  "p, arr",
  "US"
 ],
 "paul-ballerina": [
  "Paul Ballerina",
  "ds",
  "US"
 ],
 "jack-costanzo": [
  "Jack Costanzo",
  "perc",
  "US"
 ],
 "chuck-flores": [
  "Chuck Flores",
  "ds, perc",
  "US"
 ],
 "mike-pacheco": [
  "Mike Pacheco",
  "perc",
  ""
 ],
 "ben-tucker": [
  "Ben Tucker",
  "b",
  "US"
 ],
 "bill-holman": [
  "Bill Holman",
  "ts, arr",
  "US"
 ],
 "bob-enevoldsen": [
  "Bob Enevoldsen",
  "tb, ts",
  "US"
 ],
 "med-flory": [
  "Med Flory",
  "bs",
  "US"
 ],
 "richie-kamuca": [
  "Richie Kamuca",
  "ts",
  "US"
 ],
 "charlie-kennedy": [
  "Charlie Kennedy",
  "as",
  "US"
 ],
 "dick-nash": [
  "Dick Nash",
  "tb",
  "US"
 ],
 "al-porcino": [
  "Al Porcino",
  "tp",
  "DE"
 ],
 "pete-candoli": [
  "Pete Candoli",
  "tp",
  "US"
 ],
 "charles-dolo-coker": [
  "Charles \"Dolo\" Coker",
  "p",
  "US"
 ],
 "david-williams": [
  "David Williams",
  "b",
  "US"
 ],
 "patrice-anderson": [
  "Patrice Anderson",
  "vln",
  ""
 ],
 "audrey-desilva": [
  "Audrey Desilva",
  "vln",
  ""
 ],
 "clifton-foster": [
  "Clifton Foster",
  "vln",
  ""
 ],
 "stephen-gehl": [
  "Stephen Gehl",
  "vln",
  ""
 ],
 "greg-mazmanian": [
  "Greg Mazmanian",
  "vln",
  ""
 ],
 "howard-roberts": [
  "Howard Roberts",
  "g",
  "US"
 ],
 "dan-smiley": [
  "Dan Smiley",
  "vln",
  ""
 ],
 "john-tenney": [
  "John Tenney",
  "vln",
  ""
 ],
 "emily-van-valkenburgh": [
  "Emily Van Valkenburgh",
  "vln",
  ""
 ],
 "john-dentz": [
  "John Dentz",
  "perc",
  ""
 ],
 "mike-lang": [
  "Mike Lang",
  "p",
  "US"
 ],
 "bob-magnusson": [
  "Bob Magnusson",
  "b",
  "US"
 ],
 "tony-dumas": [
  "Tony Dumas",
  "b",
  "US"
 ],
 "dave-brubeck": [
  "Dave Brubeck",
  "p, ep, arr",
  "US"
 ],
 "lloyd-davis": [
  "Lloyd Davis",
  "ds",
  ""
 ],
 "paul-desmond": [
  "Paul Desmond",
  "as, sax",
  "US"
 ],
 "ron-crotty": [
  "Ron Crotty",
  "b",
  "US"
 ],
 "wyatt-ruther": [
  "Wyatt Ruther",
  "b",
  "US"
 ],
 "robert-prince": [
  "Robert Prince",
  "arr, cond",
  "US"
 ],
 "gene-bianco": [
  "Gene Bianco",
  "harp, harpsichord",
  "US"
 ],
 "al-richmond": [
  "Al Richmond",
  "frh",
  "US"
 ],
 "gloria-agostini": [
  "Gloria Agostini",
  "harp",
  "US"
 ],
 "john-beal": [
  "John Beal",
  "b",
  "US"
 ],
 "eugene-wright": [
  "Eugene Wright",
  "b",
  "US"
 ],
 "gene-cherico": [
  "Gene Cherico",
  "b",
  "US"
 ],
 "don-sebesky": [
  "Don Sebesky",
  "arr, cond",
  "US"
 ],
 "joe-beck": [
  "Joe Beck",
  "g",
  "US"
 ],
 "paul-faulise": [
  "Paul Faulise",
  "tb",
  "US"
 ],
 "jack-jennings": [
  "Jack Jennings",
  "vib, perc",
  "US"
 ],
 "mike-mainieri": [
  "Mike Mainieri",
  "vib, key, perc",
  "US"
 ],
 "george-marge": [
  "George Marge",
  "oboe, fl, cl",
  "US"
 ],
 "tony-miranda": [
  "Tony Miranda",
  "frh",
  "US"
 ],
 "joe-shepley": [
  "Joe Shepley",
  "tp, brass",
  "US"
 ],
 "marvin-stamm": [
  "Marvin Stamm",
  "tp, brass",
  "US"
 ],
 "robert-tricarico": [
  "Robert Tricarico",
  "wind instruments, reeds, woodwind",
  ""
 ],
 "joe-venuto": [
  "Joe Venuto",
  "vib, perc",
  "US"
 ],
 "bill-watrous": [
  "Bill Watrous",
  "tb",
  "US"
 ],
 "frank-bruno": [
  "Frank Bruno",
  "b",
  ""
 ],
 "bucky-pizzarelli": [
  "Bucky Pizzarelli",
  "g",
  "US"
 ],
 "jay-berliner": [
  "Jay Berliner",
  "g",
  "US"
 ],
 "bill-lavorgna": [
  "Bill LaVorgna",
  "perc",
  "US"
 ],
 "dorio-ferreira": [
  "Dório Ferreira",
  "g",
  ""
 ],
 "gabor-szabo": [
  "Gábor Szabó",
  "g",
  "HU"
 ],
 "ed-bickert": [
  "Ed Bickert",
  "g",
  "CA"
 ],
 "jerry-fuller": [
  "Jerry Fuller",
  "ds",
  "CA"
 ],
 "don-thompson": [
  "Don Thompson",
  "b",
  "CA"
 ],
 "don-ferrara": [
  "Don Ferrara",
  "tp",
  "US"
 ],
 "jon-eardley": [
  "Jon Eardley",
  "tp",
  "US"
 ],
 "pete-jolly": [
  "Pete Jolly",
  "p",
  "US"
 ],
 "gene-allen": [
  "Gene Allen",
  "bs, reeds",
  "US"
 ],
 "buddy-clark": [
  "Buddy Clark",
  "b",
  "US"
 ],
 "dick-meldonian": [
  "Dick Meldonian",
  "sax",
  "US"
 ],
 "alan-raph": [
  "Alan Raph",
  "tb",
  "US"
 ],
 "jimmy-reider": [
  "Jimmy Reider",
  "ts, sax",
  "US"
 ],
 "danny-stiles": [
  "Danny Stiles",
  "tp",
  "US"
 ],
 "phil-sunkel": [
  "Phil Sunkel",
  "tp",
  "US"
 ],
 "bill-takas": [
  "Bill Takas",
  "b",
  "US"
 ],
 "annie-ross": [
  "Annie Ross",
  "vo",
  "GB"
 ],
 "gary-mulligan": [
  "Gary Mulligan",
  "bs, p",
  ""
 ],
 "alec-dorsey": [
  "Alec Dorsey",
  "perc",
  ""
 ],
 "gus-johnson": [
  "Gus Johnson",
  "ds",
  "US"
 ],
 "chuck-domanico": [
  "Chuck Domanico",
  "b",
  "US"
 ],
 "joe-porcaro": [
  "Joe Porcaro",
  "ds",
  "US"
 ],
 "astor-piazzolla": [
  "Astor Piazzolla",
  "bandoneón",
  "AR"
 ],
 "alberto-baldan-bembo": [
  "Alberto Baldan Bembo",
  "vib",
  "IT"
 ],
 "bruno-de-filippi": [
  "Bruno De Filippi",
  "g",
  "IT"
 ],
 "tullio-de-piscopo": [
  "Tullio De Piscopo",
  "ds, perc",
  "IT"
 ],
 "angel-pocho-gatti": [
  "Angel “Pocho” Gatti",
  "p",
  "AR"
 ],
 "pino-presti": [
  "Pino Presti",
  "b",
  "IT"
 ],
 "ed-byrne": [
  "Ed Byrne",
  "tb",
  ""
 ],
 "dave-samuels": [
  "Dave Samuels",
  "vib, perc",
  "US"
 ],
 "bennie-green": [
  "Bennie Green",
  "tb",
  "US"
 ],
 "matthew-gee": [
  "Matthew Gee",
  "tb, baritone horn",
  "US"
 ],
 "wesley-landers": [
  "Wesley Landers",
  "ds, perc",
  "US"
 ],
 "billy-massey": [
  "Billy Massey",
  "tp",
  "US"
 ],
 "doc-bagby": [
  "‘Doc’ Bagby",
  "org",
  "US"
 ],
 "john-houston": [
  "John Houston",
  "p",
  "US"
 ],
 "john-hunt": [
  "John Hunt",
  "tp",
  "US"
 ],
 "humberto-molares": [
  "Humberto Molares",
  "perc",
  ""
 ],
 "ernie-shepard": [
  "Ernie Shepard",
  "b",
  "US"
 ],
 "charlie-bateman": [
  "Charlie Bateman",
  "p",
  ""
 ],
 "teddy-stewart": [
  "Teddy Stewart",
  "ds",
  "US"
 ],
 "jimmy-giuffre": [
  "Jimmy Giuffre",
  "arr, cl, ts",
  "US"
 ],
 "lee-katzman": [
  "Lee Katzman",
  "tp",
  "US"
 ],
 "al-pollen": [
  "Al Pollen",
  "tuba",
  ""
 ],
 "billy-james": [
  "Billy James",
  "perc",
  "US"
 ],
 "don-patterson": [
  "Don Patterson",
  "org",
  "US"
 ],
 "paul-weeden": [
  "Paul Weeden",
  "g",
  "US"
 ],
 "george-brown": [
  "George Brown",
  "ds, perc",
  "US"
 ],
 "eddie-diehl": [
  "Eddie Diehl",
  "g",
  "US"
 ],
 "arthur-harper": [
  "Arthur Harper",
  "b",
  "US"
 ],
 "bill-dowdy": [
  "Bill Dowdy",
  "ds",
  "US"
 ],
 "gene-harris": [
  "Gene Harris",
  "p",
  "US"
 ],
 "andy-simpkins": [
  "Andy Simpkins",
  "b",
  "US"
 ],
 "kenny-dennis": [
  "Kenny Dennis",
  "ds",
  "US"
 ],
 "ahmed-abdul-malik": [
  "Ahmed Abdul-Malik",
  "b",
  "US"
 ],
 "johnny-patton": [
  "Johnny Patton",
  "org",
  ""
 ],
 "kenny-clare": [
  "Kenny Clare",
  "ds, perc",
  "GB"
 ],
 "francy-boland": [
  "Francy Boland",
  "p",
  "BE"
 ],
 "ake-persson": [
  "Åke Persson",
  "tb",
  "SE"
 ],
 "brian-auger": [
  "Brian Auger",
  "org, key, ep",
  "GB"
 ],
 "curt-cress": [
  "Curt Cress",
  "ds, perc",
  "DE"
 ],
 "klaus-doldinger": [
  "Klaus Doldinger",
  "ts, ss, moog",
  "DE"
 ],
 "wolfgang-schmid": [
  "Wolfgang Schmid",
  "b",
  "DE"
 ],
 "kristian-schultze": [
  "Kristian Schultze",
  "ep, org, p",
  "DE"
 ],
 "pete-york": [
  "Pete York",
  "ds, perc",
  "GB"
 ],
 "alexis-korner": [
  "Alexis Korner",
  "g, arr, vo",
  "GB"
 ],
 "philip-catherine": [
  "Philip Catherine",
  "g",
  "BE"
 ],
 "buddy-guy": [
  "Buddy Guy",
  "g, vo",
  "US"
 ],
 "les-mccann": [
  "Les McCann",
  "vo, ep",
  "US"
 ],
 "torbjorn-hultcrantz": [
  "Torbjörn Hultcrantz",
  "b",
  "SE"
 ],
 "sune-spangberg": [
  "Sune Spångberg",
  "ds",
  "SE"
 ],
 "norman-howard": [
  "Norman Howard",
  "tp",
  "US"
 ],
 "earle-henderson": [
  "Earle Henderson",
  "b",
  "US"
 ],
 "niels-bronsted": [
  "Niels Brønsted",
  "p",
  ""
 ],
 "ronnie-gardiner": [
  "Ronnie Gardiner",
  "ds",
  "US"
 ],
 "donald-ayler": [
  "Donald Ayler",
  "tp",
  "US"
 ],
 "charles-tyler": [
  "Charles Tyler",
  "as",
  "US"
 ],
 "call-cobbs": [
  "Call Cobbs",
  "p, org, harpsichord",
  "US"
 ],
 "lewis-worrell": [
  "Lewis Worrell",
  "b",
  "US"
 ],
 "joel-freedman": [
  "Joel Freedman",
  "cello",
  ""
 ],
 "beaver-harris": [
  "Beaver Harris",
  "ds",
  "US"
 ],
 "michel-samson": [
  "Michel Samson",
  "vln",
  "US"
 ],
 "alan-silva": [
  "Alan Silva",
  "b",
  "US"
 ],
 "bill-folwell": [
  "Bill Folwell",
  "b",
  "US"
 ],
 "michel-sampson": [
  "Michel Sampson",
  "vln",
  ""
 ],
 "milford-graves": [
  "Milford Graves",
  "ds",
  "US"
 ],
 "bobby-few": [
  "Bobby Few",
  "p",
  "US"
 ],
 "raymond-patterson": [
  "Raymond Patterson",
  "perc",
  "US"
 ],
 "henry-vestine": [
  "Henry Vestine",
  "g",
  "US"
 ],
 "mary-parks": [
  "Mary Parks",
  "vo, ss",
  "US"
 ],
 "muhammad-ali": [
  "Muhammad Ali",
  "ds, perc",
  "US"
 ],
 "bert-decoteaux": [
  "Bert DeCoteaux",
  "arr, cond",
  ""
 ],
 "garnett-brown": [
  "Garnett Brown",
  "tb",
  "US"
 ],
 "rose-marie-mccoy": [
  "Rose Marie McCoy",
  "vo",
  "US"
 ],
 "allen-blairman": [
  "Allen Blairman",
  "ds",
  "US"
 ],
 "steve-tintweiss": [
  "Steve Tintweiss",
  "b",
  "US"
 ],
 "archie-shepp": [
  "Archie Shepp",
  "ts, arr, vo",
  "US"
 ],
 "hal-dodson": [
  "Hal Dodson",
  "b",
  "US"
 ],
 "howard-mcrae": [
  "Howard McRae",
  "ds",
  "US"
 ],
 "ronnie-boykins": [
  "Ronnie Boykins",
  "b",
  "US"
 ],
 "ted-curson": [
  "Ted Curson",
  "tp, ts, brass",
  "US"
 ],
 "bill-dixon": [
  "Bill Dixon",
  "tp",
  "US"
 ],
 "marion-brown": [
  "Marion Brown",
  "as",
  "US"
 ],
 "reggie-johnson": [
  "Reggie Johnson",
  "b",
  "US"
 ],
 "joseph-orange": [
  "Joseph Orange",
  "tb",
  "US"
 ],
 "father-norman-oconnor": [
  "Father Norman O'Connor",
  "vo",
  ""
 ],
 "don-moore": [
  "Don Moore",
  "b",
  "US"
 ],
 "perry-robinson": [
  "Perry Robinson",
  "cl",
  "US"
 ],
 "martin-banks": [
  "Martin Banks",
  "flh, brass",
  "US"
 ],
 "dennis-charles": [
  "Dennis Charles",
  "perc",
  ""
 ],
 "frank-charles": [
  "Frank Charles",
  "talking drum",
  ""
 ],
 "norman-connors": [
  "Norman Connors",
  "ds",
  "US"
 ],
 "mike-zwerin": [
  "Mike Zwerin",
  "brass",
  "US"
 ],
 "chicago-beauchamps": [
  "Chicago Beauchamps",
  "harmonica",
  ""
 ],
 "malachi-favors": [
  "Malachi Favors",
  "b",
  "US"
 ],
 "julio-finn": [
  "Julio Finn",
  "vo, harmonica",
  ""
 ],
 "jeanne-lee": [
  "Jeanne Lee",
  "vo",
  "US"
 ],
 "lester-bowie": [
  "Lester Bowie",
  "tp",
  "US"
 ],
 "earl-freeman": [
  "Earl Freeman",
  "b, vo",
  "US"
 ],
 "arthur-jones": [
  "Arthur Jones",
  "ts",
  "US"
 ],
 "roscoe-mitchell": [
  "Roscoe Mitchell",
  "fl, bass saxophone",
  "US"
 ],
 "clifford-thornton": [
  "Clifford Thornton",
  "tb, tp",
  "US"
 ],
 "vince-benedetti": [
  "Vince Benedetti",
  "p",
  "US"
 ],
 "djibrill": [
  "Djibrill",
  "perc",
  ""
 ],
 "bob-reid": [
  "Bob Reid",
  "b",
  "US"
 ],
 "noah-howard": [
  "Noah Howard",
  "as",
  "US"
 ],
 "chicago-beau": [
  "Chicago Beau",
  "vo, ss, harmonica",
  "US"
 ],
 "ernie-farrow": [
  "Ernie Farrow",
  "b, rebab",
  "US"
 ],
 "hugh-lawson": [
  "Hugh Lawson",
  "p",
  "US"
 ],
 "wilbur-harden": [
  "Wilbur Harden",
  "flh",
  "US"
 ],
 "oliver-jackson": [
  "Oliver Jackson",
  "ds",
  "US"
 ],
 "herman-wright": [
  "Herman Wright",
  "b",
  "US"
 ],
 "lonnie-hillyer": [
  "Lonnie Hillyer",
  "tp",
  "US"
 ],
 "tate-houston": [
  "Tate Houston",
  "bs",
  ""
 ],
 "john-hormon": [
  "John Hormon",
  "p",
  ""
 ],
 "ray-mckinny": [
  "Ray McKinny",
  "b",
  ""
 ],
 "vincent-pitts": [
  "Vincent Pitts",
  "tp",
  ""
 ],
 "henry-duncan": [
  "Henry Duncan",
  "ds",
  ""
 ],
 "james-madison": [
  "James Madison",
  "p",
  ""
 ],
 "carl-pruitt": [
  "Carl Pruitt",
  "b",
  "US"
 ],
 "sonny-brown": [
  "Sonny Brown",
  "ds",
  "US"
 ],
 "ron-burton": [
  "Ron Burton",
  "p, org",
  "US"
 ],
 "william-burton": [
  "William Burton",
  "key",
  ""
 ],
 "ira-sullivan": [
  "Ira Sullivan",
  "tp, ts, wind instruments",
  "US"
 ],
 "vernon-martin": [
  "Vernon Martin",
  "b",
  "US"
 ],
 "virgil-jones": [
  "Virgil Jones",
  "tp",
  "US"
 ],
 "charles-greenlee": [
  "Charles Greenlee",
  "tb",
  "US"
 ],
 "abdullah-rafik": [
  "Abdullah Rafik",
  "b",
  ""
 ],
 "steve-ellington": [
  "Steve Ellington",
  "ds",
  "US"
 ],
 "michael-fleming": [
  "Michael Fleming",
  "b",
  ""
 ],
 "crystal-joy": [
  "Crystal Joy",
  "vo",
  "US"
 ],
 "bob-moses": [
  "Bob Moses",
  "ds, vib, perc",
  "US"
 ],
 "eddie-mathias": [
  "Eddie Mathias",
  "b",
  ""
 ],
 "charles-crosby": [
  "Charles Crosby",
  "ds",
  ""
 ],
 "steve-novosel": [
  "Steve Novosel",
  "b",
  "US"
 ],
 "sanford-allen": [
  "Sanford Allen",
  "vln, strings",
  "US"
 ],
 "julien-barber": [
  "Julien Barber",
  "vln, strings",
  "US"
 ],
 "alfred-brown": [
  "Alfred Brown",
  "vln, strings",
  "US"
 ],
 "winston-collymore": [
  "Winston Collymore",
  "vln, strings",
  ""
 ],
 "noel-dacosta": [
  "Noel DaCosta",
  "vln, strings",
  "NG"
 ],
 "richard-elias": [
  "Richard Elias",
  "strings",
  ""
 ],
 "harold-furmansky": [
  "Harold Furmansky",
  "strings",
  ""
 ],
 "joseph-malignaggi": [
  "Joseph Malignaggi",
  "strings",
  ""
 ],
 "charles-mccracken": [
  "Charles McCracken",
  "cello, strings",
  "US"
 ],
 "george-ockner": [
  "George Ockner",
  "vln, strings",
  ""
 ],
 "matthew-raimondi": [
  "Matthew Raimondi",
  "vln, strings",
  "US"
 ],
 "anthony-sophos": [
  "Anthony Sophos",
  "strings",
  "US"
 ],
 "gerald-brown": [
  "Gerald Brown",
  "perc",
  ""
 ],
 "daniel-jones": [
  "Daniel Jones",
  "bassoon",
  ""
 ],
 "sonelius-smith": [
  "Sonelius Smith",
  "p",
  "US"
 ],
 "charles-mcghee": [
  "Charles McGhee",
  "tp",
  "US"
 ],
 "joe-texidor": [
  "Joe Texidor",
  "perc",
  ""
 ],
 "charles-lloyd": [
  "Charles Lloyd",
  "ts, fl, wind instruments",
  "US"
 ],
 "chico-hamilton": [
  "Chico Hamilton",
  "ds",
  "US"
 ],
 "albert-stinson": [
  "Albert Stinson",
  "b",
  "US"
 ],
 "anders-jormin": [
  "Anders Jormin",
  "b",
  "SE"
 ],
 "larry-grenadier": [
  "Larry Grenadier",
  "b",
  "US"
 ],
 "brad-mehldau": [
  "Brad Mehldau",
  "p",
  "US"
 ],
 "darek-oles-oleszkiewicz": [
  "Darek \"Oles\" Oleszkiewicz",
  "b",
  "PL"
 ],
 "claus-ogerman": [
  "Claus Ogerman",
  "arr, cond",
  "DE"
 ],
 "warren-bernhardt": [
  "Warren Bernhardt",
  "key",
  "US"
 ],
 "steve-gadd": [
  "Steve Gadd",
  "ds",
  "US"
 ],
 "john-tropea": [
  "John Tropea",
  "g",
  "US"
 ],
 "buzz-feiten": [
  "Buzz Feiten",
  "g",
  "US"
 ],
 "peter-erskine": [
  "Peter Erskine",
  "ds, perc",
  "US"
 ],
 "craig-peyton": [
  "Craig Peyton",
  "key, b, electronic drum set",
  "US"
 ],
 "chuck-loeb": [
  "Chuck Loeb",
  "g",
  "US"
 ],
 "tony-levin": [
  "Tony Levin",
  "chapman stick",
  "US"
 ],
 "john-taylor": [
  "John Taylor",
  "p",
  "GB"
 ],
 "kenny-wheeler": [
  "Kenny Wheeler",
  "tp, flh, brass",
  "CA"
 ],
 "don-grolnick": [
  "Don Grolnick",
  "p, arr, key",
  "US"
 ],
 "steve-jordan-2": [
  "Steve Jordan",
  "ds",
  "US"
 ],
 "will-lee": [
  "Will Lee",
  "b",
  "US"
 ],
 "jeff-mironov": [
  "Jeff Mironov",
  "g",
  "US"
 ],
 "tom-kennedy": [
  "Tom Kennedy",
  "b",
  "US"
 ],
 "bob-mann": [
  "Bob Mann",
  "g",
  "US"
 ],
 "hiram-bullock": [
  "Hiram Bullock",
  "g, key",
  "US"
 ],
 "pat-metheny": [
  "Pat Metheny",
  "g, key, b",
  "US"
 ],
 "jeff-andrews": [
  "Jeff Andrews",
  "b",
  "US"
 ],
 "mark-oconnor": [
  "Mark O’Connor",
  "vln",
  "US"
 ],
 "adam-nussbaum": [
  "Adam Nussbaum",
  "ds, perc",
  "US"
 ],
 "joey-calderazzo": [
  "Joey Calderazzo",
  "p",
  "US"
 ],
 "judd-miller": [
  "Judd Miller",
  "key",
  "US"
 ],
 "jim-beard": [
  "Jim Beard",
  "key, p",
  "US"
 ],
 "victor-bailey": [
  "Victor Bailey",
  "b",
  "US"
 ],
 "jimmy-bralower": [
  "Jimmy Bralower",
  "drum machine",
  "US"
 ],
 "jon-herington": [
  "Jon Herington",
  "g",
  "US"
 ],
 "steve-berrios": [
  "Steve Berrios",
  "perc",
  "US"
 ],
 "milton-cardona": [
  "Milton Cardona",
  "perc",
  "PR"
 ],
 "jay-anderson": [
  "Jay Anderson",
  "b",
  "US"
 ],
 "randy-brecker": [
  "Randy Brecker",
  "tp, flh",
  "US"
 ],
 "vinnie-colaiuta": [
  "Vinnie Colaiuta",
  "ds",
  "US"
 ],
 "robben-ford": [
  "Robben Ford",
  "g",
  "US"
 ],
 "dean-parks": [
  "Dean Parks",
  "g",
  "US"
 ],
 "alan-pasqua": [
  "Alan Pasqua",
  "key",
  "US"
 ],
 "abraham-laboriel": [
  "Abraham Laboriel",
  "b",
  "US"
 ],
 "michael-formanek": [
  "Michael Formanek",
  "b",
  "US"
 ],
 "bob-mintzer": [
  "Bob Mintzer",
  "ts, bcl, ss",
  "US"
 ],
 "chris-walden": [
  "Chris Walden",
  "arr, cond, flh",
  "US"
 ],
 "martin-auer": [
  "Martin Auer",
  "tp",
  "DE"
 ],
 "rudiger-baldauf": [
  "Rüdiger Baldauf",
  "tp",
  "DE"
 ],
 "keith-copland": [
  "Keith Copland",
  "ds",
  ""
 ],
 "mathias-erlewein": [
  "Mathias Erlewein",
  "sax",
  ""
 ],
 "peter-feil": [
  "Peter Feil",
  "tb",
  "DE"
 ],
 "ludwig-gotz": [
  "Ludwig Götz",
  "tb",
  "DE"
 ],
 "klaus-graf": [
  "Klaus Graf",
  "sax",
  "DE"
 ],
 "andy-haderer": [
  "Andy Haderer",
  "tp",
  "DE"
 ],
 "achim-hartmann": [
  "Achim Hartmann",
  "tb",
  "DE"
 ],
 "ralf-hesse": [
  "Ralf Hesse",
  "tp",
  "DE"
 ],
 "guido-joris": [
  "Guido Jöris",
  "ds",
  "DE"
 ],
 "christian-von-kaphengst": [
  "Christian von Kaphengst",
  "b",
  "DE"
 ],
 "andreas-maile": [
  "Andreas Maile",
  "sax",
  "DE"
 ],
 "berthold-matschat": [
  "Berthold Matschat",
  "p, arr, harmonica",
  "DE"
 ],
 "bruno-muller": [
  "Bruno Müller",
  "g",
  "DE"
 ],
 "hubert-nuss": [
  "Hubert Nuss",
  "p",
  "DE"
 ],
 "ludwig-nuss": [
  "Ludwig Nuss",
  "tb",
  "DE"
 ],
 "peter-sagurna": [
  "Peter Sagurna",
  "sax",
  "DE"
 ],
 "thomas-vogel": [
  "Thomas Vogel",
  "tp",
  "DE"
 ],
 "peter-weniger": [
  "Peter Weniger",
  "sax, ss",
  "DE"
 ],
 "dieter-bilsheim": [
  "Dieter Bilsheim",
  "tp",
  ""
 ],
 "greg-bowen": [
  "Greg Bowen",
  "tp",
  "DE"
 ],
 "helmut-brandt": [
  "Helmut Brandt",
  "sax",
  "DE"
 ],
 "till-bronner": [
  "Till Brönner",
  "tp",
  "DE"
 ],
 "soren-fischer": [
  "Sören Fischer",
  "tb",
  "DE"
 ],
 "walter-gauchel": [
  "Walter Gauchel",
  "sax",
  "DE"
 ],
 "dan-gottshall": [
  "Dan Gottshall",
  "tb",
  "DE"
 ],
 "christian-grabandt": [
  "Christian Grabandt",
  "tp",
  "DE"
 ],
 "andreas-grossmann": [
  "Andreas Grossmann",
  "tb",
  ""
 ],
 "wolfgang-haffner": [
  "Wolfgang Haffner",
  "ds",
  "DE"
 ],
 "dave-king": [
  "Dave King",
  "b",
  "US"
 ],
 "klaus-marmulla": [
  "Klaus Marmulla",
  "sax",
  "DE"
 ],
 "gregoire-peters": [
  "Grégoire Peters",
  "sax",
  "DE"
 ],
 "vladislav-sendecki": [
  "Vladislav Sendecki",
  "key, p",
  "DE"
 ],
 "paul-shigihara": [
  "Paul Shigihara",
  "g",
  "DE"
 ],
 "james-genus": [
  "James Genus",
  "b",
  "US"
 ],
 "david-friesen": [
  "David Friesen",
  "b",
  "US"
 ],
 "anthony-cox": [
  "Anthony Cox",
  "b",
  "US"
 ],
 "bill-frisell": [
  "Bill Frisell",
  "g, banjo",
  "US"
 ],
 "jerry-granelli": [
  "Jerry Granelli",
  "ds",
  "CA"
 ],
 "denny-zeitlin": [
  "Denny Zeitlin",
  "p, ts",
  "US"
 ],
 "rudy-bird": [
  "Rudy Bird",
  "perc",
  ""
 ],
 "larry-goldings": [
  "Larry Goldings",
  "p, org",
  "US"
 ],
 "bill-stewart": [
  "Bill Stewart",
  "ds",
  "US"
 ],
 "james-taylor": [
  "James Taylor",
  "vo",
  "US"
 ],
 "hein-van-de-geyn": [
  "Hein van de Geyn",
  "b",
  "NL"
 ],
 "bert-joris": [
  "Bert Joris",
  "flh, tp",
  "BE"
 ],
 "joe-lovano": [
  "Joe Lovano",
  "ts, sax, arr",
  "US"
 ],
 "dre-pallemaerts": [
  "Dré Pallemaerts",
  "perc",
  "BE"
 ],
 "marc-johnson": [
  "Marc Johnson",
  "b",
  "US"
 ],
 "pheeroan-aklaff": [
  "Pheeroan akLaff",
  "ds",
  "US"
 ],
 "michel-petrucciani": [
  "Michel Petrucciani",
  "p",
  "FR"
 ],
 "tim-hagans": [
  "Tim Hagans",
  "tp",
  "US"
 ],
 "steve-swallow": [
  "Steve Swallow",
  "b",
  "US"
 ],
 "judi-silvano": [
  "Judi Silvano",
  "vo",
  "US"
 ],
 "scott-lee": [
  "Scott Lee",
  "b",
  "US"
 ],
 "joshua-redman": [
  "Joshua Redman",
  "ts",
  "US"
 ],
 "tom-harrell": [
  "Tom Harrell",
  "tp, brass",
  "US"
 ],
 "grover-washington-jr": [
  "Grover Washington, Jr.",
  "ss",
  "US"
 ],
 "gunther-schuller": [
  "Gunther Schuller",
  "arr, cond",
  "US"
 ],
 "ronald-e-carbone": [
  "Ronald E. Carbone",
  "vln",
  ""
 ],
 "mark-helias": [
  "Mark Helias",
  "b",
  "US"
 ],
 "charles-libove": [
  "Charles Libove",
  "vln",
  "US"
 ],
 "geoff-nuttall": [
  "Geoff Nuttall",
  "vln",
  "CA"
 ],
 "dick-oatts": [
  "Dick Oatts",
  "fl, ts",
  "US"
 ],
 "paul-peabody": [
  "Paul Peabody",
  "vln",
  "US"
 ],
 "cynthia-phelps": [
  "Cynthia Phelps",
  "vln",
  "US"
 ],
 "john-pintavalle": [
  "John Pintavalle",
  "vln",
  ""
 ],
 "ed-schuller": [
  "Ed Schuller",
  "b",
  "US"
 ],
 "george-schuller": [
  "George Schuller",
  "perc",
  "US"
 ],
 "louise-schulman": [
  "Louise Schulman",
  "vln",
  ""
 ],
 "fred-sherry": [
  "Fred Sherry",
  "cello",
  "US"
 ],
 "mark-orrin-shuman": [
  "Mark Orrin Shuman",
  "cello",
  "US"
 ],
 "joel-smirnoff": [
  "Joel Smirnoff",
  "vln",
  "US"
 ],
 "ronald-thomas": [
  "Ronald Thomas",
  "cello",
  "US"
 ],
 "mark-belair": [
  "Mark Belair",
  "perc",
  ""
 ],
 "rob-botti": [
  "Rob Botti",
  "cor anglais",
  "US"
 ],
 "james-chirillo": [
  "James Chirillo",
  "g",
  "US"
 ],
 "john-clark": [
  "John Clark",
  "frh",
  "US"
 ],
 "julie-landsman": [
  "Julie Landsman",
  "frh",
  "US"
 ],
 "jim-pugh": [
  "Jim Pugh",
  "tb",
  "US"
 ],
 "michael-rabinowitz": [
  "Michael Rabinowitz",
  "bassoon, bcl",
  "US"
 ],
 "charles-russo": [
  "Charles Russo",
  "cl, bcl, reeds",
  "US"
 ],
 "dennis-smylie": [
  "Dennis Smylie",
  "contrabass clarinet",
  ""
 ],
 "dave-taylor": [
  "Dave Taylor",
  "tb, brass",
  "US"
 ],
 "jack-walrath": [
  "Jack Walrath",
  "tp",
  "US"
 ],
 "toby-appel": [
  "Toby Appel",
  "vln",
  "US"
 ],
 "ray-gniewek": [
  "Ray Gniewek",
  "vln",
  "US"
 ],
 "tom-christensen": [
  "Tom Christensen",
  "oboe, ts, cor anglais",
  "US"
 ],
 "jon-clark": [
  "Jon Clark",
  "frh",
  "GB"
 ],
 "billy-drewes": [
  "Billy Drewes",
  "bcl, ts",
  "US"
 ],
 "mark-feldman": [
  "Mark Feldman",
  "vln",
  "US"
 ],
 "erik-friedlander": [
  "Erik Friedlander",
  "cello",
  "US"
 ],
 "lois-martin": [
  "Lois Martin",
  "vln",
  "US"
 ],
 "emily-mitchell": [
  "Emily Mitchell",
  "harp",
  "US"
 ],
 "ted-nash": [
  "Ted Nash",
  "cl, ts",
  "US"
 ],
 "sara-parkins": [
  "Sara Parkins",
  "vln",
  "US"
 ],
 "gonzalo-rubalcaba": [
  "Gonzalo Rubalcaba",
  "p",
  "CU"
 ],
 "lem-winchester": [
  "Lem Winchester",
  "vib",
  "US"
 ],
 "bill-elton": [
  "Bill Elton",
  "tb",
  "US"
 ],
 "joe-dukes": [
  "Joe Dukes",
  "perc",
  "US"
 ],
 "red-holloway": [
  "Red Holloway",
  "ts",
  "US"
 ],
 "arne-domnerus": [
  "Arne Domnérus",
  "reeds",
  "SE"
 ],
 "roman-dylag": [
  "Roman Dyląg",
  "b",
  "PL"
 ],
 "runo-ericksson": [
  "Runo Ericksson",
  "euphonium",
  "SE"
 ],
 "rune-falk": [
  "Rune Falk",
  "reeds",
  "SE"
 ],
 "egil-johansen": [
  "Egil Johansen",
  "ds",
  "SE"
 ],
 "bjarne-nerem": [
  "Bjarne Nerem",
  "ts",
  "NO"
 ],
 "karl-nystrom": [
  "Karl Nyström",
  "frh",
  "SE"
 ],
 "bengt-olsson": [
  "Bengt Olsson",
  "frh",
  "SE"
 ],
 "lars-sloglund": [
  "Lars Sloglund",
  "oboe",
  ""
 ],
 "bengt-arne-wallin": [
  "Bengt-Arne Wallin",
  "tp",
  "SE"
 ],
 "torsten-wennberg": [
  "Torsten Wennberg",
  "reeds",
  ""
 ],
 "eric-gale": [
  "Eric Gale",
  "g",
  "US"
 ],
 "james-tyrell": [
  "James Tyrell",
  "b",
  "US"
 ],
 "john-barnes": [
  "John Barnes",
  "key",
  "US"
 ],
 "michael-boddicker": [
  "Michael Boddicker",
  "key",
  "US"
 ],
 "dennis-budimir": [
  "Dennis Budimir",
  "g",
  "US"
 ],
 "james-gadson": [
  "James Gadson",
  "ds",
  "US"
 ],
 "bobby-lyle": [
  "Bobby Lyle",
  "key",
  "US"
 ],
 "ray-parker-jr": [
  "Ray Parker Jr.",
  "g",
  "US"
 ],
 "david-shields": [
  "David Shields",
  "b",
  "US"
 ],
 "maxine-waters": [
  "Maxine Waters",
  "vo",
  "US"
 ],
 "laymon-jackson": [
  "Laymon Jackson",
  "b",
  "US"
 ],
 "baby-face-willette": [
  "Baby Face Willette",
  "org",
  "US"
 ],
 "ben-dixon": [
  "Ben Dixon",
  "ds, perc",
  "US"
 ],
 "roy-montrell": [
  "Roy Montrell",
  "g",
  "US"
 ],
 "john-patton": [
  "John Patton",
  "org",
  "US"
 ],
 "cleopas-mopedido-morris": [
  "Cleopas \"Mopedido\" Morris",
  "perc",
  ""
 ],
 "ray-crawford": [
  "Ray Crawford",
  "g",
  "US"
 ],
 "bill-gardner": [
  "Bill Gardner",
  "org",
  ""
 ],
 "chuck-andrus": [
  "Chuck Andrus",
  "b",
  "US"
 ],
 "jim-chapin": [
  "Jim Chapin",
  "ds",
  "US"
 ],
 "don-stratton": [
  "Don Stratton",
  "tp",
  "US"
 ],
 "sonny-truitt": [
  "Sonny Truitt",
  "p",
  "US"
 ],
 "hal-stein": [
  "Hal Stein",
  "as",
  "US"
 ],
 "burgher-jones": [
  "Burgher Jones",
  "b",
  ""
 ],
 "frank-socolow": [
  "Frank Socolow",
  "ts",
  "US"
 ],
 "john-carisi": [
  "John Carisi",
  "tp, arr, cond",
  "US"
 ],
 "howard-collins": [
  "Howard Collins",
  "g",
  ""
 ],
 "tommy-kay": [
  "Tommy Kay",
  "g",
  "US"
 ],
 "jimmy-raney": [
  "Jimmy Raney",
  "g",
  "US"
 ],
 "mousey-alexander": [
  "Mousey Alexander",
  "ds",
  "US"
 ],
 "allen-hanlon": [
  "Allen Hanlon",
  "g",
  "US"
 ],
 "buddy-catlett": [
  "Buddy Catlett",
  "b",
  "US"
 ],
 "granville-roker": [
  "Granville Roker",
  "ds",
  ""
 ],
 "markie-markowitz": [
  "Markie Markowitz",
  "tp",
  ""
 ],
 "jimmy-maxwell": [
  "Jimmy Maxwell",
  "tp",
  "US"
 ],
 "pony-poindexter": [
  "Pony Poindexter",
  "as",
  "US"
 ],
 "leo-wright": [
  "Leo Wright",
  "as",
  "US"
 ],
 "gordon-beck": [
  "Gordon Beck",
  "p",
  "GB"
 ],
 "bob-paige": [
  "Bob Paige",
  "b",
  ""
 ],
 "george-taitt": [
  "George Taitt",
  "tp",
  ""
 ],
 "billy-smith": [
  "Billy Smith",
  "ts",
  "US"
 ],
 "danny-quebec-west": [
  "Danny Quebec West",
  "as",
  ""
 ],
 "gary-mapp": [
  "Gary Mapp",
  "b",
  "US"
 ],
 "frankie-dunlop": [
  "Frankie Dunlop",
  "ds",
  "US"
 ],
 "lloyd-trotman": [
  "Lloyd Trotman",
  "b",
  "US"
 ],
 "gilbert-bibi-rovere": [
  "Gilbert “Bibi” Rovère",
  "b",
  "FR"
 ],
 "claudine-barge": [
  "Claudine Barge",
  "vo",
  "FR"
 ],
 "jean-claude-briodin": [
  "Jean-Claude Briodin",
  "vo",
  "FR"
 ],
 "christiane-legrand": [
  "Christiane Legrand",
  "vo",
  "FR"
 ],
 "eddy-louiss": [
  "Eddy Louiss",
  "vo",
  "FR"
 ],
 "mimi-perrin": [
  "Mimi Perrin",
  "vo",
  "FR"
 ],
 "robert-smart": [
  "Robert Smart",
  "vo",
  ""
 ],
 "ward-swingle": [
  "Ward Swingle",
  "vo",
  "US"
 ],
 "rudy-collins": [
  "Rudy Collins",
  "ds",
  "US"
 ],
 "chris-white": [
  "Chris White",
  "b",
  "US"
 ],
 "allan-goldberg": [
  "Allan Goldberg",
  "vln",
  "IT"
 ],
 "aaron-juvelier": [
  "Aaron Juvelier",
  "cello",
  ""
 ],
 "spencer-sinatra": [
  "Spencer Sinatra",
  "woodwind",
  ""
 ],
 "joseph-tekula": [
  "Joseph Tekula",
  "cello",
  ""
 ],
 "monica-zetterlund": [
  "Monica Zetterlund",
  "vo",
  "SE"
 ],
 "willie-bobo": [
  "Willie Bobo",
  "ds, perc",
  "US"
 ],
 "osvaldo-martinez": [
  "Osvaldo Martinez",
  "perc",
  ""
 ],
 "peter-phillips": [
  "Peter Phillips",
  "tb",
  "US"
 ],
 "billy-butler": [
  "Billy Butler",
  "g",
  "US"
 ],
 "george-devens": [
  "George Devens",
  "vib, perc",
  "US"
 ],
 "jerry-jemmott": [
  "Jerry Jemmott",
  "b",
  "US"
 ],
 "buck-clarke": [
  "Buck Clarke",
  "perc",
  "US"
 ],
 "patrick-gleeson": [
  "Patrick Gleeson",
  "key",
  "US"
 ],
 "stanley-turrentine": [
  "Stanley Turrentine",
  "ts",
  "US"
 ],
 "mike-clark": [
  "Mike Clark",
  "ds",
  "US"
 ],
 "steve-davis": [
  "Steve Davis",
  "b",
  "US"
 ],
 "johnny-pacheco": [
  "Johnny Pacheco",
  "perc",
  "DO"
 ],
 "robert-northern": [
  "Robert Northern",
  "frh",
  "US"
 ],
 "calvin-hill": [
  "Calvin Hill",
  "b, perc, reeds",
  ""
 ],
 "cecil-bridgewater": [
  "Cecil Bridgewater",
  "tp",
  "US"
 ],
 "jon-faddis": [
  "Jon Faddis",
  "tp, flh",
  "US"
 ],
 "bob-stewart": [
  "Bob Stewart",
  "tuba",
  "US"
 ],
 "william-warnick-iii": [
  "William Warnick III",
  "frh",
  ""
 ],
 "william-s-fischer": [
  "William S. Fischer",
  "cond",
  "US"
 ],
 "marie-hence": [
  "Marie Hence",
  "vln",
  ""
 ],
 "ronald-lipscomb": [
  "Ronald Lipscomb",
  "cello",
  ""
 ],
 "kermit-moore": [
  "Kermit Moore",
  "cello",
  "US"
 ],
 "harry-smyles": [
  "Harry Smyles",
  "oboe",
  "US"
 ],
 "horace-arnold": [
  "Horace Arnold",
  "ds",
  "US"
 ],
 "barry-altschul": [
  "Barry Altschul",
  "ds, perc",
  "US"
 ],
 "bill-connors": [
  "Bill Connors",
  "g",
  "US"
 ],
 "al-di-meola": [
  "Al Di Meola",
  "g",
  "US"
 ],
 "bill-goodwin": [
  "Bill Goodwin",
  "ds",
  "US"
 ],
 "danny-johnson": [
  "Danny Johnson",
  "perc",
  "US"
 ],
 "mladen-gutesha": [
  "Mladen Gutesha",
  "cond",
  ""
 ],
 "wade-marcus": [
  "Wade Marcus",
  "arr, cond",
  "US"
 ],
 "maurice-spears": [
  "Maurice Spears",
  "tb",
  "US"
 ],
 "fred-jackson-jr": [
  "Fred Jackson Jr.",
  "fl",
  "US"
 ],
 "lanny-morgan": [
  "Lanny Morgan",
  "as, sax",
  "US"
 ],
 "jack-nimitz": [
  "Jack Nimitz",
  "bs, fl",
  "US"
 ],
 "rob-barnes": [
  "Rob Barnes",
  "vo",
  ""
 ],
 "bobby-clay": [
  "Bobby Clay",
  "vo",
  ""
 ],
 "fred-gripper": [
  "Fred Gripper",
  "vo",
  ""
 ],
 "fred-hardy": [
  "Fred Hardy",
  "vo",
  ""
 ],
 "peter-oliver-norman": [
  "Peter Oliver-Norman",
  "vo",
  ""
 ],
 "lee-c-thomas": [
  "Lee C. Thomas",
  "vo",
  ""
 ],
 "ladji-camara": [
  "Ladji Camara",
  "perc",
  ""
 ],
 "babatunde-olatunji": [
  "Babatunde Olatunji",
  "perc, djembe, shekere",
  "NG"
 ],
 "larry-schneider": [
  "Larry Schneider",
  "ts",
  "US"
 ],
 "omar-clay": [
  "Omar Clay",
  "perc",
  "US"
 ],
 "roger-humphries": [
  "Roger Humphries",
  "perc",
  "US"
 ],
 "ronnie-cuber": [
  "Ronnie Cuber",
  "bs",
  "US"
 ],
 "jimmy-greene": [
  "Jimmy Greene",
  "sax",
  "US"
 ],
 "ryan-kisor": [
  "Ryan Kisor",
  "tp, flh",
  "US"
 ],
 "john-webber": [
  "John Webber",
  "b",
  "US"
 ],
 "louis-smith": [
  "Louis Smith",
  "tp",
  "US"
 ],
 "nigel-kennedy": [
  "Nigel Kennedy",
  "vln, cond, arr",
  "GB"
 ],
 "michal-baranski": [
  "Michał Barański",
  "b",
  "PL"
 ],
 "chris-amberger": [
  "Chris Amberger",
  "b",
  ""
 ],
 "lee-abrams": [
  "Lee Abrams",
  "ds",
  "US"
 ],
 "ole-hansen": [
  "Ole Hansen",
  "tb",
  ""
 ],
 "wilbur-little": [
  "Wilbur Little",
  "b",
  "US"
 ],
 "frank-haynes": [
  "Frank Haynes",
  "ts",
  "US"
 ],
 "jimmie-smith": [
  "Jimmie Smith",
  "ds",
  "US"
 ],
 "buddy-bregman": [
  "Buddy Bregman",
  "cond, arr",
  "US"
 ],
 "israel-crosby": [
  "Israel Crosby",
  "b",
  "US"
 ],
 "ahmad-jamal": [
  "Ahmad Jamal",
  "p, arr",
  "US"
 ],
 "vernell-fournier": [
  "Vernell Fournier",
  "ds",
  "US"
 ],
 "eddie-calhoun": [
  "Eddie Calhoun",
  "b",
  "US"
 ],
 "richard-evans": [
  "Richard Evans",
  "b, cond, arr",
  "US"
 ],
 "chuck-lampkin": [
  "Chuck Lampkin",
  "ds",
  ""
 ],
 "joe-kennedy": [
  "Joe Kennedy",
  "arr",
  "US"
 ],
 "frank-grant": [
  "Frank Grant",
  "ds",
  ""
 ],
 "denis-charles": [
  "Denis Charles",
  "ds",
  "VI"
 ],
 "buell-neidlinger": [
  "Buell Neidlinger",
  "b",
  "US"
 ],
 "cecil-taylor": [
  "Cecil Taylor",
  "p, bell",
  "US"
 ],
 "jimmy-lyons": [
  "Jimmy Lyons",
  "as",
  "US"
 ],
 "andrew-cyrille": [
  "Andrew Cyrille",
  "ds, perc",
  "US"
 ],
 "eddie-gale": [
  "Eddie Gale",
  "tp",
  "US"
 ],
 "sam-rivers": [
  "Sam Rivers",
  "ts, sax, ss",
  "US"
 ],
 "steve-lacy": [
  "Steve Lacy",
  "sax, ss, reeds",
  "US"
 ],
 "steve-lacey": [
  "Steve Lacey",
  "ss",
  "US"
 ],
 "friedrich-gulda": [
  "Friedrich Gulda",
  "p, ep, whistle",
  "AT"
 ],
 "ursula-anders": [
  "Ursula Anders",
  "ds",
  ""
 ],
 "james-slaughter": [
  "James Slaughter",
  "perc",
  ""
 ],
 "nadi-qamar": [
  "Nadi Qamar",
  "p, perc",
  "US"
 ],
 "renaud-simmons": [
  "Renaud Simmons",
  "perc",
  ""
 ],
 "carlos-garnett": [
  "Carlos Garnett",
  "ts",
  "US"
 ],
 "benjamin-franklin-carter": [
  "Benjamin Franklin Carter",
  "vo",
  ""
 ],
 "antenett-goodman-ray": [
  "Antenett Goodman Ray",
  "vo",
  ""
 ],
 "joan-marie-johnson": [
  "Joan Marie Johnson",
  "vo",
  ""
 ],
 "lareine-lamar": [
  "LaReine LaMar",
  "vo",
  ""
 ],
 "lawrence-marshall": [
  "Lawrence Marshall",
  "vo",
  ""
 ],
 "gail-nelson": [
  "Gail Nelson",
  "vo",
  "US"
 ],
 "ron-steward": [
  "Ron Steward",
  "vo",
  ""
 ],
 "art-lewis": [
  "Art Lewis",
  "ds",
  "US"
 ],
 "robin-kenyatta": [
  "Robin Kenyatta",
  "as",
  "US"
 ],
 "leroy-williams": [
  "Leroy Williams",
  "ds, steelpan",
  "US"
 ],
 "harold-vick": [
  "Harold Vick",
  "ts, sax",
  "US"
 ],
 "victor-pantoja": [
  "Victor Pantoja",
  "perc",
  "US"
 ],
 "thomas-howard": [
  "Thomas Howard",
  "b",
  ""
 ],
 "al-gafa": [
  "Al Gafa",
  "g",
  "US"
 ],
 "bebeto-jose-souza": [
  "Bebeto José Souza",
  "b",
  ""
 ],
 "jim-bossy": [
  "Jim Bossy",
  "tp",
  ""
 ],
 "al-gibbons": [
  "Al Gibbons",
  "as",
  ""
 ],
 "kenny-rupp": [
  "Kenny Rupp",
  "tb, sax",
  "US"
 ],
 "lew-tabackin": [
  "Lew Tabackin",
  "ts",
  "US"
 ],
 "ike-quebec": [
  "Ike Quebec",
  "ts",
  "US"
 ],
 "elaine-leighton": [
  "Elaine Leighton",
  "ds",
  "US"
 ],
 "gosta-theselius": [
  "Gösta Theselius",
  "ts",
  "SE"
 ],
 "simon-brehm": [
  "Simon Brehm",
  "b",
  "SE"
 ],
 "jerry-good": [
  "Jerry Good",
  "b",
  ""
 ],
 "al-randall": [
  "Al Randall",
  "ds",
  ""
 ],
 "howard-rumsey": [
  "Howard Rumsey",
  "b",
  "US"
 ],
 "june-christy": [
  "June Christy",
  "vo",
  "US"
 ],
 "chuck-thompson": [
  "Chuck Thompson",
  "ds",
  "US"
 ],
 "jerry-segal": [
  "Jerry Segal",
  "ds",
  "US"
 ],
 "donald-duck-bailey": [
  "Donald “Duck” Bailey",
  "ds",
  "US"
 ],
 "henry-franklin": [
  "Henry Franklin",
  "b",
  "US"
 ],
 "peter-king": [
  "Peter King",
  "as",
  "GB"
 ],
 "arthur-adams": [
  "Arthur Adams",
  "g",
  "US"
 ],
 "allen-de-rienzo": [
  "Allen De Rienzo",
  "tp",
  ""
 ],
 "carol-kaye": [
  "Carol Kaye",
  "b",
  "US"
 ],
 "jackie-kelso": [
  "Jackie Kelso",
  "woodwind",
  "US"
 ],
 "jay-migliori": [
  "Jay Migliori",
  "woodwind",
  "US"
 ],
 "spider-webb": [
  "Spider Webb",
  "ds",
  "US"
 ],
 "bobby-thompson": [
  "Bobby Thompson",
  "ds",
  ""
 ],
 "rudy-stevenson": [
  "Rudy Stevenson",
  "g",
  "US"
 ],
 "ray-mantilla": [
  "Ray Mantilla",
  "perc",
  "US"
 ],
 "abbey-lincoln": [
  "Abbey Lincoln",
  "vo, arr",
  "US"
 ],
 "eric-dixon": [
  "Eric Dixon",
  "ts, sax, fl",
  "US"
 ],
 "calo-scott": [
  "Calo Scott",
  "cello",
  "US"
 ],
 "elaine-waldron": [
  "Elaine Waldron",
  "vo",
  ""
 ],
 "al-dreares": [
  "Al Dreares",
  "ds, perc",
  "US"
 ],
 "nathan-davis": [
  "Nathan Davis",
  "ts",
  "US"
 ],
 "makaya-ntshoko": [
  "Makaya Ntshoko",
  "ds",
  "ZA"
 ],
 "charly-campbell": [
  "Charly Campbell",
  "perc",
  ""
 ],
 "fred-braceful": [
  "Fred Braceful",
  "ds",
  "US"
 ],
 "isla-eckinger": [
  "Isla Eckinger",
  "b",
  "CH"
 ],
 "jimmy-jackson": [
  "Jimmy Jackson",
  "org",
  "US"
 ],
 "eberhard-weber": [
  "Eberhard Weber",
  "b",
  "DE"
 ],
 "paul-bley": [
  "Paul Bley",
  "p, ep, key",
  "CA"
 ],
 "mark-levinson": [
  "Mark Levinson",
  "b",
  ""
 ],
 "bruce-ditmas": [
  "Bruce Ditmas",
  "ds, perc",
  "US"
 ],
 "geordie-mcdonald": [
  "Geordie McDonald",
  "perc",
  "CA"
 ],
 "norman-bates": [
  "Norman Bates",
  "b",
  "US"
 ],
 "joe-dodge": [
  "Joe Dodge",
  "ds",
  "US"
 ],
 "bill-smith": [
  "Bill Smith",
  "cl",
  "US"
 ],
 "carmen-mcrae": [
  "Carmen McRae",
  "vo",
  "US"
 ],
 "tony-bennett": [
  "Tony Bennett",
  "vo",
  "US"
 ],
 "palghat-raghu": [
  "Palghat Raghu",
  "mridangam",
  "IN"
 ],
 "steve-addiss": [
  "Steve Addiss",
  "g, vo",
  ""
 ],
 "bill-crofut": [
  "Bill Crofut",
  "vo, banjo",
  ""
 ],
 "darius-brubeck": [
  "Darius Brubeck",
  "key, ep, p",
  "US"
 ],
 "jimmy-rushing": [
  "Jimmy Rushing",
  "vo",
  "US"
 ],
 "chris-brubeck": [
  "Chris Brubeck",
  "b, tb, ep",
  "US"
 ],
 "jim-cathcart": [
  "Jim Cathcart",
  "org, tp, vo",
  "US"
 ],
 "peter-ruth": [
  "Peter Ruth",
  "fl, vo, harmonica",
  "US"
 ],
 "chris-brown": [
  "Chris Brown",
  "b, vo",
  ""
 ],
 "stephan-dudash": [
  "Stephan Dudash",
  "vo, strings",
  ""
 ],
 "david-mason": [
  "David Mason",
  "vo, strings",
  ""
 ],
 "erich-kunzel": [
  "Erich Kunzel",
  "cond",
  "US"
 ],
 "peter-bonisteel": [
  "Peter Bonisteel",
  "perc",
  ""
 ],
 "lowell-thompson": [
  "Lowell Thompson",
  "perc",
  "US"
 ],
 "charlene-peterson": [
  "Charlene Peterson",
  "vo",
  ""
 ],
 "dan-brubeck": [
  "Dan Brubeck",
  "ds",
  "US"
 ],
 "stephen-dudash": [
  "Stephen Dudash",
  "vln",
  "US"
 ],
 "dave-mason": [
  "Dave Mason",
  "g",
  "GB"
 ],
 "richie-morales": [
  "Richie Morales",
  "ds",
  "US"
 ],
 "dave-powell": [
  "Dave Powell",
  "b",
  ""
 ],
 "dennis-russell-davies": [
  "Dennis Russell Davies",
  "cond",
  "US"
 ],
 "phyllis-bryn-julson": [
  "Phyllis Bryn-Julson",
  "vo",
  "US"
 ],
 "jake-gardner": [
  "Jake Gardner",
  "vo",
  ""
 ],
 "john-stephens": [
  "John Stephens",
  "vo",
  "US"
 ],
 "gene-tucker": [
  "Gene Tucker",
  "vo",
  ""
 ],
 "randy-jones": [
  "Randy Jones",
  "ds",
  "US"
 ],
 "bobby-militello": [
  "Bobby Militello",
  "fl, sax",
  "US"
 ],
 "matt-brubeck": [
  "Matt Brubeck",
  "cello",
  "US"
 ],
 "erroll-garner": [
  "Erroll Garner",
  "p",
  "US"
 ],
 "louis-singer": [
  "Louis Singer",
  "ds",
  ""
 ],
 "leonard-gaskin": [
  "Leonard Gaskin",
  "b",
  "US"
 ],
 "charlie-smith": [
  "Charlie Smith",
  "ds",
  "US"
 ],
 "harold-wing": [
  "Harold Wing",
  "ds",
  "US"
 ],
 "doc-west": [
  "‘Doc’ West",
  "ds",
  "US"
 ],
 "sir-jonathan-gasser": [
  "Sir Jonathan Gasser",
  "g",
  ""
 ],
 "eddie-jones": [
  "Eddie Jones",
  "b",
  "US"
 ],
 "matty-dice": [
  "Matty Dice",
  "tp",
  ""
 ],
 "joe-wilder": [
  "Joe Wilder",
  "tp",
  "US"
 ],
 "bob-ashton": [
  "Bob Ashton",
  "woodwind, reeds",
  ""
 ],
 "eddie-barefield": [
  "Eddie Barefield",
  "as",
  "US"
 ],
 "doc-cheatham": [
  "Doc Cheatham",
  "tp",
  "US"
 ],
 "william-bill-pemberton": [
  "William 'Bill' Pemberton",
  "b",
  "US"
 ],
 "dick-vance": [
  "Dick Vance",
  "tp",
  "US"
 ],
 "carrie-smith": [
  "Carrie Smith",
  "vo",
  "US"
 ],
 "bobby-rosengarden": [
  "Bobby Rosengarden",
  "ds",
  "US"
 ],
 "earl-coleman": [
  "Earl Coleman",
  "vo",
  "US"
 ],
 "vinnie-bell": [
  "Vinnie Bell",
  "g",
  "US"
 ],
 "candido": [
  "Candido",
  "perc",
  "US"
 ],
 "lionel-hampton": [
  "Lionel Hampton",
  "vib, vo",
  "US"
 ],
 "johnny-gertze": [
  "Johnny Gertze",
  "b",
  ""
 ],
 "abdullah-ibrahim": [
  "Abdullah Ibrahim",
  "p, fl, vo",
  "ZA"
 ],
 "nelson-magwaza": [
  "Nelson Magwaza",
  "ds, perc",
  "ZA"
 ],
 "victor-ntoni": [
  "Victor Ntoni",
  "b",
  "ZA"
 ],
 "kippie-moeketsi": [
  "Kippie Moeketsi",
  "as",
  "ZA"
 ],
 "allan-duma-kwela": [
  "Allan Duma Kwela",
  "g",
  "ZA"
 ],
 "basil-coetzee": [
  "Basil Coetzee",
  "ts, fl, vo",
  "ZA"
 ],
 "morris-goldberg": [
  "Morris Goldberg",
  "as",
  "US"
 ],
 "robbie-jansen": [
  "Robbie Jansen",
  "as, fl, vo",
  "ZA"
 ],
 "paul-michaels": [
  "Paul Michaels",
  "b",
  ""
 ],
 "monty-weber": [
  "Monty Weber",
  "perc",
  ""
 ],
 "roland-alexander": [
  "Roland Alexander",
  "ts, harmonium",
  "US"
 ],
 "hamiet-bluiett": [
  "Hamiet Bluiett",
  "bs, woodwind",
  "US"
 ],
 "john-stubblefield": [
  "John Stubblefield",
  "ts",
  "US"
 ],
 "charles-sullivan": [
  "Charles Sullivan",
  "tp",
  "US"
 ],
 "lionel-beukes": [
  "Lionel Beukes",
  "b",
  ""
 ],
 "arthur-jacobs": [
  "Arthur Jacobs",
  "ts, vo",
  ""
 ],
 "nazier-kapdi": [
  "Nazier Kapdi",
  "perc",
  ""
 ],
 "thornel-schwartz": [
  "Thornel Schwartz",
  "g",
  "US"
 ],
 "bazeley-e-perry": [
  "Bazeley E. Perry",
  "ds",
  "US"
 ],
 "eddie-mcfadden": [
  "Eddie McFadden",
  "g",
  "US"
 ],
 "eric-mcfadden": [
  "Eric McFadden",
  "g",
  "US"
 ],
 "percy-france": [
  "Percy France",
  "ts",
  ""
 ],
 "quentin-warren": [
  "Quentin Warren",
  "g",
  "US"
 ],
 "bill-leslie": [
  "Bill Leslie",
  "ts",
  ""
 ],
 "wilson-moorman-iii": [
  "Wilson Moorman III",
  "ds",
  ""
 ],
 "herbert-morgan": [
  "Herbert Morgan",
  "ts",
  "US"
 ],
 "jerry-thomas": [
  "Jerry Thomas",
  "ds",
  ""
 ],
 "stacey-edwards": [
  "Stacey Edwards",
  "perc",
  ""
 ],
 "eddie-gladden": [
  "Eddie Gladden",
  "ds",
  "US"
 ],
 "tyrone-washington": [
  "Tyrone Washington",
  "ts",
  "US"
 ],
 "hank-white": [
  "Hank White",
  "flh",
  ""
 ],
 "eddie-wright": [
  "Eddie Wright",
  "g",
  ""
 ],
 "althea-young": [
  "Althea Young",
  "vo",
  ""
 ],
 "byard-lancaster": [
  "Byard Lancaster",
  "as, fl, woodwind",
  "US"
 ],
 "rob-gottfried": [
  "Rob Gottfried",
  "perc, chimes",
  "US"
 ],
 "fernando-saunders": [
  "Fernando Saunders",
  "b",
  "US"
 ],
 "sandy-torano": [
  "Sandy Torano",
  "g",
  "US"
 ],
 "linda-tequila-logan": [
  "Linda \"Tequila\" Logan",
  "vo",
  ""
 ],
 "julius-brockington": [
  "Julius Brockington",
  "arr",
  ""
 ],
 "jim-allington": [
  "Jim Allington",
  "ds",
  "US"
 ],
 "clifford-brown-2": [
  "Clifford Brown",
  "perc",
  "US"
 ],
 "ray-carter": [
  "Ray Carter",
  "tp",
  "US"
 ],
 "david-eubanks": [
  "David Eubanks",
  "b",
  ""
 ],
 "al-lockett": [
  "Al Lockett",
  "fl, sax",
  "US"
 ],
 "brian-macdonald": [
  "Brian MacDonald",
  "g, vo, perc",
  "US"
 ],
 "nauj-maciel": [
  "Nauj Maciel",
  "g",
  "US"
 ],
 "gene-patricella": [
  "Gene Patricella",
  "g",
  "US"
 ],
 "barrett-young": [
  "Barrett Young",
  "perc",
  "US"
 ],
 "debbie-ford": [
  "Debbie Ford",
  "vo",
  "US"
 ],
 "ralph-burns": [
  "Ralph Burns",
  "vib",
  "US"
 ],
 "skeeter-best": [
  "Skeeter Best",
  "g",
  "US"
 ],
 "ronnie-peters": [
  "Ronnie Peters",
  "as",
  ""
 ],
 "freddy-strong": [
  "Freddy Strong",
  "vo",
  ""
 ],
 "ray-charles": [
  "Ray Charles",
  "p, as, vo",
  "US"
 ],
 "al-brown": [
  "Al Brown",
  "vln",
  ""
 ],
 "harold-coletta": [
  "Harold Coletta",
  "vln",
  ""
 ],
 "alex-cores": [
  "Alex Cores",
  "vln",
  ""
 ],
 "burton-fisch": [
  "Burton Fisch",
  "vln",
  "US"
 ],
 "paul-gershman": [
  "Paul Gershman",
  "vln",
  "US"
 ],
 "don-hammond": [
  "Don Hammond",
  "fl",
  "US"
 ],
 "julius-held": [
  "Julius Held",
  "vln",
  ""
 ],
 "leo-kahn": [
  "Leo Kahn",
  "vln",
  "US"
 ],
 "harry-katzman": [
  "Harry Katzman",
  "vln",
  ""
 ],
 "david-mankovitz": [
  "David Mankovitz",
  "vln",
  ""
 ],
 "david-nadien": [
  "David Nadien",
  "vln",
  "US"
 ],
 "leonard-posner": [
  "Leonard Posner",
  "vln",
  "US"
 ],
 "harvey-shapiro": [
  "Harvey Shapiro",
  "cello",
  "US"
 ],
 "maurice-brown": [
  "Maurice Brown",
  "cello",
  ""
 ],
 "sol-shapiro": [
  "Sol Shapiro",
  "vln",
  ""
 ],
 "wally-richardson": [
  "Wally Richardson",
  "g",
  "US"
 ],
 "eileen-gilbert": [
  "Eileen Gilbert",
  "vo",
  ""
 ],
 "gene-mcdaniels": [
  "Gene McDaniels",
  "vo",
  "US"
 ],
 "christine-spencer": [
  "Christine Spencer",
  "vo",
  ""
 ],
 "maeretha-stewart": [
  "Maeretha Stewart",
  "vo",
  "US"
 ],
 "hilda-harris": [
  "Hilda Harris",
  "vo",
  "US"
 ],
 "albertine-m-robinson": [
  "Albertine M. Robinson",
  "vo",
  ""
 ],
 "todd-cochran": [
  "Todd Cochran",
  "p",
  "US"
 ],
 "william-henderson": [
  "William Henderson",
  "ep, p",
  ""
 ],
 "delbert-hill": [
  "Delbert Hill",
  "reeds",
  ""
 ],
 "stix-hooper": [
  "Stix Hooper",
  "ds",
  "US"
 ],
 "charles-owens": [
  "Charles Owens",
  "reeds",
  "US"
 ],
 "herman-riley": [
  "Herman Riley",
  "reeds",
  "US"
 ],
 "louis-spears": [
  "Louis Spears",
  "tb",
  ""
 ],
 "woody-theus": [
  "Woody Theus",
  "ds",
  ""
 ],
 "james-leary-iii": [
  "James Leary III",
  "b",
  ""
 ],
 "joe-sample": [
  "Joe Sample",
  "p, ep",
  "US"
 ],
 "john-williams-2": [
  "John Williams",
  "b",
  "US"
 ],
 "seymour-barab": [
  "Seymour Barab",
  "cello",
  "US"
 ],
 "seymour-berman": [
  "Seymour Berman",
  "vln",
  "US"
 ],
 "john-leone": [
  "John Leone",
  "bassoon",
  "US"
 ],
 "aaron-rosand": [
  "Aaron Rosand",
  "vln",
  "US"
 ],
 "daniel-trimboli": [
  "Daniel Trimboli",
  "fl",
  ""
 ],
 "hotep-cecil-barnard": [
  "Hotep Cecil Barnard",
  "p",
  "ZA"
 ],
 "larry-hancock": [
  "Larry Hancock",
  "ds, perc",
  ""
 ],
 "manny-boyd": [
  "Manny Boyd",
  "sax, fl, woodwind",
  ""
 ],
 "kenneth-nash": [
  "Kenneth Nash",
  "perc",
  ""
 ],
 "bobbye-hall": [
  "Bobbye Hall",
  "perc",
  "US"
 ],
 "jerry-peters": [
  "Jerry Peters",
  "ep",
  "US"
 ],
 "john-rowin": [
  "John Rowin",
  "g",
  ""
 ],
 "dale-oehler": [
  "Dale Oehler",
  "arr",
  "US"
 ],
 "fred-jackson": [
  "Fred Jackson",
  "fl, ts",
  "US"
 ],
 "bobby-matos": [
  "Bobby Matos",
  "perc",
  "US"
 ],
 "larry-nash": [
  "Larry Nash",
  "ep, p",
  "US"
 ],
 "johnny-palomo": [
  "Johnny Palomo",
  "perc",
  ""
 ],
 "eddie-cano": [
  "Eddie Cano",
  "p",
  "US"
 ],
 "david-troncoso": [
  "David Troncoso",
  "b",
  "US"
 ],
 "james-leary": [
  "James Leary",
  "b",
  "US"
 ],
 "james-clay": [
  "James Clay",
  "fl, ts",
  "US"
 ],
 "melvin-rhyne": [
  "Melvin Rhyne",
  "org",
  "US"
 ],
 "mac-ceppos": [
  "Mac Ceppos",
  "vln",
  ""
 ],
 "dick-hyman": [
  "Dick Hyman",
  "p, arr, cond",
  "US"
 ],
 "raoul-polikian": [
  "Raoul Polikian",
  "vln",
  ""
 ],
 "sam-rand": [
  "Sam Rand",
  "vln",
  ""
 ],
 "margaret-ross": [
  "Margaret Ross",
  "harp",
  "US"
 ],
 "sylvan-shulman": [
  "Sylvan Shulman",
  "vln",
  "US"
 ],
 "johnny-pate": [
  "Johnny Pate",
  "arr, cond",
  "US"
 ],
 "quentin-jackson": [
  "Quentin Jackson",
  "tb",
  "US"
 ],
 "bobby-scott": [
  "Bobby Scott",
  "p",
  "US"
 ],
 "helcio-milito": [
  "Hélcio Milito",
  "ds",
  "BR"
 ],
 "pim-jacobs": [
  "Pim Jacobs",
  "p",
  "NL"
 ],
 "ruud-jacobs": [
  "Ruud Jacobs",
  "b",
  "NL"
 ],
 "emanuel-green": [
  "Emanuel Green",
  "vln",
  "US"
 ],
 "dick-hixson": [
  "Dick Hixson",
  "tb",
  "US"
 ],
 "mel-davis": [
  "Mel Davis",
  "tp",
  "US"
 ],
 "stan-webb": [
  "Stan Webb",
  "cl, sax",
  "US"
 ],
 "al-casamenti": [
  "Al Casamenti",
  "g",
  ""
 ],
 "wally-kane": [
  "Wally Kane",
  "bassoon, fl, sax",
  "US"
 ],
 "willie-dixon": [
  "Willie Dixon",
  "b",
  "US"
 ],
 "sam-lazar": [
  "Sam Lazar",
  "org",
  ""
 ],
 "chauncey-williams": [
  "Chauncey Williams",
  "ds",
  ""
 ],
 "billy-gardner": [
  "Billy Gardner",
  "p",
  "US"
 ],
 "garvin-masseaux": [
  "Garvin Masseaux",
  "perc, shekere",
  ""
 ],
 "johnny-acea": [
  "Johnny Acea",
  "p",
  "US"
 ],
 "joseph-armstrong": [
  "Joseph Armstrong",
  "perc",
  "US"
 ],
 "claude-bartee": [
  "Claude Bartee",
  "ts",
  ""
 ],
 "willie-bivens": [
  "Willie Bivens",
  "vib",
  "US"
 ],
 "ronnie-foster": [
  "Ronnie Foster",
  "org",
  "US"
 ],
 "david-matthews": [
  "David Matthews",
  "arr",
  "US"
 ],
 "jorge-dalto": [
  "Jorge Dalto",
  "key",
  "AR"
 ],
 "gary-king": [
  "Gary King",
  "b",
  "US"
 ],
 "jack-wilkins": [
  "Jack Wilkins",
  "g",
  "US"
 ],
 "steve-laspina": [
  "Steve LaSpina",
  "b",
  "US"
 ],
 "akira-tanaka": [
  "Akira Tanaka",
  "ds",
  ""
 ],
 "ben-aronov": [
  "Ben Aronov",
  "p",
  "US"
 ],
 "malcolm-cecil": [
  "Malcolm Cecil",
  "b",
  "GB"
 ],
 "george-shearing": [
  "George Shearing",
  "p",
  "GB"
 ],
 "terry-clarke": [
  "Terry Clarke",
  "ds",
  "CA"
 ],
 "rasmus-lee": [
  "Rasmus Lee",
  "ts",
  ""
 ],
 "danny-gottlieb": [
  "Danny Gottlieb",
  "ds, perc",
  "US"
 ],
 "lyle-mays": [
  "Lyle Mays",
  "p, org, key",
  "US"
 ],
 "jerry-goldsmith": [
  "Jerry Goldsmith",
  "cond",
  "US"
 ],
 "hank-dutt": [
  "Hank Dutt",
  "vln",
  "US"
 ],
 "david-harrington": [
  "David Harrington",
  "vln",
  "US"
 ],
 "joan-jeanrenaud": [
  "Joan Jeanrenaud",
  "cello",
  "US"
 ],
 "john-sherba": [
  "John Sherba",
  "vln",
  "US"
 ],
 "mike-townend": [
  "Mike Townend",
  "arr",
  ""
 ],
 "jeremy-lubbock": [
  "Jeremy Lubbock",
  "cond",
  "GB"
 ],
 "armando-marcal": [
  "Armando Marçal",
  "perc",
  "BR"
 ],
 "steve-ferrone": [
  "Steve Ferrone",
  "ds",
  "GB"
 ],
 "mark-ledford": [
  "Mark Ledford",
  "vo",
  "US"
 ],
 "steve-rodby": [
  "Steve Rodby",
  "b",
  "US"
 ],
 "paul-wertico": [
  "Paul Wertico",
  "ds",
  "US"
 ],
 "sammy-merendino": [
  "Sammy Merendino",
  "ds",
  "US"
 ],
 "andy-findon": [
  "Andy Findon",
  "fl",
  "GB"
 ],
 "dave-bargeron": [
  "Dave Bargeron",
  "tb, tuba, brass",
  "US"
 ],
 "anthony-jackson": [
  "Anthony Jackson",
  "b",
  "US"
 ],
 "tom-bones-malone": [
  "Tom “Bones” Malone",
  "tb, fl, sax",
  "US"
 ],
 "mike-metheny": [
  "Mike Metheny",
  "flh, tp",
  "US"
 ],
 "michael-philip-mossman": [
  "Michael Philip Mossman",
  "flh, tp",
  "US"
 ],
 "skaila-kanga": [
  "Skaila Kanga",
  "harp",
  "IN"
 ],
 "brian-odgers": [
  "Brian Odgers",
  "b",
  "GB"
 ],
 "mahalakshmi": [
  "Mahalakshmi",
  "tanpura",
  ""
 ],
 "badal-roy": [
  "Badal Roy",
  "perc",
  "BD"
 ],
 "doug-rauch": [
  "Doug Rauch",
  "b",
  "US"
 ],
 "carlos-santana": [
  "Carlos Santana",
  "g, arr, guitar family",
  "US"
 ],
 "michael-shrieve": [
  "Michael Shrieve",
  "ds",
  "US"
 ],
 "ralphe-armstrong": [
  "Ralphe Armstrong",
  "b",
  "US"
 ],
 "stu-goldberg": [
  "Stu Goldberg",
  "p, org, vo",
  "US"
 ],
 "narada-michael-walden": [
  "Narada Michael Walden",
  "ds, vo, p",
  "US"
 ],
 "tom-coster": [
  "Tom Coster",
  "org",
  "US"
 ],
 "neil-jason": [
  "Neil Jason",
  "b",
  "US"
 ],
 "alyrio-lima": [
  "Alyrio Lima",
  "perc",
  ""
 ],
 "alphonso-johnson": [
  "Alphonso Johnson",
  "b, bass synthesizer",
  "US"
 ],
 "patrice-rushen": [
  "Patrice Rushen",
  "p",
  "US"
 ],
 "david-sanborn": [
  "David Sanborn",
  "as, sax, fl",
  "US"
 ],
 "tony-smith": [
  "Tony Smith",
  "ds",
  ""
 ],
 "jack-bruce": [
  "Jack Bruce",
  "b",
  "GB"
 ],
 "paco-de-lucia": [
  "Paco de Lucía",
  "g",
  "ES"
 ],
 "tommy-campbell": [
  "Tommy Campbell",
  "ds",
  "US"
 ],
 "jean-paul-celea": [
  "Jean-Paul Céléa",
  "b",
  "FR"
 ],
 "francois-couturier": [
  "François Couturier",
  "key",
  "FR"
 ],
 "katia-labeque": [
  "Katia Labèque",
  "p",
  "FR"
 ],
 "michael-tilson-thomas": [
  "Michael Tilson Thomas",
  "cond",
  "US"
 ],
 "michael-gibbs": [
  "Michael Gibbs",
  "arr, cond",
  "ZW"
 ],
 "dennis-chambers": [
  "Dennis Chambers",
  "ds",
  "US"
 ],
 "joey-defrancesco": [
  "Joey DeFrancesco",
  "org, tp",
  "US"
 ],
 "jeff-beck": [
  "Jeff Beck",
  "g",
  "GB"
 ],
 "tony-hymas": [
  "Tony Hymas",
  "key",
  "GB"
 ],
 "pino-palladino": [
  "Pino Palladino",
  "b",
  "GB"
 ],
 "trilok-gurtu": [
  "Trilok Gurtu",
  "perc",
  "IN"
 ],
 "zakir-hussain": [
  "Zakir Hussain",
  "perc",
  "IN"
 ],
 "sting": [
  "Sting",
  "b",
  "GB"
 ],
 "clare-fischer": [
  "Clare Fischer",
  "p, org",
  "US"
 ],
 "milt-holland": [
  "Milt Holland",
  "perc",
  "US"
 ],
 "ralph-pena": [
  "Ralph Peña",
  "b",
  "US"
 ],
 "dave-allan": [
  "Dave Allan",
  "tp",
  "US"
 ],
 "ronald-clark": [
  "Ronald Clark",
  "b",
  ""
 ],
 "bill-crawford": [
  "Bill Crawford",
  "ds",
  ""
 ],
 "greg-dykes": [
  "Greg Dykes",
  "baritone horn",
  ""
 ],
 "candy-latson": [
  "Candy Latson",
  "perc",
  ""
 ],
 "colin-bailey": [
  "Colin Bailey",
  "ds, perc",
  "US"
 ],
 "jim-hughart": [
  "Jim Hughart",
  "b",
  "US"
 ],
 "john-pisano": [
  "John Pisano",
  "g",
  "US"
 ],
 "mike-wofford": [
  "Mike Wofford",
  "p",
  "US"
 ],
 "bob-florence": [
  "Bob Florence",
  "arr",
  "US"
 ],
 "earl-palmer": [
  "Earl Palmer",
  "ds",
  "US"
 ],
 "tom-scott": [
  "Tom Scott",
  "fl, ts, sax",
  "US"
 ],
 "eddie-locke": [
  "Eddie Locke",
  "ds, perc",
  "US"
 ],
 "john-dennis": [
  "John Dennis",
  "p",
  ""
 ],
 "clem-derosa": [
  "Clem DeRosa",
  "ds, perc",
  "US"
 ],
 "teo-macero": [
  "Teo Macero",
  "ts, sax, bs",
  "US"
 ],
 "tal-farlow": [
  "Tal Farlow",
  "g",
  "US"
 ],
 "george-barrow": [
  "George Barrow",
  "sax, ts",
  "US"
 ],
 "rudy-nichols": [
  "Rudy Nichols",
  "ds",
  ""
 ],
 "wally-cirillo": [
  "Wally Cirillo",
  "p",
  "US"
 ],
 "eddie-bert": [
  "Eddie Bert",
  "tb",
  "US"
 ],
 "clarence-shaw": [
  "Clarence Shaw",
  "tp",
  "US"
 ],
 "curtis-porter": [
  "Curtis Porter",
  "as, ts",
  "US"
 ],
 "jean-shepherd": [
  "Jean Shepherd",
  "vo",
  "US"
 ],
 "john-handy": [
  "John Handy",
  "as, ts, cl",
  "US"
 ],
 "leon-pendarvis": [
  "Leon Pendarvis",
  "ep, p",
  "US"
 ],
 "barry-rogers": [
  "Barry Rogers",
  "tb",
  "US"
 ],
 "al-rubin": [
  "Al Rubin",
  "flh, tp",
  "US"
 ],
 "patti-austin": [
  "Patti Austin",
  "vo",
  "US"
 ],
 "marilyn-jackson": [
  "Marilyn Jackson",
  "vo",
  ""
 ],
 "jimmy-madison": [
  "Jimmy Madison",
  "ds",
  "US"
 ],
 "michel-legrand": [
  "Michel Legrand",
  "arr, cond, p",
  "FR"
 ],
 "virginia-baker": [
  "Virginia Baker",
  "vln",
  ""
 ],
 "arthur-bauch": [
  "Arthur Bauch",
  "vln",
  ""
 ],
 "myra-bucky": [
  "Myra Bucky",
  "vln",
  ""
 ],
 "fei-pang-ching": [
  "Fei-Pang Ching",
  "vln",
  ""
 ],
 "denis-de-coteau": [
  "Denis de Coteau",
  "vln",
  "US"
 ],
 "ronald-erickson": [
  "Ronald Erickson",
  "vln",
  ""
 ],
 "daniel-kobialka": [
  "Daniel Kobialka",
  "vln",
  "US"
 ],
 "garfield-moore": [
  "Garfield Moore",
  "cello",
  ""
 ],
 "roy-oakley-jr": [
  "Roy Oakley, Jr.",
  "vln",
  ""
 ],
 "melinda-ross": [
  "Melinda Ross",
  "cello",
  ""
 ],
 "nathan-rubin": [
  "Nathan Rubin",
  "vln",
  ""
 ],
 "mark-volkert": [
  "Mark Volkert",
  "vln",
  ""
 ],
 "daniel-yale": [
  "Daniel Yale",
  "vln",
  ""
 ],
 "hugh-mccracken": [
  "Hugh McCracken",
  "g",
  "US"
 ],
 "dom-um-romao": [
  "Dom Um Romão",
  "perc",
  "BR"
 ],
 "jonathan-abramowitz": [
  "Jonathan Abramowitz",
  "cello",
  ""
 ],
 "robert-freedman": [
  "Robert Freedman",
  "cond, arr",
  ""
 ],
 "greg-hopkins": [
  "Greg Hopkins",
  "tp",
  "US"
 ],
 "dr-lonnie-smith": [
  "Dr. Lonnie Smith",
  "keyboard bass",
  "US"
 ],
 "john-frosk": [
  "John Frosk",
  "flh, tp",
  "US"
 ],
 "rene-benedetti": [
  "René Benedetti",
  "cello",
  "FR"
 ],
 "jean-charles-capon": [
  "Jean-Charles Capon",
  "cello",
  "FR"
 ],
 "herve-derrien": [
  "Hervé Derrien",
  "cello",
  "FR"
 ],
 "willy-lockwood": [
  "Willy Lockwood",
  "b",
  ""
 ],
 "francois-rabbath": [
  "François Rabbath",
  "b",
  "FR"
 ],
 "hubert-rostaing": [
  "Hubert Rostaing",
  "cl",
  "FR"
 ],
 "maurice-vander": [
  "Maurice Vander",
  "p, harpsichord",
  "FR"
 ],
 "hubert-varron": [
  "Hubert Varron",
  "cello",
  "FR"
 ],
 "ron-jefferson": [
  "Ron Jefferson",
  "ds",
  "US"
 ],
 "gildo-mahones": [
  "Gildo Mahones",
  "p",
  "US"
 ],
 "janet-putnam": [
  "Janet Putnam",
  "harp",
  "US"
 ],
 "takeshi-aoki": [
  "Takeshi Aoki",
  "tb",
  ""
 ],
 "teruhiko-kataoka": [
  "Teruhiko Kataoka",
  "tb",
  ""
 ],
 "mitsuhiko-matsumoto": [
  "Mitsuhiko Matsumoto",
  "tb",
  ""
 ],
 "sleepy-matsumoto": [
  "Sleepy Matsumoto",
  "ts",
  ""
 ],
 "hisao-mori": [
  "Hisao Mori",
  "tp",
  ""
 ],
 "shigeru-takemura": [
  "Shigeru Takemura",
  "tp",
  ""
 ],
 "betty-macdonald": [
  "Betty MacDonald",
  "vln",
  ""
 ],
 "ilene-marder": [
  "Ilene Marder",
  "fl",
  ""
 ],
 "tom-schmidt": [
  "Tom Schmidt",
  "b",
  ""
 ],
 "ingrid-sertso": [
  "Ingrid Sertso",
  "vo, perc",
  "US"
 ],
 "eva-berger": [
  "Eva Berger",
  "vo",
  ""
 ],
 "savia-berger": [
  "Savia Berger",
  "vo",
  ""
 ],
 "norman-blake": [
  "Norman Blake",
  "g, mandocello",
  "US"
 ],
 "jethro-burns": [
  "Jethro Burns",
  "g, mandolin",
  "US"
 ],
 "sam-bush": [
  "Sam Bush",
  "mandola, mandolin",
  "US"
 ],
 "vassar-clements": [
  "Vassar Clements",
  "vln",
  "US"
 ],
 "butch-robins": [
  "Butch Robins",
  "banjo",
  "US"
 ],
 "tut-taylor": [
  "Tut Taylor",
  "resonator guitar, mandolin",
  "US"
 ],
 "john-hartford": [
  "John Hartford",
  "g, vo, banjo",
  "US"
 ],
 "mark-howard": [
  "Mark Howard",
  "g, banjo",
  "US"
 ],
 "brother-ah": [
  "Brother Ah",
  "frh",
  "US"
 ],
 "michael-mantler": [
  "Michael Mantler",
  "tp",
  "AT"
 ],
 "christian-escoude": [
  "Christian Escoudé",
  "g",
  "FR"
 ],
 "egberto-gismonti": [
  "Egberto Gismonti",
  "p, g, guitar family",
  "BR"
 ],
 "mick-goodrick": [
  "Mick Goodrick",
  "g",
  "US"
 ],
 "jim-pepper": [
  "Jim Pepper",
  "woodwind",
  "US"
 ],
 "steve-slagle": [
  "Steve Slagle",
  "woodwind",
  "US"
 ],
 "gary-valente": [
  "Gary Valente",
  "tb",
  "US"
 ],
 "milcho-leviev": [
  "Milcho Leviev",
  "p, ep",
  "BG"
 ],
 "joey-baron": [
  "Joey Baron",
  "ds",
  "US"
 ],
 "fred-hersch": [
  "Fred Hersch",
  "p",
  "US"
 ],
 "alan-broadbent": [
  "Alan Broadbent",
  "p",
  "NZ"
 ],
 "peter-graves": [
  "Peter Graves",
  "tb",
  "US"
 ],
 "ron-tooley": [
  "Ron Tooley",
  "tp",
  "US"
 ],
 "alex-darqui": [
  "Alex Darqui",
  "ep",
  ""
 ],
 "harry-cykman": [
  "Harry Cykman",
  "vln",
  "US"
 ],
 "bobby-economou": [
  "Bobby Economou",
  "ds",
  "US"
 ],
 "harold-kohon": [
  "Harold Kohon",
  "vln",
  "US"
 ],
 "beverly-lauridsen": [
  "Beverly Lauridsen",
  "cello",
  ""
 ],
 "joe-malin": [
  "Joe Malin",
  "vln",
  "US"
 ],
 "emanuel-vardi": [
  "Emanuel Vardi",
  "vln",
  "US"
 ],
 "othello-molineaux": [
  "Othello Molineaux",
  "steelpan",
  "TT"
 ],
 "peter-gordon": [
  "Peter Gordon",
  "frh",
  "US"
 ],
 "arnold-black": [
  "Arnold Black",
  "vln",
  ""
 ],
 "homer-mensch": [
  "Homer Mensch",
  "b",
  "US"
 ],
 "max-pollikoff": [
  "Max Pollikoff",
  "vln",
  "US"
 ],
 "chuck-findley": [
  "Chuck Findley",
  "tp",
  "US"
 ],
 "robert-thomas-jr": [
  "Robert Thomas, Jr.",
  "perc",
  "US"
 ],
 "aushim-chaudhuri": [
  "Aushim Chaudhuri",
  "perc",
  ""
 ],
 "jon-davis": [
  "Jon Davis",
  "p",
  "US"
 ],
 "jim-loveless": [
  "Jim Loveless",
  "steelpan",
  ""
 ],
 "brian-melvin": [
  "Brian Melvin",
  "ds, perc",
  "US"
 ],
 "paul-mousavizadeh": [
  "Paul Mousavizadeh",
  "g",
  ""
 ],
 "jeff-osammon": [
  "Jeff Osammon",
  "key",
  ""
 ],
 "rick-smith": [
  "Rick Smith",
  "sax",
  ""
 ],
 "kenwood-dennard": [
  "Kenwood Dennard",
  "perc",
  "US"
 ],
 "thomas-borocz": [
  "Thomas Böröcz",
  "ds",
  "AT"
 ],
 "bireli-lagrene": [
  "Biréli Lagrène",
  "g",
  "FR"
 ],
 "serge-bringolf": [
  "Serge Bringolf",
  "vo, perc",
  "FR"
 ],
 "jan-jankeje": [
  "Ján Jankeje",
  "vo, bass synthesizer",
  "SK"
 ],
 "peter-lubke": [
  "Peter Lübke",
  "ds",
  "DE"
 ],
 "james-levi": [
  "James Levi",
  "ds",
  "US"
 ],
 "laverne-barker": [
  "LaVerne Barker",
  "b",
  ""
 ],
 "howard-bowe": [
  "Howard Bowe",
  "tb",
  ""
 ],
 "ernest-thompson": [
  "Ernest Thompson",
  "bs",
  "US"
 ],
 "alvin-buddy-banks": [
  "Alvin \"Buddy\" Banks",
  "b",
  "CA"
 ],
 "clarence-terry": [
  "Clarence Terry",
  "ds",
  ""
 ],
 "al-edwards": [
  "Al Edwards",
  "vo",
  ""
 ],
 "ubaldo-nieto": [
  "Ubaldo Nieto",
  "perc",
  ""
 ],
 "evilio-quntero": [
  "Evilio Quntero",
  "perc",
  ""
 ],
 "jose-valiente": [
  "Jose Valiente",
  "perc",
  ""
 ],
 "sam-gill": [
  "Sam Gill",
  "b",
  "US"
 ],
 "randy-weston": [
  "Randy Weston",
  "p",
  "US"
 ],
 "malcolm-bass": [
  "Malcolm Bass",
  "org",
  ""
 ],
 "chuck-mangione": [
  "Chuck Mangione",
  "tp",
  "US"
 ],
 "frank-mitchell": [
  "Frank Mitchell",
  "ts",
  "US"
 ],
 "johnny-rodriguez": [
  "Johnny Rodriguez",
  "perc",
  ""
 ],
 "ramon-morris": [
  "Ramon Morris",
  "ts",
  ""
 ],
 "ramsey-lewis": [
  "Ramsey Lewis",
  "p",
  "US"
 ],
 "david-schnitter": [
  "David Schnitter",
  "ts",
  "US"
 ],
 "dennis-irwin": [
  "Dennis Irwin",
  "b",
  "US"
 ],
 "valery-ponomarev": [
  "Valery Ponomarev",
  "tp",
  "RU"
 ],
 "bill-wallace": [
  "Bill Wallace",
  "p",
  ""
 ],
 "eddie-baker": [
  "Eddie Baker",
  "p",
  ""
 ],
 "bob-boswell": [
  "Bob Boswell",
  "b",
  "US"
 ],
 "john-bunch": [
  "John Bunch",
  "p",
  "US"
 ],
 "phil-leshin": [
  "Phil Leshin",
  "b",
  ""
 ],
 "harold-ousley": [
  "Harold Ousley",
  "ts",
  "US"
 ],
 "don-elliott": [
  "Don Elliott",
  "vib, mellophone",
  "US"
 ],
 "terry-gibbs": [
  "Terry Gibbs",
  "vib",
  "US"
 ],
 "carlos-totico-eugenio": [
  "Carlos \"Totico\" Eugenio",
  "perc",
  ""
 ],
 "walter-benton": [
  "Walter Benton",
  "ts",
  "US"
 ],
 "james-schenck": [
  "James Schenck",
  "b",
  "US"
 ],
 "michael-olatunji": [
  "Michael Olatunji",
  "perc",
  ""
 ],
 "tomas-du-vall": [
  "Tomas du Vall",
  "perc",
  ""
 ],
 "george-abend": [
  "George Abend",
  "perc",
  "US"
 ],
 "donald-moore": [
  "Donald Moore",
  "b",
  ""
 ],
 "stephen-james": [
  "Stephen James",
  "ep",
  "US"
 ],
 "fred-tompkins": [
  "Fred Tompkins",
  "fl",
  "US"
 ],
 "gene-a-perla": [
  "Gene A Perla",
  "b, p",
  "US"
 ],
 "albert-duffy": [
  "Albert Duffy",
  "timpani",
  ""
 ],
 "frank-ippolito": [
  "Frank Ippolito",
  "perc",
  ""
 ],
 "roland-prince": [
  "Roland Prince",
  "g",
  "US"
 ],
 "dave-johnson": [
  "Dave Johnson",
  "perc",
  "US"
 ],
 "pat-labarbera": [
  "Pat LaBarbera",
  "reeds",
  "CA"
 ],
 "angel-allende": [
  "Angel Allende",
  "perc",
  ""
 ],
 "bunky-green": [
  "Bunky Green",
  "as",
  "US"
 ],
 "william-eaton": [
  "William Eaton",
  "arr",
  "US"
 ],
 "mario-cipollina": [
  "Mario Cipollina",
  "b",
  "US"
 ],
 "ronnie-montrose": [
  "Ronnie Montrose",
  "g",
  "US"
 ],
 "tom-grant": [
  "Tom Grant",
  "key",
  "US"
 ],
 "patrick-ohearn": [
  "Patrick O’Hearn",
  "b",
  "US"
 ],
 "donald-harrison": [
  "Donald Harrison",
  "as",
  "US"
 ],
 "wallace-roney": [
  "Wallace Roney",
  "tp",
  "US"
 ],
 "billie-pierce": [
  "Billie Pierce",
  "sax",
  "US"
 ],
 "ira-coleman": [
  "Ira Coleman",
  "b",
  "US"
 ],
 "john-klemmer": [
  "John Klemmer",
  "ts",
  "US"
 ],
 "marcus-fiorillo": [
  "Marcus Fiorillo",
  "g",
  ""
 ],
 "dave-jackson": [
  "Dave Jackson",
  "b",
  "US"
 ],
 "ricardo-strobert": [
  "Ricardo Strobert",
  "fl, as",
  "US"
 ],
 "ed-howard": [
  "Ed Howard",
  "b",
  "US"
 ],
 "david-kikoski": [
  "David Kikoski",
  "p",
  "US"
 ],
 "mark-isaacs": [
  "Mark Isaacs",
  "p",
  "AU"
 ],
 "danilo-perez": [
  "Danilo Pérez",
  "p",
  "PA"
 ],
 "martin-bejerano": [
  "Martin Bejerano",
  "p",
  ""
 ],
 "marcus-strickland": [
  "Marcus Strickland",
  "ss, bcl, ts",
  "US"
 ],
 "john-sullivan": [
  "John Sullivan",
  "b",
  "US"
 ],
 "bill-barron": [
  "Bill Barron",
  "ts",
  "US"
 ],
 "michael-downs": [
  "Michael Downs",
  "tp",
  ""
 ],
 "jack-wilson": [
  "Jack Wilson",
  "p",
  "US"
 ],
 "luis-fuentes": [
  "Luis Fuentes",
  "tb",
  ""
 ],
 "jef-gilson": [
  "Jef Gilson",
  "p",
  "FR"
 ],
 "guy-pedersen": [
  "Guy Pedersen",
  "b",
  "FR"
 ],
 "jean-francois-catoire": [
  "Jean-François Catoire",
  "b",
  ""
 ],
 "jean-louis-chautemps": [
  "Jean-Louis Chautemps",
  "ss, ts",
  "FR"
 ],
 "harold-mcnair": [
  "Harold McNair",
  "ts, woodwind",
  "JM"
 ],
 "chris-pyne": [
  "Chris Pyne",
  "tb",
  "GB"
 ],
 "les-condon": [
  "Les Condon",
  "tp",
  "GB"
 ],
 "john-hart": [
  "John Hart",
  "b",
  "US"
 ],
 "mike-pyne": [
  "Mike Pyne",
  "p",
  "GB"
 ],
 "ron-mathewson": [
  "Ron Mathewson",
  "b",
  "GB"
 ],
 "don-sickler": [
  "Don Sickler",
  "tp",
  "US"
 ],
 "michael-fellerman": [
  "Michael Fellerman",
  "tb, perc",
  ""
 ],
 "ralph-towner": [
  "Ralph Towner",
  "p, g, 12 string guitar",
  "US"
 ],
 "pierre-favre": [
  "Pierre Favre",
  "perc",
  "CH"
 ],
 "george-gruntz": [
  "George Gruntz",
  "key, perc, crotales",
  "CH"
 ],
 "fredy-studer": [
  "Fredy Studer",
  "perc",
  "CH"
 ],
 "terje-rypdal": [
  "Terje Rypdal",
  "g, fl",
  "NO"
 ],
 "david-murray": [
  "David Murray",
  "bcl, ts, reeds",
  "US"
 ],
 "werner-pirchner": [
  "Werner Pirchner",
  "vib",
  "AT"
 ],
 "harry-pepl": [
  "Harry Pepl",
  "g",
  "AT"
 ],
 "fred-hopkins": [
  "Fred Hopkins",
  "b",
  "US"
 ],
 "becky-friend": [
  "Becky Friend",
  "fl",
  ""
 ],
 "kenny-davern": [
  "Kenny Davern",
  "reeds",
  "US"
 ],
 "juan-lazaro-mendolas": [
  "Juan Lazaro Mendolas",
  "quena",
  ""
 ],
 "marilyn-crispell": [
  "Marilyn Crispell",
  "p",
  "US"
 ],
 "enrico-pieranunzi": [
  "Enrico Pieranunzi",
  "p",
  "IT"
 ],
 "butch-ballard": [
  "Butch Ballard",
  "ds",
  "US"
 ],
 "dave-black": [
  "Dave Black",
  "ds",
  "US"
 ],
 "ralph-collier": [
  "Ralph Collier",
  "perc",
  "US"
 ],
 "lawrence-brown": [
  "Lawrence Brown",
  "tb",
  "US"
 ],
 "billy-strayhorn": [
  "Billy Strayhorn",
  "p",
  "US"
 ],
 "harry-carney": [
  "Harry Carney",
  "bs, bcl, cl",
  "US"
 ],
 "willie-cook": [
  "Willie Cook",
  "tp",
  "US"
 ],
 "ed-mullens": [
  "Ed Mullens",
  "tp",
  "US"
 ],
 "russell-procope": [
  "Russell Procope",
  "as, cl, sax",
  "US"
 ],
 "booty-wood": [
  "Booty Wood",
  "tb",
  "US"
 ],
 "jimmy-johnson": [
  "Jimmy Johnson",
  "ds, perc, timpani",
  "US"
 ],
 "william-cat-anderson": [
  "William “Cat” Anderson",
  "tp",
  "US"
 ],
 "harold-shorty-baker": [
  "Harold “Shorty” Baker",
  "tp",
  "US"
 ],
 "john-sanders": [
  "John Sanders",
  "tb",
  "US"
 ],
 "andrew-fats-ford": [
  "Andrew “Fats” Ford",
  "tp",
  "US"
 ],
 "lou-blackburn": [
  "Lou Blackburn",
  "tb",
  "US"
 ],
 "sonny-cohn": [
  "Sonny Cohn",
  "tp",
  "US"
 ],
 "charlie-fowlkes": [
  "Charlie Fowlkes",
  "bs, sax, reeds",
  "US"
 ],
 "lennie-johnson": [
  "Lennie Johnson",
  "tp",
  "US"
 ],
 "marshall-royal": [
  "Marshall Royal",
  "as, sax, cl",
  "US"
 ],
 "juan-tizol": [
  "Juan Tizol",
  "tb",
  "PR"
 ],
 "sonny-payne": [
  "Sonny Payne",
  "ds, perc",
  "US"
 ],
 "lonnie-johnson": [
  "Lonnie Johnson",
  "tp",
  ""
 ],
 "chuck-connors": [
  "Chuck Connors",
  "tb",
  "US"
 ],
 "mercer-ellington": [
  "Mercer Ellington",
  "tp, brass",
  "US"
 ],
 "herbie-jones": [
  "Herbie Jones",
  "tp, brass",
  "US"
 ],
 "john-lamb": [
  "John Lamb",
  "b",
  "US"
 ],
 "cootie-williams": [
  "Cootie Williams",
  "tp",
  "US"
 ],
 "alice-babs": [
  "Alice Babs",
  "vo",
  "SE"
 ],
 "brock-peters": [
  "Brock Peters",
  "vo",
  "US"
 ],
 "queen-esther-marrow": [
  "Queen Esther Marrow",
  "vo",
  "US"
 ],
 "jimmy-mcphail": [
  "Jimmy McPhail",
  "vo",
  ""
 ],
 "bunny-briggs": [
  "Bunny Briggs",
  "tap dance",
  "US"
 ],
 "jeff-castleman": [
  "Jeff Castleman",
  "b",
  "US"
 ],
 "bill-miller": [
  "Bill Miller",
  "p",
  "US"
 ],
 "frank-sinatra": [
  "Frank Sinatra",
  "vo",
  "US"
 ],
 "rufus-jones": [
  "Rufus Jones",
  "ds",
  "US"
 ],
 "jon-hendricks": [
  "Jon Hendricks",
  "vo",
  "US"
 ],
 "dave-lambert": [
  "Dave Lambert",
  "vo",
  "US"
 ],
 "joe-williams": [
  "Joe Williams",
  "vo",
  "US"
 ],
 "wendell-culley": [
  "Wendell Culley",
  "tp",
  "US"
 ],
 "ralph-sharon": [
  "Ralph Sharon",
  "arr, p",
  "US"
 ],
 "kirk-stuart": [
  "Kirk Stuart",
  "p",
  "US"
 ],
 "sarah-vaughan": [
  "Sarah Vaughan",
  "vo",
  "US"
 ],
 "al-aarons": [
  "Al Aarons",
  "tp",
  "US"
 ],
 "emil-richards": [
  "Emil Richards",
  "perc",
  "US"
 ],
 "sammy-davis-jr": [
  "Sammy Davis Jr.",
  "vo",
  "US"
 ],
 "george-rhodes": [
  "George Rhodes",
  "arr",
  "US"
 ],
 "irv-cottler": [
  "Irv Cottler",
  "ds",
  "US"
 ],
 "henderson-chambers": [
  "Henderson Chambers",
  "tb",
  "US"
 ],
 "wallace-davenport": [
  "Wallace Davenport",
  "tp",
  "US"
 ],
 "bill-hughes": [
  "Bill Hughes",
  "tb",
  "US"
 ],
 "grover-mitchell": [
  "Grover Mitchell",
  "tb",
  "US"
 ],
 "sam-noto": [
  "Sam Noto",
  "tp",
  "US"
 ],
 "bobby-plater": [
  "Bobby Plater",
  "sax, as, reeds",
  "US"
 ],
 "michael-abene": [
  "Michael Abene",
  "p",
  "DE"
 ],
 "jack-gale": [
  "Jack Gale",
  "tp",
  "US"
 ],
 "gene-goe": [
  "Gene Goe",
  "tp",
  ""
 ],
 "frank-hittner": [
  "Frank Hittner",
  "bs",
  ""
 ],
 "willie-maiden": [
  "Willie Maiden",
  "sax",
  "US"
 ],
 "don-menza": [
  "Don Menza",
  "sax",
  "US"
 ],
 "linc-milliman": [
  "Linc Milliman",
  "b",
  "US"
 ],
 "nat-pavone": [
  "Nat Pavone",
  "tp",
  "US"
 ],
 "don-rader": [
  "Don Rader",
  "tp",
  "US"
 ],
 "george-cohn": [
  "George Cohn",
  "tp",
  ""
 ],
 "phillip-guilbeau": [
  "Phillip Guilbeau",
  "tp",
  "US"
 ],
 "norman-keenan": [
  "Norman Keenan",
  "b",
  "US"
 ],
 "arthur-prysock": [
  "Arthur Prysock",
  "vo",
  "US"
 ],
 "mort-garson": [
  "Mort Garson",
  "arr, cond",
  "CA"
 ],
 "billie-holiday": [
  "Billie Holiday",
  "vo",
  "US"
 ],
 "jake-koven": [
  "Jake Koven",
  "tp",
  ""
 ],
 "dave-kurtzer": [
  "Dave Kurtzer",
  "bassoon",
  "US"
 ],
 "zeke-tolin": [
  "Zeke Tolin",
  "as",
  ""
 ],
 "bart-varsalona": [
  "Bart Varsalona",
  "tb",
  "US"
 ],
 "al-block": [
  "Al Block",
  "reeds",
  "US"
 ],
 "dick-carter": [
  "Dick Carter",
  "b",
  ""
 ],
 "dick-lieb": [
  "Dick Lieb",
  "tb",
  ""
 ],
 "allen-smith": [
  "Allen Smith",
  "tp",
  "US"
 ],
 "earl-chapin": [
  "Earl Chapin",
  "frh",
  "US"
 ],
 "kiyoshige-matsubara": [
  "Kiyoshige Matsubara",
  "frh",
  ""
 ],
 "takehisa-suzuki": [
  "Takehisa Suzuki",
  "brass",
  "JP"
 ],
 "nao-yamamoto": [
  "Nao Yamamoto",
  "frh",
  ""
 ],
 "herb-bushler": [
  "Herb Bushler",
  "b",
  "US"
 ],
 "joe-daley": [
  "Joe Daley",
  "tb, tuba",
  "US"
 ],
 "sue-evans": [
  "Sue Evans",
  "ds, perc",
  "US"
 ],
 "trevor-koehler": [
  "Trevor Koehler",
  "sax, fl, woodwind",
  "US"
 ],
 "pete-levin": [
  "Pete Levin",
  "key, frh",
  "US"
 ],
 "joe-gallivan": [
  "Joe Gallivan",
  "key, bell, steel guitar",
  "US"
 ],
 "lew-soloff": [
  "Lew Soloff",
  "tp, brass",
  "US"
 ],
 "paul-metzke": [
  "Paul Metzke",
  "b",
  "US"
 ],
 "rob-crowder": [
  "Rob Crowder",
  "ds",
  "US"
 ],
 "gerry-niewood": [
  "Gerry Niewood",
  "woodwind",
  "US"
 ],
 "marcos-silva": [
  "Marcos Silva",
  "cond, key, arr",
  "BR"
 ],
 "henning-berg": [
  "Henning Berg",
  "tb",
  "DE"
 ],
 "roy-deuvall": [
  "Roy Deuvall",
  "tb",
  "US"
 ],
 "philip-gustafson": [
  "Philip Gustafson",
  "frh",
  ""
 ],
 "david-horler": [
  "David Horler",
  "tb",
  "DE"
 ],
 "jupp-keuser": [
  "Jupp Keuser",
  "tp",
  ""
 ],
 "rick-kiefer": [
  "Rick Kiefer",
  "tp",
  "DE"
 ],
 "bernt-laukamp": [
  "Bernt Laukamp",
  "tb",
  "DE"
 ],
 "richard-lister": [
  "Richard Lister",
  "tuba",
  "GB"
 ],
 "klaus-osterloh": [
  "Klaus Osterloh",
  "tp",
  "DE"
 ],
 "paul-peucker": [
  "Paul Peucker",
  "reeds",
  ""
 ],
 "bora-rokovic": [
  "Bora Rokovic",
  "p",
  "RS"
 ],
 "rolf-romer": [
  "Rolf Römer",
  "reeds",
  "DE"
 ],
 "david-rosenberg": [
  "David Rosenberg",
  "ds",
  "US"
 ],
 "harald-rosenstein": [
  "Harald Rosenstein",
  "reeds",
  "DE"
 ],
 "greg-ruvolo": [
  "Greg Ruvolo",
  "tp",
  ""
 ],
 "freddy-santiago": [
  "Freddy Santiago",
  "perc",
  ""
 ],
 "jonny-teupen": [
  "Jonny Teupen",
  "tuba",
  "DE"
 ],
 "radovan-vlatkovic": [
  "Radovan Vlatković",
  "frh",
  "HR"
 ],
 "jean-warland": [
  "Jean Warland",
  "b",
  "BE"
 ],
 "heiner-wiberny": [
  "Heiner Wiberny",
  "reeds",
  "DE"
 ],
 "keith-loving": [
  "Keith Loving",
  "g",
  "US"
 ],
 "steve-neil": [
  "Steve Neil",
  "b",
  "US"
 ],
 "mark-egan": [
  "Mark Egan",
  "b",
  "US"
 ],
 "miles-evans": [
  "Miles Evans",
  "tp",
  "US"
 ],
 "chris-hunter": [
  "Chris Hunter",
  "as",
  "GB"
 ],
 "tim-landers": [
  "Tim Landers",
  "b",
  "US"
 ],
 "george-lewis": [
  "George Lewis",
  "tb",
  "US"
 ],
 "michael-moore": [
  "Michael Moore",
  "b",
  "US"
 ],
 "robert-barry": [
  "Robert Barry",
  "ds",
  "US"
 ],
 "wilburn-green": [
  "Wilburn Green",
  "b",
  ""
 ],
 "jim-herndon": [
  "Jim Herndon",
  "timpani",
  "US"
 ],
 "arthur-hoyle": [
  "Arthur Hoyle",
  "tp",
  "US"
 ],
 "james-scales": [
  "James Scales",
  "as",
  ""
 ],
 "marshall-allen": [
  "Marshall Allen",
  "as, fl, perc",
  "US"
 ],
 "chris-capers": [
  "Chris Capers",
  "tp",
  "US"
 ],
 "robert-cummings": [
  "Robert Cummings",
  "bcl, perc",
  "US"
 ],
 "danny-davis": [
  "Danny Davis",
  "as, fl",
  "US"
 ],
 "teddy-nance": [
  "Teddy Nance",
  "tb",
  ""
 ],
 "bernard-pettaway": [
  "Bernard Pettaway",
  "tb",
  ""
 ],
 "eloe-omoe": [
  "Eloe Omoe",
  "bcl, fl",
  "US"
 ],
 "danny-ray-thompson": [
  "Danny Ray Thompson",
  "bs, fl, vo",
  "US"
 ],
 "cheryl-banks": [
  "Cheryl Banks",
  "vo",
  ""
 ],
 "akh-tal-ebah": [
  "Akh Tal Ebah",
  "vo, tp, flh",
  "US"
 ],
 "judith-holton": [
  "Judith Holton",
  "vo",
  ""
 ],
 "june-tyson": [
  "June Tyson",
  "vo",
  "US"
 ],
 "ruth-wright": [
  "Ruth Wright",
  "vo",
  ""
 ],
 "kwame-hadi": [
  "Kwame Hadi",
  "tp",
  ""
 ],
 "atakatun": [
  "Atakatun",
  "perc",
  "US"
 ],
 "odun": [
  "Odun",
  "perc",
  ""
 ],
 "luqman-ali": [
  "Luqman Ali",
  "ds",
  "US"
 ],
 "michael-ray": [
  "Michael Ray",
  "tp",
  "US"
 ],
 "hayes-burnett": [
  "Hayes Burnett",
  "b",
  "US"
 ],
 "samarai-celestial": [
  "Samarai Celestial",
  "ds",
  "US"
 ],
 "john-cage": [
  "John Cage",
  "vo",
  "US"
 ],
 "carl-leblanc": [
  "Carl LeBlanc",
  "g",
  "US"
 ],
 "earl-buster-smith": [
  "Earl \"Buster\" Smith",
  "ds",
  "US"
 ],
 "ahmed-abdullah": [
  "Ahmed Abdullah",
  "tp",
  "US"
 ],
 "walter-miller": [
  "Walter Miller",
  "tp",
  "US"
 ],
 "bo-bailey": [
  "Bo Bailey",
  "tb",
  ""
 ],
 "william-cochran": [
  "William Cochran",
  "ds",
  ""
 ],
 "hobart-dotson": [
  "Hobart Dotson",
  "tp",
  "US"
 ],
 "bob-haggart": [
  "Bob Haggart",
  "b, cond",
  "US"
 ],
 "art-drelinger": [
  "Art Drelinger",
  "ts",
  "US"
 ],
 "al-klink": [
  "Al Klink",
  "as",
  "US"
 ],
 "toots-mondello": [
  "Toots Mondello",
  "as",
  "US"
 ],
 "dan-perry": [
  "Dan Perry",
  "g",
  ""
 ],
 "hank-ross": [
  "Hank Ross",
  "ts, cl",
  "US"
 ],
 "norris-bunny-shawker": [
  "Norris \"Bunny\" Shawker",
  "ds",
  ""
 ],
 "bill-stegmeyer": [
  "Bill Stegmeyer",
  "reeds",
  "US"
 ],
 "bobby-tucker": [
  "Bobby Tucker",
  "p",
  "US"
 ],
 "dave-coleman": [
  "Dave Coleman",
  "ds",
  "US"
 ],
 "milt-raskin": [
  "Milt Raskin",
  "p",
  "US"
 ],
 "charlie-ventura": [
  "Charlie Ventura",
  "ts",
  "US"
 ],
 "charlie-drayton": [
  "Charlie Drayton",
  "b",
  "US"
 ],
 "jackie-mills": [
  "Jackie Mills",
  "ds",
  "US"
 ],
 "georgie-auld": [
  "Georgie Auld",
  "as",
  "US"
 ],
 "joe-guy": [
  "Joe Guy",
  "tp",
  "US"
 ],
 "lenny-mcbrowne": [
  "Lenny McBrowne",
  "ds",
  "US"
 ],
 "billy-taylor": [
  "Billy Taylor",
  "p",
  "US"
 ],
 "don-abney": [
  "Don Abney",
  "p",
  "US"
 ],
 "ray-ellis": [
  "Ray Ellis",
  "cond",
  "US"
 ],
 "sidney-brecher": [
  "Sidney Brecher",
  "vln",
  ""
 ],
 "richard-dickler": [
  "Richard Dickler",
  "vln",
  ""
 ],
 "jack-green": [
  "Jack Green",
  "tb",
  "GB"
 ],
 "harry-hoffman": [
  "Harry Hoffman",
  "vln",
  "US"
 ],
 "harry-melnikoff": [
  "Harry Melnikoff",
  "vln",
  ""
 ],
 "thomas-parshley": [
  "Thomas Parshley",
  "fl",
  ""
 ],
 "david-soyer": [
  "David Soyer",
  "cello",
  "US"
 ],
 "elise-bretton": [
  "Elise Bretton",
  "vo",
  "US"
 ],
 "miriam-workman": [
  "Miriam Workman",
  "vo",
  "US"
 ],
 "ellis-larkins": [
  "Ellis Larkins",
  "p",
  "US"
 ],
 "andre-previn": [
  "André Previn",
  "cond",
  "US"
 ],
 "john-scott-trotter": [
  "John Scott Trotter",
  "cond",
  "US"
 ],
 "warren-baker": [
  "Warren Baker",
  "sax",
  ""
 ],
 "perry-botkin": [
  "Perry Botkin",
  "g",
  "US"
 ],
 "buddy-cole": [
  "Buddy Cole",
  "p",
  "US"
 ],
 "ziggy-elman": [
  "Ziggy Elman",
  "tp",
  "US"
 ],
 "bobby-guy": [
  "Bobby Guy",
  "tp",
  ""
 ],
 "dave-harris": [
  "Dave Harris",
  "sax",
  "US"
 ],
 "joe-howard": [
  "Joe Howard",
  "tb",
  "US"
 ],
 "wendell-mayhew": [
  "Wendell Mayhew",
  "tb",
  "US"
 ],
 "red-nichols": [
  "Red Nichols",
  "tp",
  "US"
 ],
 "phil-stephens": [
  "Phil Stephens",
  "b",
  "US"
 ],
 "ted-vesely": [
  "Ted Vesely",
  "tb",
  "US"
 ],
 "sandy-block": [
  "Sandy Block",
  "b",
  "US"
 ],
 "jimmy-crawford": [
  "Jimmy Crawford",
  "ds",
  "US"
 ],
 "sam-the-man-taylor": [
  "Sam “The Man” Taylor",
  "ts",
  "US"
 ],
 "johnny-blowers": [
  "Johnny Blowers",
  "ds",
  "US"
 ],
 "will-bradley": [
  "Will Bradley",
  "tb",
  "US"
 ],
 "ernie-caceres": [
  "Ernie Caceres",
  "bs",
  "US"
 ],
 "morey-feld": [
  "Morey Feld",
  "ds",
  "US"
 ],
 "andy-ferretti": [
  "Andy Ferretti",
  "tp",
  "US"
 ],
 "chris-griffin": [
  "Chris Griffin",
  "tp",
  "US"
 ],
 "bob-peck": [
  "Bob Peck",
  "tp",
  "GB"
 ],
 "danny-perri": [
  "Danny Perri",
  "g",
  "US"
 ],
 "bill-doggett": [
  "Bill Doggett",
  "org",
  "US"
 ],
 "dick-jacobs": [
  "Dick Jacobs",
  "glockenspiel",
  "US"
 ],
 "rudy-taylor": [
  "Rudy Taylor",
  "ds",
  ""
 ],
 "sid-cooper": [
  "Sid Cooper",
  "sax",
  "CA"
 ],
 "harry-feldman": [
  "Harry Feldman",
  "sax",
  ""
 ],
 "felix-giobbe": [
  "Felix Giobbe",
  "b",
  "US"
 ],
 "chuck-genduso": [
  "Chuck Genduso",
  "tp",
  "US"
 ],
 "irv-kluger": [
  "Irv Kluger",
  "ds",
  "US"
 ],
 "william-pritchard": [
  "William Pritchard",
  "tb",
  "US"
 ],
 "moe-wechsler": [
  "Moe Wechsler",
  "p",
  "US"
 ],
 "hy-white": [
  "Hy White",
  "g",
  "US"
 ],
 "robert-la-marchina": [
  "Robert La Marchina",
  "cello",
  ""
 ],
 "ted-nash-2": [
  "Ted Nash",
  "fl, as, ts",
  "US"
 ],
 "jules-kinsler": [
  "Jules Kinsler",
  "fl",
  ""
 ],
 "arnold-koblentz": [
  "Arnold Koblentz",
  "oboe, cor anglais",
  ""
 ],
 "ray-linn": [
  "Ray Linn",
  "tp",
  "US"
 ],
 "abe-most": [
  "Abe Most",
  "cl",
  "US"
 ],
 "milt-bernhart": [
  "Milt Bernhart",
  "tb",
  "US"
 ],
 "conrad-gozzo": [
  "Conrad Gozzo",
  "tp",
  "US"
 ],
 "george-roberts": [
  "George Roberts",
  "tb",
  "US"
 ],
 "maurice-stein": [
  "Maurice Stein",
  "as, fl, sax",
  ""
 ],
 "lloyd-ulyate": [
  "Lloyd Ulyate",
  "tb",
  ""
 ],
 "frank-de-vol": [
  "Frank De Vol",
  "cond",
  "US"
 ],
 "paul-weston": [
  "Paul Weston",
  "arr, cond",
  "US"
 ],
 "nelson-riddle": [
  "Nelson Riddle",
  "cond, arr",
  "US"
 ],
 "victor-bay": [
  "Victor Bay",
  "vln",
  "US"
 ],
 "alex-beller": [
  "Alex Beller",
  "vln",
  "US"
 ],
 "alvin-dinkin": [
  "Alvin Dinkin",
  "vln",
  ""
 ],
 "frank-flynn": [
  "Frank Flynn",
  "perc",
  "US"
 ],
 "james-getzoff": [
  "James Getzoff",
  "vln",
  "US"
 ],
 "ben-gill": [
  "Ben Gill",
  "vln",
  ""
 ],
 "stanley-harris": [
  "Stanley Harris",
  "vln",
  "US"
 ],
 "armand-kaproff": [
  "Armand Kaproff",
  "cello",
  ""
 ],
 "murray-kellner": [
  "Murray Kellner",
  "vln",
  ""
 ],
 "harry-klee": [
  "Harry Klee",
  "woodwind",
  "US"
 ],
 "joe-koch": [
  "Joe Koch",
  "woodwind",
  "US"
 ],
 "cappy-lewis": [
  "Cappy Lewis",
  "tp",
  "US"
 ],
 "vito-n-mangano": [
  "Vito N. Mangano",
  "tp",
  "US"
 ],
 "dale-mcmickle": [
  "Dale McMickle",
  "tp",
  ""
 ],
 "richard-noel": [
  "Richard Noel",
  "tb",
  ""
 ],
 "nathan-ross": [
  "Nathan Ross",
  "vln",
  ""
 ],
 "barbara-simons": [
  "Barbara Simons",
  "vln",
  ""
 ],
 "marshall-sosson": [
  "Marshall Sosson",
  "vln",
  "US"
 ],
 "champ-webb": [
  "Champ Webb",
  "woodwind",
  ""
 ],
 "joe-comfort": [
  "Joe Comfort",
  "b",
  "US"
 ],
 "james-decker": [
  "James Decker",
  "frh",
  "US"
 ],
 "harold-dicterow": [
  "Harold Dicterow",
  "vln",
  "US"
 ],
 "david-filerman": [
  "David Filerman",
  "cello",
  ""
 ],
 "ed-gilbert": [
  "Ed Gilbert",
  "tuba",
  ""
 ],
 "jewell-grant": [
  "Jewell Grant",
  "woodwind",
  "US"
 ],
 "elizabeth-greenschpoon": [
  "Elizabeth Greenschpoon",
  "cello",
  ""
 ],
 "jules-jacob": [
  "Jules Jacob",
  "woodwind",
  "US"
 ],
 "ronnie-lang": [
  "Ronnie Lang",
  "as",
  "US"
 ],
 "george-neikrug": [
  "George Neikrug",
  "cello",
  "US"
 ],
 "erno-neufeld": [
  "Erno Neufeld",
  "vln",
  "US"
 ],
 "jimmy-priddy": [
  "Jimmy Priddy",
  "tb",
  "US"
 ],
 "israel-baker": [
  "Israel Baker",
  "vln",
  "US"
 ],
 "vince-darosa": [
  "Vince Darosa",
  "frh",
  ""
 ],
 "karl-dekarske": [
  "Karl DeKarske",
  "tb",
  "US"
 ],
 "katherina-julyie": [
  "Katherina Julyie",
  "harp",
  ""
 ],
 "manny-klein": [
  "Manny Klein",
  "tp",
  "US"
 ],
 "barbara-simmons": [
  "Barbara Simmons",
  "vln",
  ""
 ],
 "gerald-vinci": [
  "Gerald Vinci",
  "vln",
  "US"
 ],
 "gene-cipriano": [
  "Gene Cipriano",
  "woodwind",
  "US"
 ],
 "joseph-triscari": [
  "Joseph Triscari",
  "tp",
  "US"
 ],
 "ralph-lane": [
  "Ralph Lane",
  "vln",
  ""
 ],
 "joseph-livoti": [
  "Joseph Livoti",
  "vln",
  ""
 ],
 "dan-lube": [
  "Dan Lube",
  "vln",
  ""
 ],
 "misha-russell": [
  "Misha Russell",
  "vln",
  ""
 ],
 "james-arkatov": [
  "James Arkatov",
  "cello",
  "US"
 ],
 "bill-richmond": [
  "Bill Richmond",
  "ds",
  "US"
 ],
 "dave-sterkin": [
  "Dave Sterkin",
  "vln",
  "US"
 ],
 "david-frisina": [
  "David Frisina",
  "vln",
  "US"
 ],
 "marvin-limonick": [
  "Marvin Limonick",
  "vln",
  ""
 ],
 "alex-neimann": [
  "Alex Neimann",
  "vln",
  ""
 ],
 "lou-raderman": [
  "Lou Raderman",
  "vln",
  "US"
 ],
 "buck-skalak": [
  "Buck Skalak",
  "woodwind",
  ""
 ],
 "billy-taylor-jr": [
  "Billy Taylor Jr.",
  "b",
  ""
 ],
 "turk-van-lake": [
  "Turk Van Lake",
  "g",
  "US"
 ],
 "leroy-harris": [
  "Leroy Harris",
  "as",
  "US"
 ],
 "leo-parker": [
  "Leo Parker",
  "bs",
  "US"
 ],
 "ted-sturgis": [
  "Ted Sturgis",
  "b",
  "US"
 ],
 "freddy-webster": [
  "Freddy Webster",
  "tp",
  ""
 ],
 "hugo-peretti": [
  "Hugo Peretti",
  "arr, cond",
  "US"
 ],
 "ronnell-bright": [
  "Ronnell Bright",
  "p",
  "US"
 ],
 "pierre-cullaz": [
  "Pierre Cullaz",
  "g",
  "FR"
 ],
 "michel-hausser": [
  "Michel Hausser",
  "vib",
  "FR"
 ],
 "jo-hrasko": [
  "Jo Hrasko",
  "bs",
  ""
 ],
 "marcel-hrasko": [
  "Marcel Hrasko",
  "as",
  ""
 ],
 "percy-brice": [
  "Percy Brice",
  "ds",
  "US"
 ],
 "janet-soyer": [
  "Janet Soyer",
  "harp",
  ""
 ],
 "tommy-gryce": [
  "Tommy Gryce",
  "as",
  ""
 ],
 "betty-carter": [
  "Betty Carter",
  "vo, arr",
  "US"
 ],
 "richard-wess": [
  "Richard Wess",
  "arr, cond",
  "US"
 ],
 "rudolph-johnson": [
  "Rudolph Johnson",
  "ts",
  "US"
 ],
 "jeff-pevar": [
  "Jeff Pevar",
  "g",
  "US"
 ],
 "kevin-turner": [
  "Kevin Turner",
  "g",
  ""
 ],
 "roy-mccurdy": [
  "Roy McCurdy",
  "ds",
  "US"
 ],
 "chipper-lyles": [
  "Chipper Lyles",
  "ds",
  "US"
 ],
 "danny-mixon": [
  "Danny Mixon",
  "p",
  "US"
 ],
 "lisle-atkinson": [
  "Lisle Atkinson",
  "b",
  "US"
 ],
 "norman-simmons": [
  "Norman Simmons",
  "p",
  "US"
 ],
 "michael-bowie": [
  "Michael Bowie",
  "b",
  ""
 ],
 "don-braden": [
  "Don Braden",
  "sax",
  "US"
 ],
 "winard-harper": [
  "Winard Harper",
  "ds",
  "US"
 ],
 "troy-davis": [
  "Troy Davis",
  "ds",
  "US"
 ],
 "curtis-lundy": [
  "Curtis Lundy",
  "b",
  "US"
 ],
 "kenneth-washington": [
  "Kenneth Washington",
  "ds",
  ""
 ],
 "tarus-mateen": [
  "Tarus Mateen",
  "b",
  "US"
 ],
 "craig-handy": [
  "Craig Handy",
  "ts",
  "US"
 ],
 "ariel-j-roland": [
  "Ariel J. Roland",
  "b",
  ""
 ],
 "cyrus-chestnut": [
  "Cyrus Chestnut",
  "p",
  "US"
 ],
 "clarence-penn": [
  "Clarence Penn",
  "ds",
  "US"
 ],
 "phil-wright": [
  "Phil Wright",
  "p",
  ""
 ],
 "roger-montego-joe-sanders": [
  "Roger “Montego Joe” Sanders",
  "perc",
  "JM"
 ],
 "robert-whitley": [
  "Robert Whitley",
  "perc",
  ""
 ],
 "mark-johnson": [
  "Mark Johnson",
  "perc",
  ""
 ],
 "tarik-shah": [
  "Tarik Shah",
  "b",
  "US"
 ],
 "james-weidman": [
  "James Weidman",
  "p",
  "US"
 ],
 "alain-jean-marie": [
  "Alain Jean-Marie",
  "p",
  "FR"
 ],
 "randolph-noel": [
  "Randolph Noel",
  "cond, arr",
  ""
 ],
 "yoron-israel": [
  "Yoron Israel",
  "ds",
  "US"
 ],
 "rodney-kendrick": [
  "Rodney Kendrick",
  "p",
  "US"
 ],
 "marcus-mclaurine": [
  "Marcus McLaurine",
  "b",
  "US"
 ],
 "cleotha-staples": [
  "Cleotha Staples",
  "vo",
  "US"
 ],
 "mavis-staples": [
  "Mavis Staples",
  "vo",
  "US"
 ],
 "roebuck-pops-staples": [
  "Roebuck “Pops” Staples",
  "vo",
  "US"
 ],
 "kehinde-ouhuru": [
  "Kehinde O'Uhuru",
  "ashiko",
  ""
 ],
 "sule-ouhuru": [
  "Sulé O'Uhuru",
  "djembe, agogô",
  ""
 ],
 "gordy-ryan": [
  "Gordy Ryan",
  "junjung",
  ""
 ],
 "anne-gaelle-bisquay": [
  "Anne-Gaëlle Bisquay",
  "cello",
  "FR"
 ],
 "pierre-blanchard": [
  "Pierre Blanchard",
  "vln",
  "FR"
 ],
 "frederic-fymard": [
  "Frédéric Fymard",
  "vln",
  ""
 ],
 "marc-gilet": [
  "Marc Gilet",
  "cello",
  ""
 ],
 "vincent-pagliarin": [
  "Vincent Pagliarin",
  "vln",
  ""
 ],
 "turu-alexander": [
  "Turu Alexander",
  "perc",
  "US"
 ],
 "riley-bandy": [
  "Riley Bandy",
  "as",
  ""
 ],
 "steve-coleman": [
  "Steve Coleman",
  "as",
  "US"
 ],
 "alvester-garnett": [
  "Alvester Garnett",
  "perc",
  "US"
 ],
 "savion-glover": [
  "Savion Glover",
  "perc",
  "US"
 ],
 "graham-haynes": [
  "Graham Haynes",
  "tp",
  "US"
 ],
 "oliver-lake": [
  "Oliver Lake",
  "as",
  "US"
 ],
 "frank-morgan": [
  "Frank Morgan",
  "as",
  "US"
 ],
 "john-ormond": [
  "John Ormond",
  "b",
  "US"
 ],
 "aaron-walker": [
  "Aaron Walker",
  "perc",
  "US"
 ],
 "bazzi-bartholomew-gray": [
  "Bazzi Bartholomew Gray",
  "vo",
  ""
 ],
 "arthur-green": [
  "Arthur Green",
  "vo",
  ""
 ],
 "taro-okamoto": [
  "Taro Okamoto",
  "ds",
  "",
  "岡本太郎"
 ],
 "hideo-ichikawa": [
  "Hideo Ichikawa",
  "p",
  "JP",
  "市川秀男"
 ],
 "mitsuaki-furuno": [
  "Mitsuaki Furuno",
  "b",
  "",
  "古野光昭"
 ],
 "george-ohtsuka": [
  "George Ohtsuka",
  "perc",
  "JP",
  "ジョージ大塚"
 ],
 "nobu-saito": [
  "Nobu Saitō",
  "perc",
  "JP",
  "斎藤ノブ"
 ],
 "masahiko-osaka": [
  "Masahiko Ōsaka",
  "ds",
  "JP",
  "大坂昌彦"
 ],
 "yutaka-shiina": [
  "Yutaka Shiina",
  "p",
  "JP",
  "椎名豊"
 ],
 "motohiko-hino": [
  "Motohiko Hino",
  "ds",
  "JP",
  "日野元彦"
 ],
 "kunimitsu-inaba": [
  "Kunimitsu Inaba",
  "b",
  "JP",
  "稲葉国光"
 ],
 "masabumi-kikuchi": [
  "Masabumi Kikuchi",
  "key, p, ep",
  "JP",
  "菊地雅章"
 ],
 "hiroshi-murakami": [
  "Hiroshi Murakami",
  "perc",
  "JP",
  "村上寛"
 ],
 "yoshio-suzuki": [
  "Yoshio Suzuki",
  "b",
  "JP",
  "鈴木良雄"
 ],
 "yosuke-yamashita": [
  "Yosuke Yamashita",
  "p",
  "JP",
  "山下洋輔"
 ],
 "junko-onishi": [
  "Junko Onishi",
  "p",
  "JP",
  "大西順子"
 ],
 "ryo-kawasaki": [
  "Ryo Kawasaki",
  "g",
  "JP",
  "川崎燎"
 ],
 "akiko-yano": [
  "Akiko Yano",
  "vo",
  "JP",
  "矢野顕子"
 ],
 "toshiko-akiyoshi": [
  "Toshiko Akiyoshi",
  "arr, cond, p",
  "US",
  "穐吉敏子"
 ],
 "tetsuo-fushimi": [
  "Tetsuo Fushimi",
  "tp",
  "JP",
  "伏見哲夫"
 ],
 "tadayuki-harada": [
  "Tadayuki Harada",
  "bs",
  "JP",
  "原田忠幸"
 ],
 "akira-miyazawa": [
  "Akira Miyazawa",
  "ts",
  "JP",
  "宮沢昭"
 ],
 "hiroshi-okazaki": [
  "Hiroshi Okazaki",
  "as",
  "JP",
  "岡崎広志"
 ],
 "hiroshi-suzuki": [
  "Hiroshi Suzuki",
  "tb",
  "US",
  "鈴木弘"
 ],
 "shigeo-suzuki": [
  "Shigeo Suzuki",
  "as, woodwind",
  "JP",
  "鈴木重雄"
 ],
 "yoshiaki-masuo": [
  "Yoshiaki Masuo",
  "g",
  "JP",
  "増尾好秋"
 ],
 "takashi-asahi": [
  "Takashi Asahi",
  "fl",
  "JP",
  "旭孝"
 ],
 "yukio-eto": [
  "Yukio Etō",
  "fl",
  "JP",
  "衛藤幸雄"
 ],
 "kosuke-mine": [
  "Kōsuke Mine",
  "sax",
  "JP",
  "峰厚介"
 ],
 "masami-nakagawa": [
  "Masami Nakagawa",
  "fl",
  "JP",
  "中川昌三"
 ],
 "tadataka-nakazawa": [
  "Tadataka Nakazawa",
  "tuba",
  "JP",
  "中沢忠孝"
 ],
 "kunitoshi-shinohara": [
  "Kunitoshi Shinohara",
  "brass",
  "JP",
  "篠原国利"
 ],
 "shunzo-ohno": [
  "Shunzo Ohno",
  "tp",
  "JP",
  "大野俊三"
 ],
 "charlie-christian": [
  "Charlie Christian",
  "",
  "US"
 ],
 "gene-norman": [
  "Gene Norman",
  "",
  ""
 ],
 "chris-swansen": [
  "Chris Swansen",
  "",
  "US"
 ],
 "philip-bailey": [
  "Philip Bailey",
  "",
  "US"
 ],
 "luca-aquino": [
  "Luca Aquino",
  "",
  "IT"
 ],
 "arnett-cobb": [
  "Arnett Cobb",
  "",
  "US"
 ],
 "jimmy-witherspoon": [
  "Jimmy Witherspoon",
  "",
  "US"
 ],
 "ludwig-van-beethoven": [
  "Ludwig van Beethoven",
  "",
  "DE"
 ],
 "wolfgang-amadeus-mozart": [
  "Wolfgang Amadeus Mozart",
  "",
  "AT"
 ],
 "johnny-hawksworth": [
  "Johnny Hawksworth",
  "",
  "GB"
 ],
 "steve-reich": [
  "Steve Reich",
  "",
  "US"
 ]
});
  add(D.groups ||= {}, {
 "richie-vitale-quintet": [
  "Richie Vitale Quintet",
  "bartz:as:;tardo-hammer:p:;taro-okamoto:ds:;john-ray:b:;richie-vitale:flh:"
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
  "ray-bryant:p:;briley:ds:;jimmy-rowser:b:;pjjones:ds:;wendell-marshall:b:;betty-carter:vo:;jerome-richardson:fl:;tommy-bryant:b:;oliver-jackson:ds:;eddie-locke:ds:"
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
 ],
 "louis-armstrong-and-his-all-stars": [
  "Louis Armstrong & His All-Stars",
  "louis-armstrong:tp:;barney-bigard:cl:;barrett-deems:ds:;billy-kyle:p:;arvell-shaw:b:;trummy-young:tb:;velma-middleton:vo:;sy-oliver:cond:;george-barnes:g:;mort-herbert:b:;dave-mcrae:cl:;nick-tagg:org:;everett-barksdale:g:;edmond-hall:cl:;hank-damico:cl:;danny-barcelona:ds:;joe-darensbourg:cl:;anthony-gottuso:g:;russell-moore:tb:"
 ],
 "the-sy-oliver-choir": [
  "The Sy Oliver Choir",
  "sy-oliver:cond:;louis-armstrong:tp:;george-barnes:g:;barrett-deems:ds:;mort-herbert:b:;billy-kyle:p:;dave-mcrae:cl:;nick-tagg:org:;trummy-young:tb:;everett-barksdale:g:;edmond-hall:cl:;hank-damico:cl:"
 ],
 "russ-garcia-and-his-orchestra": [
  "Russ Garcia & His Orchestra",
  "russell-garcia:arr:;louis-armstrong:tp:"
 ],
 "hank-mobley-quintet": [
  "Hank Mobley Quintet",
  "hjones:p:;mobley:ts:;morgan:tp:;ataylor:ds:;doug-watkins:b:;charles-davis:sax:;higgins:ds:;sjones:b:;cedar-walton:p:"
 ],
 "charles-persip-and-the-jazz-statesmen": [
  "Charles Persip and The Jazz Statesmen",
  "golson:ts:;wkelly:p:;wilfred-middlebrooks:b:;morgan:tp:;charlie-persip:ds:;stan-levey:ds:;red-mitchell:b:;frank-rosolino:tb:;dick-shreve:p:;conte-candoli:tp:;bob-cooper:ts:"
 ],
 "the-montgomery-brothers": [
  "The Montgomery Brothers",
  "waymon-atkinson:ts:;joe-bradley:p:;hubbard:tp:;alonzo-johnson:ts:;buddy-montgomery:vib:;monk-montgomery:b:;wes-montgomery:g:;paul-parker:ds:;tony-bazley:ds:;harold-land:ts:;richie-crabtree:p:;benny-barth:ds:"
 ],
 "kenny-dorham-quintet": [
  "Kenny Dorham Quintet",
  "kenny-dorham:tp:;hjones:p:;oscar-pettiford:b:;roach:ds:;rollins:ts:;betty-glamann:harp:;kenny-drew:p:;garrison:b:;jimmy-heath:ts:;ataylor:ds:"
 ],
 "lou-donaldson-quintet": [
  "Lou Donaldson Quintet",
  "donald-byrd:tp:;lou-donaldson:as:;herman-foster:p:;john-peck-morrison:b:;ataylor:ds:"
 ],
 "donald-byrd-quintet": [
  "Donald Byrd Quintet",
  "donald-byrd:tp:;walter-davis-jr:p:;bobby-jaspar:woodwind:;ataylor:ds:;doug-watkins:b:"
 ],
 "the-prestige-all-stars": [
  "The Prestige All Stars",
  "kenny-burrell:g:;al-cohn:ts:;art-farmer:tp:;teddy-kotick:b:;hal-mckusick:as:;ed-thigpen:ds:;mal-waldron:p:"
 ],
 "the-jazztet": [
  "The Jazztet",
  "jlewis:arr:;art-farmer:tp:;golson:ts:;albert-tootie-heath:ds:;tom-mcintosh:tb:;cedar-walton:p:;tommy-williams:b:"
 ],
 "george-russell-sextet": [
  "George Russell Sextet",
  "cameron-brown:b:;albert-tootie-heath:ds:;bertil-lovgren:tp:;ray-pitts:ts:;george-russell:p:;brian-trentham:tb:;don-cherry:tp:"
 ],
 "the-new-eternal-rhythm-orchestra": [
  "The New Eternal Rhythm Orchestra",
  "don-cherry:fl:;moki-cherry:tambura:;fred-van-hove:p:;loes-macgillycutty:vo:;krzysztof-penderecki:cond:"
 ],
 "the-jazz-composers-orchestra": [
  "The Jazz Composer’s Orchestra",
  "don-cherry:perc:;frank-lowe:vo:;dewey-redman:vo:;carlos-ward:vo:;ed-blackwell:ds:;carla-bley:p:;pat-dixon:cello:;sharon-freeman:frh:;charlie-haden:b:;jack-jeffers:tuba:;leroy-jenkins:vln:;joan-kalisch:vln:;paul-motian:perc:;nan-newton:vln:;jane-robertson:cello:;brian-trentham:tb:"
 ],
 "mandingo-griot-society": [
  "Mandingo Griot Society",
  "hamid-drake:bell:;adam-rudolph:bell:;foday-musa-suso:donso ngɔni:;joe-thomas:b:;don-cherry:tp:"
 ],
 "the-oscar-peterson-trio": [
  "The Oscar Peterson Trio",
  "ray-brown:b:;oscar-peterson:p:;clark-terry:tp:;ed-thigpen:ds:;j-c-heard:ds:;lester-young:ts:;barney-kessel:g:;herb-ellis:g:;getz:ts:;roy-eldridge:tp:;jo-jones:ds:;sonny-stitt:as:"
 ],
 "national-philharmonic-orchestra": [
  "National Philharmonic Orchestra",
  "raymond-leppard:cond:;wynton-marsalis:tp:"
 ],
 "english-chamber-orchestra": [
  "English Chamber Orchestra",
  "raymond-leppard:cond:;wynton-marsalis:tp:;edita-gruberova:vo:;charles-tunnell:cello:"
 ],
 "eastman-wind-ensemble": [
  "Eastman Wind Ensemble",
  "donald-hunsberger:cond:;wynton-marsalis:tp:"
 ],
 "orchestra-of-st-lukes": [
  "Orchestra of St. Luke’s",
  "john-nelson:cond:;wynton-marsalis:tp:;kathleen-battle:vo:;anthony-newman:harpsichord:;robert-sadin:cond:"
 ],
 "anke-helfrich-trio": [
  "Anke Helfrich Trio",
  "anke-helfrich:arr:;dejan-terzic:perc:;martin-gjakonovski:b:;roy-hargrove:tp:"
 ],
 "woody-herman-and-the-herd": [
  "Woody Herman & the Herd",
  "woody-herman:cond:;roy-caton:tp:;jerry-dorn:tb:;don-fagerquist:tp:;urbie-green:tb:;dick-hafer:ts:;sonny-igoe:ds:;johnny-macombe:tp:;dave-mckenna:p:;doug-mettome:tp:;charlie-parker:as:;bill-perkins:ts:;kenny-pinson:ts:;sam-staff:bs:;red-wootten:b:"
 ],
 "red-garland-trio": [
  "Red Garland Trio",
  "pchambers:b:;coltrane:ts:;garland:p:;ataylor:ds:;rcarter:b:;pjjones:ds:"
 ],
 "the-ray-draper-quintet": [
  "The Ray Draper Quintet",
  "gil-coggins:p:;coltrane:ts:;jimmy-spanky-debrest:b:;ray-draper:tuba:;larry-ritchie:ds:"
 ],
 "the-red-garland-quintet": [
  "The Red Garland Quintet",
  "donald-byrd:tp:;coltrane:ts:;garland:p:;george-joyner:b:;ataylor:ds:"
 ],
 "thelonious-monk-quintet": [
  "Thelonious Monk Quintet",
  "pheath:b:;willie-jones:ds:;monk:p:;rollins:ts:;jwatkins:frh:"
 ],
 "the-modern-jazz-quartet": [
  "The Modern Jazz Quartet",
  "kclarke:ds:;pheath:b:;mjackson:vib:;jlewis:p:;rollins:ts:;blakey:ds:;kenny-drew:p:;miles:p:;roy-haynes:ds:"
 ],
 "hank-mobley-quartet": [
  "Hank Mobley Quartet",
  "blakey:ds:;mobley:ts:;hsilver:p:;doug-watkins:b:"
 ],
 "max-roach-quartet": [
  "Max Roach Quartet",
  "walter-davis-jr:p:;mobley:ts:;roach:ds:;franklin-skeete:b:"
 ],
 "the-gil-evans-orchestra": [
  "The Gil Evans Orchestra",
  "gevans:arr:;cannonball:as:;joe-bennett:tb:;blakey:ds:;pchambers:b:;johnny-coles:tp:;tom-mitchell:tb:;louis-r-mucci:tp:;harvey-philips:tuba:;frank-rehak:tb:;ernie-royal:tp:;jerry-sanfino:reeds:;jwatkins:frh:;chuck-wayne:g:;barber:tuba:;phil-bodner:reeds:;pjjones:ds:;clyde-reasinger:tp:;george-adams:woodwind:;rob-crowder:ds:;hino:tp:;pete-levin:key:;gerry-niewood:woodwind:;don-pate:b:;lew-soloff:tp:;bob-stewart:tuba:"
 ],
 "cannonball-adderley-quartet": [
  "Cannonball Adderley Quartet",
  "cannonball:as:;pchambers:b:;cobb:ds:;wkelly:p:;albert-tootie-heath:ds:;pheath:b:"
 ],
 "kenny-dorham-septet": [
  "Kenny Dorham Septet",
  "cannonball:as:;david-amram:frh:;pchambers:b:;cobb:ds:;kenny-dorham:tp:;cecil-payne:bs:;cedar-walton:p:;pjjones:ds:"
 ],
 "the-latin-jazz-quintet": [
  "The Latin Jazz Quintet",
  "juan-amalbert:perc:;gene-casey:p:;eric-dolphy:as:;bill-ellington:b:;manuel-ramos:ds:;charlie-simons:vib:"
 ],
 "the-wynton-kelly-trio": [
  "The Wynton Kelly Trio",
  "pchambers:b:;cobb:ds:;jhenderson:ts:;wkelly:p:;wes-montgomery:g:"
 ],
 "sir-charles-thompson-and-his-band": [
  "Sir Charles Thompson and His Band",
  "aaron-bell:b:;emmett-berry:tp:;coleman-hawkins:ts:;osie-johnson:ds:;steve-jordan:g:;benny-morton:tb:;sir-charles-thompson:p:;earle-warren:as:"
 ],
 "billy-byers-and-his-orchestra": [
  "Billy Byers & His Orchestra",
  "billy-byers:arr:;jim-buffington:frh:;arnold-eidus:vln:;bert-fisch:vln:;bernie-greenhouse:cello:;coleman-hawkins:ts:;sid-jekowsky:cl:;osie-johnson:ds:;hjones:p:;stan-kraft:vln:;phil-kraus:bell:;jack-lesberg:b:;seymour-miroff:vln:;dave-newman:vln:;george-ricci:cello:;alvin-rudnitsky:vln:;dave-sarser:vln:;ed-sodero:cello:;marty-wilson:glockenspiel:;don-butterfield:tuba:;barry-galbraith:g:;urbie-green:tb:;milt-hinton:b:;leo-kruczek:vln:;harry-lookofsky:vln:;tom-mitchell:tb:;jimmy-nottingham:tp:;fred-ohms:tb:;jack-satterfield:tb:;alan-shulman:cello:;isadore-zir:vln:;al-cohn:ts:;bernie-glow:tp:;sam-marowitz:as:;hal-mckusick:as:;lou-oles:tp:;ernie-royal:tp:;sol-schlinger:bs:;charlie-shavers:tp:;zoot-sims:ts:;nick-travis:tp:;chauncey-welsch:tb:;julius-baker:fl:;phil-bodner:oboe:;max-cahn:vln:;max-hollander:vln:;edgardo-sodero:cello:"
 ],
 "clark-terry-sextet": [
  "Clark Terry Sextet",
  "dave-bailey:ds:;gene-bertoncini:g:;bill-crow:b:;roger-kellaway:p:;clark-terry:tp:;ben-webster:ts:"
 ],
 "johnny-smith-quintet": [
  "Johnny Smith Quintet",
  "getz:ts:;sanford-gold:p:;don-lamond:ds:;eddie-safranski:b:;johnny-smith:g:;arnold-fishkind:b:;paul-quinichette:ts:;zoot-sims:ts:"
 ],
 "the-dave-brubeck-quartet": [
  "The Dave Brubeck Quartet",
  "dave-brubeck:p:;ron-crotty:b:;lloyd-davis:ds:;paul-desmond:as:;wyatt-ruther:b:"
 ],
 "gerry-mulligan-and-his-orchestra": [
  "Gerry Mulligan and His Orchestra",
  "bill-crow:b:;don-ferrara:tp:;mulligan:bs:;jon-eardley:tp:;john-peck-morrison:b:"
 ],
 "gerry-mulligan-quartet": [
  "Gerry Mulligan Quartet",
  "dave-bailey:ds:;chet-baker:tp:;henry-grimes:b:;mulligan:bs:"
 ],
 "the-dave-brubeck-trio": [
  "The Dave Brubeck Trio",
  "dave-brubeck:p:;alan-dawson:ds:;mulligan:bs:;jack-six:b:"
 ],
 "the-three-sounds": [
  "The Three Sounds",
  "nat-adderley:tp:;bill-dowdy:ds:;johnny-griffin:ts:;gene-harris:p:;andy-simpkins:b:;lou-donaldson:as:"
 ],
 "johnny-griffin-sextet": [
  "Johnny Griffin Sextet",
  "pepper-adams:bs:;donald-byrd:tp:;kenny-drew:p:;johnny-griffin:ts:;pjjones:ds:;wilbur-ware:b:;albert-tootie-heath:ds:;sjones:b:;wkelly:p:;blue-mitchell:tp:;julian-priester:tb:"
 ],
 "thelonious-monk-quartet": [
  "Thelonious Monk Quartet",
  "ahmed-abdul-malik:b:;johnny-griffin:ts:;roy-haynes:ds:;monk:p:"
 ],
 "bennie-green-quintet": [
  "Bennie Green Quintet",
  "larry-gales:b:;bennie-green:tb:;johnny-griffin:ts:;junior-mance:p:;briley:ds:;pchambers:b:"
 ],
 "passport": [
  "Passport",
  "brian-auger:org:;curt-cress:ds:;klaus-doldinger:ts:;johnny-griffin:ts:;volker-kriegel:g:;wolfgang-schmid:b:;kristian-schultze:p:;pete-york:perc:;alexis-korner:g:;philip-catherine:g:;buddy-guy:g:;les-mccann:ep:"
 ],
 "new-york-contemporary-five": [
  "New York Contemporary Five",
  "hal-dodson:b:;david-izenzon:b:;ken-mcintyre:reeds:;howard-mcrae:ds:;ronnie-boykins:b:;ted-curson:tp:;sunny-murray:ds:;archie-shepp:ts:;john-tchicai:as:;don-cherry:tp:"
 ],
 "cannonball-adderley-sextet": [
  "Cannonball Adderley Sextet",
  "cannonball:as:;nat-adderley:tp:;louis-hayes:ds:;sjones:b:;yusef-lateef:oboe:;zawinul:p:"
 ],
 "the-charles-lloyd-quartet": [
  "The Charles Lloyd Quartet",
  "dejohnette:ds:;jarrett:p:;charles-lloyd:ts:;cecil-mcbee:b:;ron-mcclure:b:;garnett-brown:tb:;chico-hamilton:ds:;albert-stinson:b:;gabor-szabo:g:"
 ],
 "steps-ahead": [
  "Steps Ahead",
  "warren-bernhardt:key:;michael-brecker:sax:;peter-erskine:perc:;eddie-gomez:b:;mike-mainieri:perc:;craig-peyton:key:;chuck-loeb:g:;tony-levin:chapman stick:"
 ],
 "yosuke-yamashita-new-york-trio": [
  "Yosuke Yamashita New York Trio",
  "pheeroan-aklaff:ds:;joe-lovano:ts:;cecil-mcbee:b:;yosuke-yamashita:p:"
 ],
 "the-benny-golson-quartet": [
  "The Benny Golson Quartet",
  "rcarter:b:;tommy-flanagan:p:;golson:ts:;ataylor:ds:"
 ],
 "the-brother-jack-mcduff-quartet": [
  "The Brother Jack McDuff Quartet",
  "golson:arr:;gbenson:g:;joe-dukes:perc:;red-holloway:ts:;brother-jack-mcduff:org:"
 ],
 "jim-chapin-ensemble": [
  "Jim Chapin Ensemble",
  "chuck-andrus:b:;billy-byers:tb:;jim-chapin:ds:;don-stratton:tp:;sonny-truitt:p:;phil-woods:as:"
 ],
 "phil-woods-quartet": [
  "Phil Woods Quartet",
  "teddy-kotick:b:;nick-stabulas:ds:;john-williams:p:;phil-woods:as:;gene-quill:as:;george-syran:p:"
 ],
 "the-guitar-choir": [
  "The Guitar Choir",
  "john-carisi:arr:;billy-bauer:g:;bob-brookmeyer:tb:;howard-collins:g:;barry-galbraith:g:;milt-hinton:b:;osie-johnson:ds:;tommy-kay:g:;jimmy-raney:g:;phil-woods:as:;mousey-alexander:ds:;allen-hanlon:g:;teddy-kotick:b:"
 ],
 "phil-woods-and-his-european-rhythm-machine": [
  "Phil Woods and his European Rhythm Machine",
  "gordon-beck:p:;daniel-humair:ds:;henri-texier:b:;phil-woods:as:"
 ],
 "thelonious-monk-trio": [
  "Thelonious Monk Trio",
  "blakey:ds:;gary-mapp:b:;monk:p:;roach:ds:"
 ],
 "les-double-six": [
  "Les Double Six",
  "kclarke:ds:;dizzy-gillespie:tp:;michelot:b:;bud-powell:p:;claudine-barge:vo:;jean-claude-briodin:vo:;christiane-legrand:vo:;eddy-louiss:vo:;mimi-perrin:vo:;robert-smart:vo:;ward-swingle:vo:;barron:p:;rudy-collins:ds:;james-moody:ts:;chris-white:b:"
 ],
 "gary-mcfarland-and-his-orchestra": [
  "Gary McFarland and His Orchestra",
  "gary-mcfarland:arr:;julien-barber:vln:;rdavis:b:;bevans:p:;allan-goldberg:vln:;jim-hall:g:;aaron-juvelier:cello:;ed-shaughnessy:ds:;spencer-sinatra:woodwind:;joseph-tekula:cello:;phil-woods:cl:"
 ],
 "bill-evans-trio": [
  "Bill Evans Trio",
  "claus-ogerman:arr:;larry-bunker:ds:;bevans:p:;chuck-israels:b:;grady-tate:ds:;dejohnette:ds:;eddie-gomez:b:;scott-lafaro:b:;paul-motian:ds:"
 ],
 "sonny-criss-quartet": [
  "Sonny Criss Quartet",
  "cranshaw:b:;sonny-criss:as:;ole-hansen:tb:;wkelly:p:;walter-perkins:ds:"
 ],
 "tommy-flanagan-trio": [
  "Tommy Flanagan Trio",
  "tommy-flanagan:p:;elvin:ds:;wilbur-little:b:;george-mraz:b:"
 ],
 "louis-armstrong-and-his-band": [
  "Louis Armstrong and His Band",
  "dave-brubeck:p:;joe-morello:ds:;eugene-wright:b:;louis-armstrong:vo:;trummy-young:tb:"
 ],
 "lambert-hendricks-and-ross": [
  "Lambert, Hendricks & Ross",
  "dave-brubeck:p:;joe-morello:ds:;eugene-wright:b:;louis-armstrong:vo:;trummy-young:tb:"
 ],
 "the-trio": [
  "The Trio",
  "kclarke:ds:;hjones:p:;wendell-marshall:b:;eddie-jones:b:;herbie-mann:fl:;joe-wilder:tp:;donald-byrd:tp:;matty-dice:tp:;jerome-richardson:ts:"
 ],
 "dollar-brand-trio": [
  "Dollar Brand Trio",
  "johnny-gertze:b:;abdullah-ibrahim:p:;makaya-ntshoko:ds:"
 ],
 "the-dave-bailey-quintet": [
  "The Dave Bailey Quintet",
  "dave-bailey:ds:;billy-gardner:p:;grant-green:g:;frank-haynes:ts:;ben-tucker:b:"
 ],
 "the-art-farmer-quartet": [
  "The Art Farmer Quartet",
  "art-farmer:flh:;jim-hall:g:;pete-la-roca:ds:;steve-swallow:b:;walter-perkins:ds:"
 ],
 "kronos-quartet": [
  "Kronos Quartet",
  "hank-dutt:vln:;david-harrington:vln:;joan-jeanrenaud:cello:;john-sherba:vln:;pat-metheny:g:"
 ],
 "the-free-spirits": [
  "The Free Spirits",
  "dennis-chambers:ds:;joey-defrancesco:org:;mclaughlin:g:"
 ],
 "the-red-norvo-trio": [
  "The Red Norvo Trio",
  "tal-farlow:g:;charles-mingus:b:;red-norvo:vib:"
 ],
 "kenny-drew-trio": [
  "Kenny Drew Trio",
  "pchambers:b:;kenny-drew:p:;pjjones:ds:"
 ],
 "toshiko-mariano-and-her-big-band": [
  "Toshiko Mariano and Her Big Band",
  "toshiko-akiyoshi:arr:;takeshi-aoki:tb:;pchambers:b:;cobb:ds:;tetsuo-fushimi:tp:;tadayuki-harada:bs:;hino:tp:;teruhiko-kataoka:tb:;charlie-mariano:as:;mitsuhiko-matsumoto:tb:;sleepy-matsumoto:ts:;akira-miyazawa:ts:;hisao-mori:tp:;hiroshi-okazaki:as:;hiroshi-suzuki:tb:;shigeo-suzuki:as:;shigeru-takemura:tp:"
 ],
 "karl-berger-company": [
  "Karl Berger Company",
  "karl-berger:vib:;ed-blackwell:ds:;holland:b:;carlos-ward:fl:"
 ],
 "muun-music-universe": [
  "Muun Music Universe",
  "karl-berger:perc:;holland:b:;betty-macdonald:vln:;ilene-marder:fl:;bob-moses:perc:;tom-schmidt:b:;ingrid-sertso:perc:;eva-berger:vo:;savia-berger:vo:"
 ],
 "brian-melvins-nightfood": [
  "Brian Melvin's Nightfood",
  "aushim-chaudhuri:perc:;jon-davis:p:;jim-loveless:steelpan:;brian-melvin:ds:;paul-mousavizadeh:g:;jeff-osammon:key:;jaco-pastorius:b:;rick-smith:sax:"
 ],
 "the-horace-silver-trio": [
  "The Horace Silver Trio",
  "hsilver:p:;blakey:ds:;pheath:b:;louis-sabu-martinez:perc:"
 ],
 "howard-rumseys-lighthouse-all-stars": [
  "Howard Rumsey’s Lighthouse All-Stars",
  "conte-candoli:tp:;bill-perkins:ts:;roach:ds:;frank-rosolino:tb:;howard-rumsey:b:;dick-shreve:p:;bob-cooper:ts:;stan-levey:ds:"
 ],
 "booker-little-4": [
  "Booker Little 4",
  "gcoleman:ts:;art-davis:b:;tommy-flanagan:p:;booker-little:tp:;roach:ds:"
 ],
 "sonny-clark-trio": [
  "Sonny Clark Trio",
  "sonny-clark:p:;george-duvivier:b:;roach:ds:"
 ],
 "the-herbie-hancock-trio": [
  "The Herbie Hancock Trio",
  "rcarter:b:;hancock:p:;tony:ds:"
 ],
 "geri-allen-trio": [
  "Geri Allen Trio",
  "geri-allen:p:;rcarter:b:;tony:ds:"
 ],
 "jef-gilson-et-son-ensemble": [
  "Jef Gilson et son ensemble",
  "jean-charles-capon:cello:;luis-fuentes:tb:;jef-gilson:p:;pjjones:ds:;guy-pedersen:b:;benny-vasseur:tb:;jean-francois-catoire:b:;jean-louis-chautemps:ss:"
 ],
 "the-richard-davis-trio": [
  "The Richard Davis Trio",
  "joe-beck:g:;rdavis:b:;dejohnette:ds:"
 ],
 "marilyn-crispell-trio": [
  "Marilyn Crispell Trio",
  "marilyn-crispell:p:;paul-motian:ds:;workman:b:"
 ],
 "duke-ellington-and-his-orchestra": [
  "Duke Ellington and His Orchestra",
  "aaron-bell:b:;duke-ellington:p:;sam-woodyard:ds:"
 ],
 "the-mills-brothers": [
  "The Mills Brothers",
  "al-aarons:tp:;count-basie:p:;eric-dixon:ts:;frank-foster:ts:;charlie-fowlkes:bs:;freddie-green:g:;bill-hughes:tb:;norman-keenan:b:;grover-mitchell:tb:;bobby-plater:as:;ernie-royal:tp:;marshall-royal:as:"
 ],
 "wdr-big-band-koln": [
  "WDR Big Band Köln",
  "marcos-silva:cond:;henning-berg:tb:;philip-catherine:g:;roy-deuvall:tb:;jon-eardley:tp:;trilok-gurtu:perc:;philip-gustafson:frh:;david-horler:tb:;jupp-keuser:tp:;rick-kiefer:tp:;bernt-laukamp:tb:;richard-lister:tuba:;airto:perc:;klaus-osterloh:tp:;paul-peucker:reeds:;bora-rokovic:p:;rolf-romer:reeds:;david-rosenberg:ds:;harald-rosenstein:reeds:;greg-ruvolo:tp:;freddy-santiago:perc:;alan-skidmore:reeds:;jonny-teupen:tuba:;radovan-vlatkovic:frh:;jean-warland:b:;heiner-wiberny:reeds:"
 ],
 "the-monday-night-orchestra": [
  "The Monday Night Orchestra",
  "george-adams:ts:;hiram-bullock:g:;cinelu:perc:;mark-egan:b:;gevans:p:;miles-evans:tp:;chris-hunter:as:;howard-johnson:wind instruments:;pete-levin:key:;tom-bones-malone:tb:;adam-nussbaum:ds:;shunzo-ohno:tp:;hannibal-marvin-peterson:tp:;lew-soloff:tp:"
 ],
 "sun-ra-quartet": [
  "Sun Ra Quartet",
  "luqman-ali:ds:;john-gilmore:ts:;michael-ray:tp:;sun-ra:key:"
 ],
 "the-sun-ra-arkestra": [
  "The Sun Ra Arkestra",
  "hayes-burnett:b:;samarai-celestial:ds:;john-gilmore:ts:;sun-ra:ds:;charles-davis:bs:;michael-ray:tp:"
 ],
 "frank-de-vol-and-his-orchestra": [
  "Frank De Vol and His Orchestra",
  "frank-de-vol:cond:;getz:sax:;ella-fitzgerald:vo:"
 ],
 "the-riverside-jazz-stars": [
  "The Riverside Jazz Stars",
  "pchambers:b:;kenny-dorham:tp:;wkelly:p:;roach:ds:;rollins:ts:;abbey-lincoln:vo:"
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
 "jimmy-strong": "",
 "rip-bassett": "",
 "joe-walker": "",
 "albert-washington": "",
 "bill-wilson": "",
 "victor-arno": "",
 "frank-beach": "",
 "tony-rizzi": "",
 "george-barnes": "George Barnes (musician)",
 "dave-mcrae": "",
 "nick-tagg": "",
 "george-van-eps": "George Van Eps",
 "justin-gordon": "",
 "moe-schneider": "",
 "anthony-gottuso": "",
 "james-johnson": "",
 "jimmy-bunn": "",
 "bob-kesterson": "",
 "roy-porter": "Roy Porter (drummer)",
 "j-c-heard": "J. C. Heard",
 "john-brown": "",
 "john-brown-2": "",
 "joe-gayles": "",
 "ted-kelly": "",
 "george-nicholas": "",
 "william-sheperd": "",
 "william-shepherd": "",
 "lou-hackney": "",
 "joe-carroll-2": "Joe Carroll (singer)",
 "bernie-griggs": "",
 "marty-flax": "",
 "ermit-perry": "",
 "cy-bernard": "",
 "jack-cascales": "",
 "walter-edelstein": "",
 "askell-issenbuth": "",
 "dick-kenny": "",
 "philip-shuken": "",
 "jake-shulman-ment": "",
 "harold-smith": "",
 "harry-steinfeld": "",
 "shirley-thompson": "",
 "barbara-whitney": "",
 "humberto-morales": "",
 "humberto-canto": "",
 "ermet-perry": "",
 "al-bartee": "",
 "george-bledsoe": "",
 "clyde-dunn": "",
 "eddie-lambert": "",
 "chris-powell": "",
 "duke-wells": "",
 "ace-tisone": "",
 "ellis-tollin": "",
 "mel-vines": "",
 "william-boucaya": "",
 "al-hayes": "",
 "henri-bernard": "",
 "henri-jouot": "",
 "bill-tamper": "",
 "fernand-verstraete": "",
 "walter-williams": "",
 "andre-debonneville": "",
 "herb-mullins": "",
 "leo-blevins": "",
 "nicky-hill": "",
 "dick-shreve": "",
 "waymon-atkinson": "",
 "joe-bradley": "",
 "paul-parker": "",
 "tony-bazley": "",
 "al-de-risi": "",
 "ed-armour": "",
 "willie-wilson": "",
 "bob-neel": "",
 "peter-littman": "",
 "sam-cytron": "",
 "jacques-gasselin": "",
 "victor-gottlieb": "",
 "george-kast": "",
 "lou-kievman": "",
 "paul-robyn": "",
 "paul-shure": "",
 "ray-kramer": "",
 "edgar-lustgarten": "",
 "kurt-reher": "",
 "frank-campo": "",
 "bobby-white": "",
 "bob-corwin": "",
 "gene-voctory": "",
 "amadeo-thommasi": "",
 "pino-urso": "",
 "leon-cohen": "",
 "hank-freeman": "",
 "alan-ross": "",
 "richie-goldberg": "",
 "g-t-hogan": "G.T. Hogan",
 "clarence-jones": "",
 "arnold-buddy-enlow": "",
 "charlie-davis": "",
 "j-c-moses": "J. C. Moses",
 "jimmy-zitano": "",
 "john-peck-morrison": "Peck Morrison",
 "tony-waters": "",
 "michael-howell": "",
 "lois-colin": "",
 "james-vass": "",
 "winterton-garvey": "",
 "richard-locker": "",
 "maxine-roach": "",
 "veronica-salas": "",
 "veronica-sales": "",
 "judi-singh": "",
 "pat-patrick": "Laurdine Patrick",
 "don-pickett": "",
 "dee-ervin": "",
 "king-errisson": "",
 "charles-loper": "",
 "al-vescovo": "",
 "bob-west": "",
 "miles-grayson": "",
 "john-cyr": "",
 "jack-redmond": "",
 "stanley-gilbert": "",
 "herb-lovelle": "Herbie Lovelle",
 "james-forman": "",
 "wladi-cermac": "",
 "robert-demmer": "",
 "johann-fuchs": "",
 "heinz-fussganger": "",
 "herbert-heide": "",
 "garney-hicks": "",
 "jula-koch": "",
 "erich-koritschoner": "",
 "hans-low": "",
 "bruno-mayr": "",
 "kurt-plaschka": "",
 "wolfgang-reichert": "",
 "bruno-schimann": "",
 "dagmar-sothje": "",
 "walter-topf": "",
 "gerhard-zatschek": "",
 "island-ostlund": "",
 "joe-newman": "Joe Newman (trumpeter)",
 "willie-rodriguez": "",
 "orville-harrison": "",
 "fred-lyman": "",
 "brian-trentham": "",
 "loes-macgillycutty": "",
 "pat-dixon": "",
 "nan-newton": "",
 "jane-robertson": "",
 "selcuk-sun": "",
 "joe-thomas": "",
 "murrey-harman": "",
 "joe-cain": "",
 "frank-anderson": "",
 "billy-pierce": "Bill Pierce (saxophonist)",
 "charles-tunnell": "",
 "wes-anderson": "",
 "tomoyuki-shima": "",
 "james-l-mack": "",
 "andre-hayward": "",
 "karen-andrie": "",
 "eleanor-angel": "",
 "cynthia-baer": "",
 "jenny-bifano": "",
 "ben-blechman": "",
 "pat-burnham": "",
 "sally-dalke": "",
 "tom-derthick": "",
 "aria-disalvio": "",
 "kenneth-harrison": "",
 "sarah-hart": "",
 "carol-kutsch": "",
 "daniel-levitov": "",
 "stan-poplin": "",
 "st-bass": "",
 "alice-talbot": "",
 "ray-brown-2": "Raymond Harry Brown",
 "carla-casarano": "",
 "jimmy-carroll": "",
 "max-hollander": "",
 "milton-lomask": "",
 "frank-miller": "Frank Miller (cellist)",
 "meyer-rosen": "",
 "myor-rosen": "",
 "jose-mangual": "",
 "luis-miranda": "",
 "jack-lawlor": "",
 "joe-macdonald": "",
 "bill-wellington": "",
 "jimmy-pratt": "",
 "jerry-dorn": "",
 "johnny-macombe": "",
 "bill-perkins": "Bill Perkins (saxophonist)",
 "kenny-pinson": "",
 "sam-staff": "",
 "red-wootten": "",
 "johnny-splawn": "",
 "larry-ritchie": "",
 "george-joyner": "",
 "donald-bailey": "",
 "marshall-thompson": "",
 "maria-booker": "",
 "frank-cuomo": "",
 "michelin-prell": "",
 "dave-mcdaniel": "",
 "david-amaro": "",
 "ralph-humphrey": "",
 "joseph-vitarelli": "",
 "michiko-hill": "",
 "lee-moran": "",
 "leo-kruczek": "",
 "george-ricci": "",
 "joe-bennett": "",
 "harvey-philips": "",
 "jerry-sanfino": "",
 "clyde-reasinger": "",
 "juan-amalbert": "",
 "gene-casey": "",
 "bill-ellington": "",
 "manuel-ramos": "",
 "charlie-simons": "",
 "jorn-elniff": "",
 "eeko": "",
 "mike-lawrence": "",
 "kousuke-mine": "",
 "yoshiyuki-nakamura": "",
 "don-waldrop": "",
 "arthur-phipps": "",
 "jim-lucht": "",
 "norman-williams": "",
 "rudy-rutherford": "",
 "louis-taylor": "",
 "dexter-hall": "",
 "jerry-elliott": "",
 "leroy-jackson": "",
 "clifford-juicy-owens": "",
 "sir-charles-thompson": "Charles Thompson (jazz)",
 "les-strand": "",
 "bert-fisch": "",
 "bernie-greenhouse": "",
 "sid-jekowsky": "",
 "stan-kraft": "",
 "seymour-miroff": "",
 "dave-newman": "",
 "alvin-rudnitsky": "",
 "dave-sarser": "",
 "ed-sodero": "",
 "marty-wilson": "",
 "fred-ohms": "",
 "jack-satterfield": "",
 "isadore-zir": "",
 "lou-oles": "",
 "max-cahn": "",
 "edgardo-sodero": "",
 "teagle-fleming": "",
 "earl-wormack": "",
 "jimmy-miller": "",
 "charlie-perry": "",
 "blanchie-birdsong": "",
 "freddy-dutton": "",
 "sperie-karas": "",
 "norman-carr": "",
 "jacob-glick": "",
 "alan-martin": "",
 "bruce-rogers": "",
 "gerald-tarack": "",
 "ray-alonge": "",
 "ray-beckenstein": "",
 "eddie-caine": "",
 "arthur-clarke": "",
 "jose-paulo": "",
 "romeo-penque": "",
 "tony-studd": "",
 "paul-ballerina": "",
 "mike-pacheco": "",
 "patrice-anderson": "",
 "audrey-desilva": "",
 "clifton-foster": "",
 "stephen-gehl": "",
 "greg-mazmanian": "",
 "dan-smiley": "",
 "john-tenney": "",
 "emily-van-valkenburgh": "",
 "lloyd-davis": "",
 "robert-prince": "",
 "al-richmond": "",
 "john-beal": "",
 "paul-faulise": "",
 "jack-jennings": "",
 "george-marge": "",
 "tony-miranda": "",
 "robert-tricarico": "",
 "frank-bruno": "",
 "bill-lavorgna": "",
 "dorio-ferreira": "",
 "jerry-fuller": "",
 "jimmy-reider": "",
 "danny-stiles": "",
 "bill-takas": "",
 "gary-mulligan": "",
 "alec-dorsey": "",
 "wesley-landers": "",
 "billy-massey": "",
 "doc-bagby": "",
 "john-houston": "",
 "john-hunt": "",
 "humberto-molares": "",
 "ernie-shepard": "",
 "charlie-bateman": "",
 "al-pollen": "",
 "george-brown": "",
 "arthur-harper": "",
 "johnny-patton": "",
 "earle-henderson": "",
 "niels-bronsted": "",
 "joel-freedman": "",
 "bill-folwell": "",
 "michel-sampson": "",
 "raymond-patterson": "",
 "mary-parks": "",
 "bert-decoteaux": "",
 "hal-dodson": "",
 "howard-mcrae": "",
 "father-norman-oconnor": "",
 "dennis-charles": "",
 "frank-charles": "",
 "chicago-beauchamps": "",
 "julio-finn": "",
 "djibrill": "",
 "bob-reid": "",
 "hugh-lawson": "Hugh Lawson (jazz pianist)",
 "herman-wright": "",
 "tate-houston": "",
 "john-hormon": "",
 "ray-mckinny": "",
 "vincent-pitts": "",
 "henry-duncan": "",
 "james-madison": "",
 "william-burton": "",
 "charles-greenlee": "Charles Greenlee (musician)",
 "abdullah-rafik": "",
 "michael-fleming": "",
 "crystal-joy": "",
 "eddie-mathias": "",
 "charles-crosby": "",
 "steve-novosel": "",
 "julien-barber": "",
 "alfred-brown": "",
 "winston-collymore": "",
 "richard-elias": "",
 "harold-furmansky": "",
 "joseph-malignaggi": "",
 "george-ockner": "",
 "matthew-raimondi": "",
 "anthony-sophos": "",
 "gerald-brown": "",
 "daniel-jones": "",
 "joe-texidor": "",
 "jeff-mironov": "",
 "judd-miller": "",
 "jay-anderson": "",
 "keith-copland": "",
 "ludwig-gotz": "",
 "achim-hartmann": "",
 "guido-joris": "",
 "bruno-muller": "",
 "peter-sagurna": "",
 "thomas-vogel": "",
 "dieter-bilsheim": "",
 "christian-grabandt": "",
 "andreas-grossmann": "",
 "klaus-marmulla": "",
 "paul-shigihara": "",
 "rudy-bird": "",
 "scott-lee": "",
 "ronald-e-carbone": "",
 "geoff-nuttall": "",
 "paul-peabody": "",
 "john-pintavalle": "",
 "louise-schulman": "",
 "mark-orrin-shuman": "",
 "joel-smirnoff": "",
 "mark-belair": "",
 "rob-botti": "",
 "charles-russo": "",
 "dennis-smylie": "",
 "tom-christensen": "",
 "jon-clark": "",
 "lois-martin": "",
 "emily-mitchell": "",
 "sara-parkins": "",
 "bill-elton": "",
 "joe-dukes": "",
 "rune-falk": "",
 "karl-nystrom": "",
 "bengt-olsson": "",
 "lars-sloglund": "",
 "torsten-wennberg": "",
 "james-tyrell": "",
 "john-barnes": "",
 "david-shields": "",
 "maxine-waters": "",
 "laymon-jackson": "",
 "cleopas-mopedido-morris": "",
 "bill-gardner": "",
 "chuck-andrus": "",
 "sonny-truitt": "",
 "burgher-jones": "",
 "howard-collins": "",
 "tommy-kay": "",
 "allen-hanlon": "",
 "granville-roker": "",
 "markie-markowitz": "",
 "bob-paige": "",
 "george-taitt": "",
 "billy-smith": "",
 "danny-quebec-west": "",
 "gary-mapp": "",
 "claudine-barge": "",
 "robert-smart": "",
 "allan-goldberg": "",
 "aaron-juvelier": "",
 "spencer-sinatra": "",
 "joseph-tekula": "",
 "osvaldo-martinez": "",
 "peter-phillips": "",
 "george-devens": "",
 "buck-clarke": "",
 "william-warnick-iii": "",
 "marie-hence": "",
 "ronald-lipscomb": "",
 "harry-smyles": "",
 "danny-johnson": "",
 "rob-barnes": "",
 "bobby-clay": "",
 "fred-gripper": "",
 "fred-hardy": "",
 "peter-oliver-norman": "",
 "lee-c-thomas": "",
 "ladji-camara": "",
 "omar-clay": "",
 "louis-smith": "Louis Smith (musician)",
 "michal-baranski": "",
 "chris-amberger": "",
 "ole-hansen": "",
 "frank-haynes": "",
 "chuck-lampkin": "",
 "frank-grant": "",
 "steve-lacey": "",
 "ursula-anders": "",
 "james-slaughter": "",
 "renaud-simmons": "",
 "benjamin-franklin-carter": "",
 "antenett-goodman-ray": "",
 "joan-marie-johnson": "",
 "lareine-lamar": "",
 "lawrence-marshall": "",
 "gail-nelson": "",
 "ron-steward": "",
 "victor-pantoja": "",
 "thomas-howard": "",
 "bebeto-jose-souza": "",
 "jim-bossy": "",
 "al-gibbons": "",
 "jerry-good": "",
 "al-randall": "",
 "chuck-thompson": "",
 "allen-de-rienzo": "",
 "bobby-thompson": "",
 "calo-scott": "",
 "elaine-waldron": "",
 "nathan-davis": "Nathan Davis (saxophonist)",
 "charly-campbell": "",
 "mark-levinson": "",
 "geordie-mcdonald": "",
 "steve-addiss": "",
 "bill-crofut": "",
 "jim-cathcart": "",
 "chris-brown": "",
 "stephan-dudash": "",
 "david-mason": "",
 "peter-bonisteel": "",
 "lowell-thompson": "",
 "charlene-peterson": "",
 "stephen-dudash": "",
 "richie-morales": "",
 "dave-powell": "",
 "jake-gardner": "",
 "john-stephens": "",
 "gene-tucker": "",
 "louis-singer": "",
 "harold-wing": "",
 "sir-jonathan-gasser": "",
 "eddie-jones": "Eddie Jones (jazz musician)",
 "matty-dice": "",
 "bob-ashton": "",
 "nelson-magwaza": "",
 "allan-duma-kwela": "",
 "paul-michaels": "",
 "monty-weber": "",
 "lionel-beukes": "",
 "arthur-jacobs": "",
 "nazier-kapdi": "",
 "bazeley-e-perry": "",
 "percy-france": "",
 "quentin-warren": "",
 "bill-leslie": "",
 "wilson-moorman-iii": "",
 "jerry-thomas": "",
 "stacey-edwards": "",
 "hank-white": "",
 "eddie-wright": "",
 "althea-young": "",
 "rob-gottfried": "",
 "sandy-torano": "",
 "linda-tequila-logan": "",
 "julius-brockington": "",
 "jim-allington": "",
 "clifford-brown-2": "",
 "ray-carter": "",
 "david-eubanks": "",
 "al-lockett": "",
 "brian-macdonald": "",
 "nauj-maciel": "",
 "gene-patricella": "",
 "barrett-young": "",
 "debbie-ford": "",
 "ronnie-peters": "",
 "freddy-strong": "",
 "al-brown": "",
 "harold-coletta": "",
 "alex-cores": "",
 "burton-fisch": "",
 "paul-gershman": "",
 "don-hammond": "",
 "julius-held": "",
 "leo-kahn": "",
 "harry-katzman": "",
 "david-mankovitz": "",
 "leonard-posner": "",
 "maurice-brown": "",
 "sol-shapiro": "",
 "eileen-gilbert": "",
 "christine-spencer": "",
 "maeretha-stewart": "",
 "hilda-harris": "",
 "albertine-m-robinson": "",
 "william-henderson": "",
 "delbert-hill": "",
 "charles-owens": "",
 "louis-spears": "",
 "james-leary-iii": "",
 "seymour-berman": "",
 "daniel-trimboli": "",
 "hotep-cecil-barnard": "Hotep Idris Galeta",
 "larry-hancock": "",
 "manny-boyd": "",
 "kenneth-nash": "",
 "john-rowin": "",
 "larry-nash": "",
 "johnny-palomo": "",
 "david-troncoso": "",
 "mac-ceppos": "",
 "raoul-polikian": "",
 "sam-rand": "",
 "margaret-ross": "",
 "sylvan-shulman": "",
 "dick-hixson": "",
 "mel-davis": "Mel Davis (musician)",
 "stan-webb": "",
 "al-casamenti": "",
 "sam-lazar": "",
 "chauncey-williams": "",
 "billy-gardner": "",
 "garvin-masseaux": "",
 "joseph-armstrong": "",
 "claude-bartee": "",
 "willie-bivens": "",
 "akira-tanaka": "",
 "rasmus-lee": "",
 "john-sherba": "",
 "mike-townend": "",
 "sammy-merendino": "",
 "brian-odgers": "",
 "mahalakshmi": "",
 "neil-jason": "",
 "alyrio-lima": "",
 "dave-allan": "",
 "ronald-clark": "",
 "bill-crawford": "",
 "greg-dykes": "",
 "candy-latson": "",
 "john-dennis": "",
 "rudy-nichols": "",
 "curtis-porter": "Shafi Hadi",
 "marilyn-jackson": "",
 "jimmy-madison": "",
 "virginia-baker": "",
 "arthur-bauch": "",
 "myra-bucky": "",
 "fei-pang-ching": "",
 "denis-de-coteau": "",
 "ronald-erickson": "",
 "garfield-moore": "",
 "roy-oakley-jr": "",
 "melinda-ross": "",
 "nathan-rubin": "",
 "mark-volkert": "",
 "daniel-yale": "",
 "jonathan-abramowitz": "",
 "robert-freedman": "",
 "greg-hopkins": "",
 "john-frosk": "",
 "rene-benedetti": "",
 "herve-derrien": "",
 "willy-lockwood": "",
 "janet-putnam": "",
 "takeshi-aoki": "",
 "teruhiko-kataoka": "",
 "mitsuhiko-matsumoto": "",
 "sleepy-matsumoto": "",
 "hisao-mori": "",
 "shigeru-takemura": "",
 "betty-macdonald": "",
 "ilene-marder": "",
 "tom-schmidt": "",
 "eva-berger": "",
 "savia-berger": "",
 "norman-blake": "Norman Blake (American musician)",
 "mark-howard": "",
 "peter-graves": "",
 "ron-tooley": "",
 "alex-darqui": "",
 "harry-cykman": "",
 "bobby-economou": "",
 "harold-kohon": "",
 "beverly-lauridsen": "",
 "joe-malin": "",
 "peter-gordon": "",
 "arnold-black": "",
 "aushim-chaudhuri": "",
 "jim-loveless": "",
 "paul-mousavizadeh": "",
 "jeff-osammon": "",
 "rick-smith": "",
 "serge-bringolf": "",
 "peter-lubke": "",
 "laverne-barker": "",
 "howard-bowe": "",
 "ernest-thompson": "",
 "clarence-terry": "",
 "al-edwards": "",
 "ubaldo-nieto": "",
 "evilio-quntero": "",
 "jose-valiente": "",
 "sam-gill": "",
 "malcolm-bass": "",
 "johnny-rodriguez": "",
 "ramon-morris": "",
 "bill-wallace": "",
 "eddie-baker": "",
 "phil-leshin": "",
 "carlos-totico-eugenio": "",
 "james-schenck": "",
 "michael-olatunji": "",
 "tomas-du-vall": "",
 "george-abend": "",
 "donald-moore": "",
 "stephen-james": "",
 "gene-a-perla": "Gene Perla",
 "albert-duffy": "",
 "frank-ippolito": "",
 "dave-johnson": "",
 "angel-allende": "",
 "william-eaton": "",
 "mario-cipollina": "",
 "tom-grant": "Tom Grant (jazz musician)",
 "marcus-fiorillo": "",
 "dave-jackson": "",
 "ricardo-strobert": "",
 "john-sullivan": "",
 "michael-downs": "",
 "luis-fuentes": "",
 "jean-francois-catoire": "",
 "john-hart": "",
 "michael-fellerman": "",
 "becky-friend": "",
 "juan-lazaro-mendolas": "",
 "ed-mullens": "",
 "john-sanders": "",
 "lennie-johnson": "",
 "lonnie-johnson": "",
 "jimmy-mcphail": "",
 "gene-goe": "",
 "frank-hittner": "",
 "linc-milliman": "",
 "nat-pavone": "",
 "george-cohn": "",
 "phillip-guilbeau": "",
 "jake-koven": "",
 "zeke-tolin": "",
 "bart-varsalona": "",
 "dick-carter": "",
 "earl-chapin": "",
 "kiyoshige-matsubara": "",
 "takehisa-suzuki": "",
 "nao-yamamoto": "",
 "rob-crowder": "",
 "roy-deuvall": "",
 "philip-gustafson": "",
 "jupp-keuser": "",
 "richard-lister": "",
 "paul-peucker": "",
 "david-rosenberg": "",
 "harald-rosenstein": "",
 "greg-ruvolo": "",
 "freddy-santiago": "",
 "keith-loving": "",
 "miles-evans": "",
 "wilburn-green": "",
 "jim-herndon": "",
 "james-scales": "",
 "chris-capers": "",
 "robert-cummings": "",
 "danny-davis": "",
 "teddy-nance": "",
 "bernard-pettaway": "",
 "eloe-omoe": "",
 "cheryl-banks": "",
 "akh-tal-ebah": "",
 "judith-holton": "",
 "ruth-wright": "",
 "kwame-hadi": "",
 "atakatun": "",
 "odun": "",
 "hayes-burnett": "",
 "samarai-celestial": "",
 "earl-buster-smith": "",
 "walter-miller": "",
 "bo-bailey": "",
 "william-cochran": "",
 "dan-perry": "",
 "hank-ross": "",
 "norris-bunny-shawker": "",
 "dave-coleman": "",
 "sidney-brecher": "",
 "richard-dickler": "",
 "harry-hoffman": "",
 "harry-melnikoff": "",
 "thomas-parshley": "",
 "elise-bretton": "",
 "miriam-workman": "",
 "warren-baker": "",
 "bobby-guy": "",
 "dave-harris": "",
 "joe-howard": "",
 "wendell-mayhew": "",
 "phil-stephens": "",
 "ted-vesely": "",
 "andy-ferretti": "",
 "danny-perri": "",
 "sid-cooper": "",
 "harry-feldman": "",
 "felix-giobbe": "",
 "chuck-genduso": "",
 "william-pritchard": "",
 "hy-white": "",
 "robert-la-marchina": "",
 "ted-nash-2": "Ted Nash (saxophonist, born 1922)",
 "jules-kinsler": "",
 "arnold-koblentz": "",
 "george-roberts": "George Roberts (trombonist)",
 "maurice-stein": "",
 "lloyd-ulyate": "",
 "victor-bay": "",
 "alex-beller": "",
 "alvin-dinkin": "",
 "frank-flynn": "",
 "james-getzoff": "",
 "ben-gill": "",
 "stanley-harris": "",
 "armand-kaproff": "",
 "murray-kellner": "",
 "harry-klee": "",
 "joe-koch": "",
 "cappy-lewis": "",
 "vito-n-mangano": "",
 "dale-mcmickle": "",
 "richard-noel": "",
 "nathan-ross": "",
 "barbara-simons": "",
 "marshall-sosson": "",
 "champ-webb": "",
 "james-decker": "",
 "harold-dicterow": "",
 "david-filerman": "",
 "ed-gilbert": "",
 "jewell-grant": "",
 "elizabeth-greenschpoon": "",
 "jules-jacob": "",
 "erno-neufeld": "",
 "jimmy-priddy": "",
 "vince-darosa": "",
 "katherina-julyie": "",
 "barbara-simmons": "",
 "gerald-vinci": "",
 "joseph-triscari": "",
 "ralph-lane": "",
 "joseph-livoti": "",
 "dan-lube": "",
 "misha-russell": "",
 "james-arkatov": "",
 "dave-sterkin": "",
 "david-frisina": "",
 "marvin-limonick": "",
 "alex-neimann": "",
 "lou-raderman": "",
 "buck-skalak": "",
 "billy-taylor-jr": "",
 "leroy-harris": "",
 "freddy-webster": "",
 "jo-hrasko": "",
 "marcel-hrasko": "",
 "janet-soyer": "",
 "tommy-gryce": "",
 "richard-wess": "",
 "jeff-pevar": "",
 "kevin-turner": "",
 "chipper-lyles": "",
 "michael-bowie": "",
 "troy-davis": "",
 "kenneth-washington": "",
 "ariel-j-roland": "",
 "phil-wright": "",
 "robert-whitley": "",
 "mark-johnson": "",
 "randolph-noel": "",
 "marcus-mclaurine": "",
 "cleotha-staples": "",
 "kehinde-ouhuru": "",
 "sule-ouhuru": "",
 "gordy-ryan": "",
 "anne-gaelle-bisquay": "",
 "frederic-fymard": "",
 "marc-gilet": "",
 "vincent-pagliarin": "",
 "turu-alexander": "",
 "riley-bandy": "",
 "john-ormond": "",
 "justin-robinson": "Justin Robinson (musician)",
 "aaron-walker": "",
 "bazzi-bartholomew-gray": "",
 "arthur-green": "",
 "taro-okamoto": "",
 "hideo-ichikawa": "",
 "mitsuaki-furuno": "",
 "george-ohtsuka": "",
 "masahiko-osaka": "",
 "yutaka-shiina": "",
 "kunimitsu-inaba": "",
 "tetsuo-fushimi": "",
 "hiroshi-okazaki": "",
 "shigeo-suzuki": "",
 "takashi-asahi": "",
 "yukio-eto": "",
 "masami-nakagawa": "",
 "tadataka-nakazawa": "",
 "kunitoshi-shinohara": "",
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
 "peter-warren": "Peter Warren (American musician)",
 "louis-armstrong": "",
 "mancy-peck-carr": "",
 "earl-hines": "",
 "fred-robinson": "Fred Robinson (musician)",
 "ray-brown": "Raymond Lee Brown",
 "dale-jones": "",
 "russell-garcia": "Russell Garcia (composer)",
 "paul-smith": "Paul Smith (pianist)",
 "abe-lincoln": "Abe Lincoln (musician)",
 "pullman-tommy-pederson": "Tommy Pederson",
 "the-jud-conlon-chorus": "",
 "russell-moore": "Big Chief Russell Moore",
 "stan-levey": "",
 "linton-garner": "",
 "don-lanphere": "",
 "fats-navarro": "",
 "howard-mcghee": "",
 "carlos-vidal": "Carlos Vidal Bolado",
 "nick-fenton": "",
 "dave-burns": "Dave Burns (musician)",
 "howard-johnson": "Howard Johnson (jazz musician)",
 "howard-johnson-2": "",
 "james-moody": "James Moody (saxophonist)",
 "lammar-wright-jr": "Lammar Wright Jr.",
 "bill-graham": "Bill Graham (musician)",
 "al-jones": "Al Jones (drummer)",
 "melvin-moore": "",
 "joe-gordon": "Joe Gordon (musician)",
 "billy-mitchell": "Billy Mitchell (saxophonist)",
 "jimmy-powell": "Jimmy Powell (musician)",
 "carl-warwick": "Carl Warwick (musician)",
 "unknown": "",
 "a-k-salim": "A. K. Salim",
 "joe-harris": "Joe Harris (musician)",
 "eleanor-slatkin": "Eleanor Aller",
 "charles-specs-wright": "Specs Wright",
 "walter-gil-fuller": "Gil Fuller",
 "talib-daawud": "Talib Dawud",
 "billy-root": "Billy Root (saxophonist)",
 "paul-west": "",
 "bill-clark": "Bill Clark (musician)",
 "arnold-ross": "Arnold Ross (musician)",
 "harry-sweets-edison": "Harry Edison",
 "carl-perkins": "Carl Perkins (pianist)",
 "willie-smith": "Willie Smith (alto saxophonist)",
 "lou-donaldson": "",
 "gene-ramey": "",
 "clifford-brown": "",
 "maynard-ferguson": "",
 "herb-geller": "",
 "junior-mance": "",
 "george-morrow": "",
 "clark-terry": "",
 "richie-powell": "",
 "dinah-washington": "",
 "neal-hefti": "",
 "barry-galbraith": "",
 "vance-wilson": "",
 "sam-dockery": "",
 "pee-wee-marquette": "",
 "art-farmer": "",
 "gigi-gryce": "",
 "anthony-ortega": "",
 "henri-renaud": "",
 "clifford-solomon": "",
 "benny-vasseur": "",
 "jean-louis-viale": "",
 "alan-dawson": "",
 "fred-gerard": "",
 "elmo-hope": "",
 "charlie-rouse": "",
 "billy-wallace": "",
 "kenny-rodgers": "",
 "clarence-sharpe": "C. Sharpe",
 "bob-cooper": "Bob Cooper (musician)",
 "tina-brooks": "",
 "julian-priester": "",
 "cedar-walton": "",
 "alonzo-johnson": "",
 "buddy-montgomery": "",
 "monk-montgomery": "",
 "wes-montgomery": "",
 "richie-crabtree": "",
 "benny-barth": "",
 "kiane-zawadi": "",
 "louis-hayes": "",
 "seldon-powell": "",
 "richard-williams": "",
 "tommy-flanagan": "",
 "john-gilmore": "",
 "eddie-khan": "",
 "albert-tootie-heath": "",
 "big-black": "",
 "harold-mabern": "",
 "lex-humphries": "",
 "duke-pearson": "",
 "ray-appleton": "",
 "ray-barretto": "",
 "larry-bunker": "",
 "russ-freeman": "",
 "carson-smith": "",
 "james-e-bond": "",
 "lawrence-marable": "",
 "shelly-manne": "",
 "eudice-shapiro": "",
 "zoot-sims": "",
 "bud-shank": "",
 "corky-hale": "",
 "johnny-mandel": "",
 "bob-brookmeyer": "",
 "bob-gordon": "Bob Gordon (saxophonist)",
 "bob-whitlock": "Bob Whitlock (musician)",
 "giulio-libano": "",
 "benoit-quersin": "",
 "rene-thomas": "René Thomas (guitarist)",
 "bill-holcombe": "",
 "carlos-patato-valdes": "",
 "arthur-edgehill": "",
 "j-r-monterose": "",
 "buster-cooper": "",
 "betty-glamann": "",
 "wendell-marshall": "",
 "amos-trice": "",
 "steve-kuhn": "",
 "butch-warren": "",
 "theodore-teddy-smith": "",
 "nat-adderley": "",
 "donald-byrd": "",
 "teddy-kotick": "",
 "frank-gant": "",
 "alvin-jackson": "",
 "yusef-lateef": "",
 "ray-santisi": "",
 "jackie-paris": "",
 "john-jenkins": "",
 "don-butterfield": "",
 "benny-powell": "",
 "herman-foster": "",
 "mickey-bass": "",
 "armen-halburian": "",
 "janice-robinson": "Janice Robinson (trombonist)",
 "eddie-moore": "",
 "gayle-dixon": "",
 "victor-jones": "",
 "roy-brooks": "",
 "burt-collins": "",
 "bernie-glow": "",
 "urbie-green": "",
 "willie-ruff": "",
 "tommy-williams": "",
 "gene-taylor": "",
 "jerry-dodgion": "",
 "mickey-roker": "",
 "monk-higgins": "",
 "bobby-bryant": "",
 "buddy-collette": "",
 "wilton-felder": "",
 "william-green": "",
 "paul-humphrey": "",
 "plas-johnson": "",
 "freddie-robinson": "",
 "alan-estes": "",
 "john-guerin": "",
 "jim-horn": "",
 "dick-hyde": "",
 "doug-sides": "",
 "susaye-greene": "",
 "jimmy-forrest": "",
 "larry-gales": "",
 "addison-farmer": "",
 "freddie-redd": "",
 "al-cohn": "",
 "hal-mckusick": "",
 "ed-thigpen": "",
 "dave-bailey": "",
 "john-benson-brooks": "",
 "warren-smith": "Warren Smith (percussionist)",
 "hans-salomon": "",
 "erich-bachtragl": "",
 "paul-fickl": "",
 "rudolf-hansen": "",
 "robert-politzer": "",
 "julius-scheybal": "",
 "leszek-zadlo": "Leszek Żądło",
 "louis-sabu-martinez": "Sabu Martinez",
 "goran-strandberg": "",
 "jimmy-smith": "Jimmy Smith (musician)",
 "don-cherry": "Don Cherry (trumpeter)",
 "cameron-brown": "Cameron Brown (musician)",
 "bertil-lovgren": "",
 "ray-pitts": "",
 "george-russell": "George Russell (composer)",
 "jack-jeffers": "",
 "leroy-jenkins": "Leroy Jenkins (musician)",
 "joan-kalisch": "",
 "john-neves": "",
 "walter-perkins": "Walter Perkins (musician)",
 "al-epstein": "",
 "buddy-lucas": "Buddy Lucas (musician)",
 "bobby-durham": "Bobby Durham (jazz musician)",
 "ellis-marsalis": "Ellis Marsalis Jr.",
 "jeffrey-tain-watts": "Jeff \"Tain\" Watts",
 "robert-hurst": "Robert Hurst (musician)",
 "todd-williams": "",
 "frederick-lonzo": "Fred Lonzo",
 "teddy-riley": "Teddy Riley (trumpeter)",
 "dr-michael-white": "Michael White (clarinetist)",
 "john-nelson": "John Nelson (conductor)",
 "anthony-newman": "Anthony Newman (musician)",
 "ralph-peterson": "Ralph Peterson Jr.",
 "stephen-scott": "Stephen Scott (jazz pianist)",
 "bobby-watson": "Bobby Watson (American musician)",
 "gregory-hutchinson": "Gregory Hutchinson (musician)",
 "david-fathead-newman": "David \"Fathead\" Newman",
 "brother-jack-mcduff": "Jack McDuff",
 "jesse-davis": "Jesse Davis (saxophonist)",
 "gerald-cannon": "Gerald L. Cannon",
 "dejan-terzic": "",
 "martin-gjakonovski": "",
 "billy-hadnott": "",
 "bronislaw-gimpel": "Bronislav Gimpel",
 "jerome-darr": "",
 "richard-twardzik": "Dick Twardzik",
 "doug-mettome": "",
 "john-simmons": "John Simmons (musician)",
 "jimmy-spanky-debrest": "Spanky DeBrest",
 "ray-copeland": "Ray Copeland (musician)",
 "willie-jones": "Willie Jones (drummer)",
 "david-friedman": "David Friedman (percussionist)",
 "roberto-silva": "",
 "yaron-gershovsky": "",
 "jim-walker": "Jim Walker (flautist)",
 "franklin-skeete": "",
 "william-russo": "William Russo (musician)",
 "john-williams": "John Williams (pianist)",
 "bobby-byrne": "Bobby Byrne (musician)",
 "david-schwartz": "David Schwartz (violist)",
 "tom-mitchell": "",
 "louis-r-mucci": "Lou Mucci",
 "don-payne": "Don Payne (musician)",
 "ken-mcintyre": "Makanda Ken McIntyre",
 "bent-axen": "",
 "jacques-schols": "",
 "david-horowitz": "",
 "georg-jojje-wadenius": "Georg Wadenius",
 "arthur-jenkins": "Arthur Jenkins (musician)",
 "leon-ndugu-chancler": "Leon \"Ndugu\" Chancler",
 "bill-summers": "Bill Summers (musician)",
 "george-syran": "",
 "bill-potts": "Bill Potts (musician)",
 "ted-muttonleg-donnelly": "Ted Donnelly",
 "clyde-hart": "Clyde Hart (pianist)",
 "ed-lewis": "Ed Lewis (musician)",
 "rodney-richardson": "",
 "cozy-cole": "",
 "johnny-guarnieri": "",
 "billy-taylor-sr": "",
 "count-basie": "",
 "jesse-drakes": "",
 "carl-smith": "Carl \"Tatti\" Smith",
 "aaron-bell": "Aaron Bell (musician)",
 "steve-jordan": "Steve Jordan (guitarist)",
 "jim-buffington": "James Buffington",
 "phil-kraus": "",
 "sam-marowitz": "",
 "sol-schlinger": "",
 "chauncey-welsch": "",
 "eddie-lockjaw-davis": "Eddie \"Lockjaw\" Davis",
 "jimmy-jones": "Jimmy Jones (pianist)",
 "jim-hall": "Jim Hall (musician)",
 "dick-katz-2": "",
 "john-engels": "",
 "cees-slinger": "",
 "bill-anthony": "",
 "lou-levy": "Lou Levy (pianist)",
 "anders-burman": "",
 "gunnar-johnson": "",
 "dave-hildinger": "",
 "jan-johansson": "Jan Johansson (jazz musician)",
 "joe-ferrante": "",
 "bill-holman": "Bill Holman (musician)",
 "charlie-kennedy": "Charlie Kennedy (saxophonist)",
 "charles-dolo-coker": "Dolo Coker",
 "david-williams": "David \"Happy\" Williams",
 "john-dentz": "",
 "mike-lang": "Michael Lang (musician)",
 "tony-dumas": "",
 "gene-bianco": "Bianco (harpist)",
 "gloria-agostini": "",
 "joe-venuto": "",
 "don-thompson": "Don Thompson (musician)",
 "don-ferrara": "",
 "gene-allen": "Gene Allen (musician)",
 "buddy-clark": "",
 "dick-meldonian": "",
 "phil-sunkel": "",
 "gus-johnson": "Gus Johnson (jazz musician)",
 "alberto-baldan-bembo": "",
 "bruno-de-filippi": "",
 "angel-pocho-gatti": "",
 "ed-byrne": "Ed Byrne (musician)",
 "teddy-stewart": "",
 "billy-james": "",
 "don-patterson": "Don Patterson (organist)",
 "eddie-diehl": "",
 "wolfgang-schmid": "",
 "torbjorn-hultcrantz": "",
 "sune-spangberg": "",
 "ronnie-gardiner": "",
 "charles-tyler": "Charles Tyler (musician)",
 "call-cobbs": "Call Cobbs Jr.",
 "michel-samson": "",
 "muhammad-ali": "Muhammad Ali (drummer)",
 "steve-tintweiss": "",
 "reggie-johnson": "Reggie Johnson (musician)",
 "joseph-orange": "",
 "martin-banks": "",
 "arthur-jones": "Arthur Jones (saxophonist)",
 "vince-benedetti": "",
 "chicago-beau": "",
 "oliver-jackson": "Oliver Jackson (musician)",
 "sonny-brown": "Sonny Brown (musician)",
 "ron-burton": "Rahn Burton",
 "vernon-martin": "Vernon Martin (jazz bassist)",
 "virgil-jones": "",
 "bob-moses": "Bob Moses (musician)",
 "charles-mccracken": "",
 "charles-mcghee": "",
 "charles-lloyd": "Charles Lloyd (jazz musician)",
 "darek-oles-oleszkiewicz": "Darek Oleszkiewicz",
 "john-taylor": "John Taylor (jazz)",
 "steve-jordan-2": "Steve Jordan (drummer)",
 "will-lee": "Will Lee (bassist)",
 "tom-kennedy": "Tom Kennedy (musician)",
 "bob-mann": "Bob Mann (guitarist)",
 "jeff-andrews": "Jeff Michael Andrews",
 "mark-oconnor": "Mark O'Connor",
 "victor-bailey": "Victor Bailey (musician)",
 "jimmy-bralower": "",
 "martin-auer": "",
 "mathias-erlewein": "",
 "peter-feil": "",
 "klaus-graf": "",
 "andy-haderer": "",
 "ralf-hesse": "",
 "christian-von-kaphengst": "",
 "andreas-maile": "",
 "berthold-matschat": "",
 "hubert-nuss": "",
 "ludwig-nuss": "",
 "peter-weniger": "",
 "helmut-brandt": "Helmut Brandt (musician)",
 "soren-fischer": "",
 "walter-gauchel": "",
 "dan-gottshall": "",
 "dave-king": "",
 "gregoire-peters": "",
 "anthony-cox": "Anthony Cox (musician)",
 "bill-stewart": "Bill Stewart (musician)",
 "dre-pallemaerts": "",
 "marc-johnson": "Marc Johnson (jazz musician)",
 "grover-washington-jr": "Grover Washington Jr.",
 "charles-libove": "",
 "ronald-thomas": "Ronald Thomas (cellist)",
 "john-clark": "John Clark (musician)",
 "jim-pugh": "James E. Pugh",
 "michael-rabinowitz": "",
 "dave-taylor": "Dave Taylor (trombonist)",
 "toby-appel": "",
 "ray-gniewek": "Raymond Gniewek",
 "billy-drewes": "",
 "ted-nash": "Ted Nash (saxophonist, born 1960)",
 "roman-dylag": "",
 "runo-ericksson": "",
 "egil-johansen": "Egil Johansen (musician)",
 "ben-dixon": "Ben Dixon (musician)",
 "john-patton": "John Patton (musician)",
 "ray-crawford": "Ray Crawford (musician)",
 "don-stratton": "",
 "jimmy-maxwell": "Jimmy Maxwell (trumpeter)",
 "gilbert-bibi-rovere": "",
 "jean-claude-briodin": "",
 "chris-white": "Chris White (American bassist)",
 "billy-butler": "Billy Butler (guitarist)",
 "mike-clark": "Mike Clark (drummer)",
 "steve-davis": "Steve Davis (bassist)",
 "brother-ah": "Bob Northern",
 "calvin-hill": "",
 "bob-stewart": "Bob Stewart (musician)",
 "bill-goodwin": "Bill Goodwin (jazz drummer)",
 "mladen-gutesha": "Mladen Guteša",
 "maurice-spears": "",
 "larry-schneider": "Larry Schneider (musician)",
 "john-webber": "John Webber (musician)",
 "lee-abrams": "",
 "vernell-fournier": "Vernel Fournier",
 "richard-evans": "",
 "joe-kennedy": "Joe Kennedy Jr. (violinist)",
 "jimmy-lyons": "Jimmy Lyons (saxophonist)",
 "sam-rivers": "Sam Rivers (jazz musician)",
 "steve-lacy": "Steve Lacy (saxophonist)",
 "nadi-qamar": "",
 "art-lewis": "",
 "kenny-rupp": "",
 "elaine-leighton": "",
 "donald-duck-bailey": "Donald Bailey (musician)",
 "peter-king": "Peter King (saxophonist)",
 "arthur-adams": "Arthur Adams (singer)",
 "spider-webb": "Spider Webb (jazz drummer)",
 "rudy-stevenson": "",
 "isla-eckinger": "",
 "jimmy-jackson": "",
 "norman-bates": "Norman Bates (musician)",
 "bill-smith": "Bill Smith (jazz musician)",
 "palghat-raghu": "Palghat R. Raghu",
 "peter-ruth": "Peter \"Madcat\" Ruth",
 "dan-brubeck": "",
 "randy-jones": "Randy Jones (drummer)",
 "charlie-smith": "Charlie Smith (drummer)",
 "doc-west": "Doc West",
 "william-bill-pemberton": "Bill Pemberton",
 "earl-coleman": "Earl Coleman (singer)",
 "candido": "Cándido Camero",
 "johnny-gertze": "",
 "charles-sullivan": "Charles Sullivan (musician)",
 "herbert-morgan": "",
 "tyrone-washington": "Tyrone Washington (musician)",
 "harvey-shapiro": "Harvey Shapiro (cellist)",
 "wally-richardson": "",
 "woody-theus": "",
 "john-williams-2": "John B. Williams (bassist)",
 "john-leone": "",
 "fred-jackson": "Fred Jackson (saxophonist)",
 "james-leary": "James Leary (musician)",
 "james-clay": "James Clay (musician)",
 "bobby-scott": "Bobby Scott (musician)",
 "ruud-jacobs": "",
 "emanuel-green": "",
 "wally-kane": "",
 "johnny-acea": "John Adriano Acea",
 "david-matthews": "David Matthews (keyboardist)",
 "gary-king": "Gary King (bass player)",
 "terry-clarke": "Terry Clarke (drummer)",
 "hank-dutt": "",
 "david-harrington": "",
 "andy-findon": "Andrew Findon",
 "anthony-jackson": "Anthony Jackson (musician)",
 "tom-bones-malone": "Tom Malone (musician)",
 "ralphe-armstrong": "",
 "tony-smith": "Tony Thunder Smith",
 "tommy-campbell": "Tommy Campbell (musician)",
 "jean-paul-celea": "",
 "katia-labeque": "",
 "michael-gibbs": "Michael Gibbs (composer)",
 "zakir-hussain": "Zakir Hussain (musician)",
 "sting": "Sting (musician)",
 "ralph-pena": "Ralph Pena (musician)",
 "colin-bailey": "Colin Bailey (drummer)",
 "tom-scott": "Tom Scott (saxophonist)",
 "george-barrow": "George Barrow (musician)",
 "al-rubin": "Alan Rubin",
 "jean-charles-capon": "",
 "hubert-varron": "",
 "ingrid-sertso": "",
 "jethro-burns": "Kenneth C. \"Jethro\" Burns",
 "robert-thomas-jr": "Robert Thomas Jr.",
 "jon-davis": "",
 "brian-melvin": "",
 "thomas-borocz": "",
 "jan-jankeje": "",
 "james-levi": "",
 "alvin-buddy-banks": "Buddy Banks (bassist)",
 "frank-mitchell": "Frank Mitchell (musician)",
 "bob-boswell": "",
 "patrick-ohearn": "Patrick O'Hearn",
 "ed-howard": "",
 "bill-barron": "Bill Barron (musician)",
 "jack-wilson": "Jack Wilson (jazz pianist)",
 "guy-pedersen": "",
 "les-condon": "",
 "mike-pyne": "Mick Pyne",
 "pierre-favre": "Pierre Favre (musician)",
 "david-murray": "David Murray (saxophonist)",
 "dave-black": "Dave Black (drummer)",
 "ralph-collier": "",
 "lawrence-brown": "Lawrence Brown (jazz trombonist)",
 "jimmy-johnson": "",
 "william-cat-anderson": "Cat Anderson",
 "harold-shorty-baker": "Shorty Baker",
 "andrew-fats-ford": "",
 "charlie-fowlkes": "Charles Fowlkes",
 "marshall-royal": "Marshal Royal",
 "chuck-connors": "",
 "john-lamb": "John Lamb (musician)",
 "jeff-castleman": "",
 "bill-miller": "Bill Miller (pianist)",
 "rufus-jones": "Rufus \"Speedy\" Jones",
 "dave-lambert": "Dave Lambert (American jazz vocalist)",
 "joe-williams": "Joe Williams (jazz singer)",
 "george-rhodes": "George Rhodes (musician)",
 "irv-cottler": "Irving Cottler",
 "bill-hughes": "Bill Hughes (musician)",
 "michael-abene": "Mike Abene",
 "jack-gale": "",
 "don-rader": "Don Rader (musician)",
 "dave-kurtzer": "",
 "al-block": "",
 "dick-lieb": "",
 "allen-smith": "",
 "joe-daley": "Joseph Daley (jazz musician)",
 "paul-metzke": "",
 "marcos-silva": "",
 "henning-berg": "",
 "bernt-laukamp": "",
 "klaus-osterloh": "",
 "bora-rokovic": "",
 "rolf-romer": "",
 "jonny-teupen": "",
 "jean-warland": "",
 "heiner-wiberny": "",
 "steve-neil": "",
 "chris-hunter": "",
 "george-lewis": "George E. Lewis",
 "michael-moore": "Michael Moore (bassist)",
 "robert-barry": "Robert Barry (musician)",
 "arthur-hoyle": "",
 "michael-ray": "Michael Ray (trumpeter)",
 "hobart-dotson": "",
 "art-drelinger": "",
 "joe-guy": "Joe Guy (musician)",
 "jack-green": "Jack Green (musician)",
 "buddy-cole": "Buddy Cole (musician)",
 "jimmy-crawford": "Jimmy Crawford (drummer)",
 "sam-the-man-taylor": "Sam Taylor (saxophonist)",
 "chris-griffin": "Chris Griffin (musician)",
 "rudy-taylor": "",
 "moe-wechsler": "",
 "george-neikrug": "",
 "karl-dekarske": "",
 "manny-klein": "Mannie Klein",
 "bill-richmond": "Bill Richmond (writer)",
 "rudolph-johnson": "",
 "norman-simmons": "Norman Simmons (musician)",
 "roger-montego-joe-sanders": "Montego Joe",
 "roebuck-pops-staples": "Pops Staples",
 "pierre-blanchard": "",
 "frank-morgan": "Frank Morgan (musician)",
 "nobu-saito": "",
 "yoshio-suzuki": "",
 "yosuke-yamashita": "Yōsuke Yamashita",
 "junko-onishi": "Junko Onishi (musician)",
 "tadayuki-harada": "",
 "hiroshi-suzuki": "Hiroshi Suzuki (trombonist)",
 "yoshiaki-masuo": "",
 "kosuke-mine": "Kosuke Mine"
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
  "bartz:as;tardo-hammer:p;taro-okamoto:ds;john-ray:b;richie-vitale:flh, flumpet"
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
  "dejohnette:ds;hideo-ichikawa:p;maupin:woodwind;gary-peacock:b"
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
  "dejohnette:p;mitsuaki-furuno:b;george-ohtsuka:perc"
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
  "buster-williams:b;onaje-allan-gumbs:arr;hubert-laws:fl;nobu-saito:perc"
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
 ],
 [
  "louis-and-earl",
  "Louis and Earl",
  1941,
  "Columbia",
  "louis-armstrong,earl-hines",
  "louis-armstrong:tp, vo;mancy-peck-carr:banjo;earl-hines:p, vo;fred-robinson:tb;zutty-singleton:perc;jimmy-strong:cl;boyd-atkins:cl, ss, as;rip-bassett:g, banjo;pete-briggs:tuba;honore-dutrey:tb;tubby-hall:ds;joe-walker:as, bs;albert-washington:ts;bill-wilson:tp"
 ],
 [
  "louis-armstrong-plays-w-c-handy",
  "Louis Armstrong Plays W.C. Handy",
  1954,
  "Columbia",
  "louis-armstrong",
  "louis-armstrong:vo, tp;barney-bigard:cl;barrett-deems:ds;billy-kyle:p;arvell-shaw:b;trummy-young:tb;velma-middleton:vo"
 ],
 [
  "satch-plays-fats-a-tribute-to-the-immortal-fats-waller",
  "Satch Plays Fats: A Tribute to the Immortal Fats Waller",
  1955,
  "Columbia",
  "louis-armstrong-and-his-all-stars",
  "louis-armstrong:tp, vo;barney-bigard:cl;barrett-deems:ds;billy-kyle:p;arvell-shaw:b;trummy-young:tb;velma-middleton:vo"
 ],
 [
  "ella-and-louis",
  "Ella and Louis",
  1956,
  "His Master’s Voice",
  "ella-fitzgerald,louis-armstrong",
  "louis-armstrong:tp, vo;ray-brown:b;herb-ellis:g;oscar-peterson:p;buddy-rich:ds;ella-fitzgerald:vo"
 ],
 [
  "satchmo-the-great",
  "Satchmo The Great",
  1956,
  "",
  "louis-armstrong",
  "edward-r-murrow:vo;louis-armstrong:vo, tp;barrett-deems:ds;edmond-hall:cl;billy-kyle:p;arvell-shaw:b;trummy-young:tb;dale-jones:b;leonard-bernstein:cond"
 ],
 [
  "louis-armstrong-meets-oscar-peterson",
  "Louis Armstrong Meets Oscar Peterson",
  1957,
  "Verve",
  "louis-armstrong,oscar-peterson",
  "louis-armstrong:vo, tp;louie-bellson:ds;ray-brown:b;herb-ellis:g;oscar-peterson:p"
 ],
 [
  "porgy-and-bess",
  "Porgy & Bess",
  1957,
  "Verve",
  "ella-fitzgerald,louis-armstrong",
  "russell-garcia:cond;victor-arno:vln;frank-beach:tp;buddy-childers:tb;vincent-derosa:frh;joe-mondragon:b;tony-rizzi:g;paul-smith:p;alvin-stoller:ds;louis-armstrong:vo, tp;ella-fitzgerald:vo"
 ],
 [
  "ella-and-louis-again",
  "Ella and Louis Again",
  1957,
  "His Master’s Voice",
  "ella-fitzgerald,louis-armstrong",
  "louis-armstrong:tp, vo;louie-bellson:ds;ray-brown:b;herb-ellis:g;oscar-peterson:p;ella-fitzgerald:vo"
 ],
 [
  "louis-under-the-stars",
  "Louis Under the Stars",
  1958,
  "Verve",
  "louis-armstrong",
  "louis-armstrong:tp, vo"
 ],
 [
  "louis-and-the-good-book",
  "Louis and the Good Book",
  1958,
  "Decca Records",
  "louis-armstrong-and-his-all-stars,the-sy-oliver-choir",
  "sy-oliver:cond, arr;louis-armstrong:tp, vo;george-barnes:g;barrett-deems:ds;mort-herbert:b;billy-kyle:p;dave-mcrae:cl;nick-tagg:org;trummy-young:tb;everett-barksdale:g;edmond-hall:cl;hank-damico:cl"
 ],
 [
  "ive-got-the-world-on-a-string",
  "I’ve Got the World on a String",
  1960,
  "Verve",
  "louis-armstrong,russ-garcia-and-his-orchestra",
  "russell-garcia:arr, cond;louis-armstrong:vo, tp"
 ],
 [
  "bing-and-satchmo",
  "Bing & Satchmo",
  1960,
  "MGM Records",
  "bing-crosby,louis-armstrong",
  "billy-may:arr, cond;louis-armstrong:tp, vo;dick-cathcart:tp;morty-corb:b;george-van-eps:g;nick-fatool:ds;chuck-gentry:reeds;justin-gordon:reeds;abe-lincoln:tb;matty-matlock:reeds;pullman-tommy-pederson:tb;moe-schneider:tb;wilbur-schwartz:reeds;shorty-sherock:tp;stan-wrightsman:p;bing-crosby:vo;the-jud-conlon-chorus:vo"
 ],
 [
  "recording-together-for-the-first-time",
  "Recording Together for the First Time",
  1961,
  "Roulette",
  "louis-armstrong,duke-ellington",
  "louis-armstrong:tp, vo;danny-barcelona:ds;barney-bigard:cl;duke-ellington:p;mort-herbert:b;trummy-young:tb"
 ],
 [
  "the-great-reunion",
  "The Great Reunion",
  1963,
  "Roulette",
  "louis-armstrong,duke-ellington",
  "louis-armstrong:tp, vo;danny-barcelona:ds;barney-bigard:cl;duke-ellington:p;mort-herbert:b;trummy-young:tb"
 ],
 [
  "hello-dolly",
  "Hello, Dolly!",
  1964,
  "Kapp Records",
  "louis-armstrong-and-his-all-stars",
  "danny-barcelona:ds, perc;joe-darensbourg:cl;anthony-gottuso:g, banjo;billy-kyle:p;arvell-shaw:b;trummy-young:tb;louis-armstrong:vo, tp;russell-moore:tb"
 ],
 [
  "modern-jazz-trumpets",
  "Modern Jazz Trumpets",
  1951,
  "Prestige",
  "fats-navarro,dizzy-gillespie,miles,kenny-dorham",
  "ray-brown:b;dizzy-gillespie:tp;ahaig:p;mjackson:vib;stan-levey:ds;lthompson:ts;linton-garner:p;james-johnson:b;don-lanphere:ts;fats-navarro:tp;roach:ds;jimmy-bunn:p;bob-kesterson:b;howard-mcghee:tp;roy-porter:ds;miles:tp;duke-jordan:p;charlie-parker:as;tpotter:b"
 ],
 [
  "red-norvos-fabulous-jam-session",
  "Red Norvo's Fabulous Jam Session",
  1951,
  "Dial Records",
  "red-norvo,flip-phillips,teddy-wilson,dizzy-gillespie,charlie-parker,slam-stewart",
  "dizzy-gillespie:tp, vo;j-c-heard:ds;red-norvo:vib, xylophone;charlie-parker:as;flip-phillips:ts;slam-stewart:b;teddy-wilson:p;specs-powell:ds"
 ],
 [
  "bird-and-diz",
  "Bird and Diz",
  1952,
  "Mercury Records",
  "charlie-parker,dizzy-gillespie",
  "dizzy-gillespie:tp;monk:p;charlie-parker:as;buddy-rich:ds;curley-russell:b;kenny-dorham:tp;ahaig:p;tpotter:b;roach:ds;tommy-turk:tb;carlos-vidal:perc"
 ],
 [
  "dizzy-gillespie-charley-christian-1941-mintons-playhouse-and-monroes-uptown-new-york-city",
  "Dizzy Gillespie / Charley Christian 1941 (Minton's Playhouse & Monroe's Uptown, New York City)",
  1952,
  "Esoteric",
  "dizzy-gillespie,charlie-christian",
  "kclarke:ds;nick-fenton:b;dizzy-gillespie:tp;ken-kersey:p"
 ],
 [
  "the-fabulous-dizzy-gillespie-pleyel-jazz-concert-1948",
  "The Fabulous Dizzy Gillespie Pleyel Jazz Concert 1948",
  1953,
  "Swing",
  "dizzy-gillespie",
  "benny-bailey:tp;john-brown:as;john-brown-2:b;dave-burns:tp;kclarke:ds;joe-gayles:ts;dizzy-gillespie:tp;ahaig:p;howard-johnson:as;howard-johnson-2:as;ted-kelly:tb;jlewis:p;al-mckibbon:b;james-moody:sax;george-nicholas:ts;cecil-payne:bs;chano-pozo:perc;william-sheperd:tb;william-shepherd:tb;elmon-wright:tp;lammar-wright-jr:tp;kenny-hagood:vo"
 ],
 [
  "diz-and-getz",
  "Diz and Getz",
  1955,
  "Norgran Records",
  "dizzy-gillespie,getz",
  "ray-brown:b;herb-ellis:g;getz:ts;dizzy-gillespie:tp;oscar-peterson:p;roach:ds;lou-hackney:b;wade-legge:p;mobley:ts;charlie-persip:ds"
 ],
 [
  "roy-and-diz",
  "Roy & Diz",
  1955,
  "Blue Star",
  "dizzy-gillespie,roy-eldridge",
  "louie-bellson:ds;ray-brown:b;roy-eldridge:tp;herb-ellis:g;oscar-peterson:p;dizzy-gillespie:tp"
 ],
 [
  "the-champ",
  "The Champ",
  1956,
  "Savoy Records",
  "dizzy-gillespie",
  "blakey:ds;dizzy-gillespie:tp, vo;pheath:b;jjjohnson:tb;kenny-burrell:g;coltrane:as, ts;kansas-fields:ds;mjackson:org, vo, vib, p;bill-graham:sax, bs, as;al-jones:ds;joe-carroll-2:vo;stuff-smith:vln;bernie-griggs:b;wkelly:p;melvin-moore:vo"
 ],
 [
  "world-statesman",
  "World Statesman",
  1956,
  "Norgran Records",
  "dizzy-gillespie",
  "dizzy-gillespie:tp, vo;nelson-boyd:b;walter-davis-jr:p;marty-flax:bs;joe-gordon:tp;quincy-jones:tp;rod-levitt:tb;melba-liston:tb, arr;billy-mitchell:ts;ermit-perry:tp;charlie-persip:ds;jimmy-powell:as;frank-rehak:tb;carl-warwick:tp;ernie-wilkins:ts;phil-woods:as;unknown:arr;a-k-salim:arr"
 ],
 [
  "a-night-at-carnegie-hall-with-charlie-parker-and-dizzy-gillespie",
  "A Night at Carnegie Hall With Charlie Parker and Dizzy Gillespie",
  1956,
  "Birdland",
  "charlie-parker,dizzy-gillespie",
  "dizzy-gillespie:tp;joe-harris:ds;jlewis:p;al-mckibbon:b;charlie-parker:as"
 ],
 [
  "for-musicians-only",
  "For Musicians Only",
  1957,
  "Verve",
  "getz,dizzy-gillespie,sonny-stitt",
  "ray-brown:b;herb-ellis:g;getz:ts;dizzy-gillespie:tp;stan-levey:ds;jlewis:p;sonny-stitt:as"
 ],
 [
  "the-dizzy-gillespie-story",
  "The Dizzy Gillespie Story",
  1957,
  "Savoy Records",
  "dizzy-gillespie",
  "johnny-richards:arr, cond;victor-arno:vln;cy-bernard:cello;jack-cascales:b;henry-coker:tb;walter-edelstein:vln;dizzy-gillespie:tp, vo;john-graas:frh;askell-issenbuth:fl;dick-kenny:tb;philip-shuken:fl;jake-shulman-ment:vln;eleanor-slatkin:cello;felix-slatkin:vln;harold-smith:tb;paul-smith:p;harry-steinfeld:oboe;shirley-thompson:bassoon;carlos-vidal:perc;barbara-whitney:harp;charles-specs-wright:ds;walter-gil-fuller:arr;john-brown:as;ray-brown:b;dave-burns:tp;joe-harris:ds;mjackson:vib;hjones:p;james-moody:ts"
 ],
 [
  "dizzy-in-greece",
  "Dizzy in Greece",
  1957,
  "Verve",
  "dizzy-gillespie",
  "nelson-boyd:b;walter-davis-jr:p;marty-flax:bs;dizzy-gillespie:tp, arr, vo;joe-gordon:tp;quincy-jones:tp;rod-levitt:tb;melba-liston:tb, arr;billy-mitchell:ts;ermit-perry:tp;charlie-persip:ds;jimmy-powell:as;frank-rehak:tb;carl-warwick:tp;ernie-wilkins:ts, arr;phil-woods:as;tadd-dameron:arr;golson:arr, ts;talib-daawud:tp;ernie-henry:as;al-grey:tb;wkelly:p;morgan:tp;billy-root:bs;paul-west:b"
 ],
 [
  "dizzy-at-home-and-abroad",
  "Dizzy at Home and Abroad",
  1957,
  "Atlantic",
  "dizzy-gillespie",
  "mjackson:p, vib;dizzy-gillespie:tp, vo;bill-graham:sax;pheath:b;al-jones:ds;joe-carroll-2:vo;joe-benjamin:b;don-byas:ts;bill-clark:ds;arnold-ross:p;humberto-morales:perc;art-simmons:p;humberto-canto:perc"
 ],
 [
  "dizzy-gillespies-big-band-jazz",
  "Dizzy Gillespie's Big Band Jazz",
  1957,
  "American Recording Society",
  "dizzy-gillespie",
  "jerome-richardson:fl, as, woodwind;nelson-boyd:b;walter-davis-jr:p;marty-flax:bs;dizzy-gillespie:tp;joe-gordon:tp;quincy-jones:tp;rod-levitt:tb;melba-liston:tb;billy-mitchell:ts;ermet-perry:tp;charlie-persip:ds;jimmy-powell:as;frank-rehak:tb;carl-warwick:tp;ernie-wilkins:ts;phil-woods:as;curtis-amy:ts;al-bartee:ds;george-bledsoe:b;clyde-dunn:as;harry-sweets-edison:tp;carl-perkins:p;willie-smith:as;danny-bank:bs;billy-byers:tb;jimmy-cleveland:tb;wade-legge:p;ernie-royal:tp;sahib-shihab:as;idrees-sulieman:tp;lthompson:ts"
 ],
 [
  "new-faces-new-sounds",
  "New Faces - New Sounds",
  1952,
  "Blue Note",
  "lou-donaldson",
  "blakey:ds;lou-donaldson:as;pheath:b;blue-mitchell:tp;gene-ramey:b;ataylor:ds"
 ],
 [
  "jam-session",
  "Jam Session",
  1954,
  "EmArcy",
  "clifford-brown,roach,harold-land,richie-powell,george-morrow,herb-geller,keter-betts,junior-mance,clark-terry,maynard-ferguson,dinah-washington",
  "keter-betts:b;clifford-brown:tp;maynard-ferguson:tp;herb-geller:as;harold-land:ts;junior-mance:p;george-morrow:b;roach:ds;clark-terry:tp;richie-powell:p;dinah-washington:vo"
 ],
 [
  "with-strings",
  "With Strings",
  1955,
  "EmArcy",
  "clifford-brown",
  "neal-hefti:arr;clifford-brown:tp;barry-galbraith:g;george-morrow:b;richie-powell:p;roach:ds"
 ],
 [
  "in-concert",
  "In Concert",
  1955,
  "Gene Norman Presents",
  "gene-norman,roach,clifford-brown",
  "george-bledsoe:b;clifford-brown:tp;carl-perkins:p;roach:ds"
 ],
 [
  "the-beginning-and-the-end",
  "The Beginning and the End",
  1973,
  "Columbia",
  "clifford-brown",
  "clifford-brown:tp;james-johnson:b;osie-johnson:ds;eddie-lambert:g;chris-powell:vo, perc;duke-wells:p;vance-wilson:as, ts;sam-dockery:p;billy-root:ts;ace-tisone:b;ellis-tollin:ds;mel-vines:ts"
 ],
 [
  "more-study-in-brown",
  "More Study In Brown",
  1983,
  "EmArcy",
  "clifford-brown",
  "clifford-brown:tp;george-morrow:b;richie-powell:p;roach:ds;rollins:ts;harold-land:ts"
 ],
 [
  "daahoud",
  "Daahoud",
  1985,
  "Mobile Fidelity Sound Lab",
  "roach,clifford-brown",
  "clifford-brown:tp;harold-land:ts;george-morrow:b;richie-powell:p;roach:ds"
 ],
 [
  "new-york-city-birdland-club-february-21-1954",
  "New York City, Birdland Club, February 21, 1954",
  1988,
  "Giants of Jazz",
  "blakey,clifford-brown",
  "blakey:ds;clifford-brown:tp;lou-donaldson:as;curley-russell:b;hsilver:p;pee-wee-marquette:vo"
 ],
 [
  "the-clifford-brown-big-band-in-paris",
  "The Clifford Brown Big Band in Paris",
  1989,
  "Prestige",
  "clifford-brown",
  "william-boucaya:bs;clifford-brown:tp;jimmy-cleveland:tb;art-farmer:tp;gigi-gryce:as, arr;al-hayes:tb;quincy-jones:tp, arr;michelot:b;anthony-ortega:as;henri-renaud:p;clifford-solomon:ts;benny-vasseur:tb;jean-louis-viale:ds;henri-bernard:ts;alan-dawson:ds;fred-gerard:tp;henri-jouot:bs;bill-tamper:tb;fernand-verstraete:tp;walter-williams:tp"
 ],
 [
  "the-complete-paris-sessions-volume-2",
  "The Complete Paris Sessions, Volume 2",
  1997,
  "BMG France",
  "clifford-brown",
  "clifford-brown:tp;jimmy-gourley:g;gigi-gryce:as, arr;michelot:b;henri-renaud:p;jean-louis-viale:ds;quincy-jones:arr, tp;william-boucaya:bs;andre-debonneville:ts;art-farmer:tp;clifford-solomon:ts;benny-vasseur:tb;walter-williams:tp;jimmy-cleveland:tb;al-hayes:tb;anthony-ortega:as"
 ],
 [
  "complete-paris-session-volume-1",
  "Complete Paris Session, Volume 1",
  1997,
  "BMG France",
  "clifford-brown",
  "henri-bernard:ts;clifford-brown:tp;jimmy-cleveland:tb;alan-dawson:ds;art-farmer:tp;fred-gerard:tp;gigi-gryce:as, arr;al-hayes:tb;quincy-jones:tp, arr;henri-jouot:bs;michelot:b;anthony-ortega:as;henri-renaud:p;clifford-solomon:ts;bill-tamper:tb;fernand-verstraete:tp;walter-williams:tp;jimmy-gourley:g;jean-louis-viale:ds"
 ],
 [
  "complete-blue-note-studio-masters",
  "Complete Blue Note Studio Masters",
  2003,
  "Definitive Records",
  "clifford-brown",
  "clifford-brown:tp;lou-donaldson:as;pheath:b;elmo-hope:p;pjjones:ds;kclarke:ds;jimmy-heath:sax;jjjohnson:tb;jlewis:p;blakey:ds;gigi-gryce:as;charlie-rouse:ts"
 ],
 [
  "together-2",
  "Together",
  2005,
  "RLR Records",
  "clifford-brown,eric-dolphy",
  "clifford-brown:tp, p;eric-dolphy:as;harold-land:ts;george-morrow:b;richie-powell:p;roach:ds"
 ],
 [
  "the-lost-rehearsals-1953-1956",
  "The Lost Rehearsals 1953-1956",
  2009,
  "RLR Records",
  "clifford-brown",
  "clifford-brown:tp;tadd-dameron:p;golson:ts;gigi-gryce:as;pheath:b;pjjones:ds;herb-mullins:tb;teddy-edwards:ts;carl-perkins:p;roach:ds;george-morrow:b;richie-powell:p;rollins:ts"
 ],
 [
  "the-complete-quebec-jam-session",
  "The Complete Quebec Jam Session",
  2009,
  "RLR Records",
  "clifford-brown",
  "clifford-brown:tp;rob-mcconnell:tb;leo-blevins:g;nicky-hill:ts;george-morrow:b;roach:ds;rollins:ts;billy-wallace:p;harold-land:ts;richie-powell:p"
 ],
 [
  "city-lights",
  "City Lights",
  1957,
  "Blue Note",
  "morgan",
  "ray-bryant:p;pchambers:b;gcoleman:sax;curtis-fuller:tb;morgan:tp;ataylor:ds"
 ],
 [
  "vol-3",
  "Vol. 3",
  1957,
  "Blue Note",
  "morgan",
  "golson:ts, arr;pchambers:b;gigi-gryce:as, fl, woodwind;wkelly:p;morgan:tp;charlie-persip:ds"
 ],
 [
  "volume-2-sextet",
  "Volume 2, Sextet",
  1957,
  "Blue Note",
  "morgan",
  "pchambers:b;mobley:ts;morgan:tp;charlie-persip:ds;kenny-rodgers:as;hsilver:p"
 ],
 [
  "indeed",
  "Indeed!",
  1957,
  "Blue Note",
  "morgan",
  "pjjones:ds;morgan:tp;clarence-sharpe:as;hsilver:p;wilbur-ware:b"
 ],
 [
  "introducing-lee-morgan",
  "Introducing Lee Morgan",
  1957,
  "Savoy Records",
  "morgan,hank-mobley-quintet",
  "hjones:p;mobley:ts;morgan:tp;ataylor:ds;doug-watkins:b"
 ],
 [
  "dizzy-atmosphere",
  "Dizzy Atmosphere",
  1957,
  "Specialty Records",
  "al-grey,billy-mitchell,morgan,charlie-persip,paul-west,billy-root,wkelly",
  "al-grey:tb;wkelly:p;billy-mitchell:ts;morgan:tp;charlie-persip:ds;billy-root:bs;paul-west:b"
 ],
 [
  "double-or-nothin",
  "Double or Nothin'",
  1957,
  "Liberty",
  "charles-persip-and-the-jazz-statesmen,morgan,golson,wkelly",
  "golson:ts;wkelly:p;wilfred-middlebrooks:b;morgan:tp;charlie-persip:ds;stan-levey:ds;red-mitchell:b;frank-rosolino:tb;dick-shreve:p;conte-candoli:tp;bob-cooper:ts"
 ],
 [
  "candy",
  "Candy",
  1957,
  "Blue Note",
  "morgan",
  "sonny-clark:p;morgan:tp;ataylor:ds;doug-watkins:b"
 ],
 [
  "monday-night-at-birdland",
  "Monday Night at Birdland",
  1958,
  "Roulette",
  "mobley",
  "ray-bryant:p;tommy-bryant:b;curtis-fuller:tb;mobley:ts;morgan:tp;billy-root:sax;charles-specs-wright:ds"
 ],
 [
  "peckin-time",
  "Peckin’ Time",
  1958,
  "Blue Note",
  "mobley,morgan",
  "pchambers:b;wkelly:p;mobley:ts;morgan:tp;charlie-persip:ds"
 ],
 [
  "the-cooker",
  "The Cooker",
  1958,
  "Blue Note",
  "morgan",
  "pepper-adams:bs;pchambers:b;pjjones:ds;morgan:tp;timmons:p"
 ],
 [
  "expoobident",
  "Expoobident",
  1960,
  "Vee-Jay Records",
  "morgan",
  "blakey:ds;art-davis:b;eddie-higgins:p;clifford-jordan:ts;morgan:tp"
 ],
 [
  "leeway",
  "Leeway",
  1960,
  "Blue Note",
  "morgan",
  "blakey:ds;pchambers:b;mclean:as;timmons:p;morgan:tp"
 ],
 [
  "heres-lee-morgan",
  "Here's Lee Morgan",
  1960,
  "Vee-Jay Records",
  "morgan",
  "blakey:ds;pchambers:b;clifford-jordan:ts, sax;wkelly:p;morgan:tp"
 ],
 [
  "search-for-the-new-land",
  "Search for the New Land",
  1964,
  "Blue Note",
  "morgan",
  "grant-green:g;hancock:p;higgins:ds;morgan:tp;shorter:ts;workman:b"
 ],
 [
  "open-sesame",
  "Open Sesame",
  1960,
  "Blue Note",
  "hubbard",
  "tina-brooks:ts;hubbard:tp;clifford-jarvis:ds;sjones:b;tyner:p"
 ],
 [
  "goin-up",
  "Goin’ Up",
  1961,
  "Blue Note",
  "hubbard",
  "pchambers:b;hubbard:tp;pjjones:ds;mobley:ts;tyner:p"
 ],
 [
  "hub-cap",
  "Hub Cap",
  1961,
  "Blue Note",
  "hubbard",
  "pchambers:b;jimmy-heath:ts;hubbard:tp;pjjones:ds;julian-priester:tb;larry-ridley:b;cedar-walton:p"
 ],
 [
  "the-montgomery-brothers",
  "The Montgomery Brothers",
  1961,
  "Pacific Jazz",
  "the-montgomery-brothers,harold-land,hubbard",
  "waymon-atkinson:ts, sax;joe-bradley:p;hubbard:tp;alonzo-johnson:ts, sax;buddy-montgomery:vib, p;monk-montgomery:b;wes-montgomery:g;paul-parker:ds;tony-bazley:ds;harold-land:ts;richie-crabtree:p;benny-barth:ds"
 ],
 [
  "hub-tones",
  "Hub-Tones",
  1962,
  "Blue Note",
  "hubbard",
  "hancock:p;hubbard:tp;clifford-jarvis:ds;spaulding:as, fl;workman:b"
 ],
 [
  "ready-for-freddie",
  "Ready for Freddie",
  1962,
  "Blue Note",
  "hubbard",
  "art-davis:b;hubbard:tp;elvin:ds;shorter:ts;tyner:p;kiane-zawadi:euphonium"
 ],
 [
  "the-body-and-the-soul",
  "The Body & The Soul",
  1963,
  "Impulse!",
  "hubbard",
  "eric-dolphy:fl, as;louis-hayes:ds;hubbard:tp;shorter:arr, cond, ts;cedar-walton:p;workman:b;charles-davis:bs;curtis-fuller:tb;pjjones:ds;melba-liston:tb;seldon-powell:ts;jerome-richardson:ts, bs;al-de-risi:tp;ernie-royal:tp;clark-terry:tp;ed-armour:tp;jwatkins:frh;richard-williams:tp"
 ],
 [
  "the-artistry-of-freddie-hubbard",
  "The Artistry of Freddie Hubbard",
  1963,
  "Impulse!",
  "hubbard",
  "art-davis:b;tommy-flanagan:p;curtis-fuller:tb;john-gilmore:ts;louis-hayes:perc;hubbard:tp"
 ],
 [
  "breaking-point",
  "Breaking Point",
  1964,
  "Blue Note",
  "hubbard",
  "jchambers:ds;hubbard:tp;eddie-khan:b;ronnie-mathews:p;spaulding:as"
 ],
 [
  "doin-the-thang",
  "Doin’ the Thang!",
  1964,
  "Prestige",
  "ronnie-mathews,hubbard",
  "charles-davis:bs;albert-tootie-heath:ds;hubbard:tp;eddie-khan:b;ronnie-mathews:p"
 ],
 [
  "the-night-of-the-cookers-live-at-club-la-marchal-volume-1",
  "The Night of the Cookers: Live at Club La Marchal, Volume 1",
  1965,
  "Blue Note",
  "hubbard",
  "hubbard:tp;big-black:perc;pete-la-roca:ds;harold-mabern:p;morgan:tp;larry-ridley:b;spaulding:fl, as"
 ],
 [
  "minor-mishap",
  "Minor Mishap",
  1966,
  "Fontana",
  "hubbard",
  "pepper-adams:bs;hubbard:tp;lex-humphries:ds;duke-pearson:p;willie-wilson:tb"
 ],
 [
  "the-night-of-the-cookers-live-at-club-la-marchal-volume-2",
  "The Night of the Cookers: Live at Club La Marchal, Volume 2",
  1966,
  "Blue Note",
  "hubbard",
  "hubbard:tp;big-black:perc;pete-la-roca:ds;harold-mabern:p;larry-ridley:b;spaulding:as;morgan:tp"
 ],
 [
  "blue-spirits",
  "Blue Spirits",
  1967,
  "Blue Note",
  "hubbard",
  "big-black:perc;jhenderson:ts;hubbard:tp;clifford-jarvis:ds;harold-mabern:p;larry-ridley:b;spaulding:as, fl;kiane-zawadi:euphonium;cranshaw:b;pete-la-roca:ds;mobley:ts;tyner:p"
 ],
 [
  "backlash",
  "Backlash",
  1967,
  "Atlantic",
  "hubbard",
  "ray-appleton:ds;ray-barretto:perc;cunningham:b;dailey:p;hubbard:brass;spaulding:woodwind"
 ],
 [
  "chet-baker-quartet-featuring-russ-freeman",
  "Chet Baker Quartet featuring Russ Freeman",
  1953,
  "Pacific Jazz",
  "chet-baker,russ-freeman",
  "chet-baker:tp;larry-bunker:ds;russ-freeman:p;carson-smith:b;bob-neel:ds"
 ],
 [
  "chet-baker-sings",
  "Chet Baker Sings",
  1954,
  "Pacific Jazz",
  "chet-baker",
  "chet-baker:tp, vo;russ-freeman:p;bob-neel:ds;carson-smith:b;james-e-bond:b;peter-littman:ds;lawrence-marable:ds;shelly-manne:ds;joe-mondragon:b"
 ],
 [
  "chet-baker-and-strings",
  "Chet Baker & Strings",
  1954,
  "Columbia",
  "chet-baker",
  "chet-baker:tp;sam-cytron:vln;russ-freeman:p;jacques-gasselin:vln;victor-gottlieb:cello;george-kast:vln;lou-kievman:vln;shelly-manne:ds;joe-mondragon:b;paul-robyn:vln;eudice-shapiro:vln;paul-shure:vln;zoot-sims:ts;felix-slatkin:vln;bud-shank:as, fl"
 ],
 [
  "sings-and-plays-with-bud-shank-russ-freeman-and-strings",
  "Sings and Plays With Bud Shank, Russ Freeman and Strings",
  1955,
  "Pacific Jazz",
  "chet-baker",
  "chet-baker:tp, vo;russ-freeman:p;bob-neel:ds;carson-smith:b;marty-paich:arr;corky-hale:harp;ray-kramer:cello;edgar-lustgarten:cello;red-mitchell:b;kurt-reher:cello;bud-shank:fl;eleanor-slatkin:cello;johnny-mandel:arr;frank-campo:arr"
 ],
 [
  "the-trumpet-artistry-of-chet-baker",
  "The Trumpet Artistry of Chet Baker",
  1955,
  "Pacific Jazz",
  "chet-baker",
  "shelly-manne:ds;chet-baker:tp;bob-brookmeyer:tb;russ-freeman:p;bud-shank:bs;larry-bunker:ds;carson-smith:b;bob-neel:ds;herb-geller:ts;bob-gordon:bs;joe-mondragon:b;jack-montrose:ts;bobby-white:ds;bob-whitlock:b"
 ],
 [
  "playboys",
  "Playboys",
  1956,
  "World Pacific",
  "chet-baker,art-pepper",
  "chet-baker:tp;curtis-counce:b;lawrence-marable:ds;art-pepper:as;carl-perkins:p;phil-urso:ts"
 ],
 [
  "quartet-russ-freeman-chet-baker",
  "Quartet: Russ Freeman Chet Baker",
  1957,
  "Pacific Jazz",
  "chet-baker",
  "chet-baker:tp;russ-freeman:p;shelly-manne:ds;leroy-vinnegar:b"
 ],
 [
  "it-could-happen-to-you-chet-baker-sings",
  "It Could Happen to You: Chet Baker Sings",
  1958,
  "Riverside",
  "chet-baker",
  "chet-baker:tp, vo;kenny-drew:p;pjjones:ds;george-morrow:b;sjones:b;dannie-richmond:ds"
 ],
 [
  "chet-baker-in-new-york",
  "Chet Baker in New York",
  1958,
  "Riverside",
  "chet-baker",
  "chet-baker:tp;pchambers:b;johnny-griffin:ts;ahaig:p;pjjones:ds"
 ],
 [
  "chet",
  "Chet",
  1959,
  "Riverside",
  "chet-baker",
  "pepper-adams:bs;chet-baker:tp;kenny-burrell:g;pchambers:b;bevans:p;pjjones:ds;connie-kay:ds;herbie-mann:fl"
 ],
 [
  "chet-baker-plays-the-best-of-lerner-and-loewe",
  "Chet Baker Plays the Best of Lerner & Loewe",
  1959,
  "Riverside",
  "chet-baker",
  "pepper-adams:bs;chet-baker:tp;bob-corwin:p;clifford-jarvis:ds;herbie-mann:fl, ts;earl-may:b;zoot-sims:as, ts;bevans:p"
 ],
 [
  "chet-baker-in-milan",
  "Chet Baker in Milan",
  1960,
  "Jazzland",
  "chet-baker",
  "giulio-libano:arr;chet-baker:tp;gianni-basso:ts;franco-cerri:b;glauco-masetti:as;renato-sellani:p;gene-voctory:ds"
 ],
 [
  "chet-is-back",
  "Chet Is Back!",
  1962,
  "RCA Victor",
  "chet-baker",
  "chet-baker:tp;daniel-humair:ds;bobby-jaspar:reeds;benoit-quersin:b;rene-thomas:g;amedeo-tommasi:p;amadeo-thommasi:p"
 ],
 [
  "the-most-important-jazz-album-of-1964-65",
  "The Most Important Jazz Album of 1964/65",
  1964,
  "Colpix",
  "chet-baker",
  "chet-baker:flh;hal-galper:p;merritt:b;charlie-rice:ds;pino-urso:reeds"
 ],
 [
  "bakers-holiday",
  "Baker’s Holiday",
  1965,
  "Limelight",
  "chet-baker",
  "jimmy-mundy:arr;everett-barksdale:g;leon-cohen:reeds;rdavis:b;hank-freeman:reeds;bill-holcombe:reeds;hjones:p;connie-kay:ds;seldon-powell:reeds;alan-ross:reeds;chet-baker:flh, vo"
 ],
 [
  "afro-cuban",
  "Afro-Cuban",
  1955,
  "Blue Note",
  "kenny-dorham",
  "blakey:ds;kenny-dorham:tp;richie-goldberg:perc;jjjohnson:tb;mobley:ts;cecil-payne:bs;oscar-pettiford:b;hsilver:p;carlos-patato-valdes:perc"
 ],
 [
  "round-about-midnight-at-the-cafe-bohemia",
  "'Round About Midnight at the Cafe Bohemia",
  1956,
  "",
  "kenny-dorham",
  "kenny-burrell:g;kenny-dorham:tp;arthur-edgehill:ds, perc;sjones:b;j-r-monterose:ts;timmons:p"
 ],
 [
  "rollins-plays-for-bird",
  "Rollins Plays for Bird",
  1956,
  "Prestige",
  "rollins",
  "kenny-dorham:tp;wade-legge:p;george-morrow:b;roach:ds;rollins:ts"
 ],
 [
  "pretty-for-the-people",
  "Pretty for the People",
  1957,
  "Savoy Records",
  "a-k-salim,johnny-griffin,kenny-dorham,pepper-adams,wkelly,pchambers,roach",
  "a-k-salim:arr;pepper-adams:sax;pchambers:b;buster-cooper:tb;kenny-dorham:tp;johnny-griffin:ts;wkelly:p;chano-pozo:perc;roach:ds"
 ],
 [
  "jazz-contrasts",
  "Jazz Contrasts",
  1957,
  "Riverside",
  "kenny-dorham-quintet,rollins",
  "kenny-dorham:tp;hjones:p;oscar-pettiford:b;roach:ds;rollins:ts;betty-glamann:harp"
 ],
 [
  "this-is-the-moment-kenny-dorham-sings-and-plays",
  "This Is the Moment! Kenny Dorham Sings and Plays",
  1958,
  "Riverside",
  "kenny-dorham",
  "kenny-dorham:tp, vo;curtis-fuller:tb;sjones:b;charlie-persip:ds;cedar-walton:p;g-t-hogan:ds"
 ],
 [
  "meet-oliver-nelson",
  "Meet Oliver Nelson",
  1959,
  "New Jazz",
  "oliver-nelson,kenny-dorham,ray-bryant",
  "ray-bryant:p;kenny-dorham:tp;wendell-marshall:b;oliver-nelson:ts;ataylor:ds"
 ],
 [
  "eastward-ho-harold-land-in-new-york",
  "Eastward Ho! Harold Land in New York",
  1960,
  "Jazzland",
  "harold-land,kenny-dorham",
  "kenny-dorham:tp;clarence-jones:b;harold-land:ts;amos-trice:p"
 ],
 [
  "jazz-contemporary",
  "Jazz Contemporary",
  1960,
  "Time Records",
  "kenny-dorham",
  "charles-davis:bs;kenny-dorham:tp;arnold-buddy-enlow:perc;garrison:b;steve-kuhn:p;butch-warren:b"
 ],
 [
  "the-arrival-of-kenny-dorham",
  "The Arrival of Kenny Dorham",
  1960,
  "Jaro International",
  "kenny-dorham",
  "charlie-davis:bs;kenny-dorham:tp;arnold-buddy-enlow:ds;tommy-flanagan:p;butch-warren:b"
 ],
 [
  "quiet-kenny",
  "Quiet Kenny",
  1960,
  "New Jazz",
  "kenny-dorham",
  "pchambers:b;kenny-dorham:tp;tommy-flanagan:p;ataylor:ds"
 ],
 [
  "jerome-kern-showboat",
  "Jerome Kern Showboat",
  1961,
  "Time Records",
  "kenny-dorham-quintet",
  "kenny-dorham:tp;kenny-drew:p;garrison:b;jimmy-heath:ts;ataylor:ds"
 ],
 [
  "whistle-stop",
  "Whistle Stop",
  1961,
  "",
  "kenny-dorham",
  "pchambers:b;kenny-dorham:tp;kenny-drew:p;pjjones:ds, perc;mobley:ts"
 ],
 [
  "inta-somethin",
  "Inta Somethin'",
  1962,
  "Pacific Jazz",
  "kenny-dorham,mclean",
  "wbishop:p;kenny-dorham:tp;mclean:as;ataylor:ds;leroy-vinnegar:b"
 ],
 [
  "matador",
  "Matador",
  1963,
  "United Artists Jazz",
  "kenny-dorham",
  "kenny-dorham:tp;mclean:as;j-c-moses:ds, perc;theodore-teddy-smith:b;timmons:p"
 ],
 [
  "bohemia-after-dark",
  "Bohemia After Dark",
  1955,
  "Savoy Records",
  "kclarke,nat-adderley,hsilver,cannonball,donald-byrd,pchambers,jerome-richardson",
  "cannonball:as;nat-adderley:tp;donald-byrd:tp;pchambers:b;kclarke:ds;jerome-richardson:ts, fl;hsilver:p;hjones:p"
 ],
 [
  "byrds-eye-view",
  "Byrds Eye View",
  1955,
  "Esquire Records",
  "donald-byrd",
  "blakey:ds;donald-byrd:tp;joe-gordon:tp;mobley:ts;hsilver:p;doug-watkins:b"
 ],
 [
  "2-trumpets",
  "2 Trumpets",
  1956,
  "Prestige",
  "art-farmer,donald-byrd",
  "donald-byrd:tp;art-farmer:tp;bharris:p;mclean:as;ataylor:ds;doug-watkins:b"
 ],
 [
  "the-young-bloods",
  "The Young Bloods",
  1956,
  "Prestige",
  "phil-woods,donald-byrd",
  "donald-byrd:tp;teddy-kotick:b;charlie-persip:ds;phil-woods:as"
 ],
 [
  "byrd-jazz",
  "Byrd Jazz",
  1956,
  "Transition",
  "donald-byrd",
  "donald-byrd:tp;frank-gant:perc;bharris:p;alvin-jackson:b;yusef-lateef:ts;kiane-zawadi:euphonium"
 ],
 [
  "byrds-word",
  "Byrd's Word",
  1956,
  "Savoy Records",
  "donald-byrd",
  "donald-byrd:tp;pchambers:b;kclarke:ds;frank-foster:ts;hjones:p"
 ],
 [
  "byrd-blows-on-beacon-hill",
  "Byrd Blows on Beacon Hill",
  1956,
  "Blue Note",
  "donald-byrd",
  "donald-byrd:tp;ray-santisi:p;doug-watkins:b;jimmy-zitano:ds"
 ],
 [
  "modern-jazz-perspective",
  "Modern Jazz Perspective",
  1957,
  "Columbia",
  "donald-byrd,gigi-gryce",
  "donald-byrd:tp;gigi-gryce:as;wkelly:p;wendell-marshall:b;jackie-paris:vo, banjo;ataylor:ds;jimmy-cleveland:tb;sahib-shihab:bs;jwatkins:frh"
 ],
 [
  "new-formulas-from-the-jazz-lab",
  "New Formulas From the Jazz Lab",
  1957,
  "RCA",
  "gigi-gryce,donald-byrd",
  "donald-byrd:tp;pchambers:b;gigi-gryce:as;hjones:p;ataylor:ds"
 ],
 [
  "this-is-new",
  "This Is New",
  1957,
  "Riverside",
  "kenny-drew",
  "donald-byrd:tp;kenny-drew:p;g-t-hogan:ds;mobley:ts;wilbur-ware:b"
 ],
 [
  "jazz-eyes",
  "Jazz Eyes",
  1957,
  "Regent Records",
  "john-jenkins,donald-byrd,curtis-fuller,tommy-flanagan,doug-watkins,ataylor",
  "donald-byrd:tp;tommy-flanagan:p;curtis-fuller:tb;john-jenkins:as;ataylor:ds;doug-watkins:b"
 ],
 [
  "jazz-lab",
  "Jazz Lab",
  1957,
  "Columbia",
  "donald-byrd,gigi-gryce",
  "don-butterfield:tuba;donald-byrd:tp;tommy-flanagan:p;gigi-gryce:as;wendell-marshall:b;benny-powell:tb;sahib-shihab:bs;ataylor:ds;jwatkins:frh;wade-legge:p;jimmy-cleveland:tb"
 ],
 [
  "wailing-with-lou",
  "Wailing With Lou",
  1957,
  "Blue Note",
  "lou-donaldson-quintet",
  "donald-byrd:tp;lou-donaldson:as;herman-foster:p;john-peck-morrison:b;ataylor:ds"
 ],
 [
  "jazz-in-paris-byrd-in-paris",
  "Jazz in Paris: Byrd in Paris",
  1958,
  "Brunswick",
  "donald-byrd-quintet",
  "donald-byrd:tp;walter-davis-jr:p;bobby-jaspar:fl, woodwind;ataylor:ds;doug-watkins:b"
 ],
 [
  "off-to-the-races",
  "Off to the Races",
  1959,
  "Blue Note",
  "donald-byrd",
  "pepper-adams:bs;donald-byrd:tp;sjones:b;wkelly:p;mclean:as;ataylor:ds"
 ],
 [
  "jazz-patterns",
  "Jazz Patterns",
  1970,
  "Everest Records",
  "jhenderson,wshaw",
  "tony-waters:perc;cables:ep;jhenderson:ts;ron-mcclure:b;wshaw:brass;lwhite:perc"
 ],
 [
  "anthenagin",
  "Anthenagin",
  1973,
  "Prestige",
  "jm,wshaw,cedar-walton",
  "mickey-bass:b;blakey:ds;carter-jefferson:ts;wshaw:tp;cedar-walton:p;tony-waters:perc;steve-turre:tb;michael-howell:g"
 ],
 [
  "the-moontrane",
  "The Moontrane",
  1975,
  "Muse Records",
  "wshaw",
  "onaje-allan-gumbs:p;azar-lawrence:sax;wshaw:tp;steve-turre:tb;buster-williams:b;victor-lewis:ds;guilherme-franco:perc;tony-waters:perc;cecil-mcbee:b"
 ],
 [
  "ichi-ban",
  "Ichi-Ban",
  1976,
  "Timeless Records",
  "louis-hayes,junior-cook,wshaw,ronnie-mathews,sjames,guilherme-franco",
  "junior-cook:ts;guilherme-franco:perc;louis-hayes:ds;sjames:b;ronnie-mathews:p;wshaw:tp"
 ],
 [
  "love-dance",
  "Love Dance",
  1976,
  "Muse Records",
  "wshaw",
  "joe-bonner:p;guilherme-franco:perc;billy-harper:ts;victor-lewis:ds;cecil-mcbee:b;wshaw:tp;steve-turre:tb;tony-waters:perc;rene-mclean:as"
 ],
 [
  "rosewood",
  "Rosewood",
  1978,
  "Columbia",
  "wshaw",
  "lois-colin:harp;sammy-figueroa:perc;onaje-allan-gumbs:p, ep;armen-halburian:perc;jhenderson:ts;chouston:b;carter-jefferson:sax, ts, ss;victor-lewis:ds;rene-mclean:sax;janice-robinson:tb;wshaw:tp, flh;steve-turre:tb;james-vass:sax;artie-webb:fl;frank-wess:fl"
 ],
 [
  "little-reds-fantasy",
  "Little Red’s Fantasy",
  1978,
  "Muse Records",
  "wshaw",
  "sjames:b;ronnie-mathews:p;eddie-moore:ds;wshaw:tp;frank-strozier:as"
 ],
 [
  "stepping-stones-live-at-the-village-vanguard",
  "Stepping Stones: Live at the Village Vanguard",
  1978,
  "CBS",
  "wshaw",
  "onaje-allan-gumbs:p;chouston:b;carter-jefferson:sax;victor-lewis:ds;wshaw:brass"
 ],
 [
  "for-sure",
  "For Sure!",
  1980,
  "Columbia",
  "wshaw",
  "akua-dixon:cello;gayle-dixon:vln;winterton-garvey:vln;sjames:b;victor-lewis:ds;richard-locker:cello;maxine-roach:vln;veronica-salas:vln;veronica-sales:vln;wshaw:tp, flh, brass;larry-willis:p;bartz:as;steve-turre:tb;curtis-fuller:tb;carter-jefferson:sax, ts;spaulding:fl;nana-vasconcelos:perc;judi-singh:vo"
 ],
 [
  "the-iron-men",
  "The Iron Men",
  1981,
  "Muse Records",
  "wshaw",
  "muhal-richard-abrams:p;arthur-blythe:as;jchambers:ds;cecil-mcbee:b;wshaw:tp, flh;anthony-braxton:cl, as, ss;victor-lewis:ds"
 ],
 [
  "united",
  "United",
  1981,
  "Columbia",
  "wshaw",
  "sjames:b;mmiller:p;tony-reedus:ds;wshaw:flh, tp;steve-turre:tb;bartz:as"
 ],
 [
  "lotus-flower",
  "Lotus Flower",
  1982,
  "",
  "wshaw",
  "sjames:b;mmiller:p;tony-reedus:ds;wshaw:tp;steve-turre:tb"
 ],
 [
  "in-the-beginning",
  "In the Beginning",
  1983,
  "Muse Records",
  "wshaw",
  "rcarter:b;jchambers:ds;jhenderson:ts;wshaw:tp;lyoung:p;pchambers:b;hancock:p"
 ],
 [
  "setting-standards",
  "Setting Standards",
  1985,
  "Muse Records",
  "wshaw",
  "victor-jones:ds, perc;wshaw:flh, tp;cedar-walton:p;buster-williams:b"
 ],
 [
  "big-6",
  "Big 6",
  1958,
  "Riverside",
  "blue-mitchell",
  "curtis-fuller:tb;johnny-griffin:ts;pjjones:ds;wkelly:p;blue-mitchell:tp;wilbur-ware:b"
 ],
 [
  "out-of-the-blue",
  "Out of the Blue",
  1959,
  "Riverside",
  "blue-mitchell",
  "blakey:ds;golson:ts;sjones:b;wkelly:p;blue-mitchell:tp;pchambers:b"
 ],
 [
  "blue-soul",
  "Blue Soul",
  1959,
  "Riverside",
  "blue-mitchell",
  "curtis-fuller:tb;jimmy-heath:ts;pjjones:ds;sjones:b;wkelly:p;blue-mitchell:tp"
 ],
 [
  "blues-moods",
  "Blue’s Moods",
  1960,
  "Riverside",
  "blue-mitchell",
  "roy-brooks:ds;sjones:b;wkelly:p;blue-mitchell:tp"
 ],
 [
  "smooth-as-the-wind",
  "Smooth as the Wind",
  1961,
  "Riverside",
  "blue-mitchell",
  "tadd-dameron:arr;golson:arr, cond;jimmy-cleveland:tb;burt-collins:tp;tommy-flanagan:p;bernie-glow:tp;urbie-green:tb;blue-mitchell:tp;charlie-persip:ds;willie-ruff:frh;clark-terry:tp;tommy-williams:b;pjjones:ds;julian-priester:tb;britt-woodman:tb"
 ],
 [
  "a-sure-thing",
  "A Sure Thing",
  1962,
  "Original Jazz Classics",
  "blue-mitchell,pepper-adams,jimmy-heath,wkelly",
  "jimmy-heath:arr, ts;pepper-adams:bs;albert-tootie-heath:ds;sjones:b;wkelly:p;blue-mitchell:tp;jerome-richardson:as, fl;clark-terry:tp;jwatkins:frh;pat-patrick:bs"
 ],
 [
  "the-cup-bearers",
  "The Cup Bearers",
  1963,
  "Riverside",
  "blue-mitchell",
  "roy-brooks:ds;junior-cook:ts;blue-mitchell:tp;gene-taylor:b;cedar-walton:p"
 ],
 [
  "the-thing-to-do",
  "The Thing to Do",
  1964,
  "Blue Note",
  "blue-mitchell",
  "junior-cook:ts;corea:p;afoster:ds;blue-mitchell:tp;gene-taylor:b"
 ],
 [
  "bring-it-home-to-me",
  "Bring It Home to Me",
  1966,
  "Blue Note",
  "blue-mitchell",
  "junior-cook:ts;higgins:ds;harold-mabern:p;blue-mitchell:tp;gene-taylor:b"
 ],
 [
  "boss-horn",
  "Boss Horn",
  1967,
  "Blue Note",
  "blue-mitchell",
  "duke-pearson:arr;pepper-adams:bs;junior-cook:ts;jerry-dodgion:as, fl;blue-mitchell:tp;julian-priester:tb;mickey-roker:ds;gene-taylor:b;cedar-walton:p;corea:p"
 ],
 [
  "heads-up",
  "Heads Up!",
  1968,
  "Blue Note",
  "blue-mitchell",
  "jimmy-heath:arr;pepper-adams:bs;burt-collins:tp;junior-cook:ts;jerry-dodgion:as, fl, woodwind;afoster:ds;blue-mitchell:tp;julian-priester:tb;gene-taylor:b;tyner:p;duke-pearson:arr;don-pickett:arr;melba-liston:arr"
 ],
 [
  "bantu-village",
  "Bantu Village",
  1969,
  "Blue Note",
  "blue-mitchell",
  "monk-higgins:arr, cond, p, perc;bobby-bryant:tp;buddy-collette:fl;dee-ervin:p, perc;king-errisson:perc;wilton-felder:b;william-green:as, fl;paul-humphrey:ds;plas-johnson:ts;charles-loper:tb;blue-mitchell:tp;freddie-robinson:g;al-vescovo:g;alan-estes:perc;john-guerin:ds;bob-west:b"
 ],
 [
  "collision-in-black",
  "Collision in Black",
  1969,
  "Blue Note",
  "blue-mitchell",
  "dee-ervin:org, perc;miles-grayson:p, perc;monk-higgins:arr, ts, org, p;john-cyr:perc;jim-horn:fl;paul-humphrey:ds;dick-hyde:tb;blue-mitchell:tp;anthony-ortega:ts;jack-redmond:tb;al-vescovo:g;ewatts:fl;bob-west:b"
 ],
 [
  "vital-blue",
  "Vital Blue",
  1971,
  "Mainstream Records",
  "blue-mitchell",
  "wbishop:p;stanley-gilbert:b;jhenderson:woodwind;blue-mitchell:tp;doug-sides:perc;ewatts:ts;susaye-greene:vo"
 ],
 [
  "blue-mitchell",
  "Blue Mitchell",
  1971,
  "Mainstream Records",
  "blue-mitchell",
  "wbishop:p;jimmy-forrest:ts;larry-gales:b;blue-mitchell:tp;doug-sides:perc"
 ],
 [
  "when-farmer-met-gryce",
  "When Farmer Met Gryce",
  1955,
  "Prestige",
  "art-farmer,gigi-gryce",
  "kclarke:ds;art-farmer:tp;gigi-gryce:as;pheath:b;hsilver:p;addison-farmer:b;freddie-redd:p;ataylor:ds"
 ],
 [
  "earthy",
  "Earthy",
  1957,
  "Prestige",
  "the-prestige-all-stars,kenny-burrell,art-farmer,hal-mckusick,mal-waldron,teddy-kotick,ed-thigpen",
  "kenny-burrell:g;al-cohn:ts;art-farmer:tp;teddy-kotick:b;hal-mckusick:as;ed-thigpen:ds;mal-waldron:p"
 ],
 [
  "farmers-market",
  "Farmer's Market",
  1958,
  "Prestige",
  "art-farmer",
  "kenny-drew:p;addison-farmer:b;art-farmer:tp;elvin:ds;mobley:ts"
 ],
 [
  "modern-art",
  "Modern Art",
  1958,
  "United Artists",
  "art-farmer",
  "dave-bailey:ds;bevans:p;addison-farmer:b;art-farmer:tp;golson:ts"
 ],
 [
  "alabama-concerto",
  "Alabama Concerto",
  1959,
  "Riverside",
  "john-benson-brooks,cannonball,art-farmer",
  "john-benson-brooks:arr, p;cannonball:as;art-farmer:tp;barry-galbraith:g;milt-hinton:b"
 ],
 [
  "brass-shout",
  "Brass Shout",
  1959,
  "United Artists",
  "art-farmer",
  "golson:arr;wayne-andre:tb, baritone horn;don-butterfield:tuba;art-farmer:tp;pheath:b;elvin:ds;morgan:tp;ernie-royal:tp;jimmy-cleveland:tb;curtis-fuller:tb"
 ],
 [
  "the-jazztet-and-john-lewis",
  "The Jazztet and John Lewis",
  1961,
  "Argo",
  "the-jazztet,jlewis,art-farmer,golson",
  "jlewis:arr, cond;art-farmer:tp;golson:ts;albert-tootie-heath:ds;tom-mcintosh:tb;cedar-walton:p;tommy-williams:b"
 ],
 [
  "big-city-sounds",
  "Big City Sounds",
  1961,
  "Argo",
  "the-jazztet,art-farmer,golson",
  "art-farmer:tp;golson:ts;albert-tootie-heath:ds;tom-mcintosh:tb;cedar-walton:p;tommy-williams:b"
 ],
 [
  "early-art",
  "Early Art",
  1961,
  "Prestige",
  "art-farmer",
  "addison-farmer:b;art-farmer:tp;wkelly:p;herb-lovelle:ds;kclarke:ds;pheath:b;rollins:ts;hsilver:p"
 ],
 [
  "baroque-sketches",
  "Baroque Sketches",
  1967,
  "Columbia",
  "art-farmer",
  "golson:arr"
 ],
 [
  "what-happens",
  "What Happens?...",
  1968,
  "Fontana",
  "art-farmer,phil-woods",
  "art-farmer:flh;daniel-humair:ds;martial-solal:p;henri-texier:b;phil-woods:as"
 ],
 [
  "homecoming",
  "Homecoming",
  1971,
  "Mainstream Records",
  "art-farmer",
  "art-farmer:flh;james-forman:perc;jimmy-heath:fl, ss, ts;higgins:ds;sjones:b;warren-smith:perc;cedar-walton:p"
 ],
 [
  "gentle-eyes",
  "Gentle Eyes",
  1972,
  "Mainstream Records",
  "art-farmer",
  "hans-salomon:arr, as, bcl;erich-bachtragl:perc;wladi-cermac:vln;robert-demmer:tp;art-farmer:flh;paul-fickl:vln;johann-fuchs:vln;heinz-fussganger:cello;rudolf-hansen:b;herbert-heide:vln;garney-hicks:tb;jula-koch:perc;erich-koritschoner:vln;hans-low:fl;bruno-mayr:vln;richard-oesterreicher:g;fritz-pauer:p;kurt-plaschka:vln;robert-politzer:tp;wolfgang-reichert:vln;julius-scheybal:g;bruno-schimann:cello;dagmar-sothje:cello;walter-topf:vln;jimmy-woode:b;leszek-zadlo:sax;gerhard-zatschek:cello"
 ],
 [
  "a-sleeping-bee",
  "A Sleeping Bee",
  1974,
  "Grammofonverket",
  "art-farmer",
  "art-farmer:flh, tp;tony-inzalaco:ds;louis-sabu-martinez:perc;red-mitchell:b;island-ostlund:ds;janne-schaffer:g;goran-strandberg:p"
 ],
 [
  "newport-jazz-festival-japan",
  "Newport Jazz Festival Japan",
  1974,
  "",
  "joe-newman,art-farmer,illinois-jacquet,james-moody,mulligan,jimmy-smith,kenny-burrell,jack-six,roy-haynes",
  "kenny-burrell:g;art-farmer:flh;roy-haynes:ds;illinois-jacquet:ts;james-moody:woodwind;mulligan:bs;joe-newman:tp;jack-six:b;jimmy-smith:key"
 ],
 [
  "booker-little",
  "Booker Little",
  1960,
  "Time Records",
  "booker-little",
  "tommy-flanagan:p;roy-haynes:ds;scott-lafaro:b;booker-little:tp;wkelly:p"
 ],
 [
  "the-third-world",
  "The Third World",
  1960,
  "Warwick",
  "donald-byrd,booker-little",
  "don-ellis:tp;addison-farmer:b;curtis-fuller:tb;pjjones:ds;booker-little:tp;willie-rodriguez:perc;ed-shaughnessy:ds, vib;mal-waldron:p;marcus-belgrave:tp;donald-byrd:tp;armando-peraza:perc;pepper-adams:bs;pchambers:b;bevans:p;earl-zindars:timpani;teddy-charles:vib;booker-ervin:ts"
 ],
 [
  "out-front",
  "Out Front",
  1961,
  "Candid",
  "booker-little",
  "art-davis:b;eric-dolphy:as, bcl, fl;don-friedman:p;booker-little:tp;julian-priester:tb;roach:ds, perc, timpani;rcarter:b"
 ],
 [
  "booker-little-and-friend",
  "Booker Little and Friend",
  1962,
  "Bethlehem Records",
  "booker-little",
  "gcoleman:ts;don-friedman:p;pete-la-roca:ds;booker-little:tp;julian-priester:tb;workman:b"
 ],
 [
  "far-cry",
  "Far Cry",
  1962,
  "New Jazz",
  "eric-dolphy,booker-little",
  "jaki-byard:p;rcarter:b;eric-dolphy:as, bcl, fl;roy-haynes:ds;booker-little:tp"
 ],
 [
  "memorial-album",
  "Memorial Album",
  1989,
  "Prestige",
  "eric-dolphy,booker-little",
  "ed-blackwell:ds;rdavis:b;eric-dolphy:as, bcl;booker-little:tp;mal-waldron:p"
 ],
 [
  "it-is-revealed",
  "It Is Revealed",
  1963,
  "Zounds",
  "prince-lasha,sonny-simmons,clifford-jordan,don-cherry",
  "orville-harrison:b;vishnu-wood:b;don-cherry:tp;clifford-jordan:ts;fred-lyman:flh;charles-moffett:ds;prince-lasha:fl;sonny-simmons:as"
 ],
 [
  "at-beethoven-hall",
  "At Beethoven Hall",
  1965,
  "SABA",
  "george-russell-sextet,don-cherry",
  "cameron-brown:b;albert-tootie-heath:ds;bertil-lovgren:tp;ray-pitts:ts;george-russell:p;brian-trentham:tb"
 ],
 [
  "at-beethoven-hall-ii",
  "At Beethoven Hall II",
  1965,
  "SABA",
  "george-russell-sextet,don-cherry",
  "don-cherry:tp;cameron-brown:b;albert-tootie-heath:ds;bertil-lovgren:tp;ray-pitts:ts;george-russell:p;brian-trentham:tb"
 ],
 [
  "complete-communion",
  "Complete Communion",
  1966,
  "Blue Note",
  "don-cherry",
  "gato-barbieri:ts;ed-blackwell:ds;don-cherry:tp;henry-grimes:b"
 ],
 [
  "new-york-eye-and-ear-control",
  "New York Eye and Ear Control",
  1966,
  "ESP-Disk’",
  "albert-ayler,don-cherry,john-tchicai,roswell-rudd,gary-peacock,sunny-murray",
  "albert-ayler:ts;don-cherry:tp;gary-peacock:b;roswell-rudd:tb;john-tchicai:ts;sunny-murray:ds"
 ],
 [
  "symphony-for-improvisers",
  "Symphony for Improvisers",
  1966,
  "Blue Note",
  "don-cherry",
  "karl-berger:p, vib;henry-grimes:b;jean-francois-jenny-clark:b;pharoah:fl, ts;gato-barbieri:ts;ed-blackwell:ds;don-cherry:tp"
 ],
 [
  "the-avant-garde",
  "The Avant-Garde",
  1966,
  "Atlantic",
  "coltrane,don-cherry",
  "ed-blackwell:ds;don-cherry:tp;coltrane:ts, ss;pheath:b;charlie-haden:b"
 ],
 [
  "where-is-brooklyn",
  "Where Is Brooklyn?",
  1969,
  "Blue Note",
  "don-cherry",
  "ed-blackwell:ds;don-cherry:tp;henry-grimes:b;pharoah:woodwind"
 ],
 [
  "eternal-rhythm",
  "Eternal Rhythm",
  1969,
  "MPS",
  "don-cherry",
  "karl-berger:p, vib, gamelan;joachim-kuhn:p;albert-mangelsdorff:tb;sonny-sharrock:g;eje-thelin:tb"
 ],
 [
  "actions",
  "Actions",
  1971,
  "Philips",
  "don-cherry,krzysztof-penderecki,the-new-eternal-rhythm-orchestra",
  "don-cherry:vo, fl, pocket trumpet;moki-cherry:tambura;fred-van-hove:p, org;loes-macgillycutty:vo;krzysztof-penderecki:cond"
 ],
 [
  "relativity-suite",
  "Relativity Suite",
  1973,
  "JCOA Records",
  "don-cherry,the-jazz-composers-orchestra",
  "don-cherry:tp, vo, perc, conch;frank-lowe:ts, vo;dewey-redman:ts, vo;carlos-ward:as, vo;ed-blackwell:ds;carla-bley:p;pat-dixon:cello;sharon-freeman:frh;charlie-haden:b;jack-jeffers:tuba;leroy-jenkins:vln;joan-kalisch:vln;paul-motian:perc;nan-newton:vln;jane-robertson:cello;brian-trentham:tb"
 ],
 [
  "orient",
  "Orient",
  1973,
  "Affinity",
  "don-cherry",
  "han-bennink:ds, perc, accordion;don-cherry:p, fl, pocket trumpet;moki-cherry:tambura;johnny-dyani:b;okay-temiz:ds"
 ],
 [
  "blue-lake",
  "Blue Lake",
  1974,
  "BYG Records",
  "don-cherry",
  "don-cherry:p, fl, pocket trumpet;johnny-dyani:b;okay-temiz:ds"
 ],
 [
  "live-in-ankara",
  "Live in Ankara",
  1978,
  "Sonet",
  "don-cherry",
  "selcuk-sun:b;okay-temiz:perc"
 ],
 [
  "mandingo-griot-society",
  "Mandingo Griot Society",
  1978,
  "Flying Fish Records",
  "mandingo-griot-society,don-cherry",
  "hamid-drake:ds, vo, perc, bell, shakers;adam-rudolph:vo, perc, bell, djembe, dunun, shekere;foday-musa-suso:vo, donso ngɔni, kora, shakers;joe-thomas:b, vo, shakers;don-cherry:tp"
 ],
 [
  "clark-terry",
  "Clark Terry",
  1955,
  "EmArcy",
  "clark-terry",
  "quincy-jones:arr;blakey:ds;jimmy-cleveland:tb;wendell-marshall:b;cecil-payne:bs;oscar-pettiford:cello;hsilver:p;clark-terry:tp"
 ],
 [
  "in-orbit",
  "In Orbit",
  1958,
  "Riverside",
  "clark-terry,monk",
  "pjjones:ds;sjones:b;monk:p;clark-terry:flh"
 ],
 [
  "color-changes",
  "Color Changes",
  1960,
  "Candid",
  "clark-terry",
  "joe-benjamin:b;tommy-flanagan:p;jimmy-knepper:tb;yusef-lateef:fl, oboe, ts, cor anglais;seldon-powell:fl, ts;ed-shaughnessy:ds;clark-terry:flh, tp;jwatkins:frh;budd-johnson:p"
 ],
 [
  "clark-terry-and-his-orchestra",
  "Clark Terry and His Orchestra",
  1960,
  "Storyville Records",
  "clark-terry,paul-gonsalves",
  "raymond-fol:p;paul-gonsalves:ts;clark-terry:tp;sam-woodyard:perc"
 ],
 [
  "tate-a-tate",
  "Tate-A-Tate",
  1960,
  "Swingville",
  "buddy-tate,clark-terry",
  "tommy-flanagan:p;larry-gales:b;buddy-tate:ts;ataylor:ds;clark-terry:tp, flh"
 ],
 [
  "back-in-beans-bag",
  "Back in Bean's Bag",
  1963,
  "Columbia",
  "coleman-hawkins,clark-terry",
  "dave-bailey:ds;tommy-flanagan:p;coleman-hawkins:ts;major-holley:b;clark-terry:tp"
 ],
 [
  "who-is-gary-burton",
  "Who is Gary Burton?",
  1963,
  "Essential Jazz Classics",
  "gary-burton,clark-terry,chris-swansen,tommy-flanagan,john-neves,joe-morello,phil-woods",
  "joe-benjamin:b;gary-burton:vib;hank-garland:g;joe-morello:ds;murrey-harman:ds"
 ],
 [
  "the-happy-horns-of-clark-terry",
  "The Happy Horns of Clark Terry",
  1964,
  "Impulse!",
  "clark-terry",
  "milt-hinton:b;roger-kellaway:p;walter-perkins:ds;clark-terry:tp, flh;ben-webster:ts;phil-woods:as, cl"
 ],
 [
  "oscar-peterson-trio-one-clark-terry",
  "Oscar Peterson Trio + One: Clark Terry",
  1964,
  "Mercury Records",
  "the-oscar-peterson-trio,clark-terry",
  "ray-brown:b;oscar-peterson:p;clark-terry:tp, flh, vo;ed-thigpen:ds"
 ],
 [
  "tread-ye-lightly",
  "Tread Ye Lightly",
  1964,
  "Cameo",
  "clark-terry",
  "al-epstein:ts, perc;buddy-lucas:ts, harmonica;dave-bailey:ds;gene-bertoncini:g;ray-bryant:p;major-holley:b;seldon-powell:woodwind;clark-terry:brass;willie-rodriguez:perc"
 ],
 [
  "mumbles",
  "Mumbles",
  1966,
  "Mainstream Records",
  "clark-terry",
  "joe-cain:arr;frank-anderson:key;jerome-richardson:woodwind;grady-tate:ds;clark-terry:brass"
 ],
 [
  "tijuana-jazz",
  "Tijuana Jazz",
  1966,
  "Impulse!",
  "gary-mcfarland,clark-terry",
  "bob-brookmeyer:tb;bob-bushnell:b;barry-galbraith:g;mel-lewis:ds;gary-mcfarland:vib, p;joe-newman:tp;grady-tate:ds;clark-terry:tp;toots-thielemans:g"
 ],
 [
  "its-whats-happenin",
  "It's What's Happenin'",
  1967,
  "Impulse!",
  "clark-terry",
  "dave-bailey:ds;george-duvivier:b;don-friedman:p;clark-terry:tp"
 ],
 [
  "clark-terry-and-his-jolly-giants",
  "Clark Terry And His Jolly Giants",
  1975,
  "Vanguard",
  "clark-terry",
  "ronnie-mathews:p;ed-soph:ds;victor-sproles:b;clark-terry:brass;ernie-wilkins:sax"
 ],
 [
  "jazz-at-the-philharmonic-at-the-montreux-jazz-festival-1975",
  "Jazz at the Philharmonic at the Montreux Jazz Festival 1975",
  1975,
  "Pablo",
  "benny-carter,roy-eldridge,zoot-sims,clark-terry,joe-pass,tommy-flanagan,keter-betts,bobby-durham",
  "keter-betts:b;benny-carter:as;roy-eldridge:tp;tommy-flanagan:p;joe-pass:g;zoot-sims:ts;clark-terry:tp"
 ],
 [
  "live-at-bubbas-jazz-restaurant",
  "Live at Bubba’s Jazz Restaurant",
  1981,
  "Wild Kingdom",
  "jm,wynton-marsalis",
  "blakey:ds;charles-fambrough:b;wynton-marsalis:tp;billy-pierce:sax;james-williams:p"
 ],
 [
  "trumpet-concertos",
  "Trumpet Concertos",
  1983,
  "CBS Records Masterworks",
  "wynton-marsalis,raymond-leppard,national-philharmonic-orchestra",
  "raymond-leppard:cond;wynton-marsalis:tp"
 ],
 [
  "first-recordings",
  "First Recordings",
  1983,
  "Kingdom Jazz",
  "wynton-marsalis",
  "blakey:ds;charles-fambrough:b;wynton-marsalis:tp;billy-pierce:sax, as;james-williams:p;ellis-marsalis:p"
 ],
 [
  "baroque-music-for-trumpets",
  "Baroque Music for Trumpets",
  1984,
  "CBS Records Masterworks",
  "wynton-marsalis,edita-gruberova,english-chamber-orchestra,raymond-leppard",
  "raymond-leppard:cond;wynton-marsalis:tp;edita-gruberova:vo;charles-tunnell:cello"
 ],
 [
  "hot-house-flowers",
  "Hot House Flowers",
  1984,
  "CBS",
  "wynton-marsalis",
  "rcarter:b;bmarsalis:sax;wynton-marsalis:tp;jeffrey-tain-watts:ds"
 ],
 [
  "black-codes-from-the-underground",
  "Black Codes (From the Underground)",
  1985,
  "Columbia",
  "wynton-marsalis",
  "kenny-kirkland:p;bmarsalis:sax;wynton-marsalis:tp;charnett-moffett:b;jeffrey-tain-watts:ds;rcarter:b"
 ],
 [
  "the-all-american-hero",
  "The All American Hero",
  1985,
  "Who's Who In Jazz",
  "wynton-marsalis",
  "wynton-marsalis:tp"
 ],
 [
  "j-mood",
  "J Mood",
  1986,
  "Columbia",
  "wynton-marsalis",
  "robert-hurst:b;wynton-marsalis:tp;marcus-roberts:p;jeffrey-tain-watts:ds"
 ],
 [
  "carnaval",
  "Carnaval",
  1987,
  "CBS",
  "wynton-marsalis,eastman-wind-ensemble,donald-hunsberger",
  "donald-hunsberger:cond;wynton-marsalis:tp"
 ],
 [
  "marsalis-standard-time-vol-1",
  "Marsalis Standard Time, Vol. 1",
  1987,
  "Columbia",
  "wynton-marsalis",
  "wynton-marsalis:tp, arr;robert-hurst:b;marcus-roberts:p;jeffrey-tain-watts:ds, arr"
 ],
 [
  "the-majesty-of-the-blues",
  "The Majesty of the Blues",
  1989,
  "Columbia",
  "wynton-marsalis",
  "wes-anderson:as;wynton-marsalis:tp;herlin-riley:ds;marcus-roberts:p;reginald-veal:b;todd-williams:sax;danny-barker:banjo;frederick-lonzo:tb;teddy-riley:tp;dr-michael-white:cl"
 ],
 [
  "standard-time-vol-3-the-resolution-of-romance",
  "Standard Time, Vol. 3: The Resolution of Romance",
  1990,
  "CBS",
  "wynton-marsalis",
  "ellis-marsalis:p;wynton-marsalis:tp;herlin-riley:ds, perc;reginald-veal:b"
 ],
 [
  "standard-time-volume-2-intimacy-calling",
  "Standard Time, Volume 2: Intimacy Calling",
  1991,
  "Columbia",
  "wynton-marsalis",
  "wynton-marsalis:tp;herlin-riley:ds;marcus-roberts:p;reginald-veal:b;todd-williams:ts;wessell-anderson:as;robert-hurst:b;jeffrey-tain-watts:ds"
 ],
 [
  "levee-low-moan-soul-gestures-in-southern-blue-volume-3",
  "Levee Low Moan: Soul Gestures in Southern Blue, Volume 3",
  1991,
  "Columbia",
  "wynton-marsalis",
  "wessell-anderson:as, sopranino;herlin-riley:ds, perc;marcus-roberts:p;reginald-veal:b;todd-williams:ss, ts"
 ],
 [
  "baroque-duet",
  "Baroque Duet",
  1992,
  "Sony Classical",
  "kathleen-battle,wynton-marsalis,anthony-newman,orchestra-of-st-lukes,john-nelson",
  "john-nelson:cond;wynton-marsalis:tp;kathleen-battle:vo;anthony-newman:harpsichord;robert-sadin:cond"
 ],
 [
  "diamond-in-the-rough",
  "Diamond in the Rough",
  1990,
  "Novus",
  "roy-hargrove",
  "charles-fambrough:b;roy-hargrove:tp;antonio-hart:as;geoffrey-keezer:p;ralph-moore:ts;ralph-peterson:ds;scott-colley:b;afoster:ds;jhicks:p"
 ],
 [
  "public-eye",
  "Public Eye",
  1991,
  "Novus",
  "roy-hargrove",
  "roy-hargrove:tp;antonio-hart:as;higgins:ds;christian-mcbride:b;stephen-scott:p"
 ],
 [
  "the-tokyo-sessions",
  "The Tokyo Sessions",
  1991,
  "",
  "roy-hargrove",
  "roy-hargrove:tp;antonio-hart:as;masahiko-osaka:ds;yutaka-shiina:p;tomoyuki-shima:b"
 ],
 [
  "pride-of-lions",
  "Pride of Lions",
  1992,
  "Sony Masterworks",
  "philip-bailey,billy-childs,roy-hargrove,bobby-watson,tony",
  "james-l-mack:arr, cond"
 ],
 [
  "the-vibe",
  "The Vibe",
  1992,
  "BMG Novus",
  "roy-hargrove",
  "marc-cary:p;roy-hargrove:tp;antonio-hart:as;gregory-hutchinson:perc;rodney-whitaker:b;david-fathead-newman:ts;frank-lacy:tb;bmarsalis:ts;brother-jack-mcduff:org"
 ],
 [
  "of-kindred-souls",
  "Of Kindred Souls",
  1993,
  "Novus",
  "roy-hargrove",
  "ron-blake:sax;marc-cary:p;roy-hargrove:tp, flh;gregory-hutchinson:perc;rodney-whitaker:b;bartz:as;andre-hayward:tb"
 ],
 [
  "approaching-standards",
  "Approaching Standards",
  1994,
  "Novus",
  "roy-hargrove",
  "scott-colley:b;afoster:ds;antonio-hart:as;jhicks:p;marc-cary:p;roy-hargrove:tp, flh;gregory-hutchinson:perc;frank-lacy:tb;rodney-whitaker:b;ron-blake:sax"
 ],
 [
  "family",
  "Family",
  1995,
  "Verve",
  "roy-hargrove",
  "ron-blake:ts, sax, ss;roy-hargrove:tp, flh;gregory-hutchinson:ds;stephen-scott:p;rodney-whitaker:b;cobb:ds;david-fathead-newman:ts, fl;walter-booker:b;ronnie-mathews:p;christian-mcbride:b;jhicks:p;jesse-davis:as;larry-willis:p;karriem-riggins:ds;wynton-marsalis:tp;lewis-nash:ds"
 ],
 [
  "parkers-mood",
  "Parker's Mood",
  1995,
  "Verve",
  "roy-hargrove,christian-mcbride,stephen-scott",
  "roy-hargrove:flh, tp;christian-mcbride:b;stephen-scott:p"
 ],
 [
  "oscar-peterson-meets-roy-hargrove-and-ralph-moore",
  "Oscar Peterson Meets Roy Hargrove and Ralph Moore",
  1996,
  "Telarc Jazz",
  "oscar-peterson,roy-hargrove,ralph-moore,niels-henning-rsted-pedersen,lewis-nash",
  "roy-hargrove:tp;ralph-moore:ts;lewis-nash:ds;niels-henning-rsted-pedersen:b;oscar-peterson:p"
 ],
 [
  "moment-to-moment",
  "Moment to Moment",
  2000,
  "Verve",
  "roy-hargrove",
  "karen-andrie:cello;eleanor-angel:vln;cynthia-baer:vln;jenny-bifano:vln;ben-blechman:vln;pat-burnham:vln;gerald-cannon:b;sally-dalke:vln;tom-derthick:b;aria-disalvio:cello;roy-hargrove:arr, brass;kenneth-harrison:vln;sarah-hart:vln;sherman-irby:as;willie-jones-iii:ds;carol-kutsch:vln;daniel-levitov:cello;stan-poplin:b;st-bass:cello;alice-talbot:vln;larry-willis:p, arr;ray-brown-2:cond;gil-goldstein:cond, arr"
 ],
 [
  "directions-in-music-live-at-massey-hall",
  "Directions in Music: Live at Massey Hall",
  2002,
  "Verve",
  "hancock,michael-brecker,roy-hargrove",
  "brian-blade:ds;michael-brecker:ts;hancock:p;roy-hargrove:tp, flh;john-patitucci:b"
 ],
 [
  "nothing-serious",
  "Nothing Serious",
  2006,
  "Verve",
  "roy-hargrove",
  "dwayne-burno:b;roy-hargrove:flh, tp;willie-jones-iii:ds;ronnie-mathews:p;justin-robinson:as, fl;slide-hampton:tb"
 ],
 [
  "better-times-ahead",
  "Better Times Ahead",
  2006,
  "Double Moon Records",
  "anke-helfrich-trio,roy-hargrove",
  "anke-helfrich:arr, p;dejan-terzic:perc;martin-gjakonovski:b;roy-hargrove:tp, flh"
 ],
 [
  "lunaria",
  "Lunaria",
  2009,
  "EmArcy",
  "luca-aquino,maria-pia-de-vito,roy-hargrove",
  "maria-pia-de-vito:p;roy-hargrove:tp;carla-casarano:vo"
 ],
 [
  "bird-and-pres-at-japt",
  "Bird & Pres at JAPT",
  1946,
  "Verve Reissues",
  "charlie-parker,lester-young",
  "ray-brown:b;roy-eldridge:tp;hjones:p;charlie-parker:as;flip-phillips:ts;buddy-rich:ds;tommy-turk:tb;lester-young:ts;irving-ashby:g;buck-clayton:tp;billy-hadnott:b;coleman-hawkins:ts;ken-kersey:ts"
 ],
 [
  "charlie-parker-with-strings",
  "Charlie Parker With Strings",
  1949,
  "Mercury Records",
  "charlie-parker",
  "jimmy-carroll:arr, cond;frank-brieff:vln;ray-brown:b;stan-freeman:p;bronislaw-gimpel:vln;max-hollander:vln;milton-lomask:vln;frank-miller:cello;mitch-miller:oboe, cor anglais;charlie-parker:as;buddy-rich:ds;meyer-rosen:harp;myor-rosen:harp"
 ],
 [
  "south-of-the-border",
  "South of the Border",
  1952,
  "Mercury Records",
  "charlie-parker",
  "wbishop:p;roy-haynes:ds;teddy-kotick:b;jose-mangual:perc;charlie-parker:as;luis-miranda:perc;benny-harris:tp;roach:ds"
 ],
 [
  "charlie-parker",
  "Charlie Parker",
  1954,
  "Clef Records",
  "charlie-parker",
  "ahaig:p;pheath:b;charlie-parker:as;roach:ds;hjones:p;teddy-kotick:b"
 ],
 [
  "charlie-parker-memorial-vol-1",
  "Charlie Parker Memorial Vol. 1",
  1955,
  "Savoy Records",
  "charlie-parker",
  "miles:tp;duke-jordan:p;charlie-parker:as;tpotter:b;roach:ds;jlewis:p;curley-russell:b;bud-powell:p"
 ],
 [
  "the-charlie-parker-story",
  "The Charlie Parker Story",
  1956,
  "Savoy Records",
  "charlie-parker",
  "miles:tp;dizzy-gillespie:p, tp;charlie-parker:as;roach:ds;curley-russell:b;sadik-hakim:p"
 ],
 [
  "plays-cole-porter-the-genius-of-charlie-parker-5",
  "Plays Cole Porter - The Genius of Charlie Parker #5",
  1957,
  "Verve",
  "charlie-parker",
  "wbishop:p;jerome-darr:g;roy-haynes:ds;teddy-kotick:b;charlie-parker:as;billy-bauer:g;ataylor:ds"
 ],
 [
  "the-happy-bird",
  "The Happy \"Bird\"",
  1961,
  "Charlie Parker Records",
  "charlie-parker",
  "wardell-gray:ts;jack-lawlor:b;joe-macdonald:ds;howard-mcghee:tp;charlie-parker:as;nat-pierce:p;joe-gordon:tp;roy-haynes:ds;charles-mingus:b;richard-twardzik:p;bill-wellington:ts"
 ],
 [
  "bird-is-free",
  "“Bird” Is Free",
  1961,
  "Charlie Parker Records",
  "charlie-parker",
  "wbishop:p;teddy-kotick:b;mundell-lowe:g;charlie-parker:as;roach:ds"
 ],
 [
  "once-there-was-bird",
  "Once There Was Bird",
  1962,
  "Charlie Parker Records",
  "charlie-parker",
  "dizzy-gillespie:tp;j-c-heard:ds;red-norvo:vib;charlie-parker:as;flip-phillips:ts;slam-stewart:b"
 ],
 [
  "charlie-parker-on-dial-volume-3",
  "Charlie Parker on Dial, Volume 3",
  1972,
  "Spotlite Records",
  "charlie-parker",
  "red-callender:b;wardell-gray:ts;barney-kessel:g;don-lamond:ds;dodo-marmarosa:p;howard-mcghee:tp;charlie-parker:as;arnold-fishkind:b;russ-freeman:p;jimmy-pratt:ds"
 ],
 [
  "charlie-parker-on-dial-volume-4",
  "Charlie Parker on Dial, Volume 4",
  1972,
  "Spotlite Records",
  "charlie-parker",
  "miles:tp;duke-jordan:p;charlie-parker:as;tpotter:b;roach:ds"
 ],
 [
  "bird-with-the-herd",
  "Bird With the Herd",
  1972,
  "Alamac",
  "charlie-parker,woody-herman-and-the-herd",
  "woody-herman:cond, reeds;roy-caton:tp;jerry-dorn:tb;don-fagerquist:tp;urbie-green:tb;dick-hafer:ts;sonny-igoe:ds;johnny-macombe:tp;dave-mckenna:p;doug-mettome:tp;charlie-parker:as;bill-perkins:ts;kenny-pinson:ts;sam-staff:bs;red-wootten:b"
 ],
 [
  "one-night-in-birdland",
  "One Night In Birdland",
  1977,
  "Columbia",
  "charlie-parker",
  "charlie-parker:as;blakey:ds;fats-navarro:tp;bud-powell:p;curley-russell:b;wbishop:p;roy-haynes:ds;chubby-newsom:vo"
 ],
 [
  "inglewood-jam",
  "Inglewood Jam",
  1978,
  "Jazz Chronicles",
  "harry-babasin",
  "harry-babasin:b;chet-baker:tp;sonny-criss:as;ahaig:p;lawrence-marable:ds;charlie-parker:as;russ-freeman:p"
 ],
 [
  "mating-call",
  "Mating Call",
  1957,
  "Prestige",
  "tadd-dameron,coltrane",
  "coltrane:ts;tadd-dameron:p;pjjones:ds;john-simmons:b"
 ],
 [
  "coltrane",
  "Coltrane",
  1957,
  "Prestige",
  "coltrane",
  "pchambers:b;coltrane:ts;garland:p;albert-tootie-heath:ds;sahib-shihab:bs;johnny-splawn:tp;mal-waldron:p"
 ],
 [
  "mal-2",
  "Mal/2",
  1957,
  "Prestige",
  "mal-waldron,mclean,coltrane,idrees-sulieman,sahib-shihab,bill-hardman",
  "coltrane:ts;julian-euell:b;sahib-shihab:as, bs;idrees-sulieman:tp;ed-thigpen:ds;mal-waldron:p;bill-hardman:tp;mclean:as;ataylor:ds"
 ],
 [
  "interplay-for-2-trumpets-and-2-tenors",
  "Interplay for 2 Trumpets and 2 Tenors",
  1957,
  "Prestige",
  "idrees-sulieman,webster-young,coltrane,bobby-jaspar,mal-waldron,kenny-burrell,pchambers,ataylor",
  "kenny-burrell:g;pchambers:b;coltrane:ts;bobby-jaspar:ts;idrees-sulieman:tp;ataylor:ds;mal-waldron:p;webster-young:tp"
 ],
 [
  "tenor-conclave",
  "Tenor Conclave",
  1957,
  "Prestige",
  "mobley,al-cohn,coltrane,zoot-sims",
  "pchambers:b;al-cohn:ts;coltrane:ts;garland:p;mobley:ts;zoot-sims:ts;ataylor:ds"
 ],
 [
  "john-coltrane-with-the-red-garland-trio",
  "John Coltrane with the Red Garland Trio",
  1958,
  "Prestige",
  "coltrane,red-garland-trio",
  "pchambers:b;coltrane:ts;garland:p;ataylor:ds"
 ],
 [
  "blue-train",
  "Blue Train",
  1958,
  "Blue Note",
  "coltrane",
  "pchambers:b;coltrane:ts;kenny-drew:p;curtis-fuller:tb;pjjones:ds;morgan:tp"
 ],
 [
  "wheelin-and-dealin",
  "Wheelin’ & Dealin’",
  1958,
  "Prestige",
  "frank-wess,coltrane,paul-quinichette,mal-waldron,doug-watkins,ataylor",
  "coltrane:ts;paul-quinichette:ts;ataylor:ds;mal-waldron:p;doug-watkins:b;frank-wess:fl, woodwind"
 ],
 [
  "soultrane",
  "Soultrane",
  1958,
  "Prestige",
  "coltrane",
  "pchambers:b;coltrane:ts;garland:p;ataylor:ds"
 ],
 [
  "cattin-with-coltrane-and-quinichette",
  "Cattin’ with Coltrane and Quinichette",
  1959,
  "Prestige",
  "coltrane,paul-quinichette",
  "coltrane:ts;julian-euell:b;paul-quinichette:ts;ed-thigpen:ds;mal-waldron:p"
 ],
 [
  "the-ray-draper-quintet-featuring-john-coltrane",
  "The Ray Draper Quintet featuring John Coltrane",
  1959,
  "New Jazz",
  "the-ray-draper-quintet,coltrane",
  "gil-coggins:p;coltrane:ts;jimmy-spanky-debrest:b;ray-draper:tuba;larry-ritchie:ds"
 ],
 [
  "the-cats",
  "The Cats",
  1959,
  "New Jazz",
  "tommy-flanagan,coltrane,kenny-burrell,idrees-sulieman",
  "kenny-burrell:g;coltrane:ts;tommy-flanagan:p;louis-hayes:ds;idrees-sulieman:tp;doug-watkins:b"
 ],
 [
  "soul-junction",
  "Soul Junction",
  1960,
  "Prestige",
  "the-red-garland-quintet,coltrane,donald-byrd",
  "donald-byrd:tp;coltrane:ts;garland:p;george-joyner:b;ataylor:ds"
 ],
 [
  "giant-steps",
  "Giant Steps",
  1960,
  "Atlantic",
  "coltrane",
  "pchambers:b;coltrane:ts;tommy-flanagan:p;ataylor:ds;cobb:ds;wkelly:p"
 ],
 [
  "thelonious-monk-with-john-coltrane",
  "Thelonious Monk with John Coltrane",
  1961,
  "Jazzland",
  "monk,coltrane",
  "coltrane:ts;monk:p;wilbur-ware:b;shadow-wilson:ds;blakey:ds;ray-copeland:tp;gigi-gryce:as;coleman-hawkins:ts"
 ],
 [
  "blows-for-lp",
  "Blows for LP",
  1954,
  "Prestige",
  "thelonious-monk-quintet,rollins",
  "pheath:b;willie-jones:ds;monk:p;rollins:ts;jwatkins:frh"
 ],
 [
  "work-time",
  "Work Time",
  1956,
  "Prestige",
  "rollins",
  "ray-bryant:p;george-morrow:b;roach:ds;rollins:ts"
 ],
 [
  "sonny-rollins-with-the-modern-jazz-quartet",
  "Sonny Rollins With the Modern Jazz Quartet",
  1956,
  "Prestige",
  "rollins,the-modern-jazz-quartet,blakey,kenny-drew",
  "kclarke:ds;pheath:b, ds;mjackson:vib;jlewis:p;rollins:ts;blakey:ds;kenny-drew:p;miles:p;roy-haynes:ds"
 ],
 [
  "sonny-rollins-plus-4",
  "Sonny Rollins Plus 4",
  1956,
  "Prestige",
  "rollins",
  "clifford-brown:tp;george-morrow:b;richie-powell:p;roach:ds;rollins:ts"
 ],
 [
  "moving-out",
  "Moving Out",
  1956,
  "Prestige",
  "rollins",
  "blakey:ds;kenny-dorham:tp;pheath:b;elmo-hope:p;rollins:ts;monk:p;tpotter:b;ataylor:ds"
 ],
 [
  "sonny-rollins-volume-2",
  "Sonny Rollins, Volume 2",
  1957,
  "Blue Note",
  "rollins",
  "blakey:ds;pchambers:b;jjjohnson:tb;rollins:ts;hsilver:p;monk:p"
 ],
 [
  "way-out-west",
  "Way Out West",
  1957,
  "Contemporary",
  "rollins",
  "ray-brown:b;shelly-manne:ds;rollins:ts"
 ],
 [
  "the-sound-of-sonny",
  "The Sound of Sonny",
  1957,
  "Riverside",
  "rollins",
  "pchambers:b;roy-haynes:ds;rollins:ts;sonny-clark:p;pheath:b"
 ],
 [
  "sonny-rollins-volume-1",
  "Sonny Rollins, Volume 1",
  1957,
  "Blue Note",
  "rollins",
  "donald-byrd:tp;wkelly:p;gene-ramey:b;roach:ds;rollins:ts"
 ],
 [
  "a-night-at-the-village-vanguard",
  "A Night at the Village Vanguard",
  1957,
  "Blue Note",
  "rollins",
  "elvin:ds;rollins:ts;wilbur-ware:b;donald-bailey:b;pete-la-roca:ds"
 ],
 [
  "saxophone-colossus",
  "Saxophone Colossus",
  1957,
  "Prestige",
  "rollins",
  "tommy-flanagan:p;roach:ds;rollins:ts;doug-watkins:b"
 ],
 [
  "sonny-rollins-and-the-big-brass",
  "Sonny Rollins and the Big Brass",
  1958,
  "MetroJazz",
  "rollins",
  "nat-adderley:tp;don-butterfield:tuba;billy-byers:tb;jimmy-cleveland:tb;henry-grimes:b;roy-haynes:ds;reunald-jones:tp;dick-katz:p;frank-rehak:tb;rollins:ts;ernie-royal:tp;clark-terry:tp;rene-thomas:g"
 ],
 [
  "duets",
  "Duets",
  1958,
  "Verve",
  "dizzy-gillespie",
  "ray-bryant:p;tommy-bryant:b;dizzy-gillespie:tp;charlie-persip:ds;rollins:ts;sonny-stitt:as, ts"
 ],
 [
  "freedom-suite",
  "Freedom Suite",
  1958,
  "Riverside",
  "rollins",
  "oscar-pettiford:b;roach:ds;rollins:ts"
 ],
 [
  "introducing-wayne-shorter",
  "Introducing Wayne Shorter",
  1960,
  "Vee-Jay Records",
  "shorter",
  "pchambers:b;cobb:ds;wkelly:p;morgan:tp;shorter:ts"
 ],
 [
  "wayning-moments",
  "Wayning Moments",
  1962,
  "Vee-Jay Records",
  "shorter",
  "eddie-higgins:p;hubbard:tp;merritt:b;shorter:ts;marshall-thompson:ds"
 ],
 [
  "night-dreamer",
  "Night Dreamer",
  1964,
  "Blue Note",
  "shorter",
  "elvin:ds;morgan:tp;shorter:ts;tyner:p;workman:b"
 ],
 [
  "juju-2",
  "Juju",
  1964,
  "Blue Note",
  "shorter",
  "elvin:ds;shorter:ts;tyner:p;workman:b"
 ],
 [
  "the-all-seeing-eye",
  "The All Seeing Eye",
  1966,
  "Blue Note",
  "shorter",
  "rcarter:b;jchambers:ds;hancock:p;hubbard:flh, tp;grachan-moncur-iii:tb;shorter:ts;spaulding:as;alan-shorter:flh"
 ],
 [
  "adams-apple",
  "Adam’s Apple",
  1967,
  "Blue Note",
  "shorter",
  "jchambers:ds;hancock:p;shorter:ts;workman:b"
 ],
 [
  "schizophrenia",
  "Schizophrenia",
  1969,
  "Blue Note",
  "shorter",
  "rcarter:b;jchambers:ds;curtis-fuller:tb;hancock:p;shorter:ts;spaulding:as, fl"
 ],
 [
  "super-nova",
  "Super Nova",
  1970,
  "Blue Note",
  "shorter",
  "corea:key;dejohnette:ds;mclaughlin:g;airto:perc;sonny-sharrock:g;shorter:ss;vitous:b;walter-booker:g;maria-booker:vo"
 ],
 [
  "odyssey-of-iska",
  "Odyssey of Iska",
  1971,
  "Blue Note",
  "shorter",
  "gene-bertoncini:g;rcarter:b;frank-cuomo:perc;david-friedman:perc;bhart:ds;cecil-mcbee:b;alphonse-mouzon:ds;shorter:sax"
 ],
 [
  "moto-grosso-feio",
  "Moto Grosso Feio",
  1974,
  "Blue Note",
  "shorter",
  "shorter:arr, ss, ts;rcarter:b, cello, strings;corea:ds, vib, perc;holland:g, b, strings;mclaughlin:12 string guitar;michelin-prell:ds, perc;vitous:b"
 ],
 [
  "native-dancer",
  "Native Dancer",
  1975,
  "CBS",
  "shorter",
  "jay-graydon:g, b;hancock:p, ep;dave-mcdaniel:b;shorter:ss, ts, p, ep;roberto-silva:ds, perc;wagner-tiso:ep, org, b;milton-nascimento:vo, g;airto:perc;david-amaro:g"
 ],
 [
  "the-soothsayer",
  "The Soothsayer",
  1979,
  "Blue Note",
  "shorter",
  "rcarter:b;hubbard:tp;shorter:ts;spaulding:as;tyner:p;tony:ds"
 ],
 [
  "etcetera",
  "Etcetera",
  1980,
  "Blue Note",
  "shorter",
  "jchambers:ds;hancock:p;cecil-mcbee:b;shorter:ts"
 ],
 [
  "atlantis",
  "Atlantis",
  1985,
  "Columbia",
  "shorter",
  "lenny-castro:perc;ralph-humphrey:ds;shorter:sax;joseph-vitarelli:key;alex-acuna:ds, perc;yaron-gershovsky:p;michiko-hill:p;larry-klein:b;jim-walker:fl"
 ],
 [
  "daddy-plays-the-horn",
  "Daddy Plays the Horn",
  1955,
  "Bethlehem Records",
  "dexter-gordon",
  "kenny-drew:p;dexter-gordon:ts;lawrence-marable:ds;leroy-vinnegar:b"
 ],
 [
  "dexter-calling",
  "Dexter Calling…",
  1961,
  "Blue Note Records",
  "dexter-gordon",
  "pchambers:b;kenny-drew:p;dexter-gordon:ts;pjjones:ds"
 ],
 [
  "doin-allright",
  "Doin’ Allright",
  1961,
  "Blue Note",
  "dexter-gordon",
  "dexter-gordon:ts;al-harewood:ds;hubbard:tp;horace-parlan:p;george-tucker:b"
 ],
 [
  "go",
  "Go",
  1962,
  "Blue Note",
  "dexter-gordon",
  "sonny-clark:p;dexter-gordon:ts;higgins:ds;butch-warren:b"
 ],
 [
  "a-swingin-affair",
  "A Swingin’ Affair",
  1962,
  "Blue Note",
  "dexter-gordon",
  "sonny-clark:p;dexter-gordon:ts;higgins:ds;butch-warren:b"
 ],
 [
  "our-man-in-paris",
  "Our Man in Paris",
  1963,
  "Blue Note",
  "dexter-gordon",
  "kclarke:ds;dexter-gordon:ts;michelot:b;bud-powell:p"
 ],
 [
  "gettin-around",
  "Gettin’ Around",
  1965,
  "Blue Note",
  "dexter-gordon",
  "cranshaw:b;dexter-gordon:ts;bharris:p;higgins:ds;hutcherson:vib"
 ],
 [
  "one-flight-up",
  "One Flight Up",
  1967,
  "Blue Note",
  "dexter-gordon",
  "donald-byrd:tp;kenny-drew:p;dexter-gordon:ts;niels-henning-rsted-pedersen:b;ataylor:ds"
 ],
 [
  "more-power",
  "More Power!",
  1969,
  "Prestige",
  "dexter-gordon",
  "dexter-gordon:ts;bharris:p;albert-tootie-heath:ds;james-moody:ts;buster-williams:b"
 ],
 [
  "a-day-in-copenhagen",
  "A Day in Copenhagen",
  1969,
  "MPS",
  "dexter-gordon,slide-hampton",
  "slide-hampton:arr, tb;kenny-drew:p;dexter-gordon:ts;niels-henning-rsted-pedersen:b;dizzy-reece:tp;ataylor:ds"
 ],
 [
  "the-tower-of-power",
  "The Tower of Power!",
  1969,
  "Prestige",
  "dexter-gordon",
  "dexter-gordon:ts;bharris:p;albert-tootie-heath:ds;james-moody:ts;buster-williams:b"
 ],
 [
  "ca-purange",
  "Ca' Purange",
  1972,
  "Original Jazz Classics",
  "dexter-gordon",
  "sclarke:b;dexter-gordon:ts;louis-hayes:ds;hjones:p;thad-jones:brass"
 ],
 [
  "generation",
  "Generation",
  1972,
  "Original Jazz Classics",
  "dexter-gordon",
  "dexter-gordon:ts;higgins:ds;hubbard:tp, flh;cedar-walton:p;buster-williams:b"
 ],
 [
  "gene-ammons-and-friends-at-montreux",
  "Gene Ammons and Friends at Montreux",
  1973,
  "Prestige",
  "gene-ammons",
  "gene-ammons:ts;kclarke:ds;cranshaw:b;hampton-hawes:p;cannonball:as;nat-adderley:tp;dexter-gordon:ts"
 ],
 [
  "blues-walk-the-montmartre-collection-vol-ii",
  "Blues Walk! The Montmartre Collection Vol. II",
  1974,
  "Black Lion Records",
  "dexter-gordon",
  "kenny-drew:p;dexter-gordon:ts;albert-tootie-heath:ds;niels-henning-rsted-pedersen:b"
 ],
 [
  "hank-mobley-quartet",
  "Hank Mobley Quartet",
  1955,
  "Blue Note",
  "hank-mobley-quartet",
  "blakey:ds;mobley:ts;hsilver:p;doug-watkins:b"
 ],
 [
  "the-max-roach-quartet-featuring-hank-mobley",
  "The Max Roach Quartet featuring Hank Mobley",
  1955,
  "Debut",
  "max-roach-quartet,mobley",
  "walter-davis-jr:p;mobley:ts;roach:ds;franklin-skeete:b"
 ],
 [
  "with-donald-byrd-and-lee-morgan",
  "With Donald Byrd and Lee Morgan",
  1956,
  "Blue Note",
  "mobley,donald-byrd,morgan",
  "donald-byrd:tp;pchambers:b;lee-moran:tp;mobley:ts;morgan:tp;charlie-persip:ds;hsilver:p"
 ],
 [
  "the-jazz-message-of-hank-mobley",
  "The Jazz Message of Hank Mobley",
  1956,
  "Savoy Records",
  "mobley",
  "ronnie-ball:p;donald-byrd:tp;kclarke:ds;mobley:ts;doug-watkins:b;john-laporta:as;wendell-marshall:b;hsilver:p"
 ],
 [
  "mobleys-message",
  "Mobley's Message",
  1956,
  "Prestige",
  "mobley",
  "donald-byrd:tp;bharris:p;mobley:ts;ataylor:ds;doug-watkins:b;mclean:as"
 ],
 [
  "hank-mobley-quintet",
  "Hank Mobley Quintet",
  1957,
  "Blue Note",
  "mobley,art-farmer,hsilver,doug-watkins,blakey",
  "blakey:ds;art-farmer:tp, flh;mobley:ts;hsilver:p;doug-watkins:b"
 ],
 [
  "hank-mobley-and-his-all-stars",
  "Hank Mobley and His All Stars",
  1957,
  "Blue Note",
  "mobley",
  "blakey:ds;mjackson:vib;mobley:ts;hsilver:p;doug-watkins:b"
 ],
 [
  "hank-mobley",
  "Hank Mobley",
  1957,
  "Blue Note",
  "mobley",
  "pchambers:b;sonny-clark:p;shafi-hadi:sax;bill-hardman:tp;mobley:ts;ataylor:ds"
 ],
 [
  "jazz-message-2",
  "Jazz Message #2",
  1957,
  "Savoy Records",
  "mobley",
  "hjones:p;mobley:ts;morgan:tp;ataylor:ds;doug-watkins:b;donald-byrd:tp;kclarke:ds;bharris:p"
 ],
 [
  "roll-call",
  "Roll Call",
  1960,
  "Blue Note",
  "mobley",
  "blakey:ds;pchambers:b;hubbard:tp;wkelly:p;mobley:ts"
 ],
 [
  "soul-station",
  "Soul Station",
  1960,
  "Blue Note",
  "mobley",
  "blakey:ds;pchambers:b;wkelly:p;mobley:ts"
 ],
 [
  "workout",
  "Workout",
  1961,
  "Blue Note",
  "mobley",
  "pchambers:b;grant-green:g;pjjones:ds;wkelly:p;mobley:ts"
 ],
 [
  "no-room-for-squares",
  "No Room for Squares",
  1963,
  "Blue Note",
  "mobley",
  "andrew-hill:p;pjjones:ds;mobley:ts;morgan:tp;john-ore:b;donald-byrd:tp;hancock:p;butch-warren:b"
 ],
 [
  "the-turnaround",
  "The Turnaround!",
  1965,
  "Blue Note",
  "mobley",
  "pchambers:b;bharris:p;higgins:ds;hubbard:tp;mobley:ts;donald-byrd:tp;hancock:p;pjjones:ds;butch-warren:b"
 ],
 [
  "body-and-soul",
  "Body & Soul",
  1965,
  "",
  "donald-byrd,kenny-burrell,frank-foster,mobley,mal-waldron,curtis-fuller,paul-quinichette,hjones",
  "kenny-burrell:g;donald-byrd:tp;mobley:ts;jerome-richardson:fl;ataylor:ds;mal-waldron:p;doug-watkins:b;tommy-flanagan:p;frank-foster:ts;julian-euell:b;paul-quinichette:ts;ed-thigpen:ds;curtis-fuller:tb;louis-hayes:ds;hjones:p;sonny-red:as"
 ],
 [
  "presenting-cannonball-adderley",
  "Presenting Cannonball Adderley",
  1955,
  "Savoy Records",
  "cannonball",
  "cannonball:as;nat-adderley:tp;pchambers:b;kclarke:ds;hjones:p"
 ],
 [
  "julian-cannonball-adderley-and-strings",
  "Julian Cannonball Adderley and Strings",
  1955,
  "EmArcy",
  "cannonball",
  "william-russo:arr;richard-hayman:cond;cannonball:as"
 ],
 [
  "julian-cannonball-adderley",
  "Julian Cannonball Adderley",
  1955,
  "EmArcy",
  "cannonball",
  "quincy-jones:arr;cannonball:as;nat-adderley:tp;pchambers:b;kclarke:ds;jjjohnson:tb;cecil-payne:bs;jerome-richardson:fl, ts;john-williams:p;roach:ds;jimmy-cleveland:tb"
 ],
 [
  "in-the-land-of-hi-fi",
  "In the Land of Hi-Fi",
  1956,
  "EmArcy",
  "cannonball",
  "cannonball:as;nat-adderley:tp;danny-bank:bs;keter-betts:b;bobby-byrne:tb;jimmy-cleveland:tb;junior-mance:p;jerome-richardson:fl, ts;ernie-royal:tp;charles-specs-wright:ds"
 ],
 [
  "sophisticated-swing",
  "Sophisticated Swing",
  1957,
  "EmArcy",
  "cannonball",
  "cannonball:as;nat-adderley:tp;cobb:ds;sjones:b;junior-mance:p"
 ],
 [
  "things-are-getting-better",
  "Things Are Getting Better",
  1958,
  "Riverside",
  "cannonball,mjackson",
  "cannonball:as;blakey:ds;pheath:b;mjackson:vib;wkelly:p"
 ],
 [
  "jump-for-joy",
  "Jump for Joy",
  1958,
  "Mercury Records",
  "cannonball",
  "william-russo:arr, cond;cannonball:as;emmett-berry:tp;cobb:ds;bevans:p;barry-galbraith:g;milt-hinton:b;leo-kruczek:vln;gene-orloff:vln;george-ricci:cello;david-schwartz:vln"
 ],
 [
  "cannonballs-sharpshooters",
  "Cannonball’s Sharpshooters",
  1958,
  "Mercury Records",
  "cannonball",
  "cannonball:as;nat-adderley:tp;cobb:ds;sjones:b;junior-mance:p"
 ],
 [
  "gil-evans-orchestra",
  "Gil Evans Orchestra",
  1958,
  "World Pacific",
  "the-gil-evans-orchestra",
  "gevans:arr, cond, p;cannonball:as;joe-bennett:tb;blakey:ds;pchambers:b;johnny-coles:tp;tom-mitchell:tb;louis-r-mucci:tp;harvey-philips:tuba;frank-rehak:tb;ernie-royal:tp;jerry-sanfino:sax, reeds;jwatkins:frh;chuck-wayne:g;barber:tuba;phil-bodner:reeds;pjjones:ds;clyde-reasinger:tp"
 ],
 [
  "cannonball-takes-charge",
  "Cannonball Takes Charge",
  1959,
  "Riverside",
  "cannonball-adderley-quartet",
  "cannonball:as;pchambers:b;cobb:ds;wkelly:p;albert-tootie-heath:ds;pheath:b"
 ],
 [
  "blue-spring",
  "Blue Spring",
  1959,
  "Riverside",
  "kenny-dorham-septet,cannonball",
  "cannonball:as;david-amram:frh;pchambers:b;cobb:ds;kenny-dorham:tp;cecil-payne:bs;cedar-walton:p;pjjones:ds"
 ],
 [
  "cannonball-adderley-and-the-poll-winners",
  "Cannonball Adderley and the Poll-Winners",
  1960,
  "Riverside",
  "cannonball,ray-brown,wes-montgomery",
  "cannonball:as;ray-brown:b;feldman:p, vib;louis-hayes:ds;wes-montgomery:g"
 ],
 [
  "cannonball-enroute",
  "Cannonball Enroute",
  1961,
  "Mercury Records",
  "cannonball",
  "cannonball:as;nat-adderley:tp;cobb:ds;sjones:b;junior-mance:p"
 ],
 [
  "know-what-i-mean",
  "Know What I Mean?",
  1961,
  "Riverside",
  "cannonball,bevans",
  "cannonball:as;bevans:p;pheath:b;connie-kay:ds"
 ],
 [
  "something-else-the-music-of-ornette-coleman",
  "Something Else!!!! The Music of Ornette Coleman",
  1958,
  "Contemporary",
  "ornette-coleman",
  "don-cherry:tp;ornette-coleman:as;higgins:ds;walter-norris:piano accordion;don-payne:b"
 ],
 [
  "tomorrow-is-the-question-the-new-music-of-ornette-coleman",
  "Tomorrow Is the Question! The New Music of Ornette Coleman!",
  1959,
  "Contemporary",
  "ornette-coleman",
  "don-cherry:tp;ornette-coleman:sax;pheath:b;shelly-manne:ds;red-mitchell:b"
 ],
 [
  "the-shape-of-jazz-to-come",
  "The Shape of Jazz to Come",
  1959,
  "Atlantic",
  "ornette-coleman",
  "don-cherry:tp;ornette-coleman:as;charlie-haden:b;higgins:ds"
 ],
 [
  "change-of-the-century",
  "Change of the Century",
  1960,
  "Atlantic",
  "ornette-coleman",
  "don-cherry:pocket trumpet;ornette-coleman:as;charlie-haden:b;higgins:ds"
 ],
 [
  "ornette-on-tenor",
  "Ornette on Tenor",
  1962,
  "Atlantic",
  "ornette-coleman",
  "ed-blackwell:ds;don-cherry:pocket trumpet;ornette-coleman:ts;garrison:b"
 ],
 [
  "chappaqua-suite",
  "Chappaqua Suite",
  1966,
  "CBS",
  "ornette-coleman",
  "ornette-coleman:wind instruments;david-izenzon:b;charles-moffett:ds;pharoah:ts"
 ],
 [
  "the-empty-foxhole",
  "The Empty Foxhole",
  1966,
  "Blue Note",
  "ornette-coleman",
  "denardo-coleman:ds;ornette-coleman:as, tp, vln;charlie-haden:b"
 ],
 [
  "an-evening-with-ornette-coleman",
  "An Evening With Ornette Coleman",
  1967,
  "International Polydor Production",
  "ornette-coleman",
  "ornette-coleman:as, tp, vln;david-izenzon:b;charles-moffett:ds"
 ],
 [
  "new-york-is-now",
  "New York Is Now!",
  1968,
  "Blue Note",
  "ornette-coleman",
  "ornette-coleman:as, tp;garrison:b;elvin:ds;dewey-redman:ts, vo"
 ],
 [
  "ornette-at-12",
  "Ornette at 12",
  1969,
  "Impulse!",
  "ornette-coleman",
  "denardo-coleman:perc;ornette-coleman:as, tp, vln;charlie-haden:b;dewey-redman:ts"
 ],
 [
  "friends-and-neighbors-ornette-live-at-prince-street",
  "Friends and Neighbors: Ornette Live at Prince Street",
  1970,
  "Flying Dutchman",
  "ornette-coleman",
  "ed-blackwell:ds;ornette-coleman:as, tp;charlie-haden:b;dewey-redman:ts"
 ],
 [
  "the-art-of-the-improvisers",
  "The Art of the Improvisers",
  1970,
  "Atlantic",
  "ornette-coleman",
  "don-cherry:tp, pocket trumpet;ornette-coleman:as, ts;charlie-haden:b;higgins:ds;ed-blackwell:ds;scott-lafaro:b;garrison:b"
 ],
 [
  "love-call",
  "Love Call",
  1971,
  "Blue Note",
  "ornette-coleman",
  "ornette-coleman:as, tp;garrison:b;elvin:ds;dewey-redman:ts"
 ],
 [
  "twins",
  "Twins",
  1971,
  "Atlantic",
  "ornette-coleman",
  "ed-blackwell:ds;don-cherry:tp, pocket trumpet;ornette-coleman:as;eric-dolphy:bcl;charlie-haden:b;higgins:ds;hubbard:tp;scott-lafaro:b"
 ],
 [
  "science-fiction",
  "Science Fiction",
  1972,
  "Columbia",
  "ornette-coleman",
  "ed-blackwell:ds;ornette-coleman:as, tp;charlie-haden:b;higgins:ds;dewey-redman:ts;asha-puthli:vo;don-cherry:tp;bobby-bradford:tp"
 ],
 [
  "outward-bound",
  "Outward Bound",
  1960,
  "New Jazz",
  "eric-dolphy,hubbard",
  "jaki-byard:p;eric-dolphy:as, bcl, fl;roy-haynes:ds;hubbard:tp;george-tucker:b"
 ],
 [
  "straight-ahead",
  "Straight Ahead",
  1961,
  "Prestige",
  "oliver-nelson,eric-dolphy",
  "eric-dolphy:bcl, as, fl;george-duvivier:b;roy-haynes:ds;oliver-nelson:as, ts, cl;richard-wyands:p"
 ],
 [
  "screamin-the-blues",
  "Screamin' the Blues",
  1961,
  "Prestige",
  "oliver-nelson,eric-dolphy,richard-williams",
  "oliver-nelson:arr, ts, as;eric-dolphy:as, bcl;george-duvivier:b;roy-haynes:ds;richard-williams:tp;richard-wyands:p"
 ],
 [
  "looking-ahead",
  "Looking Ahead",
  1961,
  "Prestige",
  "ken-mcintyre,eric-dolphy",
  "wbishop:p;eric-dolphy:as, fl, bcl;sjones:b;ken-mcintyre:as, fl;ataylor:ds"
 ],
 [
  "caribe",
  "Caribé",
  1961,
  "Original Jazz Classics",
  "the-latin-jazz-quintet,eric-dolphy",
  "juan-amalbert:perc;gene-casey:p;eric-dolphy:as, fl, bcl;bill-ellington:b;manuel-ramos:ds, perc;charlie-simons:vib"
 ],
 [
  "out-there",
  "Out There",
  1961,
  "Prestige",
  "eric-dolphy",
  "rcarter:cello;eric-dolphy:as, bcl, fl, cl;george-duvivier:b;roy-haynes:ds"
 ],
 [
  "the-quest",
  "The Quest",
  1962,
  "New Jazz",
  "mal-waldron,eric-dolphy,booker-ervin",
  "joe-benjamin:b;rcarter:cello;eric-dolphy:as, cl;booker-ervin:ts;charlie-persip:ds;mal-waldron:p"
 ],
 [
  "in-europe",
  "In Europe",
  1962,
  "Debut",
  "eric-dolphy,chuck-israels,bent-axen,erik-moseholm,jorn-elniff",
  "bent-axen:p;eric-dolphy:fl;jorn-elniff:ds;erik-moseholm:b"
 ],
 [
  "conversations",
  "Conversations",
  1963,
  "FM",
  "eric-dolphy",
  "eric-dolphy:bcl, fl, as;hutcherson:vib;eddie-khan:b;j-c-moses:ds;wshaw:tp;rdavis:b;clifford-jordan:ss;charles-moffett:ds;prince-lasha:fl;sonny-simmons:as"
 ],
 [
  "at-the-five-spot-volume-2",
  "At the Five Spot, Volume 2",
  1964,
  "Prestige",
  "eric-dolphy",
  "ed-blackwell:ds;rdavis:b;eric-dolphy:bcl, fl;booker-little:tp;mal-waldron:p"
 ],
 [
  "out-to-lunch",
  "Out to Lunch!",
  1964,
  "Blue Note",
  "eric-dolphy",
  "rdavis:b;eric-dolphy:bcl, as, fl;hubbard:tp;hutcherson:vib;tony:ds"
 ],
 [
  "last-date",
  "Last Date",
  1965,
  "Fontana",
  "eric-dolphy",
  "han-bennink:ds;eric-dolphy:bcl, fl, as;misha-mengelberg:p;jacques-schols:b"
 ],
 [
  "here-and-there",
  "Here and There",
  1966,
  "Prestige",
  "eric-dolphy",
  "ed-blackwell:ds;rdavis:b;eric-dolphy:as, bcl, fl;booker-little:tp;mal-waldron:p;jaki-byard:p;roy-haynes:ds;hubbard:tp;george-tucker:b;bent-axen:p;jorn-elniff:ds;erik-moseholm:b"
 ],
 [
  "iron-man",
  "Iron Man",
  1968,
  "Douglas",
  "eric-dolphy",
  "eric-dolphy:as, bcl, fl;hutcherson:vib;eddie-khan:b;j-c-moses:ds;wshaw:tp;rdavis:b;garvin-bushell:contrabassoon;clifford-jordan:ss;prince-lasha:fl;sonny-simmons:as"
 ],
 [
  "playing-epistrophy",
  "Playing: Epistrophy",
  1974,
  "Instant Composers Pool",
  "eric-dolphy,misha-mengelberg,jacques-schols,han-bennink",
  "han-bennink:ds;eric-dolphy:bcl;misha-mengelberg:p;jacques-schols:b;eeko:vo"
 ],
 [
  "page-one",
  "Page One",
  1963,
  "Blue Note",
  "jhenderson",
  "kenny-dorham:tp;jhenderson:ts;pete-la-roca:ds;tyner:p;butch-warren:b"
 ],
 [
  "in-n-out",
  "In ’n Out",
  1964,
  "Blue Note",
  "jhenderson",
  "rdavis:b;kenny-dorham:tp;jhenderson:ts;elvin:ds;tyner:p"
 ],
 [
  "our-thing",
  "Our Thing",
  1964,
  "Blue Note",
  "jhenderson",
  "kenny-dorham:tp;jhenderson:ts;andrew-hill:p;eddie-khan:b;pete-la-roca:ds"
 ],
 [
  "inner-urge",
  "Inner Urge",
  1964,
  "Blue Note",
  "jhenderson",
  "cranshaw:b;jhenderson:ts;elvin:ds;tyner:p"
 ],
 [
  "mode-for-joe",
  "Mode for Joe",
  1966,
  "Blue Note",
  "jhenderson",
  "rcarter:b;jchambers:ds;curtis-fuller:tb;jhenderson:ts;hutcherson:vib;morgan:tp;cedar-walton:p"
 ],
 [
  "tetragon",
  "Tetragon",
  1968,
  "Milestone",
  "jhenderson",
  "rcarter:b;dejohnette:ds;don-friedman:p;jhenderson:ts;barron:p;louis-hayes:ds"
 ],
 [
  "straight-no-chaser",
  "Straight, No Chaser",
  1968,
  "Verve",
  "jhenderson,the-wynton-kelly-trio",
  "pchambers:b;cobb:ds;jhenderson:ts;wkelly:p"
 ],
 [
  "power-to-the-people",
  "Power to the People",
  1969,
  "Milestone",
  "jhenderson",
  "rcarter:b;dejohnette:ds;hancock:p, ep;jhenderson:ts;mike-lawrence:tp"
 ],
 [
  "in-pursuit-of-blackness",
  "In Pursuit of Blackness",
  1971,
  "Milestone",
  "jhenderson",
  "cables:ep;sclarke:b;curtis-fuller:tb;jhenderson:ts;lwhite:ds;pete-yellin:woodwind;ron-mcclure:b;wshaw:tp;tony-waters:perc"
 ],
 [
  "black-is-the-color",
  "Black Is the Color",
  1972,
  "Milestone",
  "jhenderson",
  "cables:ep, p;rcarter:b;dejohnette:ds, ep;jhenderson:ts, fl, ss, perc;holland:b;david-horowitz:key;ralph-macdonald:perc;georg-jojje-wadenius:g;airto:perc"
 ],
 [
  "in-japan",
  "In Japan",
  1973,
  "Milestone",
  "jhenderson",
  "jhenderson:ts;motohiko-hino:ds;hideo-ichikawa:p;kunimitsu-inaba:b"
 ],
 [
  "multiple",
  "Multiple",
  1973,
  "Milestone",
  "jhenderson",
  "dejohnette:ds;jhenderson:woodwind;holland:b;arthur-jenkins:perc;james-blood-ulmer:g;larry-willis:p"
 ],
 [
  "the-elements",
  "The Elements",
  1974,
  "Milestone",
  "jhenderson,acoltrane",
  "leon-ndugu-chancler:ds;acoltrane:harp, p, harmonium, tambura;charlie-haden:b;jhenderson:fl, sax;michael-white:vln"
 ],
 [
  "joe-henderson-and-kikuchi-hino-in-concert",
  "Joe Henderson and Kikuchi/Hino in Concert",
  1974,
  "Philips",
  "jhenderson,masabumi-kikuchi,hino",
  "jhenderson:ts;hino:tp;masabumi-kikuchi:p;kousuke-mine:sax;hiroshi-murakami:perc;yoshiyuki-nakamura:perc;yoshio-suzuki:b"
 ],
 [
  "black-miracle",
  "Black Miracle",
  1976,
  "Milestone",
  "jhenderson",
  "jhenderson:ts, arr;bohanon:tb;brashear:brass;hadley-caliman:woodwind;rcarter:b;gduke:key, arr;hmason:ds;ritenour:g;bill-summers:perc;don-waldrop:brass;snooky-young:brass"
 ],
 [
  "4-5-and-6",
  "4, 5 and 6",
  1956,
  "Prestige",
  "mclean",
  "mclean:as;mobley:ts;ataylor:ds;mal-waldron:p;doug-watkins:b;donald-byrd:tp"
 ],
 [
  "alto-madness",
  "Alto Madness",
  1957,
  "Prestige",
  "mclean,john-jenkins",
  "john-jenkins:as;wade-legge:p;mclean:as;ataylor:ds;doug-watkins:b"
 ],
 [
  "jackie-mclean-and-co",
  "Jackie McLean & Co.",
  1957,
  "Prestige",
  "mclean",
  "ray-draper:tuba;mclean:as;ataylor:ds;mal-waldron:p;doug-watkins:b"
 ],
 [
  "bird-feathers",
  "Bird Feathers",
  1958,
  "Prestige",
  "phil-woods,gene-quill,mclean,john-jenkins,hal-mckusick",
  "teddy-kotick:as, b;gene-quill:as;nick-stabulas:ds;george-syran:p;phil-woods:as;john-jenkins:as;wade-legge:p;mclean:as;ataylor:ds;doug-watkins:b;billy-byers:tb;pchambers:b;eddie-costa:p;hal-mckusick:as;charlie-persip:ds"
 ],
 [
  "swing-swang-swingin",
  "Swing, Swang, Swingin’",
  1959,
  "Blue Note",
  "mclean",
  "wbishop:p;garrison:b;mclean:as;ataylor:ds"
 ],
 [
  "mcleans-scene",
  "McLean’s Scene",
  1959,
  "New Jazz",
  "mclean",
  "pchambers:b;garland:p;bill-hardman:tp;mclean:as;ataylor:ds;arthur-phipps:b;mal-waldron:p"
 ],
 [
  "new-soil",
  "New Soil",
  1959,
  "Blue Note",
  "mclean",
  "donald-byrd:tp;pchambers:b;walter-davis-jr:p;pete-la-roca:ds;mclean:as"
 ],
 [
  "makin-the-changes",
  "Makin' the Changes",
  1960,
  "New Jazz",
  "mclean",
  "mclean:as;arthur-phipps:b;ataylor:ds;mal-waldron:p;pchambers:b;gil-coggins:p;curtis-fuller:tb;louis-hayes:ds;webster-young:tp"
 ],
 [
  "capuchin-swing",
  "Capuchin Swing",
  1960,
  "Blue Note",
  "mclean",
  "wbishop:p;pchambers:b;mclean:as;blue-mitchell:tp;ataylor:ds"
 ],
 [
  "jackies-bag",
  "Jackie's Bag",
  1960,
  "Blue Note",
  "mclean",
  "donald-byrd:tp;pchambers:b;pjjones:ds;mclean:as;sonny-clark:p;tina-brooks:ts;kenny-drew:p;blue-mitchell:tp;ataylor:ds"
 ],
 [
  "a-fickle-sonance",
  "A Fickle Sonance",
  1961,
  "Blue Note",
  "mclean",
  "sonny-clark:p;higgins:ds;mclean:as;tommy-turrentine:tp;butch-warren:b"
 ],
 [
  "bluesnik",
  "Bluesnik",
  1961,
  "Blue Note",
  "mclean",
  "kenny-drew:p;hubbard:tp;pete-la-roca:ds;mclean:as;doug-watkins:b"
 ],
 [
  "a-long-drink-of-the-blues",
  "A Long Drink of the Blues",
  1961,
  "Prestige",
  "mclean",
  "pchambers:b;gil-coggins:p;curtis-fuller:tb;louis-hayes:ds;mclean:as, ts;webster-young:tp;arthur-phipps:b;ataylor:ds;mal-waldron:p"
 ],
 [
  "one-step-beyond",
  "One Step Beyond",
  1963,
  "Blue Note",
  "mclean",
  "hutcherson:vib;eddie-khan:b;mclean:as;grachan-moncur-iii:tb;tony:ds"
 ],
 [
  "let-freedom-ring",
  "Let Freedom Ring",
  1963,
  "Blue Note",
  "mclean",
  "walter-davis-jr:p;higgins:ds;hlewis:b;mclean:as"
 ],
 [
  "lester-young-with-the-oscar-peterson-trio-2",
  "Lester Young with the Oscar Peterson Trio #2",
  1954,
  "Norgran Records",
  "lester-young,the-oscar-peterson-trio",
  "ray-brown:b;j-c-heard:ds;oscar-peterson:p;lester-young:ts"
 ],
 [
  "the-president",
  "The President",
  1954,
  "Norgran Records",
  "lester-young",
  "ray-brown:b;j-c-heard:ds;barney-kessel:g;oscar-peterson:p;lester-young:ts;jo-jones:ds;jlewis:p;gene-ramey:b;bill-clark:ds;joe-shulman:b"
 ],
 [
  "lester-young-with-the-oscar-peterson-trio-1",
  "Lester Young with The Oscar Peterson Trio #1",
  1954,
  "Norgran Records",
  "lester-young,the-oscar-peterson-trio",
  "ray-brown:b;j-c-heard:ds;barney-kessel:g;oscar-peterson:p;lester-young:ts"
 ],
 [
  "pres-and-sweets",
  "Pres and Sweets",
  1955,
  "Norgran Records",
  "lester-young,harry-sweets-edison",
  "ray-brown:b;harry-sweets-edison:tp;herb-ellis:g;oscar-peterson:p;buddy-rich:ds;lester-young:ts"
 ],
 [
  "le-dernier-message-de-lester-young",
  "Le Dernier Message de Lester Young",
  1959,
  "Barclay",
  "lester-young",
  "kclarke:ds;jimmy-gourley:p;jamil-nasser:b;lester-young:ts"
 ],
 [
  "in-washington-d-c-1956-volume-one",
  "In Washington, D.C. 1956, Volume One",
  1980,
  "Pablo",
  "lester-young",
  "jim-lucht:ds;bill-potts:p;norman-williams:b;lester-young:ts"
 ],
 [
  "the-savoy-recordings",
  "The Savoy Recordings",
  1984,
  "Savoy Jazz",
  "lester-young",
  "ted-muttonleg-donnelly:tb;harry-sweets-edison:tp;freddie-green:g;clyde-hart:p;jo-jones:ds;al-killian:tp;ed-lewis:tp;joe-newman:tp;jimmy-powell:as;rodney-richardson:b;eli-robinson:tb;rudy-rutherford:bs;buddy-tate:ts;louis-taylor:tb;earle-warren:as, vo;dicky-wells:tb;lester-young:ts;billy-butterfield:tp;cozy-cole:ds;hank-damico:cl;johnny-guarnieri:p;dexter-hall:g;billy-taylor-sr:b;count-basie:p;shadow-wilson:ds;jesse-drakes:tp;jerry-elliott:tb;roy-haynes:ds;leroy-jackson:b;junior-mance:p"
 ],
 [
  "jazz-at-the-philharmonic-carnegie-hall-1949",
  "Jazz at the Philharmonic - Carnegie Hall 1949",
  1984,
  "Verve",
  "charlie-parker,lester-young",
  "ray-brown:b;roy-eldridge:tp;hjones:p;charlie-parker:as;flip-phillips:ts;buddy-rich:ds;tommy-turk:tb;lester-young:ts"
 ],
 [
  "the-complete-lester-young",
  "The Complete Lester Young",
  1987,
  "Mercury Records",
  "lester-young",
  "sid-catlett:ds;johnny-guarnieri:p;slam-stewart:b;lester-young:ts;count-basie:p;buck-clayton:tp;freddie-green:g;jo-jones:ds;rodney-richardson:b;dicky-wells:tb"
 ],
 [
  "the-savoy-recordings-vol-1",
  "The Savoy Recordings, Vol 1",
  1989,
  "Vogue",
  "lester-young",
  "billy-butterfield:tp;cozy-cole:ds;hank-damico:cl;johnny-guarnieri:p;dexter-hall:g;billy-taylor-sr:b;lester-young:ts"
 ],
 [
  "the-jazz-giants",
  "The Jazz Giants",
  1992,
  "Verve",
  "lester-young",
  "vic-dickenson:tb;roy-eldridge:tp;freddie-green:g;jo-jones:ds;gene-ramey:b;teddy-wilson:p;lester-young:ts"
 ],
 [
  "lester-young-trio",
  "Lester Young Trio",
  1994,
  "Verve",
  "lester-young,nat-king-cole,buddy-rich",
  "nat-king-cole:p;buddy-rich:ds;lester-young:ts;harry-sweets-edison:tp;dexter-gordon:ts;clifford-juicy-owens:ds"
 ],
 [
  "in-washington-d-c-1956-volume-two",
  "In Washington, D.C. 1956 Volume Two",
  1996,
  "Pablo",
  "lester-young",
  "jim-lucht:ds;bill-potts:p;norman-williams:b;lester-young:ts"
 ],
 [
  "in-washington-d-c-1956-volume-three",
  "In Washington D.C., 1956 Volume Three",
  1996,
  "Pablo",
  "lester-young",
  "jim-lucht:ds;bill-potts:p;norman-williams:b;lester-young:ts"
 ],
 [
  "lady-be-good",
  "Lady Be Good",
  1997,
  "Jazz Time",
  "lester-young",
  "count-basie:p;jo-jones:ds;walter-page:b;carl-smith:tp;lester-young:ts, cl;buck-clayton:tp;eddie-durham:g, tb;freddie-green:g"
 ],
 [
  "sir-charles-thompson-and-his-band-starring-coleman-hawkins",
  "Sir Charles Thompson and His Band Starring Coleman Hawkins",
  1954,
  "Vanguard",
  "sir-charles-thompson-and-his-band,coleman-hawkins",
  "aaron-bell:b;emmett-berry:tp;coleman-hawkins:ts;osie-johnson:ds;steve-jordan:g;benny-morton:tb;sir-charles-thompson:p;earle-warren:as"
 ],
 [
  "the-hawk-returns",
  "The Hawk Returns",
  1955,
  "Savoy Records",
  "coleman-hawkins",
  "unknown:b, ds;leo-blevins:g;coleman-hawkins:ts;les-strand:org;sun-ra:p"
 ],
 [
  "the-hawk-talks",
  "The \"Hawk\" Talks",
  1955,
  "Decca Records",
  "coleman-hawkins",
  "coleman-hawkins:ts;george-barnes:g"
 ],
 [
  "the-hawk-in-hi-fi",
  "The Hawk in Hi-Fi",
  1956,
  "RCA Victor",
  "coleman-hawkins,billy-byers-and-his-orchestra",
  "billy-byers:arr;jim-buffington:frh;arnold-eidus:vln;bert-fisch:vln;bernie-greenhouse:cello;coleman-hawkins:ts;sid-jekowsky:cl, fl;osie-johnson:ds;hjones:p;stan-kraft:vln;phil-kraus:perc, bell;jack-lesberg:b;seymour-miroff:vln;dave-newman:vln;george-ricci:cello;alvin-rudnitsky:vln;dave-sarser:vln;ed-sodero:cello;marty-wilson:vib, glockenspiel, xylophone;don-butterfield:tuba;barry-galbraith:g;urbie-green:tb;milt-hinton:b;leo-kruczek:vln;harry-lookofsky:vln;tom-mitchell:tb;jimmy-nottingham:tp;fred-ohms:tb;jack-satterfield:tb;alan-shulman:cello;isadore-zir:vln;al-cohn:ts;bernie-glow:tp;sam-marowitz:as;hal-mckusick:as;lou-oles:tp;ernie-royal:tp;sol-schlinger:bs;charlie-shavers:tp;zoot-sims:ts;nick-travis:tp;chauncey-welsch:tb;julius-baker:fl;phil-bodner:oboe;max-cahn:vln;max-hollander:vln;edgardo-sodero:cello"
 ],
 [
  "the-genius-of-coleman-hawkins",
  "The Genius of Coleman Hawkins",
  1957,
  "Verve",
  "coleman-hawkins",
  "ray-brown:b;herb-ellis:g;coleman-hawkins:ts;oscar-peterson:p;alvin-stoller:ds"
 ],
 [
  "the-hawk-flies-high",
  "The Hawk Flies High",
  1957,
  "Riverside",
  "coleman-hawkins",
  "barry-galbraith:g;coleman-hawkins:ts;jjjohnson:tb;hjones:p;jo-jones:ds;oscar-pettiford:b;idrees-sulieman:tp"
 ],
 [
  "at-the-opera-house",
  "At The Opera House",
  1957,
  "Verve",
  "coleman-hawkins,roy-eldridge",
  "roy-eldridge:tp;coleman-hawkins:ts;pheath:b;connie-kay:ds;jlewis:p;getz:ts;jjjohnson:tb;oscar-peterson:p;lester-young:ts"
 ],
 [
  "the-high-and-mighty-hawk",
  "The High and Mighty Hawk",
  1958,
  "Felsted",
  "coleman-hawkins",
  "ray-brown:b;buck-clayton:tp;hjones:p;mickey-sheen:ds"
 ],
 [
  "the-gilded-hawk",
  "The Gilded Hawk",
  1958,
  "Capitol Records",
  "coleman-hawkins",
  "coleman-hawkins:ts"
 ],
 [
  "blues-groove",
  "Blues Groove",
  1958,
  "Prestige",
  "tiny-grimes,coleman-hawkins",
  "ray-bryant:p;teagle-fleming:ds;tiny-grimes:g;coleman-hawkins:ts;earl-wormack:b;musa-kaleem:fl"
 ],
 [
  "soul",
  "Soul",
  1958,
  "Prestige",
  "coleman-hawkins",
  "ray-bryant:p;kenny-burrell:g;coleman-hawkins:ts;osie-johnson:ds"
 ],
 [
  "sittin-in",
  "Sittin' In",
  1958,
  "Verve",
  "getz,dizzy-gillespie,coleman-hawkins,paul-gonsalves,wkelly,j-c-heard,wendell-marshall",
  "getz:ts;dizzy-gillespie:tp;paul-gonsalves:ts;coleman-hawkins:ts;j-c-heard:ds;wkelly:p;wendell-marshall:b"
 ],
 [
  "very-saxy",
  "Very Saxy",
  1959,
  "Prestige",
  "eddie-lockjaw-davis,buddy-tate,coleman-hawkins,arnett-cobb",
  "eddie-lockjaw-davis:ts;george-duvivier:b;arthur-edgehill:ds;shirley-scott:org"
 ],
 [
  "hawk-eyes",
  "Hawk Eyes",
  1959,
  "Prestige",
  "coleman-hawkins",
  "george-duvivier:b;tiny-grimes:g;coleman-hawkins:ts;osie-johnson:ds;charlie-shavers:tp"
 ],
 [
  "coleman-hawkins-encounters-ben-webster",
  "Coleman Hawkins encounters Ben Webster",
  1959,
  "Verve",
  "coleman-hawkins,ben-webster",
  "ray-brown:b;herb-ellis:g;coleman-hawkins:ts;oscar-peterson:p;alvin-stoller:ds;ben-webster:sax"
 ],
 [
  "king-of-the-tenors",
  "King of the Tenors",
  1953,
  "Verve",
  "ben-webster",
  "ray-brown:b;benny-carter:as;harry-sweets-edison:tp;j-c-heard:ds;barney-kessel:g;oscar-peterson:p;ben-webster:ts;herb-ellis:g;alvin-stoller:ds"
 ],
 [
  "music-for-loving",
  "Music For Loving",
  1955,
  "Verve",
  "ben-webster",
  "danny-bank:reeds;louie-bellson:ds;jimmy-hamilton:cl;wendell-marshall:b;ben-webster:ts;teddy-wilson:p"
 ],
 [
  "ben-webster-and-associates",
  "Ben Webster and Associates",
  1959,
  "Verve",
  "ben-webster",
  "ray-brown:b;roy-eldridge:tp;coleman-hawkins:ts;budd-johnson:ts;jimmy-jones:p;jo-jones:ds;les-spann:g;ben-webster:ts"
 ],
 [
  "ben-webster-meets-oscar-peterson",
  "Ben Webster Meets Oscar Peterson",
  1959,
  "Verve",
  "ben-webster,oscar-peterson",
  "ray-brown:b;oscar-peterson:p;ed-thigpen:ds;ben-webster:ts"
 ],
 [
  "the-soul-of-ben-webster",
  "The Soul of Ben Webster",
  1959,
  "Verve",
  "ben-webster",
  "harold-ashby:ts;dave-bailey:ds;art-farmer:tp;milt-hinton:b;jimmy-jones:p;mundell-lowe:g;ben-webster:ts"
 ],
 [
  "gerry-mulligan-meets-ben-webster",
  "Gerry Mulligan Meets Ben Webster",
  1959,
  "Verve",
  "mulligan,ben-webster",
  "mel-lewis:ds;mulligan:bs;jimmy-rowles:p;leroy-vinnegar:b;ben-webster:ts"
 ],
 [
  "at-the-renaissance",
  "At the Renaissance",
  1960,
  "",
  "ben-webster",
  "fbutler:ds;jim-hall:g;red-mitchell:b;jimmy-rowles:p;ben-webster:ts"
 ],
 [
  "bbb-and-co",
  "BBB & Co.",
  1962,
  "Swingville",
  "benny-carter,ben-webster,barney-bigard",
  "dave-barbour:g;barney-bigard:cl;benny-carter:wind instruments;mel-lewis:ds;jimmy-rowles:p;shorty-sherock:tp;leroy-vinnegar:b;ben-webster:ts"
 ],
 [
  "roots",
  "Roots",
  1962,
  "Reprise Records",
  "jimmy-witherspoon,ben-webster",
  "ernie-freeman:p;jimmy-miller:perc;ben-webster:sax;gerald-wilson:tp"
 ],
 [
  "soulmates",
  "Soulmates",
  1963,
  "Riverside",
  "ben-webster,zawinul",
  "rdavis:b;pjjones:ds;ben-webster:ts;zawinul:p;sjones:b;thad-jones:tp"
 ],
 [
  "more-theme-from-mondo-cane",
  "More (Theme From Mondo Cane)",
  1963,
  "Cameo",
  "clark-terry-sextet,ben-webster",
  "dave-bailey:ds;gene-bertoncini:g;bill-crow:b;roger-kellaway:p;clark-terry:tp;ben-webster:ts"
 ],
 [
  "see-you-at-the-fair",
  "See You at the Fair",
  1964,
  "Impulse!",
  "ben-webster",
  "rdavis:b;osie-johnson:ds;roger-kellaway:p, harpsichord;ben-webster:ts;hjones:p"
 ],
 [
  "big-ben-time",
  "Big Ben Time!",
  1967,
  "Fontana",
  "ben-webster",
  "tony-crombie:ds;spike-heatley:b;dick-katz-2:p;ben-webster:ts;alan-haven:org"
 ],
 [
  "ben-webster-meets-don-byas",
  "Ben Webster Meets Don Byas",
  1968,
  "SABA",
  "ben-webster,don-byas",
  "don-byas:ts;albert-tootie-heath:ds;tete-montoliu:p;peter-trunk:b;ben-webster:ts"
 ],
 [
  "for-the-guvnor",
  "For the Guv'nor",
  1969,
  "Columbia",
  "ben-webster",
  "john-engels:ds;jacques-schols:b;cees-slinger:p;ben-webster:ts"
 ],
 [
  "split-kick",
  "Split Kick",
  1954,
  "Royal Roost",
  "getz",
  "getz:ts;ahaig:p;roy-haynes:ds;tpotter:b"
 ],
 [
  "stan-getz-at-the-shrine",
  "Stan Getz at The Shrine",
  1955,
  "Norgran Records",
  "getz",
  "bill-anthony:b;bob-brookmeyer:tb;getz:ts;art-mardigan:ds;john-williams:p;frank-isola:ds"
 ],
 [
  "west-coast-jazz",
  "West Coast Jazz",
  1955,
  "Norgran Records",
  "getz,shelly-manne,leroy-vinnegar,conte-candoli,lou-levy",
  "conte-candoli:tp;getz:ts;lou-levy:p;shelly-manne:ds;leroy-vinnegar:b"
 ],
 [
  "moonlight-in-vermont",
  "Moonlight in Vermont",
  1956,
  "Roost",
  "johnny-smith-quintet",
  "getz:ts;sanford-gold:p;don-lamond:ds;eddie-safranski:b;johnny-smith:g;arnold-fishkind:b;paul-quinichette:ts;zoot-sims:ts"
 ],
 [
  "the-brothers",
  "The Brothers",
  1956,
  "Prestige",
  "getz,al-cohn,zoot-sims,allen-eager,brew-moore",
  "mulligan:arr;wbishop:p;al-cohn:ts;allen-eager:ts;getz:ts, bs;brew-moore:ts;charlie-perry:ds;gene-ramey:b;zoot-sims:ts;blakey:ds;pheath:b;george-wallington:p;kwinding:tb"
 ],
 [
  "in-stockholm",
  "In Stockholm",
  1956,
  "Verve",
  "getz",
  "anders-burman:ds;getz:ts;bengt-hallberg:p;gunnar-johnson:b"
 ],
 [
  "stan-getz-and-the-oscar-peterson-trio",
  "Stan Getz and The Oscar Peterson Trio",
  1957,
  "Verve",
  "getz,the-oscar-peterson-trio",
  "ray-brown:b;herb-ellis:g;getz:ts;oscar-peterson:p"
 ],
 [
  "stan-getz-and-j-j-johnson-at-the-opera-house",
  "Stan Getz and J.J. Johnson at The Opera House",
  1957,
  "Verve",
  "getz,jjjohnson",
  "ray-brown:b;herb-ellis:g;getz:ts;jjjohnson:tb;connie-kay:ds;oscar-peterson:p"
 ],
 [
  "getz-meets-mulligan-in-hi-fi",
  "Getz Meets Mulligan in Hi-Fi",
  1957,
  "Verve Reissues",
  "getz,mulligan",
  "ray-brown:b;getz:sax, ts, bs;stan-levey:ds;lou-levy:p;mulligan:sax, bs, ts"
 ],
 [
  "getz-tjader-sextet",
  "Getz-Tjader Sextet",
  1958,
  "Fantasy",
  "cal-tjader,getz",
  "eddie-duran:g;getz:sax, ts;vince-guaraldi:p;higgins:ds;scott-lafaro:b;cal-tjader:vib"
 ],
 [
  "stan-getz-quartets",
  "Stan Getz Quartets",
  1959,
  "New Jazz",
  "getz",
  "getz:ts;ahaig:p;roy-haynes:ds;tpotter:b;tony-aless:p;pheath:b;don-lamond:ds;stan-levey:ds;gene-ramey:b"
 ],
 [
  "cool-velvet",
  "Cool Velvet",
  1961,
  "Verve",
  "getz",
  "russell-garcia:arr, cond;blanchie-birdsong:harp;freddy-dutton:b;getz:ts;dave-hildinger:vib;jan-johansson:p;sperie-karas:ds"
 ],
 [
  "recorded-fall-1961",
  "Recorded Fall 1961",
  1961,
  "Verve",
  "getz,bob-brookmeyer",
  "bob-brookmeyer:tb;getz:ts;roy-haynes:ds;steve-kuhn:p;john-neves:b"
 ],
 [
  "focus",
  "Focus",
  1961,
  "Verve",
  "getz",
  "eddie-sauter:arr;hershy-kay:cond;norman-carr:vln;getz:ts;jacob-glick:vln;roy-haynes:ds;alan-martin:vln;john-neves:b;bruce-rogers:cello;gerald-tarack:vln"
 ],
 [
  "big-band-bossa-nova",
  "Big Band Bossa Nova",
  1962,
  "Verve",
  "getz",
  "luiz-bonfa:arr;gary-mcfarland:arr, cond;ray-alonge:frh;ray-beckenstein:cl, fl;bob-brookmeyer:tb;eddie-caine:fl;carmen-costa:cabasa;arthur-clarke:cl, tb;willie-dennis:tb;joe-ferrante:tp, tb;getz:ts;jim-hall:g;hjones:p, perc;walt-levinsky:cl;jose-paulo:perc;romeo-penque:bcl;johnny-rae:ds;doc-severinsen:tp;tony-studd:tb;clark-terry:tp, flh;nick-travis:tp, tb;tommy-williams:b;antonio-carlos-jobim:arr;vinicius-de-moraes:arr;bernie-glow:tp;jerry-sanfino:fl"
 ],
 [
  "art-pepper-meets-the-rhythm-section",
  "Art Pepper Meets the Rhythm Section",
  1957,
  "Contemporary",
  "art-pepper",
  "pchambers:b;garland:p;pjjones:ds;art-pepper:as"
 ],
 [
  "the-return-of-art-pepper",
  "The Return of Art Pepper",
  1957,
  "Jazz West",
  "art-pepper",
  "russ-freeman:p;shelly-manne:ds;art-pepper:as;jack-sheldon:tp;leroy-vinnegar:b"
 ],
 [
  "surf-ride",
  "Surf Ride",
  1957,
  "Savoy Records",
  "art-pepper",
  "russ-freeman:p;art-pepper:as;bobby-white:ds;bob-whitlock:b;larry-bunker:ds;hampton-hawes:p;joe-mondragon:b;monty-budwig:b;jack-montrose:ts;claude-williamson:p;paul-ballerina:ds"
 ],
 [
  "mucho-calor",
  "Mucho Calor",
  1958,
  "Andex",
  "art-pepper",
  "conte-candoli:tp;jack-costanzo:perc;chuck-flores:ds;russ-freeman:p;mike-pacheco:perc;art-pepper:as;bill-perkins:ts;ben-tucker:b;bill-holman:arr"
 ],
 [
  "two-altos",
  "Two Altos",
  1959,
  "Regent Records",
  "art-pepper,sonny-red",
  "monty-budwig:b;larry-bunker:ds;jack-montrose:ts;art-pepper:as, bs;claude-williamson:p;pepper-adams:bs;elvin:ds;wkelly:p;sonny-red:as;doug-watkins:b;russ-freeman:p;bobby-white:ds;bob-whitlock:b;hampton-hawes:p;joe-mondragon:b"
 ],
 [
  "art-pepper-eleven",
  "Art Pepper + Eleven",
  1959,
  "Contemporary",
  "art-pepper",
  "marty-paich:arr, cond;vincent-derosa:frh;bob-enevoldsen:tb, ts;med-flory:bs;russ-freeman:p;herb-geller:as;richie-kamuca:ts;charlie-kennedy:as;mel-lewis:ds;joe-mondragon:b;dick-nash:tb;art-pepper:ts, as, cl;al-porcino:tp;jack-sheldon:tp;bill-perkins:ts;bud-shank:as;pete-candoli:tp"
 ],
 [
  "gettin-together",
  "Gettin’ Together!",
  1960,
  "Contemporary",
  "art-pepper",
  "conte-candoli:tp;pchambers:b;cobb:ds;wkelly:p;art-pepper:sax, as, ts"
 ],
 [
  "intensity",
  "Intensity",
  1963,
  "Contemporary",
  "art-pepper",
  "james-e-bond:b;fbutler:ds;charles-dolo-coker:p;art-pepper:as"
 ],
 [
  "the-trip",
  "The Trip",
  1977,
  "Contemporary",
  "art-pepper",
  "cables:p;elvin:ds;art-pepper:as;david-williams:b"
 ],
 [
  "so-in-love",
  "So in Love",
  1980,
  "Artists House",
  "art-pepper",
  "rcarter:b;afoster:ds;hjones:p;art-pepper:as, reeds;cables:p;charlie-haden:b;higgins:ds"
 ],
 [
  "winter-moon",
  "Winter Moon",
  1981,
  "Galaxy",
  "art-pepper",
  "patrice-anderson:vln;carl-burnett:ds;cowell:p;audrey-desilva:vln;clifton-foster:vln;stephen-gehl:vln;greg-mazmanian:vln;cecil-mcbee:b;art-pepper:as, cl;howard-roberts:g;dan-smiley:vln;john-tenney:vln;emily-van-valkenburgh:vln"
 ],
 [
  "omega-alpha",
  "Omega Alpha",
  1981,
  "Blue Note",
  "art-pepper",
  "chuck-flores:ds;art-pepper:as;carl-perkins:p;ben-tucker:b"
 ],
 [
  "high-jingo",
  "High Jingo",
  1982,
  "",
  "konitz,art-pepper",
  "john-dentz:perc;konitz:as;mike-lang:p;bob-magnusson:b;art-pepper:as"
 ],
 [
  "darn-that-dream",
  "Darn That Dream",
  1983,
  "Realtime Records",
  "farrell,art-pepper",
  "cables:p;john-dentz:perc;tony-dumas:b;farrell:ts;art-pepper:as"
 ],
 [
  "tete-a-tete",
  "Tête-à-tête",
  1983,
  "Galaxy",
  "art-pepper,cables",
  "cables:p;art-pepper:as"
 ],
 [
  "jazz-at-storyville",
  "Jazz at Storyville",
  1953,
  "Fantasy",
  "dave-brubeck,paul-desmond",
  "dave-brubeck:p;lloyd-davis:ds;paul-desmond:as;ron-crotty:b"
 ],
 [
  "jazz-at-the-blackhawk",
  "Jazz at the Blackhawk",
  1956,
  "Fantasy",
  "the-dave-brubeck-quartet,paul-desmond",
  "dave-brubeck:p;ron-crotty:b;lloyd-davis:ds;paul-desmond:as;wyatt-ruther:b"
 ],
 [
  "first-place-again",
  "First Place Again",
  1960,
  "Warner Bros. Records",
  "paul-desmond",
  "paul-desmond:as;jim-hall:g;pheath:b;connie-kay:ds"
 ],
 [
  "desmond-blue",
  "Desmond Blue",
  1962,
  "RCA Victor",
  "paul-desmond",
  "robert-prince:arr, cond;gene-bianco:harp;paul-desmond:sax;milt-hinton:b;connie-kay:ds;al-richmond:frh;jim-hall:g;gloria-agostini:harp"
 ],
 [
  "two-of-a-mind",
  "Two of a Mind",
  1962,
  "RCA Victor",
  "paul-desmond,mulligan",
  "paul-desmond:as;connie-kay:ds;wendell-marshall:b;mulligan:bs;joe-benjamin:b;mel-lewis:ds;john-beal:b"
 ],
 [
  "take-ten",
  "Take Ten",
  1963,
  "RCA Victor",
  "paul-desmond",
  "paul-desmond:as;jim-hall:g;connie-kay:ds;eugene-wright:b;gene-cherico:b"
 ],
 [
  "glad-to-be-unhappy",
  "Glad to Be Unhappy",
  1965,
  "RCA Victor",
  "paul-desmond,jim-hall",
  "paul-desmond:as;jim-hall:g;connie-kay:ds;eugene-wright:b;gene-cherico:b"
 ],
 [
  "easy-living",
  "Easy Living",
  1966,
  "BMG France",
  "paul-desmond",
  "paul-desmond:as;jim-hall:g;connie-kay:ds;eugene-wright:b"
 ],
 [
  "summertime",
  "Summertime",
  1969,
  "A&M Records",
  "paul-desmond",
  "don-sebesky:arr;ray-alonge:frh;wayne-andre:tb;joe-beck:g;jim-buffington:frh;rcarter:b;burt-collins:brass;paul-desmond:as;john-eckert:brass;paul-faulise:tb;urbie-green:tb;hancock:p;jack-jennings:perc;jjjohnson:tb;mike-mainieri:vib;george-marge:woodwind;tony-miranda:frh;airto:perc;idris-muhammad:ds;joe-shepley:brass;marvin-stamm:brass;robert-tricarico:wind instruments;joe-venuto:vib;bill-watrous:tb;kwinding:tb;frank-bruno:b;bucky-pizzarelli:g;jay-berliner:g"
 ],
 [
  "bridge-over-troubled-water",
  "Bridge Over Troubled Water",
  1969,
  "A&M Records",
  "paul-desmond",
  "don-sebesky:arr;rcarter:b;paul-desmond:as;hancock:ep;bill-lavorgna:perc"
 ],
 [
  "from-the-hot-afternoon",
  "From the Hot Afternoon",
  1969,
  "A&M Records",
  "paul-desmond",
  "rcarter:b;paul-desmond:as;dorio-ferreira:g;airto:ds, perc"
 ],
 [
  "skylark",
  "Skylark",
  1973,
  "",
  "paul-desmond",
  "don-sebesky:arr, cond;gene-bertoncini:g;rcarter:b;dejohnette:ds;bob-james:key, p, ep;gabor-szabo:g;paul-desmond:as;ralph-macdonald:perc;george-ricci:cello"
 ],
 [
  "pure-desmond",
  "Pure Desmond",
  1975,
  "CTI",
  "paul-desmond",
  "don-sebesky:arr, cond;ed-bickert:g;rcarter:b;connie-kay:ds;paul-desmond:as"
 ],
 [
  "1975-the-duets",
  "1975: The Duets",
  1976,
  "Horizon Records & Tapes",
  "dave-brubeck,paul-desmond",
  "dave-brubeck:p;paul-desmond:as"
 ],
 [
  "paul-desmond",
  "Paul Desmond",
  1978,
  "Artists House",
  "paul-desmond",
  "ed-bickert:g;paul-desmond:as;jerry-fuller:ds;don-thompson:b"
 ],
 [
  "at-newport",
  "At Newport",
  1957,
  "Verve",
  "teddy-wilson,mulligan",
  "milt-hinton:b;specs-powell:ds;teddy-wilson:p;mulligan:bs;dave-bailey:ds;joe-benjamin:b;bob-brookmeyer:tb"
 ],
 [
  "mulligan-meets-monk",
  "Mulligan Meets Monk",
  1957,
  "Riverside",
  "monk,mulligan",
  "monk:p;mulligan:bs;wilbur-ware:b;shadow-wilson:ds"
 ],
 [
  "a-profile-of-gerry-mulligan",
  "A Profile of Gerry Mulligan",
  1958,
  "Mercury Records",
  "gerry-mulligan-and-his-orchestra",
  "bill-crow:b;don-ferrara:tp;mulligan:bs, p;jon-eardley:tp;john-peck-morrison:b"
 ],
 [
  "reunion-with-chet-baker-and-the-gerry-mulligan-quartet",
  "Reunion With Chet Baker and the Gerry Mulligan Quartet",
  1958,
  "World Pacific Records",
  "gerry-mulligan-quartet",
  "dave-bailey:ds;chet-baker:tp;henry-grimes:b;mulligan:bs"
 ],
 [
  "the-jazz-combo-from-i-want-to-live",
  "The Jazz Combo From \"I Want To Live!\"",
  1958,
  "United Artists",
  "mulligan",
  "johnny-mandel:arr;art-farmer:tp;pete-jolly:p;shelly-manne:ds;red-mitchell:b;mulligan:bs;frank-rosolino:tb;bud-shank:as, fl"
 ],
 [
  "the-concert-jazz-band",
  "The Concert Jazz Band",
  1960,
  "Verve",
  "mulligan",
  "gene-allen:bs;wayne-andre:tb;bob-brookmeyer:tb;conte-candoli:tp;buddy-clark:b;don-ferrara:tp;mel-lewis:ds;dick-meldonian:sax;mulligan:bs;gene-quill:reeds;alan-raph:tb;zoot-sims:ts;nick-travis:tp;dave-bailey:ds;jimmy-reider:sax;danny-stiles:tp;phil-sunkel:tp;bill-takas:b"
 ],
 [
  "gerry-mulligan-and-annie-ross",
  "Gerry Mulligan and Annie Ross",
  1963,
  "Kimberly",
  "mulligan,annie-ross",
  "dave-bailey:ds;bill-crow:b;art-farmer:tp;mulligan:bs;annie-ross:vo;chet-baker:tp;henry-grimes:b"
 ],
 [
  "night-lights",
  "Night Lights",
  1963,
  "Philips",
  "mulligan",
  "mulligan:bs, arr, p;dave-bailey:ds;bob-brookmeyer:tb;bill-crow:b;art-farmer:tp, flh;gary-mulligan:bs, p;jim-hall:g"
 ],
 [
  "jeru",
  "Jeru",
  1963,
  "Columbia",
  "mulligan",
  "dave-bailey:ds;tommy-flanagan:p;mulligan:bs;ben-tucker:b;alec-dorsey:perc"
 ],
 [
  "63-the-concert-jazz-band",
  "'63: The Concert Jazz Band",
  1963,
  "Verve",
  "mulligan",
  "gary-mcfarland:arr;gene-allen:reeds;bob-brookmeyer:tb, arr;eddie-caine:woodwind;bill-crow:b;willie-dennis:tb;don-ferrara:tp;jim-hall:g;gus-johnson:ds;mulligan:arr, reeds;gene-quill:reeds;jimmy-reider:ts;doc-severinsen:tp;tony-studd:tb;clark-terry:brass;nick-travis:tp"
 ],
 [
  "butterfly-with-hiccups",
  "Butterfly With Hiccups",
  1964,
  "Limelight",
  "mulligan",
  "dave-bailey:ds;bob-brookmeyer:tb;bill-crow:b;art-farmer:flh;jim-hall:g;mulligan:bs, p"
 ],
 [
  "blues-roots",
  "Blues Roots",
  1969,
  "Columbia",
  "the-dave-brubeck-trio,mulligan",
  "dave-brubeck:p;alan-dawson:ds;mulligan:bs;jack-six:b"
 ],
 [
  "the-age-of-steam",
  "The Age of Steam",
  1972,
  "A&M Records",
  "mulligan",
  "mulligan:sax, arr, p;chuck-domanico:b;roger-kellaway:p;joe-porcaro:ds;john-guerin:ds"
 ],
 [
  "summit-reunion-cumbre",
  "Summit (Reunión cumbre)",
  1974,
  "Erre T.V.",
  "mulligan,astor-piazzolla",
  "mulligan:bs;astor-piazzolla:bandoneón;alberto-baldan-bembo:vib;bruno-de-filippi:g;tullio-de-piscopo:ds, perc;angel-pocho-gatti:p;pino-presti:b"
 ],
 [
  "carnegie-hall-concert",
  "Carnegie Hall Concert",
  1975,
  "",
  "mulligan,chet-baker",
  "chet-baker:tp;ed-byrne:tb;rcarter:b;bob-james:ep, p;hmason:ds;mulligan:bs;dave-samuels:vib, perc;scofield:g"
 ],
 [
  "modern-jazz-trombones-volume-two",
  "Modern Jazz Trombones Volume Two",
  1951,
  "Prestige",
  "bennie-green,jjjohnson,sonny-stitt",
  "nelson-boyd:b;jjjohnson:tb;jlewis:p;roach:ds;sonny-stitt:ts"
 ],
 [
  "favorites-volume-1",
  "Favorites, Volume 1",
  1952,
  "Prestige",
  "sonny-stitt",
  "matthew-gee:tb;wesley-landers:ds, perc;billy-massey:tp;sonny-stitt:sax;eugene-wright:b"
 ],
 [
  "the-battle-of-birdland",
  "The Battle of Birdland",
  1955,
  "Roost",
  "sonny-stitt,eddie-lockjaw-davis",
  "doc-bagby:org;eddie-lockjaw-davis:ts;charlie-rice:perc;sonny-stitt:ts"
 ],
 [
  "sonny-stitt-bud-powell-j-j-johnson",
  "Sonny Stitt Bud Powell J.J. Johnson",
  1956,
  "Prestige",
  "sonny-stitt,bud-powell,jjjohnson",
  "bud-powell:p;roach:ds;curley-russell:b;sonny-stitt:ts;nelson-boyd:b;jjjohnson:tb;jlewis:p"
 ],
 [
  "new-york-jazz",
  "New York Jazz",
  1956,
  "",
  "sonny-stitt",
  "ray-brown:b;jimmy-jones:p;jo-jones:ds;sonny-stitt:sax"
 ],
 [
  "kaleidoscope",
  "Kaleidoscope",
  1957,
  "Prestige",
  "sonny-stitt",
  "john-houston:p;john-hunt:tp;billy-massey:tp;humberto-molares:perc;ernie-shepard:b;sonny-stitt:ts, sax;shadow-wilson:ds;joe-newman:tp;blakey:ds;kenny-drew:p;tpotter:b;charlie-bateman:p;teddy-stewart:ds;eugene-wright:b;junior-mance:p"
 ],
 [
  "the-oscar-peterson-trio-at-newport",
  "The Oscar Peterson Trio at Newport",
  1958,
  "Verve",
  "the-oscar-peterson-trio,roy-eldridge,sonny-stitt,jo-jones",
  "ray-brown:b;herb-ellis:g;oscar-peterson:p;roy-eldridge:tp;jo-jones:ds;sonny-stitt:as, ts"
 ],
 [
  "only-the-blues",
  "Only the Blues",
  1958,
  "Verve",
  "sonny-stitt",
  "ray-brown:b;roy-eldridge:tp;herb-ellis:g;stan-levey:ds;oscar-peterson:p;sonny-stitt:as"
 ],
 [
  "sonny-side-up",
  "Sonny Side Up",
  1959,
  "Verve",
  "dizzy-gillespie,sonny-stitt,rollins",
  "ray-bryant:p;tommy-bryant:b;dizzy-gillespie:tp, vo;charlie-persip:ds;rollins:sax, ts;sonny-stitt:sax, ts"
 ],
 [
  "sonny-stitt-plays-jimmy-giuffre-arrangements",
  "Sonny Stitt Plays Jimmy Giuffre Arrangements",
  1959,
  "Verve",
  "sonny-stitt",
  "jimmy-giuffre:arr, ts;buddy-clark:b;lee-katzman:tp;lawrence-marable:ds;al-pollen:tuba;frank-rosolino:tb;jimmy-rowles:p;jack-sheldon:tp;sonny-stitt:sax"
 ],
 [
  "blows-the-blues",
  "Blows the Blues",
  1960,
  "Verve",
  "sonny-stitt",
  "lou-levy:p;mel-lewis:ds;sonny-stitt:as;leroy-vinnegar:b"
 ],
 [
  "boss-tenors-in-orbit",
  "Boss Tenors in Orbit!",
  1962,
  "Verve",
  "gene-ammons,sonny-stitt",
  "gene-ammons:ts;billy-james:perc;don-patterson:org;sonny-stitt:ts;paul-weeden:g"
 ],
 [
  "boss-tenors-straight-ahead-from-chicago-august-1961",
  "Boss Tenors: Straight Ahead from Chicago August 1961",
  1962,
  "Verve",
  "gene-ammons,sonny-stitt",
  "gene-ammons:ts;george-brown:ds, perc;john-houston:p;sonny-stitt:sax, ts;buster-williams:b"
 ],
 [
  "stitt-meets-brother-jack",
  "Stitt Meets Brother Jack",
  1962,
  "Prestige",
  "sonny-stitt,brother-jack-mcduff",
  "ray-barretto:perc;eddie-diehl:g;brother-jack-mcduff:org;sonny-stitt:ts;ataylor:ds"
 ],
 [
  "rearin-back",
  "Rearin' Back",
  1962,
  "Argo",
  "sonny-stitt",
  "arthur-harper:b;lex-humphries:ds;ronnie-mathews:p;sonny-stitt:sax"
 ],
 [
  "introducing-johnny-griffin",
  "Introducing Johnny Griffin",
  1956,
  "Blue Note",
  "johnny-griffin",
  "johnny-griffin:ts;wkelly:p;roach:ds;curley-russell:b"
 ],
 [
  "a-blowin-session",
  "A Blowin' Session",
  1957,
  "Blue Note",
  "johnny-griffin",
  "blakey:ds;pchambers:b;coltrane:ts;johnny-griffin:ts;wkelly:p;mobley:ts;morgan:tp"
 ],
 [
  "branching-out",
  "Branching Out",
  1958,
  "Riverside",
  "nat-adderley,johnny-griffin,the-three-sounds",
  "nat-adderley:tp;bill-dowdy:ds;johnny-griffin:ts;gene-harris:p;andy-simpkins:b"
 ],
 [
  "johnny-griffin-sextet",
  "Johnny Griffin Sextet",
  1958,
  "Riverside",
  "johnny-griffin-sextet",
  "pepper-adams:bs;donald-byrd:tp;kenny-drew:p;johnny-griffin:ts;pjjones:ds;wilbur-ware:b"
 ],
 [
  "the-congregation",
  "The Congregation",
  1958,
  "Blue Note",
  "johnny-griffin",
  "pchambers:b;sonny-clark:p;kenny-dennis:ds;johnny-griffin:ts"
 ],
 [
  "the-little-giant",
  "The Little Giant",
  1959,
  "Riverside",
  "johnny-griffin-sextet",
  "johnny-griffin:ts;albert-tootie-heath:ds;sjones:b;wkelly:p;blue-mitchell:tp;julian-priester:tb"
 ],
 [
  "the-first-set-recorded-live-at-mintons",
  "The First Set/Recorded Live At Mintons",
  1961,
  "Prestige",
  "johnny-griffin,eddie-lockjaw-davis",
  "eddie-lockjaw-davis:ts;larry-gales:b;johnny-griffin:ts;junior-mance:p;briley:ds"
 ],
 [
  "the-tenor-scene",
  "The Tenor Scene",
  1961,
  "",
  "eddie-lockjaw-davis,johnny-griffin",
  "eddie-lockjaw-davis:ts;larry-gales:b;johnny-griffin:ts;junior-mance:p;briley:ds, perc"
 ],
 [
  "thelonious-in-action",
  "Thelonious in Action",
  1961,
  "Riverside",
  "thelonious-monk-quartet,johnny-griffin",
  "ahmed-abdul-malik:b;johnny-griffin:ts;roy-haynes:ds;monk:p"
 ],
 [
  "glidin-along",
  "Glidin' Along",
  1961,
  "Jazzland",
  "bennie-green-quintet,johnny-griffin,junior-mance",
  "larry-gales:b;bennie-green:tb;johnny-griffin:ts;junior-mance:p;briley:ds;pchambers:b"
 ],
 [
  "the-kerry-dancers",
  "The Kerry Dancers",
  1962,
  "Riverside",
  "johnny-griffin",
  "rcarter:b;johnny-griffin:ts;bharris:p;briley:ds"
 ],
 [
  "soul-groove",
  "Soul Groove",
  1963,
  "Atlantic",
  "johnny-griffin,matthew-gee",
  "aaron-bell:b, tuba;matthew-gee:tb;johnny-griffin:ts;johnny-patton:org;ataylor:ds;carlos-patato-valdes:perc;hjones:p, org"
 ],
 [
  "lady-heavy-bottoms-waltz",
  "Lady Heavy Bottom’s Waltz",
  1968,
  "Vogue Schallplatten",
  "johnny-griffin",
  "kenny-clare:perc;kclarke:perc;benny-bailey:brass;francy-boland:p;johnny-griffin:ts;ake-persson:tb;sahib-shihab:bs;jimmy-woode:b"
 ],
 [
  "doldinger-jubilee-concert",
  "Doldinger Jubilee Concert",
  1974,
  "Atlantic",
  "passport,brian-auger,johnny-griffin,alexis-korner,volker-kriegel,pete-york",
  "brian-auger:org, ep;curt-cress:ds, perc;klaus-doldinger:ts, ss;johnny-griffin:ts;volker-kriegel:g;wolfgang-schmid:b;kristian-schultze:ep, p, moog, mellotron;pete-york:ds, perc;alexis-korner:g, arr, vo"
 ],
 [
  "doldinger-jubilee-75",
  "Doldinger Jubilee ’75",
  1975,
  "Atlantic",
  "passport,les-mccann,philip-catherine,johnny-griffin,buddy-guy,pete-york",
  "philip-catherine:g;curt-cress:ds;klaus-doldinger:ts, ss, moog;johnny-griffin:ts;buddy-guy:g, vo;les-mccann:vo, ep;wolfgang-schmid:b;kristian-schultze:org, ep;pete-york:ds, perc"
 ],
 [
  "the-first-recordings",
  "The First Recordings",
  1962,
  "Bird Notes",
  "albert-ayler",
  "albert-ayler:ts, p;torbjorn-hultcrantz:b;sune-spangberg:ds"
 ],
 [
  "the-first-recordings-volume-2",
  "The First Recordings, Volume 2",
  1962,
  "Bird Notes",
  "albert-ayler",
  "albert-ayler:ts;torbjorn-hultcrantz:b;sune-spangberg:ds"
 ],
 [
  "witches-and-devils",
  "Witches & Devils",
  1964,
  "Debut",
  "albert-ayler",
  "albert-ayler:ts;henry-grimes:b;norman-howard:tp;sunny-murray:ds;earle-henderson:b"
 ],
 [
  "my-name-is-albert-ayler",
  "My Name Is Albert Ayler",
  1964,
  "Fontana",
  "albert-ayler",
  "albert-ayler:ts, ss;niels-bronsted:p;ronnie-gardiner:ds;niels-henning-rsted-pedersen:b"
 ],
 [
  "spirits-rejoice",
  "Spirits Rejoice",
  1965,
  "ESP-Disk’",
  "albert-ayler",
  "henry-grimes:b;gary-peacock:b;albert-ayler:ts;donald-ayler:tp;sunny-murray:ds;charles-tyler:as;call-cobbs:harpsichord"
 ],
 [
  "bells",
  "Bells",
  1965,
  "ESP-Disk’",
  "albert-ayler",
  "albert-ayler:ts;donald-ayler:tp;sunny-murray:ds;charles-tyler:as;lewis-worrell:b"
 ],
 [
  "the-dedication-series-volume-vii-the-village-concerts",
  "The Dedication Series, Volume VII: The Village Concerts",
  1967,
  "Impulse!",
  "albert-ayler",
  "albert-ayler:ts;donald-ayler:tp;joel-freedman:cello;beaver-harris:ds;michel-samson:vln;alan-silva:b;henry-grimes:b;call-cobbs:p"
 ],
 [
  "in-greenwich-village",
  "In Greenwich Village",
  1967,
  "Impulse!",
  "albert-ayler",
  "albert-ayler:ts, sax;bill-folwell:b;joel-freedman:cello;alan-silva:b;donald-ayler:tp;beaver-harris:ds;henry-grimes:b;michel-sampson:vln"
 ],
 [
  "love-cry",
  "Love Cry",
  1968,
  "Impulse!",
  "albert-ayler",
  "albert-ayler:ts, as, vo;donald-ayler:tp;milford-graves:ds;alan-silva:b;call-cobbs:harpsichord"
 ],
 [
  "the-last-album",
  "The Last Album",
  1969,
  "",
  "albert-ayler",
  "albert-ayler:ts, vo, bagpipe, practice chanter;bobby-few:p;bill-folwell:b;sjames:b;raymond-patterson:perc;henry-vestine:g;mary-parks:vo;muhammad-ali:ds, perc"
 ],
 [
  "new-grass",
  "New Grass",
  1969,
  "Impulse!",
  "albert-ayler",
  "albert-ayler:ts, vo, bagpipe, ocarina;call-cobbs:org, p, harpsichord;bert-decoteaux:arr, cond;garnett-brown:tb;burt-collins:tp;bill-folwell:b;buddy-lucas:bs;joe-newman:tp;seldon-powell:woodwind;bernard-pretty-purdie:ds;rose-marie-mccoy:vo;mary-parks:vo"
 ],
 [
  "nuits-de-la-fondation-maeght-volume-2",
  "Nuits de la Fondation Maeght, Volume 2",
  1970,
  "Shandar",
  "albert-ayler",
  "albert-ayler:sax;allen-blairman:ds;call-cobbs:p;mary-parks:ss, vo;steve-tintweiss:b"
 ],
 [
  "nuits-de-la-fondation-maeght-volume-1",
  "Nuits de la Fondation Maeght, Volume 1",
  1970,
  "Shandar",
  "albert-ayler",
  "albert-ayler:ts;allen-blairman:ds;call-cobbs:p;steve-tintweiss:b"
 ],
 [
  "music-is-the-healing-force-of-the-universe",
  "Music Is the Healing Force of the Universe",
  1970,
  "Impulse!",
  "albert-ayler",
  "muhammad-ali:ds;albert-ayler:ts, vo;bobby-few:p;bill-folwell:b;sjames:b;mary-parks:vo;henry-vestine:g"
 ],
 [
  "swing-low-sweet-spiritual",
  "Swing Low Sweet Spiritual",
  1971,
  "Osmosis Records",
  "albert-ayler",
  "albert-ayler:sax;call-cobbs:p;henry-grimes:b;sunny-murray:ds"
 ],
 [
  "four-for-trane",
  "Four for Trane",
  1964,
  "Impulse!",
  "archie-shepp",
  "charles-moffett:ds;roswell-rudd:tb;archie-shepp:ts;alan-shorter:flh;john-tchicai:as;workman:b"
 ],
 [
  "bill-dixon-7-tette",
  "Bill Dixon 7-Tette",
  1964,
  "Atlantic",
  "bill-dixon,archie-shepp,new-york-contemporary-five",
  "hal-dodson:b;david-izenzon:b;ken-mcintyre:reeds;howard-mcrae:ds;ronnie-boykins:b;ted-curson:tp, ts, piccolo trumpet;sunny-murray:ds;archie-shepp:ts;john-tchicai:as;don-cherry:tp"
 ],
 [
  "fire-music",
  "Fire Music",
  1965,
  "Impulse!",
  "archie-shepp",
  "marion-brown:as;jchambers:ds;ted-curson:tp;reggie-johnson:b;joseph-orange:tb;archie-shepp:ts;david-izenzon:b"
 ],
 [
  "new-thing-at-newport",
  "New Thing at Newport",
  1965,
  "Impulse!",
  "coltrane,archie-shepp",
  "father-norman-oconnor:vo;coltrane:ts, ss;garrison:b;elvin:ds;tyner:p;jchambers:ds;hutcherson:vib;barre-phillips:b;archie-shepp:ts"
 ],
 [
  "rufus",
  "Rufus",
  1966,
  "Fontana",
  "john-tchicai,archie-shepp",
  "don-moore:b;j-c-moses:ds;archie-shepp:ts;john-tchicai:as"
 ],
 [
  "on-this-night",
  "On This Night",
  1966,
  "Impulse!",
  "archie-shepp",
  "rali:ds;henry-grimes:b;hutcherson:vib;archie-shepp:ts;jchambers:ds;ed-blackwell:rhythm sticks;david-izenzon:b"
 ],
 [
  "mama-too-tight",
  "Mama Too Tight",
  1967,
  "Impulse!",
  "archie-shepp",
  "charlie-haden:b;beaver-harris:ds;howard-johnson:tuba;grachan-moncur-iii:tb;perry-robinson:cl;roswell-rudd:tb;archie-shepp:ts;tommy-turrentine:tp"
 ],
 [
  "the-magic-of-ju-ju",
  "The Magic of Ju-Ju",
  1967,
  "Impulse!",
  "archie-shepp",
  "martin-banks:brass;dennis-charles:perc;frank-charles:talking drum;norman-connors:ds;beaver-harris:ds;archie-shepp:ts;workman:b;mike-zwerin:brass"
 ],
 [
  "live-in-san-francisco",
  "Live in San Francisco",
  1967,
  "Impulse!",
  "archie-shepp",
  "donald-garrett:b;beaver-harris:ds;roswell-rudd:tb;archie-shepp:ts, p, vo;lewis-worrell:b"
 ],
 [
  "the-way-ahead",
  "The Way Ahead",
  1968,
  "Impulse!",
  "archie-shepp",
  "rcarter:b;walter-davis-jr:p;roy-haynes:ds;grachan-moncur-iii:tb;owens:tp;archie-shepp:ts;beaver-harris:ds"
 ],
 [
  "blase",
  "Blasé",
  1969,
  "BYG Records",
  "archie-shepp",
  "archie-shepp:arr, ts;chicago-beauchamps:harmonica;dave-burrell:p;malachi-favors:b;julio-finn:harmonica;pjjones:ds;jeanne-lee:vo;lester-bowie:tp"
 ],
 [
  "yasmina-a-black-woman",
  "Yasmina, a Black Woman",
  1969,
  "BYG Records",
  "archie-shepp",
  "dave-burrell:p;malachi-favors:b;earl-freeman:b;arthur-jones:ts;roscoe-mitchell:fl, bass saxophone;sunny-murray:ds, perc;archie-shepp:ts, vo;ataylor:rhythm sticks;clifford-thornton:tp;pjjones:ds"
 ],
 [
  "poem-for-malcolm",
  "Poem for Malcolm",
  1969,
  "BYG Records",
  "archie-shepp",
  "vince-benedetti:p;malachi-favors:b;pjjones:ds;mobley:ts;grachan-moncur-iii:tb;archie-shepp:ts"
 ],
 [
  "three-for-a-quarter-one-for-a-dime",
  "Three for a Quarter One for a Dime",
  1969,
  "Impulse!",
  "archie-shepp",
  "beaver-harris:ds;roswell-rudd:tb;archie-shepp:ts"
 ],
 [
  "pitchin-can",
  "Pitchin Can",
  1970,
  "America Records",
  "archie-shepp",
  "muhammad-ali:ds;lester-bowie:tp;djibrill:perc;bobby-few:p;bob-reid:b;archie-shepp:sax, ss;alan-shorter:flh;clifford-thornton:tb, tp;dave-burrell:p;julio-finn:harmonica;earl-freeman:b;noah-howard:as;leroy-jenkins:vln;sunny-murray:ds;chicago-beau:vo"
 ],
 [
  "before-dawn",
  "Before Dawn",
  1957,
  "Verve",
  "yusef-lateef",
  "ernie-farrow:b;curtis-fuller:tb;louis-hayes:ds;yusef-lateef:ts, fl;hugh-lawson:p"
 ],
 [
  "jazz-mood",
  "Jazz Mood",
  1957,
  "Savoy Records",
  "yusef-lateef",
  "ernie-farrow:b;curtis-fuller:tb, perc;louis-hayes:ds;yusef-lateef:fl, ts;hugh-lawson:p;doug-watkins:perc"
 ],
 [
  "jazz-for-the-thinker",
  "Jazz for the Thinker",
  1957,
  "Savoy Records",
  "yusef-lateef",
  "ernie-farrow:b;curtis-fuller:tb, perc;louis-hayes:perc;yusef-lateef:fl, ts, vo, perc;hugh-lawson:p"
 ],
 [
  "prayer-to-the-east",
  "Prayer to the East",
  1957,
  "",
  "yusef-lateef",
  "ernie-farrow:b;wilbur-harden:flh;oliver-jackson:ds;hugh-lawson:p"
 ],
 [
  "the-three-faces-of-yusef-lateef",
  "The Three Faces of Yusef Lateef",
  1960,
  "Riverside",
  "yusef-lateef",
  "rcarter:cello;lex-humphries:ds, timpani;yusef-lateef:ts, fl, oboe;herman-wright:b;hugh-lawson:p"
 ],
 [
  "cry-tender",
  "Cry! — Tender",
  1960,
  "Prestige",
  "yusef-lateef",
  "frank-gant:ds;lonnie-hillyer:tp;yusef-lateef:ts, oboe, fl;hugh-lawson:p;herman-wright:b;ernie-farrow:b;wilbur-harden:flh;oliver-jackson:ds"
 ],
 [
  "soulnik",
  "Soulnik",
  1960,
  "Prestige",
  "doug-watkins,yusef-lateef",
  "lex-humphries:ds;yusef-lateef:fl, oboe;hugh-lawson:p;doug-watkins:cello;herman-wright:b"
 ],
 [
  "the-centaur-and-the-phoenix",
  "The Centaur and the Phoenix",
  1960,
  "Riverside",
  "yusef-lateef",
  "curtis-fuller:tb;tate-houston:bs;lex-humphries:ds;clark-terry:flh;ben-tucker:b;richard-williams:tp;zawinul:p"
 ],
 [
  "grantstand",
  "Grantstand",
  1961,
  "Blue Note",
  "grant-green",
  "grant-green:g;al-harewood:ds;yusef-lateef:fl, ts;brother-jack-mcduff:org"
 ],
 [
  "cry-tender-2",
  "Cry ! - Tender",
  1961,
  "Solar Records",
  "yusef-lateef",
  "frank-gant:ds;lonnie-hillyer:tp;yusef-lateef:ts, oboe, fl;hugh-lawson:p;herman-wright:b;ernie-farrow:b;wilbur-harden:flh;oliver-jackson:ds;john-hormon:p;ray-mckinny:b;vincent-pitts:tp;curtis-fuller:tb;louis-hayes:ds"
 ],
 [
  "eastern-sounds",
  "Eastern Sounds",
  1961,
  "Craft Recordings",
  "yusef-lateef",
  "ernie-farrow:b, rebab;bharris:p;lex-humphries:ds;yusef-lateef:fl, oboe, ts"
 ],
 [
  "lost-in-sound",
  "Lost in Sound",
  1962,
  "Charlie Parker Records",
  "yusef-lateef",
  "john-hormon:p;yusef-lateef:ts;ray-mckinny:b;vincent-pitts:tp"
 ],
 [
  "the-cannonball-adderley-sextet-in-new-york",
  "The Cannonball Adderley Sextet in New York",
  1962,
  "Riverside",
  "cannonball-adderley-sextet,nat-adderley,yusef-lateef",
  "cannonball:as;nat-adderley:tp;louis-hayes:ds;sjones:b;yusef-lateef:oboe, fl, ts;zawinul:p"
 ],
 [
  "into-something",
  "Into Something",
  1962,
  "New Jazz",
  "yusef-lateef",
  "bharris:p;elvin:ds;yusef-lateef:ts, oboe, fl;herman-wright:b"
 ],
 [
  "jazz-workshop-revisited-recorded-live-in-san-francisco",
  "Jazz Workshop Revisited: Recorded ‘live’ in San Francisco",
  1963,
  "Riverside",
  "cannonball-adderley-sextet,nat-adderley,yusef-lateef",
  "cannonball:as;nat-adderley:tp;louis-hayes:ds;sjones:b;yusef-lateef:fl, ts;zawinul:p"
 ],
 [
  "triple-threat",
  "Triple Threat",
  1957,
  "King Records",
  "rahsaan-roland-kirk",
  "henry-duncan:ds;rahsaan-roland-kirk:ts, woodwind, wind instruments;james-madison:p;carl-pruitt:b"
 ],
 [
  "introducing-roland-kirk",
  "Introducing Roland Kirk",
  1960,
  "Argo",
  "rahsaan-roland-kirk",
  "rahsaan-roland-kirk:sax, whistle, ts;sonny-brown:ds;ron-burton:p, org;william-burton:key;donald-garrett:b;ira-sullivan:tp, ts, wind instruments"
 ],
 [
  "we-free-kings",
  "We Free Kings",
  1961,
  "Mercury Records",
  "rahsaan-roland-kirk",
  "hjones:p;rahsaan-roland-kirk:woodwind;wendell-marshall:b;charlie-persip:ds;art-davis:b;richard-wyands:p"
 ],
 [
  "kirks-work",
  "Kirk’s Work",
  1961,
  "Prestige",
  "rahsaan-roland-kirk,brother-jack-mcduff",
  "joe-benjamin:b;rahsaan-roland-kirk:as, fl, frh, ss, ts;brother-jack-mcduff:org;ataylor:ds"
 ],
 [
  "domino",
  "Domino",
  1962,
  "Mercury Records",
  "rahsaan-roland-kirk",
  "henry-duncan:ds;andrew-hill:p;rahsaan-roland-kirk:woodwind;vernon-martin:b;roy-haynes:ds;wkelly:p"
 ],
 [
  "reeds-and-deeds",
  "Reeds & Deeds",
  1963,
  "Mercury Records",
  "rahsaan-roland-kirk",
  "golson:arr;rdavis:b;virgil-jones:tp;rahsaan-roland-kirk:fl, as, ts, woodwind;harold-mabern:p;tom-mcintosh:tb;walter-perkins:ds;charles-greenlee:tb;abdullah-rafik:b"
 ],
 [
  "gifts-and-messages",
  "Gifts & Messages",
  1964,
  "Mercury Records",
  "rahsaan-roland-kirk",
  "steve-ellington:ds;michael-fleming:b;rahsaan-roland-kirk:ts, sax, fl, oboe, as;horace-parlan:p"
 ],
 [
  "kirk-in-copenhagen",
  "Kirk in Copenhagen",
  1964,
  "Mercury Records",
  "rahsaan-roland-kirk",
  "rahsaan-roland-kirk:woodwind;tete-montoliu:p;don-moore:b;j-c-moses:ds;niels-henning-rsted-pedersen:b"
 ],
 [
  "i-talk-with-the-spirits",
  "I Talk With the Spirits",
  1965,
  "Limelight",
  "rahsaan-roland-kirk",
  "michael-fleming:b;rahsaan-roland-kirk:fl;horace-parlan:p;walter-perkins:ds;crystal-joy:vo;bob-moses:vib"
 ],
 [
  "slightly-latin",
  "Slightly Latin",
  1966,
  "Limelight",
  "rahsaan-roland-kirk",
  "martin-banks:flh;garnett-brown:tb;sonny-brown:ds;virgil-jones:tp;rahsaan-roland-kirk:woodwind;eddie-mathias:b;horace-parlan:p"
 ],
 [
  "here-comes-the-whistleman",
  "Here Comes the Whistleman",
  1967,
  "Atlantic",
  "rahsaan-roland-kirk",
  "jaki-byard:p;charles-crosby:ds;rahsaan-roland-kirk:wind instruments;major-holley:b;lonnie:p"
 ],
 [
  "now-please-dont-you-cry-beautiful-edith",
  "Now Please Don’t You Cry, Beautiful Edith",
  1967,
  "Verve",
  "rahsaan-roland-kirk",
  "ronnie-boykins:b;rahsaan-roland-kirk:woodwind;lonnie:p;grady-tate:ds"
 ],
 [
  "the-inflated-tear",
  "The Inflated Tear",
  1968,
  "Atlantic",
  "rahsaan-roland-kirk",
  "ron-burton:p;jimmy-hopps:ds;rahsaan-roland-kirk:woodwind;steve-novosel:b;dick-griffin:tb"
 ],
 [
  "left-and-right",
  "Left & Right",
  1969,
  "Atlantic",
  "rahsaan-roland-kirk",
  "walter-gil-fuller:arr;sanford-allen:strings;julien-barber:strings;alfred-brown:strings;jim-buffington:frh;ron-burton:p;selwart-clarke:strings;winston-collymore:strings;acoltrane:harp;noel-dacosta:strings;richard-elias:strings;harold-furmansky:strings;roy-haynes:ds;leo-kruczek:strings;joseph-malignaggi:strings;vernon-martin:b;charles-mccracken:strings;george-ockner:strings;gene-orloff:strings;matthew-raimondi:strings;warren-smith:perc;anthony-sophos:strings;jwatkins:frh;frank-wess:woodwind;rahsaan-roland-kirk:arr;pepper-adams:bs;gerald-brown:perc;dick-griffin:tb;jimmy-hopps:ds;daniel-jones:bassoon;benny-powell:tb;sonelius-smith:p;richard-williams:tp"
 ],
 [
  "volunteered-slavery",
  "Volunteered Slavery",
  1969,
  "Atlantic",
  "rahsaan-roland-kirk",
  "ron-burton:p;charles-crosby:ds;dick-griffin:tb;rahsaan-roland-kirk:woodwind;vernon-martin:b;charles-mcghee:tp;sonny-brown:ds;jimmy-hopps:ds;joe-texidor:perc"
 ],
 [
  "of-course-of-course",
  "Of Course, Of Course",
  1966,
  "CBS",
  "charles-lloyd",
  "rcarter:b;charles-lloyd:ts, fl;gabor-szabo:g;tony:ds"
 ],
 [
  "forest-flower",
  "Forest Flower",
  1967,
  "Atlantic",
  "charles-lloyd",
  "dejohnette:ds;jarrett:p;charles-lloyd:fl, ts;cecil-mcbee:b"
 ],
 [
  "charles-lloyd-in-europe",
  "Charles Lloyd in Europe",
  1968,
  "Atlantic",
  "the-charles-lloyd-quartet",
  "dejohnette:ds;jarrett:p;charles-lloyd:ts;cecil-mcbee:b;ron-mcclure:b"
 ],
 [
  "nirvana",
  "Nirvana",
  1968,
  "",
  "the-charles-lloyd-quartet",
  "garnett-brown:tb;chico-hamilton:ds;charles-lloyd:woodwind;albert-stinson:b;gabor-szabo:g"
 ],
 [
  "soundtrack",
  "Soundtrack",
  1969,
  "Atlantic",
  "charles-lloyd",
  "dejohnette:ds;jarrett:p;charles-lloyd:fl, ts;ron-mcclure:b"
 ],
 [
  "charles-lloyd-in-the-soviet-union",
  "Charles Lloyd in the Soviet Union",
  1970,
  "Atlantic",
  "charles-lloyd",
  "dejohnette:ds;jarrett:p;charles-lloyd:ts, fl;ron-mcclure:b"
 ],
 [
  "notes-from-big-sur",
  "Notes From Big Sur",
  1991,
  "ECM Records",
  "charles-lloyd",
  "anders-jormin:b;charles-lloyd:ts;ralph-peterson:ds;bobo-stenson:p"
 ],
 [
  "the-call",
  "The Call",
  1993,
  "ECM Records",
  "charles-lloyd",
  "bhart:ds;anders-jormin:b;charles-lloyd:ts;bobo-stenson:p"
 ],
 [
  "forest-flower-soundtrack",
  "Forest Flower / Soundtrack",
  1994,
  "Rhino",
  "charles-lloyd",
  "dejohnette:ds;jarrett:p;charles-lloyd:fl, ts;cecil-mcbee:b;ron-mcclure:b"
 ],
 [
  "acoustic-masters-i",
  "Acoustic Masters I",
  1994,
  "",
  "charles-lloyd",
  "higgins:ds;charles-lloyd:ts;cedar-walton:p;buster-williams:b"
 ],
 [
  "all-my-relations",
  "All My Relations",
  1995,
  "ECM Records",
  "charles-lloyd",
  "bhart:ds;anders-jormin:b;bobo-stenson:p"
 ],
 [
  "canto",
  "Canto",
  1997,
  "BMG Classics",
  "charles-lloyd",
  "bhart:ds;anders-jormin:b;charles-lloyd:ts, wind instruments;bobo-stenson:p"
 ],
 [
  "voice-in-the-night",
  "Voice in the Night",
  1999,
  "ECM Records",
  "charles-lloyd",
  "abercrombie:g;higgins:ds;holland:b;charles-lloyd:ts"
 ],
 [
  "the-water-is-wide",
  "The Water Is Wide",
  2000,
  "ECM Records",
  "charles-lloyd",
  "abercrombie:g;larry-grenadier:b;higgins:ds;charles-lloyd:ts;brad-mehldau:p;darek-oles-oleszkiewicz:b"
 ],
 [
  "hyperion-with-higgins",
  "Hyperion With Higgins",
  2001,
  "ECM Records",
  "charles-lloyd",
  "abercrombie:g;larry-grenadier:b;higgins:ds;charles-lloyd:ts, taragot;brad-mehldau:p"
 ],
 [
  "cityscape",
  "Cityscape",
  1982,
  "Warner Bros. Records",
  "claus-ogerman,michael-brecker",
  "claus-ogerman:arr, cond;warren-bernhardt:key;michael-brecker:ts;steve-gadd:ds;eddie-gomez:b;pdacosta:perc;marcus:b;john-tropea:g;buzz-feiten:g"
 ],
 [
  "modern-times",
  "Modern Times",
  1984,
  "Elektra Musician",
  "steps-ahead,michael-brecker,warren-bernhardt,peter-erskine,eddie-gomez,mike-mainieri",
  "warren-bernhardt:key;michael-brecker:sax, key;peter-erskine:perc;eddie-gomez:b;mike-mainieri:key, perc;craig-peyton:key, b, electronic drum set;chuck-loeb:g;tony-levin:chapman stick"
 ],
 [
  "double-double-you",
  "Double, Double You",
  1984,
  "ECM Records",
  "kenny-wheeler,michael-brecker,john-taylor,holland,dejohnette",
  "michael-brecker:ts;dejohnette:ds, perc;holland:b;john-taylor:p;kenny-wheeler:flh, tp"
 ],
 [
  "hearts-and-numbers",
  "Hearts and Numbers",
  1985,
  "Hip Pocket Records",
  "don-grolnick,michael-brecker",
  "don-grolnick:arr, key, p, ep;michael-brecker:ts;steve-jordan-2:ds;will-lee:b;jeff-mironov:g;peter-erskine:ds, perc;tom-kennedy:b;bob-mann:g;hiram-bullock:g"
 ],
 [
  "michael-brecker",
  "Michael Brecker",
  1987,
  "MCA Records",
  "michael-brecker",
  "michael-brecker:sax, ts;dejohnette:ds;charlie-haden:b;kenny-kirkland:key, p;pat-metheny:g"
 ],
 [
  "dont-try-this-at-home",
  "Don't Try This at Home",
  1988,
  "Impulse!",
  "michael-brecker",
  "jeff-andrews:b;michael-brecker:ts, ewi;dejohnette:ds;don-grolnick:p;charlie-haden:b;mark-oconnor:vln;mstern:g;adam-nussbaum:ds;hancock:p;joey-calderazzo:p;judd-miller:key;jim-beard:key, p;peter-erskine:ds"
 ],
 [
  "now-you-see-it-now-you-dont",
  "Now You See It... (Now You Don't)",
  1990,
  "GRP",
  "michael-brecker",
  "alias:perc;victor-bailey:b;jim-beard:key;jimmy-bralower:drum machine;michael-brecker:ts, key, ewi, drum machine;jon-herington:g;adam-nussbaum:ds, perc;joey-calderazzo:p;ohakim:ds, perc;steve-berrios:perc;milton-cardona:perc;jay-anderson:b"
 ],
 [
  "claus-ogerman-featuring-michael-brecker",
  "Claus Ogerman featuring Michael Brecker",
  1991,
  "GRP",
  "claus-ogerman,michael-brecker",
  "michael-brecker:ts;randy-brecker:tp;vinnie-colaiuta:ds;pdacosta:perc;robben-ford:g;marcus:b;dean-parks:g;alan-pasqua:key;abraham-laboriel:b;steve-gadd:ds;eddie-gomez:b"
 ],
 [
  "twin-tenors",
  "Twin Tenors",
  1994,
  "Novus",
  "michael-brecker,bob-mintzer",
  "peter-erskine:ds;michael-formanek:b;don-grolnick:p;bob-mintzer:ts;michael-brecker:ts"
 ],
 [
  "ticino",
  "Ticino",
  1996,
  "ACT",
  "chris-walden,michael-brecker,ewatts",
  "chris-walden:arr, cond, flh, tp;martin-auer:tp;rudiger-baldauf:tp;michael-brecker:sax, ts;keith-copland:ds;mathias-erlewein:sax;peter-feil:tb;ludwig-gotz:tb;klaus-graf:sax;andy-haderer:tp;achim-hartmann:tb;ralf-hesse:tp;guido-joris:ds;christian-von-kaphengst:b;andreas-maile:sax;berthold-matschat:p, arr, harmonica;bruno-muller:g;hubert-nuss:p;ludwig-nuss:tb;peter-sagurna:sax;thomas-vogel:tp;peter-weniger:sax, ss;martin-wind:b;dieter-bilsheim:tp;greg-bowen:tp;helmut-brandt:sax;till-bronner:tp;soren-fischer:tb;walter-gauchel:sax;dan-gottshall:tb;christian-grabandt:tp;andreas-grossmann:tb;wolfgang-haffner:ds;dave-king:b;klaus-marmulla:sax;gregoire-peters:sax;vladislav-sendecki:p;paul-shigihara:g;ewatts:as, sax"
 ],
 [
  "tales-from-the-hudson",
  "Tales From the Hudson",
  1996,
  "Impulse!",
  "michael-brecker",
  "michael-brecker:ts;joey-calderazzo:p;dejohnette:ds;holland:b;pat-metheny:g;alias:perc;tyner:p"
 ],
 [
  "two-blocks-from-the-edge",
  "Two Blocks From the Edge",
  1998,
  "Impulse!",
  "michael-brecker",
  "alias:perc;michael-brecker:ts;joey-calderazzo:p;james-genus:b;jeffrey-tain-watts:ds"
 ],
 [
  "old-folks",
  "Old Folks",
  1999,
  "",
  "kgarrett,scofield,michael-brecker,david-friesen",
  "david-friesen:b;scofield:g;anthony-cox:b;robben-ford:g;bill-frisell:g, banjo;kgarrett:as;jerry-granelli:ds;julian-priester:tb;michael-brecker:ts;denny-zeitlin:ts;mmiller:p;charnett-moffett:b;steve-nelson:vib;tony-reedus:ds;rudy-bird:perc"
 ],
 [
  "time-is-of-the-essence",
  "Time Is of the Essence",
  1999,
  "Verve",
  "michael-brecker",
  "michael-brecker:ts;larry-goldings:org;elvin:ds;pat-metheny:g;jeffrey-tain-watts:ds;bill-stewart:ds"
 ],
 [
  "nearness-of-you-the-ballad-book",
  "Nearness of You: The Ballad Book",
  2001,
  "Verve",
  "michael-brecker",
  "michael-brecker:ts, sax;dejohnette:ds;charlie-haden:b;hancock:p;pat-metheny:g;james-taylor:vo"
 ],
 [
  "solid-steps",
  "Solid Steps",
  1986,
  "",
  "joe-lovano",
  "hein-van-de-geyn:b;michel-herr:p;bert-joris:flh, tp;joe-lovano:sax;dre-pallemaerts:perc"
 ],
 [
  "motian-in-tokyo",
  "Motian in Tokyo",
  1991,
  "JMT",
  "paul-motian,bill-frisell,joe-lovano",
  "bill-frisell:g;joe-lovano:ts;paul-motian:ds"
 ],
 [
  "sounds-of-joy",
  "Sounds of Joy",
  1991,
  "enja",
  "joe-lovano",
  "ed-blackwell:ds;anthony-cox:b;joe-lovano:reeds"
 ],
 [
  "landmarks",
  "Landmarks",
  1991,
  "Blue Note",
  "joe-lovano",
  "abercrombie:g;marc-johnson:b;joe-lovano:ts;bill-stewart:ds;kenny-werner:p"
 ],
 [
  "kurdish-dance",
  "Kurdish Dance",
  1992,
  "Verve",
  "yosuke-yamashita-new-york-trio,joe-lovano",
  "pheeroan-aklaff:ds;joe-lovano:ts;cecil-mcbee:b;yosuke-yamashita:p"
 ],
 [
  "from-the-soul",
  "From the Soul",
  1992,
  "Blue Note",
  "joe-lovano",
  "ed-blackwell:ds;holland:b;joe-lovano:sax;michel-petrucciani:p"
 ],
 [
  "universal-language",
  "Universal Language",
  1993,
  "Blue Note",
  "joe-lovano",
  "dejohnette:ds;charlie-haden:b;tim-hagans:tp;joe-lovano:sax, woodwind;steve-swallow:b;kenny-werner:p;judi-silvano:vo;scott-lee:b"
 ],
 [
  "tenor-legacy",
  "Tenor Legacy",
  1994,
  "Blue Note",
  "joe-lovano",
  "joe-lovano:arr, ts;alias:perc;christian-mcbride:b;mmiller:p;lewis-nash:ds;joshua-redman:ts"
 ],
 [
  "ten-tales",
  "Ten Tales",
  1994,
  "OWL Records",
  "aldo-romano,joe-lovano",
  "joe-lovano:ts;aldo-romano:perc"
 ],
 [
  "quartets-live-at-the-village-vanguard",
  "Quartets: Live at the Village Vanguard",
  1995,
  "Blue Note",
  "joe-lovano",
  "anthony-cox:b;tom-harrell:brass;bhart:perc;joe-lovano:ts, sax;christian-mcbride:b;mmiller:p;lewis-nash:perc"
 ],
 [
  "tribute-to-lee-morgan",
  "Tribute to Lee Morgan",
  1995,
  "NYC Records",
  "ehenderson,higgins,joe-lovano,cedar-walton,peter-washington,grover-washington-jr",
  "ehenderson:tp;higgins:ds;joe-lovano:ts;cedar-walton:p;peter-washington:b;grover-washington-jr:ss"
 ],
 [
  "rush-hour",
  "Rush Hour",
  1995,
  "Blue Note",
  "joe-lovano",
  "gunther-schuller:arr, cond;gloria-agostini:harp;ronald-e-carbone:vln;mark-helias:b;charles-libove:vln;joe-lovano:ts, ss, bcl, perc;geoff-nuttall:vln;dick-oatts:fl;paul-peabody:vln;cynthia-phelps:vln;john-pintavalle:vln;matthew-raimondi:vln;ed-schuller:b;george-schuller:perc;louise-schulman:vln;fred-sherry:cello;mark-orrin-shuman:cello;joel-smirnoff:vln;ronald-thomas:cello;judi-silvano:vo;mark-belair:perc;rob-botti:cor anglais;james-chirillo:g;john-clark:frh;julie-landsman:frh;jim-pugh:tb;michael-rabinowitz:bassoon, bcl;charles-russo:reeds;dennis-smylie:contrabass clarinet;dave-taylor:brass;jack-walrath:tp;toby-appel:vln;ray-gniewek:vln"
 ],
 [
  "celebrating-sinatra",
  "Celebrating Sinatra",
  1996,
  "BMG Direct Marketing, Inc.",
  "joe-lovano",
  "tom-christensen:oboe, ts, cor anglais;jon-clark:frh;billy-drewes:bcl, ts;mark-feldman:vln;afoster:ds;erik-friedlander:cello;joe-lovano:ts;lois-martin:vln;emily-mitchell:harp;george-mraz:b;ted-nash:cl, ts;dick-oatts:fl, ts;sara-parkins:vln;michael-rabinowitz:bassoon;kenny-werner:p;judi-silvano:vo"
 ],
 [
  "tenor-time",
  "Tenor Time",
  1997,
  "somethin’else",
  "joe-lovano",
  "afoster:ds;joe-lovano:ts;junko-onishi:p;rodney-whitaker:b"
 ],
 [
  "flying-colors",
  "Flying Colors",
  1998,
  "Blue Note",
  "joe-lovano,gonzalo-rubalcaba",
  "joe-lovano:reeds;gonzalo-rubalcaba:p"
 ],
 [
  "benny-golsons-new-york-scene",
  "Benny Golson's New York Scene",
  1957,
  "Contemporary",
  "golson",
  "pchambers:b;art-farmer:tp;golson:ts;wkelly:p;charlie-persip:ds;jimmy-cleveland:tb;gigi-gryce:as;sahib-shihab:bs;jwatkins:frh"
 ],
 [
  "the-other-side-of-benny-golson",
  "The Other Side of Benny Golson",
  1959,
  "Riverside",
  "golson",
  "curtis-fuller:tb;golson:ts;bharris:p;pjjones:ds;merritt:b"
 ],
 [
  "groovin-with-golson",
  "Groovin' With Golson",
  1959,
  "New Jazz",
  "golson",
  "blakey:ds;ray-bryant:p;pchambers:b;curtis-fuller:tb;golson:ts"
 ],
 [
  "winchester-special",
  "Winchester Special",
  1959,
  "New Jazz",
  "lem-winchester,golson",
  "tommy-flanagan:p;golson:ts;wendell-marshall:b;ataylor:ds;lem-winchester:vib"
 ],
 [
  "the-curtis-fuller-jazztet",
  "The Curtis Fuller Jazztet",
  1959,
  "Savoy Records",
  "curtis-fuller,golson",
  "pchambers:b;curtis-fuller:tb;golson:ts;wkelly:p;morgan:tp;charlie-persip:ds"
 ],
 [
  "gone-with-golson",
  "Gone With Golson",
  1960,
  "Prestige",
  "golson",
  "ray-bryant:p;tommy-bryant:b;curtis-fuller:tb;golson:ts;al-harewood:ds"
 ],
 [
  "gettin-with-it",
  "Gettin' With It",
  1960,
  "Prestige",
  "golson",
  "tommy-flanagan:p;curtis-fuller:tb;golson:ts;ataylor:ds;doug-watkins:b"
 ],
 [
  "take-a-number-from-1-to-10",
  "Take a Number From 1 to 10",
  1961,
  "Argo",
  "golson",
  "golson:ts;tommy-williams:b;albert-tootie-heath:ds;cedar-walton:p;hubbard:tp;curtis-fuller:tb;sahib-shihab:bs;bill-elton:tb;hal-mckusick:as;willie-ruff:frh;sol-schlinger:bs;nick-travis:tp;bernie-glow:tp;art-farmer:tp"
 ],
 [
  "free",
  "Free",
  1962,
  "Argo",
  "the-benny-golson-quartet",
  "rcarter:b;tommy-flanagan:p;golson:ts;ataylor:ds"
 ],
 [
  "turning-point",
  "Turning Point",
  1963,
  "Mercury Records",
  "golson",
  "pchambers:b;cobb:ds;golson:ts;wkelly:p"
 ],
 [
  "the-dynamic-jack-mc-duff",
  "The Dynamic Jack Mc Duff",
  1964,
  "Prestige",
  "the-brother-jack-mcduff-quartet",
  "golson:arr, cond;gbenson:g;joe-dukes:perc;red-holloway:ts;brother-jack-mcduff:org"
 ],
 [
  "stockholm-sojourn",
  "Stockholm Sojourn",
  1965,
  "Stateside",
  "golson",
  "golson:arr;benny-bailey:tp;arne-domnerus:reeds;roman-dylag:b;runo-ericksson:euphonium;rune-falk:reeds;egil-johansen:ds;bertil-lovgren:tp;grachan-moncur-iii:tb;bjarne-nerem:ts;karl-nystrom:frh;bengt-olsson:frh;cecil-payne:bs;ake-persson:tb;lars-sloglund:oboe;eje-thelin:tb;bengt-arne-wallin:tp;torsten-wennberg:reeds"
 ],
 [
  "just-jazz",
  "Just Jazz!",
  1965,
  "Audio Fidelity",
  "golson",
  "rcarter:b;eric-dolphy:as;bevans:p;bill-hardman:tp;grachan-moncur-iii:tb;charlie-persip:ds;curtis-fuller:tb;hubbard:tp;shorter:ts;cobb:ds"
 ],
 [
  "tune-in-turn-on-to-the-hippest-commercials-of-the-sixties",
  "Tune In Turn On: To the Hippest Commercials of the Sixties",
  1967,
  "Verve",
  "golson",
  "golson:arr, cond, sax;art-farmer:flh, tp;eric-gale:g;bernard-pretty-purdie:ds;warren-smith:perc;richard-tee:p;james-tyrell:b"
 ],
 [
  "im-always-dancin-to-the-music",
  "I'm Always Dancin' to the Music",
  1978,
  "Columbia",
  "golson",
  "golson:arr, sax;john-barnes:key;michael-boddicker:key;dennis-budimir:g;pdacosta:perc;james-gadson:ds;bobby-lyle:key;ray-parker-jr:g;david-shields:b;maxine-waters:vo"
 ],
 [
  "quartet-quintet-sextet",
  "Quartet/Quintet/Sextet",
  1957,
  "Blue Note",
  "lou-donaldson",
  "blakey:ds;lou-donaldson:as;pheath:b;blue-mitchell:tp;hsilver:p;gene-ramey:b;ataylor:ds;kenny-dorham:tp;matthew-gee:tb;elmo-hope:p"
 ],
 [
  "lou-takes-off",
  "Lou Takes Off",
  1958,
  "Blue Note",
  "lou-donaldson",
  "donald-byrd:tp;sonny-clark:p;lou-donaldson:as;curtis-fuller:tb;jamil-nasser:b;ataylor:ds"
 ],
 [
  "blues-walk",
  "Blues Walk",
  1958,
  "Blue Note",
  "lou-donaldson",
  "dave-bailey:ds;ray-barretto:perc;lou-donaldson:as;herman-foster:p;john-peck-morrison:b"
 ],
 [
  "light-foot",
  "Light Foot",
  1958,
  "Blue Note",
  "lou-donaldson",
  "ray-barretto:perc;lou-donaldson:as;herman-foster:p;john-peck-morrison:b"
 ],
 [
  "the-time-is-right",
  "The Time Is Right",
  1959,
  "Blue Note",
  "lou-donaldson",
  "dave-bailey:ds;ray-barretto:perc;lou-donaldson:as;laymon-jackson:b;blue-mitchell:tp;horace-parlan:p;al-harewood:ds;sjones:b"
 ],
 [
  "ld-3",
  "LD + 3",
  1959,
  "Blue Note",
  "lou-donaldson,the-three-sounds",
  "lou-donaldson:as;bill-dowdy:ds;gene-harris:p;andy-simpkins:b"
 ],
 [
  "here-tis",
  "Here ’Tis",
  1961,
  "Blue Note",
  "lou-donaldson",
  "dave-bailey:ds;lou-donaldson:as;grant-green:g;baby-face-willette:org"
 ],
 [
  "sunny-side-up",
  "Sunny Side Up",
  1961,
  "Blue Note",
  "lou-donaldson",
  "lou-donaldson:as;al-harewood:ds;laymon-jackson:b;horace-parlan:p;bill-hardman:tp;sjones:b"
 ],
 [
  "gravy-train",
  "Gravy Train",
  1962,
  "Blue Note",
  "lou-donaldson",
  "alec-dorsey:perc;dave-bailey:ds;lou-donaldson:as;herman-foster:p;ben-tucker:b"
 ],
 [
  "signifyin",
  "Signifyin'",
  1963,
  "Argo",
  "lou-donaldson",
  "ben-dixon:perc;lou-donaldson:as;roy-montrell:g;john-patton:org;tommy-turrentine:tp"
 ],
 [
  "good-gracious",
  "Good Gracious!",
  1963,
  "Blue Note",
  "lou-donaldson",
  "ben-dixon:ds;lou-donaldson:as;grant-green:g;john-patton:org"
 ],
 [
  "the-natural-soul",
  "The Natural Soul",
  1963,
  "Blue Note",
  "lou-donaldson",
  "ben-dixon:ds;lou-donaldson:as;grant-green:g;john-patton:org;tommy-turrentine:tp"
 ],
 [
  "possum-head",
  "Possum Head",
  1964,
  "Argo",
  "lou-donaldson",
  "bill-hardman:tp;cleopas-mopedido-morris:perc;ray-crawford:g;ben-dixon:ds, perc;lou-donaldson:as;john-patton:org"
 ],
 [
  "cole-slaw",
  "Cole Slaw",
  1964,
  "Argo",
  "lou-donaldson",
  "ray-barretto:perc;lou-donaldson:as;herman-foster:p;earl-may:b"
 ],
 [
  "musty-rusty",
  "Musty Rusty",
  1965,
  "Argo",
  "lou-donaldson",
  "bill-gardner:org;bill-hardman:tp;ben-dixon:ds;lou-donaldson:as;grant-green:g"
 ],
 [
  "jim-chapin-ensemble-featuring-phil-woods",
  "Jim Chapin Ensemble Featuring Phil Woods",
  1955,
  "Prestige",
  "jim-chapin-ensemble,phil-woods",
  "chuck-andrus:b;billy-byers:tb;jim-chapin:ds;don-stratton:tp;sonny-truitt:p;phil-woods:as"
 ],
 [
  "woodlore",
  "Woodlore",
  1956,
  "Prestige",
  "phil-woods-quartet",
  "teddy-kotick:b;nick-stabulas:ds;john-williams:p;phil-woods:as"
 ],
 [
  "the-jon-eardley-seven",
  "The Jon Eardley Seven",
  1956,
  "Prestige",
  "jon-eardley",
  "jon-eardley:tp;teddy-kotick:b;zoot-sims:ts;nick-stabulas:ds;george-syran:p;phil-woods:as"
 ],
 [
  "four-altos",
  "Four Altos",
  1957,
  "Prestige",
  "phil-woods,gene-quill,sahib-shihab,hal-stein",
  "louis-hayes:ds;tpotter:b;gene-quill:as;sahib-shihab:as;hal-stein:as;mal-waldron:p;phil-woods:as"
 ],
 [
  "phil-and-quill",
  "Phil and Quill",
  1957,
  "RCA Victor",
  "phil-woods,gene-quill",
  "burgher-jones:b;dave-mckenna:p;gene-quill:as;sol-schlinger:bs;shadow-wilson:ds;phil-woods:as"
 ],
 [
  "phil-and-quill-with-prestige",
  "Phil & Quill With Prestige",
  1957,
  "Prestige",
  "phil-woods-quartet,gene-quill",
  "teddy-kotick:b;gene-quill:as;nick-stabulas:ds;george-syran:p;phil-woods:as"
 ],
 [
  "a-night-at-the-five-spot",
  "A Night at the Five Spot",
  1957,
  "Signal",
  "cecil-payne,phil-woods,frank-socolow,wendell-marshall,ataylor,duke-jordan",
  "duke-jordan:p;wendell-marshall:b;cecil-payne:bs;frank-socolow:ts;ataylor:ds;phil-woods:as"
 ],
 [
  "the-new-york-scene",
  "The New York Scene",
  1959,
  "New Jazz",
  "george-wallington,phil-woods,donald-byrd",
  "donald-byrd:tp;teddy-kotick:b;nick-stabulas:ds;george-wallington:p;phil-woods:as"
 ],
 [
  "the-new-jazz-sound-of-show-boat",
  "The New Jazz Sound of Show Boat",
  1960,
  "Columbia",
  "the-guitar-choir,bob-brookmeyer,phil-woods,john-carisi",
  "john-carisi:arr, cond, tp;billy-bauer:g;bob-brookmeyer:tb, arr;howard-collins:g;barry-galbraith:g;milt-hinton:b;osie-johnson:ds;tommy-kay:g;jimmy-raney:g;phil-woods:as;mousey-alexander:ds;allen-hanlon:g;teddy-kotick:b"
 ],
 [
  "rights-of-swing",
  "Rights of Swing",
  1961,
  "Candid",
  "phil-woods",
  "benny-bailey:tp;buddy-catlett:b;tommy-flanagan:p;curtis-fuller:tb;osie-johnson:ds;sahib-shihab:bs;jwatkins:frh;phil-woods:as;willie-dennis:tb;granville-roker:ds"
 ],
 [
  "jazz-mission-to-moscow",
  "Jazz Mission to Moscow",
  1962,
  "Colpix",
  "zoot-sims,phil-woods,bill-crow,willie-dennis,mel-lewis",
  "jerry-dodgion:fl, as, woodwind;phil-woods:cl, as, reeds;al-cohn:arr, cond;gene-allen:bs;eddie-costa:p;bill-crow:b;willie-dennis:tb;mel-lewis:ds;markie-markowitz:tp;jimmy-maxwell:tp;zoot-sims:ts"
 ],
 [
  "sugan",
  "Sugan",
  1965,
  "Status Records",
  "phil-woods,garland",
  "ray-copeland:tp;garland:p;teddy-kotick:b;nick-stabulas:ds;phil-woods:as"
 ],
 [
  "alto-summit",
  "Alto Summit",
  1968,
  "MPS",
  "konitz,pony-poindexter,phil-woods,leo-wright",
  "jon-christensen:ds;palle-danielsson:b;konitz:as;steve-kuhn:p;pony-poindexter:as;phil-woods:as;leo-wright:as"
 ],
 [
  "at-the-frankfurt-jazz-festival",
  "At The Frankfurt Jazz Festival",
  1971,
  "Embryo Records",
  "phil-woods-and-his-european-rhythm-machine",
  "gordon-beck:p;daniel-humair:ds;henri-texier:b;phil-woods:as"
 ],
 [
  "genius-of-modern-music-volume-1",
  "Genius of Modern Music, Volume 1",
  1951,
  "Blue Note",
  "monk",
  "blakey:ds;monk:p;bob-paige:b;sahib-shihab:as;george-taitt:tp;gene-ramey:b;mjackson:vib;john-simmons:b;shadow-wilson:ds;billy-smith:ts;idrees-sulieman:tp;danny-quebec-west:as"
 ],
 [
  "genius-of-modern-music-volume-2",
  "Genius of Modern Music, Volume 2",
  1952,
  "Blue Note",
  "monk",
  "blakey:ds;mjackson:vib;al-mckibbon:b;monk:p;sahib-shihab:as;bob-paige:b;george-taitt:tp;gene-ramey:b;billy-smith:ts;idrees-sulieman:tp;danny-quebec-west:as"
 ],
 [
  "thelonious-monk-trio",
  "Thelonious Monk Trio",
  1953,
  "Prestige",
  "thelonious-monk-trio",
  "blakey:ds;gary-mapp:b;monk:p;roach:ds"
 ],
 [
  "piano-solo",
  "Piano Solo",
  1954,
  "Disques Vogue",
  "monk",
  "monk:p"
 ],
 [
  "thelonious-monk-plays",
  "Thelonious Monk Plays",
  1954,
  "Prestige",
  "monk",
  "blakey:ds;pheath:b;monk:p"
 ],
 [
  "the-unique-thelonious-monk",
  "The Unique Thelonious Monk",
  1956,
  "Riverside",
  "monk",
  "blakey:ds;monk:p;oscar-pettiford:b"
 ],
 [
  "monk",
  "Monk",
  1956,
  "Prestige",
  "monk",
  "blakey:ds;ray-copeland:tp;frank-foster:ts;monk:p;curley-russell:b;pheath:b;willie-jones:ds;rollins:ts;jwatkins:frh"
 ],
 [
  "thelonious-monk-plays-duke-ellington",
  "Thelonious Monk Plays Duke Ellington",
  1956,
  "Riverside",
  "monk",
  "kclarke:ds;monk:p;oscar-pettiford:b"
 ],
 [
  "thelonious-himself",
  "Thelonious Himself",
  1957,
  "Riverside",
  "monk",
  "monk:p;coltrane:ts;wilbur-ware:b"
 ],
 [
  "brilliant-corners",
  "Brilliant Corners",
  1957,
  "Riverside",
  "monk",
  "ernie-henry:as;monk:p;oscar-pettiford:b;roach:ds;rollins:ts;pchambers:b;clark-terry:tp"
 ],
 [
  "art-blakeys-jazz-messengers-with-thelonious-monk",
  "Art Blakey’s Jazz Messengers With Thelonious Monk",
  1958,
  "Atlantic",
  "jm,monk",
  "blakey:ds;jimmy-spanky-debrest:b;johnny-griffin:ts;bill-hardman:tp;monk:p"
 ],
 [
  "thelonious-alone-in-san-francisco",
  "Thelonious Alone in San Francisco",
  1959,
  "Riverside",
  "monk",
  "monk:p"
 ],
 [
  "criss-cross",
  "Criss-Cross",
  1963,
  "Columbia",
  "monk",
  "frankie-dunlop:ds;monk:p;john-ore:b;charlie-rouse:ts"
 ],
 [
  "in-italy",
  "In Italy",
  1963,
  "Riverside",
  "monk",
  "frankie-dunlop:ds;monk:p;john-ore:b;charlie-rouse:ts"
 ],
 [
  "its-monks-time",
  "It’s Monk’s Time",
  1964,
  "Columbia",
  "monk",
  "monk:p;briley:ds;charlie-rouse:ts;butch-warren:b"
 ],
 [
  "piano-solos",
  "Piano Solos",
  1950,
  "Mercury Records",
  "bud-powell",
  "bud-powell:p"
 ],
 [
  "bud-powells-moods",
  "Bud Powell's Moods",
  1954,
  "Mercury Records",
  "bud-powell",
  "bud-powell:p;ray-brown:b;buddy-rich:ds"
 ],
 [
  "the-amazing-bud-powell-volume-2",
  "The Amazing Bud Powell, Volume 2",
  1954,
  "Blue Note",
  "bud-powell",
  "george-duvivier:b;bud-powell:p;ataylor:ds"
 ],
 [
  "bud-powells-moods-2",
  "Bud Powell's Moods",
  1955,
  "Norgran Records",
  "bud-powell",
  "george-duvivier:b;bud-powell:p;ataylor:ds;pheath:b;blakey:ds;lloyd-trotman:b"
 ],
 [
  "bud-the-amazing-bud-powell-volume-3",
  "Bud! The Amazing Bud Powell, Volume 3",
  1957,
  "Blue Note",
  "bud-powell",
  "pchambers:b;bud-powell:p;ataylor:ds;curtis-fuller:tb"
 ],
 [
  "time-waits-the-amazing-bud-powell-volume-4",
  "Time Waits: The Amazing Bud Powell, Volume 4",
  1958,
  "Blue Note",
  "bud-powell",
  "pjjones:ds;sjones:b;bud-powell:p"
 ],
 [
  "the-scene-changes-the-amazing-bud-powell-volume-5",
  "The Scene Changes: The Amazing Bud Powell, Volume 5",
  1958,
  "Blue Note",
  "bud-powell",
  "pchambers:b;bud-powell:p;ataylor:ds"
 ],
 [
  "bouncing-with-bud",
  "Bouncing with Bud",
  1962,
  "Dreyfus Jazz",
  "bud-powell",
  "roy-haynes:ds;tpotter:b;bud-powell:p;ray-brown:b;roach:ds;curley-russell:b;fats-navarro:tp;rollins:ts"
 ],
 [
  "bud-powell-in-paris",
  "Bud Powell in Paris",
  1963,
  "Reprise Records",
  "bud-powell",
  "kansas-fields:ds;bud-powell:p;gilbert-bibi-rovere:b"
 ],
 [
  "dizzy-gillespie-and-the-double-six-of-paris",
  "Dizzy Gillespie & The Double Six of Paris",
  1963,
  "",
  "dizzy-gillespie,les-double-six,bud-powell",
  "kclarke:ds;dizzy-gillespie:tp;michelot:b;bud-powell:p;claudine-barge:vo;jean-claude-briodin:vo;christiane-legrand:vo;eddy-louiss:vo;mimi-perrin:vo;robert-smart:vo;ward-swingle:vo;barron:p;rudy-collins:ds;james-moody:ts;chris-white:b"
 ],
 [
  "hawk-in-germany",
  "Hawk in Germany",
  1972,
  "Black Lion Records",
  "coleman-hawkins,bud-powell",
  "kclarke:ds;oscar-pettiford:b;bud-powell:p;coleman-hawkins:ts"
 ],
 [
  "ups-n-downs",
  "Ups 'n Downs",
  1972,
  "Mainstream Records",
  "bud-powell",
  "bud-powell:p"
 ],
 [
  "a-tribute-to-cannonball",
  "A Tribute to Cannonball",
  1979,
  "Columbia",
  "bud-powell,don-byas",
  "don-byas:ts;kclarke:ds;michelot:b;bud-powell:p;idrees-sulieman:tp"
 ],
 [
  "swingin-with-bud",
  "Swingin' With Bud",
  1982,
  "",
  "bud-powell",
  "george-duvivier:b;bud-powell:p;ataylor:ds"
 ],
 [
  "inner-fires",
  "Inner Fires",
  1982,
  "Elektra Musician",
  "bud-powell",
  "roy-haynes:ds;charles-mingus:b;bud-powell:p"
 ],
 [
  "new-jazz-conceptions",
  "New Jazz Conceptions",
  1957,
  "Riverside",
  "bevans",
  "bevans:p;teddy-kotick:b;paul-motian:ds"
 ],
 [
  "the-ivory-hunters",
  "The Ivory Hunters",
  1959,
  "Blue Note",
  "bob-brookmeyer,bevans",
  "bob-brookmeyer:p;bevans:p;pheath:b;connie-kay:ds"
 ],
 [
  "empathy",
  "Empathy",
  1962,
  "Verve",
  "shelly-manne,bevans,monty-budwig",
  "monty-budwig:b;bevans:p;shelly-manne:ds"
 ],
 [
  "interplay",
  "Interplay",
  1962,
  "Riverside",
  "bevans",
  "bevans:p;jim-hall:g;pheath:b;hubbard:tp;pjjones:ds, perc"
 ],
 [
  "undercurrent",
  "Undercurrent",
  1962,
  "United Artists",
  "bevans,jim-hall",
  "bevans:p;jim-hall:g"
 ],
 [
  "the-gary-mcfarland-orchestra",
  "The Gary McFarland Orchestra",
  1963,
  "Verve",
  "gary-mcfarland-and-his-orchestra,bevans",
  "gary-mcfarland:arr, cond, vib;julien-barber:vln;rdavis:b;bevans:p;allan-goldberg:vln;jim-hall:g;aaron-juvelier:cello;ed-shaughnessy:ds;spencer-sinatra:woodwind;joseph-tekula:cello;phil-woods:cl"
 ],
 [
  "conversations-with-myself",
  "Conversations With Myself",
  1963,
  "Verve",
  "bevans",
  "bevans:p"
 ],
 [
  "trio-64",
  "Trio 64",
  1964,
  "Verve",
  "bevans",
  "bevans:p;paul-motian:ds;gary-peacock:b"
 ],
 [
  "waltz-for-debby",
  "Waltz for Debby",
  1964,
  "Philips",
  "monica-zetterlund,bevans",
  "larry-bunker:ds;bevans:p, arr;chuck-israels:b;monica-zetterlund:vo"
 ],
 [
  "bill-evans-trio-with-symphony-orchestra",
  "Bill Evans Trio With Symphony Orchestra",
  1965,
  "Verve",
  "bill-evans-trio",
  "claus-ogerman:arr, cond;larry-bunker:ds;bevans:p;chuck-israels:b;grady-tate:ds"
 ],
 [
  "a-simple-matter-of-conviction",
  "A Simple Matter of Conviction",
  1966,
  "Verve",
  "bevans",
  "bevans:p;eddie-gomez:b;shelly-manne:ds"
 ],
 [
  "intermodulation",
  "Intermodulation",
  1966,
  "Verve",
  "bevans,jim-hall",
  "bevans:p;jim-hall:g"
 ],
 [
  "further-conversations-with-myself",
  "Further Conversations With Myself",
  1967,
  "Verve",
  "bevans",
  "bevans:p"
 ],
 [
  "at-the-montreux-jazz-festival",
  "At the Montreux Jazz Festival",
  1968,
  "Verve",
  "bill-evans-trio",
  "dejohnette:ds;bevans:p;eddie-gomez:b"
 ],
 [
  "alone",
  "Alone",
  1969,
  "Verve",
  "bevans",
  "bevans:p;zawinul:key"
 ],
 [
  "takin-off",
  "Takin’ Off",
  1962,
  "Blue Note",
  "hancock",
  "dexter-gordon:ts;hancock:p;higgins:ds;hubbard:tp, flh;butch-warren:b"
 ],
 [
  "my-point-of-view",
  "My Point of View",
  1963,
  "Blue Note",
  "hancock",
  "donald-byrd:tp;grant-green:g;hancock:p;chuck-israels:b;mobley:ts;grachan-moncur-iii:tb;tony:ds"
 ],
 [
  "empyrean-isles",
  "Empyrean Isles",
  1964,
  "Blue Note",
  "hancock",
  "rcarter:b;hancock:p;hubbard:tp;tony:ds"
 ],
 [
  "inventions-and-dimensions",
  "Inventions & Dimensions",
  1964,
  "Blue Note",
  "hancock",
  "willie-bobo:ds, perc;pchambers:b;hancock:p;osvaldo-martinez:perc"
 ],
 [
  "speak-like-a-child",
  "Speak Like a Child",
  1968,
  "Blue Note",
  "hancock",
  "rcarter:b;jerry-dodgion:fl;hancock:p;thad-jones:flh;peter-phillips:tb;mickey-roker:ds"
 ],
 [
  "fat-albert-rotunda",
  "Fat Albert Rotunda",
  1969,
  "Warner Bros. Records",
  "hancock",
  "hancock:arr, cond, p;ray-alonge:frh;billy-butler:g;arthur-clarke:bs;johnny-coles:flh, tp;george-devens:perc;farrell:sax;eric-gale:g;jhenderson:ts;jerry-jemmott:b;joe-newman:tp;benny-powell:tb;bernard-pretty-purdie:ds;ernie-royal:tp;albert-tootie-heath:ds;buster-williams:b"
 ],
 [
  "the-prisoner",
  "The Prisoner",
  1969,
  "",
  "hancock",
  "garnett-brown:tb;johnny-coles:flh;hancock:p, ep;albert-tootie-heath:ds;jhenderson:fl, ts, woodwind;hubert-laws:fl;jerome-richardson:bcl, fl;tony-studd:tb;buster-williams:b;jack-jeffers:tb;romeo-penque:bcl"
 ],
 [
  "mwandishi",
  "Mwandishi",
  1971,
  "Warner Bros. Records",
  "hancock",
  "hancock:arr, ep;ehenderson:flh, tp;maupin:fl, bcl;julian-priester:tb;buster-williams:b"
 ],
 [
  "crossings",
  "Crossings",
  1972,
  "Warner Bros. Records",
  "hancock",
  "hancock:p, perc, mellotron;ehenderson:flh, tp, perc;maupin:fl, ss, perc;julian-priester:tb, perc;buster-williams:b, perc"
 ],
 [
  "sextant",
  "Sextant",
  1973,
  "CBS",
  "hancock",
  "buck-clarke:perc;patrick-gleeson:key;hancock:key, p, ep, handclaps, mellotron;bhart:ds;ehenderson:flh, tp;maupin:bcl, fl, ss, cabasa, kazoo;julian-priester:tb, perc;buster-williams:b"
 ],
 [
  "in-concert-volume-two",
  "In Concert, Volume Two",
  1974,
  "CTI",
  "hancock,hubbard,stanley-turrentine,rcarter,dejohnette,eric-gale",
  "rcarter:b;dejohnette:ds;eric-gale:g;hancock:p;hubbard:tp;stanley-turrentine:ts"
 ],
 [
  "thrust",
  "Thrust",
  1974,
  "CBS",
  "hancock",
  "mike-clark:ds;hancock:key, ep;pjackson:b;maupin:bcl, fl, ss, ts;bill-summers:perc"
 ],
 [
  "dedication",
  "Dedication",
  1974,
  "CBS/Sony",
  "hancock",
  "hancock:key, p, ep, strings"
 ],
 [
  "inception",
  "Inception",
  1962,
  "Impulse!",
  "tyner",
  "art-davis:b;elvin:ds;tyner:p"
 ],
 [
  "nights-of-ballads-and-blues",
  "Nights of Ballads & Blues",
  1963,
  "Impulse!",
  "tyner",
  "steve-davis:b;lex-humphries:ds;tyner:p"
 ],
 [
  "today-and-tomorrow",
  "Today and Tomorrow",
  1964,
  "Impulse!",
  "tyner",
  "john-gilmore:ts;elvin:ds;thad-jones:tp;frank-strozier:as;tyner:p;butch-warren:b;garrison:b;albert-tootie-heath:ds"
 ],
 [
  "live-at-newport",
  "Live at Newport",
  1964,
  "Impulse!",
  "tyner",
  "cranshaw:b;mickey-roker:ds;tyner:p;charlie-mariano:as;clark-terry:tp"
 ],
 [
  "mccoy-tyner-plays-ellington",
  "McCoy Tyner Plays Ellington",
  1965,
  "Impulse!",
  "tyner",
  "garrison:b;elvin:ds;johnny-pacheco:perc;willie-rodriguez:perc;tyner:p"
 ],
 [
  "time-for-tyner",
  "Time for Tyner",
  1968,
  "Blue Note",
  "tyner",
  "hutcherson:vib;hlewis:b;tyner:p;waits:ds"
 ],
 [
  "tender-moments",
  "Tender Moments",
  1968,
  "Blue Note",
  "tyner",
  "jchambers:ds;howard-johnson:tuba;hlewis:b;maupin:ts;morgan:tp;robert-northern:frh;julian-priester:tb;spaulding:woodwind;tyner:p"
 ],
 [
  "sahara",
  "Sahara",
  1972,
  "Milestone",
  "tyner",
  "sfortune:ss, fl, as, woodwind;calvin-hill:b, perc, reeds;alphonse-mouzon:ds, tp, perc, reeds;tyner:p, fl, perc, koto"
 ],
 [
  "song-for-my-lady",
  "Song for My Lady",
  1972,
  "Milestone",
  "tyner",
  "tyner:p, perc;sfortune:sax, woodwind;calvin-hill:b;alphonse-mouzon:ds;mtume:perc;tolliver:flh;michael-white:vln"
 ],
 [
  "echoes-of-a-friend",
  "Echoes of a Friend",
  1972,
  "Victor",
  "tyner",
  "tyner:p"
 ],
 [
  "song-of-the-new-world",
  "Song of the New World",
  1973,
  "Milestone",
  "tyner",
  "jbooth:b;cecil-bridgewater:tp;garnett-brown:tb;jon-faddis:tp;sfortune:fl, woodwind;dick-griffin:tb;virgil-jones:tp;hubert-laws:fl;alphonse-mouzon:ds;willie-ruff:frh;sonny-morgan:perc;bob-stewart:tuba;tyner:p;william-warnick-iii:frh;jwatkins:frh;kiane-zawadi:euphonium;william-s-fischer:cond;sanford-allen:vln;julien-barber:vln;john-blair:vln;alfred-brown:vln;selwart-clarke:vln;winston-collymore:vln;noel-dacosta:vln;marie-hence:vln;ronald-lipscomb:cello;kermit-moore:cello;harry-smyles:oboe"
 ],
 [
  "enlightenment",
  "Enlightenment",
  1973,
  "Milestone",
  "tyner",
  "jbooth:b;azar-lawrence:sax;alphonse-mouzon:ds;tyner:p"
 ],
 [
  "now-he-sings-now-he-sobs",
  "Now He Sings, Now He Sobs",
  1968,
  "Solid State Records",
  "corea",
  "corea:p;roy-haynes:ds;vitous:b"
 ],
 [
  "tones-for-joans-bones",
  "Tones for Joan's Bones",
  1968,
  "Vortex Records",
  "corea",
  "jchambers:ds;corea:p;farrell:woodwind;wshaw:tp;steve-swallow:b"
 ],
 [
  "is",
  "Is",
  1969,
  "Solid State Records",
  "corea",
  "horace-arnold:ds;corea:p;dejohnette:ds;holland:b;hubert-laws:fl;maupin:ts;wshaw:tp"
 ],
 [
  "a-r-c",
  "A.R.C.",
  1971,
  "ECM Records",
  "corea,holland,barry-altschul",
  "barry-altschul:perc;corea:p;holland:b"
 ],
 [
  "piano-improvisations-volume-1",
  "Piano Improvisations, Volume 1",
  1971,
  "ECM Records",
  "corea",
  "corea:p"
 ],
 [
  "the-song-of-singing",
  "The Song of Singing",
  1971,
  "Blue Note",
  "corea",
  "barry-altschul:ds;corea:p;holland:b"
 ],
 [
  "piano-improvisations-volume-2",
  "Piano Improvisations, Volume 2",
  1971,
  "ECM Records",
  "corea",
  "corea:p"
 ],
 [
  "sundance",
  "Sundance",
  1972,
  "MCR Productions",
  "corea",
  "horace-arnold:ds;corea:p;dejohnette:ds;holland:b;hubert-laws:fl, woodwind;maupin:ts;wshaw:tp"
 ],
 [
  "hymn-of-the-seventh-galaxy",
  "Hymn of the Seventh Galaxy",
  1973,
  "Polydor",
  "rtf,corea",
  "corea:org, p, ep, arr, perc, harpsichord;sclarke:b, arr;bill-connors:g;lwhite:ds, perc"
 ],
 [
  "crystal-silence",
  "Crystal Silence",
  1973,
  "ECM Records",
  "gary-burton,corea",
  "gary-burton:vib;corea:p"
 ],
 [
  "inner-space",
  "Inner Space",
  1973,
  "Atlantic",
  "corea",
  "rcarter:b;corea:p;hubert-laws:fl;grady-tate:ds"
 ],
 [
  "where-have-i-known-you-before",
  "Where Have I Known You Before",
  1974,
  "Polydor",
  "rtf,corea",
  "sclarke:org, b, chimes, bell tree;corea:key, org, p, ep, perc;al-di-meola:g;lwhite:ds, perc"
 ],
 [
  "no-mystery",
  "No Mystery",
  1975,
  "Polydor",
  "rtf,corea",
  "sclarke:b, key, org, vo;corea:key, org, p, vib, ep, vo, snare drum;al-di-meola:g;lwhite:ds, perc"
 ],
 [
  "restoration-ruin",
  "Restoration Ruin",
  1968,
  "Vortex Records",
  "jarrett",
  "jarrett:g, p, b, org, ss, ds, vo, perc, recorder, harmonica, other instruments"
 ],
 [
  "life-between-the-exit-signs",
  "Life Between the Exit Signs",
  1968,
  "Vortex Records",
  "jarrett",
  "charlie-haden:b;jarrett:p;paul-motian:ds"
 ],
 [
  "gary-burton-and-keith-jarrett",
  "Gary Burton & Keith Jarrett",
  1971,
  "Atlantic",
  "gary-burton,jarrett",
  "sam-brown:g;gary-burton:vib;bill-goodwin:ds;jarrett:p;steve-swallow:b"
 ],
 [
  "the-mourning-of-a-star",
  "The Mourning of a Star",
  1971,
  "Atlantic",
  "jarrett",
  "charlie-haden:b;paul-motian:ds, perc;jarrett:p, perc"
 ],
 [
  "birth",
  "Birth",
  1972,
  "Atlantic",
  "jarrett",
  "charlie-haden:b;jarrett:p, ss, ds, banjo;paul-motian:ds, perc;dewey-redman:ts, cl, ss, vo, perc, bell, suona"
 ],
 [
  "fort-yawuh",
  "Fort Yawuh",
  1973,
  "Impulse!",
  "jarrett",
  "charlie-haden:b;jarrett:p, ss, perc;danny-johnson:perc;paul-motian:ds, perc;dewey-redman:ts, cl, perc, musette de cour"
 ],
 [
  "solo-concerts-bremen-lausanne",
  "Solo Concerts: Bremen/Lausanne",
  1973,
  "ECM Records",
  "jarrett",
  "jarrett:p"
 ],
 [
  "treasure-island",
  "Treasure Island",
  1974,
  "Impulse!",
  "jarrett",
  "guilherme-franco:b, perc;charlie-haden:b;jarrett:p, ss, perc;danny-johnson:perc;paul-motian:ds, perc;dewey-redman:ts, perc;sam-brown:g"
 ],
 [
  "in-the-light",
  "In the Light",
  1974,
  "ECM Records",
  "jarrett",
  "jarrett:p, perc"
 ],
 [
  "death-and-the-flower",
  "Death and the Flower",
  1975,
  "Impulse!",
  "jarrett",
  "guilherme-franco:perc;charlie-haden:b;jarrett:fl, p, ss, perc;paul-motian:ds, perc;dewey-redman:ts, perc, musette de cour"
 ],
 [
  "el-juicio-the-judgement",
  "El Juicio (The Judgement)",
  1975,
  "Atlantic",
  "jarrett",
  "charlie-haden:b, perc, steelpan;paul-motian:ds, perc, steelpan;jarrett:perc, steelpan;dewey-redman:perc, steelpan"
 ],
 [
  "backhand",
  "Backhand",
  1975,
  "MCA Records",
  "jarrett",
  "guilherme-franco:perc;charlie-haden:b;jarrett:fl, p, ss, perc;paul-motian:ds, perc;dewey-redman:ts, perc, musette de cour"
 ],
 [
  "luminessence",
  "Luminessence",
  1975,
  "ECM Records",
  "jarrett,jan-garbarek",
  "mladen-gutesha:cond;jan-garbarek:sax, ss"
 ],
 [
  "the-koln-concert",
  "The Köln Concert",
  1975,
  "ECM Records",
  "jarrett",
  "jarrett:p"
 ],
 [
  "horace-silver-and-the-jazz-messengers",
  "Horace Silver and the Jazz Messengers",
  1955,
  "Blue Note",
  "hsilver,jm",
  "blakey:ds;kenny-dorham:tp;mobley:ts;hsilver:p;doug-watkins:b"
 ],
 [
  "horace-silver-trio",
  "Horace Silver Trio",
  1956,
  "Blue Note",
  "hsilver",
  "blakey:ds;gene-ramey:b;hsilver:p;curley-russell:b;louis-sabu-martinez:vo, perc;pheath:b"
 ],
 [
  "in-pursuit-of-the-27th-man",
  "In Pursuit of the 27th Man",
  1973,
  "Blue Note",
  "hsilver",
  "michael-brecker:ts;randy-brecker:tp, flh;cranshaw:b;mickey-roker:ds;hsilver:p;david-friedman:vib"
 ],
 [
  "silver-n-brass",
  "Silver 'n Brass",
  1975,
  "Blue Note",
  "hsilver",
  "wade-marcus:arr;bberg:ts;brashear:brass;bobby-bryant:brass;buddy-collette:woodwind;cranshaw:b;vincent-derosa:frh;tom-harrell:tp;bernard-pretty-purdie:ds;jerome-richardson:woodwind;frank-rosolino:tb;hsilver:p;maurice-spears:tb;rcarter:b;afoster:ds"
 ],
 [
  "silver-n-wood",
  "Silver 'N Wood",
  1976,
  "Blue Note",
  "hsilver",
  "hsilver:p, arr;bberg:ts;garnett-brown:tb;rcarter:b;buddy-collette:fl;afoster:ds;william-green:fl, bass saxophone;tom-harrell:tp;fred-jackson-jr:fl;lanny-morgan:as;jack-nimitz:bs, fl;jerome-richardson:ss;wade-marcus:arr;frank-rosolino:tb"
 ],
 [
  "silvern-percussion",
  "Silver'n Percussion",
  1978,
  "Blue Note",
  "hsilver",
  "rob-barnes:vo;bobby-clay:vo;fred-gripper:vo;fred-hardy:vo;peter-oliver-norman:vo;lee-c-thomas:vo;hsilver:arr, p;ladji-camara:perc;rcarter:b;afoster:ds;tom-harrell:brass;babatunde-olatunji:perc;larry-schneider:ts;omar-clay:perc"
 ],
 [
  "its-got-to-be-funky",
  "It's Got to Be Funky",
  1993,
  "Columbia",
  "hsilver",
  "wade-marcus:arr;hsilver:arr, p;rcarter:b;afoster:ds;bberg:ts;brashear:brass;bobby-bryant:brass;buddy-collette:woodwind;vincent-derosa:frh;tom-harrell:tp;jerome-richardson:woodwind;frank-rosolino:tb;maurice-spears:tb;cranshaw:b;bernard-pretty-purdie:ds"
 ],
 [
  "re-entry",
  "Re-Entry",
  1996,
  "32 Jazz",
  "hsilver",
  "jhenderson:ts;roger-humphries:perc;carmell-jones:tp;larry-ridley:b;hsilver:p;wshaw:tp"
 ],
 [
  "the-hardbop-grandpop",
  "The Hardbop Grandpop",
  1996,
  "Impulse!",
  "hsilver",
  "michael-brecker:ts;rcarter:b;ronnie-cuber:bs;lewis-nash:ds;claudio-roditi:flh, tp;hsilver:p;steve-turre:tb"
 ],
 [
  "a-prescription-for-the-blues",
  "A Prescription for the Blues",
  1997,
  "Impulse!",
  "hsilver",
  "hsilver:arr, p;michael-brecker:ts;randy-brecker:tp;rcarter:b;louis-hayes:ds"
 ],
 [
  "the-baghdad-blues-1959",
  "The Baghdad Blues - 1959",
  1999,
  "Giants of Jazz",
  "hsilver",
  "junior-cook:ts;louis-hayes:ds;blue-mitchell:tp;hsilver:p;gene-taylor:b"
 ],
 [
  "jazz-has-a-sense-of-humor",
  "Jazz... Has... A Sense of Humor",
  1999,
  "Verve",
  "hsilver",
  "hsilver:arr, p;jimmy-greene:sax;willie-jones-iii:ds;ryan-kisor:tp;john-webber:b"
 ],
 [
  "paris-blues",
  "Paris Blues",
  2002,
  "Pablo",
  "hsilver",
  "roy-brooks:perc;junior-cook:ts;blue-mitchell:tp;hsilver:p;gene-taylor:b"
 ],
 [
  "live-at-newport-58",
  "Live at Newport '58",
  2008,
  "Blue Note",
  "hsilver",
  "junior-cook:ts;louis-hayes:ds;hsilver:p;louis-smith:tp;gene-taylor:b"
 ],
 [
  "beethoven-violin-concerto-mozart-violin-concerto-no-4-horace-silver-creepin-in",
  "Beethoven: Violin Concerto / Mozart: Violin Concerto no. 4 / Horace Silver: Creepin' In",
  2008,
  "EMI Classics",
  "ludwig-van-beethoven,wolfgang-amadeus-mozart,hsilver,nigel-kennedy",
  "nigel-kennedy:vln, cond, arr;michal-baranski:b"
 ],
 [
  "red-garlands-piano",
  "Red Garland’s Piano",
  1957,
  "Prestige",
  "garland",
  "pchambers:b;garland:p;ataylor:ds"
 ],
 [
  "red-in-blues-ville",
  "Red in Blues-Ville",
  1959,
  "Prestige",
  "garland",
  "garland:p;sjones:b;ataylor:ds"
 ],
 [
  "at-the-prelude",
  "At the Prelude",
  1959,
  "Prestige",
  "garland",
  "garland:p;jimmy-rowser:b;charles-specs-wright:ds"
 ],
 [
  "when-there-are-grey-skies",
  "When There Are Grey Skies",
  1962,
  "Prestige",
  "garland",
  "garland:p;wendell-marshall:b;charlie-persip:ds"
 ],
 [
  "curtis-fuller-with-red-garland",
  "Curtis Fuller With Red Garland",
  1962,
  "New Jazz",
  "curtis-fuller,garland",
  "pchambers:b;curtis-fuller:tb;garland:p;louis-hayes:ds;sonny-red:as"
 ],
 [
  "the-nearness-of-you",
  "The Nearness of You",
  1962,
  "Jazzland",
  "garland",
  "frank-gant:ds;garland:p;larry-ridley:b"
 ],
 [
  "cant-see-for-lookin",
  "Can’t See for Lookin’",
  1963,
  "Prestige",
  "garland",
  "pchambers:b;garland:p;ataylor:ds"
 ],
 [
  "soul-burnin",
  "Soul Burnin'",
  1964,
  "Prestige",
  "garland",
  "garland:p;john-peck-morrison:b;oliver-nelson:sax;charlie-persip:ds;richard-williams:tp;sjones:b;ataylor:ds"
 ],
 [
  "red-garland-revisited",
  "Red Garland Revisited!",
  1969,
  "Prestige",
  "garland",
  "pchambers:b;garland:p;ataylor:ds;kenny-burrell:g"
 ],
 [
  "the-p-c-blues",
  "The P.C. Blues",
  1970,
  "Prestige",
  "garland",
  "pchambers:b;garland:p;pjjones:ds;ataylor:ds"
 ],
 [
  "red-alert",
  "Red Alert",
  1978,
  "Galaxy",
  "garland",
  "nat-adderley:tp;fbutler:ds;rcarter:b;garland:p;harold-land:ts;ira-sullivan:ts"
 ],
 [
  "crossings-2",
  "Crossings",
  1978,
  "Victor",
  "red-garland-trio",
  "rcarter:b;garland:p;pjjones:ds"
 ],
 [
  "i-left-my-heart",
  "I Left My Heart...",
  1978,
  "Muse Records",
  "garland",
  "chris-amberger:b;garland:p;eddie-moore:perc;leo-wright:as"
 ],
 [
  "at-the-prelude-volume-1",
  "At the Prelude, Volume 1",
  1994,
  "Prestige",
  "garland",
  "garland:p;jimmy-rowser:b;charles-specs-wright:ds"
 ],
 [
  "rediscovered-masters-volume-1",
  "Rediscovered Masters, Volume 1",
  1995,
  "Original Jazz Classics",
  "garland",
  "ray-barretto:perc;pchambers:b;garland:p;ataylor:ds"
 ],
 [
  "new-faces-new-sounds-2",
  "New Faces - New Sounds",
  1953,
  "Blue Note",
  "wkelly",
  "oscar-pettiford:b;franklin-skeete:b;lee-abrams:ds;wkelly:p"
 ],
 [
  "autumn-leaves",
  "Autumn Leaves",
  1959,
  "",
  "wkelly",
  "cobb:ds;sjones:b;wkelly:p;pchambers:b"
 ],
 [
  "kelly-blue",
  "Kelly Blue",
  1959,
  "Riverside",
  "wkelly",
  "nat-adderley:tp;pchambers:b;cobb:ds;golson:ts;bobby-jaspar:fl;wkelly:p"
 ],
 [
  "the-thumper",
  "The Thumper",
  1960,
  "Riverside",
  "jimmy-heath",
  "nat-adderley:tp;pchambers:b;curtis-fuller:tb;albert-tootie-heath:ds;jimmy-heath:ts;wkelly:p"
 ],
 [
  "kelly-great",
  "Kelly Great",
  1960,
  "Vee-Jay Records",
  "wkelly",
  "pchambers:b;pjjones:ds;wkelly:p;morgan:tp;shorter:ts"
 ],
 [
  "kelly-at-midnite",
  "Kelly At Midnite",
  1960,
  "Vee-Jay Records",
  "wkelly",
  "pchambers:b;pjjones:ds;wkelly:p;cobb:ds"
 ],
 [
  "wynton-kelly",
  "Wynton Kelly!",
  1961,
  "Vee-Jay Records",
  "wkelly",
  "cobb:ds;sjones:b;wkelly:p;pchambers:b"
 ],
 [
  "on-the-trail",
  "On the Trail",
  1964,
  "Riverside",
  "jimmy-heath,kenny-burrell,wkelly",
  "kenny-burrell:g;pchambers:b;albert-tootie-heath:ds;jimmy-heath:ts;wkelly:p"
 ],
 [
  "blues-on-purpose",
  "Blues on Purpose",
  1965,
  "Xanadu Records",
  "wkelly",
  "pchambers:b;cobb:ds;wkelly:p"
 ],
 [
  "full-view",
  "Full View",
  1967,
  "",
  "wkelly",
  "cobb:ds;wkelly:p;ron-mcclure:b"
 ],
 [
  "someday-my-prince-will-come",
  "Someday My Prince Will Come",
  1977,
  "Vee-Jay International",
  "wkelly",
  "pchambers:b;cobb:ds;wkelly:p;sjones:b;pjjones:ds"
 ],
 [
  "last-trio-session",
  "Last Trio Session",
  1988,
  "Delmark Records",
  "wkelly",
  "pchambers:b;cobb:ds;wkelly:p"
 ],
 [
  "piano",
  "Piano",
  1989,
  "Riverside",
  "wkelly",
  "kenny-burrell:g;pchambers:b;pjjones:ds;wkelly:p"
 ],
 [
  "interpretations",
  "Interpretations",
  2002,
  "SUBSTANCE",
  "wkelly,mobley",
  "cobb:ds;wkelly:p;cecil-mcbee:b;mobley:ts"
 ],
 [
  "featuring-wynton-kelly",
  "Featuring Wynton Kelly",
  2009,
  "",
  "sonny-criss-quartet,wkelly",
  "cranshaw:b;sonny-criss:as;ole-hansen:tb;wkelly:p;walter-perkins:ds"
 ],
 [
  "jazzmen-detroit",
  "Jazzmen: Detroit",
  1956,
  "London Savoy Records",
  "kenny-burrell,tommy-flanagan,pepper-adams,pchambers,kclarke",
  "pepper-adams:bs;kenny-burrell:g;pchambers:b;kclarke:ds;tommy-flanagan:p"
 ],
 [
  "jazz-its-magic",
  "Jazz...It's Magic!",
  1958,
  "Regent Records",
  "curtis-fuller,sonny-red,tommy-flanagan,george-tucker,louis-hayes",
  "tommy-flanagan:p;curtis-fuller:tb;louis-hayes:ds;sonny-red:as;george-tucker:b"
 ],
 [
  "overseas",
  "Overseas",
  1958,
  "Prestige",
  "tommy-flanagan-trio",
  "tommy-flanagan:p;elvin:ds;wilbur-little:b"
 ],
 [
  "trio-and-sextet",
  "Trio & Sextet",
  1973,
  "Onyx Records",
  "tommy-flanagan",
  "dave-bailey:ds;kenny-dorham:tp;tommy-flanagan:p;curtis-fuller:tb;frank-haynes:ts;ben-tucker:b"
 ],
 [
  "the-tokyo-recital",
  "The Tokyo Recital",
  1975,
  "Pablo",
  "tommy-flanagan",
  "keter-betts:b;bobby-durham:ds;tommy-flanagan:p"
 ],
 [
  "positive-intensity",
  "Positive Intensity",
  1976,
  "",
  "tommy-flanagan",
  "rcarter:b;tommy-flanagan:p;roy-haynes:ds"
 ],
 [
  "eclypso",
  "Eclypso",
  1977,
  "enja",
  "tommy-flanagan-trio",
  "tommy-flanagan:p;elvin:ds;george-mraz:b"
 ],
 [
  "ballads-and-blues",
  "Ballads & Blues",
  1978,
  "enja",
  "tommy-flanagan",
  "tommy-flanagan:p;george-mraz:b"
 ],
 [
  "something-borrowed-something-blue",
  "Something Borrowed, Something Blue",
  1978,
  "Galaxy",
  "tommy-flanagan",
  "keter-betts:b;tommy-flanagan:p, ep;jimmie-smith:ds"
 ],
 [
  "lonely-town",
  "Lonely Town",
  1979,
  "Blue Note",
  "tommy-flanagan",
  "joe-benjamin:b;tommy-flanagan:p;elvin:ds"
 ],
 [
  "together-3",
  "Together",
  1979,
  "DENON",
  "tommy-flanagan,barron",
  "barron:p;tommy-flanagan:p"
 ],
 [
  "three-for-all",
  "Three for All",
  1981,
  "enja",
  "phil-woods,tommy-flanagan,red-mitchell",
  "tommy-flanagan:p;red-mitchell:b;phil-woods:as, cl"
 ],
 [
  "the-magnificent-tommy-flanagan",
  "The Magnificent Tommy Flanagan",
  1981,
  "Progressive Records",
  "tommy-flanagan",
  "tommy-flanagan:p;afoster:ds;george-mraz:b"
 ],
 [
  "giant-steps-in-memory-of-john-coltrane",
  "Giant Steps (In Memory of John Coltrane)",
  1982,
  "enja",
  "tommy-flanagan",
  "tommy-flanagan:p;afoster:ds;george-mraz:b"
 ],
 [
  "im-all-smiles",
  "I’m All Smiles",
  1984,
  "MPS",
  "hjones,tommy-flanagan",
  "tommy-flanagan:p;hjones:p"
 ],
 [
  "plays-pretty",
  "Plays Pretty",
  1952,
  "Mercury Records",
  "oscar-peterson",
  "irving-ashby:g;ray-brown:b;oscar-peterson:p"
 ],
 [
  "oscar-peterson-plays-george-gershwin",
  "Oscar Peterson Plays George Gershwin",
  1953,
  "Clef Records",
  "oscar-peterson",
  "ray-brown:b;barney-kessel:g;oscar-peterson:p"
 ],
 [
  "oscar-peterson-plays-cole-porter",
  "Oscar Peterson Plays Cole Porter",
  1953,
  "Clef Records",
  "oscar-peterson",
  "ray-brown:b;barney-kessel:g;oscar-peterson:p;alvin-stoller:ds"
 ],
 [
  "oscar-peterson-plays-duke-ellington",
  "Oscar Peterson Plays Duke Ellington",
  1953,
  "Mercury Records",
  "oscar-peterson",
  "ray-brown:b;barney-kessel:g;oscar-peterson:p"
 ],
 [
  "recital-by-oscar-peterson",
  "Recital by Oscar Peterson",
  1954,
  "Clef Records",
  "oscar-peterson",
  "ray-brown:b;herb-ellis:g;barney-kessel:g;oscar-peterson:p;louie-bellson:ds"
 ],
 [
  "oscar-peterson-plays-jimmy-mchugh",
  "Oscar Peterson Plays Jimmy McHugh",
  1955,
  "Clef Records",
  "oscar-peterson",
  "ray-brown:b;herb-ellis:g;oscar-peterson:p"
 ],
 [
  "tenderly",
  "Tenderly",
  1956,
  "Verve",
  "oscar-peterson",
  "ray-brown:b;oscar-peterson:p"
 ],
 [
  "oscar-peterson-plays-count-basie",
  "Oscar Peterson Plays Count Basie",
  1956,
  "Columbia",
  "oscar-peterson",
  "ray-brown:b;herb-ellis:g;oscar-peterson:p;buddy-rich:ds"
 ],
 [
  "soft-sands",
  "Soft Sands",
  1957,
  "Verve",
  "oscar-peterson",
  "buddy-bregman:cond;oscar-peterson:p, vo"
 ],
 [
  "an-evening-with-oscar-peterson",
  "An Evening With Oscar Peterson",
  1957,
  "Clef Records",
  "oscar-peterson",
  "oscar-peterson:p"
 ],
 [
  "oscar-peterson-plays-the-duke-ellington-song-book",
  "Oscar Peterson Plays the Duke Ellington Song Book",
  1959,
  "Verve",
  "oscar-peterson",
  "ray-brown:b;oscar-peterson:p;ed-thigpen:ds"
 ],
 [
  "oscar-peterson-plays-porgy-and-bess",
  "Oscar Peterson Plays Porgy & Bess",
  1959,
  "Verve",
  "oscar-peterson",
  "ray-brown:b;oscar-peterson:p;ed-thigpen:ds"
 ],
 [
  "oscar-peterson-plays-the-jerome-kern-songbook",
  "Oscar Peterson Plays the Jerome Kern Songbook",
  1959,
  "Verve",
  "oscar-peterson",
  "ray-brown:b;oscar-peterson:p;ed-thigpen:ds"
 ],
 [
  "oscar-peterson-plays-the-harold-arlen-song-book",
  "Oscar Peterson Plays the Harold Arlen Song Book",
  1959,
  "Verve",
  "oscar-peterson",
  "ray-brown:b;oscar-peterson:p;ed-thigpen:ds"
 ],
 [
  "oscar-peterson-plays-the-cole-porter-songbook",
  "Oscar Peterson Plays the Cole Porter Songbook",
  1959,
  "Verve",
  "oscar-peterson",
  "ray-brown:b;oscar-peterson:p;ed-thigpen:ds"
 ],
 [
  "chamber-music-of-the-new-jazz",
  "Chamber Music of the New Jazz",
  1955,
  "Parrot",
  "ahmad-jamal",
  "ray-crawford:g;israel-crosby:b;ahmad-jamal:p"
 ],
 [
  "portfolio-of-ahmad-jamal",
  "Portfolio of Ahmad Jamal",
  1959,
  "Argo",
  "ahmad-jamal",
  "israel-crosby:b;vernell-fournier:ds;ahmad-jamal:p"
 ],
 [
  "jamal-at-the-penthouse",
  "Jamal at the Penthouse",
  1959,
  "Argo",
  "ahmad-jamal",
  "israel-crosby:b;vernell-fournier:ds;ahmad-jamal:p"
 ],
 [
  "the-piano-scene-of-ahmad-jamal",
  "The Piano Scene of Ahmad Jamal",
  1959,
  "Epic",
  "ahmad-jamal",
  "eddie-calhoun:b;israel-crosby:b;ray-crawford:g;ahmad-jamal:p"
 ],
 [
  "happy-moods",
  "Happy Moods",
  1960,
  "Argo",
  "ahmad-jamal",
  "israel-crosby:b;vernell-fournier:ds;ahmad-jamal:p"
 ],
 [
  "ahmad-jamal-at-the-blackhawk",
  "Ahmad Jamal at the Blackhawk",
  1961,
  "",
  "ahmad-jamal",
  "israel-crosby:b;vernell-fournier:ds;ahmad-jamal:p"
 ],
 [
  "macanudo",
  "Macanudo",
  1962,
  "Argo",
  "ahmad-jamal",
  "richard-evans:cond, arr;george-duvivier:b;osie-johnson:ds"
 ],
 [
  "all-of-you",
  "All of You",
  1962,
  "Argo",
  "ahmad-jamal",
  "israel-crosby:b;vernell-fournier:ds;ahmad-jamal:p"
 ],
 [
  "naked-city-theme",
  "Naked City Theme",
  1964,
  "Chess",
  "ahmad-jamal",
  "ahmad-jamal:p;chuck-lampkin:ds;jamil-nasser:b"
 ],
 [
  "rhapsody",
  "Rhapsody",
  1965,
  "Cadet Records",
  "ahmad-jamal",
  "joe-kennedy:arr;unknown:strings;vernell-fournier:ds;ahmad-jamal:p;jamil-nasser:b"
 ],
 [
  "extensions-2",
  "Extensions",
  1965,
  "Argo",
  "ahmad-jamal",
  "vernell-fournier:ds;ahmad-jamal:p;jamil-nasser:b"
 ],
 [
  "the-roar-of-the-greasepaint-the-smell-of-the-crowd",
  "The Roar of the Greasepaint - The Smell of the Crowd",
  1965,
  "Argo",
  "ahmad-jamal",
  "ahmad-jamal:p;chuck-lampkin:ds;jamil-nasser:b"
 ],
 [
  "heat-wave",
  "Heat Wave",
  1966,
  "Cadet Records",
  "ahmad-jamal",
  "frank-gant:ds;ahmad-jamal:p;jamil-nasser:b"
 ],
 [
  "cry-young",
  "Cry Young",
  1967,
  "Cadet Records",
  "ahmad-jamal",
  "ahmad-jamal:arr, p;frank-gant:ds;jamil-nasser:b"
 ],
 [
  "the-bright-the-blue-and-the-beautiful",
  "The Bright, the Blue and the Beautiful",
  1968,
  "Cadet Records",
  "ahmad-jamal",
  "frank-grant:ds;ahmad-jamal:p;jamil-nasser:b"
 ],
 [
  "the-world-of-cecil-taylor",
  "The World of Cecil Taylor",
  1960,
  "Candid",
  "cecil-taylor",
  "denis-charles:ds;buell-neidlinger:b;archie-shepp:ts;cecil-taylor:p"
 ],
 [
  "live-at-the-cafe-montmartre",
  "Live at the Cafe Montmartre",
  1963,
  "Debut",
  "cecil-taylor",
  "jimmy-lyons:as;sunny-murray:ds;cecil-taylor:p"
 ],
 [
  "unit-structures",
  "Unit Structures",
  1966,
  "Blue Note",
  "cecil-taylor",
  "andrew-cyrille:ds;eddie-gale:tp;henry-grimes:b;jimmy-lyons:as;ken-mcintyre:oboe, bcl, as;alan-silva:b;cecil-taylor:p, bell"
 ],
 [
  "conquistador",
  "Conquistador!",
  1967,
  "Blue Note",
  "cecil-taylor",
  "andrew-cyrille:ds;bill-dixon:tp;henry-grimes:b;jimmy-lyons:as;alan-silva:b;cecil-taylor:p"
 ],
 [
  "nuits-de-la-fondation-maeght-vol-1",
  "Nuits de la Fondation Maeght, vol. 1",
  1971,
  "Shandar",
  "cecil-taylor",
  "andrew-cyrille:ds, perc;jimmy-lyons:as;sam-rivers:sax, ts, ss;cecil-taylor:p"
 ],
 [
  "jumpin-punkins",
  "Jumpin’ Punkins",
  1971,
  "Candid",
  "cecil-taylor,buell-neidlinger",
  "denis-charles:ds;buell-neidlinger:b;archie-shepp:ts;cecil-taylor:p;charles-davis:bs;higgins:ds;steve-lacy:ss;roswell-rudd:tb;clark-terry:tp"
 ],
 [
  "nuits-de-la-fondation-maeght-vol-3",
  "Nuits de la Fondation Maeght, vol. 3",
  1972,
  "Shandar",
  "cecil-taylor",
  "andrew-cyrille:ds, perc;jimmy-lyons:as;sam-rivers:sax, ts;cecil-taylor:p"
 ],
 [
  "new-york-city-r-and-b",
  "New York City R&B",
  1972,
  "Barnaby Records",
  "cecil-taylor,buell-neidlinger",
  "higgins:ds, timpani;buell-neidlinger:b;cecil-taylor:p;denis-charles:ds;archie-shepp:ts;charles-davis:bs;steve-lacey:ss;steve-lacy:ss;roswell-rudd:tb;clark-terry:tp"
 ],
 [
  "innovations",
  "Innovations",
  1972,
  "Polydor",
  "cecil-taylor",
  "jimmy-lyons:as;sunny-murray:ds;cecil-taylor:p"
 ],
 [
  "nuits-de-la-fondation-maeght-vol-2",
  "Nuits de la Fondation Maeght, vol. 2",
  1972,
  "Shandar",
  "cecil-taylor",
  "andrew-cyrille:ds, perc;jimmy-lyons:as;sam-rivers:sax, ts, ss;cecil-taylor:p"
 ],
 [
  "indent",
  "Indent",
  1973,
  "Freedom",
  "cecil-taylor",
  "cecil-taylor:p"
 ],
 [
  "student-studies",
  "Student Studies",
  1973,
  "BYG Records",
  "cecil-taylor",
  "andrew-cyrille:ds;jimmy-lyons:as;alan-silva:b;cecil-taylor:p"
 ],
 [
  "solo",
  "Solo",
  1973,
  "Trio",
  "cecil-taylor",
  "cecil-taylor:p"
 ],
 [
  "silent-tongues",
  "Silent Tongues",
  1975,
  "Freedom",
  "cecil-taylor",
  "cecil-taylor:p"
 ],
 [
  "nachricht-vom-lande",
  "Nachricht vom Lande",
  1977,
  "Brain",
  "friedrich-gulda,ursula-anders,barre-phillips,john-surman,cecil-taylor,stu-martin,albert-mangelsdorff",
  "friedrich-gulda:p, ep, whistle, perc, bass recorder;john-surman:key, sax;ursula-anders:ds;barre-phillips:b;cecil-taylor:p;stu-martin:ds"
 ],
 [
  "so-in-love-2",
  "So in Love",
  1960,
  "Warwick",
  "andrew-hill",
  "malachi-favors:b;andrew-hill:p;james-slaughter:perc"
 ],
 [
  "black-fire",
  "Black Fire",
  1964,
  "Blue Note",
  "andrew-hill",
  "rdavis:b;roy-haynes:ds;jhenderson:ts;andrew-hill:p"
 ],
 [
  "judgment",
  "Judgment!",
  1964,
  "Blue Note",
  "andrew-hill",
  "rdavis:b;andrew-hill:p;hutcherson:vib;elvin:ds"
 ],
 [
  "point-of-departure",
  "Point of Departure",
  1965,
  "Blue Note",
  "andrew-hill",
  "rdavis:b;eric-dolphy:as, bcl, fl;kenny-dorham:tp;jhenderson:ts;andrew-hill:p;tony:ds"
 ],
 [
  "smoke-stack",
  "Smoke Stack",
  1966,
  "Blue Note",
  "andrew-hill",
  "rdavis:b;roy-haynes:ds;andrew-hill:p;eddie-khan:b"
 ],
 [
  "compulsion",
  "Compulsion",
  1967,
  "Blue Note",
  "andrew-hill",
  "jchambers:ds;john-gilmore:reeds;andrew-hill:p;hubbard:brass;cecil-mcbee:b;nadi-qamar:perc;renaud-simmons:perc;rdavis:b"
 ],
 [
  "grass-roots",
  "Grass Roots",
  1968,
  "Blue Note",
  "andrew-hill",
  "rcarter:b;booker-ervin:ts;andrew-hill:p;morgan:tp;waits:ds"
 ],
 [
  "andrew",
  "Andrew!!!",
  1968,
  "Blue Note",
  "andrew-hill",
  "jchambers:ds;rdavis:b;andrew-hill:p;hutcherson:vib;john-gilmore:ts"
 ],
 [
  "lift-every-voice",
  "Lift Every Voice",
  1970,
  "Blue Note",
  "andrew-hill",
  "rdavis:b;carlos-garnett:ts;andrew-hill:p;wshaw:tp;waits:ds;benjamin-franklin-carter:vo;antenett-goodman-ray:vo;joan-marie-johnson:vo;lareine-lamar:vo;lawrence-marshall:vo;gail-nelson:vo;ron-steward:vo"
 ],
 [
  "one-for-one",
  "One for One",
  1975,
  "Blue Note",
  "andrew-hill",
  "rcarter:b;andrew-hill:p;maupin:bcl, woodwind;pat-patrick:woodwind;briley:ds;tolliver:tp;waits:ds"
 ],
 [
  "spiral",
  "Spiral",
  1975,
  "Freedom",
  "andrew-hill",
  "ted-curson:brass;andrew-hill:p;konitz:sax;art-lewis:ds;cecil-mcbee:b;barry-altschul:ds;sjames:b;robin-kenyatta:as"
 ],
 [
  "live-at-montreux",
  "Live at Montreux",
  1975,
  "Freedom",
  "andrew-hill",
  "andrew-hill:p"
 ],
 [
  "hommage",
  "Hommage",
  1975,
  "East Wind",
  "andrew-hill",
  "andrew-hill:p"
 ],
 [
  "blue-black",
  "Blue Black",
  1977,
  "East Wind",
  "andrew-hill",
  "andrew-hill:p;james-vass:woodwind;chris-white:b;leroy-williams:ds"
 ],
 [
  "from-california-with-love",
  "From California With Love",
  1979,
  "Artists House",
  "andrew-hill",
  "andrew-hill:p"
 ],
 [
  "profile",
  "Profile",
  1959,
  "Blue Note",
  "duke-pearson",
  "lex-humphries:ds;duke-pearson:p;gene-taylor:b"
 ],
 [
  "tender-feelins",
  "Tender Feelin’s",
  1960,
  "Blue Note",
  "duke-pearson",
  "lex-humphries:perc;duke-pearson:p;gene-taylor:b"
 ],
 [
  "at-the-half-note-cafe-volume-2",
  "At the Half Note Cafe, Volume 2",
  1960,
  "Blue Note",
  "donald-byrd,pepper-adams,duke-pearson,laymon-jackson,lex-humphries",
  "pepper-adams:bs;donald-byrd:tp;lex-humphries:ds;laymon-jackson:b;duke-pearson:p"
 ],
 [
  "at-the-half-note-cafe-volume-1",
  "At the Half Note Cafe, Volume 1",
  1961,
  "Blue Note",
  "donald-byrd,pepper-adams,duke-pearson,laymon-jackson,lex-humphries",
  "pepper-adams:bs;donald-byrd:tp;lex-humphries:ds;laymon-jackson:b;duke-pearson:p"
 ],
 [
  "wahoo",
  "Wahoo!",
  1965,
  "Blue Note",
  "duke-pearson",
  "donald-byrd:tp;cranshaw:b;jhenderson:ts;duke-pearson:p;mickey-roker:ds;spaulding:as, fl"
 ],
 [
  "prairie-dog",
  "Prairie Dog",
  1966,
  "Atlantic",
  "duke-pearson",
  "duke-pearson:arr, p;gene-bertoncini:g;gcoleman:ts;johnny-coles:tp;cranshaw:b;mickey-roker:ds;spaulding:woodwind;harold-vick:sax"
 ],
 [
  "sweet-honey-bee",
  "Sweet Honey Bee",
  1967,
  "Blue Note",
  "duke-pearson",
  "rcarter:b;jhenderson:ts;hubbard:tp;duke-pearson:p;mickey-roker:ds;spaulding:as, fl"
 ],
 [
  "the-right-touch",
  "The Right Touch",
  1967,
  "Blue Note",
  "duke-pearson",
  "duke-pearson:arr, p;garnett-brown:tb;jerry-dodgion:as, fl;hubbard:tp;spaulding:as;grady-tate:ds;stanley-turrentine:ts"
 ],
 [
  "the-phantom",
  "The Phantom",
  1968,
  "Blue Note",
  "duke-pearson",
  "sam-brown:g;cranshaw:b;jerry-dodgion:fl;hutcherson:vib;victor-pantoja:perc;duke-pearson:p;mickey-roker:ds;carlos-patato-valdes:perc, güiro"
 ],
 [
  "angel-eyes",
  "Angel Eyes",
  1968,
  "Polydor",
  "duke-pearson",
  "thomas-howard:b;lex-humphries:ds;duke-pearson:p"
 ],
 [
  "how-insensitive",
  "How Insensitive",
  1969,
  "Blue Note",
  "duke-pearson",
  "cranshaw:b;al-gafa:g;airto:perc;duke-pearson:p, ep, flh;mickey-roker:ds;bey:vo;dorio-ferreira:g;bebeto-jose-souza:b;purim:vo"
 ],
 [
  "now-hear-this",
  "Now Hear This",
  1969,
  "Blue Note",
  "duke-pearson",
  "frank-foster:ts, arr;duke-pearson:arr, p;pepper-adams:bs;jim-bossy:tp;randy-brecker:tp;garnett-brown:tb;jimmy-cleveland:tb;burt-collins:tp;cranshaw:b;jerry-dodgion:as;al-gibbons:as;benny-powell:tb;mickey-roker:ds;kenny-rupp:tb;joe-shepley:tp;marvin-stamm:tp;lew-tabackin:ts"
 ],
 [
  "merry-ole-soul",
  "Merry Ole Soul",
  1969,
  "Blue Note",
  "duke-pearson",
  "cranshaw:b;airto:perc;mickey-roker:ds"
 ],
 [
  "dedication-2",
  "Dedication!",
  1970,
  "Prestige",
  "duke-pearson",
  "pepper-adams:bs;hubbard:tp;lex-humphries:ds;duke-pearson:p;willie-wilson:tb"
 ],
 [
  "bags-groove-2",
  "Bags Groove",
  1991,
  "",
  "duke-pearson",
  "lex-humphries:perc;duke-pearson:p"
 ],
 [
  "dial-s-for-sonny",
  "Dial “S” for Sonny",
  1957,
  "Blue Note",
  "sonny-clark",
  "sonny-clark:p;art-farmer:tp;curtis-fuller:tb;louis-hayes:ds;mobley:ts;wilbur-ware:b"
 ],
 [
  "cool-struttin",
  "Cool Struttin’",
  1958,
  "Blue Note",
  "sonny-clark",
  "pchambers:b;sonny-clark:p;art-farmer:tp;pjjones:ds;mclean:as"
 ],
 [
  "sonnys-crib",
  "Sonny’s Crib",
  1958,
  "Blue Note",
  "sonny-clark",
  "donald-byrd:tp;pchambers:b;sonny-clark:p;coltrane:ts;curtis-fuller:tb;ataylor:ds"
 ],
 [
  "leapin-and-lopin",
  "Leapin’ and Lopin’",
  1961,
  "Blue Note",
  "sonny-clark",
  "sonny-clark:p;higgins:ds;charlie-rouse:ts;tommy-turrentine:tp;butch-warren:b;ike-quebec:ts"
 ],
 [
  "sonny-clark-quintet",
  "Sonny Clark Quintet",
  1976,
  "Blue Note",
  "sonny-clark",
  "pchambers:b;sonny-clark:p;art-farmer:tp;pjjones:ds;mclean:as;kenny-burrell:g;clifford-jordan:ts;pete-la-roca:ds"
 ],
 [
  "blues-in-the-night",
  "Blues in the Night",
  1979,
  "Blue Note",
  "sonny-clark",
  "pchambers:b;sonny-clark:p;wesley-landers:ds"
 ],
 [
  "my-conception",
  "My Conception",
  1979,
  "Blue Note",
  "sonny-clark",
  "blakey:ds;donald-byrd:tp;pchambers:b;sonny-clark:p;mobley:ts"
 ],
 [
  "together-4",
  "Together",
  1994,
  "Xanadu Records",
  "jimmy-raney,sonny-clark",
  "sonny-clark:p;red-mitchell:b;jimmy-raney:g;bobby-white:ds;elaine-leighton:ds;gosta-theselius:ts;simon-brehm:b"
 ],
 [
  "oakland-1955",
  "Oakland 1955",
  1995,
  "Uptown Records",
  "sonny-clark",
  "sonny-clark:p;jerry-good:b;al-randall:ds"
 ],
 [
  "la-session-1956-57",
  "LA Session 1956/57",
  2009,
  "Interplay Records",
  "sonny-clark",
  "sonny-clark:p;bob-cooper:ts;stan-levey:ds;frank-rosolino:tb;howard-rumsey:b;june-christy:vo;cannonball:as;nat-adderley:tp;sjones:b;charles-specs-wright:ds"
 ],
 [
  "quartet",
  "Quartet",
  2019,
  "Essential Jazz Classics",
  "jimmy-raney,sonny-clark",
  "sonny-clark:p;red-mitchell:b;jimmy-raney:g;bobby-white:ds"
 ],
 [
  "the-trio-volume-3-everybody-likes-hampton-hawes",
  "The Trio, Volume 3: Everybody Likes Hampton Hawes",
  1956,
  "Contemporary",
  "hampton-hawes",
  "hampton-hawes:p;red-mitchell:b;chuck-thompson:ds"
 ],
 [
  "the-trio-volume-2-this-is-hampton-hawes",
  "The Trio, Volume 2: This Is Hampton Hawes",
  1956,
  "Contemporary",
  "hampton-hawes",
  "hampton-hawes:p;red-mitchell:b;chuck-thompson:ds"
 ],
 [
  "mingus-three",
  "Mingus Three",
  1957,
  "Jubilee",
  "charles-mingus",
  "hampton-hawes:p;charles-mingus:b;dannie-richmond:ds"
 ],
 [
  "four",
  "Four!",
  1959,
  "Contemporary",
  "hampton-hawes,barney-kessel,shelly-manne,red-mitchell",
  "hampton-hawes:p;barney-kessel:g;shelly-manne:ds;red-mitchell:b"
 ],
 [
  "for-real",
  "For Real!",
  1961,
  "Contemporary",
  "hampton-hawes",
  "fbutler:ds;hampton-hawes:p;scott-lafaro:b;harold-land:ts"
 ],
 [
  "green-leaves-of-summer",
  "Green Leaves of Summer",
  1964,
  "Contemporary",
  "hampton-hawes",
  "steve-ellington:ds;hampton-hawes:p;monk-montgomery:b"
 ],
 [
  "curtis-fuller-and-hampton-hawes-with-french-horns",
  "Curtis Fuller & Hampton Hawes With French Horns",
  1965,
  "Status Records",
  "curtis-fuller,hampton-hawes",
  "david-amram:frh;addison-farmer:b;curtis-fuller:tb;hampton-hawes:p;jerry-segal:ds;sahib-shihab:as;jwatkins:frh;teddy-charles:p"
 ],
 [
  "key-for-two",
  "Key for Two",
  1969,
  "BYG Records",
  "hampton-hawes,martial-solal",
  "kclarke:ds;hampton-hawes:p;michelot:b;martial-solal:p"
 ],
 [
  "the-seance",
  "The Seance",
  1969,
  "Contemporary",
  "hampton-hawes",
  "donald-duck-bailey:ds;hampton-hawes:p;red-mitchell:b"
 ],
 [
  "anglo-american-jazz-phase-1",
  "Anglo American Jazz Phase 1",
  1971,
  "De Wolfe Music",
  "johnny-hawksworth,hampton-hawes",
  "michael-carvin:ds;henry-franklin:b;hampton-hawes:p;peter-king:as"
 ],
 [
  "spanish-steps",
  "Spanish Steps",
  1971,
  "Black Lion",
  "hampton-hawes",
  "hampton-hawes:p;ataylor:ds;jimmy-woode:b"
 ],
 [
  "im-all-smiles-2",
  "I'm All Smiles",
  1972,
  "Contemporary",
  "hampton-hawes",
  "donald-duck-bailey:ds;hampton-hawes:p;red-mitchell:b"
 ],
 [
  "universe",
  "Universe",
  1972,
  "Prestige",
  "hampton-hawes",
  "arthur-adams:g;brashear:tp;leon-ndugu-chancler:ds;hampton-hawes:p;harold-land:ts;rainey:b"
 ],
 [
  "northern-windows",
  "Northern Windows",
  1974,
  "Prestige",
  "hampton-hawes",
  "bohanon:tb;allen-de-rienzo:tp;william-green:woodwind;hampton-hawes:p, ep;carol-kaye:b;jackie-kelso:woodwind;jay-migliori:woodwind;spider-webb:ds;snooky-young:tp"
 ],
 [
  "memory-lane-live",
  "Memory Lane Live",
  1977,
  "JAS Records",
  "hampton-hawes",
  "sonny-criss:as;harry-sweets-edison:tp;hampton-hawes:p;bobby-thompson:ds;leroy-vinnegar:b;big-joe-turner:vo;teddy-edwards:ts"
 ],
 [
  "hank-mobley-quintet-2",
  "Hank Mobley Quintet",
  1957,
  "Blue Note",
  "mobley",
  "blakey:ds;art-farmer:tp, flh;mobley:ts;hsilver:p;doug-watkins:b"
 ],
 [
  "soul-cycle",
  "Soul Cycle",
  1970,
  "Prestige",
  "cedar-walton",
  "albert-tootie-heath:ds;james-moody:ts;rudy-stevenson:g;cedar-walton:p;workman:b"
 ],
 [
  "breakthrough",
  "Breakthrough!",
  1972,
  "",
  "cedar-walton,hank-mobley-quintet",
  "charles-davis:sax;higgins:ds;sjones:b;mobley:ts;cedar-walton:p"
 ],
 [
  "a-night-at-boomers-volume-1",
  "A Night at Boomers, Volume 1",
  1973,
  "",
  "cedar-walton",
  "louis-hayes:ds;sjones:b;clifford-jordan:ts;cedar-walton:p"
 ],
 [
  "a-night-at-boomers-volume-2",
  "A Night at Boomers, Volume 2",
  1973,
  "",
  "cedar-walton",
  "louis-hayes:ds;sjones:b;clifford-jordan:ts;cedar-walton:p"
 ],
 [
  "pit-inn",
  "Pit Inn",
  1975,
  "East Wind",
  "cedar-walton",
  "higgins:ds;sjones:b;cedar-walton:p"
 ],
 [
  "mobius",
  "Mobius",
  1975,
  "RCA",
  "cedar-walton",
  "omar-clay:perc;gordon-edwards:b;steve-gadd:ds;ryo-kawasaki:g;ray-mantilla:perc;cedar-walton:key"
 ],
 [
  "eastern-rebellion",
  "Eastern Rebellion",
  1975,
  "Timeless Records",
  "cedar-walton",
  "gcoleman:sax;higgins:ds;sjones:b;cedar-walton:p"
 ],
 [
  "eastern-rebellion-2",
  "Eastern Rebellion 2",
  1977,
  "Timeless Records",
  "cedar-walton,bberg,sjones,higgins",
  "bberg:ts;higgins:ds;sjones:b;cedar-walton:p"
 ],
 [
  "animation",
  "Animation",
  1978,
  "Columbia",
  "cedar-walton",
  "bberg:sax;pdacosta:perc;tony-dumas:b;afoster:ds;steve-turre:tb;cedar-walton:p;buddy-williams:ds"
 ],
 [
  "eastern-rebellion-3",
  "Eastern Rebellion 3",
  1980,
  "Timeless Records",
  "cedar-walton,curtis-fuller,bberg,sjones,higgins",
  "bberg:ts;curtis-fuller:tb;cedar-walton:p;higgins:ds;sjones:b"
 ],
 [
  "the-maestro",
  "The Maestro",
  1981,
  "Muse Records",
  "cedar-walton,abbey-lincoln",
  "bberg:ts;higgins:ds;cedar-walton:p;david-williams:b;abbey-lincoln:vo"
 ],
 [
  "heart-and-soul",
  "Heart & Soul",
  1982,
  "Timeless Records",
  "rcarter,cedar-walton",
  "rcarter:b;cedar-walton:p"
 ],
 [
  "walton-carter-and-dejohnette",
  "Walton, Carter & DeJohnette",
  1983,
  "",
  "cedar-walton,rcarter,dejohnette",
  "rcarter:b;dejohnette:ds;cedar-walton:p"
 ],
 [
  "it-dont-mean-a-thing-if-you-cant-tap-your-foot-to-it",
  "It Don't Mean a Thing If You Can't Tap Your Foot to It",
  1984,
  "Pablo",
  "mjackson,ray-brown,cedar-walton,mickey-roker",
  "ray-brown:b;mjackson:vib;mickey-roker:ds;cedar-walton:p"
 ],
 [
  "mal-1",
  "Mal-1",
  1957,
  "Prestige",
  "mal-waldron,gigi-gryce,idrees-sulieman",
  "arthur-edgehill:ds;julian-euell:b;gigi-gryce:as;idrees-sulieman:tp;mal-waldron:p"
 ],
 [
  "mal-3-sounds",
  "Mal/3 Sounds",
  1958,
  "Prestige",
  "mal-waldron",
  "eric-dixon:fl;julian-euell:b;art-farmer:tp;elvin:ds;calo-scott:cello;mal-waldron:p;elaine-waldron:vo"
 ],
 [
  "the-blues-minus-you",
  "The Blues Minus You",
  1959,
  "Music Minus One",
  "mal-waldron",
  "wendell-marshall:b;charlie-perry:ds;mal-waldron:p"
 ],
 [
  "mal-4-trio",
  "Mal/4 Trio",
  1959,
  "New Jazz",
  "mal-waldron",
  "kenny-dennis:ds;addison-farmer:b;mal-waldron:p"
 ],
 [
  "moonglow-and-stardust-backgrounds-to-your-favorite-songs-for-singing-and-playing",
  "Moonglow & Stardust: Backgrounds to Your Favorite Songs for Singing and Playing",
  1960,
  "Music Minus One",
  "mal-waldron",
  "wendell-marshall:b;charlie-persip:ds;mal-waldron:p"
 ],
 [
  "impressions",
  "Impressions",
  1960,
  "Prestige",
  "mal-waldron",
  "addison-farmer:b;albert-tootie-heath:ds;mal-waldron:p"
 ],
 [
  "for-singers-n-swingers-sing-or-play-with-the-mal-waldron-trio",
  "For Singers 'n Swingers - Sing or Play With the Mal Waldron Trio",
  1960,
  "Music Minus One",
  "mal-waldron",
  "george-duvivier:b;ed-shaughnessy:ds;mal-waldron:p"
 ],
 [
  "left-alone",
  "Left Alone",
  1960,
  "Bethlehem Records",
  "mal-waldron",
  "al-dreares:ds, perc;julian-euell:b;mclean:as;mal-waldron:p, vo"
 ],
 [
  "fun-with-brushes",
  "Fun With Brushes",
  1961,
  "Music Minus One",
  "mal-waldron",
  "charlie-perry:arr, ds;addison-farmer:b;mal-waldron:p"
 ],
 [
  "the-dealers",
  "The Dealers",
  1965,
  "Status Records",
  "mal-waldron,coltrane,mclean,paul-quinichette,frank-wess",
  "coltrane:ts;julian-euell:b;bill-hardman:tp;mclean:as;ataylor:ds;mal-waldron:p;paul-quinichette:ts;doug-watkins:b;frank-wess:woodwind"
 ],
 [
  "les-nuits-de-la-negritude",
  "Les Nuits de la negritude",
  1965,
  "Powertree Records, Inc.",
  "mal-waldron",
  "al-dreares:ds;george-tucker:b;mal-waldron:p"
 ],
 [
  "sing-or-play-the-music-of-jimmy-mchugh",
  "Sing or Play the Music of Jimmy McHugh",
  1967,
  "Music Minus One",
  "mal-waldron",
  "george-duvivier:b;ed-shaughnessy:ds;mal-waldron:p"
 ],
 [
  "soul-eyes-jazz-live-at-the-domicile-munich",
  "Soul Eyes: Jazz Live at the Domicile Munich",
  1968,
  "SABA",
  "benny-bailey,nathan-davis,mal-waldron,jimmy-woode,makaya-ntshoko,charly-campbell",
  "benny-bailey:tp;nathan-davis:ts;makaya-ntshoko:ds;mal-waldron:p;jimmy-woode:b;charly-campbell:perc"
 ],
 [
  "spanish-bitch",
  "Spanish Bitch",
  1970,
  "GLOBE",
  "mal-waldron",
  "fred-braceful:ds;isla-eckinger:b;mal-waldron:p"
 ],
 [
  "the-call-2",
  "The Call",
  1971,
  "Japo Records",
  "mal-waldron,jimmy-jackson,eberhard-weber,fred-braceful",
  "fred-braceful:ds;jimmy-jackson:org;mal-waldron:ep;eberhard-weber:b"
 ],
 [
  "introducing-paul-bley",
  "Introducing Paul Bley",
  1954,
  "Debut",
  "paul-bley,charles-mingus,blakey",
  "blakey:ds;paul-bley:p;charles-mingus:b"
 ],
 [
  "footloose",
  "Footloose!",
  1964,
  "Savoy Records",
  "paul-bley",
  "paul-bley:p;pete-la-roca:ds;steve-swallow:b"
 ],
 [
  "blood-in-haarlem",
  "Blood: In Haarlem",
  1967,
  "International Polydor Production",
  "paul-bley",
  "barry-altschul:ds;paul-bley:p;mark-levinson:b"
 ],
 [
  "ballads",
  "Ballads",
  1971,
  "ECM Records",
  "paul-bley",
  "barry-altschul:ds;paul-bley:p;gary-peacock:b;mark-levinson:b"
 ],
 [
  "paul-bley-nhop",
  "Paul Bley / NHØP",
  1973,
  "SteepleChase",
  "paul-bley,niels-henning-rsted-pedersen",
  "paul-bley:p;niels-henning-rsted-pedersen:b"
 ],
 [
  "open-to-love",
  "Open, to Love",
  1973,
  "ECM Records",
  "paul-bley",
  "paul-bley:p"
 ],
 [
  "paul-bley-and-scorpio",
  "Paul Bley & Scorpio",
  1973,
  "Milestone",
  "paul-bley",
  "barry-altschul:perc;paul-bley:p, key;holland:b"
 ],
 [
  "jaco",
  "Jaco",
  1974,
  "Improvising Artists Inc.",
  "jaco-pastorius,pat-metheny,bruce-ditmas,paul-bley",
  "paul-bley:ep;bruce-ditmas:ds;pat-metheny:g;jaco-pastorius:b"
 ],
 [
  "quiet-song",
  "Quiet Song",
  1975,
  "Improvising Artists Inc.",
  "paul-bley,bill-connors,jimmy-giuffre",
  "jimmy-giuffre:cl, fl;bill-connors:g;paul-bley:p"
 ],
 [
  "sonor",
  "Sonor",
  1984,
  "Soul Note",
  "paul-bley",
  "paul-bley:p;geordie-mcdonald:perc"
 ],
 [
  "tango-palace",
  "Tango Palace",
  1985,
  "Soul Note",
  "paul-bley",
  "paul-bley:p"
 ],
 [
  "diane",
  "Diane",
  1985,
  "SteepleChase",
  "chet-baker,paul-bley",
  "chet-baker:tp, vo;paul-bley:p"
 ],
 [
  "fragments",
  "Fragments",
  1986,
  "ECM Records",
  "paul-bley",
  "john-surman:bs, bcl, ss, reeds;paul-bley:p;bill-frisell:g;paul-motian:ds"
 ],
 [
  "jaco-2",
  "Jaco",
  1986,
  "DIW",
  "jaco-pastorius,pat-metheny,bruce-ditmas,paul-bley",
  "paul-bley:ep;bruce-ditmas:ds;pat-metheny:g;jaco-pastorius:b"
 ],
 [
  "turns",
  "Turns",
  1987,
  "Savoy Jazz",
  "paul-bley",
  "paul-bley:p;john-gilmore:ts;paul-motian:ds;gary-peacock:b"
 ],
 [
  "brubeck-plays-brubeck",
  "Brubeck Plays Brubeck",
  1956,
  "Columbia",
  "dave-brubeck",
  "dave-brubeck:p"
 ],
 [
  "dave-brubeck-and-jay-and-kai-at-newport",
  "Dave Brubeck and Jay & Kai At Newport",
  1956,
  "Columbia",
  "kwinding,jjjohnson,dave-brubeck",
  "norman-bates:b;dave-brubeck:p;paul-desmond:sax;joe-dodge:ds;rudy-collins:ds;bill-crow:b;jjjohnson:tb;dick-katz:p;kwinding:tb"
 ],
 [
  "brubeck-a-la-mode",
  "Brubeck à la mode",
  1960,
  "Fantasy",
  "dave-brubeck",
  "dave-brubeck:p;joe-morello:ds;bill-smith:cl;eugene-wright:b"
 ],
 [
  "take-five-at-basin-street-east",
  "Take Five at Basin Street East",
  1961,
  "Columbia",
  "carmen-mcrae,dave-brubeck",
  "dave-brubeck:p;joe-morello:ds;eugene-wright:b;carmen-mcrae:vo;paul-desmond:as"
 ],
 [
  "the-real-ambassadors",
  "The Real Ambassadors",
  1962,
  "Columbia Masterworks",
  "louis-armstrong-and-his-band,dave-brubeck,lambert-hendricks-and-ross,carmen-mcrae",
  "dave-brubeck:p;joe-morello:ds;eugene-wright:b;louis-armstrong:vo, tp;trummy-young:tb, vo"
 ],
 [
  "time-in",
  "Time In",
  1966,
  "Columbia",
  "dave-brubeck",
  "dave-brubeck:p;paul-desmond:as;joe-morello:ds;eugene-wright:b"
 ],
 [
  "summit-sessions",
  "Summit Sessions",
  1971,
  "CBS",
  "dave-brubeck",
  "tony-bennett:vo;palghat-raghu:mridangam;steve-addiss:g, vo;bill-crofut:vo, banjo;monk:p;darius-brubeck:p;jimmy-rushing:vo;leonard-bernstein:cond;dave-brubeck:p;paul-desmond:as;joe-morello:ds;eugene-wright:b;charles-mingus:b;carmen-mcrae:vo;alan-dawson:ds;mulligan:bs;jack-six:b;louis-armstrong:tp, vo"
 ],
 [
  "truth-is-fallen",
  "Truth Is Fallen",
  1972,
  "Atlantic",
  "dave-brubeck",
  "chris-brubeck:tb, ep, vo;jim-cathcart:org, tp, vo;peter-ruth:fl, vo, harmonica;chris-brown:b, vo;stephan-dudash:vo, strings;david-mason:vo, strings;erich-kunzel:cond;peter-bonisteel:perc;dave-brubeck:p;lowell-thompson:perc;charlene-peterson:vo"
 ],
 [
  "two-generations-of-brubeck",
  "Two Generations of Brubeck",
  1973,
  "Atlantic",
  "dave-brubeck",
  "jerry-bergonzi:sax;chris-brubeck:b, tb;dan-brubeck:ds;darius-brubeck:key;dave-brubeck:p, ep;perry-robinson:cl;jim-cathcart:perc;stephen-dudash:vln;dave-mason:g;richie-morales:ds;peter-ruth:harmonica"
 ],
 [
  "were-all-together-again-for-the-first-time",
  "We're All Together Again for the First Time",
  1973,
  "Atlantic",
  "dave-brubeck",
  "dave-brubeck:p;alan-dawson:ds;paul-desmond:as;mulligan:bs;jack-six:b"
 ],
 [
  "brother-the-great-spirit-made-us-all",
  "Brother, the Great Spirit Made Us All",
  1974,
  "Atlantic",
  "dave-brubeck",
  "jerry-bergonzi:ss, ts;dan-brubeck:ds;darius-brubeck:ep;dave-brubeck:p;dave-powell:b;perry-robinson:cl;chris-brubeck:tb, b;peter-ruth:harmonica, mouth harp"
 ],
 [
  "all-the-things-we-are",
  "All the Things We Are",
  1976,
  "Atlantic",
  "dave-brubeck",
  "dave-brubeck:p;roy-haynes:ds;konitz:as;jack-six:b;anthony-braxton:as;alan-dawson:ds"
 ],
 [
  "la-fiesta-de-la-posada",
  "La fiesta de la posada",
  1979,
  "CBS",
  "dave-brubeck",
  "dennis-russell-davies:cond;dave-brubeck:p;rdavis:b;mel-lewis:ds;phyllis-bryn-julson:vo;jake-gardner:vo;john-stephens:vo;gene-tucker:vo"
 ],
 [
  "moscow-night",
  "Moscow Night",
  1988,
  "Concord Music Group",
  "dave-brubeck",
  "chris-brubeck:b;dave-brubeck:p;randy-jones:ds;bill-smith:cl"
 ],
 [
  "quiet-as-the-moon",
  "Quiet as the Moon",
  1991,
  "MusicMasters",
  "dave-brubeck",
  "dave-brubeck:p, arr;randy-jones:ds;bobby-militello:fl, sax;jack-six:b;chris-brubeck:b;dan-brubeck:ds;matt-brubeck:cello"
 ],
 [
  "piano-2",
  "Piano",
  1946,
  "Mercury Records",
  "erroll-garner",
  "red-callender:b;erroll-garner:p;louis-singer:ds;nick-fatool:ds"
 ],
 [
  "piano-solos-2",
  "Piano Solos",
  1946,
  "Mercury Records",
  "erroll-garner",
  "erroll-garner:p"
 ],
 [
  "erroll-garner-at-the-piano",
  "Erroll Garner at the Piano",
  1949,
  "Savoy Records",
  "erroll-garner",
  "erroll-garner:p"
 ],
 [
  "piano-moods",
  "Piano Moods",
  1950,
  "Columbia",
  "erroll-garner",
  "erroll-garner:p;john-simmons:b;shadow-wilson:ds"
 ],
 [
  "playing-piano-solos-vol-3",
  "Playing Piano Solos, Vol. 3",
  1950,
  "Savoy Records",
  "erroll-garner",
  "erroll-garner:p"
 ],
 [
  "rhapsody-2",
  "Rhapsody",
  1950,
  "Atlantic",
  "erroll-garner",
  "erroll-garner:p;leonard-gaskin:b;charlie-smith:ds"
 ],
 [
  "erroll-garner-playing-piano-solos",
  "Erroll Garner Playing Piano Solos",
  1950,
  "Savoy Records",
  "erroll-garner",
  "erroll-garner:p"
 ],
 [
  "gone-with-garner",
  "Gone With Garner",
  1951,
  "Mercury Records",
  "erroll-garner",
  "erroll-garner:p;red-callender:b;louis-singer:ds;nick-fatool:ds"
 ],
 [
  "erroll-garner-vol-2",
  "Erroll Garner, Vol. 2",
  1951,
  "Vogue Productions",
  "erroll-garner",
  "erroll-garner:p"
 ],
 [
  "piano-solos-3",
  "Piano Solos",
  1951,
  "Atlantic",
  "erroll-garner",
  "erroll-garner:p;john-simmons:b;harold-wing:ds"
 ],
 [
  "erroll-garner",
  "Erroll Garner",
  1951,
  "Disques Vogue",
  "erroll-garner",
  "erroll-garner:p"
 ],
 [
  "solo-flight",
  "Solo Flight",
  1952,
  "Columbia",
  "erroll-garner",
  "erroll-garner:p"
 ],
 [
  "passport-to-fame-erroll-garners-first-recordings",
  "Passport to Fame: Erroll Garner’s First Recordings",
  1952,
  "Atlantic",
  "erroll-garner",
  "erroll-garner:p;john-simmons:b;doc-west:ds"
 ],
 [
  "overture-to-dawn-the-apartment-sessions-volume-1",
  "Overture to Dawn (The Apartment Sessions, Volume 1)",
  1952,
  "Blue Note",
  "erroll-garner",
  "erroll-garner:p"
 ],
 [
  "piano-stylist",
  "Piano Stylist",
  1952,
  "King Records",
  "erroll-garner",
  "erroll-garner:p"
 ],
 [
  "jazz-studio-1",
  "Jazz Studio 1",
  1954,
  "Brunswick",
  "paul-quinichette,bennie-green,frank-foster,joe-newman,hjones,kclarke,eddie-jones,sir-jonathan-gasser",
  "kclarke:ds;frank-foster:ts;sir-jonathan-gasser:g;eddie-jones:b;hjones:p;joe-newman:tp;paul-quinichette:ts"
 ],
 [
  "the-hank-jones-quartet-quintet",
  "The Hank Jones Quartet-Quintet",
  1955,
  "Savoy Records",
  "hjones",
  "donald-byrd:tp;kclarke:ds;eddie-jones:b;hjones:p;matty-dice:tp"
 ],
 [
  "flutes-and-reeds",
  "Flutes & Reeds",
  1955,
  "Savoy Records",
  "ernie-wilkins,frank-wess,jerome-richardson,hjones,eddie-jones,kclarke",
  "kclarke:ds;eddie-jones:b;hjones:p;jerome-richardson:woodwind;frank-wess:woodwind;ernie-wilkins:as"
 ],
 [
  "the-trio-with-guests",
  "The Trio with Guests",
  1956,
  "Savoy Records",
  "the-trio,hjones,wendell-marshall,kclarke",
  "kclarke:ds;hjones:p;wendell-marshall:b;eddie-jones:b;herbie-mann:fl;joe-wilder:tp;donald-byrd:tp;matty-dice:tp;jerome-richardson:ts"
 ],
 [
  "happenings",
  "Happenings",
  1966,
  "Impulse!",
  "hjones,oliver-nelson",
  "oliver-nelson:arr, cond;george-duvivier:b;hjones:p, harpsichord;joe-newman:tp;jerome-richardson:woodwind;ernie-royal:tp;grady-tate:ds;clark-terry:tp;snooky-young:tp;bob-ashton:woodwind;danny-bank:woodwind;jimmy-cleveland:tb;jjjohnson:tb;tom-mitchell:tb;britt-woodman:tb;rcarter:b;romeo-penque:woodwind;ed-shaughnessy:ds;joe-venuto:perc"
 ],
 [
  "bop-redux",
  "’Bop Redux",
  1977,
  "Muse Records",
  "hjones",
  "george-duvivier:b;hjones:p;briley:ds"
 ],
 [
  "harlem-on-parade-77",
  "Harlem on Parade 77",
  1977,
  "Black and Blue",
  "carrie-smith,buddy-tate,doc-cheatham,hjones",
  "budd-johnson:arr, sax, ss, ts;eddie-barefield:as;doc-cheatham:tp;oliver-jackson:ds;hjones:p;william-bill-pemberton:b;buddy-tate:ts;dick-vance:tp;carrie-smith:vo"
 ],
 [
  "the-trio",
  "The Trio",
  1977,
  "Chiaroscuro Records",
  "milt-hinton,bobby-rosengarden,hjones",
  "milt-hinton:b;hjones:p;bobby-rosengarden:ds"
 ],
 [
  "compassion",
  "Compassion",
  1978,
  "Black and Blue",
  "hjones",
  "alan-dawson:ds;george-duvivier:b;hjones:p"
 ],
 [
  "a-song-for-you",
  "A Song for You",
  1978,
  "Xanadu Records",
  "earl-coleman,al-cohn,hjones,george-duvivier,leroy-williams",
  "al-cohn:ts;george-duvivier:b;hjones:p;leroy-williams:ds;earl-coleman:vo"
 ],
 [
  "groovin-high",
  "Groovin’ High",
  1979,
  "Muse Records",
  "hjones",
  "hjones:p;sjones:b;thad-jones:tp;mickey-roker:ds, perc;charlie-rouse:ts"
 ],
 [
  "an-evening-with-two-grand-pianos",
  "An Evening With Two Grand Pianos",
  1979,
  "Little David Records",
  "jlewis,hjones",
  "hjones:p;jlewis:p"
 ],
 [
  "aint-misbehavin",
  "Ain’t Misbehavin’",
  1979,
  "Galaxy",
  "hjones",
  "kenny-burrell:g;rdavis:b;teddy-edwards:ts;roy-haynes:ds;hjones:p"
 ],
 [
  "lionel-hampton-featuring-hank-jones-whos-who-in-jazz-presents",
  "Lionel Hampton Featuring Hank Jones – Who's Who In Jazz Presents",
  1979,
  "Legends of Music Presented by Lionel Hampton",
  "lionel-hampton,hjones",
  "vinnie-bell:g;candido:perc;george-duvivier:b;lionel-hampton:vib, vo;hjones:p;grady-tate:ds;oliver-jackson:ds;bucky-pizzarelli:g"
 ],
 [
  "moods-unlimited",
  "Moods Unlimited",
  1983,
  "Paddle Wheel",
  "bevans,hjones,red-mitchell",
  "bevans:sax;hjones:p;red-mitchell:b"
 ],
 [
  "anatomy-of-a-south-african-village",
  "Anatomy of a South African Village",
  1965,
  "Fontana",
  "dollar-brand-trio",
  "johnny-gertze:b;abdullah-ibrahim:p;makaya-ntshoko:ds"
 ],
 [
  "hamba-khale",
  "Hamba Khale",
  1968,
  "Togetherness",
  "gato-barbieri,abdullah-ibrahim",
  "gato-barbieri:ts;abdullah-ibrahim:p, cello"
 ],
 [
  "african-piano",
  "African Piano",
  1970,
  "Spectator Records",
  "abdullah-ibrahim",
  "abdullah-ibrahim:p"
 ],
 [
  "peace",
  "Peace",
  1971,
  "Soultown Records",
  "abdullah-ibrahim",
  "abdullah-ibrahim:p;nelson-magwaza:ds;victor-ntoni:b"
 ],
 [
  "dollar-brand-3",
  "Dollar Brand + 3",
  1973,
  "Soultown Records",
  "abdullah-ibrahim,kippie-moeketsi",
  "abdullah-ibrahim:p;kippie-moeketsi:as;allan-duma-kwela:g;nelson-magwaza:perc;victor-ntoni:b"
 ],
 [
  "this-is-dollar-brand",
  "This Is Dollar Brand",
  1973,
  "Black Lion",
  "abdullah-ibrahim",
  "abdullah-ibrahim:p;kippie-moeketsi:as;allan-duma-kwela:g;nelson-magwaza:perc;victor-ntoni:b"
 ],
 [
  "sangoma",
  "Sangoma",
  1973,
  "Sackville",
  "abdullah-ibrahim",
  "abdullah-ibrahim:p"
 ],
 [
  "mannenberg-is-where-its-happening",
  "Mannenberg ‘Is Where It’s Happening’",
  1974,
  "The Sun",
  "abdullah-ibrahim",
  "basil-coetzee:fl, ts;morris-goldberg:as;abdullah-ibrahim:p, vo;robbie-jansen:fl, as;paul-michaels:b;monty-weber:perc"
 ],
 [
  "african-breeze",
  "African Breeze",
  1974,
  "East Wind",
  "abdullah-ibrahim",
  "abdullah-ibrahim:p, fl"
 ],
 [
  "african-sketchbook",
  "African Sketchbook",
  1974,
  "enja",
  "abdullah-ibrahim",
  "abdullah-ibrahim:p, fl"
 ],
 [
  "ancient-africa",
  "Ancient Africa",
  1974,
  "Japo Records",
  "abdullah-ibrahim",
  "abdullah-ibrahim:fl, p"
 ],
 [
  "african-space-program",
  "African Space Program",
  1974,
  "enja",
  "abdullah-ibrahim",
  "roland-alexander:ts, harmonium;hamiet-bluiett:bs;cecil-bridgewater:tp;roy-brooks:perc;sfortune:as, fl;abdullah-ibrahim:p;cecil-mcbee:b;enrico-rava:tp;john-stubblefield:ts;charles-sullivan:tp;carlos-ward:as, fl;kiane-zawadi:tb"
 ],
 [
  "ode-to-duke-ellington",
  "Ode to Duke Ellington",
  1974,
  "Philips",
  "abdullah-ibrahim",
  "abdullah-ibrahim:p"
 ],
 [
  "underground-in-africa",
  "Underground in Africa",
  1974,
  "Soultown Records",
  "abdullah-ibrahim",
  "unknown:vib;lionel-beukes:b;basil-coetzee:ts, fl, vo;abdullah-ibrahim:p, vo;arthur-jacobs:ts, vo;robbie-jansen:as, vo;nazier-kapdi:perc"
 ],
 [
  "good-news-from-africa",
  "Good News From Africa",
  1974,
  "Cameo Records",
  "abdullah-ibrahim,johnny-dyani",
  "johnny-dyani:b, bell;abdullah-ibrahim:fl, p, vo"
 ],
 [
  "the-incredible-jimmy-smith-at-the-organ-volume-3",
  "The Incredible Jimmy Smith at the Organ, Volume 3",
  1956,
  "Blue Note",
  "jimmy-smith",
  "donald-duck-bailey:ds;thornel-schwartz:g;jimmy-smith:org"
 ],
 [
  "a-new-sound-a-new-star-jimmy-smith-at-the-organ-volume-1",
  "A New Sound, a New Star: Jimmy Smith at the Organ, Volume 1",
  1956,
  "Blue Note",
  "jimmy-smith",
  "bazeley-e-perry:ds;thornel-schwartz:g;jimmy-smith:org"
 ],
 [
  "a-new-sound-a-new-star-jimmy-smith-at-the-organ-volume-2",
  "A New Sound, a New Star: Jimmy Smith at the Organ, Volume 2",
  1956,
  "Blue Note",
  "jimmy-smith",
  "donald-duck-bailey:ds;thornel-schwartz:g;jimmy-smith:org"
 ],
 [
  "at-club-baby-grand-wilmington-delaware-volume-2",
  "At Club “Baby Grand” Wilmington, Delaware, Volume 2",
  1956,
  "Blue Note",
  "jimmy-smith",
  "donald-duck-bailey:ds;thornel-schwartz:g;jimmy-smith:org"
 ],
 [
  "at-club-baby-grand-wilmington-delaware-volume-1",
  "At Club “Baby Grand” Wilmington, Delaware, Volume 1",
  1956,
  "Blue Note",
  "jimmy-smith",
  "donald-duck-bailey:ds;thornel-schwartz:g;jimmy-smith:org"
 ],
 [
  "the-sounds-of-jimmy-smith",
  "The Sounds of Jimmy Smith",
  1957,
  "Blue Note",
  "jimmy-smith",
  "donald-duck-bailey:ds;eddie-mcfadden:g;jimmy-smith:org;blakey:ds"
 ],
 [
  "jimmy-smith-at-the-organ-plays-pretty-just-for-you",
  "Jimmy Smith at the Organ: Plays Pretty Just for You",
  1957,
  "Blue Note",
  "jimmy-smith",
  "donald-duck-bailey:ds;eddie-mcfadden:g;jimmy-smith:org"
 ],
 [
  "jimmy-smith-at-the-organ-volume-1",
  "Jimmy Smith at the Organ, Volume 1",
  1957,
  "Blue Note",
  "jimmy-smith",
  "lou-donaldson:as;jimmy-smith:org;blakey:ds;kenny-burrell:g"
 ],
 [
  "a-date-with-jimmy-smith-volume-2",
  "A Date With Jimmy Smith, Volume 2",
  1957,
  "Blue Note",
  "jimmy-smith",
  "blakey:ds;donald-byrd:tp;lou-donaldson:as;eddie-mcfadden:g;mobley:ts;jimmy-smith:org"
 ],
 [
  "a-date-with-jimmy-smith-volume-1",
  "A Date With Jimmy Smith, Volume 1",
  1957,
  "Blue Note",
  "jimmy-smith",
  "jimmy-smith:org"
 ],
 [
  "house-party",
  "House Party",
  1958,
  "Blue Note",
  "jimmy-smith",
  "blakey:ds;tina-brooks:ts;kenny-burrell:g;lou-donaldson:as;morgan:tp;jimmy-smith:org;donald-duck-bailey:ds;eddie-mcfadden:g;eric-mcfadden:g;gcoleman:as;curtis-fuller:tb"
 ],
 [
  "jimmy-smith-at-the-organ-volume-2",
  "Jimmy Smith at the Organ, Volume 2",
  1958,
  "Blue Note",
  "jimmy-smith",
  "donald-duck-bailey:ds;lou-donaldson:as;eric-mcfadden:g;jimmy-smith:org;blakey:ds;kenny-burrell:g"
 ],
 [
  "home-cookin",
  "Home Cookin’",
  1959,
  "Blue Note",
  "jimmy-smith,percy-france,kenny-burrell,donald-duck-bailey",
  "donald-duck-bailey:ds;kenny-burrell:g;percy-france:ts;jimmy-smith:org"
 ],
 [
  "the-sermon",
  "The Sermon!",
  1959,
  "Blue Note",
  "jimmy-smith",
  "blakey:ds;tina-brooks:ts;kenny-burrell:g;lou-donaldson:as;morgan:tp;jimmy-smith:org;donald-duck-bailey:ds;gcoleman:as;curtis-fuller:tb;eric-mcfadden:g;eddie-mcfadden:g"
 ],
 [
  "crazy-baby",
  "Crazy! Baby",
  1960,
  "Blue Note",
  "jimmy-smith",
  "donald-duck-bailey:ds;jimmy-smith:org;quentin-warren:g"
 ],
 [
  "testifying",
  "Testifying",
  1960,
  "Prestige",
  "lyoung",
  "thornel-schwartz:g;jimmie-smith:ds;lyoung:org"
 ],
 [
  "young-blues",
  "Young Blues",
  1961,
  "Prestige",
  "lyoung",
  "wendell-marshall:b;thornel-schwartz:g;jimmie-smith:ds;lyoung:org"
 ],
 [
  "groove-street",
  "Groove Street",
  1962,
  "Prestige",
  "lyoung",
  "bill-leslie:ts;thornel-schwartz:g;jimmie-smith:ds;lyoung:org"
 ],
 [
  "into-somethin",
  "Into Somethin’",
  1964,
  "Blue Note",
  "lyoung",
  "grant-green:g;elvin:ds;sam-rivers:ts;lyoung:org"
 ],
 [
  "unity",
  "Unity",
  1965,
  "Blue Note",
  "lyoung",
  "jhenderson:ts;elvin:ds;wshaw:tp;lyoung:org"
 ],
 [
  "of-love-and-peace",
  "Of Love and Peace",
  1966,
  "Blue Note",
  "lyoung",
  "spaulding:as, fl;lyoung:org;eddie-gale:tp;wilson-moorman-iii:ds;herbert-morgan:ts;jerry-thomas:ds"
 ],
 [
  "contrasts",
  "Contrasts",
  1967,
  "Blue Note",
  "lyoung",
  "stacey-edwards:perc;eddie-gladden:ds;herbert-morgan:ts;tyrone-washington:ts;hank-white:flh;eddie-wright:g;lyoung:org;althea-young:vo"
 ],
 [
  "heaven-on-earth",
  "Heaven on Earth",
  1968,
  "Blue Note",
  "lyoung",
  "gbenson:g;eddie-gladden:ds;byard-lancaster:as, fl, woodwind;herbert-morgan:ts;lyoung:org;althea-young:vo"
 ],
 [
  "larry-youngs-fuel",
  "Larry Young's Fuel",
  1975,
  "Arista",
  "lyoung",
  "rob-gottfried:perc, chimes;fernando-saunders:b;sandy-torano:g;lyoung:ep, org, p, key, vo;linda-tequila-logan:vo"
 ],
 [
  "spaceball",
  "Spaceball",
  1976,
  "Arista",
  "lyoung",
  "lyoung:arr;julius-brockington:arr"
 ],
 [
  "the-magician",
  "The Magician",
  1977,
  "Acanta",
  "lyoung",
  "jim-allington:ds;clifford-brown-2:perc;ray-carter:tp;david-eubanks:b;ohakim:perc;al-lockett:fl, sax;brian-macdonald:g, vo, perc;nauj-maciel:g;gene-patricella:g;barrett-young:perc;lyoung:key, vo;debbie-ford:vo"
 ],
 [
  "mother-ship",
  "Mother Ship",
  1980,
  "Blue Note",
  "lyoung",
  "eddie-gladden:ds;herbert-morgan:ts;morgan:tp;lyoung:org"
 ],
 [
  "wizard-of-the-vibes",
  "Wizard of the Vibes",
  1952,
  "Blue Note",
  "mjackson",
  "kclarke:ds;lou-donaldson:as;pheath:b;mjackson:vib;jlewis:p;blakey:ds;al-mckibbon:b;monk:p;sahib-shihab:as"
 ],
 [
  "milt-jackson-quartet",
  "Milt Jackson Quartet",
  1955,
  "Prestige",
  "mjackson",
  "pheath:b;mjackson:vib;connie-kay:ds;hsilver:p"
 ],
 [
  "opus-de-jazz",
  "Opus de Jazz",
  1955,
  "Savoy Records",
  "mjackson,frank-wess,kclarke,hjones,eddie-jones",
  "kclarke:ds;mjackson:vib;eddie-jones:b;hjones:p;frank-wess:fl, ts"
 ],
 [
  "miles-davis-and-milt-jackson-quintet-sextet",
  "Miles Davis and Milt Jackson Quintet / Sextet",
  1955,
  "Prestige",
  "miles,mjackson",
  "ray-bryant:p;miles:tp;pheath:b;mjackson:vib;mclean:as;ataylor:ds"
 ],
 [
  "roll-em-bags",
  "Roll 'Em Bags",
  1956,
  "Savoy Records",
  "mjackson",
  "kclarke:ds;kenny-dorham:tp, p;mjackson:vib, p;billy-mitchell:ts;curley-russell:b;jwatkins:frh;tadd-dameron:p;wade-legge:p;wendell-marshall:b;lthompson:ts"
 ],
 [
  "ballads-and-blues-2",
  "Ballads & Blues",
  1956,
  "Atlantic",
  "mjackson",
  "ralph-burns:vib;kclarke:ds;barry-galbraith:g;mjackson:vib;jlewis:p;oscar-pettiford:b;pheath:b;barney-kessel:g;lawrence-marable:ds;skeeter-best:g;lthompson:ts"
 ],
 [
  "the-jazz-skyline",
  "The Jazz Skyline",
  1956,
  "Savoy Records",
  "mjackson",
  "kclarke:ds;mjackson:vib;hjones:p;wendell-marshall:b;lthompson:ts"
 ],
 [
  "plenty-plenty-soul",
  "Plenty, Plenty Soul",
  1957,
  "Atlantic",
  "mjackson",
  "quincy-jones:arr;cannonball:as;blakey:ds;jimmy-cleveland:tb;frank-foster:ts;pheath:b;mjackson:vib;joe-newman:tp;sahib-shihab:bs;hsilver:p;ronnie-peters:as;connie-kay:ds;oscar-pettiford:b;lthompson:ts"
 ],
 [
  "school-days",
  "School Days",
  1957,
  "Regent Records",
  "dizzy-gillespie,mjackson,joe-carroll-2",
  "blakey:ds;dizzy-gillespie:tp, vo;pheath:b;mjackson:vib, p, org, vo;budd-johnson:ts;jjjohnson:tb;joe-carroll-2:vo;melvin-moore:vo;bill-graham:sax, bs, as;bernie-griggs:b;al-jones:ds;wkelly:p;stuff-smith:vln;kenny-burrell:g;coltrane:ts, as;kansas-fields:ds;freddy-strong:vo"
 ],
 [
  "soul-brothers",
  "Soul Brothers",
  1958,
  "Atlantic",
  "mjackson,ray-charles",
  "skeeter-best:g;ray-charles:p, as;mjackson:vib, p;connie-kay:ds;billy-mitchell:ts;oscar-pettiford:b"
 ],
 [
  "bags-and-flutes",
  "Bags & Flutes",
  1959,
  "Atlantic",
  "mjackson,frank-wess,bobby-jaspar",
  "kenny-burrell:g;tommy-flanagan:p;pheath:b;mjackson:vib;bobby-jaspar:fl;ataylor:ds;hjones:p;frank-wess:fl"
 ],
 [
  "bean-bags",
  "Bean Bags",
  1959,
  "London Atlantic",
  "mjackson",
  "kenny-burrell:g;tommy-flanagan:p;coleman-hawkins:ts;mjackson:vib;eddie-jones:b;connie-kay:ds"
 ],
 [
  "bags-opus",
  "Bags' Opus",
  1959,
  "London Records",
  "mjackson",
  "pchambers:b;art-farmer:tp;tommy-flanagan:p;golson:ts;mjackson:vib;connie-kay:ds"
 ],
 [
  "the-ballad-artistry-of-milt-jackson",
  "The Ballad Artistry of Milt Jackson",
  1960,
  "London Atlantic",
  "mjackson",
  "quincy-jones:arr, cond;gloria-agostini:harp;al-brown:vln;max-cahn:vln;harold-coletta:vln;alex-cores:vln;bill-crow:b;burton-fisch:vln;barry-galbraith:g;paul-gershman:vln;don-hammond:fl;julius-held:vln;mjackson:vib;jimmy-jones:p;leo-kahn:vln;harry-katzman:vln;connie-kay:ds;harry-lookofsky:vln;david-mankovitz:vln;charles-mccracken:cello;david-nadien:vln;george-ockner:vln;leonard-posner:vln;george-ricci:cello;harvey-shapiro:cello;maurice-brown:cello;milt-hinton:b;gene-orloff:vln;romeo-penque:reeds;sol-shapiro:vln;chuck-wayne:g"
 ],
 [
  "bags-and-trane",
  "Bags & Trane",
  1961,
  "Atlantic",
  "mjackson,coltrane",
  "pchambers:b;coltrane:ts;mjackson:vib;hjones:p;connie-kay:ds"
 ],
 [
  "components",
  "Components",
  1965,
  "Blue Note",
  "hutcherson",
  "rcarter:b;jchambers:ds;hancock:p;hubbard:tp;hutcherson:vib;spaulding:as, fl"
 ],
 [
  "dialogue",
  "Dialogue",
  1965,
  "Blue Note",
  "hutcherson",
  "jchambers:ds;rdavis:b;andrew-hill:p;hubbard:tp;hutcherson:vib;sam-rivers:fl, ts, bcl, ss"
 ],
 [
  "happenings-2",
  "Happenings",
  1967,
  "Blue Note",
  "hutcherson",
  "jchambers:ds, vib, timpani, triangle;cranshaw:b;hancock:p, shaken idiophone;hutcherson:vib, ds, perc"
 ],
 [
  "total-eclipse",
  "Total Eclipse",
  1968,
  "Blue Note",
  "hutcherson",
  "jchambers:ds;corea:p;hutcherson:vib, glockenspiel;reggie-johnson:b;harold-land:ts, fl"
 ],
 [
  "stick-up",
  "Stick-Up!",
  1968,
  "Blue Note",
  "hutcherson",
  "jhenderson:ts;higgins:ds;hutcherson:vib;hlewis:b;tyner:p"
 ],
 [
  "now",
  "Now!",
  1970,
  "Blue Note",
  "hutcherson",
  "candido:perc;jchambers:ds;cowell:p;hutcherson:vib;harold-land:ts;hlewis:b;wally-richardson:g;eileen-gilbert:vo;gene-mcdaniels:vo;christine-spencer:vo;maeretha-stewart:vo;barron:p;hilda-harris:vo;albertine-m-robinson:vo"
 ],
 [
  "head-on",
  "Head On",
  1971,
  "Blue Note",
  "hutcherson",
  "bohanon:tb;brashear:flh, tp;leon-ndugu-chancler:ds;todd-cochran:p;william-henderson:ep;delbert-hill:reeds;stix-hooper:ds;hutcherson:vib;fred-jackson-jr:fl;reggie-johnson:b;harold-land:fl, ts;charles-owens:reeds;herman-riley:reeds;willie-ruff:frh;louis-spears:tb;woody-theus:ds;ewatts:reeds;james-leary-iii:b"
 ],
 [
  "san-francisco",
  "San Francisco",
  1971,
  "Blue Note",
  "hutcherson,harold-land",
  "hutcherson:vib;harold-land:ts, oboe, fl;mickey-roker:ds;joe-sample:p, ep;john-williams-2:b"
 ],
 [
  "natural-illusions",
  "Natural Illusions",
  1972,
  "Blue Note",
  "hutcherson",
  "hjones:p;wade-marcus:arr;seymour-barab:cello;julien-barber:vln;seymour-berman:vln;gene-bertoncini:g;gene-bianco:harpsichord;phil-bodner:fl;rcarter:b;dejohnette:ds;george-duvivier:b;hutcherson:vib;hubert-laws:fl;john-leone:bassoon;george-marge:oboe;romeo-penque:fl;aaron-rosand:vln;daniel-trimboli:fl"
 ],
 [
  "live-at-montreux-2",
  "Live at Montreux",
  1973,
  "Blue Note",
  "hutcherson",
  "hotep-cecil-barnard:p;drummond:b;larry-hancock:ds;hutcherson:vib;wshaw:tp"
 ],
 [
  "cirrus",
  "Cirrus",
  1974,
  "Blue Note",
  "hutcherson",
  "manny-boyd:woodwind;drummond:b;larry-hancock:perc;william-henderson:p;hutcherson:arr, perc;harold-land:woodwind;kenneth-nash:perc;wshaw:tp"
 ],
 [
  "linger-lane",
  "Linger Lane",
  1975,
  "Blue Note",
  "hutcherson",
  "bobbye-hall:perc;hutcherson:vib;hmason:ds;jerry-peters:ep;rainey:b;john-rowin:g;ewatts:reeds"
 ],
 [
  "montara",
  "Montara",
  1975,
  "Blue Note",
  "hutcherson",
  "dale-oehler:arr;brashear:tp;dennis-budimir:g;chuck-domanico:b;fred-jackson:fl, ts;plas-johnson:ss, fl;ralph-macdonald:perc;hmason:perc;bobby-matos:perc;larry-nash:ep;johnny-palomo:perc;victor-pantoja:perc;ewatts:ts, fl;hutcherson:arr;eddie-cano:p;david-troncoso:b;willie-bobo:perc;blue-mitchell:tp"
 ],
 [
  "waiting",
  "Waiting",
  1976,
  "Blue Note",
  "hutcherson",
  "manny-boyd:fl, sax;cables:p;hadley-caliman:fl;hutcherson:vib;james-leary-iii:b;eddie-marshall:ds;kenneth-nash:perc"
 ],
 [
  "the-view-from-the-inside",
  "The View From the Inside",
  1977,
  "Blue Note",
  "hutcherson",
  "manny-boyd:sax;hutcherson:vib, arr;james-leary:b;eddie-marshall:perc;larry-nash:p"
 ],
 [
  "montgomeryland",
  "Montgomeryland",
  1960,
  "Pacific Jazz",
  "monk-montgomery,wes-montgomery,buddy-montgomery,harold-land,pony-poindexter,louis-hayes,tony-bazley",
  "louis-hayes:ds;buddy-montgomery:p;monk-montgomery:b;wes-montgomery:g;pony-poindexter:as;tony-bazley:ds;harold-land:ts"
 ],
 [
  "the-incredible-jazz-guitar-of-wes-montgomery",
  "The Incredible Jazz Guitar of Wes Montgomery",
  1960,
  "Riverside",
  "wes-montgomery",
  "tommy-flanagan:p;albert-tootie-heath:ds;pheath:b;wes-montgomery:g"
 ],
 [
  "movin-along",
  "Movin' Along",
  1961,
  "Riverside",
  "wes-montgomery",
  "james-clay:fl, ts;feldman:p;louis-hayes:ds;sjones:b;wes-montgomery:g, b"
 ],
 [
  "so-much-guitar",
  "So Much Guitar!",
  1961,
  "Riverside",
  "wes-montgomery",
  "ray-barretto:perc;rcarter:b;lex-humphries:ds;hjones:p;wes-montgomery:g"
 ],
 [
  "bags-meets-wes",
  "Bags Meets Wes!",
  1962,
  "Riverside",
  "mjackson,wes-montgomery",
  "mjackson:vib;pjjones:ds;sjones:b;wkelly:p;wes-montgomery:g"
 ],
 [
  "full-house",
  "Full House",
  1962,
  "Riverside",
  "wes-montgomery",
  "pchambers:b;cobb:ds;johnny-griffin:ts;wkelly:p;wes-montgomery:g"
 ],
 [
  "boss-guitar",
  "Boss Guitar",
  1963,
  "Riverside",
  "wes-montgomery",
  "cobb:ds;wes-montgomery:g;melvin-rhyne:org"
 ],
 [
  "fusion",
  "Fusion!",
  1963,
  "Riverside",
  "wes-montgomery",
  "jimmy-jones:arr, cond;gloria-agostini:harp;phil-bodner:woodwind;alfred-brown:vln;kenny-burrell:g;mac-ceppos:vln;milt-hinton:b;dick-hyman:p;osie-johnson:ds;hjones:p;leo-kruczek:vln;harry-lookofsky:vln;charles-mccracken:cello;wes-montgomery:g;kermit-moore:cello;david-nadien:vln;gene-orloff:vln;raoul-polikian:vln;sam-rand:vln;george-ricci:cello;margaret-ross:harp;sylvan-shulman:vln;isadore-zir:vln"
 ],
 [
  "movin-wes",
  "Movin’ Wes",
  1964,
  "Verve",
  "wes-montgomery",
  "johnny-pate:arr, cond;willie-bobo:perc;don-butterfield:tuba;jimmy-cleveland:tb;cranshaw:b;urbie-green:tb;quentin-jackson:tb;wes-montgomery:guitar family;harvey-philips:tuba;jerome-richardson:woodwind;ernie-royal:tp;bobby-scott:p;grady-tate:ds;clark-terry:tp;chauncey-welsch:tb;snooky-young:tp"
 ],
 [
  "smokin-at-the-half-note",
  "Smokin’ at the Half Note",
  1965,
  "Verve",
  "the-wynton-kelly-trio,wes-montgomery",
  "pchambers:b;cobb:ds;wkelly:p;wes-montgomery:g"
 ],
 [
  "bumpin",
  "Bumpin’",
  1965,
  "Verve",
  "wes-montgomery",
  "don-sebesky:arr, cond;candido:perc;harold-coletta:vln;cranshaw:b;paul-gershman:vln;roger-kellaway:p;harry-lookofsky:vln;charles-mccracken:cello;helcio-milito:ds;wes-montgomery:g;gene-orloff:vln;george-ricci:cello, vln;margaret-ross:harp;grady-tate:ds;jack-jennings:vib"
 ],
 [
  "straight-no-chaser-2",
  "Straight, No Chaser",
  1965,
  "",
  "wes-montgomery",
  "han-bennink:ds;pim-jacobs:p;ruud-jacobs:b;wes-montgomery:g;clark-terry:tp"
 ],
 [
  "tequila",
  "Tequila",
  1966,
  "Verve",
  "wes-montgomery",
  "claus-ogerman:arr, cond;ray-barretto:perc;rcarter:b;wes-montgomery:g;grady-tate:ds;george-devens:vib;paul-gershman:vln;emanuel-green:vln;harry-lookofsky:vln;charles-mccracken:cello;gene-orloff:vln;george-ricci:cello"
 ],
 [
  "jimmy-and-wes-the-dynamic-duo",
  "Jimmy & Wes: The Dynamic Duo",
  1966,
  "Verve",
  "jimmy-smith,wes-montgomery",
  "rdavis:b;wes-montgomery:g;jimmy-smith:org;grady-tate:ds;oliver-nelson:cond;bob-ashton:reeds;danny-bank:reeds;jimmy-cleveland:tb;jerry-dodgion:reeds;quentin-jackson:tb;melba-liston:tb;jimmy-maxwell:tp;joe-newman:tp;jerome-richardson:reeds;ernie-royal:tp;tony-studd:tb;clark-terry:flh, tp;phil-woods:reeds;ray-barretto:perc;dick-hixson:tb"
 ],
 [
  "california-dreaming",
  "California Dreaming",
  1966,
  "Verve",
  "wes-montgomery",
  "don-sebesky:cond, arr;wayne-andre:tb;ray-barretto:perc;ray-beckenstein:fl, sax;jim-buffington:frh;don-butterfield:tuba;mel-davis:tp;rdavis:b;bernie-glow:tp;hancock:p;wes-montgomery:g;jimmy-nottingham:tp;bucky-pizzarelli:g;grady-tate:ds;bill-watrous:tb;stan-webb:cl, sax;al-casamenti:g;wally-kane:sax"
 ],
 [
  "space-flight",
  "Space Flight",
  1960,
  "Argo",
  "sam-lazar,grant-green",
  "willie-dixon:b;grant-green:g;sam-lazar:org;chauncey-williams:ds"
 ],
 [
  "sunday-mornin",
  "Sunday Mornin’",
  1961,
  "Blue Note",
  "grant-green",
  "ben-dixon:perc;kenny-drew:p;grant-green:g;ben-tucker:b"
 ],
 [
  "grants-first-stand",
  "Grant’s First Stand",
  1961,
  "Blue Note",
  "grant-green",
  "ben-dixon:perc;grant-green:g;baby-face-willette:org"
 ],
 [
  "reaching-out",
  "Reaching Out",
  1961,
  "Jazztime",
  "the-dave-bailey-quintet",
  "dave-bailey:ds;billy-gardner:p;grant-green:g;frank-haynes:ts;ben-tucker:b"
 ],
 [
  "green-street",
  "Green Street",
  1961,
  "Blue Note",
  "grant-green",
  "dave-bailey:ds;grant-green:g;ben-tucker:b"
 ],
 [
  "feelin-the-spirit",
  "Feelin’ the Spirit",
  1963,
  "Blue Note",
  "grant-green",
  "grant-green:g;hancock:p;higgins:ds;garvin-masseaux:perc;butch-warren:b"
 ],
 [
  "am-i-blue",
  "Am I Blue",
  1963,
  "Blue Note",
  "grant-green",
  "johnny-coles:tp;ben-dixon:ds;grant-green:g;jhenderson:ts;john-patton:org"
 ],
 [
  "the-latin-bit",
  "The Latin Bit",
  1963,
  "Blue Note",
  "grant-green",
  "johnny-acea:p;willie-bobo:ds;grant-green:g;wendell-marshall:b;garvin-masseaux:shekere;carlos-patato-valdes:perc"
 ],
 [
  "idle-moments",
  "Idle Moments",
  1964,
  "Blue Note",
  "grant-green",
  "cranshaw:b;grant-green:g;al-harewood:ds;jhenderson:ts;hutcherson:vib;duke-pearson:p"
 ],
 [
  "talkin-about",
  "Talkin’ About",
  1965,
  "Blue Note",
  "grant-green",
  "grant-green:g;elvin:ds;lyoung:org"
 ],
 [
  "his-majesty-king-funk",
  "His Majesty King Funk",
  1965,
  "Verve",
  "grant-green",
  "candido:perc;ben-dixon:ds;grant-green:g;harold-vick:ts;lyoung:org"
 ],
 [
  "i-want-to-hold-your-hand",
  "I Want to Hold Your Hand",
  1966,
  "Blue Note",
  "grant-green",
  "grant-green:g;elvin:ds;mobley:ts;lyoung:org"
 ],
 [
  "street-of-dreams",
  "Street of Dreams",
  1967,
  "Blue Note",
  "grant-green",
  "grant-green:g;hutcherson:vib;elvin:ds;lyoung:org"
 ],
 [
  "goin-west",
  "Goin’ West",
  1969,
  "Blue Note",
  "grant-green",
  "grant-green:g;hancock:p;higgins:ds;workman:b"
 ],
 [
  "alive",
  "Alive!",
  1970,
  "Blue Note",
  "grant-green",
  "joseph-armstrong:perc;claude-bartee:ts;willie-bivens:vib;ronnie-foster:org;grant-green:g;idris-muhammad:ds;neal-creque:org"
 ],
 [
  "kenny-burrell",
  "Kenny Burrell",
  1956,
  "Blue Note",
  "kenny-burrell",
  "kenny-burrell:g;candido:perc;pchambers:b;kclarke:ds;tommy-flanagan:p;oscar-pettiford:b;shadow-wilson:ds;frank-foster:ts"
 ],
 [
  "north-south-east-wess",
  "North, South, East... Wess",
  1956,
  "Savoy Records",
  "frank-wess,frank-foster,henry-coker,benny-powell,kenny-burrell,eddie-jones,kclarke",
  "kenny-burrell:g;kclarke:ds;henry-coker:tb;frank-foster:ts;eddie-jones:b;benny-powell:tb;frank-wess:woodwind"
 ],
 [
  "opus-in-swing",
  "Opus in Swing",
  1956,
  "Savoy Records",
  "kenny-burrell",
  "kclarke:ds;eddie-jones:b;frank-wess:fl"
 ],
 [
  "introducing-kenny-burrell",
  "Introducing Kenny Burrell",
  1956,
  "Blue Note",
  "kenny-burrell",
  "kenny-burrell:g;candido:perc;pchambers:b;kclarke:ds;tommy-flanagan:p"
 ],
 [
  "2-guitars",
  "2 Guitars",
  1957,
  "Prestige",
  "kenny-burrell,jimmy-raney",
  "kenny-burrell:g;donald-byrd:tp;mclean:as;jimmy-raney:g;ataylor:ds;mal-waldron:p;doug-watkins:b"
 ],
 [
  "all-day-long",
  "All Day Long",
  1957,
  "Prestige",
  "kenny-burrell",
  "kenny-burrell:g;donald-byrd:tp;tommy-flanagan:p;frank-foster:ts;ataylor:ds;doug-watkins:b"
 ],
 [
  "john-jenkins-with-kenny-burrell",
  "John Jenkins with Kenny Burrell",
  1957,
  "Blue Note",
  "john-jenkins,kenny-burrell",
  "kenny-burrell:g;pchambers:b;sonny-clark:p;john-jenkins:as;dannie-richmond:ds"
 ],
 [
  "all-night-long",
  "All Night Long",
  1957,
  "Prestige",
  "kenny-burrell",
  "kenny-burrell:g;donald-byrd:tp;mobley:ts;jerome-richardson:woodwind;ataylor:ds;mal-waldron:p;doug-watkins:b"
 ],
 [
  "after-hours",
  "After Hours",
  1957,
  "Prestige",
  "kenny-burrell,thad-jones",
  "kenny-burrell:g;pchambers:b;thad-jones:tp;ataylor:ds;mal-waldron:p;frank-wess:ts"
 ],
 [
  "kenny-burrell-2",
  "Kenny Burrell",
  1957,
  "Prestige",
  "kenny-burrell",
  "kenny-burrell:g;tommy-flanagan:p;elvin:ds;cecil-payne:bs;doug-watkins:b"
 ],
 [
  "blue-lights-volume-1",
  "Blue Lights, Volume 1",
  1958,
  "Blue Note",
  "kenny-burrell",
  "blakey:ds;tina-brooks:ts;kenny-burrell:g;junior-cook:ts;sjones:b;duke-jordan:p;louis-smith:tp;timmons:p"
 ],
 [
  "blue-lights-volume-2",
  "Blue Lights, Volume 2",
  1958,
  "Blue Note",
  "kenny-burrell",
  "blakey:ds;kenny-burrell:g;sjones:b;duke-jordan:p;louis-smith:tp;tina-brooks:ts;junior-cook:ts;timmons:p"
 ],
 [
  "on-view-at-the-five-spot-cafe",
  "On View at the Five Spot Cafe",
  1959,
  "Blue Note",
  "kenny-burrell",
  "blakey:ds;tina-brooks:ts;kenny-burrell:g;timmons:p;ben-tucker:b;sir-roland-hanna:p"
 ],
 [
  "weaver-of-dreams-2",
  "Weaver of Dreams",
  1961,
  "Columbia",
  "kenny-burrell",
  "kenny-burrell:g"
 ],
 [
  "kenny-burrell-and-john-coltrane",
  "Kenny Burrell & John Coltrane",
  1963,
  "New Jazz",
  "kenny-burrell,coltrane",
  "kenny-burrell:g;pchambers:b;cobb:ds;coltrane:ts;tommy-flanagan:p"
 ],
 [
  "western-suite",
  "Western Suite",
  1960,
  "Atlantic",
  "jimmy-giuffre,bob-brookmeyer,jim-hall",
  "bob-brookmeyer:tb, p;jimmy-giuffre:cl, reeds;jim-hall:g"
 ],
 [
  "to-sweden-with-love",
  "To Sweden With Love",
  1964,
  "Atlantic",
  "the-art-farmer-quartet,jim-hall",
  "art-farmer:flh;jim-hall:g;pete-la-roca:ds;steve-swallow:b"
 ],
 [
  "live-at-the-half-note-2",
  "\"Live\" at the Half-Note",
  1964,
  "Atlantic",
  "the-art-farmer-quartet,jim-hall",
  "art-farmer:flh;jim-hall:g;walter-perkins:ds;steve-swallow:b"
 ],
 [
  "its-nice-to-be-with-you-jim-hall-in-berlin",
  "It’s Nice to Be With You - Jim Hall in Berlin",
  1969,
  "MPS",
  "jim-hall",
  "jim-hall:g;daniel-humair:ds;jimmy-woode:b"
 ],
 [
  "concierto",
  "Concierto",
  1975,
  "CTI",
  "jim-hall",
  "don-sebesky:arr, cond;chet-baker:tp;rcarter:b;paul-desmond:as;steve-gadd:ds;jim-hall:g;sir-roland-hanna:p"
 ],
 [
  "big-blues",
  "Big Blues",
  1978,
  "CTI",
  "art-farmer,jim-hall",
  "david-matthews:arr;art-farmer:flh;steve-gadd:ds;jim-hall:g;mike-mainieri:vib"
 ],
 [
  "studio-trieste",
  "Studio Trieste",
  1982,
  "CTI",
  "chet-baker,jim-hall,hubert-laws",
  "don-sebesky:arr;chet-baker:flh, tp, brass;jorge-dalto:key;sammy-figueroa:perc;steve-gadd:ds;jim-hall:g;gary-king:b;barron:p, key;hubert-laws:fl;george-mraz:b;jack-wilkins:g"
 ],
 [
  "live-at-village-west",
  "Live at Village West",
  1984,
  "Concord Jazz",
  "rcarter,jim-hall",
  "rcarter:b;jim-hall:g"
 ],
 [
  "jim-halls-three",
  "Jim Hall's Three",
  1986,
  "Concord Records",
  "jim-hall",
  "jim-hall:g;steve-laspina:b;akira-tanaka:ds"
 ],
 [
  "where-would-i-be",
  "... Where Would I Be?",
  1991,
  "Milestone",
  "jim-hall",
  "ben-aronov:p;malcolm-cecil:b;jim-hall:g;airto:perc"
 ],
 [
  "loose-blues",
  "Loose Blues",
  1992,
  "Milestone",
  "bevans",
  "rcarter:b;bevans:p;jim-hall:g;pjjones:ds;zoot-sims:ts"
 ],
 [
  "first-edition",
  "First Edition",
  1992,
  "Concord Records",
  "george-shearing,jim-hall",
  "jim-hall:g;george-shearing:p"
 ],
 [
  "subsequently",
  "Subsequently",
  1992,
  "MusicMasters Jazz",
  "jim-hall",
  "terry-clarke:ds;larry-goldings:p, org;jim-hall:g;steve-laspina:b;rasmus-lee:ts;toots-thielemans:harmonica"
 ],
 [
  "something-special",
  "Something Special",
  1993,
  "Music Masters Jazz",
  "jim-hall",
  "larry-goldings:p;jim-hall:g;steve-laspina:b"
 ],
 [
  "all-across-the-city",
  "All Across the City",
  1995,
  "Concord Jazz",
  "jim-hall",
  "terry-clarke:ds;gil-goldstein:key;jim-hall:g;steve-laspina:b"
 ],
 [
  "bright-size-life",
  "Bright Size Life",
  1976,
  "ECM Records",
  "pat-metheny",
  "bob-moses:ds;jaco-pastorius:b"
 ],
 [
  "watercolors",
  "Watercolors",
  1977,
  "ECM Records",
  "pat-metheny",
  "danny-gottlieb:ds;lyle-mays:p;pat-metheny:g;eberhard-weber:b"
 ],
 [
  "new-chautauqua",
  "New Chautauqua",
  1979,
  "ECM Records",
  "pat-metheny",
  "pat-metheny:g, b, harp guitar"
 ],
 [
  "80-81",
  "80/81",
  1980,
  "ECM Records",
  "pat-metheny",
  "michael-brecker:ts;dejohnette:ds;charlie-haden:b;pat-metheny:g;dewey-redman:ts"
 ],
 [
  "as-falls-wichita-so-falls-wichita-falls",
  "As Falls Wichita, So Falls Wichita Falls",
  1981,
  "ECM Records",
  "pat-metheny,lyle-mays",
  "lyle-mays:org, p, key;pat-metheny:g;nana-vasconcelos:ds, vo, perc"
 ],
 [
  "under-fire-original-motion-picture-sound-track",
  "Under Fire: Original Motion Picture Sound Track",
  1983,
  "Warner Bros. Records",
  "jerry-goldsmith",
  "jerry-goldsmith:cond"
 ],
 [
  "rejoicing",
  "Rejoicing",
  1984,
  "ECM Records",
  "pat-metheny,charlie-haden,higgins",
  "charlie-haden:b;higgins:ds;pat-metheny:g"
 ],
 [
  "song-x",
  "Song X",
  1986,
  "Geffen",
  "pat-metheny,ornette-coleman",
  "denardo-coleman:perc, electronic drum set;ornette-coleman:as, vln;dejohnette:ds;charlie-haden:b;pat-metheny:g, guitar synthesizer"
 ],
 [
  "different-trains-electric-counterpoint",
  "Different Trains / Electric Counterpoint",
  1989,
  "Elektra Nonesuch",
  "steve-reich,kronos-quartet,pat-metheny",
  "hank-dutt:vln;david-harrington:vln;joan-jeanrenaud:cello;john-sherba:vln;pat-metheny:g"
 ],
 [
  "question-and-answer",
  "Question and Answer",
  1990,
  "Geffen",
  "pat-metheny,holland,roy-haynes",
  "roy-haynes:ds;holland:b;pat-metheny:g"
 ],
 [
  "parallel-realities-live",
  "Parallel Realities Live…",
  1992,
  "Jazz Door",
  "dejohnette,pat-metheny,hancock,holland",
  "dejohnette:ds;hancock:key;holland:b;pat-metheny:g"
 ],
 [
  "secret-story",
  "Secret Story",
  1992,
  "Geffen",
  "pat-metheny",
  "mike-townend:arr;jeremy-lubbock:cond;charlie-haden:b;armando-marcal:perc;pat-metheny:key, g, p, ep, arr, b, perc, guitar synthesizer, sitar, electric sitar, synclavier;nana-vasconcelos:vo, perc;lyle-mays:p;steve-ferrone:ds;danny-gottlieb:perc;mark-ledford:vo;gil-goldstein:p, cond, accordion;will-lee:b;steve-rodby:b;paul-wertico:ds;sammy-merendino:ds;andy-findon:fl;toots-thielemans:harmonica;dave-bargeron:tb, tuba;john-clark:frh;anthony-jackson:b;ryan-kisor:flh, tp;tom-bones-malone:tb;mike-metheny:flh, tp;michael-philip-mossman:flh, tp;dave-taylor:tb;akiko-yano:vo;skaila-kanga:harp"
 ],
 [
  "zero-tolerance-for-silence",
  "Zero Tolerance for Silence",
  1994,
  "DGC Records",
  "pat-metheny",
  "pat-metheny:g"
 ],
 [
  "summertime-2",
  "Summertime",
  1994,
  "Bugsy Records",
  "scofield,pat-metheny",
  "pat-metheny:g;scofield:g;bill-stewart:ds;steve-swallow:b;peter-erskine:ds;bill-frisell:g;marc-johnson:b"
 ],
 [
  "i-can-see-your-house-from-here",
  "I Can See Your House From Here",
  1994,
  "Blue Note",
  "scofield,pat-metheny",
  "pat-metheny:guitar family;scofield:g;bill-stewart:ds;steve-swallow:b"
 ],
 [
  "extrapolation",
  "Extrapolation",
  1969,
  "Marmalade",
  "mclaughlin",
  "mclaughlin:g;brian-odgers:b;tony-oxley:ds;john-surman:sax"
 ],
 [
  "my-goals-beyond",
  "My Goal’s Beyond",
  1971,
  "Douglas",
  "mclaughlin",
  "cobham:ds, perc;goodman:vln;charlie-haden:b;liebman:fl, ss;mahalakshmi:tanpura;mclaughlin:g;airto:perc;badal-roy:perc"
 ],
 [
  "where-fortune-smiles",
  "Where Fortune Smiles",
  1971,
  "Dawn",
  "mclaughlin,john-surman,karl-berger,stu-martin,holland",
  "karl-berger:vib, p;holland:b;stu-martin:ds, perc;mclaughlin:g;john-surman:reeds"
 ],
 [
  "love-devotion-surrender",
  "Love Devotion Surrender",
  1973,
  "Columbia",
  "carlos-santana,mclaughlin",
  "alias:ds;cobham:ds;hammer:ds;mclaughlin:g, p, arr;armando-peraza:perc;doug-rauch:b;carlos-santana:g, arr, guitar family;michael-shrieve:ds;lyoung:org"
 ],
 [
  "inner-worlds",
  "Inner Worlds",
  1976,
  "Columbia",
  "mahavishnu,mclaughlin",
  "ralphe-armstrong:b;stu-goldberg:p, org, vo, key, minimoog, string synthesizer;mclaughlin:g, vo, guitar synthesizer, 12 string guitar;narada-michael-walden:ds, vo, p, vib, org, perc, timpani, shakers, bell"
 ],
 [
  "electric-guitarist",
  "Electric Guitarist",
  1978,
  "CBS",
  "mclaughlin",
  "cobham:ds;stu-goldberg:key, org, p;goodman:vln;mclaughlin:g;fernando-saunders:b;tom-coster:org;neil-jason:b;alyrio-lima:perc;armando-peraza:perc;carlos-santana:g;narada-michael-walden:ds;alphonso-johnson:b, bass synthesizer;patrice-rushen:p;david-sanborn:sax;tony-smith:ds;sclarke:b;corea:key, ep;dejohnette:ds;jack-bruce:b;tony:ds"
 ],
 [
  "friday-night-in-san-francisco",
  "Friday Night in San Francisco",
  1981,
  "Philips",
  "paco-de-lucia,al-di-meola,mclaughlin",
  "al-di-meola:g;paco-de-lucia:g;mclaughlin:g"
 ],
 [
  "music-spoken-here",
  "Music Spoken Here",
  1982,
  "Warner Bros. Records",
  "mclaughlin",
  "tommy-campbell:ds;jean-paul-celea:b;francois-couturier:key;katia-labeque:p;mclaughlin:g"
 ],
 [
  "passion-grace-and-fire",
  "Passion, Grace & Fire",
  1983,
  "Columbia",
  "paco-de-lucia,al-di-meola,mclaughlin",
  "al-di-meola:g;paco-de-lucia:g;mclaughlin:g"
 ],
 [
  "adventures-in-radioland",
  "Adventures in Radioland",
  1986,
  "Relativity Records",
  "mclaughlin,mahavishnu",
  "bevans:key"
 ],
 [
  "concerto-for-guitar-and-orch-and-duos-for-guitar-and-piano",
  "Concerto for Guitar & Orch and Duos for Guitar & Piano",
  1990,
  "CBS",
  "mclaughlin",
  "michael-tilson-thomas:cond;mclaughlin:g;michael-gibbs:arr;katia-labeque:p"
 ],
 [
  "tokyo-live",
  "Tokyo Live",
  1994,
  "Verve",
  "the-free-spirits,mclaughlin",
  "dennis-chambers:ds;joey-defrancesco:org;mclaughlin:g"
 ],
 [
  "after-the-rain",
  "After the Rain",
  1995,
  "Verve",
  "mclaughlin,elvin,joey-defrancesco",
  "joey-defrancesco:org;elvin:ds;mclaughlin:g"
 ],
 [
  "the-promise",
  "The Promise",
  1995,
  "Verve",
  "mclaughlin",
  "jeff-beck:g;tony-hymas:key;mclaughlin:g, key;pino-palladino:b;dennis-chambers:ds;joey-defrancesco:org, tp;al-di-meola:g;paco-de-lucia:g;alias:perc;michael-brecker:ts;trilok-gurtu:perc;zakir-hussain:perc;vinnie-colaiuta:ds;sting:b;david-sanborn:as"
 ],
 [
  "brasamba",
  "Brasamba!",
  1962,
  "Fontana",
  "bud-shank,clare-fischer,joe-pass",
  "clare-fischer:p;chuck-flores:perc;milt-holland:perc;joe-pass:g;ralph-pena:b;bud-shank:woodwind"
 ],
 [
  "sounds-of-synanon",
  "Sounds of Synanon",
  1962,
  "Pacific Jazz",
  "joe-pass",
  "dave-allan:tp;ronald-clark:b;bill-crawford:ds;greg-dykes:baritone horn;candy-latson:perc;joe-pass:g;arnold-ross:p"
 ],
 [
  "catch-me",
  "Catch Me!",
  1963,
  "Pacific Jazz",
  "joe-pass,clare-fischer",
  "colin-bailey:ds;clare-fischer:org, p;joe-pass:g;albert-stinson:b;larry-bunker:ds;ralph-pena:b"
 ],
 [
  "for-django",
  "For Django",
  1964,
  "Victor",
  "joe-pass",
  "colin-bailey:ds;jim-hughart:b;joe-pass:g;john-pisano:g"
 ],
 [
  "joy-spring",
  "Joy Spring",
  1964,
  "",
  "joe-pass",
  "colin-bailey:perc;jim-hughart:b;joe-pass:g;mike-wofford:p"
 ],
 [
  "the-stones-jazz",
  "The Stones Jazz",
  1967,
  "World Pacific",
  "joe-pass",
  "bob-florence:arr"
 ],
 [
  "intercontinental",
  "Intercontinental",
  1970,
  "MPS",
  "joe-pass",
  "kenny-clare:ds;joe-pass:g;eberhard-weber:b"
 ],
 [
  "better-days",
  "Better Days",
  1971,
  "Gwyn Records",
  "joe-pass",
  "ray-brown:b;conte-candoli:flh, tp;milt-holland:perc;jjjohnson:tb;carol-kaye:b;earl-palmer:ds;joe-pass:g;joe-sample:p;tom-scott:fl, ts"
 ],
 [
  "take-love-easy",
  "Take Love Easy",
  1974,
  "Pablo",
  "ella-fitzgerald,joe-pass",
  "joe-pass:g;ella-fitzgerald:vo"
 ],
 [
  "the-trio-2",
  "The Trio",
  1974,
  "Pablo",
  "oscar-peterson,joe-pass,niels-henning-rsted-pedersen",
  "joe-pass:g;niels-henning-rsted-pedersen:b;oscar-peterson:p"
 ],
 [
  "virtuoso",
  "Virtuoso",
  1974,
  "Pablo",
  "joe-pass",
  "joe-pass:g"
 ],
 [
  "joe-pass-at-the-montreux-jazz-festival-1975",
  "Joe Pass at the Montreux Jazz Festival 1975",
  1975,
  "Pablo",
  "joe-pass",
  "joe-pass:g"
 ],
 [
  "happy-time",
  "Happy Time",
  1975,
  "Pablo",
  "roy-eldridge,oscar-peterson,joe-pass,ray-brown,eddie-locke",
  "ray-brown:b;roy-eldridge:tp;eddie-locke:perc;joe-pass:g;oscar-peterson:p"
 ],
 [
  "fitzgerald-and-pass-again",
  "Fitzgerald and Pass… Again",
  1976,
  "Pablo",
  "ella-fitzgerald,joe-pass",
  "joe-pass:g;ella-fitzgerald:vo"
 ],
 [
  "the-big-3",
  "The Big 3",
  1976,
  "Pablo",
  "mjackson,joe-pass,ray-brown",
  "ray-brown:b;mjackson:vib;joe-pass:g"
 ],
 [
  "strings-and-keys",
  "Strings and Keys",
  1953,
  "Debut",
  "charles-mingus,nadi-qamar",
  "charles-mingus:b, p;nadi-qamar:p"
 ],
 [
  "jazz-collaborations-vol-i",
  "Jazz Collaborations, Vol. I",
  1955,
  "Debut",
  "charles-mingus,thad-jones",
  "john-dennis:p;thad-jones:tp;charles-mingus:b;roach:ds"
 ],
 [
  "jazzical-moods",
  "Jazzical Moods",
  1955,
  "Period Records",
  "charles-mingus,john-laporta",
  "clem-derosa:ds, perc;john-laporta:as, cl;teo-macero:ts, bs;charles-mingus:p, b;thad-jones:tp"
 ],
 [
  "the-charles-mingus-quintet-max-roach",
  "The Charles Mingus Quintet + Max Roach",
  1955,
  "Fantasy",
  "charles-mingus,roach",
  "charles-mingus:arr"
 ],
 [
  "move",
  "Move!",
  1956,
  "Savoy Records",
  "the-red-norvo-trio,tal-farlow,charles-mingus",
  "tal-farlow:g;charles-mingus:b;red-norvo:vib"
 ],
 [
  "jazz-composers-workshop",
  "Jazz Composers Workshop",
  1956,
  "Savoy Records",
  "charles-mingus",
  "george-barrow:sax;john-laporta:reeds;teo-macero:sax, ts;charles-mingus:b;rudy-nichols:ds;mal-waldron:p;wally-cirillo:p;kclarke:ds"
 ],
 [
  "pithecanthropus-erectus",
  "Pithecanthropus Erectus",
  1956,
  "Atlantic",
  "charles-mingus",
  "willie-jones:ds;mclean:as;charles-mingus:b;j-r-monterose:ts;mal-waldron:p"
 ],
 [
  "mingus-at-the-bohemia",
  "Mingus at the Bohemia",
  1956,
  "Debut",
  "charles-mingus",
  "george-barrow:ts;eddie-bert:tb;willie-jones:ds;charles-mingus:b, arr;mal-waldron:p;roach:ds"
 ],
 [
  "four-trombones",
  "Four Trombones",
  1957,
  "Debut",
  "kwinding,jjjohnson,bennie-green,willie-dennis,jlewis,charles-mingus",
  "willie-dennis:tb;bennie-green:tb;jjjohnson:tb;jlewis:p;charles-mingus:b;ataylor:ds;kwinding:tb"
 ],
 [
  "a-modern-jazz-symposium-of-music-and-poetry-with-charles-mingus",
  "A Modern Jazz Symposium of Music and Poetry With Charles Mingus",
  1957,
  "Bethlehem Records",
  "charles-mingus",
  "shafi-hadi:sax;jimmy-knepper:tb;charles-mingus:b;dannie-richmond:ds;clarence-shaw:tp;bill-hardman:tp;horace-parlan:p"
 ],
 [
  "east-coasting",
  "East Coasting",
  1957,
  "Parlophone",
  "charles-mingus",
  "bevans:p;shafi-hadi:sax;jimmy-knepper:tb;charles-mingus:b;dannie-richmond:ds;clarence-shaw:tp"
 ],
 [
  "the-clown",
  "The Clown",
  1957,
  "Atlantic",
  "charles-mingus",
  "shafi-hadi:as, ts;jimmy-knepper:tb;wade-legge:p;charles-mingus:b;dannie-richmond:ds;curtis-porter:as, ts;jean-shepherd:vo"
 ],
 [
  "mingus-ah-um",
  "Mingus Ah Um",
  1959,
  "Columbia",
  "charles-mingus",
  "booker-ervin:ts;shafi-hadi:ts, as;john-handy:as, ts, cl;jimmy-knepper:tb;charles-mingus:b;horace-parlan:p;dannie-richmond:ds;willie-dennis:tb"
 ],
 [
  "jazz-portraits-mingus-in-wonderland",
  "Jazz Portraits: Mingus in Wonderland",
  1959,
  "United Artists",
  "charles-mingus",
  "booker-ervin:ts;john-handy:as;charles-mingus:b;dannie-richmond:ds;richard-wyands:p"
 ],
 [
  "charles-mingus-presents-charles-mingus",
  "Charles Mingus Presents Charles Mingus",
  1960,
  "Candid",
  "charles-mingus",
  "ted-curson:tp;eric-dolphy:as, bcl;charles-mingus:b, arr, vo;dannie-richmond:ds, vo"
 ],
 [
  "all-blues",
  "All Blues",
  1974,
  "CTI",
  "rcarter",
  "rcarter:b;cobham:perc;sir-roland-hanna:p;jhenderson:ts;richard-tee:ep"
 ],
 [
  "spanish-blue-2",
  "Spanish Blue",
  1975,
  "Columbia",
  "rcarter",
  "jay-berliner:g;rcarter:b;cobham:ds;sir-roland-hanna:p, ep;hubert-laws:fl;ralph-macdonald:perc;leon-pendarvis:ep"
 ],
 [
  "anything-goes",
  "Anything Goes",
  1975,
  "Kudu",
  "rcarter",
  "rcarter:arr, b;michael-brecker:ts;randy-brecker:flh, tp;george-devens:perc;eric-gale:g;don-grolnick:ep;arthur-jenkins:perc;hubert-laws:fl;ralph-macdonald:perc;barry-rogers:tb;al-rubin:flh, tp;david-sanborn:as;richard-tee:org;phil-woods:as;patti-austin:vo;marilyn-jackson:vo;maeretha-stewart:vo;steve-gadd:ds;jimmy-madison:ds"
 ],
 [
  "recorded-live-at-jimmys",
  "Recorded Live at Jimmy's",
  1975,
  "RCA",
  "michel-legrand,phil-woods,rcarter,grady-tate,george-davis",
  "michel-legrand:arr, cond, p;rcarter:b;george-davis:g;grady-tate:ds;phil-woods:reeds"
 ],
 [
  "pastels",
  "Pastels",
  1976,
  "Milestone",
  "rcarter",
  "rcarter:arr, b;don-sebesky:arr, cond;virginia-baker:vln;arthur-bauch:vln;myra-bucky:vln;fei-pang-ching:vln;denis-de-coteau:vln;ronald-erickson:vln;daniel-kobialka:vln;garfield-moore:cello;kermit-moore:cello;roy-oakley-jr:vln;melinda-ross:cello;nathan-rubin:vln;emily-van-valkenburgh:vln;mark-volkert:vln;daniel-yale:vln;barron:p;hmason:ds;hugh-mccracken:g"
 ],
 [
  "yellow-and-green",
  "Yellow & Green",
  1976,
  "CTI",
  "rcarter",
  "rcarter:arr, b, perc;barron:p;cobham:ds;hugh-mccracken:g;don-grolnick:p;dom-um-romao:perc"
 ],
 [
  "third-plane",
  "Third Plane",
  1978,
  "JVC",
  "rcarter",
  "rcarter:b;hancock:p;tony:ds"
 ],
 [
  "a-song-for-you-2",
  "A Song for You",
  1978,
  "Milestone",
  "rcarter",
  "rcarter:arr, b;jonathan-abramowitz:cello;jay-berliner:g;dejohnette:ds;richard-locker:cello;ralph-macdonald:perc;charles-mccracken:cello;kermit-moore:cello;leon-pendarvis:p;barron:p"
 ],
 [
  "peg-leg",
  "Peg Leg",
  1978,
  "Milestone",
  "rcarter",
  "robert-freedman:cond, arr;barron:p;jay-berliner:g;rcarter:b, perc;jerry-dodgion:fl, cl, b, perc;wally-kane:bassoon, fl;george-marge:fl, oboe, cl;briley:ds;charles-russo:cl, bcl;buster-williams:b"
 ],
 [
  "lonnie-smith-featuring-george-benson-ron-carter",
  "Lonnie Smith featuring George Benson, Ron Carter",
  1979,
  "America Records",
  "dr-lonnie-smith,gbenson,rcarter",
  "ralphe-armstrong:b;gbenson:g;rcarter:b;greg-hopkins:tp;joe-lovano:ts;briley:ds;dr-lonnie-smith:keyboard bass"
 ],
 [
  "parade",
  "Parade",
  1979,
  "Milestone",
  "rcarter",
  "rcarter:arr, b;wade-marcus:cond, arr;corea:p;jerry-dodgion:as, cl, fl;jon-faddis:flh, tp;john-frosk:flh, tp;urbie-green:tb;jhenderson:ts;tom-bones-malone:tb;frank-wess:cl, fl, ts;tony:ds"
 ],
 [
  "1-3",
  "1 + 3",
  1979,
  "JVC",
  "rcarter",
  "rcarter:b;hjones:p;tony:ds;hancock:p"
 ],
 [
  "milestone-jazzstars-in-concert",
  "Milestone Jazzstars in Concert",
  1979,
  "Milestone",
  "rcarter,rollins,tyner",
  "rcarter:b;afoster:ds;rollins:ss, ts, arr;tyner:p"
 ],
 [
  "tender-variations-original-soundtrack-aus-dem-film-der-windhund",
  "Tender Variations - Original Soundtrack aus dem Film \"Der Windhund\"",
  1979,
  "Decca Records",
  "chet-baker,cobham,rcarter,larry-coryell,hubert-laws,hubert-rostaing",
  "chet-baker:tp;rene-benedetti:cello;jean-charles-capon:cello;rcarter:b;cobham:perc;larry-coryell:g;herve-derrien:cello;hubert-laws:fl;willy-lockwood:b;francois-rabbath:b;hubert-rostaing:cl;maurice-vander:harpsichord;hubert-varron:cello"
 ],
 [
  "new-york-slick",
  "New York Slick",
  1979,
  "Milestone",
  "rcarter",
  "barron:p;rcarter:b;cobham:ds;art-farmer:flh;jjjohnson:tb;hubert-laws:fl;jay-berliner:g;ralph-macdonald:perc"
 ],
 [
  "chambers-music",
  "Chambers’ Music",
  1956,
  "Jazz West",
  "pchambers",
  "pchambers:b;coltrane:ts;kenny-drew:p;pjjones:ds"
 ],
 [
  "les-jazz-modes",
  "Les Jazz Modes",
  1957,
  "Dawn",
  "jwatkins,charlie-rouse,gildo-mahones,ron-jefferson,oscar-pettiford,pchambers",
  "jwatkins:arr, frh;pchambers:b;ron-jefferson:ds;gildo-mahones:p;janet-putnam:harp;charlie-rouse:ts;eileen-gilbert:vo;oscar-pettiford:b"
 ],
 [
  "kenny-drew-trio",
  "Kenny Drew Trio",
  1957,
  "Riverside",
  "kenny-drew-trio,pchambers,pjjones",
  "pchambers:b;kenny-drew:p;pjjones:ds"
 ],
 [
  "paul-chambers-quintet",
  "Paul Chambers Quintet",
  1957,
  "Blue Note",
  "pchambers,donald-byrd,clifford-jordan,tommy-flanagan,elvin",
  "donald-byrd:tp;pchambers:b;tommy-flanagan:p;elvin:ds;clifford-jordan:ts"
 ],
 [
  "bass-on-top",
  "Bass on Top",
  1957,
  "Blue Note",
  "pchambers",
  "kenny-burrell:g;pchambers:b;hjones:p;ataylor:ds"
 ],
 [
  "go-2",
  "Go",
  1959,
  "Vee-Jay Records",
  "pchambers",
  "cannonball:as;pchambers:b;hubbard:tp;pjjones:ds;wkelly:p;cobb:ds"
 ],
 [
  "1st-bassman",
  "1st Bassman",
  1960,
  "Vee-Jay Records",
  "pchambers",
  "pchambers:b;curtis-fuller:tb;lex-humphries:ds;wkelly:p;yusef-lateef:ts, fl;tommy-turrentine:tp"
 ],
 [
  "jazz-in-japan-recorded-in-tokyo",
  "Jazz in Japan Recorded in Tokyo",
  1965,
  "Vee-Jay Records",
  "toshiko-mariano-and-her-big-band,pchambers,cobb,sleepy-matsumoto,shigeo-suzuki",
  "toshiko-akiyoshi:arr, cond, p;takeshi-aoki:tb;pchambers:b;cobb:ds;tetsuo-fushimi:tp;tadayuki-harada:bs;hino:tp;teruhiko-kataoka:tb;charlie-mariano:as;mitsuhiko-matsumoto:tb;sleepy-matsumoto:ts;akira-miyazawa:ts;hisao-mori:tp;hiroshi-okazaki:as;hiroshi-suzuki:tb;shigeo-suzuki:as;shigeru-takemura:tp"
 ],
 [
  "tune-in",
  "Tune In",
  1969,
  "Milestone Records",
  "karl-berger-company,ed-blackwell,holland,carlos-ward",
  "karl-berger:vib, sarangi;ed-blackwell:ds;holland:b;carlos-ward:fl, as"
 ],
 [
  "improvisations-for-cello-and-guitar",
  "Improvisations for Cello and Guitar",
  1971,
  "ECM Records",
  "holland,derek-bailey",
  "derek-bailey:g;holland:cello"
 ],
 [
  "music-from-two-basses",
  "Music From Two Basses",
  1971,
  "ECM Records",
  "holland,barre-phillips",
  "holland:b, cello, strings;barre-phillips:b"
 ],
 [
  "muun-music-universe-vol-i-the-peace-church-concerts",
  "Muun Music Universe Vol. I - The Peace Church Concerts",
  1975,
  "Creative Music Communication",
  "muun-music-universe,ingrid-sertso,karl-berger,holland",
  "karl-berger:vib, ep, perc;holland:b;betty-macdonald:vln;ilene-marder:fl;bob-moses:perc;tom-schmidt:b;ingrid-sertso:vo, perc;eva-berger:vo;savia-berger:vo"
 ],
 [
  "norman-blake-tut-taylor-sam-bush-butch-robins-vassar-clements-david-holland-jethro-burns",
  "Norman Blake/Tut Taylor/Sam Bush/Butch Robins/Vassar Clements/David Holland/Jethro Burns",
  1975,
  "HDS",
  "norman-blake,tut-taylor,sam-bush,butch-robins,vassar-clements,holland,jethro-burns",
  "norman-blake:g, mandocello;jethro-burns:g, mandolin;sam-bush:mandola, mandolin;vassar-clements:vln;holland:b;butch-robins:banjo;tut-taylor:resonator guitar, mandolin"
 ],
 [
  "dave-holland-sam-rivers",
  "Dave Holland / Sam Rivers",
  1976,
  "Improvising Artists Inc.",
  "holland,sam-rivers",
  "holland:b;sam-rivers:ss, ts"
 ],
 [
  "all-kinds-of-time",
  "All Kinds of Time",
  1976,
  "Sackville",
  "karl-berger,holland",
  "karl-berger:vib, ep, balafon;holland:b"
 ],
 [
  "quartet-at-moers-festival",
  "Quartet: At Moers Festival",
  1976,
  "Ring Records",
  "anthony-braxton,kenny-wheeler,holland,barry-altschul",
  "barry-altschul:ds, perc;anthony-braxton:reeds;holland:b;kenny-wheeler:tp"
 ],
 [
  "vol-2",
  "Vol. 2",
  1977,
  "Improvising Artists Inc.",
  "sam-rivers,holland",
  "holland:b;sam-rivers:fl, p"
 ],
 [
  "gateway-2",
  "Gateway 2",
  1978,
  "ECM Records",
  "abercrombie,holland,dejohnette",
  "abercrombie:guitar family, mandolin;dejohnette:ds, piano accordion;holland:b"
 ],
 [
  "emerald-tears",
  "Emerald Tears",
  1978,
  "ECM Records",
  "holland",
  "holland:b"
 ],
 [
  "life-cycle",
  "Life Cycle",
  1983,
  "ECM Records",
  "holland",
  "holland:cello"
 ],
 [
  "vassar-clements-john-hartford-dave-holland",
  "Vassar Clements, John Hartford, Dave Holland",
  1985,
  "Rounder",
  "vassar-clements,john-hartford,holland",
  "john-hartford:g, vo, banjo;mark-howard:g, banjo;vassar-clements:vln;holland:b"
 ],
 [
  "scratch",
  "Scratch",
  1985,
  "enja",
  "barron,holland,daniel-humair",
  "barron:p;holland:b;daniel-humair:ds"
 ],
 [
  "liberation-music-orchestra",
  "Liberation Music Orchestra",
  1970,
  "Impulse!",
  "charlie-haden",
  "gato-barbieri:cl, ts;carla-bley:p;brother-ah:frh;sam-brown:g;don-cherry:tp, fl;charlie-haden:b;howard-johnson:tuba;michael-mantler:tp;paul-motian:ds, perc;dewey-redman:sax;perry-robinson:cl;roswell-rudd:tb;andrew-cyrille:ds, perc"
 ],
 [
  "closeness-duets",
  "“Closeness” Duets",
  1976,
  "Horizon",
  "charlie-haden",
  "charlie-haden:b;jarrett:p;ornette-coleman:as;acoltrane:harp;paul-motian:perc"
 ],
 [
  "the-golden-number",
  "The Golden Number",
  1977,
  "A&M Records",
  "charlie-haden",
  "don-cherry:fl, tp;charlie-haden:b;archie-shepp:ts;hampton-hawes:p;ornette-coleman:tp"
 ],
 [
  "as-long-as-theres-music",
  "As Long as There’s Music",
  1978,
  "Artists House",
  "charlie-haden,hampton-hawes",
  "charlie-haden:b;hampton-hawes:p"
 ],
 [
  "gitane",
  "Gitane",
  1979,
  "All Life",
  "charlie-haden,christian-escoude",
  "christian-escoude:g;charlie-haden:b"
 ],
 [
  "old-and-new-dreams",
  "Old and New Dreams",
  1979,
  "ECM Records",
  "don-cherry,dewey-redman,charlie-haden,ed-blackwell",
  "don-cherry:p, tp;ed-blackwell:ds;charlie-haden:b;dewey-redman:reeds"
 ],
 [
  "magico",
  "Mágico",
  1980,
  "ECM Records",
  "charlie-haden,jan-garbarek,egberto-gismonti",
  "jan-garbarek:sax;egberto-gismonti:p, guitar family;charlie-haden:b"
 ],
 [
  "folk-songs",
  "Folk Songs",
  1981,
  "ECM Records",
  "charlie-haden,jan-garbarek,egberto-gismonti",
  "jan-garbarek:sax, ss, ts;egberto-gismonti:p, g, guitar family;charlie-haden:b"
 ],
 [
  "time-remembers-one-time-once",
  "Time Remembers One Time Once",
  1983,
  "ECM Records",
  "denny-zeitlin,charlie-haden",
  "charlie-haden:b;denny-zeitlin:p"
 ],
 [
  "the-ballad-of-the-fallen",
  "The Ballad of the Fallen",
  1983,
  "ECM Records",
  "charlie-haden,carla-bley",
  "carla-bley:arr, p;don-cherry:tp;sharon-freeman:frh;mick-goodrick:g;charlie-haden:b;jack-jeffers:tuba;michael-mantler:tp;paul-motian:ds, perc;jim-pepper:woodwind;steve-slagle:woodwind;gary-valente:tb"
 ],
 [
  "first-meeting",
  "First Meeting",
  1986,
  "PAN Music",
  "milcho-leviev,charlie-haden",
  "charlie-haden:b;milcho-leviev:p"
 ],
 [
  "sarabande",
  "Sarabande",
  1987,
  "Sunnyside",
  "fred-hersch,charlie-haden,joey-baron",
  "joey-baron:ds;charlie-haden:b;fred-hersch:p"
 ],
 [
  "quartet-west",
  "Quartet West",
  1987,
  "Verve",
  "charlie-haden",
  "alan-broadbent:p;charlie-haden:b;higgins:ds;ewatts:ts, as, ss, sax"
 ],
 [
  "etudes",
  "Etudes",
  1988,
  "Black Bird",
  "charlie-haden,paul-motian,geri-allen",
  "geri-allen:p;charlie-haden:b;paul-motian:perc"
 ],
 [
  "segments",
  "Segments",
  1989,
  "DIW",
  "geri-allen,charlie-haden,paul-motian",
  "geri-allen:p;charlie-haden:b;paul-motian:ds"
 ],
 [
  "jaco-pastorius",
  "Jaco Pastorius",
  1976,
  "Epic",
  "jaco-pastorius",
  "alias:perc, bell, goblet drum;jaco-pastorius:b, arr;michael-brecker:ts;randy-brecker:tp;peter-graves:tb;hancock:ep, p, cl;howard-johnson:bs;david-sanborn:as;ron-tooley:tp;narada-michael-walden:ds;alex-darqui:ep;lwhite:ds;michael-gibbs:cond;julien-barber:vln;selwart-clarke:vln;harry-cykman:vln;bobby-economou:ds;paul-gershman:vln;harold-kohon:vln;beverly-lauridsen:cello;harry-lookofsky:vln;joe-malin:vln;charles-mccracken:cello;kermit-moore:cello;david-nadien:vln;emanuel-vardi:vln;othello-molineaux:steelpan;shorter:ss;leroy-williams:steelpan;peter-gordon:frh;hubert-laws:fl;arnold-black:vln;alfred-brown:vln;rdavis:b;homer-mensch:b;max-pollikoff:vln;matthew-raimondi:vln;alan-shulman:cello"
 ],
 [
  "ivanhoe-theatre",
  "Ivanhoe Theatre",
  1977,
  "",
  "hancock,jaco-pastorius",
  "hancock:key;jaco-pastorius:b"
 ],
 [
  "word-of-mouth",
  "Word of Mouth",
  1981,
  "Warner Bros. Records",
  "jaco-pastorius",
  "alias:perc;michael-brecker:sax;chuck-findley:tp;hancock:key, p;howard-johnson:tuba;othello-molineaux:steelpan;jaco-pastorius:b;tom-scott:sax;shorter:sax;toots-thielemans:harmonica;robert-thomas-jr:perc"
 ],
 [
  "invitation",
  "Invitation",
  1982,
  "",
  "jaco-pastorius",
  "bob-mintzer:arr, ts;randy-brecker:tp;peter-erskine:ds;othello-molineaux:steelpan;jaco-pastorius:b, arr;toots-thielemans:harmonica;jon-faddis:tp"
 ],
 [
  "invitation-2",
  "Invitation",
  1983,
  "Warner Bros. Records",
  "jaco-pastorius",
  "bob-mintzer:arr, ts;randy-brecker:tp;peter-erskine:ds;othello-molineaux:steelpan;jaco-pastorius:b, arr;toots-thielemans:harmonica;jon-faddis:tp"
 ],
 [
  "brian-melvins-night-food",
  "Brian Melvin's Night Food",
  1985,
  "Timeless Records",
  "brian-melvins-nightfood",
  "aushim-chaudhuri:perc;jon-davis:p;jim-loveless:steelpan;brian-melvin:ds, perc;paul-mousavizadeh:g;jeff-osammon:key;jaco-pastorius:b;rick-smith:sax"
 ],
 [
  "pdb",
  "PDB",
  1986,
  "DIW",
  "jaco-pastorius,kenwood-dennard,hiram-bullock",
  "hiram-bullock:g, key;jaco-pastorius:b, key;kenwood-dennard:perc"
 ],
 [
  "honestly-live-solo",
  "Honestly Live - Solo",
  1991,
  "Jazzpoint",
  "jaco-pastorius",
  "jaco-pastorius:b"
 ],
 [
  "live-in-italy",
  "Live in Italy",
  1991,
  "Jazzpoint",
  "jaco-pastorius",
  "thomas-borocz:ds;bireli-lagrene:g;jaco-pastorius:b"
 ],
 [
  "live-in-new-york-city-volume-5-raca",
  "Live in New York City, Volume 5: Raça",
  1993,
  "Big World Music",
  "jaco-pastorius",
  "alias:perc;michael-brecker:sax;chuck-findley:tp;hancock:key, p;howard-johnson:tuba;othello-molineaux:steelpan;jaco-pastorius:b;tom-scott:sax;shorter:sax;toots-thielemans:harmonica;robert-thomas-jr:perc"
 ],
 [
  "stuttgart-aria",
  "Stuttgart Aria",
  1999,
  "Jazzpoint",
  "bireli-lagrene,jaco-pastorius",
  "serge-bringolf:vo, perc;jaco-pastorius:p, b, vo;jan-jankeje:vo, bass synthesizer;bireli-lagrene:g;peter-lubke:ds;vladislav-sendecki:key"
 ],
 [
  "live-voyage",
  "Live Voyage",
  2006,
  "Herbie Hancock Records",
  "hancock,jaco-pastorius",
  "hancock:key;jaco-pastorius:b"
 ],
 [
  "trio-of-doom",
  "Trio of Doom",
  2007,
  "Legacy",
  "mclaughlin,jaco-pastorius,tony",
  "mclaughlin:g;jaco-pastorius:b;tony:ds"
 ],
 [
  "truth-liberty-and-soul-live-in-nyc-the-complete-1982-npr-jazz-alive-recording",
  "Truth, Liberty & Soul - Live in NYC: The Complete 1982 NPR Jazz Alive! Recording",
  2017,
  "2xHD",
  "jaco-pastorius",
  "jaco-pastorius:b;alias:perc;randy-brecker:tp;peter-erskine:ds;bob-mintzer:bcl, ss, ts;othello-molineaux:steelpan;toots-thielemans:harmonica"
 ],
 [
  "live-in-chicago-1977",
  "Live in Chicago 1977",
  2022,
  "HI_Q",
  "hancock,jaco-pastorius",
  "hancock:key;james-levi:ds;maupin:bcl, ts;jaco-pastorius:b"
 ],
 [
  "new-sounds",
  "New Sounds",
  1952,
  "Blue Note",
  "roach,james-moody,blakey",
  "kenny-dorham:tp;ahaig:p;james-moody:ts;tpotter:b;roach:ds;laverne-barker:b;wbishop:p;blakey:ds;howard-bowe:tb;musa-kaleem:ts;sahib-shihab:as;ernest-thompson:bs;alvin-buddy-banks:b;art-simmons:p;clarence-terry:ds;al-edwards:vo"
 ],
 [
  "vol-2-2",
  "Vol. 2",
  1954,
  "Blue Note",
  "the-horace-silver-trio,blakey",
  "hsilver:p;blakey:ds;pheath:b;louis-sabu-martinez:vo, perc"
 ],
 [
  "orgy-in-rhythm-volume-two",
  "Orgy in Rhythm, Volume Two",
  1957,
  "Blue Note",
  "blakey",
  "ray-bryant:p;blakey:ds;jo-jones:timpani;herbie-mann:fl;wendell-marshall:b;louis-sabu-martinez:vo, perc;ubaldo-nieto:perc;evilio-quntero:perc;ataylor:ds;carlos-patato-valdes:perc;jose-valiente:perc;charles-specs-wright:timpani"
 ],
 [
  "orgy-in-rhythm-volume-one",
  "Orgy in Rhythm, Volume One",
  1957,
  "Blue Note",
  "blakey",
  "ray-bryant:p;blakey:ds, vo;jo-jones:ds, timpani;herbie-mann:fl;wendell-marshall:b;louis-sabu-martinez:vo, perc;ubaldo-nieto:perc;evilio-quntero:perc;ataylor:ds;carlos-patato-valdes:perc;jose-valiente:perc;charles-specs-wright:timpani"
 ],
 [
  "trio-and-solo",
  "Trio and Solo",
  1957,
  "Riverside",
  "randy-weston,blakey",
  "blakey:ds;sam-gill:b;randy-weston:p"
 ],
 [
  "holiday-for-skins-volume-1",
  "Holiday for Skins, Volume 1",
  1958,
  "Blue Note",
  "blakey",
  "ray-bryant:p"
 ],
 [
  "holiday-for-skins-volume-2",
  "Holiday for Skins, Volume 2",
  1958,
  "Blue Note",
  "blakey",
  "ray-bryant:p"
 ],
 [
  "paris-jam-session",
  "Paris Jam Session",
  1961,
  "Fontana",
  "blakey,bud-powell,wilen,jm",
  "blakey:ds;merritt:b;morgan:tp;bud-powell:p;shorter:ts;wilen:as;walter-davis-jr:p"
 ],
 [
  "golden-boy",
  "Golden Boy",
  1963,
  "Colpix",
  "blakey",
  "barber:tuba;blakey:ds;charles-davis:bs;curtis-fuller:tb;hubbard:tp;morgan:tp;shorter:ts;spaulding:as;cedar-walton:p;jwatkins:frh;workman:b"
 ],
 [
  "hold-on-im-coming",
  "Hold On, I’m Coming",
  1966,
  "Limelight",
  "blakey",
  "melba-liston:arr, tb;malcolm-bass:org;blakey:ds;garnett-brown:tb;grant-green:g;reggie-johnson:b;chuck-mangione:tp;frank-mitchell:ts;johnny-rodriguez:perc;tom-mcintosh:arr, tb"
 ],
 [
  "the-giants-of-jazz",
  "The Giants of Jazz",
  1972,
  "Atlantic",
  "blakey,dizzy-gillespie,al-mckibbon,monk,sonny-stitt,kwinding",
  "sonny-stitt:sax, as, ts;blakey:ds;dizzy-gillespie:tp;al-mckibbon:b;monk:p;kwinding:tb"
 ],
 [
  "childs-dance",
  "Child's Dance",
  1972,
  "Prestige",
  "blakey",
  "blakey:ds;cables:p, ep;sclarke:b;ray-mantilla:perc;ramon-morris:ts;wshaw:tp;manny-boyd:fl"
 ],
 [
  "percussion-discussion",
  "Percussion Discussion",
  1976,
  "Chess",
  "roach,blakey",
  "blakey:ds;jimmy-spanky-debrest:b;sam-dockery:p;bill-hardman:tp;mclean:sax;kenny-dorham:tp;ramsey-lewis:p;mobley:ts;george-morrow:b;roach:ds"
 ],
 [
  "live-messengers",
  "Live Messengers",
  1978,
  "Blue Note",
  "blakey",
  "blakey:ds;curtis-fuller:tb;hubbard:tp;merritt:b;shorter:ts;cedar-walton:p;clifford-brown:tp;lou-donaldson:as;curley-russell:b;hsilver:p"
 ],
 [
  "blues-march",
  "Blues March",
  1988,
  "Vogue",
  "jm",
  "blakey:ds;dailey:p;bill-hardman:tp;david-schnitter:ts;yoshio-suzuki:b;walter-davis-jr:p;dennis-irwin:b;valery-ponomarev:tp;bobby-watson:as;jimmy-spanky-debrest:b;sam-dockery:p;johnny-griffin:ts;louis-sabu-martinez:perc"
 ],
 [
  "max-roach-4",
  "Max Roach + 4",
  1956,
  "EmArcy",
  "roach",
  "ray-bryant:p;kenny-dorham:tp;george-morrow:b;roach:ds;rollins:ts"
 ],
 [
  "jazz-in-3-4-time",
  "Jazz in ¾ Time",
  1957,
  "EmArcy",
  "roach",
  "kenny-dorham:tp;george-morrow:b;roach:ds;rollins:ts;bill-wallace:p;ray-bryant:p"
 ],
 [
  "drummin-the-blues",
  "Drummin’ the Blues",
  1957,
  "Liberty",
  "roach,stan-levey,howard-rumseys-lighthouse-all-stars",
  "conte-candoli:tp;bill-perkins:ts;roach:ds;frank-rosolino:tb;howard-rumsey:b;dick-shreve:p;bob-cooper:ts;stan-levey:ds"
 ],
 [
  "deeds-not-words",
  "Deeds, Not Words",
  1958,
  "Riverside",
  "roach",
  "gcoleman:ts;art-davis:b;ray-draper:tuba;booker-little:tp;roach:ds"
 ],
 [
  "max-roach-4-on-the-chicago-scene",
  "Max Roach + 4 on the Chicago Scene",
  1958,
  "EmArcy",
  "roach",
  "eddie-baker:p;gcoleman:ts;cranshaw:b;booker-little:tp;roach:ds"
 ],
 [
  "max-roach-4-at-newport",
  "Max Roach + 4 at Newport",
  1958,
  "Mercury Records",
  "roach",
  "gcoleman:ts;art-davis:b;ray-draper:tuba;booker-little:tp;roach:ds, perc"
 ],
 [
  "rich-versus-roach",
  "Rich Versus Roach",
  1959,
  "Mercury Records",
  "buddy-rich,roach",
  "gigi-gryce:arr;bob-boswell:b;john-bunch:p;willie-dennis:tb;phil-leshin:b;julian-priester:tb;buddy-rich:ds, perc;roach:ds;tommy-turrentine:tp;stanley-turrentine:ts;phil-woods:as"
 ],
 [
  "quiet-as-its-kept",
  "Quiet as It's Kept",
  1959,
  "Mercury Records",
  "roach",
  "bob-boswell:b;julian-priester:tb;roach:ds;tommy-turrentine:tp;stanley-turrentine:ts"
 ],
 [
  "booker-little-4-and-max-roach",
  "Booker Little 4 & Max Roach",
  1959,
  "United Artists",
  "booker-little-4,roach",
  "gcoleman:ts;art-davis:b;tommy-flanagan:p;booker-little:tp;roach:ds"
 ],
 [
  "newport-58",
  "Newport ’58",
  1959,
  "Mercury Records",
  "dinah-washington,terry-gibbs,roach,don-elliott",
  "wkelly:p;melba-liston:tb;blue-mitchell:tp;harold-ousley:ts;roach:ds;sahib-shihab:bs;paul-west:b;don-elliott:vib, mellophone;terry-gibbs:vib;urbie-green:tb"
 ],
 [
  "award-winning-drummer",
  "Award Winning Drummer",
  1960,
  "Time Records",
  "roach",
  "gcoleman:ts;art-davis:b;ray-draper:tuba;booker-little:tp;roach:ds"
 ],
 [
  "sonny-clark-trio",
  "Sonny Clark Trio",
  1960,
  "Time Records",
  "sonny-clark-trio,roach,george-duvivier",
  "sonny-clark:p;george-duvivier:b;roach:ds"
 ],
 [
  "percussion-bitter-sweet",
  "Percussion Bitter Sweet",
  1961,
  "Impulse!",
  "roach",
  "art-davis:b;eric-dolphy:woodwind;carlos-totico-eugenio:perc;clifford-jordan:ts;booker-little:tp;julian-priester:tb;roach:ds;carlos-patato-valdes:perc;mal-waldron:p;abbey-lincoln:vo"
 ],
 [
  "we-insist-max-roachs-freedom-now-suite",
  "We Insist! Max Roach’s Freedom Now Suite",
  1961,
  "Candid",
  "roach",
  "walter-benton:ts;coleman-hawkins:ts;booker-little:tp;julian-priester:tb;roach:ds;james-schenck:b;abbey-lincoln:vo;ray-mantilla:perc;michael-olatunji:perc;tomas-du-vall:perc"
 ],
 [
  "money-jungle",
  "Money Jungle",
  1962,
  "United Artists Jazz",
  "duke-ellington,charles-mingus,roach",
  "duke-ellington:p;charles-mingus:b;roach:ds"
 ],
 [
  "and-then-again",
  "And Then Again",
  1965,
  "Atlantic",
  "elvin",
  "melba-liston:arr, cond;pchambers:b;charles-davis:bs;don-friedman:p;jjjohnson:tb;elvin:ds;frank-wess:woodwind;art-davis:b;hjones:p;thad-jones:tp"
 ],
 [
  "dear-john-c",
  "Dear John C.",
  1965,
  "Impulse!",
  "elvin",
  "rdavis:b;sir-roland-hanna:p;elvin:ds;charlie-mariano:as;hjones:piano accordion"
 ],
 [
  "midnight-walk",
  "Midnight Walk",
  1967,
  "Atlantic",
  "elvin",
  "george-abend:perc;abdullah-ibrahim:p;elvin:ds;thad-jones:tp;mobley:ts;donald-moore:b;stephen-james:ep"
 ],
 [
  "the-ultimate",
  "The Ultimate",
  1968,
  "Blue Note",
  "elvin",
  "farrell:woodwind;garrison:b;elvin:ds"
 ],
 [
  "poly-currents",
  "Poly-Currents",
  1969,
  "Blue Note",
  "elvin",
  "pepper-adams:bs;candido:perc;gcoleman:ts;farrell:woodwind;elvin:ds;wilbur-little:b;fred-tompkins:fl"
 ],
 [
  "genesis",
  "Genesis",
  1971,
  "Blue Note",
  "elvin",
  "farrell:sax;frank-foster:woodwind;elvin:ds;liebman:sax;gene-a-perla:b"
 ],
 [
  "merry-go-round",
  "Merry-Go-Round",
  1972,
  "Blue Note",
  "elvin",
  "alias:perc, bell;farrell:ss, fl, ts;frank-foster:ts, alto clarinet;grossman:ts, ss;hammer:ep, p;elvin:ds;liebman:ts, ss;yoshiaki-masuo:g;gene-a-perla:b;corea:p, ep;pepper-adams:bs"
 ],
 [
  "live-at-the-lighthouse",
  "Live at the Lighthouse",
  1972,
  "Blue Note",
  "elvin",
  "grossman:sax;elvin:ds;liebman:woodwind;gene-a-perla:b"
 ],
 [
  "mr-jones",
  "Mr. Jones",
  1973,
  "Blue Note",
  "elvin",
  "albert-duffy:timpani;grossman:sax, ts;hammer:p;frank-ippolito:perc;elvin:ds;thad-jones:flh;liebman:sax, woodwind;gene-a-perla:b;carlos-patato-valdes:perc;pepper-adams:bs"
 ],
 [
  "new-agenda",
  "New Agenda",
  1975,
  "Vanguard",
  "elvin",
  "barron:p;frank-foster:sax;grossman:woodwind;frank-ippolito:perc;elvin:ds;roland-prince:g;david-williams:b;guilherme-franco:perc;azar-lawrence:sax;candido:perc;farrell:ss;gene-a-perla:p"
 ],
 [
  "the-main-force",
  "The Main Force",
  1976,
  "Vanguard",
  "elvin",
  "dailey:key;dave-johnson:perc;elvin:ds;ryo-kawasaki:g;pat-labarbera:reeds;liebman:reeds;david-williams:b;grossman:reeds;angel-allende:perc;frank-foster:reeds"
 ],
 [
  "time-capsule",
  "Time Capsule",
  1977,
  "Vanguard",
  "elvin",
  "angel-allende:perc;barron:ep;gcoleman:ts;bunky-green:as;milt-hinton:b;elvin:ds;ryo-kawasaki:g;frank-wess:fl;frank-foster:ss;jbooth:b"
 ],
 [
  "summit-meeting",
  "Summit Meeting",
  1977,
  "Vanguard",
  "elvin",
  "angel-allende:perc;dailey:p;bunky-green:as;elvin:ds;james-moody:ts;roland-prince:g;clark-terry:flh, tp;david-williams:b"
 ],
 [
  "skyscrapers-volume-1",
  "Skyscrapers, Volume 1",
  1977,
  "",
  "elvin",
  "gcoleman:ts;wilbur-little:b"
 ],
 [
  "hollow-out",
  "Hollow Out",
  1977,
  "Philips",
  "elvin,masabumi-kikuchi",
  "elvin:ds;masabumi-kikuchi:p;gene-a-perla:b"
 ],
 [
  "life-time",
  "Life Time",
  1964,
  "Blue Note",
  "tony",
  "rdavis:b;gary-peacock:b;sam-rivers:ts;tony:ds, perc, timpani, triangle;hancock:p;hutcherson:vib;rcarter:b"
 ],
 [
  "spring",
  "Spring",
  1965,
  "Blue Note",
  "tony",
  "gary-peacock:b;sam-rivers:ts;shorter:ts;tony:ds;hancock:p"
 ],
 [
  "the-joy-of-flying",
  "The Joy of Flying",
  1979,
  "Columbia",
  "tony",
  "hammer:ep, key, moog, minimoog;tony:ds;gbenson:g;michael-brecker:ts;randy-brecker:tp;ronnie-cuber:bs;jon-faddis:tp;pjackson:b;ralph-macdonald:perc;barry-rogers:tb;david-sanborn:as;william-eaton:arr;sclarke:b;hancock:key, ep, p, minimoog;tom-scott:lyricon;brian-auger:key;mario-cipollina:b;ronnie-montrose:g;cecil-taylor:p"
 ],
 [
  "play-or-die",
  "Play or Die",
  1980,
  "PS Productions",
  "tony",
  "tom-grant:key;patrick-ohearn:b;tony:ds, vo, perc"
 ],
 [
  "herbie-hancock-trio-with-ron-carter-tony-williams",
  "Herbie Hancock Trio with Ron Carter + Tony Williams",
  1981,
  "CBS/Sony",
  "the-herbie-hancock-trio,rcarter,tony",
  "rcarter:b;hancock:p;tony:ds"
 ],
 [
  "etudes-2",
  "Etudes",
  1983,
  "Elektra Musician",
  "rcarter",
  "rcarter:arr, b;art-farmer:tp;tony:ds;bevans:ts"
 ],
 [
  "carnaval-2",
  "Carnaval",
  1983,
  "Galaxy",
  "rcarter,hjones,sadao,tony",
  "rcarter:b;hjones:p;sadao:as;tony:ds"
 ],
 [
  "foreign-intrigue",
  "Foreign Intrigue",
  1985,
  "Blue Note",
  "tony",
  "rcarter:b;donald-harrison:as;hutcherson:vib;mmiller:p;wallace-roney:tp;tony:ds"
 ],
 [
  "civilization",
  "Civilization",
  1987,
  "Blue Note",
  "tony",
  "mmiller:p;charnett-moffett:b;billie-pierce:sax;billy-pierce:sax;wallace-roney:tp;tony:ds"
 ],
 [
  "angel-street",
  "Angel Street",
  1988,
  "Blue Note",
  "tony",
  "mmiller:p;charnett-moffett:b;billy-pierce:sax;wallace-roney:tp;tony:ds"
 ],
 [
  "native-heart",
  "Native Heart",
  1990,
  "Blue Note",
  "tony",
  "ira-coleman:b;mmiller:p;billy-pierce:sax;wallace-roney:tp;tony:ds;robert-hurst:b"
 ],
 [
  "the-story-of-neptune",
  "The Story of Neptune",
  1992,
  "Blue Note",
  "tony",
  "billy-pierce:sax, ss, ts;ira-coleman:b;mmiller:p;wallace-roney:tp;tony:ds"
 ],
 [
  "tokyo-live-2",
  "Tokyo Live",
  1993,
  "Blue Note",
  "tony",
  "ira-coleman:b;mmiller:p;billy-pierce:ss, ts;wallace-roney:tp;tony:ds"
 ],
 [
  "twenty-one",
  "Twenty One",
  1994,
  "Blue Note",
  "geri-allen-trio",
  "geri-allen:p;rcarter:b;tony:ds"
 ],
 [
  "a-tribute-to-miles",
  "A Tribute to Miles",
  1994,
  "Qwest Records",
  "hancock,shorter,rcarter,wallace-roney,tony",
  "rcarter:b;hancock:p;wallace-roney:tp;shorter:sax;tony:ds"
 ],
 [
  "thank-you-thank-you",
  "Thank You Thank You",
  1977,
  "Galaxy",
  "roy-haynes",
  "cables:ep, p;hutcherson:vib;john-klemmer:ts;rcarter:b;roy-haynes:ds;marcus-fiorillo:g;milcho-leviev:p;kenneth-nash:perc;cecil-mcbee:b;cowell:p"
 ],
 [
  "new-departure",
  "New Departure",
  1978,
  "Interplay Records",
  "claude-williamson,sjones,roy-haynes",
  "claude-williamson:arr, p;roy-haynes:ds;sjones:b"
 ],
 [
  "vistalite",
  "Vistalite",
  1979,
  "Galaxy",
  "roy-haynes",
  "cowell:ep, p;marcus-fiorillo:g;roy-haynes:ds, bell tree;jhenderson:ts;dave-jackson:b;kenneth-nash:perc;ricardo-strobert:fl, as;cables:ep, p;cecil-mcbee:b;milcho-leviev:ep"
 ],
 [
  "trio-music",
  "Trio Music",
  1982,
  "ECM Records",
  "corea",
  "corea:p;roy-haynes:ds;vitous:b"
 ],
 [
  "trio-music-live-in-europe",
  "Trio Music, Live in Europe",
  1986,
  "ECM Records",
  "corea,vitous,roy-haynes",
  "corea:p;roy-haynes:ds;vitous:b"
 ],
 [
  "true-or-false",
  "True or False",
  1986,
  "Free Lance",
  "roy-haynes",
  "roy-haynes:ds;ed-howard:b;david-kikoski:p;ralph-moore:ts"
 ],
 [
  "encounters",
  "Encounters",
  1990,
  "ABC Records",
  "mark-isaacs,holland,roy-haynes",
  "roy-haynes:ds;holland:b;mark-isaacs:p"
 ],
 [
  "wanton-spirit",
  "Wanton Spirit",
  1994,
  "Verve",
  "barron,roy-haynes,charlie-haden",
  "barron:p;charlie-haden:b;roy-haynes:ds"
 ],
 [
  "live-in-montreux",
  "Live in Montreux",
  1994,
  "Stretch Records",
  "corea,jhenderson,roy-haynes,gary-peacock",
  "corea:p;roy-haynes:ds;jhenderson:ts;gary-peacock:b"
 ],
 [
  "te-vou",
  "Te-Vou!",
  1995,
  "Disques Dreyfus",
  "roy-haynes",
  "donald-harrison:as;roy-haynes:ds;david-kikoski:p;christian-mcbride:b;pat-metheny:g"
 ],
 [
  "like-minds",
  "Like Minds",
  1998,
  "Concord Records",
  "gary-burton,corea,pat-metheny,roy-haynes,holland",
  "gary-burton:vib;corea:p;roy-haynes:ds;holland:b;pat-metheny:g"
 ],
 [
  "the-roy-haynes-trio",
  "The Roy Haynes Trio",
  2000,
  "Verve",
  "roy-haynes,danilo-perez,john-patitucci",
  "roy-haynes:ds;john-patitucci:b;danilo-perez:p"
 ],
 [
  "birds-of-a-feather-a-tribute-to-charlie-parker",
  "Birds of a Feather: A Tribute to Charlie Parker",
  2001,
  "Dreyfus Jazz",
  "roy-haynes",
  "kgarrett:as;roy-hargrove:tp;roy-haynes:ds;holland:b;david-kikoski:p"
 ],
 [
  "love-letters",
  "Love Letters",
  2003,
  "Columbia",
  "roy-haynes",
  "barron:p;roy-haynes:ds;christian-mcbride:b;joshua-redman:ts;holland:b;david-kikoski:p;scofield:g"
 ],
 [
  "fountain-of-youth",
  "Fountain of Youth",
  2004,
  "Dreyfus Jazz",
  "roy-haynes",
  "roy-haynes:arr, ds;martin-bejerano:p;marcus-strickland:ss, bcl, ts;john-sullivan:b"
 ],
 [
  "blues-for-dracula",
  "Blues for Dracula",
  1958,
  "Riverside",
  "pjjones",
  "nat-adderley:tp;tommy-flanagan:p;garrison:b;johnny-griffin:ts;pjjones:ds;julian-priester:tb"
 ],
 [
  "philly-joes-beat",
  "Philly Joe's Beat",
  1960,
  "Atlantic",
  "pjjones",
  "bill-barron:ts;pchambers:b;walter-davis-jr:p;michael-downs:tp;pjjones:ds"
 ],
 [
  "showcase",
  "Showcase",
  1960,
  "Riverside",
  "pjjones",
  "pepper-adams:bs;bill-barron:ts;charles-dolo-coker:p;garrison:b;pjjones:ds, p;blue-mitchell:tp;julian-priester:tb;sonny-clark:p"
 ],
 [
  "the-two-sides-of-jack-wilson",
  "The Two Sides of Jack Wilson",
  1964,
  "Atlantic",
  "jack-wilson,pjjones,leroy-vinnegar",
  "pjjones:ds;leroy-vinnegar:b;jack-wilson:p"
 ],
 [
  "philly-joe-jones-avec-jef-gilson-et-son-ensemble",
  "Philly Joe Jones avec Jef Gilson et son ensemble",
  1969,
  "Disques Vogue",
  "pjjones,jef-gilson-et-son-ensemble",
  "jean-charles-capon:cello;luis-fuentes:tb;jef-gilson:p;pjjones:ds;guy-pedersen:b;benny-vasseur:tb;jean-francois-catoire:b;jean-louis-chautemps:ss, ts"
 ],
 [
  "archie-shepp-and-philly-joe-jones",
  "Archie Shepp & Philly Joe Jones",
  1970,
  "America Records",
  "archie-shepp,pjjones",
  "chicago-beau:ss, vo, harmonica;julio-finn:vo, harmonica;archie-shepp:p, ts;earl-freeman:b, vo;anthony-braxton:sax;leroy-jenkins:vln;pjjones:ds"
 ],
 [
  "mo-joe",
  "Mo' Joe",
  1971,
  "Black Lion",
  "pjjones",
  "pjjones:ds;peter-king:as;harold-mcnair:ts, woodwind;chris-pyne:tb;kenny-wheeler:flh, tp, brass;les-condon:tp;john-hart:b;mike-pyne:p;ron-mathewson:b"
 ],
 [
  "quintessence",
  "Quintessence",
  1977,
  "Fantasy",
  "bevans,harold-land,kenny-burrell,ray-brown,pjjones",
  "ray-brown:b;kenny-burrell:g;bevans:p;pjjones:ds;harold-land:ts"
 ],
 [
  "four-seasons",
  "Four Seasons",
  1983,
  "",
  "hutcherson",
  "cables:p;hutcherson:vib;pjjones:ds;hlewis:b"
 ],
 [
  "drum-songs",
  "Drum Songs",
  2002,
  "Milestone",
  "pjjones",
  "slide-hampton:tb;pjjones:ds;harold-land:ts;blue-mitchell:tp"
 ],
 [
  "look-stop-and-listen",
  "Look, Stop, and Listen",
  2009,
  "Uptown Records",
  "pjjones",
  "charles-davis:woodwind;walter-davis-jr:p;johnny-griffin:ts;pjjones:ds;virgil-jones:tp;cecil-payne:bs;benny-powell:tb;larry-ridley:b;frank-wess:woodwind;don-sickler:tp"
 ],
 [
  "song-for-wounded-knee",
  "Song for Wounded Knee",
  1973,
  "Flying Dutchman",
  "the-richard-davis-trio,joe-beck,dejohnette",
  "joe-beck:g;rdavis:b;dejohnette:ds"
 ],
 [
  "time-and-space",
  "Time & Space",
  1973,
  "Trio",
  "dejohnette",
  "dejohnette:p, vib, ep, org, vo, perc, melodica;holland:b, vo, perc"
 ],
 [
  "sorcery",
  "Sorcery",
  1974,
  "Prestige",
  "dejohnette",
  "dejohnette:ds, key;michael-fellerman:tb, perc;abercrombie:g;mick-goodrick:g;holland:b;maupin:bcl"
 ],
 [
  "tales-of-another",
  "Tales of Another",
  1977,
  "ECM Records",
  "gary-peacock",
  "dejohnette:ds;jarrett:p;gary-peacock:b"
 ],
 [
  "pictures",
  "Pictures",
  1977,
  "ECM Records",
  "dejohnette",
  "dejohnette:ds, org, p;abercrombie:g"
 ],
 [
  "batik",
  "Batik",
  1978,
  "ECM Records",
  "ralph-towner,eddie-gomez,dejohnette",
  "ralph-towner:p, g, 12 string guitar;dejohnette:ds;eddie-gomez:b"
 ],
 [
  "percussion-profiles",
  "Percussion Profiles",
  1978,
  "Japo Records",
  "dejohnette,pierre-favre,fredy-studer,dom-um-romao,david-friedman,george-gruntz",
  "dejohnette:perc;pierre-favre:perc;david-friedman:vib, perc, crotales;george-gruntz:key, perc, crotales;dom-um-romao:perc;fredy-studer:perc"
 ],
 [
  "new-directions",
  "New Directions",
  1978,
  "ECM Records",
  "dejohnette,eddie-gomez,abercrombie,lester-bowie",
  "abercrombie:g, mandolin;dejohnette:p, perc;lester-bowie:tp;eddie-gomez:b"
 ],
 [
  "terje-rypdal-and-miroslav-vitous-and-jack-dejohnette",
  "Terje Rypdal & Miroslav Vitous & Jack DeJohnette",
  1979,
  "ECM Records",
  "terje-rypdal,vitous,dejohnette",
  "dejohnette:ds"
 ],
 [
  "new-directions-in-europe",
  "New Directions in Europe",
  1980,
  "ECM Records",
  "dejohnette",
  "abercrombie:g;lester-bowie:tp;dejohnette:ds;eddie-gomez:b"
 ],
 [
  "special-edition",
  "Special Edition",
  1980,
  "ECM Records",
  "dejohnette",
  "arthur-blythe:as;dejohnette:ds;david-murray:bcl, ts;peter-warren:b, cello"
 ],
 [
  "to-be-continued",
  "To Be Continued",
  1981,
  "ECM Records",
  "terje-rypdal,vitous,dejohnette",
  "dejohnette:ds, vo;terje-rypdal:g, fl;vitous:b, p"
 ],
 [
  "werner-pirchner-harry-pepl-and-jack-dejohnette",
  "Werner Pirchner, Harry Pepl & Jack DeJohnette",
  1983,
  "ECM Records",
  "werner-pirchner,harry-pepl,dejohnette",
  "werner-pirchner:vib;dejohnette:ds;harry-pepl:g"
 ],
 [
  "the-jack-dejohnette-piano-album",
  "The Jack DeJohnette Piano Album",
  1985,
  "Landmark Records",
  "dejohnette",
  "dejohnette:p, key;eddie-gomez:b;waits:ds"
 ],
 [
  "in-our-style",
  "In Our Style",
  1986,
  "DIW",
  "david-murray,dejohnette",
  "dejohnette:ds, p, perc;fred-hopkins:b;david-murray:reeds"
 ],
 [
  "waltz-for-debby-2",
  "Waltz for Debby",
  1962,
  "Riverside",
  "bill-evans-trio",
  "bevans:p;scott-lafaro:b;paul-motian:ds"
 ],
 [
  "conception-vessel",
  "Conception Vessel",
  1973,
  "ECM Records",
  "paul-motian",
  "sam-brown:g;charlie-haden:b;paul-motian:perc;jarrett:p, fl;becky-friend:fl;leroy-jenkins:vln"
 ],
 [
  "unexpected",
  "Unexpected",
  1978,
  "Kharma",
  "kenny-davern,steve-lacy,steve-swallow,paul-motian",
  "kenny-davern:reeds;steve-lacy:ss;paul-motian:perc;steve-swallow:b"
 ],
 [
  "notes",
  "Notes",
  1988,
  "Soul Note",
  "paul-bley,paul-motian",
  "paul-bley:p;paul-motian:perc"
 ],
 [
  "monk-in-motian",
  "Monk in Motian",
  1988,
  "JMT",
  "paul-motian",
  "bill-frisell:g;joe-lovano:ts;paul-motian:ds;geri-allen:p;dewey-redman:ts"
 ],
 [
  "on-broadway-volume-1",
  "On Broadway, Volume 1",
  1989,
  "JMT",
  "paul-motian",
  "bill-frisell:g;charlie-haden:b;joe-lovano:ts;paul-motian:ds"
 ],
 [
  "in-the-year-of-the-dragon",
  "In the Year of the Dragon",
  1989,
  "JMT",
  "geri-allen,charlie-haden,paul-motian",
  "geri-allen:p;charlie-haden:b;paul-motian:ds;juan-lazaro-mendolas:quena"
 ],
 [
  "on-broadway-volume-2",
  "On Broadway, Volume 2",
  1990,
  "JMT",
  "paul-motian",
  "bill-frisell:g;charlie-haden:b;joe-lovano:ts;paul-motian:ds"
 ],
 [
  "bill-evans",
  "Bill Evans",
  1990,
  "JMT",
  "paul-motian",
  "bill-frisell:g;marc-johnson:b;joe-lovano:ts;paul-motian:ds"
 ],
 [
  "live-in-zurich",
  "Live in Zurich",
  1990,
  "Leo Records",
  "marilyn-crispell-trio,paul-motian,workman",
  "marilyn-crispell:p;paul-motian:ds;workman:b"
 ],
 [
  "paul-motian-on-broadway-vol-iii",
  "Paul Motian On Broadway, Vol. III",
  1991,
  "Sigma Sound Studios",
  "paul-motian",
  "bill-frisell:g;charlie-haden:b;konitz:as, ss;joe-lovano:ts;paul-motian:ds"
 ],
 [
  "live-at-the-village-vanguard",
  "Live at the Village Vanguard",
  1991,
  "DIW",
  "geri-allen,charlie-haden,paul-motian",
  "geri-allen:p;charlie-haden:b;paul-motian:ds"
 ],
 [
  "memoirs",
  "Memoirs",
  1992,
  "Soul Note",
  "paul-bley,charlie-haden,paul-motian",
  "paul-bley:p;charlie-haden:b;paul-motian:ds"
 ],
 [
  "untold-story",
  "Untold Story",
  1994,
  "IDA Records",
  "enrico-pieranunzi,marc-johnson,paul-motian",
  "marc-johnson:b;paul-motian:ds;enrico-pieranunzi:p"
 ],
 [
  "the-montreal-tapes",
  "The Montreal Tapes",
  1994,
  "Verve Music Group",
  "charlie-haden,paul-bley,paul-motian",
  "paul-bley:p;charlie-haden:b;paul-motian:ds"
 ],
 [
  "piano-reflections",
  "Piano Reflections",
  1953,
  "Capitol Jazz",
  "duke-ellington",
  "butch-ballard:ds;duke-ellington:p;wendell-marshall:b;dave-black:ds;ralph-collier:perc"
 ],
 [
  "back-to-back-duke-ellington-and-johnny-hodges-play-the-blues",
  "Back to Back: Duke Ellington and Johnny Hodges Play the Blues",
  1959,
  "Verve",
  "duke-ellington,johnny-hodges",
  "harry-sweets-edison:tp;duke-ellington:p;al-hall:b;jo-jones:ds;les-spann:g;johnny-hodges:as;sjones:b"
 ],
 [
  "side-by-side",
  "Side by Side",
  1959,
  "Verve",
  "duke-ellington,johnny-hodges",
  "harry-sweets-edison:tp;duke-ellington:p;al-hall:b;johnny-hodges:as;jo-jones:ds;les-spann:g, fl;lawrence-brown:tb;roy-eldridge:tp;wendell-marshall:b;billy-strayhorn:p;ben-webster:ts"
 ],
 [
  "dance-air-force-date-1960",
  "Dance Air Force Date 1960",
  1960,
  "Unique Jazz",
  "duke-ellington",
  "aaron-bell:b;lawrence-brown:tb;harry-carney:reeds;willie-cook:tp;duke-ellington:p;paul-gonsalves:ts;jimmy-hamilton:reeds;johnny-hodges:as;ed-mullens:tp;russell-procope:reeds;booty-wood:tb;britt-woodman:tb;sam-woodyard:ds"
 ],
 [
  "blues-in-orbit",
  "Blues in Orbit",
  1960,
  "Columbia",
  "duke-ellington",
  "harry-carney:bs, bcl, cl;duke-ellington:p;matthew-gee:tb, baritone horn;paul-gonsalves:ts, vo;jimmy-hamilton:ts, cl;johnny-hodges:as;jimmy-johnson:ds, perc;ray-nance:tp, vln;russell-procope:as, cl;booty-wood:tb;jimmy-woode:b;britt-woodman:tb;billy-strayhorn:p;william-cat-anderson:tp;harold-shorty-baker:tp;quentin-jackson:tb;john-sanders:tb;clark-terry:tp;sam-woodyard:ds;andrew-fats-ford:tp"
 ],
 [
  "first-time-the-count-meets-the-duke",
  "First Time! The Count Meets the Duke",
  1961,
  "Philips",
  "duke-ellington,count-basie",
  "william-cat-anderson:tp;count-basie:p;aaron-bell:b;lou-blackburn:tb;lawrence-brown:tb;harry-carney:bs;sonny-cohn:tp;henry-coker:tb;willie-cook:tp;duke-ellington:p;andrew-fats-ford:tp;frank-foster:ts;charlie-fowlkes:bs;paul-gonsalves:ts;freddie-green:g;jimmy-hamilton:cl;johnny-hodges:as;quentin-jackson:tb;budd-johnson:ts;lennie-johnson:tp;thad-jones:tp;ed-mullens:tp;ray-nance:tp, vln;benny-powell:tb;russell-procope:as, reeds;marshall-royal:as;juan-tizol:tb;frank-wess:fl, ts, reeds;sam-woodyard:ds;snooky-young:tp;sonny-payne:ds;eddie-jones:b;billy-strayhorn:p;lonnie-johnson:tp"
 ],
 [
  "piano-in-the-foreground",
  "Piano in the Foreground",
  1961,
  "Columbia",
  "duke-ellington-and-his-orchestra",
  "aaron-bell:b;duke-ellington:p;sam-woodyard:ds"
 ],
 [
  "duke-ellington-and-john-coltrane",
  "Duke Ellington & John Coltrane",
  1963,
  "Impulse!",
  "duke-ellington,coltrane",
  "aaron-bell:b;coltrane:ts, ss;duke-ellington:p;elvin:ds;garrison:b;sam-woodyard:ds"
 ],
 [
  "duke-ellington-meets-coleman-hawkins",
  "Duke Ellington Meets Coleman Hawkins",
  1963,
  "Impulse!",
  "duke-ellington,coleman-hawkins",
  "aaron-bell:b;lawrence-brown:tb;harry-carney:bs, bcl;duke-ellington:p;coleman-hawkins:ts;johnny-hodges:as;ray-nance:tp, vln;sam-woodyard:ds, perc;les-spann:g"
 ],
 [
  "ella-at-dukes-place",
  "Ella at Duke’s Place",
  1966,
  "Verve",
  "ella-fitzgerald,duke-ellington",
  "william-cat-anderson:tp;louie-bellson:ds;lawrence-brown:tb;harry-carney:reeds;chuck-connors:tb;buster-cooper:tb;duke-ellington:p;mercer-ellington:tp;paul-gonsalves:ts;jimmy-hamilton:reeds;johnny-hodges:as;herbie-jones:tp;john-lamb:b;russell-procope:as;cootie-williams:tp;ella-fitzgerald:vo"
 ],
 [
  "serenade-to-sweden",
  "Serenade to Sweden",
  1966,
  "Telestar",
  "alice-babs,duke-ellington",
  "kclarke:b;duke-ellington:p;sam-woodyard:ds;alice-babs:vo;billy-strayhorn:p"
 ],
 [
  "concert-of-sacred-music",
  "Concert of Sacred Music",
  1966,
  "RCA",
  "duke-ellington",
  "william-cat-anderson:tp;louie-bellson:ds;lawrence-brown:tb;harry-carney:sax, cl, bs, reeds;chuck-connors:tb;buster-cooper:tb;duke-ellington:p;mercer-ellington:tp;paul-gonsalves:sax, ts;jimmy-hamilton:sax, cl, as, reeds;johnny-hodges:sax, as;quentin-jackson:tb;herbie-jones:tp;john-lamb:b;russell-procope:sax, cl, as, reeds;cootie-williams:tp;brock-peters:vo;queen-esther-marrow:vo;jimmy-mcphail:vo;bunny-briggs:tap dance"
 ],
 [
  "francis-a-and-edward-k",
  "Francis A. & Edward K.",
  1967,
  "Reprise Records",
  "frank-sinatra,duke-ellington",
  "billy-may:arr, cond;william-cat-anderson:tp;lawrence-brown:tb;harry-carney:bs, cl;jeff-castleman:b;duke-ellington:p;paul-gonsalves:ts;jimmy-hamilton:cl, ts, reeds;johnny-hodges:as;russell-procope:as, cl, reeds;cootie-williams:tp;sam-woodyard:ds;chuck-connors:tb;buster-cooper:tb;mercer-ellington:tp;herbie-jones:tp;jimmy-jones:p;bill-miller:p;al-porcino:tp;frank-sinatra:vo"
 ],
 [
  "the-far-east-suite",
  "The Far East Suite",
  1967,
  "RCA Victor",
  "duke-ellington",
  "william-cat-anderson:tp;lawrence-brown:tb;harry-carney:bs, reeds;chuck-connors:tb;buster-cooper:tb;duke-ellington:p;mercer-ellington:tp, brass;jimmy-hamilton:reeds;johnny-hodges:as;herbie-jones:tp, brass;rufus-jones:ds;john-lamb:b;russell-procope:reeds;cootie-williams:tp;paul-gonsalves:ts, reeds"
 ],
 [
  "ella-and-duke-at-the-cote-dazur",
  "Ella & Duke at the Côte d’Azur",
  1967,
  "Verve",
  "duke-ellington,ella-fitzgerald",
  "william-cat-anderson:tp;lawrence-brown:tb;harry-carney:reeds;chuck-connors:tb;buster-cooper:tb;duke-ellington:p;mercer-ellington:tp;paul-gonsalves:ts;jimmy-hamilton:reeds;johnny-hodges:as;herbie-jones:tp;john-lamb:b;russell-procope:reeds;cootie-williams:tp;sam-woodyard:ds;ella-fitzgerald:vo"
 ],
 [
  "sing-along-with-basie",
  "Sing Along With Basie",
  1958,
  "Roulette",
  "joe-williams,dave-lambert,jon-hendricks,annie-ross,count-basie",
  "jon-hendricks:vo;dave-lambert:vo;annie-ross:vo;joe-williams:vo"
 ],
 [
  "basie-plays-hefti",
  "Basie Plays Hefti",
  1958,
  "Roulette",
  "count-basie",
  "count-basie:p;henry-coker:tb;wendell-culley:tp;frank-foster:ts;charlie-fowlkes:bs;freddie-green:g;al-grey:tb;eddie-jones:b;thad-jones:tp;billy-mitchell:ts;joe-newman:tp;sonny-payne:ds;benny-powell:tb;marshall-royal:reeds;frank-wess:woodwind;snooky-young:tp"
 ],
 [
  "the-atomic-mr-basie",
  "The Atomic Mr. Basie",
  1958,
  "Roulette Jazz",
  "count-basie",
  "neal-hefti:arr;count-basie:p;henry-coker:tb;wendell-culley:tp;eddie-lockjaw-davis:ts, reeds;frank-foster:ts, reeds;charlie-fowlkes:bs, reeds;freddie-green:g;al-grey:tb;eddie-jones:b;thad-jones:tp;joe-newman:tp;sonny-payne:ds;benny-powell:tb;marshall-royal:as, reeds;frank-wess:as, fl, woodwind, reeds;snooky-young:tp"
 ],
 [
  "count-basie-and-his-orchestra-swings-tony-bennett-sings",
  "Count Basie and His Orchestra Swings / Tony Bennett Sings",
  1959,
  "Roulette",
  "count-basie,tony-bennett",
  "ralph-sharon:arr, p;count-basie:p;henry-coker:tb;wendell-culley:tp;frank-foster:ts;charlie-fowlkes:bs;freddie-green:g;al-grey:tb;eddie-jones:b;thad-jones:tp;billy-mitchell:ts;joe-newman:tp;sonny-payne:ds;benny-powell:tb;marshall-royal:as;frank-wess:as;snooky-young:tp;tony-bennett:vo"
 ],
 [
  "count-basie-sarah-vaughan",
  "Count Basie / Sarah Vaughan",
  1961,
  "Roulette",
  "count-basie,sarah-vaughan",
  "thad-jones:tp, arr;count-basie:p;sonny-cohn:tp;henry-coker:tb;frank-foster:ts, sax, arr;charlie-fowlkes:sax, woodwind;freddie-green:g;al-grey:tb;eddie-jones:b;billy-mitchell:ts, sax;joe-newman:tp;sonny-payne:ds;benny-powell:tb;marshall-royal:reeds;kirk-stuart:p;frank-wess:woodwind;snooky-young:tp;sarah-vaughan:vo"
 ],
 [
  "sammy-davis-and-count-basie-our-shining-hour",
  "Sammy Davis & Count Basie: Our Shining Hour",
  1965,
  "Verve",
  "sammy-davis-jr,count-basie",
  "quincy-jones:cond, arr;al-aarons:tp;count-basie:p;ray-brown:b;eric-dixon:ts;charlie-fowlkes:bs;freddie-green:g;sonny-payne:ds;emil-richards:perc;marshall-royal:as, cl;frank-wess:sax;sammy-davis-jr:vo;george-rhodes:arr"
 ],
 [
  "basie-picks-the-winners",
  "Basie Picks the Winners",
  1965,
  "Verve",
  "count-basie",
  "irv-cottler:ds;j-c-heard:ds;billy-byers:arr;al-aarons:tp;count-basie:p;henderson-chambers:tb;sonny-cohn:tp;wallace-davenport:tp;eddie-lockjaw-davis:sax;eric-dixon:sax;charlie-fowlkes:sax;freddie-green:g;al-grey:tb;bill-hughes:tb;grover-mitchell:tb;sam-noto:tp;bobby-plater:sax;marshall-royal:sax;wyatt-ruther:b;leon:vo"
 ],
 [
  "big-band-scene-65",
  "Big Band Scene '65",
  1965,
  "Roulette",
  "count-basie,maynard-ferguson",
  "count-basie:p;sonny-cohn:tp;henry-coker:tb;frank-foster:reeds;charlie-fowlkes:reeds;freddie-green:g;al-grey:tb;eddie-jones:b;thad-jones:tp;billy-mitchell:reeds;joe-newman:tp;sonny-payne:ds;benny-powell:tb;marshall-royal:reeds;frank-wess:reeds;snooky-young:tp;michael-abene:p;maynard-ferguson:tp;jack-gale:tp;gene-goe:tp;frank-hittner:bs;rufus-jones:ds;willie-maiden:sax;don-menza:sax;linc-milliman:b;lanny-morgan:sax;nat-pavone:tp;don-rader:tp;kenny-rupp:sax"
 ],
 [
  "arthur-prysock-count-basie",
  "Arthur Prysock / Count Basie",
  1966,
  "Verve",
  "arthur-prysock,count-basie",
  "dick-hyman:arr, cond;al-aarons:tp;count-basie:p;henderson-chambers:tb;george-cohn:tp;henry-coker:tb;wallace-davenport:tp;eddie-lockjaw-davis:reeds;eric-dixon:reeds;charlie-fowlkes:reeds;freddie-green:g;al-grey:tb;phillip-guilbeau:tp;bill-hughes:tb;norman-keenan:b;grover-mitchell:tb;bobby-plater:reeds;marshall-royal:reeds;grady-tate:ds;arthur-prysock:vo;frank-foster:arr, cond;billy-byers:arr, cond;rufus-jones:ds;mort-garson:arr, cond"
 ],
 [
  "the-board-of-directors-annual-report",
  "The Board of Directors Annual Report",
  1968,
  "Dot Records",
  "count-basie,the-mills-brothers",
  "al-aarons:tp;count-basie:p;eric-dixon:ts;frank-foster:ts;charlie-fowlkes:bs;freddie-green:g;bill-hughes:tb;norman-keenan:b;grover-mitchell:tb;bobby-plater:as;ernie-royal:tp;marshall-royal:as"
 ],
 [
  "at-the-savoy-ballroom-1937-1944",
  "At the Savoy Ballroom 1937-1944",
  1971,
  "Joker",
  "count-basie",
  "jimmy-rushing:vo;billie-holiday:vo"
 ],
 [
  "count-basie-voices",
  "Count Basie + Voices",
  1972,
  "Roulette",
  "count-basie",
  "thad-jones:tp, arr;count-basie:p;sonny-cohn:tp;henry-coker:tb;frank-foster:ts, sax;charlie-fowlkes:bs, sax, woodwind;freddie-green:g;al-grey:tb;eddie-jones:b;billy-mitchell:ts, sax;joe-newman:tp;sonny-payne:ds;benny-powell:tb;marshall-royal:sax, as, reeds;kirk-stuart:p;frank-wess:fl, as, woodwind;snooky-young:tp;sarah-vaughan:vo;ralph-sharon:arr, p;tony-bennett:vo;wendell-culley:tp;jon-hendricks:vo;dave-lambert:vo;annie-ross:vo;joe-williams:vo"
 ],
 [
  "the-bosses",
  "The Bosses",
  1974,
  "Pablo",
  "count-basie,big-joe-turner",
  "irving-ashby:g;count-basie:p;louie-bellson:ds;ray-brown:b;eddie-lockjaw-davis:ts;harry-sweets-edison:tp;jjjohnson:tb;big-joe-turner:vo"
 ],
 [
  "basie-jam",
  "Basie Jam",
  1975,
  "Pablo",
  "count-basie",
  "irving-ashby:g;count-basie:key;louie-bellson:ds;ray-brown:b;eddie-lockjaw-davis:ts;harry-sweets-edison:tp;jjjohnson:tb;zoot-sims:ts"
 ],
 [
  "satch-and-josh",
  "“Satch” and “Josh”",
  1975,
  "Pablo",
  "oscar-peterson,count-basie",
  "count-basie:org, p;louie-bellson:ds;ray-brown:b;freddie-green:g;oscar-peterson:p"
 ],
 [
  "gil-evans-and-ten",
  "Gil Evans & Ten",
  1957,
  "Prestige",
  "gevans",
  "gevans:arr, p;john-carisi:tp;pchambers:b;jimmy-cleveland:tb;jo-jones:ds;konitz:sax;jake-koven:tp;dave-kurtzer:bassoon;steve-lacy:sax;willie-ruff:frh;zeke-tolin:as;bart-varsalona:tb;louis-r-mucci:tp;nick-stabulas:ds"
 ],
 [
  "great-jazz-standards",
  "Great Jazz Standards",
  1959,
  "Pacific Jazz",
  "gevans",
  "gevans:arr, cond, p;barber:tuba;al-block:reeds;dick-carter:b;denis-charles:ds;johnny-coles:tp;bill-elton:tb;curtis-fuller:tb;steve-lacy:sax;dick-lieb:tb;louis-r-mucci:tp;robert-northern:frh;allen-smith:tp;chuck-wayne:g;eddie-caine:reeds;earl-chapin:frh;jimmy-cleveland:tb;ray-crawford:g;budd-johnson:reeds;elvin:ds;rod-levitt:tb;tpotter:b;danny-stiles:tp"
 ],
 [
  "the-individualism-of-gil-evans",
  "The Individualism of Gil Evans",
  1964,
  "Verve",
  "gevans",
  "gevans:cond, p;jim-buffington:frh;pchambers:b;jimmy-cleveland:tb;johnny-coles:tp;rdavis:b;eric-dolphy:reeds, woodwind;milt-hinton:b;osie-johnson:ds;steve-lacy:reeds, woodwind;louis-r-mucci:tp;robert-northern:frh;jerome-richardson:reeds, woodwind;ernie-royal:tp;tony-studd:tb;robert-tricarico:reeds, woodwind"
 ],
 [
  "masabumi-kikuchi-gil-evans",
  "Masabumi Kikuchi + Gil Evans",
  1972,
  "Philips",
  "masabumi-kikuchi,gevans",
  "gevans:arr, cond, p;takashi-asahi:fl;yukio-eto:fl;billy-harper:woodwind;masabumi-kikuchi:ep;kiyoshige-matsubara:frh;kosuke-mine:sax;masami-nakagawa:fl;tadataka-nakazawa:tuba;hannibal-marvin-peterson:brass;kunitoshi-shinohara:brass;shigeo-suzuki:woodwind;takehisa-suzuki:brass;nao-yamamoto:frh"
 ],
 [
  "svengali",
  "Svengali",
  1973,
  "Atlantic",
  "gevans",
  "gevans:arr, cond, p;tex-allen:tp;herb-bushler:b;joe-daley:tb, tuba;bruce-ditmas:ds;ted-dunbar:g;sue-evans:perc;sharon-freeman:frh;billy-harper:fl, ts;david-horowitz:key;howard-johnson:bs, tuba;trevor-koehler:fl, sax;pete-levin:frh;david-sanborn:as;richard-williams:tp"
 ],
 [
  "there-comes-a-time",
  "There Comes a Time",
  1976,
  "RCA",
  "gevans",
  "joe-gallivan:key, bell, steel guitar;hannibal-marvin-peterson:tp, vo, koto;george-adams:woodwind;herb-bushler:b;john-clark:frh;joe-daley:tb, tuba;bruce-ditmas:ds, perc;gevans:p;sue-evans:perc;peter-gordon:frh;billy-harper:woodwind;howard-johnson:tuba, reeds;ryo-kawasaki:g;pete-levin:frh;ernie-royal:brass;david-sanborn:woodwind;warren-smith:perc;lew-soloff:brass;bob-stewart:tuba;tony:ds;paul-metzke:b;tom-bones-malone:brass"
 ],
 [
  "little-wing",
  "Little Wing",
  1978,
  "",
  "the-gil-evans-orchestra",
  "george-adams:woodwind;rob-crowder:ds;gevans:ep;hino:tp;pete-levin:key;gerry-niewood:woodwind;don-pate:b;lew-soloff:tp;bob-stewart:tuba"
 ],
 [
  "heroes",
  "Heroes",
  1980,
  "Remark Records",
  "gevans,konitz",
  "gevans:p;konitz:sax"
 ],
 [
  "misa-espiritual-airtos-brazilian-mass",
  "Misa Espiritual - Airto's Brazilian Mass",
  1983,
  "Deutsche Harmonia Mundi",
  "gevans,wdr-big-band-koln",
  "marcos-silva:cond, key, arr;henning-berg:tb;philip-catherine:g;roy-deuvall:tb;jon-eardley:tp;trilok-gurtu:perc;philip-gustafson:frh;david-horler:tb;jupp-keuser:tp;rick-kiefer:tp;bernt-laukamp:tb;richard-lister:tuba;airto:perc;klaus-osterloh:tp;paul-peucker:reeds;bora-rokovic:p;rolf-romer:reeds;david-rosenberg:ds;harald-rosenstein:reeds;greg-ruvolo:tp;freddy-santiago:perc;alan-skidmore:reeds;jonny-teupen:tuba;radovan-vlatkovic:frh;jean-warland:b;heiner-wiberny:reeds"
 ],
 [
  "priestess",
  "Priestess",
  1983,
  "Antilles",
  "gevans",
  "george-adams:ts;arthur-blythe:as;john-clark:frh;gevans:p;sue-evans:ds;howard-johnson:tuba;jimmy-knepper:tb;pete-levin:key;keith-loving:g;steve-neil:b;hannibal-marvin-peterson:tp;ernie-royal:tp;david-sanborn:as;lew-soloff:tp;bob-stewart:tuba"
 ],
 [
  "live-at-sweet-basil",
  "Live at Sweet Basil",
  1985,
  "ELECTRIC BIRD",
  "gevans,the-monday-night-orchestra",
  "george-adams:ts;hiram-bullock:g;cinelu:perc;mark-egan:b;gevans:p;miles-evans:tp;chris-hunter:as;howard-johnson:wind instruments;pete-levin:key;tom-bones-malone:tb;adam-nussbaum:ds;shunzo-ohno:tp;hannibal-marvin-peterson:tp;lew-soloff:tp"
 ],
 [
  "live-at-the-public-theater-volume-2-new-york-1980",
  "Live at the Public Theater, Volume 2: New York 1980",
  1987,
  "Blackhawk Records",
  "gevans",
  "dave-bargeron:brass;hamiet-bluiett:woodwind;arthur-blythe:sax;john-clark:frh;cobham:ds;gevans:electric grand piano;jon-faddis:tp;masabumi-kikuchi:key;tim-landers:b;pete-levin:key;george-lewis:tb;alyrio-lima:perc;hannibal-marvin-peterson:tp;lew-soloff:tp"
 ],
 [
  "live-at-the-public-theater-volume-1-new-york-1980",
  "Live at the Public Theater, Volume 1 (New York 1980)",
  1987,
  "Blackhawk Records",
  "gevans",
  "dave-bargeron:brass;hamiet-bluiett:woodwind;arthur-blythe:sax;john-clark:frh;cobham:ds;gevans:ep;jon-faddis:tp;masabumi-kikuchi:key;tim-landers:b;pete-levin:key;george-lewis:tb;alyrio-lima:perc;hannibal-marvin-peterson:tp;lew-soloff:tp"
 ],
 [
  "the-gil-evans-orchestra-plays-the-music-of-jimi-hendrix",
  "The Gil Evans Orchestra Plays the Music of Jimi Hendrix",
  1988,
  "BMG",
  "gevans",
  "pete-levin:key, frh;gevans:cond, key, p, arr;abercrombie:g;bruce-ditmas:ds, perc;sue-evans:perc;peter-gordon:frh;billy-harper:fl, ts, woodwind;david-horowitz:key, ep;howard-johnson:cl, tuba, wind instruments, reeds;ryo-kawasaki:g;trevor-koehler:sax, woodwind;keith-loving:g;tom-bones-malone:fl, sax, wind instruments;michael-moore:b;don-pate:b;hannibal-marvin-peterson:tp, vo;david-sanborn:fl, ss, sax, woodwind;warren-smith:perc;lew-soloff:tp, brass;george-adams:woodwind;herb-bushler:b;john-clark:frh;joe-daley:tb;ernie-royal:brass;bob-stewart:tuba;tony:ds"
 ],
 [
  "concierto-de-aranjuez",
  "Concierto de Aranjuez",
  1988,
  "Giants of Jazz",
  "miles,gevans",
  "pchambers:b;cobb:ds;miles:tp;wkelly:p;mobley:ts"
 ],
 [
  "jazz-by-sun-ra",
  "Jazz by Sun Ra",
  1957,
  "Transition",
  "sun-ra",
  "robert-barry:ds;richard-evans:b;john-gilmore:ts;wilburn-green:b;jim-herndon:timpani;arthur-hoyle:tp;pat-patrick:bs;julian-priester:tb;james-scales:as;sun-ra:p"
 ],
 [
  "the-heliocentric-worlds-of-sun-ra-volume-1",
  "The Heliocentric Worlds of Sun Ra, Volume 1",
  1965,
  "ESP-Disk’",
  "sun-ra",
  "marshall-allen:as, fl, perc, bell;ronnie-boykins:b;chris-capers:tp;robert-cummings:bcl, perc;danny-davis:as, fl;john-gilmore:ts, timpani;teddy-nance:tb;pat-patrick:bs, perc;bernard-pettaway:tb;sun-ra:vib, p, electronic instruments, timpani;jimmy-johnson:perc, timpani"
 ],
 [
  "monorails-and-satellites",
  "Monorails and Satellites",
  1973,
  "El Saturn Records",
  "sun-ra",
  "sun-ra:p"
 ],
 [
  "space-is-the-place",
  "Space Is the Place",
  1973,
  "Blue Thumb Records",
  "sun-ra",
  "sun-ra:arr, org, p;eloe-omoe:bcl, fl;pat-patrick:b, bs, vo;danny-ray-thompson:bs, fl, vo;cheryl-banks:vo;akh-tal-ebah:vo, tp, flh;john-gilmore:ts, vo;judith-holton:vo;june-tyson:vo;ruth-wright:vo;kwame-hadi:tp;marshall-allen:fl, as;danny-davis:fl, as;atakatun:perc;lex-humphries:ds;odun:perc"
 ],
 [
  "st-louis-blues-solo-piano",
  "St. Louis Blues: Solo Piano",
  1978,
  "Improvising Artists Inc.",
  "sun-ra",
  "sun-ra:p, arr"
 ],
 [
  "new-steps",
  "New Steps",
  1978,
  "Horo Records",
  "sun-ra-quartet",
  "luqman-ali:ds;john-gilmore:ts;michael-ray:tp;sun-ra:key"
 ],
 [
  "omniverse",
  "Omniverse",
  1979,
  "El Saturn Records",
  "the-sun-ra-arkestra",
  "hayes-burnett:b;samarai-celestial:ds;john-gilmore:ts;sun-ra:p, ds;charles-davis:bs;michael-ray:tp"
 ],
 [
  "visions",
  "Visions",
  1979,
  "SteepleChase",
  "walt-dickerson,sun-ra",
  "walt-dickerson:vib;sun-ra:p"
 ],
 [
  "aurora-borealis",
  "Aurora Borealis",
  1981,
  "El Saturn Records",
  "sun-ra",
  "sun-ra:p"
 ],
 [
  "john-cage-meets-sun-ra",
  "John Cage Meets Sun Ra",
  1987,
  "Meltdown Records",
  "john-cage,sun-ra",
  "sun-ra:key;john-cage:vo"
 ],
 [
  "blue-delight",
  "Blue Delight",
  1989,
  "A&M Records",
  "sun-ra",
  "higgins:ds;carl-leblanc:g;julian-priester:tb;earl-buster-smith:ds;tommy-turrentine:tp;ahmed-abdullah:tp"
 ],
 [
  "standards-2",
  "Standards",
  2000,
  "1201 music",
  "sun-ra",
  "sun-ra:p;wilbur-ware:b;ronnie-boykins:b;john-gilmore:ts;clifford-jarvis:ds;walter-miller:tp"
 ],
 [
  "piano-recital-teatro-la-fenice",
  "Piano Recital: Teatro la Fenice",
  2003,
  "Golden Years of New Jazz",
  "sun-ra",
  "sun-ra:p"
 ],
 [
  "the-anthology-album",
  "The Anthology Album",
  2015,
  "instructive sound",
  "sun-ra",
  "marshall-allen:as;bo-bailey:tb;ronnie-boykins:b;william-cochran:ds;charles-davis:bs;hobart-dotson:tp;john-gilmore:ts;pat-patrick:bs;spaulding:as;sun-ra:p;robert-barry:ds;richard-evans:b;wilburn-green:b;jim-herndon:timpani;arthur-hoyle:tp;julian-priester:tb;james-scales:as"
 ],
 [
  "haverford-college-1980-solo-rhodes-piano",
  "Haverford College 1980 - Solo Rhodes Piano",
  2019,
  "",
  "sun-ra",
  "sun-ra:ep;walt-dickerson:vib"
 ],
 [
  "lover-man",
  "Lover Man",
  1951,
  "Decca Records",
  "billie-holiday",
  "bob-haggart:cond, b;billy-butterfield:tp;art-drelinger:ts;al-klink:as;toots-mondello:as;dan-perry:g;hank-ross:ts;norris-bunny-shawker:ds;bill-stegmeyer:reeds;bobby-tucker:p;billie-holiday:vo"
 ],
 [
  "billie-holiday-sings",
  "Billie Holiday Sings",
  1952,
  "Clef Records",
  "billie-holiday",
  "ray-brown:b;barney-kessel:g;oscar-peterson:p;flip-phillips:ts;charlie-shavers:tp;alvin-stoller:ds;billie-holiday:vo"
 ],
 [
  "solitude",
  "Solitude",
  1952,
  "Clef Records",
  "billie-holiday",
  "ray-brown:b;barney-kessel:g;oscar-peterson:p;flip-phillips:ts;charlie-shavers:tp;alvin-stoller:ds;billie-holiday:vo"
 ],
 [
  "an-evening-with-billie-holiday",
  "An Evening With Billie Holiday",
  1953,
  "Clef Records",
  "billie-holiday",
  "ray-brown:b;freddie-green:g;gus-johnson:ds;joe-newman:tp;oscar-peterson:p;paul-quinichette:ts;billie-holiday:vo;j-c-heard:ds"
 ],
 [
  "billie-holiday",
  "Billie Holiday",
  1954,
  "Clef Records",
  "billie-holiday",
  "billie-holiday:vo;ray-brown:b;barney-kessel:g;oscar-peterson:p;flip-phillips:ts;alvin-stoller:ds;charlie-shavers:tp"
 ],
 [
  "jazz-at-the-philharmonic",
  "Jazz at the Philharmonic",
  1954,
  "Clef Records",
  "billie-holiday",
  "dave-barbour:g;dave-coleman:ds;wardell-gray:ts;illinois-jacquet:ts;howard-mcghee:tp;charles-mingus:b;milt-raskin:p;willie-smith:as;charlie-ventura:ts;billie-holiday:vo;charlie-drayton:b;ken-kersey:p;barney-kessel:g;jackie-mills:ds;trummy-young:tb;georgie-auld:as;tiny-grimes:g;joe-guy:tp;j-c-heard:ds;al-mckibbon:b;lester-young:ts"
 ],
 [
  "music-for-torching",
  "Music for Torching",
  1955,
  "Clef Records",
  "billie-holiday",
  "larry-bunker:ds;benny-carter:as;harry-sweets-edison:tp;barney-kessel:g;jimmy-rowles:p;john-simmons:b;billie-holiday:vo"
 ],
 [
  "velvet-mood",
  "Velvet Mood",
  1956,
  "Clef Records",
  "billie-holiday",
  "billie-holiday:vo"
 ],
 [
  "lady-sings-the-blues",
  "Lady Sings the Blues",
  1956,
  "Clef Records",
  "billie-holiday",
  "aaron-bell:b;kenny-burrell:g;wkelly:p;lenny-mcbrowne:ds;paul-quinichette:ts;tony-scott:cl;charlie-shavers:tp, tb;billie-holiday:vo;red-callender:b;harry-sweets-edison:tp;chico-hamilton:ds;barney-kessel:g;willie-smith:as;bobby-tucker:p"
 ],
 [
  "body-and-soul-2",
  "Body and Soul",
  1957,
  "",
  "billie-holiday",
  "harry-sweets-edison:tp;barney-kessel:g;red-mitchell:b;jimmy-rowles:p;alvin-stoller:ds;ben-webster:ts;joe-mondragon:b;billie-holiday:vo;larry-bunker:ds"
 ],
 [
  "songs-for-distingue-lovers",
  "Songs for Distingué Lovers",
  1958,
  "Verve",
  "billie-holiday",
  "harry-sweets-edison:tp;barney-kessel:g;joe-mondragon:b;jimmy-rowles:p;alvin-stoller:ds;ben-webster:ts;billie-holiday:vo;red-mitchell:b;larry-bunker:ds"
 ],
 [
  "stay-with-me",
  "Stay With Me",
  1958,
  "Verve",
  "billie-holiday",
  "billy-bauer:g;cozy-cole:ds;leonard-gaskin:b;budd-johnson:ts;tony-scott:cl;charlie-shavers:tp;billy-taylor:p;billie-holiday:vo"
 ],
 [
  "the-blues-are-brewin",
  "The Blues Are Brewin’",
  1958,
  "Decca Records",
  "billie-holiday",
  "sy-oliver:cond"
 ],
 [
  "at-newport-2",
  "At Newport",
  1958,
  "Verve",
  "ella-fitzgerald,billie-holiday",
  "don-abney:p;jo-jones:ds;wendell-marshall:b;ella-fitzgerald:vo;joe-benjamin:b;mal-waldron:p;billie-holiday:vo"
 ],
 [
  "lady-in-satin",
  "Lady in Satin",
  1958,
  "Efor, S.L",
  "billie-holiday",
  "ray-ellis:cond;danny-bank:fl;phil-bodner:fl;sidney-brecher:vln;maurice-brown:cello;billy-butterfield:tp;mel-davis:tp;richard-dickler:vln;barry-galbraith:g;bernie-glow:tp;emanuel-green:vln;jack-green:tb;urbie-green:tb;milt-hinton:b;harry-hoffman:vln;jjjohnson:tb;osie-johnson:ds;harry-katzman:vln;leo-kruczek:vln;milton-lomask:vln;harry-melnikoff:vln;tom-mitchell:tb;george-ockner:vln;thomas-parshley:fl;romeo-penque:fl;janet-putnam:harp;sam-rand:vln;david-soyer:cello;mal-waldron:p;elise-bretton:vo;billie-holiday:vo;miriam-workman:vo"
 ],
 [
  "ella-sings-gershwin",
  "Ella Sings Gershwin",
  1950,
  "Decca Records",
  "ella-fitzgerald,ellis-larkins",
  "ellis-larkins:p;ella-fitzgerald:vo"
 ],
 [
  "ella-songs-in-a-mellow-mood",
  "Ella-Songs in a Mellow Mood",
  1954,
  "Decca Records",
  "ella-fitzgerald",
  "ellis-larkins:p;ella-fitzgerald:vo"
 ],
 [
  "sweet-and-hot",
  "Sweet and Hot",
  1955,
  "Decca Records",
  "ella-fitzgerald",
  "andre-previn:cond;ella-fitzgerald:vo;john-scott-trotter:cond;warren-baker:sax;perry-botkin:g;buddy-cole:p;ziggy-elman:tp;nick-fatool:ds;bobby-guy:tp;dave-harris:sax;joe-howard:tb;matty-matlock:sax;wendell-mayhew:tb;red-nichols:tp;phil-stephens:b;ted-vesely:tb;benny-carter:cond"
 ],
 [
  "lullabies-of-birdland",
  "Lullabies of Birdland",
  1955,
  "Decca Records",
  "ella-fitzgerald",
  "sy-oliver:cond;everett-barksdale:g;sandy-block:b;jimmy-crawford:ds;hjones:p;sam-the-man-taylor:ts;ella-fitzgerald:vo;johnny-blowers:ds;arnold-fishkind:b;will-bradley:tb;ernie-caceres:bs;morey-feld:ds;andy-ferretti:tp;stan-freeman:p;chris-griffin:tp;bob-haggart:b;fred-ohms:tb;bob-peck:tp;danny-perri:g;jack-satterfield:tb;don-abney:p;larry-bunker:ds;joe-mondragon:b;ray-brown:b;idrees-sulieman:tp;bill-doggett:org;dick-jacobs:glockenspiel;rudy-taylor:ds;sid-cooper:sax;harry-feldman:sax;felix-giobbe:b;chuck-genduso:tp;irv-kluger:ds;william-pritchard:tb;moe-wechsler:p;hy-white:g"
 ],
 [
  "ella-fitzgerald-sings-the-rodgers-and-hart-song-book",
  "Ella Fitzgerald Sings the Rodgers and Hart Song Book",
  1956,
  "Verve",
  "ella-fitzgerald",
  "buddy-bregman:cond, arr;unknown:vln;bob-cooper:oboe, ts, fl, sax, cor anglais, woodwind;vincent-derosa:frh, flh;corky-hale:harp;barney-kessel:g;robert-la-marchina:cello;edgar-lustgarten:cello;joe-mondragon:b;ted-nash-2:fl, ts, sax, woodwind;paul-smith:p, arr;alvin-stoller:ds;ella-fitzgerald:vo;chuck-gentry:bs, bcl, bassoon;jules-kinsler:fl;arnold-koblentz:oboe, cor anglais;ray-linn:tp;abe-most:cl;milt-bernhart:tb;pete-candoli:tp;maynard-ferguson:tp;conrad-gozzo:tp;joe-howard:tb;george-roberts:tb;bud-shank:fl, as, sax, woodwind;maurice-stein:as, fl, sax, woodwind;lloyd-ulyate:tb;milt-holland:perc;wilbur-schwartz:fl"
 ],
 [
  "ella-fitzgerald-sings-the-cole-porter-song-book",
  "Ella Fitzgerald Sings the Cole Porter Song Book",
  1956,
  "Verve",
  "ella-fitzgerald",
  "buddy-bregman:arr, cond;milt-bernhart:tb;pete-candoli:tp;bob-cooper:ts, oboe;harry-sweets-edison:tp;maynard-ferguson:tp;herb-geller:as;chuck-gentry:bs;conrad-gozzo:tp;corky-hale:harp;joe-howard:tb;barney-kessel:g;robert-la-marchina:cello;edgar-lustgarten:cello;joe-mondragon:b;ted-nash-2:ts, fl;george-roberts:tb;bud-shank:as;paul-smith:p;alvin-stoller:ds;lloyd-ulyate:tb;ella-fitzgerald:vo"
 ],
 [
  "ella-fitzgerald-sings-the-duke-ellington-song-book",
  "Ella Fitzgerald Sings the Duke Ellington Song Book",
  1957,
  "Verve",
  "ella-fitzgerald",
  "william-cat-anderson:tp;willie-cook:tp;duke-ellington:p;dizzy-gillespie:tp;ray-nance:tp, vln;clark-terry:tp;ella-fitzgerald:vo;harry-carney:bcl, cl, bs;frank-foster:ts;paul-gonsalves:ts;jimmy-hamilton:cl, ts, reeds;johnny-hodges:as;quentin-jackson:tb;russell-procope:as, cl, reeds;john-sanders:tb;jimmy-woode:b;britt-woodman:tb;sam-woodyard:ds;barney-kessel:g;joe-mondragon:b;paul-smith:p;stuff-smith:vln;alvin-stoller:ds;ben-webster:ts"
 ],
 [
  "ella-fitzgerald-sings-the-duke-ellington-song-book-volume-2",
  "Ella Fitzgerald Sings the Duke Ellington Song Book, Volume 2",
  1957,
  "Verve",
  "ella-fitzgerald",
  "barney-kessel:g;joe-mondragon:b;paul-smith:p;stuff-smith:vln;alvin-stoller:ds;ben-webster:ts;ella-fitzgerald:vo;ray-brown:b;herb-ellis:g;oscar-peterson:p;william-cat-anderson:tp;harry-carney:bcl, cl;willie-cook:tp;duke-ellington:p;frank-foster:ts;paul-gonsalves:ts;jimmy-hamilton:cl, ts;johnny-hodges:as;quentin-jackson:tb;ray-nance:tp, vln;russell-procope:as, cl;john-sanders:tb;clark-terry:tp;jimmy-woode:b;britt-woodman:tb;sam-woodyard:ds"
 ],
 [
  "like-someone-in-love",
  "Like Someone in Love",
  1957,
  "Verve",
  "ella-fitzgerald,frank-de-vol-and-his-orchestra",
  "frank-de-vol:cond;getz:sax;ella-fitzgerald:vo"
 ],
 [
  "ella-fitzgerald-sings-the-irving-berlin-song-book",
  "Ella Fitzgerald Sings the Irving Berlin Song Book",
  1958,
  "Verve",
  "ella-fitzgerald",
  "paul-weston:arr, cond;ella-fitzgerald:vo"
 ],
 [
  "ella-fitzgerald-sings-the-gershwin-song-book-volume-1",
  "Ella Fitzgerald Sings the Gershwin Song Book, Volume 1",
  1959,
  "Verve",
  "ella-fitzgerald",
  "nelson-riddle:cond, arr;ella-fitzgerald:vo;victor-bay:vln;alex-beller:vln;milt-bernhart:tb;buddy-collette:woodwind;vincent-derosa:frh;alvin-dinkin:vln;herb-ellis:g;frank-flynn:perc;jacques-gasselin:vln;james-getzoff:vln;ben-gill:vln;stanley-harris:vln;armand-kaproff:cello;murray-kellner:vln;harry-klee:woodwind;joe-koch:woodwind;cappy-lewis:tp;vito-n-mangano:tp;dale-mcmickle:tp;joe-mondragon:b;ted-nash-2:as;richard-noel:tb;pullman-tommy-pederson:tb;kurt-reher:cello;george-roberts:tb;nathan-ross:vln;eudice-shapiro:vln;shorty-sherock:tp;barbara-simons:vln;eleanor-slatkin:cello;felix-slatkin:vln;paul-smith:p;marshall-sosson:vln;alvin-stoller:ds;champ-webb:woodwind;victor-arno:vln;larry-bunker:perc;joe-comfort:b;james-decker:frh;harold-dicterow:vln;don-fagerquist:tp;david-filerman:cello;ed-gilbert:tuba;jewell-grant:woodwind;william-green:woodwind;elizabeth-greenschpoon:cello;jules-jacob:woodwind;barney-kessel:g;ronnie-lang:as;mel-lewis:ds;dick-nash:tb;george-neikrug:cello;erno-neufeld:vln;jimmy-priddy:tb;wilbur-schwartz:woodwind;paul-shure:vln;israel-baker:vln;vince-darosa:frh;karl-dekarske:tb;walter-edelstein:vln;katherina-julyie:harp;manny-klein:tp;paul-robyn:vln;barbara-simmons:vln;gerald-vinci:vln;pete-candoli:tp;gene-cipriano:woodwind;lou-levy:p;joseph-triscari:tp"
 ],
 [
  "ella-fitzgerald-sings-the-gershwin-song-book-vol-2",
  "Ella Fitzgerald Sings the Gershwin Song Book, Vol. 2",
  1959,
  "Verve",
  "ella-fitzgerald",
  "nelson-riddle:arr, cond;ella-fitzgerald:vo;victor-bay:vln;alex-beller:vln;red-callender:tuba;pete-candoli:tp;buddy-collette:woodwind;joe-comfort:b;alvin-dinkin:vln;herb-ellis:g;frank-flynn:perc;jacques-gasselin:vln;chuck-gentry:bs;ben-gill:vln;armand-kaproff:cello;lou-kievman:vln;harry-klee:woodwind;ralph-lane:vln;ronnie-lang:as;lou-levy:p;cappy-lewis:tp;joseph-livoti:vln;dan-lube:vln;edgar-lustgarten:cello;dale-mcmickle:tp;richard-noel:tb;pullman-tommy-pederson:tb;jimmy-priddy:tb;kurt-reher:cello;george-roberts:tb;misha-russell:vln;shorty-sherock:tp;paul-shure:vln;barbara-simons:vln;marshall-sosson:vln;alvin-stoller:ds;gerald-vinci:vln;champ-webb:woodwind;james-arkatov:cello;victor-arno:vln;elizabeth-greenschpoon:cello;murray-kellner:vln;joe-mondragon:b;george-neikrug:cello;erno-neufeld:vln;bill-richmond:ds;paul-robyn:vln;paul-smith:p;dave-sterkin:vln;israel-baker:vln;milt-bernhart:tb;vince-darosa:frh;karl-dekarske:tb;walter-edelstein:vln;don-fagerquist:tp;james-getzoff:vln;katherina-julyie:harp;manny-klein:tp;joe-koch:woodwind;ted-nash-2:as;nathan-ross:vln;barbara-simmons:vln;larry-bunker:perc;james-decker:frh;vincent-derosa:frh;harold-dicterow:vln;david-filerman:cello;ed-gilbert:tuba;jewell-grant:woodwind;william-green:woodwind;stanley-harris:vln;jules-jacob:woodwind;barney-kessel:g;mel-lewis:ds;dick-nash:tb;wilbur-schwartz:woodwind;eleanor-slatkin:cello;felix-slatkin:vln"
 ],
 [
  "get-happy",
  "Get Happy!",
  1959,
  "Verve",
  "ella-fitzgerald",
  "paul-weston:arr, cond;ella-fitzgerald:vo"
 ],
 [
  "ella-swings-lightly",
  "Ella Swings Lightly",
  1959,
  "Verve",
  "ella-fitzgerald",
  "marty-paich:arr, cond;vincent-derosa:frh;bob-enevoldsen:tb, ts;don-fagerquist:tp;med-flory:bs;bill-holman:ts;lou-levy:p;mel-lewis:ds;joe-mondragon:b;al-porcino:tp;bud-shank:as;ella-fitzgerald:vo"
 ],
 [
  "ella-fitzgerald-sings-the-george-and-ira-gershwin-song-book",
  "Ella Fitzgerald Sings the George and Ira Gershwin Song Book",
  1959,
  "Verve",
  "ella-fitzgerald",
  "nelson-riddle:cond, arr;victor-bay:vln;alex-beller:vln;red-callender:tuba;pete-candoli:tp;buddy-collette:woodwind;joe-comfort:b;alvin-dinkin:vln;herb-ellis:g;frank-flynn:perc;jacques-gasselin:vln;chuck-gentry:bs;ben-gill:vln;armand-kaproff:cello;lou-kievman:vln;harry-klee:woodwind;ralph-lane:vln;ronnie-lang:as;lou-levy:p;cappy-lewis:tp;joseph-livoti:vln;dan-lube:vln;edgar-lustgarten:cello;dale-mcmickle:tp;richard-noel:tb;pullman-tommy-pederson:tb;jimmy-priddy:tb;kurt-reher:cello;george-roberts:tb;misha-russell:vln;shorty-sherock:tp;paul-shure:vln;barbara-simons:vln;marshall-sosson:vln;alvin-stoller:ds;gerald-vinci:vln;champ-webb:woodwind;ella-fitzgerald:vo;victor-arno:vln;larry-bunker:perc;james-decker:frh;vincent-derosa:frh;harold-dicterow:vln;don-fagerquist:tp;david-filerman:cello;ed-gilbert:tuba;jewell-grant:woodwind;william-green:woodwind;elizabeth-greenschpoon:cello;stanley-harris:vln;jules-jacob:woodwind;murray-kellner:vln;barney-kessel:g;mel-lewis:ds;dick-nash:tb;george-neikrug:cello;erno-neufeld:vln;nathan-ross:vln;wilbur-schwartz:woodwind;eleanor-slatkin:cello;felix-slatkin:vln;paul-smith:p;milt-bernhart:tb;james-getzoff:vln;joe-koch:woodwind;vito-n-mangano:tp;joe-mondragon:b;ted-nash-2:as;eudice-shapiro:vln;israel-baker:vln;vince-darosa:frh;karl-dekarske:tb;walter-edelstein:vln;katherina-julyie:harp;manny-klein:tp;paul-robyn:vln;barbara-simmons:vln;david-frisina:vln;marvin-limonick:vln;alex-neimann:vln;lou-raderman:vln;buck-skalak:woodwind;ralph-pena:b;james-arkatov:cello;bill-richmond:ds;dave-sterkin:vln;gene-cipriano:woodwind;joseph-triscari:tp"
 ],
 [
  "sarah-vaughan",
  "Sarah Vaughan",
  1950,
  "Columbia",
  "sarah-vaughan",
  "miles:tp;bennie-green:tb;freddie-green:g;j-c-heard:ds;budd-johnson:ts;mundell-lowe:g;tony-scott:cl;billy-taylor-jr:b;jimmy-jones:p;sarah-vaughan:vo"
 ],
 [
  "in-the-land-of-hi-fi-2",
  "In the Land of Hi-Fi",
  1955,
  "EmArcy",
  "sarah-vaughan",
  "ernie-wilkins:cond, arr;cannonball:as;joe-benjamin:b;bernie-glow:tp;roy-haynes:ds;jjjohnson:tb;jimmy-jones:p;turk-van-lake:g;sam-marowitz:as;jerome-richardson:fl, ts;ernie-royal:tp;kwinding:tb;sarah-vaughan:vo"
 ],
 [
  "my-kinda-love",
  "My Kinda Love",
  1955,
  "MGM Records",
  "sarah-vaughan",
  "sarah-vaughan:vo;kclarke:ds;leroy-harris:as;leo-parker:bs;bud-powell:p;hank-ross:cl;ted-sturgis:b;freddy-webster:tp"
 ],
 [
  "after-hours-with-sarah-vaughan",
  "After Hours With Sarah Vaughan",
  1955,
  "Columbia",
  "sarah-vaughan",
  "sarah-vaughan:vo"
 ],
 [
  "sarah-vaughan-2",
  "Sarah Vaughan",
  1955,
  "EmArcy",
  "sarah-vaughan",
  "ernie-wilkins:arr, cond;joe-benjamin:b;clifford-brown:tp;roy-haynes:ds;jimmy-jones:p;herbie-mann:fl;paul-quinichette:ts, sax;sarah-vaughan:vo"
 ],
 [
  "sarah-vaughan-sings-george-gershwin",
  "Sarah Vaughan Sings George Gershwin",
  1957,
  "Mercury Records",
  "sarah-vaughan",
  "sarah-vaughan:vo"
 ],
 [
  "sings-broadway-great-songs-from-hit-shows",
  "Sings Broadway: Great Songs from Hit Shows",
  1957,
  "Mercury Records",
  "sarah-vaughan",
  "sarah-vaughan:vo;rdavis:b;roy-haynes:ds;jimmy-jones:p"
 ],
 [
  "wonderful-sarah",
  "Wonderful Sarah",
  1957,
  "Mercury Records",
  "sarah-vaughan",
  "hugo-peretti:arr, cond;sarah-vaughan:vo"
 ],
 [
  "in-a-romantic-mood",
  "In a Romantic Mood",
  1958,
  "Mercury Records",
  "sarah-vaughan",
  "sarah-vaughan:vo"
 ],
 [
  "vaughan-and-violins",
  "Vaughan and Violins",
  1958,
  "Mercury Records",
  "sarah-vaughan",
  "kansas-fields:ds;maurice-vander:p;sarah-vaughan:vo;quincy-jones:arr;william-boucaya:bs;ronnell-bright:p;kclarke:ds;pierre-cullaz:g;michel-hausser:vib;jo-hrasko:bs;marcel-hrasko:as;zoot-sims:ts"
 ],
 [
  "the-magic-of-sarah-vaughan",
  "The Magic of Sarah Vaughan",
  1959,
  "Mercury Records",
  "sarah-vaughan",
  "sarah-vaughan:vo"
 ],
 [
  "after-hours-at-the-london-house",
  "After Hours at the London House",
  1959,
  "Mercury Records",
  "sarah-vaughan",
  "ronnell-bright:p;henry-coker:tb;wendell-culley:tp;rdavis:b;roy-haynes:ds;thad-jones:tp;frank-wess:ts;sarah-vaughan:vo"
 ],
 [
  "no-count-sarah",
  "No Count Sarah",
  1959,
  "Mercury Records",
  "sarah-vaughan",
  "frank-foster:ts, sax;ronnell-bright:p;henry-coker:tb;wendell-culley:tp;rdavis:b;charlie-fowlkes:bs, sax;freddie-green:g;billy-mitchell:ts, sax;sonny-payne:ds, perc;benny-powell:tb;marshall-royal:sax, cl, as, reeds;frank-wess:sax, as, fl, ts, woodwind;snooky-young:tp;al-grey:tb;thad-jones:tp;sarah-vaughan:vo;joe-newman:tp"
 ],
 [
  "close-to-you",
  "Close to You",
  1960,
  "Mercury Records",
  "sarah-vaughan",
  "sarah-vaughan:vo"
 ],
 [
  "dreamy",
  "Dreamy",
  1960,
  "Roulette",
  "sarah-vaughan",
  "percy-brice:ds;barry-galbraith:g;janet-soyer:harp;sarah-vaughan:vo;harry-sweets-edison:tp"
 ],
 [
  "out-there-with-betty-carter",
  "Out There With Betty Carter",
  1958,
  "Peacock Records",
  "betty-carter",
  "jerome-richardson:bassoon, fl, ts;ray-copeland:tp;kenny-dorham:tp;golson:ts;tommy-gryce:as;sjones:b;wkelly:p;jimmy-powell:as;sahib-shihab:bs;charles-specs-wright:ds;betty-carter:vo;john-peck-morrison:b;melba-liston:tb"
 ],
 [
  "the-modern-sound-of-betty-carter",
  "The Modern Sound of Betty Carter",
  1960,
  "ABC-Paramount",
  "betty-carter",
  "richard-wess:arr, cond;betty-carter:vo"
 ],
 [
  "ray-charles-and-betty-carter",
  "Ray Charles and Betty Carter",
  1961,
  "ABC-Paramount",
  "ray-charles,betty-carter",
  "marty-paich:arr, cond;hubbard:flh, tp;rudolph-johnson:ts;jeff-pevar:g;kevin-turner:g;betty-carter:vo;ray-charles:vo"
 ],
 [
  "inside-betty-carter",
  "Inside Betty Carter",
  1964,
  "United Artists",
  "betty-carter",
  "cranshaw:b;harold-mabern:p;roy-mccurdy:ds;betty-carter:vo"
 ],
 [
  "the-betty-carter-album",
  "The Betty Carter Album",
  1972,
  "",
  "betty-carter",
  "betty-carter:arr, vo;onaje-allan-gumbs:p;louis-hayes:ds;buster-williams:b;chipper-lyles:ds;danny-mixon:p"
 ],
 [
  "finally",
  "Finally",
  1975,
  "Blue Note",
  "betty-carter",
  "betty-carter:arr, vo;lisle-atkinson:b;al-harewood:ds;norman-simmons:p"
 ],
 [
  "now-its-my-turn",
  "Now It's My Turn",
  1976,
  "Roulette",
  "betty-carter",
  "walter-booker:b;jhicks:p;betty-carter:vo"
 ],
 [
  "look-what-i-got",
  "Look What I Got!",
  1988,
  "Verve",
  "betty-carter",
  "michael-bowie:b;don-braden:sax;benny-green:p;winard-harper:ds;betty-carter:vo;ira-coleman:b;lewis-nash:ds;stephen-scott:p;troy-davis:ds"
 ],
 [
  "the-audience-with-betty-carter",
  "The Audience With Betty Carter",
  1988,
  "Verve",
  "betty-carter",
  "jhicks:p;curtis-lundy:b;kenneth-washington:ds"
 ],
 [
  "the-bebop-girl",
  "The Bebop Girl",
  1989,
  "Official",
  "betty-carter",
  "betty-carter:vo;gigi-gryce:arr, cond;danny-bank:sax;conte-candoli:tp;jimmy-cleveland:tb;al-cohn:sax;joe-ferrante:tp;bernie-glow:tp;urbie-green:tb;osie-johnson:ds;hjones:p;sam-marowitz:sax;seldon-powell:sax;nick-travis:tp"
 ],
 [
  "droppin-things",
  "Droppin' Things",
  1990,
  "Verve",
  "betty-carter",
  "marc-cary:p;gregory-hutchinson:ds;tarus-mateen:b;betty-carter:vo;geri-allen:p;craig-handy:ts;hubbard:tp"
 ],
 [
  "its-not-about-the-melody",
  "It's Not About the Melody",
  1992,
  "Verve",
  "betty-carter",
  "craig-handy:ts;jhicks:p;ariel-j-roland:b;jeffrey-tain-watts:ds;betty-carter:vo;christian-mcbride:b;mmiller:p;lewis-nash:ds;cyrus-chestnut:p;clarence-penn:ds;walter-booker:b"
 ],
 [
  "feed-the-fire",
  "Feed the Fire",
  1994,
  "PolyGram Records, Inc.",
  "betty-carter",
  "geri-allen:p;dejohnette:ds;holland:b;betty-carter:vo"
 ],
 [
  "meet-betty-carter-and-ray-bryant-little-susie",
  "Meet Betty Carter and Ray Bryant / Little Susie",
  1995,
  "Sony BMG Music Entertainment",
  "betty-carter,ray-bryant,ray-bryant-trio",
  "ray-bryant:p;pjjones:ds;wendell-marshall:b;betty-carter:vo;jerome-richardson:fl;tommy-bryant:b;oliver-jackson:ds;eddie-locke:ds"
 ],
 [
  "the-carmen-mcrae-and-betty-carter-duets",
  "The Carmen McRae and Betty Carter Duets",
  1996,
  "Verve",
  "carmen-mcrae,betty-carter",
  "betty-carter:vo;carmen-mcrae:vo"
 ],
 [
  "abbey-lincolns-affair-a-story-of-a-girl-in-love",
  "Abbey Lincoln’s Affair... A Story of a Girl in Love",
  1957,
  "",
  "abbey-lincoln",
  "benny-carter:arr;jack-montrose:arr;marty-paich:arr;abbey-lincoln:vo"
 ],
 [
  "thats-him",
  "That’s Him!",
  1957,
  "Riverside",
  "abbey-lincoln,the-riverside-jazz-stars",
  "pchambers:b;kenny-dorham:tp;wkelly:p;roach:ds;rollins:ts;abbey-lincoln:vo"
 ],
 [
  "its-magic",
  "It’s Magic",
  1958,
  "Riverside",
  "abbey-lincoln",
  "golson:ts, arr;art-farmer:tp;curtis-fuller:tb;jo-jones:ds;sjones:b;wkelly:p;sahib-shihab:fl, bs;abbey-lincoln:vo;pchambers:b;kenny-dorham:tp;jerome-richardson:fl, bs"
 ],
 [
  "abbey-is-blue",
  "Abbey Is Blue",
  1959,
  "Riverside",
  "abbey-lincoln",
  "bob-boswell:b;julian-priester:tb;roach:ds;tommy-turrentine:tp;stanley-turrentine:ts;abbey-lincoln:vo;kenny-dorham:tp;pjjones:ds;sjones:b;wkelly:p;les-spann:g, fl;cedar-walton:p;phil-wright:p"
 ],
 [
  "straight-ahead-2",
  "Straight Ahead",
  1961,
  "Candid",
  "abbey-lincoln",
  "mal-waldron:p, arr;walter-benton:ts;art-davis:b;eric-dolphy:reeds;coleman-hawkins:ts;booker-little:tp, arr;julian-priester:tb, arr;roach:ds, arr;roger-montego-joe-sanders:perc;robert-whitley:perc"
 ],
 [
  "people-in-me",
  "People in Me",
  1973,
  "Philips",
  "abbey-lincoln",
  "abbey-lincoln:vo"
 ],
 [
  "talking-to-the-sun",
  "Talking to the Sun",
  1984,
  "enja",
  "abbey-lincoln",
  "abbey-lincoln:vo"
 ],
 [
  "a-tribute-to-billie-holliday",
  "A Tribute to Billie Holliday",
  1989,
  "",
  "abbey-lincoln",
  "mark-johnson:perc;tarik-shah:b;harold-vick:ts;james-weidman:p;abbey-lincoln:vo"
 ],
 [
  "the-world-is-falling-down",
  "The World Is Falling Down",
  1990,
  "Verve",
  "abbey-lincoln",
  "rcarter:arr, cond;jerry-dodgion:as;charlie-haden:b;higgins:ds;alain-jean-marie:p;mclean:as;clark-terry:flh, tp;abbey-lincoln:vo"
 ],
 [
  "you-gotta-pay-the-band",
  "You Gotta Pay the Band",
  1991,
  "Verve",
  "abbey-lincoln,getz",
  "abbey-lincoln:vo, arr;randolph-noel:arr;getz:ts;charlie-haden:b;mark-johnson:perc;hjones:p;maxine-roach:vertical viola"
 ],
 [
  "devils-got-your-tongue",
  "Devil’s Got Your Tongue",
  1992,
  "Verve",
  "abbey-lincoln",
  "randolph-noel:cond;yoron-israel:ds;rodney-kendrick:p;marcus-mclaurine:b;abbey-lincoln:vo;jjjohnson:tb;maxine-roach:vln;grady-tate:ds;cleotha-staples:vo;mavis-staples:vo;roebuck-pops-staples:vo;stanley-turrentine:ts;kehinde-ouhuru:ashiko;sule-ouhuru:djembe, agogô;babatunde-olatunji:perc, djembe, shekere, ashiko;gordy-ryan:junjung"
 ],
 [
  "abbey-sings-billie-volume-2",
  "Abbey Sings Billie, Volume 2",
  1992,
  "enja",
  "abbey-lincoln",
  "mark-johnson:perc;tarik-shah:b;harold-vick:ts;james-weidman:p;abbey-lincoln:vo"
 ],
 [
  "when-there-is-love",
  "When There Is Love",
  1993,
  "Gitanes Jazz",
  "abbey-lincoln,hjones",
  "hjones:p;abbey-lincoln:vo"
 ],
 [
  "a-turtles-dream",
  "A Turtle’s Dream",
  1995,
  "Gitanes Jazz Productions",
  "abbey-lincoln",
  "anne-gaelle-bisquay:cello;pierre-blanchard:vln;frederic-fymard:vln;marc-gilet:cello;charlie-haden:b;victor-lewis:ds;pat-metheny:g;vincent-pagliarin:vln;abbey-lincoln:vo"
 ],
 [
  "who-used-to-dance",
  "Who Used to Dance",
  1997,
  "Verve",
  "abbey-lincoln",
  "randolph-noel:arr;turu-alexander:perc;riley-bandy:as;michael-bowie:b;marc-cary:p;steve-coleman:as;alvester-garnett:perc;savion-glover:perc;graham-haynes:tp;rodney-kendrick:p;oliver-lake:as;frank-morgan:as;john-ormond:b;justin-robinson:as;aaron-walker:perc;bazzi-bartholomew-gray:vo;arthur-green:vo;abbey-lincoln:vo"
 ]
]) if (!have.has(r[0])) D.records.push(r);
  add(D.tracks ||= {}, {"ode-to-super":[["Monk's Dance",392],["Ode to Super",500],["Great Rainstreet Blues",610],["Watercircle",650],["Red Cross",721]],"altissimo":[["Another Hairdo",225],["Mode for Jay Mac",585],["Love Choral",452],["Fanfare",369],["Du (Rain)",212],["Hymn",187],["Telieledu Rama",453]],"infinite-jones":[["Infinite Jones",402],["Deliverance",823],["Jua",424],["Absitively Posolutely",177],["Rise On",197],["Who Can See the Shadow of the Moon",317],["Bamboo Madness",150]],"the-shadow-do":[["Winding Roads",199],["Mother Nature",395],["Love Tones",316],["Gentle Smiles (Saxy)",261],["Make Me Feel Better",281],["Sea Gypsy",377],["For My Baby",299],["Incident",180]],"music-is-my-sanctuary":[["Music Is My Sanctuary",382],["Carnaval De L'esprit",358],["Love Ballad",251],["Swing Thing",413],["Oo Baby Baby",355],["Macaroni",402]],"shadows":[["Marion's Theme",585],["Shadows",746],["Song of the Underground Railroad",623],["Peresina",871],["How Do You Keep the Music Playing",287],["Children of the Night",569],["Holiday for Strings",461]],"dreamsville":[["My Turn",339],["Saudade",474],["Namely You",558],["Dreamsville",427],["Asiatic Raes",377],["Bibbo’s Tune",375],["Eclipso",415],["When Last I Saw You",278],["Sound for Sore Ears",412]],"harlem-sunset":[["Another Planet",692],["Excuse Me Now",392],["I Want to Talk About You",441],["Club",253],["The Wizard",523],["Circle Dance",424],["We (To Kristen and Me)",318],["Harlem Sunset",152]],"alto-memories":[["Stolen Moments",516],["UFO",313],["Jeanine",554],["Minority",340],["Billie Bounce",229],["Embraceable You",360],["Capuchin Swing",371],["Lonely Woman",591],["When Lights Are Low",296],["Warm Valley",452]],"episode-one-children-of-harlem":[["Amos ’n’ Andy Theme One & Spoken Intro",188],["Tap Dancer",422],["If This Isn’t Love",640],["Tico Tico",525],["Ezekial Saw the Wheel",533],["Children of Harlem",456],["Crazy She Calls Me",775],["Heavy Blue",312],["Ruby Begonia & Amos ’n’ Andy Theme Two",91]],"homeland":[["New Life Blues",388],["Leira",568],["Guys and Dolls",426],["Falling",342],["Doron",524],["More Than That",649],["J.C.",452],["Homeland",717],["Kiki",446]],"harlem-bush-music-taifa-and-uhuru":[["Rise",327],["People Dance",636],["Du (Rain)",260],["Drinking Song",317],["Taifa",257],["Parted",122],["The Warrior's Song",368],["Blue (A Folk Tale)",987],["Uhuru Sasa",408],["Vietcong",315],["Celestial Blues",454],["The Planets",308]],"pharoahs-first":[["Seven by Seven",1585],["Bethera",1424]],"tauhid":[["Upper Egypt & Lower Egypt",976],["Japan",204],["Aum / Venus / Capricorn Rising",887]],"jewels-of-thought":[["Hum-Allah-Hum-Allah-Hum-Allah",904],["Sun in Aquarius, Part 1",502],["Sun in Aquarius, Part 2",1196]],"deaf-dumb-blind-summun-bukmun-umyun":[["Summun, Bukmun, Umyun",1281],["Let Us Go Into the House of the Lord",1067]],"thembi":[["Astral Traveling",350],["Red, Black & Green",536],["Thembi",425],["Love",313],["Morning Prayer",551],["Bailophone Dance",344]],"live-in-seattle":[["Cosmos",649,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Out of This World, Part 1",524,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Out of This World, Part 2",934,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Evolution, Part 1",1273,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Evolution, Part 2",909,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"],["Tapestry in Sound",367,"live, 1965-09-30: The Penthouse, Seattle (WA), USA"]],"journey-in-satchidananda":[["Journey in Satchidananda",400],["Shiva-Loka",398],["Stopover Bombay",174],["Something About John Coltrane",585],["Isis and Osiris",690,"live, 1970-07-04: The Village Gate, New York, NY, United States"]],"tatum-carter-bellson":[["My Blue Heaven",253],["Blues in B Flat",353],["Street of Dreams",238],["Idaho",264],["'s Wonderful",209],["Hands Across the Table",227],["Old Fashioned Love",309],["(I'm Left with the) Blues in My Heart",369]],"where":[["Rally",343,"studio, \"Where?\", 1961/06/20"],["Bass Duet",344,"studio, \"Where?\", 1961/06/20"],["Softly, as in a Morning Sunrise",458,"studio, \"Where?\", 1961/06/20"],["Where?",362,"studio, \"Where?\", 1961/06/20"],["Yes Indeed",352,"studio, \"Where?\", 1961/06/20"],["Saucer Eyes",307,"studio, \"Where?\", 1961/06/20"]],"all-members":[["Brooklyn Bridge",343],["Secret Love",413],["Softly as in a Morning Sunrise",218],["Fast Company",357],["But Beautiful",459],["All Members",371],["The Hearing",382]],"uptown-conversation":[["Uptown Conversation",368],["Ten Strings",259],["Half a Row",545],["R.J.",172],["Little Waltz",445],["Einbahnstrasse",443],["Doom",365]],"blues-farm":[["Blues Farm",482],["A Small Ballad",341],["Django",333],["A Hymn for Him",494],["Two-Beat Johnson",172],["R2, M1",367]],"the-dejohnette-complex":[["Equipoise",241],["The Major General",397],["Miles' Mode",398],["Requiem Number 1",146],["Mirror Image",313],["Papa-Daddy and Me",475],["Brown, Warm and Wintry",306],["Requiem Number 2",101]],"have-you-heard":[["Have You Heard?",1385],["For Jane",481],["Neophilia (Love of the New)",597],["Papa Daddy",1205]],"ruta-and-daitya":[["Overture Communion",360],["Ruta and Daitya",675],["All We Got",120],["Sounds of Peru (Submergence; Awakening)",391],["Algeria",347],["You Know, You Know",464],["Pastel Morning",124]],"jackeyboard":[["McCoy's Tune",682],["Fun Calypso",709],["Minority Blues",739],["Jack's Blues",612]],"together":[["Le Roi",360,"mono"],["Beau-Ty",773,"mono"],["Brown Sugar",898,"mono"]],"elvin":[["Lady Luck",379],["Buzz-At",391],["Shadowland",246],["Pretty Brown",210],["Ray-El",483],["Four and Six",301],["You Are Too Beautiful",260]],"conflict":[["Conflict",345],["Coming Home",360],["Aim",475],["Apart Together",403],["Look to Your Heart",349],["Pazmuerte",390]],"illumination":[["Nuttin' Out Jones",337],["Oriental Flower",230],["Half and Half",389],["Aborigine Dance in Scotland",253],["Gettin' on Way",315],["Just Us Blues",356]],"rip-rig-and-panic":[["No Tonic Pres",270],["Once in a While",235],["From Bechet, Byas and Fats",445],["Mystical Dream",155],["Rip, Rig and Panic",418],["Black Diamond",320],["Slippery, Hippery, Flippery",290]],"experience-and-judgment":[["Celestial Blues",206],["Experience",179],["Judgment",180],["I Know This Love Can’t Be Wrong",264],["Hibiscus",281],["You Should’ve Seen the Way",154],["Tune Up",252],["Rosemary Blue",207],["Being Uptight",188],["A Place Where Love Is",280],["Trust Us to Find the Way",161],["The Power of My Mind",175]],"ballads-blues-and-bey":[["Someone to Watch Over Me",383],["You'd Be So Nice to Come Home To",490],["I Let a Song Go Out of My Heart",462],["In a Sentimental Mood",426],["Willow Weep for Me",407],["Yesterdays",462],["If You Could See Me Now",378],["I'm Just a Lucky So & So",325],["Day Dream",444],["Embraceable You",394]],"shades-of-bey":[["Like a Lover (O Cantador)",284],["Midnight Blue",351],["Get It Straight (Straight, No Chaser)",390],["Pretty Girl (The Star Crossed Lovers)",321],["River Man",263],["Dark Shadows",382],["Believin' It (Half & Half)",226],["Some Other Time",254],["The Last Light of Evening (Blood Count)",420],["Drume Negrita (Afro-Cuban Lullaby)",176]],"chillin-with-andy-bey":[["Mountain Greenery",380],["With a Song in My Heart",302],["When Your Lover Has Gone",346],["My Heart Stood Still",280],["There Will Never Be Another You",307],["The Other Half of Me",407],["You Stepped Out of a Dream",225],["Sophisticated Lady",295],["More Love Than Your Love",407],["I've Got a Crush on You",364]],"aint-necessarily-so":[["Intro",30],["Ain’t Necessarily So",420],["Hey, Love",564],["All the Things You Are",322],["I Let a Song Go Out of My Heart",549],["If I Should Lose You",542],["On Second Thought",560],["Brother, Can You Spare a Dime?",518],["Someone to Watch Over Me",495]],"almanac":[["Specific Gravity One",382],["Symbiosis",332],["Emotivations",241],["Almanac",373],["Hallucinogen",222],["Double Split",225],["J.C. Dudley",172]],"mutima":[["From Within",681],["Voice of the 7th Angel",122],["Life Waves",553],["Mutima",821],["A Feeling",158],["Tulsa Black",370]],"luv":[["Mystic Man",401],["Stillness",394],["Nameless",428],["Call of Liberation",275],["The Magnetic \"A\"",380],["To Yaisa and Wanda With Luv",513]],"time-speaks":[["I’ll Remember April",480],["Time Speaks",632],["No Dancin’",419],["Jordu",638],["Blues for Duane",313],["Theme for Maxine",498]],"power-trio":[["Cousin Mary",396],["After the Rain",489],["\"D\" Bass-IC Blues",409],["Duke's Place",579],["Chelsea Bridge",518],["After the Morning",447]],"at-the-five-spot-volume-1":[["Fire Waltz",825,"live, \"Five Spot\", 1961/07/16"],["Bee Vamp",748,"live, \"Five Spot\", 1961/07/16, main take"],["The Prophet",1279]],"jazz-for-a-sunday-afternoon":[["Blues For Max",550],["Lullaby Of The Leaves",565],["Lover Come Back To Me",1155]],"heavy-sounds":[["Raunchy Rita",695],["Shiny Stockings",313],["M.E.",160],["Summertime",695],["Elvin's Guitar Blues",209],["Here's That Rainy Day",422]],"tenderness":[["Tenderness",580],["Devine Gemini",219],["So Thoughtful",287],["The Road Must Bend",542],["Play Son Play",488]],"four-play":[["Tokyo Road",442],["Japanese Dream",701],["I Mean You",364],["For My Nephews",506],["Hi-Fly",617],["Misako - Beautiful Shore",385]],"the-new-york-jazz-quartet-in-chicago":[["Four the Hard Way",0],["Wisteria",449],["Raise a Ruckus",0],["H & T Blues",0],["Ain't Nothin New",0],["You Don't Know What Love Is",469]],"standards":[["Love Letters",458],["So in Love",499],["Slow Boat to China",313],["Without a Song",535],["I Should Care",315],["Fly Me to the Moon",365],["Disritmia",449],["With a Song in My Heart",366],["When You Wish Upon a Star",285],["No One Else but Me",287]],"weaver-of-dreams":[["Black Nile",366],["Sweet and Lovely",516],["Witchcraft",388],["Tokudo",472],["Weaver of Dreams",393],["Solar",478],["You Don't Know What Love Is",469],["I Mean You",387],["Doonda",218]],"blue-moon":[["Do Nothin' Till You Hear From Me",355],["In a Sentimental Mood",314],["Crazy He Calls Me",361],["Moon and Sand",427],["Body and Soul",376],["The Things We Did Last Summer",378],["If You Could See Me Now",498],["Time on My Hands",373],["Blue Moon",445],["Warm Valley",329],["With the Wind and Rain in Your Hair",349]],"complete-recordings":[["What Is This Thing Called Love",237],["C-Jam Blues",231],["Sister Suzi",283],["This Is All I Ask",157],["Love For Sale",265],["Blowin' In The Wind",261],["Satin Doll",295],["Days Of Wine And Roses",253],["Blue Azure (aka Azure Te)",156],["All The Young Ladies",205],["Cold Turkey",159],["Shake A Lady",166],["Favela",160],["Chicago Serenade",137],["Congolese Children",163],["Blues March",151],["O Morro",229],["Mandecee",144],["Sometime Ago",194],["Slip-up",164],["Hello Dolly",209],["I Wish You Love",197]],"pinnacle":[["The Hump",691],["Noble Ego",418],["Pinnacle",287],["Tayamisha",393],["Batuki",859]],"crystal-reflections":[["Prism",433],["The Enchanted Flower",566],["I Love You",316],["I Dream Too Much",332],["Vibrations",702],["My Funny Valentine",204]],"chet-baker-and-wolfgang-lackerschmid":[["Mr. Biko",543],["Balzwaltz",376],["The Latin One",145],["Rue Gregoire du Tour",392],["Here’s That Rainy Day",254],["Toku Do",388]],"dreams-come-true":[["When the Sky Is Clear",521],["Betcha by Golly Wow",404],["Ain't Misbehavin'",436],["Seascape",532],["So Falls the Past",576],["Dreams Come True",455]],"music-for-violin-and-jazz-quartet":[["Yeah",357],["Sugar",383],["Pretext",171],["House of Jade",389],["Silver Serenade",268],["Cookin' At The Continental",288],["Kasha",344],["Deadline",357]],"duo-exchange":[["Exchange, Part 1",814],["Exchange, Part 2",908]],"blackbird":[["Broadway Blues",246],["Slang",334],["Purple Haze",939],["Fannie Mae",185],["Blackbird",380],["Donna Lee",437],["Continuum",306],["Naima",352]],"touchin-on-trane":[["Touchin’ on Trane, Part A",881,"live, 1991: Total Music Meeting ’91, Haus der jungen Talente, Berlin, Germany"],["Touchin’ on Trane, Part B",425,"live, 1991: Total Music Meeting ’91, Haus der jungen Talente, Berlin, Germany"],["Touchin’ on Trane, Part C",748,"live, 1991: Total Music Meeting ’91, Haus der jungen Talente, Berlin, Germany"],["Touchin’ on Trane, Part D",1662,"live, 1991: Total Music Meeting ’91, Haus der jungen Talente, Berlin, Germany"],["Touchin’ on Trane, Part E",288,"live, 1991: Total Music Meeting ’91, Haus der jungen Talente, Berlin, Germany"]],"meditations":[["The Father and the Son and the Holy Ghost",689,"live, 1995-06-23: What is Jazz? Festival, Knitting Factory"],["Compassion",433,"live, 1995-06-23: What is Jazz? Festival, Knitting Factory"],["Love",820,"live, 1995-06-23: What is Jazz? Festival, Knitting Factory"],["Consequences",818,"live, 1995-06-23: What is Jazz? Festival, Knitting Factory"],["Serenity",112,"live, 1995-06-23: What is Jazz? Festival, Knitting Factory"],["Band Introductions",114,"live, 1995-06-23: What is Jazz? Festival, Knitting Factory"]],"the-october-revolution":[["For Bill Dixon I",2454,"live, 1994-10-22: Fez Room Under the Time Cafe, New York, NY, USA"],["The Death of Danny Love",454,"live, 1994-10-22: Fez Room Under the Time Cafe, New York, NY, USA"],["For Bill Dixon II",1513,"live, 1994-10-22: Fez Room Under the Time Cafe, New York, NY, USA"]],"golden-moments":[["Like Someone in Love",335],["Walkin'",746],["I Can't Get Started",210],["Free and Easy Blues",528],["My Melancholy Baby",735]],"live-at-the-half-note":[["Palo Alto",556],["How About You",558],["My Melancholy Baby",417],["Scrapple From the Apple",476],["You Stepped Out of a Dream",462],["317 East 32nd Street",464],["April",527],["It's You or No One",492],["Just Friends",341],["Baby, Baby All the Time",0],["Lennie-Bird",0],["Subconscious-Lee",0],["Background Music",0],["It's You or Noone",0],["Body and Soul",0],["All the Things You Are",0],["You Go To My Head",0],["Invention in A minor",0],["Easy Livin'",0],["Star Eyes",0]],"spirits-known-and-unknown":[["The Creator Has a Master Plan (Peace)",266],["One",190],["Echoes",342],["Song for My Father",320],["Damn Nam (Ain't Goin' to Vietnam)",286],["Malcolm's Gone",525],["Let the Rain Fall on Me",339]],"super-black-blues-volume-ii":[["Honey Hush",197],["Yakety Yak",265],["Cleanhead Blues",248],["I Had a Dream",243],["Person to Person",212],["Welcome to New York",308],["Disillusion Blues",263],["Damn Nam (Ain't Goin' to Vietnam)",191],["Stormy Monday Blues",319],["Sail On",146]],"3-shades-of-blue":[["Empty Ballroom Blues",294],["Duke's Place",215],["Echoes of Harlem",260],["Disillusion Blues",236],["Yearning",320],["Welcome to New York",250],["Black, Brown and Beautiful",230],["Rockin' in Rhythm",189],["Creole Love Call",296],["It's Glory",175]],"blues-and-the-soulful-truth":[["Let's Go Down to Lucy",265],["L-O-V-E",173],["Gypsy Queen",619],["Love Each Other",194],["Shape Your Mind to Die",321],["Boom-Boom-Boom",292],["China Doll",306],["C.C. Rider",382]],"a-piece-of-cake":[["Introduction",40],["One",303,"live, 1979-11-05: CIAK, Milano, Italy"],["Sunflower",525,"live, 1979-11-05: CIAK, Milano, Italy"],["Let the Rain Fall on Me",455,"live, 1979-11-05: CIAK, Milano, Italy"],["Boom! Boom! Boom!",250,"live, 1979-11-05: CIAK, Milano, Italy"],["Yo-Yo Blues",480,"live, 1979-11-05: CIAK, Milano, Italy"],["Night in Tunisia",395,"live, 1979-11-05: CIAK, Milano, Italy"],["Cousin Mary",390,"live, 1979-11-05: CIAK, Milano, Italy"]],"we-three":[["Reflection",262,"mono"],["Sugar Ray",384,"mono"],["Solitaire",530,"mono"],["After Hours",678,"mono"],["Sneakin’ Around",262,"mono"],["Our Delight",240,"mono"]],"just-us":[["Down Home",449],["Sweet and Lovely",419],["As Long as There's Music",226],["Well Now",119],["Cymbalism",422],["Con Alma",394],["Speak Low",424]],"cymbalism":[["Modette",587],["I'm Getting Sentimental Over You",336],["Go'n' Git It!",232],["La Palomeinding",400],["Medley: Hag/Cymbalism/Oleo",665]],"cracklin":[["Scoochie",353,"mono"],["Dorian",407,"mono"],["Sketch of Melba",0,"mono"],["Honeydew",0,"mono"],["Under Paris Skies",0,"mono"],["Bad News Blues",0,"mono"]],"hip-ensemble":[["Equipoise",258],["I’m So High",250],["Tangiers",359],["Nothing Ever Changes for You My Love",253],["Satan’s Mysterious Feeling",398],["Medley: You Name It / List Ev’ry Voice and Sing",566]],"copenhagen-groove":[["Being There",297],["The Pyramid",372],["Teenage Blues",325],["Ingen Mas (No Sweat)",400],["The Night Has a Thousand Eyes",445],["Christmas Waltz",399],["Lower East Side Blues",549]],"piano-music":[["What Is This Thing Called Love",275],["You and the Night and the Music",240],["I Fall in Love Too Easily",325],["Nice Work If You Can Get It",212],["My Funny Valentine",291],["Ballad in G-major",180],["Sous les ponts de Paris",106],["Where Am I Going",181],["Lullaby",227],["Liza",150],["Dankeschoen",187],["Pomona",320],["Stella by Starlight",360],["Hymn to a Better World",250]],"meets-thomas-clausen":[["Groove Merchant",0],["September Song",0],["Five Bebop Tunes",0],["It Might as Well Be Spring",0],["Satin Doll",0],["Sophisticated Lady",0],["Svinninge Blues",0],["Beautiful Love",0],["Rabbits Res",0],["Shiny Stockings",0]],"spanish-blue":[["Elegy",327],["Homecoming",443],["Melancolia",467],["P M",461],["Nardis",417],["Twelve Little Soldiers",202],["Spanish Blue",460]],"turn-out-of-the-stars":[["Everything I Love",245],["Someday My Prince Will Come",446],["Willow Weep for Me",605],["Motion Picture",307],["Turn Out the Stars",386],["The Turnaround",308],["All the Things You Are",283],["Enkeli",297],["Leaves",292],["Green Eyes",334],["All Blues",301],["Toy Joy",330]],"unriel":[["Gecko Plex",441],["He's Dead Too",443],["On Again Off Again",478],["Amethyst",346],["Bruze",461],["Moment's Notice",451],["Channeling",604],["Invisible Light",342],["Unriel",337]],"rielatin":[["Did You Call Her Today",420],["Bessie’s Blues",693],["Committed",458],["Dexterity",502],["In My Own “Sweets” Way",238],["I Fall in Love Too Easily",501],["The Bat",489],["High Tops",390],["Lille Empum",313]],"kinnings":[["Kinnings",0],["The Soccerball",0],["O grande amor",0],["Biji",0],["Ain't Got Nothing but the Blues",0],["Birkelunden",0],["Pete's Repeat",0],["Fuglsang",0],["Groove Merchant",0],["Taylor's Test",0],["Do You Know What It Means to Miss New Orleans",0]],"feels-like-home":[["Gandhi",377],["The Old Country",382],["The Nearness of You",363],["Bluesette",233],["The Cruise Blues",318],["Locomotive Blues",488],["Blues in Klues",252],["Big Al",423],["Samba Rapido",179]],"the-adventures-of-a-polar-expedition":[["Nothing but Ice",391],["Time Piece",271],["The Great Sled Journey",393],["The Balloon Launch",143],["Floundering on the Pack Ice",177],["Struggling Homewards, in Good Spirits",151],["Kvitøya, the Findal Destination",221],["Hallucinating Optimism, Yet Realizing the End",125],["Quietness Before Departure",285],["The Legend of Fram",267],["Destination Home",323],["Farewell My Heart, My House",252],["Friendship",276],["The Great Open",220]],"the-truth-live-at-montmartre":[["The Truth",397],["I Tought About You",912],["Panduro",619],["Love and Passion",767]],"50-ways-to-leave-your-lover":[["Bless You",253],["I Do It for Your Love",332],["A Hard Day’s Night",193],["People Get Ready",217],["50 Ways to Leave Your Lover",199],["Both Sides Now",306],["Manic Depression",188],["Everytime We Say Goodbye",316],["Felicia",187],["Mais que nada",190],["Together Forever",212],["Yesterday",152]],"our-songs":[["My Song",225],["Høstdansen",178],["Moon River",322],["Den milde dag er lys og lang",146],["The Poet",315],["Vem kan segla forutan vind",241],["My Funny Valentine",284],["Stella by Starlight",314],["Giant Steps",208],["Jag vet en dejlig rosa",151],["Drømte mig en drøm",188]],"new-acoustic-swing-duo":[["Music for John Tchicai",465],["Felix Meritis and B.V.",275],["I.C.P. 1 for Maarten Derksen",100],["Singing the Impalpable Blues",195],["Mr M.A. de R. in A.",200],["Gamut",1276]],"instant-composers-pool":[["Amagabowl, Part I: No. A",173],["Amagabowl, Part I: No. B",289],["Amagabowl, Part I: No. C",160],["Amagabowl, Part I: No. D",600],["Amagabowl, Part I: No. E",192],["Amagabowl, Part II: No. F/G",434],["Amagabowl, Part II: No. H/I",208],["Amagabowl, Part II: No. J",146],["Sweet Smells",278],["Vietcong",451]],"the-topography-of-the-lungs":[["Titan Moon",1253],["For Peter B & Peter K",279],["Fixed Elsewhere",309],["Dogmeat",747]],"balls":[["Balls",873],["Garten - für Angelika",373],["Filet Americain",497],["De daag waarop Sipke eindelijk zijn nagels knipte, en verder alle andere A moten voor hem openstonden I.C.P. 17",674]],"han-bennink-and-derek-bailey":[["An old woman is shelling beans inside her privy parts. It sounds “Like the deep croaking of a frog”",880],["Suki",155],["Gachi = long tin african trumpet",95],["Kst, Kst",90],["Good Morning, Derek !",645],["Chonkichonki",320],["Tsk, Tsk",150]],"witchi-tai-to":[["A. I. R.",500],["Kukka",278],["Hasta Siempre",495],["Witchi-Tai-To",267],["Desireless",1225]],"belonging":[["Spiral Dance",248],["Blossom",738],["'Long as You Know You're Living Yours",371],["Belonging",132],["The Windup",506],["Solstice",795]],"continuous-flow":[["Make It Count",491],["Continuous Flow",466],["Munia",303],["Anika",455],["Long Nights",300],["Double Talk",485]],"andata-senza-ritorno":[["M-H-W",273],["L'arche",433],["Poussière D'étoile",456],["Trois Oiseaux Rouges",437],["L'enfant Doué, Zab",480],["Andata Senza Ritorno",276]],"personal-mountains":[["Personal Mountains",962],["Prism",676],["Oasis",1084],["Innocence",437],["Late Night Willie",526]],"sound-of-feelings":[["Shadows, Where Ever We Turn",400],["Scandal",230],["Wester Meaning",501],["Gaby Love",247],["El Dorado",366],["In the Middle of the Way",397],["Wellcome",278]],"bloody-rockers":[["Funny Bird",160],["Circus Life",264],["Sounds of Feelings",364],["To Our Father",234],["Bloody Rockers",227],["El Dorado",362],["Crazy Lusly",185],["Out of Traffic",275]],"monday-morning":[["Black Out",51],["Strangulation of a Monkey",343],["Dance of the Spaceman",554],["Reflections of a Monday Morning",178],["Oh! Grand Pa",438],["Don't Think",342]],"paris-is-wonderful":[["It's Only For You",300],["Love Is Here, Is There, Everywhere",868],["Paris Is Wonderful",1040]],"going-to-the-rainbow":[["Houndhouse Rock",290],["Sad Ballade",219],["T.C.B.",585],["Going to the Rainbow",775],["Racing It Down",415]],"louis-and-earl":[["Weather Bird",165,"1928-12-05, mx. 402199-A"],["A Monday Date",193,"1928-06-27, mx. 400962-B"],["Chicago Breakdown",206,"1927-05-09, mx. 80851-C"],["Don’t Jive Me",169,"1928-06-28, mx. 400966-C"],["West End Blues",198,"1928-06-28, mx. 400967-B"],["Muggles",0,"1928-12-07, mx. 402200-B"],["Tight Like This",0,"1928-12-12, mx. 402226-C"],["Heah Me Talkin’ to Ya?",0,"1928-12-12, mx. 402224-A"]],"louis-armstrong-plays-w-c-handy":[["St. Louis Blues",532],["Yellow Dog Blues",258],["Loveless Love",270],["Aunt Hagar's Blues",299],["Long Gone (From Bowlin’ Green)",311],["The Memphis Blues (or, Mister Crump)",181],["Beale Street Blues",297],["Ole Miss",207],["Chantez-les bas (Sing 'Em Low)",290],["Hesitating Blues",321],["Atlanta Blues (Make Me One Pallet on Your Floor)",274]],"satch-plays-fats-a-tribute-to-the-immortal-fats-waller":[["Honeysuckle Rose",173],["Blue Turning Grey Over You",293],["I'm Crazy 'Bout My Baby",266],["Squeeze Me",304],["Keepin' Out of Mischief Now",200,"studio, 1955-05-03"],["All That Meat and No Potatoes",314],["I've Got a Feeling I'm Falling",190],["(What Did I Do to Be So) Black and Blue",277],["Ain't Misbehavin'",239]],"ella-and-louis":[["Can’t We Be Friends",227],["Isn’t This a Lovely Day",377],["Moonlight in Vermont",222,"1956-08-16"],["They Can’t Take That Away From Me",280],["Under a Blanket of Blue",258],["Tenderly",309],["A Foggy Day",273],["Stars Fell on Alabama",214],["Cheek to Cheek",354,"1956-08-16"],["The Nearness of You",342],["April in Paris",393]],"satchmo-the-great":[["Introduction",25,"Spoken word introduction to \"Satchmo the Great\""],["When It's Sleepy Time Down South",223,"live, 1955-10-29: Paris, France"],["(Back Home Again in) Indiana",289,"live, 1956-07-14: Lewisohn Stadium, New York, NY, USA"],["Paris Interview",383,"Spoken word interview from \"Satchmo the Great\""],["Flee as a Bird to the Mountain/Oh, Didn't He Ramble",272,"live, 1956-06-01: Empress Hall, London, UK"],["Mack the Knife",252,"live, 1955-09-28: Switzerland"],["Mahogany Hall Stomp",301,"live, 1956-07-14: Lewisohn Stadium, New York, NY, USA"],["All for You, Louis (Sly Mongoose)",171],["(What Did I Do to Be So) Black and Blue",251,"live, 1956-07-14: Lewisohn Stadium, New York, NY, USA"],["St. Louis Blues (Concerto Grosso)",752,"live, 1956-07-14: Lewisohn Stadium, New York, NY, USA"]],"louis-armstrong-meets-oscar-peterson":[["That Old Feeling",162],["Let's Fall in Love",194],["I'll Never Be the Same",209],["Blues in the Night",310],["How Long Has This Been Going On?",356],["I Was Doing All Right",200],["What's New",160],["Moon Song",271],["Just One of Those Things",242],["There's No You",134],["You Go to My Head",384],["Sweet Lorraine",311]],"porgy-and-bess":[["Overture",652],["Summertime",298],["I Wants to Stay Here",278],["My Man’s Gone Now",242],["I Got Plenty O’ Nuttin",232],["Buzzard Song",178],["Bess, You Is My Woman Now",328],["It Ain’t Necessarily So",394],["What You Want Wid Bess?",119],["Woman Is a Sometime Thing",287],["Oh, Doctor Jesus",120],["Medley: Here Come De Honey Man / Crab Man / Oh, Dey’s So Fresh and Fine",209],["There’s a Boat Dat’s Leavin’ Soon for New York",291],["Oh Bess, Oh Where’s My Bess?",156],["Oh, Lawd, I’m on My Way!",177]],"ella-and-louis-again":[["Don't Be That Way",231],["Makin' Whoopee",0],["They All Laughed",0],["Comes Love",148],["Autumn In New York",0],["Let's Do It (Let's Fall In Love)",0],["Stompin' At The Savoy",0],["I Won't Dance",215],["Gee Baby Ain't I Good To You",0]],"louis-under-the-stars":[["Top Hat, White Tie and Tails",252],["Have You Met Miss Jones",279],["I Only Have Eyes for You",254],["Stormy Weather",257],["Home",350,"studio, 1957-08-16"],["East of the Sun (and West of the Moon)",195,"stereo"],["You're Blasé",299],["Body and Soul",284]],"louis-and-the-good-book":[["Nobody Knows the Trouble I've Seen",183],["Shadrack",166],["Go Down Moses",221],["Rock My Soul (In the Bosom of Abraham)",178],["Ezekiel Saw the Wheel",153],["On My Way (Got on My Travelin'shoes)",185],["Down by the Riverside",191],["Swing Low, Sweet Chariot",190],["Sometimes I Feel Like a Motherless Child",209],["Jonah and the Whale",160],["Didn't It Rain",169],["This Train",146]],"ive-got-the-world-on-a-string":[["When Your Lover Has Gone",281],["You're the Top",154],["You Turned the Table on Me",157],["Don't Get Around Much Anymore",221],["Little Girl Blue",345],["Nobody Knows the Trouble I've Seen",295],["We'll Be Together Again",247],["I've Got the World on a String",173,"studio, 1957-08-15; matrix 21279-4"],["Do Nothin' Till You Hear From Me",256],["I Gotta Right to Sing the Blues",235]],"bing-and-satchmo":[["Preacher",140],["Dardanella",168],["Muskrat Ramble",181],["Sugar",307],["Let’s Sing Like a Dixieland Band",137],["Way Down Yonder in New Orleans",185],["Bye Bye Blues",222],["At the Jazz Band Ball",181],["Rocky Mountain Moon",218],["Little Ol’ Tune",184],["Brother Bill",175]],"recording-together-for-the-first-time":[["Duke’s Place",304],["I’m Just a Lucky So and So",189],["Cottontail",222],["Mood Indigo",236],["Do Nuthin’ Till You Hear From Me",158],["The Beautiful American",188],["Black and Tan Fantasy",240],["Drop Me Off in Harlem",230],["The Mooche",221],["In a Mellow Tone",226]],"the-great-reunion":[["It Don't Mean a Thing",241],["Solitude",297],["Don't Get Around Much Anymore",214],["I'm Beginning to See the Light",219],["Just Squeeze Me",241],["I Got It Bad and That Ain't Good",333],["Azalea",306]],"hello-dolly":[["Hello, Dolly!",148],["It’s Been a Long, Long Time",141],["A Lot of Livin’ to Do",156],["A Kiss to Build a Dream On",271],["Someday",220],["Hey, Look Me Over",153],["I Still Get Jealous",133],["Moon River",179],["Be My Life’s Companion",172],["Blueberry Hill",199],["You Are Woman, I Am Man",137],["Jeepers Creepers",278]],"modern-jazz-trumpets":[["Dynamo",0],["About Midnight",167,"1946-02-07, mx. GRC-1005-A"],["Diggin’ Dizzy",0],["When I Grow Too Old",171],["Move",0],["Confirmation",173,"studio, 1946-02-06: Dial D1001-E"],["Thermodynamics",0],["Superman",0]],"red-norvos-fabulous-jam-session":[["Hallelujah",239],["Get Happy",222,"master take"],["Slam Slam Blues",267],["Congo Blues",234],["Hallelujah",240],["Get Happy",222,"master take"],["Slam Slam Blues",303],["Congo Blues",234],["Congo Blues",234],["Congo Blues",234]],"bird-and-diz":[["Bloomdido",204],["Melancholy Baby",203],["Relaxing with Lee",166],["Passport",180],["Leap Frog",149,"studio, 1950-06-06: matrix 414-11, master take"],["An Oscar for Treadwell",202],["Mohawk",214,"studio, 1950-06-06: matrix 412-6, master take 4"],["Visa",178]],"dizzy-gillespie-charley-christian-1941-mintons-playhouse-and-monroes-uptown-new-york-city":[["Stardust",0],["Kerouac",459],["Stardust",0],["Up on Teddy’s Hill",0],["Guy’s Got to Go",0],["On With Charlie Christian",0],["Down on Teddy’s Hill",0]],"the-fabulous-dizzy-gillespie-pleyel-jazz-concert-1948":[["'round About Midnight",526],["Algo Bueno (Woody'n You)",196],["I Can't Get Started",227],["Ool-Ya-Koo",310],["Afro-Cuban Drum Suite",348],["Things to Come",187]],"diz-and-getz":[["It Don't Mean a Thing (If It Ain't Got That Swing)",400],["I Let a Song Go Out of My Heart",379],["Exactly Like You",301],["It's the Talk of the Town",409],["Impromptu",470],["One Alone",184],["Girl of My Dreams",199],["Siboney, Part I",266],["Siboney, Part II",249]],"roy-and-diz":[["I've Found a New Baby",555],["I Can't Get Started",659],["Trumpet Blues",475],["Alga Bueno",372],["Pretty Eyed Baby",334]],"the-champ":[["The Champ",338],["Birk's Works",185,"studio, 1951-03-01: Detroit, MI, US"],["Caravan",172],["Time on My Hands",141],["On the Sunny Side of the Street",185],["Tin Tin Deo",158,"studio, 1951-03-01: Detroit, MI, US"],["Stardust",182],["They Can't Take That Away From Me",222],["The Bluest Blues",172],["Swing Low, Sweet Cadillac",186],["Ooh-Shoo-Be-Doo-Bee",199,"1952-07-18"]],"world-statesman":[["Dizzy's Business",219],["A Night in Tunisia",336],["Jessica's Day",292],["Tour de Force",306],["I Can't Get Started",178],["Stella by Starlight",238],["Doodlin'",249],["The Champ",284],["My Reverie",175],["Dizzy's Blues",151]],"a-night-at-carnegie-hall-with-charlie-parker-and-dizzy-gillespie":[["A Night in Tunisia - Part 1",0],["A Night in Tunisia -Part 2",0],["Dizzy Atmosphere",167],["Groovin' High - Part 1",0],["Groovin' High - Part 2",0],["Confirmation",0]],"for-musicians-only":[["Be-Bop",755],["We (My Honey and Me)",501],["Dark Eyes",717],["Lover Come Back to Me",564]],"the-dizzy-gillespie-story":[["Swing Low, Sweet Chariot",173],["Alone Together",288],["The Things I Love",159],["Lullaby of the Leaves",144],["Boppin’ the Blues",183],["Smokey Hollow Jump",177],["On the Alamo",138],["I Found a Million Dollar Baby",179],["What Is There to Say",165],["Interlude in C",150],["Moody Speaks",150],["For Hecklers Only",175]],"dizzy-in-greece":[["Hey Pete",336],["Yesterdays",223],["Tin Tin Deo",255],["Groovin' for Nat",197],["Annie's Dance",242],["Cool Breeze",294],["School Days",259],["That's All",189],["Stable Mates",250],["Groovin' High",231]],"dizzy-at-home-and-abroad":[["Love Is Here to Stay",165],["Ain't Misbehavin'",176],["Cognac Blues",156],["Blue and Sentimental",194],["Blues Chante",236],["When It's Sleepy Time Down South",174],["Just Blues",176],["Lullaby in Rhythm",262],["Groovin' the Nursery Rhymes",174],["Mrs. Diz",199],["Cocktails for Two",161],["This Is Happiness",153]],"dizzy-gillespies-big-band-jazz":[["Cool Breeze",0],["Annie's Dance",0],["Yesterdays",0],["Oasis",0],["School Days",516],["Sometimes I'm Happy",170],["Quincy's Tune",259],["Hey Pete",0],["Doodlin'",178],["Tintindeo",0]],"new-faces-new-sounds":[["If I Love Again",0],["Down Home",0],["The Best Things In Life Are Free",0],["Sweet Juice",0],["Cheek to Cheek",0],["Roccus",0],["Things We Did Last Summer",0],["Lou's Blues",0]],"jam-session":[["What Is This Thing Called Love",908],["Darn That Dream",318],["Move",870],["Medley: My Funny Valentine / Don’t Worry ’Bout Me / Bess, You Is My Woman Now / It Might as Well Be Spring",696]],"with-strings":[["Yesterdays",181],["Laura",208],["What's New",207],["Blue Moon",196],["Can't Help Lovin' Dat Man",226],["Embraceable You",184],["Willow Weep for Me",207],["Memories of You",214],["Smoke Gets in Your Eyes",196],["Portrait of Jenny",207],["Where or When",210],["Stardust",203]],"in-concert":[["All God's Chillun Got Rhythm",379],["Tenderly",326],["Sunset Eyes",401],["Clifford's Axe",434]],"the-beginning-and-the-end":[["I Come From Jamaica",156],["Ida Red",118],["Walkin'",697],["Night in Tunisia",660],["Donna Lee",431]],"more-study-in-brown":[["I'll Remember April",583],["Step Lightly (Junior's Arrival)",215],["Flossie Lou",237],["Mildama",236],["Jordu",466],["These Foolish Things",222],["Lands End",187],["The Blues Walk",411]],"daahoud":[["Daahoud",245],["I Don't Stand a Ghost of a Chance With You",179],["Joyspring",394],["I Get a Kick Out of You",447],["These Foolish Things Remind Me of You",225],["Mildama",270],["I'll String Along With You (Previously Unreleased)",250],["I Get a Kick Out of You (Alternate take)",509],["Joyspring (Alternate take)",404]],"new-york-city-birdland-club-february-21-1954":[["Split Kick",510],["Once in a While",298],["Quicksilver",390],["A Night in Tunisia",553],["Mayreh",353],["Wee-Dot",409],["If I Had You",209],["The Way You Look Tonight",596],["Now's the Time",499],["Confirmation",501],["Lullaby of Birdland",25]],"the-clifford-brown-big-band-in-paris":[["Brown Skins (Take 1)",367],["Brown Skins (Take 2)",370],["Keeping Up with Jonesy (Take 1)",427],["Keeping Up with Jonesy (Take 2)",389],["Bum's Rush",193],["Chez moi",473],["All Weird (Take 1)",320],["All Weird (Take 2)",118],["No Start, No End",237]],"the-complete-paris-sessions-volume-2":[["Minority",330],["Minority (take 2)",332],["Minority (take 3)",336],["Salute to the Band Box",344],["Salute to the Band Box (take 2)",347],["Strictly Romantic",258],["Baby",347],["Baby (take 2)",288],["Quickstep",164],["Quickstep (take 2)",164],["Quickstep (take 3)",166],["Bum's Rush",192],["Bum's Rush (take 2)",190],["Bum's Rush (take 3)",194],["No Start, No End",705]],"complete-paris-session-volume-1":[["Brown Skins (alternate take)",371],["Brown Skins (master take)",369],["Deltitnu",218],["Keeping Up With Jonesy (master take)",430],["Keeping Up With Jonesy (alternate take)",391],["Conception (master take)",201],["Conception (alternate take)",204],["All the Things You Are (Master take)",233],["All the Things You Are (alternate take)",264],["I Cover the Waterfront",242],["Goofin' With Me",290]],"complete-blue-note-studio-masters":[["Bellarosa",251],["Carvin' the Rock",233],["Cookin'",191],["Brownie Speaks",223],["De-Dah",288],["You Go to My Head",256],["Capri",217],["Lover Man",230],["Turnpike",255],["Sketch One",261],["Get Happy",287],["Wail Bait",239],["Hymn of the Orient",244],["Brownie Eyes",232],["Cherokee",204],["Easy Living",220],["Minor Mood",271]],"together-2":[["Deception",936,"live, \"At home recordings\", 1954"],["Fine and Dandy",1303,"live, \"At home recordings\", 1954"],["[unknown original tune]",682,"live, \"At home recordings\", 1954"],["Crazeology",759,"live, \"At home recordings\", 1954"],["Old Folks",135,"live, \"At home recordings\", 1954"],["There'll Never Be Another You",149,"live, \"At home recordings\", 1954"],["Our Love Is Here to Stay",324,"live, \"At home recordings\", 1954"]],"the-lost-rehearsals-1953-1956":[["Somebody Loves Me",201],["Indiana",255],["I'll Remember April",390],["A Night in Tunisia",207],["Bula-Beige Blues",139],["Sometimes I'm Happy (version 1)",428],["Sometimes I'm Happy (version 2)",131],["Blues in F",133],["Pennies From Heaven",358],["Second Balcony Jump",501],["Lullaby in Rhythm",372],["Dewey Square (fragment, into Brownie warming up)",34],["Perdido / Wahoo (version 1)",837],["Perdido / Wahoo (version 2)",379],["Body and Soul",77],["Perdido / Wahoo",245]],"the-complete-quebec-jam-session":[["All the Things You Are",479],["Lady Be Good / Hackensack",563],["Strike Up the Band",206],["Ow!",721],["Sippin' at Bells",374],["Brownie talks",59],["A Night in Tunisia",461],["Billie's Bounce",365],["A Night in Tunisia (source 2)",205],["Billie's Bounce (source 2)",154],["Fine and Dandy",66],["Gerkin' for Perkin'",262],["It Might as Well Be Spring",195],["Lady Be Good",91],["Memories of You / [interview]",172]],"city-lights":[["City Lights",343],["Tempo De Waltz",381],["You're Mine You",359],["Just By Myself",562],["Kin Folks",584]],"vol-3":[["Hasaan's Dream",520],["Domingo",558],["I Remember Clifford",425],["Mesabi Chant",367],["Tip Toeing",398]],"volume-2-sextet":[["Whisper Not",441],["Latin Hangover",404],["His Sister",393],["Slightly Hep",387],["Where Am I?",349],["D's Fink",462]],"indeed":[["Roccus",499],["Reggie of Chester",295,"studio, 1956-11-04, Van Gelder Studio, Hackensack, New Jersey, USA"],["The Lady",408,"studio, 1956-11-04, Van Gelder Studio, Hackensack, New Jersey, USA"],["Little T",503],["Gaza Strip",237],["Stand By",352]],"introducing-lee-morgan":[["Hank's Shout",424],["Nostalgia",533],["Bet",477],["Softly, as in a Morning Sunrise",150],["P.S. I Love You",262],["Easy Living",169],["That's All",165]],"dizzy-atmosphere":[["Dishwater",726],["Someone I Know",239,"take 6 - master"],["D.D.T.",245,"take 5 - master"],["Whisper Not",356,"take 5 - master"],["About Time",194,"take 5 - master"],["Day By Day",207,"take 2 - master"],["Rite Of Swing",194,"take 3 - master"],["Over The Rainbow",259,"take 4 - master"]],"double-or-nothin":[["Reggie of Chester",270,"studio, 1957-02, Hollywood, Los Angeles, USA"],["Stablemates",308],["Celedia",280],["Moto",343],["The Champ",280],["Blues After Dark",465],["Wildwood",352],["Quicksilver",236]],"candy":[["Candy",426],["Since I Fell for You",339],["C.T.A.",307],["All the Way",447],["Who Do You Love, I Hope",302],["Personality",376]],"monday-night-at-birdland":[["Walkin’",755,"with intro"],["All the Things You Are",677],["Bag’s Groove",747],["There Will Never Be Another You",566]],"peckin-time":[["High and Flighty",370],["Speak Low",432],["Peckin’ Time",413],["Stretchin’ Out",544],["Git-Go Blues",745]],"the-cooker":[["A Night in Tunisia",564],["Heavy Dipper",425],["Just One of Those Things",438],["Lover Man",410],["New-Ma",494]],"expoobident":[["Expoobident",303],["Easy Living",359],["Triple Track",302],["Fire",292],["Just in Time",214],["The Hearing",218],["Lost and Found",214]],"leeway":[["These Are the Soulful Days",565],["The Lion & the Wolff",581],["Midtown Blues",730],["Nakatini Suite",490]],"heres-lee-morgan":[["Terrible T",321],["Mogie",468],["I'm a Fool to Want You",342],["Running Brook",367],["Off Spring",377],["Bess",387]],"search-for-the-new-land":[["Search for the New Land",945],["The Joker",304],["Mr. Kenyatta",524],["Melancholee",375],["Morgan the Pirate",392]],"open-sesame":[["Open Sesame",430],["But Beautiful",385],["Gypsy Blue",386],["All or Nothing at All",334],["One Mint Julep",362],["Hub’s Nub",414]],"goin-up":[["Asiatic Raes",405],["The Changing Scene",348],["Karioka",375],["A Peck a Sec.",347],["I Wished I Knew",466],["Blues for Brenda",421]],"hub-cap":[["Hub Cap",317],["Cry Me Not",288],["Luana",604],["Osie Mae",413],["Plexus",542],["Earmon Jr.",377]],"the-montgomery-brothers":[["Sound Carrier",415],["Bock to Bock",608],["Hymn for Carl",272],["Baubles, Bangles & Beads",205],["Montgomery Funk",240],["Stompin' at the Savoy",257]],"hub-tones":[["You’re My Everything",396],["Prophet Jennings",330],["Hub-Tones",504],["Lament for Booker",581],["For Spee’s Sake",516]],"ready-for-freddie":[["Arietis",402],["Weaver of Dreams",396],["Marie Antoinette",399],["Birdlike",615],["Crisis",694]],"the-body-and-the-soul":[["Body and Soul",280],["Carnival (Manha de carnaval)",321],["Chocolate Shake",239],["Dedicated to You",205],["Clarence's Place",212],["Aries",187],["Skylark",275],["I Got It Bad (and That Ain't Good)",223],["Thermo",256]],"the-artistry-of-freddie-hubbard":[["Caravan",450,"mono"],["Bob’s Place",608,"mono"],["Happy Times",272,"mono"],["Summertime",609,"mono"],["The 7th Day",639,"mono"]],"breaking-point":[["Breaking Point",618],["Far Away",658],["Blue Frenzy",384],["D Minor Mint",385],["Mirrors",366]],"doin-the-thang":[["The Thang",482],["Ichi Ban",217],["The Orient",355],["Let’s Get Down",314],["Prelude to a Kiss",332],["1239-A",357]],"the-night-of-the-cookers-live-at-club-la-marchal-volume-1":[["Pensativa",1335,"live, 1965-04-10: Club La Marchal, Brooklyn, NY, United States"],["Walkin’",1167,"live, 1965-04-10: Club La Marchal, Brooklyn, NY, United States"]],"minor-mishap":[["Minor Mishap",269],["Blues for Alvena",439],["The Nearness of You",307],["Number Five",233],["Lex",354],["Time After Time",415],["Apothegm",341]],"the-night-of-the-cookers-live-at-club-la-marchal-volume-2":[["Jodo",1411,"live, 1965-04-09: Club La Marchal, Brooklyn, NY, United States"],["Breaking Point",1303,"live, 1965-04-09: Club La Marchal, Brooklyn, NY, United States"]],"blue-spirits":[["Soul Surge",625],["Blue Spirits",734],["Outer Forces",575],["Cunga Black",315],["Jodo",427]],"backlash":[["Backlash",250,"mono"],["The Return of the Prodigal Son",337,"mono"],["Little Sunflower",470,"mono"],["On the Que-Tee",343,"mono"],["Up Jumped Spring",399,"mono"],["Echoes of Blue",584,"mono"]],"chet-baker-quartet-featuring-russ-freeman":[["Long Ago and Far Away",134],["Happy Little Sunbeam",160],["Moon Love",195],["Bea’s Flat",177],["No Ties",176],["Band Aid",166],["The Thrill Is Gone",162],["All the Things You Are",176]],"chet-baker-sings":[["But Not for Me",184,"studio, mono, 1954-02-15: Capitol Studios, Hollywood, Los Angeles, CA, USA"],["Time After Time",167,"studio, mono, 1954-02-15: Capitol Studios, Hollywood, Los Angeles, CA, USA"],["My Funny Valentine",141,"studio, mono, 1954-02-15: Capitol Studios, Hollywood, Los Angeles, CA, USA"],["I Fall in Love Too Easily",201,"studio, mono, 1954-02-15: Capitol Studios, Hollywood, Los Angeles, CA, USA"],["There Will Never Be Another You",181,"studio, mono, 1954-02-15: Capitol Studios, Hollywood, Los Angeles, CA, USA"],["I Get Along Without You Very Well",180,"studio, mono, 1954-02-15: Capitol Studios, Hollywood, Los Angeles, CA, USA"],["The Thrill Is Gone",171,"studio, mono, 1953-10-11: Radio Recorders Studios, Hollywood, Los Angeles, CA, USA"],["Look for the Silver Lining",159]],"chet-baker-and-strings":[["You Don't Know What Love Is",210],["I'm Thru With Love",159],["Love Walked In",178],["You Better Go Now",186],["I Married an Angel",216],["Love",158],["I Love You",168],["What a Diff'rence a Day Made",160],["Why Shouldn't I",214],["A Little Duet",155],["The Wind",240],["Trickleydidlier",158]],"sings-and-plays-with-bud-shank-russ-freeman-and-strings":[["Let’s Get Lost",223],["This Is Always",187],["Long Ago and Far Away",237],["Someone to Watch Over Me",180],["Just Friends",163],["I Wish I Knew",239],["Daybreak",160],["You Don’t Know What Love Is",290],["Grey December",220],["I Remember You",195]],"the-trumpet-artistry-of-chet-baker":[["I'm Glad There Is You",190],["Moon Love",194],["Moonlight Becomes You",171],["Imagination",177],["Little Man You've Had a Busy Day",279],["Goodbye",219],["All the Things You Are",172],["No Ties",175],["Happy Little Sunbeam",158],["Bea's Flat",176],["Russ Job",259],["Tommy Hawk",218]],"playboys":[["For Minors Only",239],["Minor-Yours",400],["Resonant Emotions",341],["Tynan Tyme",331],["Picture of Heath",404],["For Miles and Miles",384],["C.T.A",309]],"quartet-russ-freeman-chet-baker":[["Love Nest",254],["Fan Tan",337],["Summer Sketch",274],["An Afternoon at Home",308],["Say When",300],["Lush Life",283],["Amblin",432],["Hugo Hurwhey",263]],"it-could-happen-to-you-chet-baker-sings":[["Do It the Hard Way",177],["I’m Old Fashioned",300],["You’re Driving Me Crazy",172],["It Could Happen to You",168],["My Heart Stood Still",204],["The More I See You",181],["Everything Happens to Me",301],["Dancing on the Ceiling",185],["How Long Has This Been Going On?",246],["Old Devil Moon",174]],"chet-baker-in-new-york":[["Fair Weather",415],["Polka Dots and Moonbeams",477],["Hotel 49",593],["Solar",349],["Blue Thoughts",455],["When Lights Are Low",410]],"chet":[["Alone Together",406],["How High the Moon",211],["It Never Entered My Mind",276],["'Tis Autumn",312],["If You Could See Me Now",311],["September Song",180],["You'd Be So Nice to Come Home To",278],["Time on My Hands",267],["You and the Night and the Music",230]],"chet-baker-plays-the-best-of-lerner-and-loewe":[["I've Grown Accustomed to Her Face",248],["I Could Have Danced All Night",215],["The Heather on the Hill",300],["On the Street Where You Live",510],["Almost Like Being in Love",286],["Thank Heaven for Little Girls",270],["I Talk to the Trees",344],["Show Me",384]],"chet-baker-in-milan":[["Lady Bird",284],["Cheryl Blues",298],["Tune Up",317],["Line for Lyons",465],["Pent Up House",299],["Looking for the Silver Lining",273],["Indian Summer",313],["My Old Flame",296]],"chet-is-back":[["Well You Needn't",383],["These Foolish Things",296],["Barbados",506],["Star Eyes",418],["Over the Rainbow",210],["Pent Up House",411],["Ballata in Forma di Blues",606],["Blues in the Closet",461]],"the-most-important-jazz-album-of-1964-65":[["Soultrane",278],["Walking",180],["Tadd's Delight",235],["Whatever Possessed Me",241],["Retsim B.",346],["Gnid",298],["Ann, Wonderful One",283],["Mating Call",234],["Margerine",276],["Flight to Jordan",208]],"bakers-holiday":[["Travelin' Light",191],["Easy Living",203],["That Ole Devil Called Love",197],["You're My Thrill",180],["Crazy She Calls Me",202],["When Your Lover Has Gone",174],["Mean to Me",216],["These Foolish Things (Remind Me of You)",211],["There Is No Greater Love",154],["Don't Explain",205]],"afro-cuban":[["Minor's Holiday",267],["Lotus Flower",257],["Afrodisia",306],["Basheer's Dream",303]],"round-about-midnight-at-the-cafe-bohemia":[["Monaco",404],["'Round About Midnight",465],["Mexico City",361],["A Night in Tunisia",583],["Autumn in New York",274],["Hill's Edge",500]],"rollins-plays-for-bird":[["I Remember You / My Melancholy Baby / Old Folks / They Can't Take That Away From Me / Just Friends / My Little Suede Shoes / Star Eyes",1615],["Kids Know",699],["I've Grown Accustomed to Your Face",292]],"pretty-for-the-people":[["Blu-Binsky",372],["R.U.1.2.",480],["Shirley Ray",363],["Ba-Lu-Ee-Du",348],["Pretty for the People",485],["Takin' Care of Business",324]],"jazz-contrasts":[["Falling in Love With Love",549],["I'll Remember April",723],["Larue",266],["My Old Flame",322],["But Beautiful",160],["La Villa",320]],"this-is-the-moment-kenny-dorham-sings-and-plays":[["Autumn Leaves",189],["I Remember Clifford",176],["Since I Fell for You",256],["I Understand",252],["From This Moment On",287],["This Is the Moment",157],["Angel Eyes",326],["Where Are You?",269],["Golden Earrings",161],["Make Me a Present of You",187]],"meet-oliver-nelson":[["Jams and Jellies",419],["Passion Flower",410],["Don't Stand Up",220],["Ostinato",327],["What's New?",410],["Booze Blues Baby",389]],"eastward-ho-harold-land-in-new-york":[["So in Love",358],["Triple Trouble",346],["Slowly",422],["On a Little Street in Singapore",427],["Okay Blues",737]],"jazz-contemporary":[["A Waltz",327],["Monk's Mood",481],["In Your Own Sweet Way",474],["Horn Salute",504],["Tonica",174],["This Love Of Mine",408]],"the-arrival-of-kenny-dorham":[["Stage West",513],["I'm an Old Cowhand",255],["Stella by Starlight",309],["Delilah",273],["Butch's Blues",228],["Lazy Afternoon",195],["Six Bits",292],["When Sunny Gets Blue",285],["Turbo",231]],"quiet-kenny":[["Lotus Blossom",279],["My Ideal",306],["Blue Friday",526],["Alone Together",191],["Blue Spring Shuffle",458],["I Had the Craziest Dream",280],["Old Folks",182]],"jerome-kern-showboat":[["Why Do I Love You?",359],["Nobody Else but Me",341],["Can’t Help Lovin’ Dat Man",395],["Make Believe",349],["Ol’ Man River",255],["Bill",241]],"whistle-stop":[["\"Philly\" Twist",340],["Buffalo",463],["Sunset",378],["Whistle Stop",357],["Sunrise in Mexico",340],["Windmill",379],["Dorham's Epitaph",69]],"inta-somethin":[["Una Mas",433,"mono"],["It Could Happen to You",361,"mono"],["Let's Face the Music and Dance",366,"mono"],["No Two People",419,"mono"],["Lover Man",301,"mono"],["San Francisco Beat",430,"mono"]],"matador":[["El Matador",300],["Melanie-Part 1",290],["Melanie-Part 2",175],["Melanie-Part 3",222],["Smile",296],["Beautiful Love",308],["Prelude",285],["There Goes My Heart",311]],"bohemia-after-dark":[["Bohemia After Dark",366,"original LP mono mix"],["Chasm",258,"original LP mono mix"],["Willow Weep for Me",378,"original LP mono mix"],["Late Entry",416,"original LP mono mix"],["Hear Me Talkin’ to Ya",192,"original LP mono mix"],["With Apologies to Oscar",546,"original LP mono mix"],["We’ll Be Together Again",342,"original LP mono mix"]],"byrds-eye-view":[["Doug’s Blues",720],["El Sino",600],["Everything Happens to Me",345],["Hank’s Tune",466],["Hank’s Other Tune",470]],"2-trumpets":[["The Third",462],["Contour",458],["When Your Lover Has Gone",313],["Dig",869],["'Round Midnight",398]],"the-young-bloods":[["Dewey Square",469],["Dupeltook",406],["Once More",305],["House of Chan",352],["In Walked George",307],["Lover Man",345]],"byrd-jazz":[["Parisian Thoroughfare",844],["Yusef",335],["Shawnuff",408],["Blues",369],["Tortion Level",386],["Woody'n You",448],["Dancing in the Dark",457]],"byrds-word":[["Winterset",430],["Gotcha Goin' n Comin'",591],["Long Green",273],["Stareyes",470],["Someone to Watch Over Me",459]],"byrd-blows-on-beacon-hill":[["Little Rock Getaway",425],["Polka Dots and Moonbeams",441],["People Will Say We're in Love",220],["If I Love Again",280],["What's New",302],["Stella by Starlight",223]],"modern-jazz-perspective":[["Early Morning Blues",222],["Early Bird",457],["Elgy",386],["Stablemates",297],["Steppin' Out",328],["Social Call",281],["An Evening in Casablanca",303],["Satellite",265]],"new-formulas-from-the-jazz-lab":[["Exhibit A",515],["Ergo the Blues (take 2)",462],["Ergo the Blues (take 3)",384],["Capri",297],["Splittin'",318],["Passade",386],["Byrd in Hand",581]],"this-is-new":[["This Is New",413],["Carol",267],["It's You or No One",485],["You're My Thrill",316],["Little T",365],["Paul's Pal",395],["Why Do I Love You?",312]],"jazz-eyes":[["Star Eyes",600],["Orpheus",500],["Honeylike",555],["Rockaway",600]],"jazz-lab":[["Speculation",221],["Over the Rainbow",500],["Nica's Tempo",329],["Blue Concept",301],["Little Niles",421],["Sans Souci",435],["I Remember Clifford",295]],"wailing-with-lou":[["Caravan",356],["Old Folks",382],["That Good Old Feeling",412],["There Is No Greater Love",414],["Move It",356],["L.D. Blues",319]],"jazz-in-paris-byrd-in-paris":[["Dear Old Stockholm",743],["Paul's Pal",743],["Flute Blues",432],["Ray's Idea",446],["The Blues Walk",557]],"off-to-the-races":[["Lover, Come Back to Me",413,"mono"],["When Your Love Has Gone",306,"mono"],["Sudwest Funk",415,"mono"],["Paul's Pal",430,"mono"],["Off to the Races",399,"mono"],["Down Tempo",321,"mono"]],"jazz-patterns":[["Invitation",914],["Lofty",548],["What's Mine Is Yours",1038]],"anthenagin":[["I’m Not So Sure",427],["Love: For the One You Can’t Have",383],["Fantasy in D",518],["Anthenagin",716],["Without a Song",335],["Along Came Betty",366]],"the-moontrane":[["The Moontrane",418],["Are They Only Dreams",556],["Tapscott's Blues",404],["Sanyas",789],["Katrina Ballerina",459]],"ichi-ban":[["Ichi-Ban",335],["Pannonica",275],["Brothers and Sisters",420],["The Moontrane",410],["Book's Bossa",705]],"love-dance":[["Love Dance",761],["Obsequious",570],["Sun Bath",398],["Zoltan",408],["Soulfully I Love You",495]],"rosewood":[["Rosewood",434],["Every Time I See You",436],["The Legend of Cheops",366],["Rahsaan's Run",313],["Sunshowers",471],["Theme for Maxine",435]],"little-reds-fantasy":[["Jean Marie",463],["Sashianova",600],["In Case You Haven’t Heard",386],["Little Red’s Fantasy",426],["Tomorrow’s Destiny",467]],"stepping-stones-live-at-the-village-vanguard":[["Stepping Stone",515],["In a Capricornian Way",663],["It All Comes Back to You",616],["Seventh Avenue",504],["Theme for Maxine",58]],"for-sure":[["We'll Be Together Again",343],["OPEC",322],["Time Is Right",265],["Ginseng People",328],["Why?",287],["Joshua C.",430],["Isabel, the Liberator",505]],"the-iron-men":[["Iron Man",383],["Jitterbug Waltz",505],["Symmetry",501],["Diversion One",179],["Song of Songs",768],["Diversion Two",171]],"united":[["United",319],["The Greene Street Caper",328],["What Is This Thing Called Love",580],["Pressing the Issue",422],["Katrina Ballerina",337],["Blues for Wood",438]],"lotus-flower":[["Eastern Joy Dance",581],["Game",402],["Lotus Flower",421],["Rahsaan’s Run",482],["Song of Songs",685]],"in-the-beginning":[["Cassandranite",420],["Obsequious",480],["Baloo Baloo",360],["Three Muses",382],["Tetragon",395]],"setting-standards":[["There Is No Greater Love",422],["All the Way",474],["Spiderman Blues",292],["The Touch of Your Lips",407],["What's New",468],["When Love Is New",274]],"big-6":[["Blues March",626],["Big Six",405],["There Will Never Be Another You",305],["Brother 'Ball",447],["Jamph",230],["Sir John",489],["Promenade",100]],"out-of-the-blue":[["Blues on My Mind",552],["It Could Happen to You",359],["Boomerang",307],["Sweet-Cakes",376],["Missing You",345],["When the Saints Go Marching In",428]],"blue-soul":[["Minor Vamp",222],["The Head",268],["The Way You Look Tonight",202],["Park Avenue Petite",238],["Top Shelf",246],["Waverley Street",300],["Blue Soul",252],["Polka Dots and Moonbeams",350],["Nica's Dream",392]],"blues-moods":[["I’ll Close My Eyes",356],["Avars",248],["Scrapple From the Apple",240],["Kinda Vague",388],["Sir John",367],["When I Fall in Love",342],["Sweet Pumpkin",260],["I Wish I Knew",267]],"smooth-as-the-wind":[["Smooth as the Wind",313],["But Beautiful",217],["The Best Things in Life Are Free",199],["Peace",236],["For Heaven's Sake",315],["The Nearness of You",213],["A Blue Time",203],["Strollin'",295],["For All We Know",198],["I'm a Fool to Want You",200]],"a-sure-thing":[["West Coast Blues",341,"stereo"],["I Can't Get Started With You",224,"stereo"],["Blue on Blue",284,"stereo"],["A Sure Thing",269,"stereo"],["Hootie Blues",320,"stereo"],["Hip to It",297,"stereo"],["Gone With the Wind",357,"stereo"]],"the-cup-bearers":[["Turquoise",305],["Why Do I Love You?",330],["Dingbat Blues",343],["Capers",366],["Cup Bearers",377],["How Deep Is the Ocean?",406],["Tiger Lily",511]],"the-thing-to-do":[["Fungii Mama",468],["Mona’s Mood",317],["The Thing to Do",426],["Step Lightly",626],["Chick’s Tune",576]],"bring-it-home-to-me":[["Bring It Home to Me",480,"stereo"],["Blues 3 for 1",366,"stereo"],["Port Rico Rock",395,"stereo"],["Ginger Bread Boy",397,"stereo"],["Portrait of Jennie",340,"stereo"],["Blue's Theme",321,"stereo"]],"boss-horn":[["Millie",380],["O Mama Enit",330],["I Should Care",450],["Rigor Mortez",380],["Tones for Joan's Bones",390],["Straight Up and Down",390]],"heads-up":[["Heads Up! Feet Down!",340],["Togetherness",405],["The Folks Who Live on the Hill",325],["Good Humor Man",340],["Len Sirrah",435],["The People in Nassau",340]],"bantu-village":[["Hnic",317],["Flat Backing",258],["Na Ta Ka",248],["Heads Down",320],["Bantu Village",227],["Blue Dashiki",291],["Bush Girl",180]],"collision-in-black":[["Collision in Black",182],["Deeper in Black",208],["Jo Ju Ja",200],["Blue on Black",175],["Swahilli Suite",178],["Monkin' Around",218],["Keep Your Nose Clean",205],["I Ain't Jivin'",165],["Digging in the Dirt",210],["Who Dun It",176],["Kick It",148],["Keep Your Soul",168]],"vital-blue":[["Booty Shakin'",320],["Vital Blue",317],["Unseen Sounds",204],["Herman's Helmet",417],["I Love You",309],["For All We Know",152]],"blue-mitchell":[["Soul Village",376],["Blues for Thelma",423],["Queen Bey",291],["Are You Real",441],["Mi Hermano",317]],"when-farmer-met-gryce":[["A Night at Tony’s",308],["Blue Concept",297],["Stupendous-Lee",346],["Deltitnu",261],["Social Call",366],["Capri",302],["Blue Lights",318],["The Infants Song",315]],"earthy":[["Earthy",564],["What's Not",430],["I Wouldn't",373],["The Front Line",371],["Dayee",873]],"farmers-market":[["With Prestige",312],["Ad-Dis-Un",380],["Farmer's Market",350],["Reminiscing",295],["By Myself",421],["Wailin' With Hank",432]],"modern-art":[["Mox Nix",280],["Fair Weather",343],["Darn That Dream",237],["The Touch of Your Lips",293],["Jubilation",255],["Like Someone in Love",355],["I Love You",419],["Cold Breeze",233]],"alabama-concerto":[["First Movement: The Henry John Story",293],["First Movement: Some Lady’s Green, Green Rocky Breasts (Nature!)",199],["First Movement: Job’s Red Wagon",191],["Second Movement: Trampin’",476],["Second Movement: The Loop",147],["Third Movement: Little John Shoes",192],["Third Movement: Milord’s Calling",309],["Fourth Movement: Blues for Christmas",463],["Fourth Movement: Rufus Playboy",312],["Fourth Movement: Grandma’s Coffin",0]],"brass-shout":[["Nica's Dream",357],["Autumn Leaves",311],["Moanin'",349],["April in Paris",242],["Five Spot After Dark",294],["Stella by Starlight",232],["Minor Vamp",236]],"the-jazztet-and-john-lewis":[["Bel",245],["Milano",289],["Django",290],["New York 19",424],["2 Degrees East, 3 Degrees West",520],["Odds Against Tomorrow",747]],"big-city-sounds":[["The Cool One",188],["Blues on Down",366],["Hi-Fly",354],["My Funny Valentine",276],["Wonder Why",357],["Con Alma",303],["Lament",213],["Bean Bag",296],["Five Spot After Dark",198]],"early-art":[["Autumn Nocturne",238],["Soft Shoe",292],["Confab in Tempo",228],["I'll Take Romance",291],["Wisteria",276],["I've Never Been in Love Before",217],["I'll Walk Alone",236],["Gone With the Wind",243],["Alone Together",294],["Preamp",210]],"baroque-sketches":[["Fuja Ki",181],["Aria",237],["Little David's Fuge",157],["Prelude in ''e'' Minor",178],["Sinfonia",146],["Zortzico",137],["Alfie's Theme",123],["Jesu",215],["Etude",205],["Prelude in ''a'' Minor",175],["Rhythm of Life",164]],"what-happens":[["Watch What Happens",499],["Chelsea Bridge",460],["Blue Bossa",372],["Blue Lights",425],["The Day After",390],["Sunrise Sunset",465]],"homecoming":[["Homecoming",246],["Cascavelo",519],["Some Other Time",353],["Blue Bossa",407],["Here Is That Rainy Day",386]],"gentle-eyes":[["A Time for Love",322],["Didn't We",188],["Soulsides",269],["So Are You",216],["Song of No Regrets",300],["Gentle Rain",298],["We've Only Just Begun",197],["God Bless the Child",295],["Gloomy Morning",320],["Gentle Eyes",209]],"a-sleeping-bee":[["It Might as Well Be Spring",524],["Come Rain or Come Shine",361],["Green Witch",362],["A Sleeping Bee",519],["A Bitty Ditty",281],["Smiling Billy",605]],"newport-jazz-festival-japan":[["Birthday for Jacquet",781],["Polka Dots and Moonbeams",348],["Blues for Kenny",635],["Robbin's Nest",565],["Blues From Louisiana",1085]],"booker-little":[["Opening Statement",402,"studio, \"Booker Little\", 1960/04/13"],["Minor Sweet",338,"studio, \"Booker Little\", 1960/04/13"],["Bee Tee’s Minor Plea",340,"studio, \"Booker Little\", 1960/04/15"],["Life’s a Little Blue",413,"studio, \"Booker Little\", 1960/04/15"],["The Grand Valse",297,"studio, \"Booker Little\", 1960/04/13"],["Who Can I Turn To",352,"studio, \"Booker Little\", 1960/04/13"]],"the-third-world":[["November Afternoon",169],["Chasing the Bird",227,"studio, \"Third World\", 1960"],["The Prophecy",224],["Quiet Temple",280],["Wee-Tina",303,"studio, \"Third World\", 1960"],["Ping Pong Beer",368],["Construction",141],["Call to Arms",258,"studio, \"Third World\", 1960"],["Witchfire",269]],"out-front":[["We Speak",407,"studio, 1961-03-17, Nola’s Penthouse, New York City, New York, USA"],["Strength and Sanity",378,"studio, \"Out Front\", 1961/04/04"],["Quiet, Please",491,"studio, \"Out Front\", 1961/03/17, main take"],["Moods in Free Time",345,"studio, \"Out Front\", 1961/04/04"],["Man of Words",292,"studio, \"Out Front\", 1961/04/04"],["Hazy Hues",402,"studio, 1961-04-04: Candid, \"Out Front\", master take"],["A New Day",331,"studio, \"Out Front\", 1961/03/17"]],"booker-little-and-friend":[["Victory and Sorrow",356,"studio, \"Victory and Sorrow\", 1961"],["Forward Flight",378,"studio, \"Victory and Sorrow\", 1961"],["Looking Ahead",445,"studio, \"Victory and Sorrow\", 1961, main take"],["If I Should Lose You",311,"studio, summer 1961, New York City, New York, USA"],["Calling Softly",339,"studio, \"Victory and Sorrow\", 1961"],["Booker’s Blues",316,"studio, \"Victory and Sorrow\", 1961"],["Matilde",355,"studio, \"Victory and Sorrow\", 1961"]],"far-cry":[["Mrs. Parker of K.C. (Bird’s Mother)",480,"studio, \"Far Cry\", 1960/12/21"],["Ode to Charlie Parker",524,"studio, \"Far Cry\", 1960/12/21"],["Far Cry",230,"studio, 1960-12-21, Van Gelder Studio, Englewood Cliffs, New Jersey, USA"],["Miss Ann",255,"studio, \"Far Cry\", 1960/12/21"],["Left Alone",400,"studio, \"Far Cry\", 1960/12/21"],["Tenderly",255,"studio, \"Far Cry\", 1960/12/21"],["It’s Magic",335,"studio, \"Far Cry\", 1960/12/21"]],"memorial-album":[["Number Eight (Potsa Lotsa)",992,"live, \"Five Spot\", 1961/07/16"],["Booker’s Waltz",880,"live, \"Five Spot\", 1961/07/16"]],"it-is-revealed":[["Lost Generation",1250],["The Trane",680],["Prelude to Bird",325]],"at-beethoven-hall":[["Freein’ Up",764,"live, 1965-08-31: Beethoven Hall, Stuttgart, Germany"],["Lydia and Her Friends",413,"live, 1965-08-31: Beethoven Hall, Stuttgart, Germany"],["Lydia in Bags Groove",322,"live, 1965-08-31: Beethoven Hall, Stuttgart, Germany"],["Lydia’s Confirmation",423,"live, 1965-08-31: Beethoven Hall, Stuttgart, Germany"],["Lydia Round Midnight",223,"live, 1965-08-31: Beethoven Hall, Stuttgart, Germany"],["Takin’ Lydia Home",125,"live, 1965-08-31: Beethoven Hall, Stuttgart, Germany"]],"at-beethoven-hall-ii":[["You Are My Sunshine",640,"live, 1965-08-31: Beethoven Hall, Stuttgart, Germany"],["Oh Jazz, Po Jazz",338,"live, 1965-08-31: Beethoven Hall, Stuttgart, Germany"],["Oh Jazz, Po Jazz (Continued)",351,"live, 1965-08-31: Beethoven Hall, Stuttgart, Germany"],["Volupte",729,"live, 1965-08-31: Beethoven Hall, Stuttgart, Germany"]],"complete-communion":[["Complete Communion: Complete Communion / And Now / Golden Heart / Remembrance",1238],["Elephantasy: Elephantasy / Our Feelings / Bismallah / Wind, Sand and Stars",1176]],"new-york-eye-and-ear-control":[["Dons Dawn",65],["AY",1282],["ITT",1402]],"symphony-for-improvisers":[["Symphony for Improvisers",0],["Nu Creative Love",0],["What’s Not Serious",0],["Infant Happiness",0],["Manhattan Cry",0],["Lunatic",0],["Sparkle Plenty",0],["Om Nu",0]],"the-avant-garde":[["Cherryco",405,"studio, 1960-06-28: original mono master recording"],["Focus on Sanity",727,"studio, 1960-07-08: original mono master recording"],["The Blessing",470,"studio, 1960-06-28: original mono master recording"],["The Invisible",248,"studio, 1960-07-08: original mono master recording"],["Bemsha Swing",302,"studio, 1960-07-08: original mono master recording"]],"where-is-brooklyn":[["Awake Nu",416],["Taste Maker",409],["The Thing",351],["There Is the Bomb",291],["Unite",1067]],"eternal-rhythm":[["Eternal Rhythm, Part I",1074],["Eternal Rhythm, Part II",1420]],"actions":[["Humus - The Life Exploring Force",1116],["Sita Rama Encores",257],["Actions for Free Jazz Orchestra",993]],"relativity-suite":[["Tantra",480],["Mali Doussn’gouni",340],["Desireless",82],["The Queen of Tung-Ting Lake",270],["Trans-Love Airways",410],["Infinite Gentleness",202],["March of the Hobbits",218]],"orient":[["Orient, Parts 1 & 2",1510,"live, 1971-08-11: Carpentras, France"],["Si Ta Ra Ma",1159,"live, 1971-08-11: Carpentras, France"],["Eagle Eye, Parts 1 & 2",730,"live, 1971-04-22: Paris, France"],["Togetherness",1113,"live, 1971-04-22: Paris, France"]],"blue-lake":[["Blue Lake",295,"live, 1971-04-22: Paris, France"],["Dollar and Okay’s Tunes (Part 1)",1040,"live, 1971-04-22: Paris, France"],["Dollar and Okay’s Tunes (Part 2)",917,"live, 1971-04-22: Paris, France"],["East (Part 1)",790,"live, 1971-04-22: Paris, France"],["East (Part 2)",823,"live, 1971-04-22: Paris, France"]],"live-in-ankara":[["Gandalf’s Travels",301,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"],["Ornette’s Concept",149,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"],["Ornette’s Tune",152,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"],["St. John & The Dragon",124,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"],["Efeler",143,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"],["Anadolu Havasi",124,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"],["The Discovery of Bhupala",303,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"],["Water Boy",84,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"],["Yaz Geldi",185,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"],["Tamzara",95,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"],["Kara Deniz",38,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"],["Köcekce",41,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"],["Man on the Moon",171,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"],["The Creator Has a Masterplan",378,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"],["Two Flutes",200,"live, 1969-11-23: U.S. Embassy Ankara, Ankara, Turkey"]],"mandingo-griot-society":[["Jimbasen",521],["Sounds From the Bush",236],["Apollo - Fasubara",424],["Chedo",127],["Africa",219],["Janjungo",125],["Mamamaneh",341],["Gambia Village Sounds",115],["Musubalanto",488]],"clark-terry":[["Swahili",365],["Double Play",210],["Slow Boat",265],["Co-Op",223],["Kitten",330],["The Countess",398],["Tuma",182],["Chuckles",260]],"in-orbit":[["In Orbit",283],["One Foot in the Gutter",442],["Trust in Me",273],["Let’s Cool One",297],["Pea-Eye",272],["Argentia",374],["Moonlight Fiesta",157],["Buck’s Business",206],["Very Near Blue",184]],"color-changes":[["Blue Waltz (La Valse Bleue)",394],["Brother Terry",231],["Flutin' and Fluglin'",398],["No Problem",343],["La Rive Gauche",324],["Nahstye Blues",352],["Chat Qui Pêche (A Cat That Fishes)",446]],"clark-terry-and-his-orchestra":[["Serenade to a Bus Seat",242],["Panonica",339],["Pea-Eyes",305],["Satin Doll",296],["Daniel's Blues",290],["Mean Toi Me",316],["Blues for the Champ of Champs",664],["Cireco",254],["Clark's Bars",417],["Panonica 2",382],["Lonely One",201]],"tate-a-tate":[["Groun' Hog",490],["Tate-A-Tate",249],["Snatchin' It Back",337],["#20 Ladbroke Square",380],["All Too Soon",251],["Take the \"A\" Train",422]],"back-in-beans-bag":[["A Tune for the Tutor",387],["Don't Worry 'Bout Me",0],["Just Squeeze Me (But Don't Tease Me)",0],["Feedin' The Bean",0],["Michelle",211],["Squeeze Me",297]],"who-is-gary-burton":[["Storm",257],["I've Just Seen Her",258],["Fly Time Fly",269],["Conception",241],["Get Away Blues",344],["My Funny Valentine",326],["One Note",292],["Time After Time",235],["Every Time",172],["Summertime",242],["Mother Time",243],["Just In Time",248],["What Am I To Do?",156],["Not For Me",160],["You're Here Again",200],["Just For Tonight",124],["Pop Goes The Weasel",131],["It's Love Of Course",167],["Unless You're In Love",185],["Close Your Eyes",132],["Rainy Afternoon",165],["Call D. Law",151]],"the-happy-horns-of-clark-terry":[["Rockin’ in Rhythm",281],["In a Mist",248],["Return to Swahili",184],["Ellington Rides Again: Don’t Get Around Much Anymore / Perdido / I’m Beginning to See the Light",176],["Impulsive",279],["Do Nothin’ Till You Hear From Me",217],["Jazz Conversations",269],["High Towers",228]],"oscar-peterson-trio-one-clark-terry":[["Brotherhood of Man",236],["Jim",184],["Blues for Smedley",422],["Roundalay",239],["Mumbles",121],["Mack the Knife",308],["They Didn’t Believe Me",265],["Squeaky’s Blues",213],["I Want a Little Girl",315],["Incoherent Blues",165]],"tread-ye-lightly":[["Georgia on My Mind",265],["Free and Oozy",175],["Misty",240],["Sapphire Blue",245],["Sweet Juke",130],["Lilies of the Field (Amen)",270],["Tread Ye Lightly",480],["Freedom Blues",300]],"mumbles":[["The Mumbler Strikes Again",0],["Big Spender",0],["Rum And Mumbles",173],["The Shadow Of Your Smile",0],["Mumbles",0],["Grand Dad's Blues",0],["The Cat From Cadiz",0],["Never",0],["I'm Beginning To See The Light",0],["Night Song",0],["El Blues Latino",0]],"tijuana-jazz":[["South of the Border",126],["Acapulco at Night",172],["Fantastic, That’s You",174],["Limehouse Blues",217],["Tijuana",129],["Marcheta",145],["Granny’s Samba",210],["Soul Bird",241],["Mexicali Rose",147],["Ira Schwartz’s Golden Dream",212],["Mary Jane",185],["Sweet Georgia Brown",126]],"its-whats-happenin":[["Electric Mumbles",231],["Secret Love",375],["Take Me Back to Elkhart",431],["Take the 'A' Train",303],["Tee Pee Time",385],["Grand Canyon Suite",425]],"clark-terry-and-his-jolly-giants":[["Flintstones Theme",227],["God Bless the Child",335],["The Hymn",222],["On the Trail",348],["Top ’n’ Bottom",164],["Never",279],["Somewhere Over the Rainbow",309],["Bobby A",170],["Straight No Chaser",233],["Samba de Gumz",349]],"jazz-at-the-philharmonic-at-the-montreux-jazz-festival-1975":[["For You",579],["Autumn Leaves",720],["If I Had You",728],["I Never Knew (That Roses Grew)",471]],"live-at-bubbas-jazz-restaurant":[["Moanin’",580],["My Funny Valentine",540],["Soulful Mr. Timmons",618],["Au Privave",377],["Free for All",430]],"trumpet-concertos":[["Concerto in E-flat major for Trumpet & Orchestra, Hob.VIIe: 1: I. Allegro",384],["Concerto in E-flat major for Trumpet & Orchestra, Hob.VIIe: 1: II. Andante",196],["Concerto in E-flat major for Trumpet & Orchestra, Hob.VIIe: 1: III. Allegro",272],["Concerto in D major for Trumpet & Orchestra: I. Adagio",303],["Concerto in D major for Trumpet & Orchestra: II. Allegro moderato",178],["Concerto in E-flat major for Trumpet & Orchestra: I. Allegro con spirito",591],["Concerto in E-flat major for Trumpet & Orchestra: II. Andante",255],["Concerto in E-flat major for Trumpet & Orchestra: III. Rondo, Allegro molto",211]],"first-recordings":[["Angel Eyes",551],["Bitter Dose",640],["Jody",382],["Wheel Within a Wheel",391],["Gipsey",377]],"baroque-music-for-trumpets":[["Concerto in D major for Trumpet, Oboes & Strings: I. Allegro",126],["Concerto in D major for Trumpet, Oboes & Strings: II. Largo",58],["Concerto in D major for Trumpet, Oboes & Strings: III. Allegro (Moderato)",155],["\"Let the Bright Seraphim\" from Samson",347],["Sonata A 5 for Trumpet and Strings, T.V.3",299],["\"Sound the Trumpet\" from Come Ye Sons Of Art",154],["\"Chaconne\" from Come Ye Sons Of Art",73],["\"Entrada\" from The Indian Queen",42],["\"Trumpet Air\" from The Indian Queen",62],["\"Trumpet Tune\" from King Arthur",49],["\"Trumpet Overture\" from The Indian Queen",212],["Sonata A 5 for Trumpet and Strings, T.V.7",354],["\"Eternal Source of Light Divine\" from Birthday Ode For Queen Anne",144],["Concerto No. 2 for Solo Trumpet and Strings, MWV IV, 13: I. Allegro",248],["Concerto No. 2 for Solo Trumpet and Strings, MWV IV, 13: II. Adagio",354],["Concerto No. 2 for Solo Trumpet and Strings, MWV IV, 13: III. Allegro",135]],"hot-house-flowers":[["Stardust",250],["Lazy Afternoon",307],["For All We Know",378],["When You Wish Upon A Star",284],["Django",294],["Melancholia",312,"Hot House Flowers version"],["Hot House Flowers",348],["I'm Confessin' (That I Love You)",341]],"black-codes-from-the-underground":[["Black Codes",575],["For Wee Folks",552],["Delfeayo’s Dilemma",412],["Phryzzinian Man",409],["Aural Oasis",339],["Chambers of Tain",464],["Blues",323]],"the-all-american-hero":[["One by One",331],["My Funny Valentine",549],["Round 'Bout Midnight",419],["ETA",363],["Time Will Tell",737],["Blakey's Theme",171]],"j-mood":[["J Mood",516],["Presence That Lament Brings",353],["Insane Asylum",395],["Skain's Domain",390],["Melõdiqúe",272],["After",371],["Much Later",277]],"carnaval":[["Variations Sur \"Le Carnaval de Venise\"",455],["Debutante (Caprice Brillant)",351],["Believe Me, If All Those Endearing Young Charms",208],["Grand Russian Fantasia",382],["Moto Perpetuo, Op. 11",273],["'Tis the Last Rose of Summer",108],["The Flight of the Bumblebee from \"Tsar Saltan\"",65],["Napoli - Variations on a Neapolitan Song",344],["Fantaisie Brillante",499],["Sometimes I Feel Like a Motherless Child",201],["Valse Brillante (Sounds from the Hudson)",485]],"marsalis-standard-time-vol-1":[["Caravan",500],["April in Paris",305],["Cherokee",146],["Goodbye",497],["New Orleans",342],["Soon All Will Know",219],["Foggy Day",456],["The Song Is You",314],["Memories of You",243],["In the Afterglow",216],["Autumn Leaves",387],["Cherokee",147]],"the-majesty-of-the-blues":[["The Majesty of the Blues (The Puheeman Strut)",907],["Hickory Dickory Dock",547],["The Death of Jazz",759],["Premature Autopsies (Sermon)",983],["Oh, But on the Third Day (Happy Feet Blues)",405]],"standard-time-vol-3-the-resolution-of-romance":[["In the Court of King Oliver",272],["Never Let Me Go",106],["Street of Dreams",247],["Where or When",171,"Recorded with one stereo microphone"],["Bona and Paul",106],["The Seductress",176],["A Sleepin' Bee",196],["Big Butter and Egg Man",286],["The Very Thought of You",337],["I Cover the Waterfront",293],["How Are Things in Glocca Morra",178],["My Romance",110],["Everything Happens to Me",305],["Flamingo",201],["You're My Everything",205],["Skylark",176],["It's Easy to Remember",247],["Taking a Chance on Love",230],["I Gotta Right to Sing the Blues",300],["In the Wee Small Hours of the Morning",117],["It's Too Late Now",175]],"standard-time-volume-2-intimacy-calling":[["When It's Sleepytime Down South",311],["You Don't Know What Love Is",384],["Indelible and Nocturnal",251],["I'll Remember April",514],["Embraceable You",436],["Crepuscule With Nellie",184],["What Is This Thing Called Love?",390],["The End of a Love Affair",193],["East of the Sun (West of the Moon)",316],["Lover",306],["Yesterdays",576],["Bourbon Street Parade",348]],"levee-low-moan-soul-gestures-in-southern-blue-volume-3":[["Levee Low Moan",675],["Jig's Jig",529],["So This Is Jazz, Huh?",420],["In the House of Williams",606],["Superb Starling",699]],"baroque-duet":[["Samson, Act III Scene 3: Let the bright Seraphim",332],["Arie con tromba sola No. 1: Si suoni la tromba",217],["Arie con tromba sola No. 3: Con voce festiva",90],["Arie con tromba sola No. 4: Rompe sprezza",79],["Arie con tromba sola No. 6: Mio tesoro per te moro",287],["Su le sponde del Tebro: I. Sinfonia: Grave",101],["Su le sponde del Tebro: II. Recitativo",59],["Su le sponde del Tebro: III. Sinfonia: Aria",173],["Su le sponde del Tebro: IV. Recitativo",41],["Su le sponde del Tebro: V. Aria: Largo",130],["Su le sponde del Tebro: VI. Aria: Poco moso, sempre dolce e leggiero - Ritornello",159],["Su le sponde del Tebro: VII. Recitativo",65],["Su le sponde del Tebro: VIII. Aria - Sinfonia: Grave (da capo)",172],["Ode for the Birthday of Queen Anne, HWV 74: Eternal Source of Light Divine",173],["Zenobia: Pace una volta",372],["Il Barcheggio, Part I: Sinfonia in D major: I. Spiritosa, e staccata",69],["Il Barcheggio, Part I: Sinfonia in D major: II. Allegretto - Corrente",93],["Il Barcheggio, Part I: Sinfonia in D major: III. Canzone",101],["Il Barcheggio, Part I: Sinfonia in D major: IV. Allegro",97],["Cantata \"Ich hatte viel Bekümmernis\" BWV 21: Seufzer, Tränen, Kummer, Not",254],["Cantata No. 19 \"Olinto pastore, Tebro fiume, Gloria\" / \"O! come chiare e belle\", HWV 143: Alle Voci Del Bronzo Guerriero",214],["Cantata \"Jauchzet Gott in allen Landen\", BWV 51 No. 1: Aria Jauchzet Gott in allen Landen",272],["Cantata \"Jauchzet Gott in allen Landen\", BWV 51 No. 4: Sei Lob und Preis mit Ehren; Allelujah",356]],"diamond-in-the-rough":[["Proclamation",373],["Ruby My Dear",373],["A New Joy",362],["Confidentiality",299],["Broski",252],["Whisper Not",461],["All Over Again",348],["Easy to Remember",371],["Premonition",337],["BHG",365],["Wee",249]],"public-eye":[["Public Eye",413],["Spiritual Companion",381],["September in the Rain",453],["Lada",287],["Once in a While",338],["Hartbreaker",308],["End of a Love Affair",481],["Night Watch",374],["You Don't Know What Love Is",384],["Little Bennie (Crazeology)",317],["What's New",314]],"the-tokyo-sessions":[["Bohemia After Dark",310],["Love Your Spell Is Everywhere",383],["Work Song",409],["I Remember Clifford",424],["Straight No Chaser",290],["But Not For Me",370],["Alone Together",457],["Easy to Love",395]],"pride-of-lions":[["Chopin in Brazil",381],["The Nearness of You",464],["Crystal Silence",591],["You Are the Reason",680],["Bachiana Brazil, No. 5",389,"James Mack version"],["The Girl From Mt. Parnassus",213],["Elegy for String Bass",353],["The Edge of the Wedge",369]],"the-vibe":[["The Vibe",394],["Caryisms",424],["Where Were You?",303],["Alter Ego",394],["The Thang",309],["Pinocchio",294],["Milestones",363],["Things We Did Last Summer",341],["Blues for Booty Green's",388],["Runnin' Out of Time",464]],"of-kindred-souls":[["The Left Side",409],["Everything I Have Is Yours / Dedicated to You",290],["My Shining Hour",376],["For Rockelle",377],["Re-Evaluation",312],["Of Kindred Souls",376],["Mothered",546],["Childhood",49],["Homelife Revisited",422],["Love's Lament",338],["Gentle Wind",584]],"approaching-standards":[["Easy to Remember",373],["Ruby My Dear",373],["Whisper Not",462],["What’s New",316],["September in the Rain",455],["You Don’t Know What Love Is",386],["End of a Love Affair",481],["Things We Did Last Summer",342],["Everything I Have Is Yours",290],["My Shining Hour",375]],"family":[["Trilogy: 1. Velera",142],["Trilogy: 2. Roy Allan",228],["Trilogy: 3. Brian’s Bounce",297],["The Nearness of You",424],["Lament for Love",241],["Another Level",384],["A Dream of You",372],["Pas de Trois",519],["Polka Dots and Moonbeams",336],["The Challenge",226],["Ethiopia",216],["Nostalgia",360],["The Thirteenth Floor",357],["Firm Roots",411],["The Trial",218]],"parkers-mood":[["Klactoveesedstene",280],["Parker's Mood",259],["Marmaduke",203],["Steeplechase",263],["Laura",309],["Dexterity",300],["Yardbird Suite",235],["Red Cross",128],["Repetition",398],["Laird Baird",245],["Dewey Square",157],["Card Board",208],["April in Paris",187],["Chasin' the Bird",176],["Bongo Beep",188],["Star Eyes",341]],"oscar-peterson-meets-roy-hargrove-and-ralph-moore":[["Tin Tin Deo",349],["Rob Roy",407],["Blues for Stephane",298],["My Foolish Heart",461],["Cool Walk",441],["Ecstasy",395],["Just Friends",353],["Truffles",391],["She Has Gone",336],["North York",268]],"moment-to-moment":[["You Go to My Head",366],["Always and Forever",348],["Natural Wonders",326],["Moment to Moment",377],["I'm a Fool to Want You",351],["How Insensitive",335],["I'm Glad There Is You",357],["A Time for Love",371],["The Very Thought of You",357],["Peri",358],["I Fall In Love Too Easily",248],["Another Time",324]],"directions-in-music-live-at-massey-hall":[["The Sorcerer",534],["The Poet",396],["So What / Impressions",771],["Misstery",497],["Naima",449,"live, 2001-10-25: Massey Hall, Toronto, Canada"],["Transition",626],["My Ship",521],["D Trane",911]],"nothing-serious":[["Nothing Serious",233],["A Day in Vienna",329],["Trust",327],["Camaraderie",300],["Devil Eyes",332],["The Gift",353],["Salima’s Dance",414],["Invitation",413]],"better-times-ahead":[["Movin' In",386],["My Ship",390],["Der Turm",397],["Thanks for Being There",468],["Better Times Ahead",423],["I Mean You",248],["Miniatur: An-ma-de",114],["Trust & Faith",398],["Ask Me Now",279]],"lunaria":[["Jumpiering",0],["Ninna nanna per la piccola Sara",0],["No Surprises",0],["La volata",0],["Nadir, lo sposo e la fata Malika",0],["Nuvola grigia",0],["Mi sei scoppiato dentro il cuore",0],["Amore che vieni, amore che vai",0],["No Casualities",0],["A piccoli passi",0],["Casablanca",0],["Overlook",0],["All Blues",0],["Delirio Berkiddese",0],["Lunaria",0]],"bird-and-pres-at-japt":[["The Opener",768],["After You've Gone",457],["Oh, Lady, Be Good!",673],["I Got Rhythm",778]],"charlie-parker-with-strings":[["Just Friends",217],["Everything Happens to Me",204],["April in Paris",194],["If I Should Lose You",175],["Summertime",176],["I Didn't Know What Time It Was",201]],"south-of-the-border":[["Tico Tico",170],["Un poquito de tu amor",165],["My Little Suede Shoes",188],["Estrellita",168],["Begin the Beguine",198],["La Paloma",163],["La Cucuracha",167],["Mama Inez",174]],"charlie-parker":[["Now's the Time",183],["I Remember You",185],["Confirmation",179],["Chi Chi",185],["I Hear Music",179],["Laird Baird",167],["Kim",181],["Cosmic Rays",186]],"charlie-parker-memorial-vol-1":[["Another Hair Do - Short Take 1",15],["Another Hair Do - Short Take 2",37],["Another Hair Do - Original Take 3",157],["Bluebird - New Take 1",172],["Bird Gets the Worm - New Take 1",180],["Barbados - New Take 1",154],["Constellation - Short Take 2",124],["Constellation - New Take 1",150],["Parker’s Mood - New Take 1",201],["Ah-Leu-Cha - Short Take 1",30],["Ah-Leu-Cha - Original Take 2",170],["Perhaps - Short Take 4",35],["Perhaps - New Take 5",155],["Perhaps - Original Take 6",155],["Marmaduke - Short Take 1",70],["Marmaduke - New Take 2",167],["Steeplechase - Original Take 1",180],["Merry Go Round - New Take 1",135],["Buzzy - Short Take 4",20],["Buzzy - Original Take 5",147,"studio, 1947-05-08: Savoy S3423-5, master take"]],"the-charlie-parker-story":[["Billie's Bounce (take 1)",160],["Billie's Bounce (take 2)",100],["Billie's Bounce (take 3)",185],["Warming Up a Riff (take 1)",150],["Billie's Bounce (take 4)",99],["Billie's Bounce (take 5)",185],["Now's the Time (take 1)",20],["Now's the Time (take 2)",37],["Now's the Time (take 3)",185],["Now's the Time (take 4)",195],["Thriving on a Riff (take 1)",180],["Thriving on a Riff (take 2)",20],["Thriving on a Riff (take 3)",180],["Meandering",193],["Ko-Ko (take 1)",37],["Ko-Ko (take 2)",174]],"plays-cole-porter-the-genius-of-charlie-parker-5":[["I Get a Kick Out of You",216],["I Get a Kick Out of You (alternate take)",297],["Just One of Those Things",168],["My Heart Belongs to Daddy",201],["I've Got You Under My Skin",221],["Love for Sale",335],["Love for Sale (alternate take)",334],["I Love Paris",309],["I Love Paris (alternate take)",307]],"the-happy-bird":[["Happy Bird Blues",180],["Scrapple From The Apple",945],["I Remember April",654],["I May Be Wrong",780]],"bird-is-free":[["Rocker",315],["Sly Mongoose",207],["Moose the Mooche",235],["Star Eyes",140],["This Time the Dream's on Me",310],["Cool Blues",162],["My Little Suede Shoes",250],["Lester Leaps In",236],["Laura",180]],"once-there-was-bird":[["Hallelujah Take 1",248],["Hallelujah Take 2",236],["Get Happy Take 3",239],["Get Happy Take 4",218],["Slam Slam Blues Take 1",299,"take 1, take A, 1945-06-06"],["Slam Slam Blues Take 2",262],["Congo Blues Take 1 Incomplete",66],["Congo Blues Take 2 Incomplete",75],["Congo Blues Take 3",234],["Congo Blues Take 4",228],["Congo Blues Take 5",227]],"charlie-parker-on-dial-volume-3":[["Relaxin’ At Camarillo (1071-A)",192],["Relaxin’ At Camarillo (1071-C)",188,"studio, 1947-02-26: Dial D1071-C, master take"],["Relaxin’ At Camarillo (1071-D)",184],["Relaxin’ At Camarillo (1071-E)",179],["Cheers (1072-A)",190],["Cheers (1072-B)",185],["Cheers (1072-C)",185],["Cheers (1072-D)",188,"studio, 1947-02-26: Dial D1072-D, master take"],["Carvin’ The Bird (1073-A)",167],["Carvin’ The Bird (1073-B)",167,"studio, 1947-02-26: Dial D1073-B, master take"],["Stupendous (1074-A)",175,"studio, 1947-02-26: Dial D1074-A, master take"],["Stupendous (1074-B)",176],["Home Cooking I (K-905)",143],["Home Cooking II (K-904)",129],["Home Cooking III (K-903)",148]],"charlie-parker-on-dial-volume-4":[["Dexterity (-A)",181],["Dexterity (-B)*",180,"studio, 1947-10-28: Dial D1101-B, master take"],["Bongo Bop (-A)*",166],["Bongo Bop (-B)",163],["Dewey Square (Prezology) (-A)",208],["Dewey Square (-B)",182],["Dewey Square (-C)*",188],["The Hymn (-A)*",151],["The Hymn (Superman) (-B)",149],["Bird of Paradise (-A)",189],["Bird of Paradise (-B)*",190],["Bird of Paradise (-C)",191,"studio, 1947-10-28: Dial D1105-C, master take"],["Embraceable You (-A)",229],["Embraceable You (-B)*",204]],"bird-with-the-herd":[["You Go to My Head",191],["Leo the Lion",188],["Cuban Holiday",189],["The Nearness of You",217],["Lemon Drop",227],["The Goof and I",216],["Laura",179],["Four Brothers",234],["Leo the Lion",192]],"one-night-in-birdland":[["Wahoo",394,"live, 1950-05-15–1950-05-16: Birdland, New York, NY, USA"],["’Round Midnight",307,"live, 1950-05-15–1950-05-16: Birdland, New York, NY, USA"],["This Time The Dream’s On Me",373,"live, 1950-05-15–1950-05-16: Birdland, New York, NY, USA"],["Dizzy Atmosphere",412,"live, 1950-05-15–1950-05-16: Birdland, New York, NY, USA"],["Night In Tunisia",338,"live, 1950-05-15–1950-05-16: Birdland, New York, NY, USA"],["Move",390,"live, 1950-05-15–1950-05-16: Birdland, New York, NY, USA"],["The Street Beat",567,"live, 1950-05-15–1950-05-16: Birdland, New York, NY, USA"],["Out Of Nowhere",380,"live, 1950-05-15–1950-05-16: Birdland, New York, NY, USA"],["Little Willie Leaps / 52nd Street Theme",344,"live, 1950-05-15–1950-05-16: Birdland, New York, NY, USA"],["Ornithology",470,"live, 1950-05-15–1950-05-16: Birdland, New York, NY, USA"],["I’ll Remember April / 52nd Street Theme",563,"live, 1950-05-15–1950-05-16: Birdland, New York, NY, USA"],["Embraceable You",380,"live, 1950-05-15–1950-05-16: Birdland, New York, NY, USA"],["Cool Blues / 52nd Street Theme",549,"live, 1950-05-15–1950-05-16: Birdland, New York, NY, USA"]],"inglewood-jam":[["The Squirrel",900,"live, 1952-06-16: Trade Winds Club, Inglewood, CA, US"],["They Didn’t Believe Me",381,"live, 1952-06-16: Trade Winds Club, Inglewood, CA, US"],["Indiana (Donna Lee)",685,"live, 1952-06-16: Trade Winds Club, Inglewood, CA, US"],["Liza",613,"live, 1952-06-16: Trade Winds Club, Inglewood, CA, US"]],"mating-call":[["Mating Call",335,"studio, 1956-11-30"],["Soultrane",322,"studio, 1956-11-30"],["On a Misty Night",380,"studio, 1956-11-30"],["Gnid",307,"studio, 1956-11-30"],["Super Jet",353,"studio, 1956-11-30"],["Romas",411,"studio, 1956-11-30"]],"coltrane":[["Bakai",522,"studio, 1957-05-31: mono master recording"],["Violets for Your Furs",377,"studio, 1957-05-31: original mono master recording"],["Time Was",449,"studio, 1957-05-31: mono master recording"],["Straight Street",379,"studio, 1957-05-31: mono master recording"],["While My Lady Sleeps",283,"studio, 1957-05-31: mono master recording"],["Chronic Blues",491,"studio, 1957-05-31: mono master recording"]],"mal-2":[["From This Moment On",376],["J.M.'s Dream Doll",520,"studio, 1957-04-19"],["The Way You Look Tonight",505],["One by One",581],["Don't Explain",418],["Potpourri",397]],"interplay-for-2-trumpets-and-2-tenors":[["Interplay",577,"studio, 1957-03-22"],["Anatomy",713,"studio, 1957-03-22"],["Light Blue",467,"studio, 1957-03-22"],["Soul Eyes",1049,"studio, 1957-03-22"]],"tenor-conclave":[["Tenor Conclave",665,"studio, 1956-09-07: standard album version"],["Just You, Just Me",569,"studio, 1956-09-07"],["Bob’s Boys",501,"studio, 1956-09-07"],["How Deep Is the Ocean?",904,"studio, 1956-09-07"]],"john-coltrane-with-the-red-garland-trio":[["Traneing In",750,"studio, 1957-08-23: original mono master recording"],["Slow Dance",326,"studio, 1957-08-23: original mono master recording"],["Bass Blues",462,"studio, 1957-08-23: original mono master recording"],["You Leave Me Breathless",442,"studio, 1957-08-23: original mono master recording"],["Soft Lights And Sweet Music",280,"studio, 1957-08-23: original mono master recording"]],"blue-train":[["Blue Train",645,"studio, 1957-09-15: Van Gelder Studio, Hackensack, NJ, USA"],["Moment’s Notice",552,"studio, 1957-09-15: original stereo mix"],["Locomotion",436,"studio, 1957-09-15: original stereo mix"],["I’m Old Fashioned",480,"studio, 1957-09-15: original stereo mix"],["Lazy Bird",429,"studio, 1957-09-15: original stereo mix"]],"wheelin-and-dealin":[["Things Ain’t What They Used to Be",505],["Wheelin’",682,"studio, 1957-09-20"],["Robbins’ Nest",932],["Dealin’",615,"take 2"]],"soultrane":[["Good Bait",724,"studio, 1958-02-07: mono master recording"],["I Want to Talk About You",651,"studio, 1958-02-07: Van Gelder studio, Hackensack"],["You Say You Care",375,"studio, 1958-02-07: mono master recording"],["Theme for Ernie",296,"studio, 1958-02-07: mono master recording"],["Russian Lullaby",333,"studio, 1958-02-07: mono master recording"]],"cattin-with-coltrane-and-quinichette":[["Cattin'",440,"studio, 1957-05-17"],["Sunday",419,"studio, 1957-05-17"],["Exactly Like You",406,"studio, 1957-05-17"],["Anatomy",530,"studio, 1957-05-17"],["Vodka",543,"studio, 1957-05-17"]],"the-ray-draper-quintet-featuring-john-coltrane":[["Clifford’s Kappa",554],["Filidé",433,"studio, 1957-12-20"],["Two Sons",321],["Paul’s Pal",432],["Under Paris Skies",464],["I Hadn’t Anyone Till You",184]],"the-cats":[["Minor Mishap",444,"studio, 1957-04-18"],["How Long Has This Been Going On?",357,"studio, 1957-04-18"],["Eclypso",475,"studio, 1957-04-18"],["Solacium",548,"studio, 1957-04-18"],["Tommy's Tune",718,"studio, 1957-04-18"]],"soul-junction":[["Soul Junction",931,"studio, 1957-11-15: orginal mono master recording"],["Woody'n You",410,"studio, 1957-11-15: orginal mono master recording"],["Birk's Works",455,"studio, 1957-11-15: orginal mono master recording"],["I've Got It Bad",376,"studio, 1957-11-15: orginal mono master recording"],["Hallelujah",389,"studio, 1957-11-15: orginal mono master recording"]],"giant-steps":[["Giant Steps",283,"studio, 1959-05-05: original album mono recording"],["Cousin Mary",345,"studio, 1959-05-04: original album mono recording"],["Countdown",141,"studio, 1959-05-04: original mono master recording"],["Spiral",356,"studio, 1959-05-04: original mono master recording"],["Syeeda’s Song Flute",420,"studio, 1959-05-05: original mono master recording"],["Naima",261,"studio, 1959-12-02: Atlantic mono master recording"],["Mr. P.C.",417,"studio, 1959-05-05: original mono master recording"]],"thelonious-monk-with-john-coltrane":[["Ruby, My Dear",377,"studio, 1957-07"],["Trinkle, Tinkle",397,"studio, 1957-07"],["Off Minor",310,"studio, 1957-06-26; take 4 (alternate), originally released on \"Thelonious Monk With John Coltrane\""],["Nutty",395,"studio, 1957-07"],["Epistrophy",187,"studio, 1957-06-26"],["Functional",586,"studio, 1957-04-16: solo piano recording for Riverside, take 1 – alternate"]],"blows-for-lp":[["Let's Call This",308,"studio, 1953-11-13; quintet recording for Prestige"],["Think Of One",0],["Friday The Thirteenth",0]],"work-time":[["There’s No Business Like Show Business",381],["Paradox",300],["Raincheck",363],["There Are Such Things",571],["It’s All Right With Me",368]],"sonny-rollins-with-the-modern-jazz-quartet":[["The Stopper",175],["Almost Like Being in Love",202],["No Moe",208],["In a Sentimental Mood",197],["Scoops",132],["With a Song in My Heart",185],["Newk’s Fadeaway",189],["Time on My Hands",159],["This Love of Mine",143],["Shadrack",151],["On a Slow Boat to China",158],["Mambo Bounce",142],["I Know",150]],"sonny-rollins-plus-4":[["Valse Hot",518],["Kiss and Run",430],["I Feel a Song Comin' On",315],["Count Your Blessings (Instead of Sheep)",151],["Pent-Up House",533]],"moving-out":[["Moving Out",268],["Swingin' for Bumsy",346],["Silk 'n' Satin",238],["Solid",385],["More Than You Know",647]],"sonny-rollins-volume-2":[["Why Don't I",345],["Wail March",371],["Misterioso",564],["Reflections",423],["You Stepped Out of a Dream",385],["Poor Butterfly",366]],"way-out-west":[["I'm an Old Cowhand",343],["Solitude",472],["Come, Gone",471],["Wagon Wheels",610],["There Is No Greater Love",316],["Way Out West",389]],"the-sound-of-sonny":[["The Last Time I Saw Paris",178],["Just in Time",239],["Toot, Toot, Tootsie",265],["What Is There to Say",296],["Dearly Beloved",185],["Every Time We Say Goodbye",203],["Cutie",354],["It Could Happen to You",227],["Mangoes",334]],"sonny-rollins-volume-1":[["Decision",483],["Bluesnote",421],["How Are Things in Glocca Morra?",380],["Plain Jane",600],["Sonnysphere",576]],"a-night-at-the-village-vanguard":[["Old Devil Moon",499],["Softly as in a Morning Sunrise",483,"evening take"],["Striver's Row",359],["Sonnymoon for Two",526],["A Night in Tunisia",496,"afternoon take"],["I Can't Get Started",294]],"saxophone-colossus":[["St. Thomas",408],["You Don't Know What Love Is",389],["Strode Rode",315],["Moritat",603],["Blue 7",678]],"sonny-rollins-and-the-big-brass":[["Grand Street",364],["Far Out East",271],["Who Cares?",236],["Love Is a Simple Thing",181],["What's My Name",226],["If You Were the Only Girl in the World",308],["Manhattan",268],["Body and Soul",257]],"duets":[["Wheatleigh Hall",531],["Sumphin",629],["Con Alma",569],["Haute Mon'",638]],"freedom-suite":[["The Freedom Suite",1171],["Someday I'll Find You",281],["Will You Still Be Mine?",180],["Till There Was You (take 3)",298],["Till There Was You (take 4)",299],["Shadow Waltz",253]],"introducing-wayne-shorter":[["Blues a la Carte",340],["Harry's Last Stand",287],["Down in the Depths",581],["Pug Nose",415],["Black Diamond",366],["Mack the Knife",267,"edited version"]],"wayning-moments":[["Black Orpheus",275],["Devil's Island",236],["Moon of Manakoora",223],["Dead End",274],["Wayning Moments",261],["Powder Keg",193],["All or Nothing at All",178],["Callaway Went That-A-Way",291]],"night-dreamer":[["Night Dreamer",439],["Oriental Folk Song",415],["Virgo",430],["Black Nile",389],["Charcoal Blues",415],["Armageddon",382]],"juju-2":[["Juju",512],["Deluge",412],["House of Jade",412],["Mahjong",464],["Yes or No",398],["Twelve More Bars to Go",329]],"the-all-seeing-eye":[["The All Seeing Eye",633,"stereo"],["Genesis",705,"stereo"],["Chaos",415,"stereo"],["Face of the Deep",330,"stereo"],["Mephistopheles",579,"stereo"]],"adams-apple":[["Adam’s Apple",400],["502 Blues (Drinkin’ and Drivin’)",390],["El gaucho",385],["Footprints",445],["Teru",370],["Chief Crazy Horse",450]],"schizophrenia":[["Tom Thumb",375],["Go",292],["Schizophrenia",419],["Kryptonite",385],["Miyako",355],["Playground",380]],"super-nova":[["Super Nova",292],["Swee-Pea",277],["Dindi",576],["Water Babies",294],["Capricorn",468],["More Than Human",372]],"odyssey-of-iska":[["Wind",483],["Storm",499],["Calm",205],["De pois do amor o vazio",698],["Joy",542]],"moto-grosso-feio":[["Moto Grosso Feio",745],["Montezuma",470],["Antiqua",320],["Vera Cruz",305],["Iska",680]],"native-dancer":[["Ponta de Areia",317],["Beauty and the Beast",307],["Tarde",351],["Miracle of the Fishes",286],["Diana",179],["From the Lonely Afternoons",193],["Ana Maria",310],["Lilia",421],["Joanna's Theme",259]],"the-soothsayer":[["Lost",438],["Angola",291],["The Big Push",502],["The Soothsayer",579],["Lady Day",335],["Valse Triste",461]],"etcetera":[["Etcetera",377,"mono"],["Penelope",404,"mono"],["Toy Tune",445,"mono"],["Barracudas",666,"mono"],["Indian Song",696,"mono"]],"atlantis":[["Endangered Species",287],["The Three Marias",348],["The Last Silk Hat",325],["When You Dream",268],["Who Goes There",330],["Atlantis",274],["Shere Khan, the Tiger",135],["Criancas",220],["On the Eve of Departure",356]],"daddy-plays-the-horn":[["Daddy Plays the Horn",549],["Confirmation",471],["Darn That Dream",261],["Number Four",292],["Autumn in New York",390],["You Can Depend on Me",539]],"dexter-calling":[["Soul Sister (Rudy Van Gelder Edition/2004 remaster)",465],["Modal Mood (2004 remaster / Rudy Van Gelder edition)",324],["I Want More (Rudy Van Gelder Edition/2004 remaster)",320],["The End of a Love Affair (Rudy Van Gelder Edition/2004 digital remaster)",414],["Clear the Dex (Rudy Van Gelder Edition/2004 remaster)",294],["Ernie’s Tune (remastered 2004/Rudy Van Gelder edition)",257],["Smile (Rudy Van Gelder Edition/2004 remaster)",203],["Landslide (Rudy Van Gelder Edition/2004 remaster)",315]],"doin-allright":[["I Was Doing All Right",559],["You've Changed",448],["For Regulars Only",346],["Society Red",742],["It's You or No One",373]],"go":[["Cheese Cake",392,"mono"],["I Guess I’ll Hang My Tears Out to Dry",321,"mono"],["Second Balcony Jump",424,"mono"],["Love for Sale",456,"mono"],["Where Are You?",319,"mono"],["Three O’Clock in the Morning",344,"mono"]],"a-swingin-affair":[["Soy Califa",389],["Don’t Explain",367],["You Stepped Out of a Dream",395],["The Backbone",410],["(It Will Have to Do) Until the Real Thing Comes Along",410],["McSplivens",343]],"our-man-in-paris":[["Scrapple From the Apple",442,"stereo"],["Willow Weep for Me",528,"stereo"],["Broadway",405,"stereo"],["Stairway to the Stars",418,"stereo"],["A Night in Tunisia",497,"stereo"]],"gettin-around":[["Manha de Carnaval",506],["Who Can I Turn To (When Nobody Needs Me)",316],["Heartaches",466],["Shiny Stockings",379],["Everybody’s Somebody’s Fool",405],["Le Coiffeur",421]],"one-flight-up":[["Tanya",1099],["Coppin' the Haven",678],["Darn That Dream",452]],"more-power":[["Lady Bird",642],["Meditation",509],["Fried Bananas",366],["Boston Bernie",458],["Sticky Wicket",423]],"a-day-in-copenhagen":[["My Blues",552],["You Don't Know What Love Is",364],["A New Thing",307],["What's New",485],["The Shadow of Your Smile",302],["A Day in Vienna",469]],"the-tower-of-power":[["Montmartre",661],["The Rainbow People",531],["Stanley the Steamer",484],["Those Were the Days",484]],"ca-purange":[["Ca’Purange (album version)",586],["The First Time I Ever Saw Your Face (instrumental)",351],["Oh! Karen (album version)",725],["Airegin (album version)",305],["Airegin (Altenate Take)",332]],"generation":[["Milestones (First version)",542],["Scared to Be Alone",463],["We See",684],["The Group",387],["Milestones (Alternate take)",433]],"gene-ammons-and-friends-at-montreux":[["Yardbird Suite",446,"live, 1973: Montreux Jazz Festival, Montreux Convention Center, Montreux, Switzerland"],["Since I Fell For You",500,"live, 1973: Montreux Jazz Festival, Montreux Convention Center, Montreux, Switzerland"],["New Sonny’s Blues",457,"live, 1973: Montreux Jazz Festival, Montreux Convention Center, Montreux, Switzerland"],["Sophisticated Lady",343,"live, 1973: Montreux Jazz Festival, Montreux Convention Center, Montreux, Switzerland"],["’Treux bleu",1044,"live, 1973: Montreux Jazz Festival, Montreux Convention Center, Montreux, Switzerland"]],"blues-walk-the-montmartre-collection-vol-ii":[["Like Someone in Love",758],["Body and Soul",571],["There Will Never Be Another You",749],["Blues Walk",805]],"hank-mobley-quartet":[["Hank’s Prank",272],["My Sin",231],["Avila and Tequila",272],["Walkin’ the Fence",220],["Love for Sale",273],["Just Coolin’",249]],"the-max-roach-quartet-featuring-hank-mobley":[["Cou-Manchi-Cou",181],["Just One of Those Things",188],["Drum Conversation",162],["Chi-Chi",178],["Kismet",159],["I'm a Fool to Want You",193]],"with-donald-byrd-and-lee-morgan":[["Touch and Go",555],["Double Whammy",490],["Barrel of Funk",679],["Mobleymania",506]],"the-jazz-message-of-hank-mobley":[["There Will Never Be Another You",351],["Cattin'",278],["Madeline",282],["When I Fall in Love",227],["Budo",452],["I Married an Angel",420],["The Jazz Message (Freedom for All)",480]],"mobleys-message":[["Bouncin' With Bud",417],["52nd Street Theme",341],["Minor Disturbance",375],["Au Privave",451],["Little Girl Blue",521],["Alternating Current",390]],"hank-mobley-quintet":[["Funk in Deep Freeze",411],["Wham and They're Off",462],["Fin de L'Affaire",400],["Startin' From Scratch",404],["Stella-Wise",439],["Base on Balls",453]],"hank-mobley-and-his-all-stars":[["Reunion",417],["Ultramarine",638],["Don't Walk",470],["Lower Stratosphere",399],["Mobley's Musings",364]],"hank-mobley":[["Mighty Moe and Joe",417],["Falling In Love With Love",330],["Bag's Groove",358],["Double Exposure",488],["News",492]],"jazz-message-2":[["Thad's Blues",588],["Doug's Minor B'ok",400],["B. For B.B.",391,"alternate take"],["Blues Number Two",300],["Space Flight",255]],"roll-call":[["Roll Call",634],["My Groove, Your Move",367],["Take Your Pick",328],["A Baptist Beat",535],["The More I See You",408],["The Breakdown",298]],"soul-station":[["Remember",337,"mono"],["This I Dig of You",392,"mono"],["Dig Dis",368,"mono"],["Split Feelin’s",292,"mono"],["Soul Station",543,"mono"],["If I Should Lose You",306,"mono"]],"workout":[["Workout",603],["Uh Huh",650],["Smokin'",452],["The Best Things in Life Are Free",320],["Greasin' Easy",423]],"no-room-for-squares":[["Three Way Split",467],["Carolyn",328],["Up a Step",509],["No Room for Squares",415],["Me 'n You",435],["Old World, New Imports",365]],"the-turnaround":[["The Turnaround",496],["East of the Village",404],["The Good Life",309],["Straight Ahead",423],["My Sin",413],["Pat 'N' Chat",387]],"body-and-soul":[["Body & Soul",630],["Tune Up",330],["C.P.W.",315],["Tea For Two",480],["Alicia",310]],"presenting-cannonball-adderley":[["Spontaneous Combustion",607,"original LP mono mix"],["Still Talkin’ to Ya",534,"original LP mono mix"],["A Little Taste",311,"studio, 1955-07-14: original LP mono mix"],["Caribbean Cutie",424,"original LP mono mix"],["Flamingo",422,"original LP mono mix"]],"julian-cannonball-adderley-and-strings":[["I Cover the Waterfront",147,"original LP mono mix"],["A Foggy Day",161,"original LP mono mix"],["Surrey With the Fringe on Top",153,"original LP mono mix"],["Two Sleepy People",181,"original LP mono mix"],["I’ll Never Stop Loving You",161,"original LP mono mix"],["The Masquerade Is Over",191,"original LP mono mix"],["I’ve Never Been in Love Before",140,"original LP mono mix"],["Lonely Dreams",150,"original LP mono mix"],["Falling in Love With Love",153,"original LP mono mix"],["Street of Dreams",134,"original LP mono mix"],["Polka Dots and Moonbeams",184,"original LP mono mix"],["You Are Too Beautiful",175,"original LP mono mix"]],"julian-cannonball-adderley":[["Cannonball",256,"original LP mono mix"],["Willows",299,"original LP mono mix"],["Everglade",222,"original LP mono mix"],["Cynthia’s in Love",187,"original LP mono mix"],["The Song Is You",256,"original LP mono mix"],["Hurricane Connie",258,"original mix - 11959"],["Purple Shades",214,"original LP mono mix"],["Rose Room",346,"original LP mono mix"],["Fallen Feathers",228,"original LP mono mix"],["You’d Be So Nice to Come Home To",219,"original LP mono mix"]],"in-the-land-of-hi-fi":[["Dog My Cats",146,"original LP mono mix"],["I’m Glad There Is You",156,"original LP mono mix"],["Blues for Bohemia",236,"original LP mono mix"],["Junior’s Tune",204,"original LP mono mix"],["Between the Devil and the Deep Blue Sea",203,"original LP mono mix"],["Casa de Marcel",163,"original LP mono mix"],["Little Girl Blue",157],["T’s Tune",193],["Broadway at Basin Street",223,"original LP mono mix"],["Just Norman",151,"original LP mono mix"],["I Don’t Care",158]],"sophisticated-swing":[["Another Kind of Soul",215],["Miss Jackie’s Delight",364,"original LP mono mix"],["Spring Is Here",222],["Tribute to Brownie",205],["Spectacular",230],["Jeanie",202],["Stella by Starlight",192],["Edie McLin",315,"original LP mono mix"],["Cobbweb",205]],"things-are-getting-better":[["Blues Oriental",301],["Things Are Getting Better",433],["Serves Me Right",287],["Groovin’ High",322],["The Sidewalks of New York",420],["Sounds for Sid",385],["Just One of Those Things",405]],"jump-for-joy":[["Two Left Feet",192],["Just Squeeze Me",195],["I Got It Bad and That Ain’t Good",155],["Nothin’",272],["Jump for Joy",198],["Bli-Blip",228],["Chocolate Shake",160],["If Life Were All Peaches and Cream",312],["Brownskin Gal in Calico Town",167],["The Tune of the Hickory Stick",204]],"cannonballs-sharpshooters":[["Our Delight",278,"original LP mono mix"],["Jubilation",325,"original LP mono mix"],["What’s New",302,"original LP mono mix"],["Straight No Chaser",506,"original LP mono mix"],["If I Love Again",327,"original LP mono mix"],["Fuller Bop Man",223,"“short version” original LP mono mix"],["Stay on It",278,"original LP mono mix"]],"gil-evans-orchestra":[["St. Louis Blues",326,"stereo"],["King Porter Stomp",200,"stereo"],["Willow Tree",280,"stereo"],["Struttin’ With Some Barbeque",272,"stereo"],["Lester Leaps In",259,"stereo"],["’Round About Midnight",248,"stereo"],["Manteca!",319,"stereo"],["Bird Feathers",414,"stereo"]],"cannonball-takes-charge":[["If This Isn’t Love",328],["Poor Butterfly",307],["I Guess I’ll Hang My Tears Out to Dry",320],["I’ve Told Ev’ry Little Star",215],["Barefoot Sunday Blues",420,"take 3"],["Serenata",252],["I Remember You",412,"take 12"]],"blue-spring":[["Blue Spring",373],["It Might as Well Be Spring",462],["Poetic Spring",408],["Spring Is Here",397],["Spring Cannon",294],["Passion Spring",510]],"cannonball-adderley-and-the-poll-winners":[["Au privave",289,"take 2"],["Yours Is My Heart Alone",362],["Never Will I Marry",510],["The Chant",394],["Lolita",483],["Azule serape",386]],"cannonball-enroute":[["A Foggy Day",229,"original 1957 version - 14644"],["Hoppin’ John",276,"original mix - 14645"],["18th Century Ballroom",235,"original mix - 14641"],["That Funky Train",349,"original mix - 14661"],["Lover Man (Oh Where Can You Be)",236,"original mix - 14643"],["I’ll Remember April",332,"original mix - 17035-2"],["Porky",238,"original mix - 14649"],["The Way You Look Tonight",264,"original mix - 14648"]],"know-what-i-mean":[["Waltz for Debby",307],["Goodbye",372],["Who Cares?",353,"master take, take 5"],["Venice",171],["Toy",305,"master take, take 10"],["Elsa",351],["Nancy (with the Laughing Face)",244],["Know What I Mean?",291,"re-take 7"]],"something-else-the-music-of-ornette-coleman":[["Invisible",257],["The Blessing",289],["Jayne",443],["Chippie",341],["The Disguise",172],["Angel Voice",264],["Alpha",255],["When Will the Blues Leave?",303],["The Sphinx",256]],"tomorrow-is-the-question-the-new-music-of-ornette-coleman":[["Tomorrow Is the Question",193],["Tears Inside",305],["Mind and Time",192],["Compassion",280],["Giggin’",203],["Rejoicing",244],["Lorraine",359],["Turnaround",478],["Endless",318]],"the-shape-of-jazz-to-come":[["Lonely Woman",302,"mono"],["Eventually",263,"mono"],["Peace",545,"mono"],["Focus on Sanity",412,"mono"],["Congeniality",408,"mono"],["Chronology",363,"mono"]],"change-of-the-century":[["Ramblin'",396],["Free",380],["The Face of the Bass",415,"stereo"],["Forerunner",313,"stereo"],["Bird Food",328,"stereo"],["Una Muy Bonita",359,"stereo"],["Change of the Century",281,"stereo"]],"ornette-on-tenor":[["Cross Breeding",681,"mono"],["Mapa",548,"mono"],["Enfant",389,"mono"],["Eos",398,"mono"],["Ecars",455,"mono"]],"chappaqua-suite":[["Chappaqua Suite, Part I",1285],["Chappaqua Suite, Part II",1140],["Chappaqua Suite, Part III",1060],["Chappaqua Suite, Part IV",1318]],"the-empty-foxhole":[["Good Old Days",410],["The Empty Foxhole",201],["Sound Gravitation",436],["Freeway Express",498],["Faithful",425],["Zig Zag",358]],"an-evening-with-ornette-coleman":[["Sounds and Forms for Wind Quintet – Movements 1–10",1488],["Sadness",213,"live, 1965-08-29: Fairfield Halls, Croydon, UK"],["Clergyman’s Dream",735,"live, 1965-08-29: Fairfield Halls, Croydon, UK"],["Falling Stars",534,"live, 1965-08-29: Fairfield Halls, Croydon, UK"],["Silence",553,"live, 1965-08-29: Fairfield Halls, Croydon, UK"],["Happy Fool",431,"live, 1965-08-29: Fairfield Halls, Croydon, UK"],["Ballad",319,"live, 1965-08-29: Fairfield Halls, Croydon, UK"],["Doughnuts",370,"live, 1965-08-29: Fairfield Halls, Croydon, UK"]],"new-york-is-now":[["The Garden of Souls",837],["Toy Dance",445],["We Now Interrupt for a Commercial",199],["Broad Way Blues",520],["Round Trip",377]],"ornette-at-12":[["C.O.D.",460],["Rainbows",546],["New York",509],["Bells and Chimes",444]],"friends-and-neighbors-ornette-live-at-prince-street":[["Friends and Neighbors (vocal)",253],["Friends and Neighbors (instrumental)",185],["Long Time No See",650],["Let's Play",255],["Forgotten Songs",207],["Tomorrow",728]],"the-art-of-the-improvisers":[["The Circle With a Hole in the Middle",295],["Just for You",234],["The Fifth of Beethoven",400],["The Alchemy of Scott LaFaro",593],["Moon Inhabitants",276],["The Legend of Bebop",438],["Harlem's Manhattan",491]],"love-call":[["Airborne",625],["Love Call",430],["Open to the Public",480],["Check Out Time",500]],"twins":[["First Take",1020],["Little Symphony",315],["Monk and the Nun",335],["Check Up",610],["Joy of a Toy",275]],"science-fiction":[["What Reason Could I Give",190],["Civilization Day",367],["Street Woman",294],["Science Fiction",307],["Rock the Clock",199],["All My Life",239],["Law Years",325],["The Jungle Is a Skyscraper",327]],"outward-bound":[["G.W.",474,"studio, 1960-04-01: 2101 Prestige (Outward Bound), main take"],["Green Dolphin Street",342,"studio, 1960-04-01: 2103 Prestige (Outward Bound)"],["Les",311,"studio, 1960-04-01: 2105 Prestige (Outward Bound)"],["245",408,"studio, 1960-04-01: 2102 Prestige (Outward Bound)"],["Glad to Be Unhappy",326,"studio, 1960-04-01: 2104 Prestige (Outward Bound)"],["Miss Toni",340,"studio, 1960-04-01: 2106 Prestige (Outward Bound)"]],"straight-ahead":[["Images",349,"studio, \"Straight Ahead\", 1961/03/01"],["Six and Four",434,"studio, \"Straight Ahead\", 1961/03/01"],["Mama Lou",304,"studio, \"Straight Ahead\", 1961/03/01"],["Ralph's New Blues",594,"studio, \"Straight Ahead\", 1961/03/01"],["Straight Ahead",336,"studio, \"Straight Ahead\", 1961/03/01"],["111-44",208,"studio, \"Straight Ahead\", 1961/03/01"]],"screamin-the-blues":[["Screamin' the Blues",660,"studio, 1960-05-27: 2276 Prestige (Screamin' The Blues)"],["March on, March On",299,"studio, 1960-05-27: 2275 Prestige (Screamin' The Blues)"],["The Drive",349,"studio, 1960-05-27: 2274 Prestige (Screamin' The Blues)"],["The Meetin'",403,"studio, 1960-05-27: 2273 Prestige (Screamin' The Blues)"],["Three Seconds",385,"studio, 1960-05-27: 2271 Prestige (Screamin' The Blues)"],["Alto-itis",298,"studio, 1960-05-27: 2272 Prestige (Screamin' The Blues)"]],"looking-ahead":[["Lautir",246,"studio, 1960-06-28: 2337 Prestige (Looking Ahead)"],["Curtsy",354,"studio, 1960-06-28: 2336 Prestige (Looking Ahead)"],["Geo's Tune",435,"studio, 1960-06-28: 2333 Prestige (Looking Ahead)"],["They All Laughed",311,"studio, 1960-06-28: 2334 Prestige (Looking Ahead)"],["Head Shakin'",649,"studio, 1960-06-28: 2338 Prestige (Looking Ahead)"],["Dianna",549,"studio, 1960-06-28: 2335 Prestige (Looking Ahead)"]],"caribe":[["Caribé",608,"studio, 1960-08-19: 2413 Prestige (Caribé)"],["Blues in 6/8",347,"studio, 1960-08-19: 2411 Prestige (Caribé)"],["First Bass Line",247,"studio, 1960-08-19: 2409 Prestige (Caribé)"],["Mambo Ricci",418,"studio, 1960-08-19: 2410 Prestige (Caribé)"],["Spring Is Here",309,"studio, 1960-08-19: 2412 Prestige (Caribé)"],["Sunday Go Meetin’",350,"studio, 1960-08-19: 2408 Prestige (Caribé)"]],"out-there":[["Out There",416,"studio, \"Out There\", 1960/08/15"],["Serene",421,"studio, \"Out There\", 1960/08/15"],["The Baron",177,"studio, \"Out There\", 1960/08/15"],["Eclipse",166,"studio, \"Out There\", 1960/08/15"],["17 West",290,"studio, \"Out There\", 1960/08/15"],["Sketch of Melba",280,"studio, \"Out There\", 1960/08/15"],["Feathers",301,"studio, \"Out There\", 1960/08/15"]],"the-quest":[["Status Seeking",535,"studio, \"The Quest\", 1961/06/27, stereo"],["Duquility",250,"studio, \"The Quest\", 1961/06/27, stereo"],["Thirteen",285,"studio, \"The Quest\", 1961/06/27, stereo"],["We Diddit",266,"studio, \"The Quest\", 1961/06/27, stereo"],["Warm Canto",340,"studio, \"The Quest\", 1961/06/27, stereo"],["Warp and Woof",340,"studio, \"The Quest\", 1961/06/27, stereo"],["Fire Waltz",476,"studio, \"The Quest\", 1961/06/27, stereo"]],"in-europe":[["I Don't Know Why",341,"live, \"Copenhagen\", 1961/09/08"],["God Bless the Child",428,"live, \"Copenhagen\", 1961/09/08"],["The Way You Look Tonight",549,"live, \"Berlingske Has\", Copenhagen, Denmark, September 6, 1961"],["Oleo",443,"live, \"Copenhagen\", 1961/09/08"],["Hi-Fly",810,"live, \"Copenhagen\", 1961/09/08"]],"conversations":[["Jitterbug Waltz",425,"studio, \"Conversations/Iron Man\", 1963/07/01 & 1963/07/03"],["Music Matador",545,"studio, \"Conversations/Iron Man\", 1963/07/01 & 1963/07/03"],["Alone Together",810,"studio, \"Conversations/Iron Man\", 1963/07/01 & 1963/07/03"],["Love Me",205,"studio, \"Conversations/Iron Man\", 1963/07/03, main take"]],"at-the-five-spot-volume-2":[["Aggression",1050,"live, \"Five Spot\", 1961/07/16"],["Like Someone in Love",1190,"live, \"Five Spot\", 1961/07/16"]],"out-to-lunch":[["Hat and Beard",504,"studio, \"Out to Lunch\", 1964/02/25, main take"],["Something Sweet, Something Tender",362,"studio, \"Out to Lunch\", 1964/02/25, main take"],["Gazzelloni",442,"studio, \"Out to Lunch\", 1964/02/25"],["Out to Lunch",726,"studio, “Out to Lunch”, 1964/02/25"],["Straight Up and Down",499,"studio, \"Out to Lunch\", 1964/02/25"]],"last-date":[["Epistrophy",674,"live, 1964-06-02: broadcast \"Hilversum\", Netherlands"],["South Street Exit",435,"live, 1964-06-02: broadcast \"Hilversum\", Netherlands"],["The Madrig Speaks, the Panther Walks",287,"live, 1964-06-02: broadcast \"Hilversum\", Netherlands"],["Hypochristmutreefuzz",327,"live, 1964-06-02: broadcast \"Hilversum\", Netherlands"],["You Don't Know What Love Is",682,"live, 1964-06-02: broadcast \"Hilversum\", Netherlands"],["Miss Ann",336,"live, 1964-06-02: broadcast \"Hilversum\", Netherlands"]],"here-and-there":[["Status Seeking",799,"live at the Five Spot"],["God Bless the Child",333,"live, \"Five Spot\", 1961/07/16"],["G.W.",729,"studio, 1960-04-01: 2101 Prestige (Outward Bound), alternate take 1, originally unreleased"],["Don't Blame Me",788,"live Denmark 1961, second of two takes"]],"iron-man":[["Iron Man",553,"studio, \"Iron Man\", 1963/07/01 | 1963/07/03"],["Mandrake",289,"studio, \"Iron Man\", 1963/07/01 | 1963/07/03"],["Come Sunday",389,"studio, \"Iron Man\", 1963/07/01 | 1963/07/03"],["Burning Spear",719,"studio, \"Iron Man\", originally \"Half Note Triplets\", 1963/07/03"],["Ode to C.P.",491,"studio, \"Iron Man\", 1963/07/01 | 1963/07/03"]],"playing-epistrophy":[["Epistrophy",1072,"live, 1964-06-01: De Poort van Kleef, Eindhoven, Netherlands"],["Instant Composition 5/VI/'72",120]],"page-one":[["Blue Bossa",482],["La Mesha",549],["Homestretch",255],["Recorda Me",362],["Jinrikisha",443],["Out of the Night",445]],"in-n-out":[["In 'n Out",625],["Punjab",549],["Serenity",377],["Short Story",432],["Brown's Town",385]],"our-thing":[["Teeter Totter",513],["Pedro's Time",605],["Our Thing",336],["Back Road",380],["Escapade",485]],"inner-urge":[["Inner Urge",719],["Isotope",556],["El Barrio",435],["You Know I Care",442],["Night and Day",597]],"mode-for-joe":[["A Shade of Jade",428],["Mode for Joe",481],["Black",412],["Caribbean Fire Dance",402],["Granted",440],["Free Wheelin'",399]],"tetragon":[["Invitation",377],["R.J.",336],["The Bead Game",517],["Tetragon",339],["Waltz for Zweetie",266],["First Trip",314],["I've Got You Under My Skin",299]],"straight-no-chaser":[["Straight No Chaser",882],["Days of Wine and Roses",500],["What Is This Thing Called Love",570],["If You Could See Me Now",521],["On a Clear Day (You Can See Forever)",713],["Limehouse Blues",397],["Pfrancin'",542],["Theme",133]],"power-to-the-people":[["Black Narcissus",290],["Afro-Centric",423],["Opus One-Point-Five",296],["Isotope",296],["Power to the People",524],["Lazy Afternoon",276],["Foresight and Afterthought (An Impromptu Suite in Three Movements)",452]],"in-pursuit-of-blackness":[["No Me Esqueca",425],["Invitation",453],["Shade of Jade",463],["Gazelle",451],["Mind Over Matter",702]],"black-is-the-color":[["Terra Firma",729],["Vis-A-Vis",406],["Forgone Conclusion",295],["Black Is the Color (Of My True Love's Mind)",422],["Current Events",332]],"in-japan":[["'round Midnight",755],["Out 'n' In",553],["Blue Bossa",505],["Junk Blues",886]],"multiple":[["Tress-Cun-Deo-La",637],["Bwaata",657],["Song for Sinners",386],["Turned Around",400],["Me, Among Others",425]],"the-elements":[["Fire",667],["Air",593],["Water",453],["Earth",795]],"joe-henderson-and-kikuchi-hino-in-concert":[["Sunrise in Tokyo",753],["So What",694],["Get Magic Again",1193]],"black-miracle":[["Solution",425],["My Cherie Amour",403],["Gazelle",324],["Black Miracle",574],["Immaculate Deception",252],["Old Slippers",359]],"4-5-and-6":[["Sentimental Journey",597],["Why Was I Born?",313],["Contour",298],["Confirmation",685],["When I Fall in Love",332],["Abstraction",480]],"alto-madness":[["Alto Madness",706],["Windy City",420],["The Lady Is a Tramp",408],["Easy Living",455],["Pondering",373]],"jackie-mclean-and-co":[["Flickers",416],["Help",522],["Minor Dream",466],["Beau Jack",683],["Mirage",587]],"bird-feathers":[["Solar",349],["Bird Feathers",0],["Interim",0],["Airegin",387],["Don't Worry 'Bout Me",0],["Con Alma",0]],"swing-swang-swingin":[["What's New",315],["Let's Face the Music and Dance",287],["Stablemates",344],["I Remember You",313],["I Love You",306],["I'll Take Romance",345],["116th & Lenox",360]],"mcleans-scene":[["Gone With the Wind",448],["Our Love Is Here to Stay",257],["Mean to Me",526],["McLean's Scene",619],["Old Folks",295],["Outburst",276]],"new-soil":[["Hip Strut",677],["Minor Apprehension",451],["Greasy",443],["Sweet Cakes",404],["Davis Cup",325]],"makin-the-changes":[["Bean and the Boys",510],["What's New",427],["I Never Knew",177],["I Hear a Rhapsody",305,"studio, 1957-02-15, Van Gelder Studio, Hackensack, New Jersey, USA"],["Jackie's Ghost",325],["Chasin' the Bird",394]],"capuchin-swing":[["Francisco",569],["Just for Now",450],["Don't Blame Me",261],["Condition Blue",489],["Capuchin Swing",367],["On the Lion",281]],"jackies-bag":[["Quadrangle",285],["Blues Inn",548],["Fidel",431],["Appointment in Ghana",420],["A Ballad for Doll",200],["Isle of Java",449]],"a-fickle-sonance":[["Five Will Get You Ten",424],["Subdued",351],["Sundu",294],["A Fickle Sonance",407],["Enitnerrut",345],["Lost",285]],"bluesnik":[["Bluesnik",567],["Goin’ Way Blues",390],["Drew’s Blues",349],["Cool Green",318],["Blues Function",436],["Torchin’",366]],"a-long-drink-of-the-blues":[["A Long Drink of the Blues (take 1)",138,"take 1"],["A Long Drink of the Blues (take 2)",1245,"take 2"],["Embraceable You",428],["I Cover the Waterfront",388],["These Foolish Things (Remind Me of You)",501]],"one-step-beyond":[["Saturday and Sunday",630],["Frankenstein",451],["Blue Rondo",292],["Ghost Town",879]],"let-freedom-ring":[["Melody for Melonae",800],["I’ll Keep Loving You",377],["Rene",600],["Omega",511]],"lester-young-with-the-oscar-peterson-trio-2":[["Tea for Two",452],["There Will Never Be Another You",0],["(Back Home Again in) Indiana",424],["On the Sunny Side of the Street",206]],"the-president":[["Stardust",216],["Confessin’",223],["I Can’t Give You Anything but Love",203],["These Foolish Things",207],["Lester Swings",154],["Count Every Star",182],["It All Depends on You",204],["September in the Rain",187],["Pete’s Cafe",217],["Slow Motion Blues",174]],"lester-young-with-the-oscar-peterson-trio-1":[["Ad Lib Blues",353],["I Can't Get Started",221],["Just You, Just Me",191],["Almost Like Being in Love",214]],"pres-and-sweets":[["Mean to Me",439],["Red Boy Blues",317],["Pennies from Heaven",320],["That's All",280],["One O'Clock Jump",323],["She's Funny that Way",509],["It's the Talk of the Town",342],["I Found a New Baby",351]],"le-dernier-message-de-lester-young":[["Lady Be Good",216],["Back Home Again in Indiana",167],["I Can’t Get Started With You",194],["I Didn’t Know What Time It Was",259],["Three Little Words",257],["Pennies From Heaven",199],["Tea for Two",210],["I Cover the Water Front",228],["A. B. Blues",193],["There’ll Never Be Another You",217],["Almost Like Being in Love",239],["Lullaby of Birdland",221]],"in-washington-d-c-1956-volume-one":[["A Foggy Day",328],["When You're Smiling",360],["I Can't Get Started",214],["Fast B-flat Blues",356],["D.B. Blues",463],["Tea for Two",337],["Jeepers Creepers",366]],"the-savoy-recordings":[["Circus in Rhythm (take 2)",194],["Poor Little Plaything",177],["Tush (take 1)",182],["These Foolish Things",178],["Exercise in Swing (take 3)",190],["Salute to Fats (take 1)",203],["Basie English (take 1)",180],["Blue Lester",204],["I Don't Stand a Ghost of a Chance (take 1)",209],["Indiana (take 2)",176],["Jump Lester Jump",198],["Crazy over J-Z (take 2)",168],["Ding Dong (take 2)",147],["Blues'n'Bells (take 1)",132],["June Bug",157]],"jazz-at-the-philharmonic-carnegie-hall-1949":[["The Opener",730],["Lester Leaps In",720],["Embraceable You",735],["The Closer",642]],"the-complete-lester-young":[["Just You, Just Me (alternate take)",187],["Just You, Just Me",193],["I Never Knew (alternate take)",188],["I Never Knew",192],["Afternoon of a Basie-Ite (alternate take)",190],["Afternoon of a Basie-Ite",192],["Sometimes I'm Happy (alternate take)",224],["Sometimes I'm Happy",189],["After Theatre Jump (alternate take)",290],["After Theatre Jump",286],["Six Cats and a Prince (take 1)",319],["Six Cats and a Prince (take 2)",250],["Six Cats and a Prince",253],["Lester Leaps Again",268],["Destination K. C.",233],["Destination K. C. (alternate take)",290]],"the-savoy-recordings-vol-1":[["Circus in Rhythm",178],["Circus in Rhythm",193],["Circus in Rhythm",186],["Poor Little Plaything",176],["Poor Little Plaything",178],["Tush",182],["Tush",170],["These Foolish Things",176],["Exercise in Swing",181],["Exercise in Swing",169],["Exercise in Swing",190],["Exercise in Swing",181],["Salute to Fats",202],["Salute to Fats",77],["Salute to Fats",178],["Salute to Fats",59],["Salute to Fats",177],["Basie English",179],["Basie English",176]],"the-jazz-giants":[["I Guess I'll Have to Change My Plan",575],["I Didn't Know What Time It Was",606],["Gigantic Blues",414],["This Year's Kisses",409],["You Can Depend on Me",547]],"lester-young-trio":[["Back to the Land",235],["I Cover the Waterfront (take one)",236],["I Cover the Waterfront (take two)",245],["Somebody Loves Me",235],["I've Found a New Baby",247],["The Man I Love",291],["Peg o' My Heart",246],["I Want to Be Happy",239],["Mean to Me",256],["Back to the Land",245],["I've Found a New Baby",281],["Rosetta",309],["Sweet Lorraine",295],["Blowed and Gone",282]],"in-washington-d-c-1956-volume-two":[["Lester Leaps In",334],["These Foolish Things (Remind Me of You)",206],["I'm Confessin' (That I Love You)",371],["Three Little Words",324],["Jumpi'n With Symphony Sid",325],["Almost Like Being in Love",397],["Lullabye Of Birdland",348]],"in-washington-d-c-1956-volume-three":[["Just You, Just Me",423],["Sometimes I'm Happy",353],["Indiana (Back Home Again In)",339],["Up'n Adam",392],["There Will Never Be Another You",314],["G's, If You Please",404]],"lady-be-good":[["Lady Be Good",190,"1936-11-09: Mat. C 1660-1 - Vocalion 3459"],["Boogie Woogie",196],["I Found a New Baby",159],["When You’re Smiling",174],["I Can’t Believe That You’re in Love With Me",167],["Every Tub",198],["Jumpin’ at the Woodside",178],["Way Down Yonder in New Orleans’",178],["Countless Blues",178],["Them There Eyes",178],["I Can’t Get Started With You",170],["Shorty George",168]],"sir-charles-thompson-and-his-band-starring-coleman-hawkins":[["It's the Talk of the Town",277],["Fore!",415],["Dynaflow",293],["Under the Sweetheart Tree",325],["Ready for Freddie",179]],"the-hawk-returns":[["Goin' Down Home",165],["I'll Follow My Secret Heart",187],["On My Way",193],["I'll Tell You Later",181],["What a Difference a Day Makes",195],["Last Stop",176],["Should I",192],["Flight Eleven",177],["Modern Fantasy",181],["Confessin'",182],["September Song",208],["You Can't Take That Away From Me",177]],"the-hawk-talks":[["Lucky Duck",170],["Spellbound",187],["I Can't Get Started",177],["Lonely Wine",195],["Ruby",148],["Trust in Me",186],["If I Could Be With You",195],["The Song From 'Moulin Rouge'",180],["Midnight Sun",177],["Amber",165],["Lost in a Fog",186],["Carioca",148]],"the-hawk-in-hi-fi":[["Body and Soul",300,"studio, 1956-01-20: RCA Victor G2JB-0878"],["Little Girl Blue (take 3)",184],["I Never Knew (take 5)",187],["Dinner for One Please, James (take 3)",192],["The Bean Stalks Again",205],["His Very Own Blues",183],["The Day You Came Along",250],["Have You Met Miss Jones (take 7)",186],["The Essence of You",211],["There'll Never be Another You",0],["I'm Shooting High",0],["39\"-25\"-39\"",0]],"the-genius-of-coleman-hawkins":[["I'll Never Be the Same",210],["You're Blase",217],["I Wished on the Moon",220],["How Long Has This Been Going On",236],["Like Someone in Love",237],["My Melancholy Baby",250],["Ill Wind",335],["In a Mellotone",288],["There's No You",208],["The World Is Waiting for the Sunrise",229],["Somebody Loves Me",232],["Blues for Rene",182]],"the-hawk-flies-high":[["Chant",308,"mono"],["Juicy Fruit",679,"mono"],["Think Deep",205,"mono"],["Laura",275,"mono"],["Blue Lights",345,"mono"],["Sancticity",551,"mono"]],"at-the-opera-house":[["Bean Stalkin'",478],["The Nearness of You",171],["Time on My Hands",147],["The Walker",438],["Tea for Two",360],["Blue Moon",143],["Cocktail for Two",139],["Kerry",475],["Bean Stalkin'",447],["I Can't Get Started",156],["Time on My hands",132],["The Walker",443],["Stuffy",904]],"the-high-and-mighty-hawk":[["Bird of Prey Blues",678],["My One and Only Love",445],["Vignette",271],["Ooh-Wee, Miss G.P.",238],["You've Changed",463],["Get Set",296]],"the-gilded-hawk":[["Out of the Night",178],["Autumn Leaves",168],["Stranger in Paradise",149],["My Mother's Eyes",235],["Everything Happens to Me",176],["It Had to Be You",168],["With Every Breath I Take",197],["I'm Yours",176],["I Didn't Know What Time It Was",175],["Baubles, Bangles and Beads",179],["Boulevard of Broken Dreams",154],["A Cottage for Sale",191]],"blues-groove":[["Marchin' Along",1061],["A Smooth One",359],["Blues Wail",408],["April in Paris",403],["Soul Station",467]],"soul":[["Soul Blues",598],["I Hadn't Anyone Till You",280],["Groovin'",349],["Greensleeves",198],["Sunday Mornin'",395],["Until the Real Thing Comes Along",288],["Sweetnin'",411]],"sittin-in":[["Dizzy Atmosphere",651],["Ballad Medley: I'm Thru With Love / Without a Word of Warning / Sweet Lorraine / Love Walked In / September Song",655],["The Way You Look Tonight",824],["Ballad Medley: On the Alamo / Stompin' at the Savoy / This Time the Dream’s on Me / Time After Time / Gone With the Wind",742]],"very-saxy":[["Very Saxy",499,"mono"],["Lester Leaps In",376,"mono"],["Fourmost",325,"mono"],["Foot Pattin'",534,"mono"],["Light and Lovely",595,"mono"]],"hawk-eyes":[["Hawk Eyes",619],["C'mon In",797],["Through for the Night",312],["I Never Knew",342],["La Rosita",369],["Stealin' the Bean",271]],"coleman-hawkins-encounters-ben-webster":[["Blues for Yolande",409,"mono"],["It Never Entered My Mind",350,"mono"],["Rosita",305,"mono"],["You’d Be So Nice to Come Home To",259,"mono"],["Prisoner of Love",256,"mono"],["Tangerine",323,"mono"],["Shine on Harvest Moon",289,"mono"]],"king-of-the-tenors":[["Tenderly",186],["Jive at Six",255],["Don't Get Around Much Anymore",190],["That's All",230],["Bounce Blues",276],["Pennies From Heaven",172],["Cotton Tail",204],["Danny Boy",221]],"music-for-loving":[["All Too Soon",0],["Love Is Here to Stay",0],["It Happens to Be Me",0],["My Funny Valentine",0],["You’re Mine You",0],["Do Nothin’ Till You Hear From Me",0],["Prelude to a Kiss",0],["Come Rain or Come Shine",264],["Sophisticated Lady",0],["Love’s Away",0]],"ben-webster-and-associates":[["In a Mellow Tone",1216],["De-Dar",280],["Young Bean",363],["Time After Time",275],["Budd Johnson",543]],"ben-webster-meets-oscar-peterson":[["The Touch of Your Lips",379],["When Your Lover Has Gone",239],["Bye-Bye, Blackbird",404],["How Deep Is the Ocean?",155],["In the Wee, Small Hours of the Morning",192],["Sunday",237],["This Can’t Be Love",590]],"the-soul-of-ben-webster":[["Fajista",223],["Chelsea Bridge",222],["Charlotte's Piccolo",932],["Coal Train",251],["When I Fall in Love",301],["Ev's Mad",265],["Ash",505]],"gerry-mulligan-meets-ben-webster":[["Chelsea Bridge",441,"mono"],["The Cat Walk",346,"mono"],["Sunday",445,"mono"],["Who's Got Rhythm?",460,"mono"],["Tell Me When",305,"mono"],["Go Home",601,"mono"]],"at-the-renaissance":[["Gone With the Wind",543],["Stardust",691],["Caravan",621],["Georgia on My Mind",417],["Ole Miss Blues",362],["Mop Mop",491],["What Is This Thing Called Love",524],["Renaissance Blues",424]],"bbb-and-co":[["Opening Blues",610],["Lula",462],["When Lights Are Low",282],["You Can’t Tell the Difference When the Sun Goes Down Blues",725]],"roots":[["I'd Rather Dring Muddy Water",236],["I'm Gonna Move to the Outskirts of Town",217],["Key to the Highway",175],["Did You Ever",205],["Confessin' the Blues",180],["Nobody Knows You When You're Down and Out",152],["Your Red Wagon",313],["Rain Is Such a Lonesome Sound",181],["Cherry Red",196],["It's a Low Down Dirty Shame",183],["Just a Dream",180],["Please, Mr. Webster",212]],"soulmates":[["Too Late Now",386],["Soulmates",392],["Come Sunday",310],["The Governor",193],["Frog Legs",329],["Trav'lin' Light",368],["Like Someone in Love",225],["Evol Deklaw Ni",320]],"more-theme-from-mondo-cane":[["More (Theme From Mondo Cane)",150],["Hobo Flats",275],["This Is All I Ask",130],["Gravy Waltz",235],["Sid's Mark",310],["The Good Life",140],["Antony and Cleopatra Theme",245],["Meditation",205],["The Lights Across the River",180],["Blues Fr'ell",230]],"see-you-at-the-fair":[["See You at the Fair",375],["Over the Rainbow",283],["Our Love Is Here to Stay",169],["In a Mellow Tone",268],["Lullaby of Jazzland",185],["Stardust",147],["Fall of Love",167],["While We're Dancing",170],["Someone to Watch Over Me",269]],"big-ben-time":[["Just A-Sittin' and A-Rockin'",241],["Exactly Like You",223],["How Deep Is the Ocean?",253],["My One and Only Love",281],["Honeysuckle Rose",210],["The Jeep Is Jumpin'",198],["Where or When",226],["Wrap Your Troubles in Dreams",298],["Solitude",244],["You Forgot to Remember",256]],"ben-webster-meets-don-byas":[["Blues for Dottie Mae",430],["Lullaby to Dottie Mae",352],["Sunday",374],["Perdido",353],["When Ash Meets Harry",186],["Caravan",547]],"for-the-guvnor":[["I Got It Bad and That Ain't Good",378],["Drop Me Off in Harlem",374],["One for the Guv'nor",380],["Prelude to a Kiss",442],["In a Sentimental Mood",407],["Rockin' in Rhythm",325]],"split-kick":[["Split Kick",193],["It Might as Well Be Spring",0],["The Best Thing for You",0],["You Go to My Head",0],["Fools Rush In",0],["On the Alamo",166],["'s Wonderful",0],["Out of No Where",0]],"stan-getz-at-the-shrine":[["Flamingo",485,"live, 1954-11-08"],["Lover Man",281,"live, 1954-11-08"],["Pernod",388,"live, 1954-11-08"],["Tasty Pudding",488,"live, 1954-11-08"],["I'll Remember April",448,"live, 1954-11-08"],["Polka Dots and Moonbeams",226,"live, 1954-11-08"],["Open Country",331,"live, 1954-11-08"],["It Don't Mean a Thing (If It Ain't Got That Swing)",373,"live, 1954-11-08"],["We'll Be Together Again",525],["Feather Merchant",495]],"west-coast-jazz":[["East of the Sun (West of the Moon)",381],["Four",456],["Suddenly It's Spring",420],["Night in Tunisia",373],["Summertime",366],["Shine",545]],"moonlight-in-vermont":[["Moonlight in Vermont",196],["Tabu",162],["Tenderly",207],["Cavu",135],["A Ghost of a Chance",190],["Jaguar",153],["Stars Fell on Alabama",186],["Where or When",148],["I'll Be Around",169],["Cherokee",172],["Yesterdays",173],["Vilia",163]],"the-brothers":[["Five Brothers",192],["Battle of the Saxes",230],["Four and One Moore",225],["Battleground",195],["The Red Door",270],["Zootcase",255],["Tangerine",260],["Morning Fun",255]],"in-stockholm":[["Indiana",293],["Without a Song",280],["I Don't Stand a Ghost of a Chance With You",351],["I Can't Believe That You're in Love With Me",320],["Everything Happens to Me",430],["Over the Rainbow",325],["Get Happy",312],["Jeepers Creepers",299]],"stan-getz-and-the-oscar-peterson-trio":[["I Want to Be Happy",455],["Pennies From Heaven",313],["Ballad Medley: Bewitched, Bothered, and Bewildered / I Don't Know Why I Just Do / How Long Has This Been Going On / I Can't Get Started / Polka Dots and Moonbeams",609],["I'm Glad There Is You",277],["Tour’s End",294],["I Was Doing All Right",246],["Bronx Blues",330]],"stan-getz-and-j-j-johnson-at-the-opera-house":[["Billie's Bounce",478,"mono - live, 1957-10-25: Shrine Auditorium, Los Angeles, California, USA"],["My Funny Valentine",508,"mono - live, 1957-10-25: Shrine Auditorium, Los Angeles, California, USA"],["Crazy Rhythm",468,"mono - live, 1957-10-25: Shrine Auditorium, Los Angeles, California, USA"],["Yesterdays",223,"mono - live, 1957-10-25: Shrine Auditorium, Los Angeles, California, USA"],["It Never Entered My Mind",233,"mono - live, 1957-10-25: Shrine Auditorium, Los Angeles, California, USA"],["Blues in the Closet",378,"mono - live, 1957-10-25: Shrine Auditorium, Los Angeles, California, USA"]],"getz-meets-mulligan-in-hi-fi":[["Let's Fall in Love",390],["Anything Goes",219],["Too Close for Comfort",419],["That Old Feeling",360],["This Can't Be Love",529],["Ballad",346],["Scrapple From the Apple",490],["I Didn't Know What Time It Was",539]],"getz-tjader-sextet":[["I've Grown Accustomed to Her Face",239],["For All We Know",345],["Ginza",558],["Crow's Nest",502],["Liz Anne",227],["Big Bear",273],["My Buddy",318]],"stan-getz-quartets":[["There’s a Small Hotel",173],["I’ve Got You Under My Skin",196],["What’s New",200],["Too Marvelous for Words",174],["You Stepped Out of a Dream",170,"1950-04-14, mx. JRC-75-C"],["My Old Flame",161,"1950-04-14: New York, NY, USA"],["Long Island Sound",176],["Indian Summer",167],["Mar-cia",160],["Crazy Chords",217],["The Lady in Red",192,"1950-04-14: New York, NY, USA"],["Wrap Your Troubles in Dreams",184]],"cool-velvet":[["The Thrill Is Gone",303],["It Never Entered My Mind",246],["Early Autumn",285],["When I Go, I Go All the Way",240],["A New Town Is a Blue Town",162],["'Round Midnight",186],["Born to Be Blue",233],["Whisper Not",304],["Good-Bye",266],["Nature Boy",179]],"recorded-fall-1961":[["Minuet Circa '61",638],["Who Could Care?",286],["Nice Work If You Can Get It",358],["Thump, Thump, Thump",412],["A Nightingale Sang in Berkeley Square",419],["Love Jumped Out",466]],"focus":[["I'm Late, I'm Late",492],["Her",374],["Pan",239],["I Remember When",305],["Night Rider",239],["Once Upon a Time",289],["A Summer Afternoon",360]],"big-band-bossa-nova":[["Manhã de Carnaval",350],["Balanço no samba",182],["Melancólico",285],["Entre amigos",181],["Chega de saudade",253],["Noite triste",299],["Samba de uma nota só",209],["Bim bom",271]],"art-pepper-meets-the-rhythm-section":[["You'd Be So Nice To Come Home To",325,"mono"],["Red Pepper Blues",216,"mono"],["Imagination",339,"mono"],["Waltz Me Blues",175,"mono"],["Straight Life",238,"mono"],["Jazz Me Blues",272,"mono"],["Tin Tin Deo",462,"mono"],["Star Eyes",312,"mono"],["Birks Works",255,"mono"]],"the-return-of-art-pepper":[["Pepper Returns",266],["Broadway",300],["You Go to My Head",258],["Angel Wings",283],["Funny Blues",278],["Five More",282],["Minority",259],["Patricia",218],["Mambo De La Pinta",256],["Walkin' Out Blues",356]],"surf-ride":[["Tickle Toe",175,"mono"],["Chili Pepper",180,"mono"],["Susie the Poodle",194,"mono"],["Brown Gold",146,"mono"],["Holiday Flight",192,"mono"],["Surf Ride",174,"mono"],["Straight Life",172,"mono"],["Cinnamon",191,"mono"],["Thyme Time",210,"mono"],["The Way You Look Tonight",228,"mono"],["Nutmeg",195,"mono"],["Art’s Oregano",187,"mono"]],"mucho-calor":[["Mucho Calor",415],["Autumn Leaves",188],["Mambo De La Pinta",330],["I'll Remember April",143],["Vaya Hombre Vaya",204],["I Love You",349],["Mambo Jumbo",230],["Old Devil Moon",327],["Pernod",239],["That Old Black Magic",263]],"two-altos":[["Deep Purple",240],["Watkins Production",575],["Everything Happens to Me",189],["Redd’s Head",549],["These Foolish Things",162],["What’s New",206]],"art-pepper-eleven":[["Move",208],["Groovin’ High",207],["Opus de Funk",195],["’Round Midnight",215],["Four Brothers",181],["Shaw ’Nuff",181],["Bernie’s Tune",167],["Walkin’ Shoes",213],["Anthropology",200],["Airegin",182],["Walkin’",319],["Donna Lee",204]],"gettin-together":[["Whims of Chambers",417],["Bijou the Poodle",348],["Why Are We Afraid?",217],["Softly, as in a Morning Sunrise",416],["Rhythm-a-ning",435],["Diane",299],["Gettin’ Together",470]],"intensity":[["I Can't Believe That You're in Love With Me",266],["I Love You",327],["Come Rain or Come Shine",288],["Long Ago (and Far Away)",264],["Gone With the Wind",352],["I Wished on the Moon",299],["Too Close for Comfort",407]],"the-trip":[["The Trip",535],["A Song for Richard",377],["Sweet Love of Mine",394],["Junior Cat",466],["The Summer Knows",429],["Red Car",345]],"so-in-love":[["Straight No Chaser",386],["Blues for Blanche",410],["So in Love",702],["Diane",737],["Stardust",633]],"winter-moon":[["Our Song",329],["Here's That Rainy Day",318],["That's Love",290],["Winter Moon",330],["When The Sun Comes Out",347],["Blues In The Night",419],["The Prisoner (Love Theme From \"The Eyes Of Laura Mars\")",405]],"omega-alpha":[["Surf Ride",280],["Body And Soul",261],["Too Close For Comfort",369],["Summertime",392],["Fascinatin' Rhythm",253],["Begin The Beguine",441],["Webb City",298]],"high-jingo":[["S'Wonderful",408],["Whims of Chambers",417],["A Minor Blues in F",472],["This Can't Be Love",0],["The Shadow of Your Smile",341],["Aniversary Song",401],["Cherokee",284]],"darn-that-dream":[["Section-8 Blues",383],["Someday My Prince Will Come",426],["Sweet Lorraine",249],["Mode for Joe",495],["Darn That Dream",341],["Who Can I Turn To",321]],"tete-a-tete":[["Over the Rainbow",411],["Tête-à-tête",273],["Darn That Dream",259],["Body and Soul",321],["The Way You Look Tonight",410],["'Round Midnight",343],["You Go to My Head",375]],"jazz-at-storyville":[["Over the Rainbow",305],["You Go to My Head",475],["Give a Little Whistle",160],["Lady Be Good",249],["Tea for Two",411]],"jazz-at-the-blackhawk":[["Jeepers Creepers",444],["On a Little Street in Singapore",161],["Trolley Song (Rehearsal)",135],["The Trolley Song",203],["I May Be Wrong",172],["Blue Moon",496],["My Heart Stood Still",205],["Let's Fall in Love",441]],"first-place-again":[["I Get a Kick Out of You",520],["For All We Know",334],["Two Degrees East, Three Degrees West",449],["Greensleeves",126],["You Go to My Head",389],["East of the Sun (And West of the Moon)",346],["Time After Time",370]],"desmond-blue":[["My Funny Valentine",233],["Desmond Blue",222],["Then I’ll Be Tired of You",248],["I’ve Got You Under My Skin",281],["Late Lament",251],["I Should Care",232],["Like Someone in Love",253],["Ill Wind",232],["Body and Soul",291]],"two-of-a-mind":[["All the Things You Are",348,"mono"],["Stardust",498,"mono"],["Two of a Mind",344,"mono"],["Blight of the Fumble Bee",390,"mono"],["The Way You Look Tonight",437,"mono"],["Out of Nowhere",400,"mono"]],"take-ten":[["Take Ten",191],["El Prince",208],["Alone Together",416],["Embarcadero",244],["Theme From \"Black Orpheus\"",256],["Nancy",368],["Samba de Orfeu",266],["The One I Love (Belongs to Somebody Else)",337]],"glad-to-be-unhappy":[["Glad to Be Unhappy",334],["Poor Butterfly",439],["Stranger in Town",386],["A Taste of Honey",272],["Any Other Time",326],["Hi-Lili, Hi-Lo",284],["Angel Eyes",376]],"easy-living":[["When Joanna Loved Me",346],["That Old Feeling",351],["Polka Dots and Moonbeams",353],["Polka Dots and Moonbeams (alternate take)",373],["Here’s That Rainy Day",349],["Easy Living",430],["I’ve Grown Accustomed to Her Face",261],["Bewitched",389],["Bewitched (alternate take)",470],["Blues for Fun",388],["All Through the Night",394]],"summertime":[["Samba With Some Barbecue",271],["Olividar",338],["Ob-La-Di, Ob-La-Da",139],["Emily",289],["Someday My Prince Will Come",191],["Autumn Leaves",184],["Where Is Love?",336],["Lady in Cement",191],["North by Northwest",274],["Summertime",237]],"bridge-over-troubled-water":[["El condor pasa",185],["So Long, Frank Lloyd Wright",207],["The 59th Street Bridge Song (Feelin' Groovy)",311],["Mrs. Robinson",163],["Old Friends",235],["America",239],["For Emily, Whenever I May Find Her",243],["Scarborough Fair / Canticle",263],["Cecilia",134],["Bridge Over Troubled Water",204]],"from-the-hot-afternoon":[["Outubro (October)",181],["Gira Girou (Round 'n' Round)",276],["Faithful Brother",189],["To Say Goodbye",240],["From the Hot Afternoon",204],["Circles",227],["Martha & Romao",185],["Catavento",166],["Canto Latino",266],["Crystall Illusions",246]],"skylark":[["Take Ten",366],["Romance de Amor",582],["Was a Sunny Day",285],["Music for a While",404],["Skylark",315]],"pure-desmond":[["Squeeze Me",273],["I'm Old Fashioned",293],["Nuages",263],["Why Shouldn't I",218],["Everything I Love",222],["Warm Valley",270],["Till the Clouds Roll By",249],["Mean to Me",310]],"1975-the-duets":[["Alice in Wonderland",244],["These Foolish Things",310],["Blue Dove",275],["Stardust",285],["Koto Song",357],["Balcony Rock",137],["Summer Song",199],["You Go to My Head",452]],"paul-desmond":[["Too Marvelous For Words",398],["Audrey",566],["Line For Lyons",442],["When Sunny Gets Blue",696],["Darn That Dream",643]],"at-newport":[["Stompin' at the Savoy",220],["Airmail Special",227],["Basin Street Blues",307],["I Got Rhythm",260],["Sweet Georgia Brown",360],["My Funny Valentine",290],["Utter Chaos",275]],"mulligan-meets-monk":[["’Round Midnight",509],["Rhythm-a-ning",320],["Sweet and Lovely",437],["Decidedly",354],["Straight, No Chaser",420],["I Mean You",413]],"a-profile-of-gerry-mulligan":[["Makin’ Whoopee",237],["Demanton",333],["Duke Ellington Medley: Moon Mist / In a Sentimental Mood",263],["Westward Walk",260],["La plus que lente",203],["Blues",500]],"reunion-with-chet-baker-and-the-gerry-mulligan-quartet":[["Reunion",243,"mono"],["When Your Lover Has Gone",306,"mono"],["Stardust",281,"mono"],["My Heart Belongs To Daddy",252,"mono"],["Jersey Bounce",264,"mono"],["Surrey With The Fringe On Top",279,"mono"],["Travelin' Light",220,"mono"],["Ornithology",309,"mono"]],"the-jazz-combo-from-i-want-to-live":[["Black Nightgown",0,"stereo"],["Theme From \"I Want to Live\"",0,"stereo"],["Night Watch",0,"stereo"],["Frisco Club",0,"stereo"],["Barbara's Theme",0,"stereo"],["Life's a Funny Thing",0,"stereo"]],"the-concert-jazz-band":[["Sweet and Slow",320,"mono"],["Bweebida Bobbida",348,"mono"],["Manoir Des Mes Reves (Django's Castle)",232,"mono"],["You Took Advantage of Me",279,"mono"],["Out of This World",232,"mono"],["My Funny Valentine",304,"mono"],["Broadway",321,"mono"],["I'm Gonna Go Fishin'",350,"mono"]],"gerry-mulligan-and-annie-ross":[["Give Me the Simple Life",219],["This Is Always",263],["It Don’t Mean a Thing",103],["I’ve Grown Accustomed to Your Face",183],["I Feel Pretty",217],["Let There Be Love",227],["All of You",142],["Between the Devil and the Deep Blue Sea",221]],"night-lights":[["Night Lights",290],["Morning of the Carnival From \" Black Orpheus \"",324],["Wee Small Hours",334],["Prelude in E Minor",252],["Festive Minor",404],["Tell Me When",244]],"jeru":[["Capricious",344,"stereo"],["Here I’ll Stay",297,"stereo"],["Inside Impromptu",330,"stereo"],["You’ve Come Home",339,"stereo"],["Get Out of Town",260,"stereo"],["Blue Boy",274,"stereo"],["Lonely Town",334,"stereo"]],"63-the-concert-jazz-band":[["Little Rock Getaway",192],["Ballad",261],["Big City Life",329],["Big City Blues",348,"live, 1962-12-18: Webster Hall, New York City, NY, USA"],["My Kinda Love",239],["Pretty Little Gypsy",222],["Bridgehampton South",271],["Bridgehampton Strut",241]],"butterfly-with-hiccups":[["Butterfly With Hiccups",196],["You'd Be So Nice to Come Home To",303],["Theme for Jobim",223],["Old Devil Moon",275],["The Ant Hill",444],["Blues for Lynda",180],["Line for Lyons",265],["Crazy Day",255]],"blues-roots":[["Limehouse Blues",282],["Journey",530],["Cross Ties",658],["Broke Blues",294],["Things Ain't What They Used to Be",434],["Movin' Out",329],["Blues Roots",402]],"the-age-of-steam":[["One to Ten in Ohio",253],["K-4 Pacific",303],["Grand Tour",258],["Over the Hill and Out of the Woods",520],["Country Beaver",186],["A Weed in Disneyland",253],["Golden Notebooks",252],["Maytag",257]],"summit-reunion-cumbre":[["20 Years Ago",386],["Close Your Eyes and Listen",273],["Years of Solitude",248],["Deus Xango",226],["20 Years After",251],["Aire de Buenos Aires",276],["Reminiscence",390],["Summit",216]],"carnegie-hall-concert":[["Line For Lyons",494],["For An Unfinished Woman",529],["My Funny Valentine",520],["Song For Strayhorn",567],["It's Sandy At The Beach",549],["Bernie's Tune",473],["K-4 Pacific",702],["There Will Never Be Another You",414]],"modern-jazz-trombones-volume-two":[["Green Junction",0],["Flowing River",0],["Whirl-A-Licks",0],["Bennie's Pennies",0],["Afternoon in Paris",183,"take 2"],["Elora",187,"take 1"],["Blue Mode",0],["Tea Pot",0]],"favorites-volume-1":[["Nice Work If You Can Get It",162],["Our Very Own",190],["There'll Never Be Another You",155],["Later",181],["Ain't Misbehavin'",183],["After You're Gone",150],["Stairway to the Stars",199],["Blazin'",205]],"the-battle-of-birdland":[["Marchin'",533],["S.O.S.",481],["Jaws",607],["I Can't Get Started",449]],"sonny-stitt-bud-powell-j-j-johnson":[["All God's Children Got Rhythm",180,"1949-12-11, mx. JRC-1000-A"],["Sonnyside",143,"1949-12-11, mx. JRC-1001"],["Bud's Blues",156,"1949-12-11, mx. JRC-1002-B"],["Sunset",229,"1949-12-11, mx. JRC-1003-A"],["Fine and Dandy (take 1)",164],["Fine and Dandy (take 2)",162],["Strike Up the Band",208],["I Want to Be Happy",194,"1950-01-26, mx. JRC-1005-B"],["Taking a Chance on Love",155,"1950-01-26, mx. JRC-1006-D"],["Afternoon in Paris",183,"take 2"],["Elora",187,"take 1"],["Teapot",184,"take 2"],["Blue Mode (take 1)",227,"take 1"],["Blue Mode (take 2)",170,"take 2"]],"new-york-jazz":[["Norman's Blues",163],["I Know That You Know",270],["If I Had You",380],["Alone Together",295],["Twelfth Street Rag",214],["Down Home Blues",314],["Sonny's Tune",334],["Stars Fell on Alabama",253],["Body and Soul",272],["Between the Devil and the Deep Blue Sea",278]],"kaleidoscope":[["Stitt's It",156],["Cool Mambo",160],["Blue Mambo",146],["Sonny Sounds",150],["Ain't Misbehaving",184],["Later",182],["P.S., I Love You",183],["This Can't Be Love",168],["Imagination",207],["Cherokee",154],["Can't We Be Friends",162],["Liza",168]],"the-oscar-peterson-trio-at-newport":[["Will You Still Be Mine",300],["Joy Spring",454],["Gal in Calico",375],["52nd Street Theme",264],["[Jo Jones introduction]",100],["Monitor Blues",433],["Willow Weep for Me",195],["Autumn in New York",167],["Roy's Son",541]],"only-the-blues":[["The String",605],["Cleveland Blues",724],["B.W. Blues",697],["Blues for Bags",642]],"sonny-side-up":[["On the Sunny Side of the Street",342],["The Eternal Triangle",853],["After Hours",741],["I Know That You Know",327]],"sonny-stitt-plays-jimmy-giuffre-arrangements":[["New York Blues",238],["Giuff",178],["Laura",290],["Sonny Boy",238],["Down Country",419],["Singin' In The Rain",268],["Uptown",323],["Downtown",279],["I Let A Song Go Out Of My Heart",205],["Two For Timbucktu",203]],"blows-the-blues":[["Blue Devil Blues",268],["Home Free Blues",263],["Blue Prelude",187],["Frankie and Johnny",331],["Birth of the Blues",357],["A Blues Offering",246],["Hymnal Blues",370],["Morning After Blues",184]],"boss-tenors-in-orbit":[["Long Ago and Far Away",379],["Walkin'",324],["Why Was I Born?",504],["John Brown's Body",445],["Bye-Bye, Blackbird",598]],"boss-tenors-straight-ahead-from-chicago-august-1961":[["There Is No Greater Love",390],["The One Before This",432],["Autumn Leaves",392],["Blues Up and Down",528],["Counter Clockwise",578]],"stitt-meets-brother-jack":[["All of Me",291],["Pam Ain't Blue",274],["Time After Time",279],["Ringin' In",320],["'Nother Fu'Ther",384],["When Sonny Gets Blue",403],["Thirty-Three, Ninety-Six",363]],"rearin-back":[["Rearin' Back",315],["We",244],["Little Girl Blue",214],["Cut Plug",253],["Queen",420],["Carpsie's Groove",370],["Bunny R.",374]],"introducing-johnny-griffin":[["Mil Dew",236],["Chicago Calling",339],["These Foolish Things",312],["The Boy Next Door",296],["Nice and Easy",261],["It's Alright With Me",302],["Lover Man",475]],"a-blowin-session":[["The Way You Look Tonight",580],["Ball Bearing",490],["All the Things You Are",614],["Smoke Stack",613]],"branching-out":[["Sister Caroline",349],["Well You Needn't",505],["Don't Get Around Much Anymore",276],["I've Got Plenty of Nothin'",302],["Branching Out",408],["I Never Knew I Could Love Anybody",284],["Warm Blue Stream",264]],"johnny-griffin-sextet":[["Stix' Trix",462],["What's New?",471],["Woody 'N You",372],["Johnny G.G.",583],["Catharsis",598]],"the-congregation":[["The Congregation",407],["Latin Quarter",388],["I'm Glad There Is You",311],["Main Spring",394],["It's You or No One",292]],"the-little-giant":[["Olive Refractions",259],["The Message",444],["Lonely One",250],["63rd Street Theme",454],["Playmates",260],["Venus and the Moon",389]],"the-first-set-recorded-live-at-mintons":[["Billie's Bounce",523],["Epistrophy",436],["Well, You Needn't",537],["I'll Remember April",578]],"the-tenor-scene":[["Light and Lovely",720],["Straight, No Chaser",609],["Woody 'n' You",458],["Bingo Domingo",278],["I'll Remember April",577]],"thelonious-in-action":[["Light Blue",315,"live, 1958-08-07: Five Spot, New York, NY, USA"],["Coming on the Hudson",325,"live, 1958-08-07: Five Spot, New York, NY, USA"],["Rhythm-a-ning",566,"live, 1958-08-07: Five Spot, New York, NY, USA"],["Epistrophy (theme)",64,"live, 1958-08-07: Five Spot, New York, NY, USA"],["Blue Monk",512,"live, 1958-08-07: Five Spot, New York, NY, USA"],["Evidence",530,"live, 1958-08-07: Five Spot, New York, NY, USA"],["Epistrophy (theme)",65,"live, 1958-08-07: Five Spot, New York, NY, USA"]],"glidin-along":[["African Dream",345],["Sweet Sucker",481],["Glidin' Along",308],["Green's Scene",505],["Milkshake",238],["Stardust",253],["Expubidence",239]],"the-kerry-dancers":[["The Kerry Dancers",284],["Black Is the Color of My True Love's Hair",375],["Green Grow the Rushes",279],["The Londonderry Air",296],["25 1/2 Daze",283],["Oh, Now I See",312],["Hush-a-bye",296],["Ballad for Monsieur",215]],"soul-groove":[["Oh Gee!",0],["Here",0],["At Sundown",0],["The Swingers Get the Blues Too",0],["Twist City",0],["Poor Butterfly",0],["Mood for Cryin'",0],["Renee",0]],"lady-heavy-bottoms-waltz":[["Foot Patting",371],["Please Send Me Someone to Love",327],["The Turk's Bolereo",196],["Deep Eight",322],["A Handfull of Soul",252],["The JAMF's Are Coming",400],["Lady Heavy Bottom's Waltz",288]],"doldinger-jubilee-concert":[["Handmade",368,"live"],["Freedom Jazz Dance",366,"live"],["Schirokko",590,"live"],["Rockport",564,"live"],["Rock Me Baby",290,"live"],["Lemuria's Dance",435,"live"]],"doldinger-jubilee-75":[["Compared to What",304],["Albatros Song",467],["Abracadabra",472],["Jadoo",304],["I Just Want to Make Love to You",377],["Angel Wings",534]],"the-first-recordings":[["I’ll Remember April",1055],["No Moe (a.k.a. Rollins’ Tune)",440],["Tune Up!",348],["Free",582]],"the-first-recordings-volume-2":[["Softly as in a Morning Sunrise",501],["I Didn’t Know What Time It Was",466],["Moanin’",616],["Good Bait",407]],"witches-and-devils":[["Spirits",396],["Witches and Devils",733],["Holy, Holy",676],["Saints",373]],"my-name-is-albert-ayler":[["[introduction by Albert Ayler]",80],["Bye, Bye, Blackbird",450],["Billie’s Bounce",365],["Summertime",540],["On Green Dolphin Street",560],["C.T.",740]],"spirits-rejoice":[["Spirits Rejoice",691],["Holy Family",130],["D.C.",475],["Angels",324],["Prophet",325]],"bells":[["Bells",1250]],"the-dedication-series-volume-vii-the-village-concerts":[["Light in Darkness",656,"live, 1967-02-26: Village Theatre, New York, NY, USA"],["Heavenly Home",530,"live, 1967-02-26: Village Theatre, New York, NY, USA"],["Spiritual Rebirth",250],["Infinite Spirit",393,"live, 1967-02-26: Village Theatre, New York, NY, USA"],["Omega Is the Alpha",630],["Spirits Rejoice",979,"live, 1966-12-18: Village Vanguard, Greenwich Village, NY, USA"],["Divine Peacemaker",748],["Angels",585]],"in-greenwich-village":[["For John Coltrane",818,"live, 1967-02-26: Village Theatre, New York, NY, USA"],["Change Has Come",385,"live, 1967-02-26: Village Theatre, New York, NY, USA"],["Truth Is Marchin' In",758,"live, 1966-12-18: Village Vanguard, Greenwich Village, NY, USA"],["Our Prayer",283,"live, 1966-12-18: Village Vanguard, Greenwich Village, NY, USA"]],"love-cry":[["Love Cry",237],["Ghosts",169],["Omega",197],["Dancing Flowers",142],["Bells",190],["Love Flower",212],["Zion Hill",368],["Universal Indians",586]],"the-last-album":[["Untitled Duet",272],["Again Comes the Rising of the Sun",412],["All Love",539],["Toiling",305],["Desert Blood",357],["Birth of Mirth",320],["Water Music",368]],"new-grass":[["Message From Albert/New Grass",235],["New Generation",310],["Sun Watcher",450],["New Ghosts",252],["Heart Love",334],["Everybody’s Movin’",224],["Free at Last",188]],"nuits-de-la-fondation-maeght-volume-2":[["Truth Is Marching In",495],["Universal Message",505],["Spiritual Reunion",484],["Music Is the Healing Force of the Universe",604]],"nuits-de-la-fondation-maeght-volume-1":[["In Heart Only",308],["Spirits",906],["Holy Family",686],["Spirits Rejoice",446]],"music-is-the-healing-force-of-the-universe":[["Music Is the Healing Force of the Universe",520],["Masonic Inborn, Part 1",728],["A Man Is Like a Tree",274],["Oh! Love of Life",228],["Island Harvest",295],["Drudgery",488]],"swing-low-sweet-spiritual":[["Going Home",263],["Old Man River (take 2)",329],["Nobody Knows the Trouble I’ve Seen",289],["When the Saints Go Marching In",269],["Swing Low Sweet Spiritual",270],["Deep River",255],["Old Man River (take 1)",239]],"four-for-trane":[["Syeeda's Song Flute",510],["Mr. Syms",461],["Cousin Mary",434],["Naima",430],["Rufus (Swung, His Face at Last to the Wind, Then His Neck Snapped)",385]],"bill-dixon-7-tette":[["Section I Letters A, B, C, D",90],["Section II Letter E",47],["Section III Letter F",557],["Section IV Letter G",47],["Section V Letter H Played Three Times",109],["Coda",29],["The 12th December",193],["Alternate Take Section III, \"F\" From Winter Song 1964",438],["Alternate Take Section III, \"F\" From Winter Song 1964i",578],["Where Poppies Bloom (Where Poppies Blow)",464],["Like a Blessed Baby Lamb",564],["Consequences",295]],"fire-music":[["Hambone",751],["Los Olvidados",537],["Malcolm, Malcolm - Semper Malcolm",290],["Prelude to a Kiss",291],["The Girl From Ipanema",513]],"new-thing-at-newport":[["Introduction to John Coltrane's Set",69],["One Down, One Up",748,"live, 1965-07-02: Newport Jazz Festival, Newport, USA"],["Rufus (Swung His Face at Last to the Wind, Then His Neck Snapped)",298],["Le matin des noire",459],["Scag",184],["Call Me by My Rightful Name",379]],"rufus":[["Rufus (Swung, His Face at Last to the Wind, Then His Neck Snapped)",674],["Nettus",752],["Hoppin’",425],["For Helved",732],["Funeral",303]],"on-this-night":[["The Mac Man",450],["In a Sentimental Mood",199],["Gingerbread, Gingerbread Boy",615],["On This Night (If That Great Day Would Come)",596],["The Original Mr. Sonny Boy Williamson",360],["The Pickaninny (Picked Clean-No More-Or Can You Back Back Doodlebug)",440]],"mama-too-tight":[["A Portrait of Robert Thompson (As a Young Man)",1138],["Mama Too Tight",326],["Theme for Ernie",202],["Basheer",638]],"the-magic-of-ju-ju":[["The Magic of Ju-Ju",1114],["You’re What This Day Is All About",107],["Shazam!",283],["Sorry ’Bout That",608]],"live-in-san-francisco":[["Keep Your Heart Right",78],["The Lady Sings the Blues",452],["Sylvia",337],["The Wedding",177],["Wherever June Bugs Go",626],["In a Sentimental Mood",378]],"the-way-ahead":[["Damn If I Know (The Stroller)",376],["Frankenstein",831],["Fiesta",595],["Sophisticated Lady",428]],"blase":[["My Angel",638],["Blasé",652],["There Is a Balm in Gilead",375],["Sophisticated Lady",327],["Touareg",575]],"yasmina-a-black-woman":[["Yasmina",1200],["Sonny’s Back",860],["Body and Soul",360]],"poem-for-malcolm":[["Mamarose / Poem for Malcolm",793],["Rain Forest / Oleo",1161]],"three-for-a-quarter-one-for-a-dime":[["Three for a Quarter",1047],["One for a Dime",926]],"pitchin-can":[["Uhuru (Dawn of Freedom) Part 1",1098],["Uhuru (Dawn of Freedom) Part 2",643],["Pitchin' Can",455]],"before-dawn":[["Passion",247],["Love Is Eternal",395],["Pike's Peak",334],["Open Strings",379],["Before Dawn",331],["Twenty-Five Minute Blues",332],["Chang, Chang, Chang",181],["Constellation",287]],"jazz-mood":[["Metaphor",488],["Yusef's Mood",515],["The Beginning",252],["Morning",638],["Blues in Space",427]],"jazz-for-the-thinker":[["Happyology",675],["O’ Blues",547],["Midday",471],["Polarity",423],["Space",353]],"prayer-to-the-east":[["Prayer to the East",499],["A Night in Tunisia",595],["Lover Man",397],["Endura",790],["Love Dance",406]],"the-three-faces-of-yusef-lateef":[["Goin’ Home",305,"stereo"],["I’m Just a Lucky So and So",279,"stereo"],["Quarantine",423,"stereo"],["From Within",255,"stereo"],["Salt Water Blues",410,"stereo"],["Lateef Minor 7th",301,"stereo"],["Adoration",274,"stereo"],["Ma — He’s Makin’ Eyes at Me",296,"stereo"]],"cry-tender":[["Sea Breeze",192,"mono"],["Dopolous",198,"mono"],["Cry! — Tender",361,"mono"],["Butter’s Blues",345,"mono"],["Yesterdays",264,"mono"],["The Snow Is Green",193,"mono"],["If You Could See Me Now",289,"mono"],["Ecaps",390,"mono"]],"soulnik":[["One Guy",377],["I’m Confessin’",407],["Soulnik",344],["Andre’s Bag",418],["I Remember You",335],["Imagination",370]],"the-centaur-and-the-phoenix":[["Revelation",353,"stereo"],["Apathy",320,"stereo"],["Ev’ry Day (I Fall in Love)",415,"stereo"],["The Centaur and the Phoenix",333,"stereo"],["Iqbal",288,"stereo"],["Summer Song",322,"stereo"],["The Philanthropist",236,"stereo"]],"grantstand":[["Grantstand",544],["My Funny Valentine",546],["Blues in Maude's Flat",902],["Old Folks",251]],"cry-tender-2":[["Sea Breeze",192,"stereo"],["Dopolous",198,"stereo"],["Cry! — Tender",361,"stereo"],["Butter’s Blues",345,"stereo"],["Yesterdays",264,"stereo"],["The Snow Is Green",193,"stereo"],["If You Could See Me Now",289,"stereo"],["Ecaps",390,"stereo"],["outside blues",192],["soul blues",206],["Blue rocky",267],["Dexterity",366],["Trudy's delight",256],["Introlude",251],["Train stop",245],["Big foot",227],["Love is eternal",390]],"eastern-sounds":[["The Plum Blossom",303],["Blues for the Orient",340],["Ching Miau",199],["Don’t Blame Me",297],["Love Theme From “Spartacus”",255],["Snafu",342],["Purple Flower",272],["Love Theme From “The Robe”",242],["Three Faces of Balal",143]],"lost-in-sound":[["Outside Blues",192],["Soul Blues",206],["Blue Rocky",267],["Dexterity",366],["Trudy's Delight",256],["Introlude",251],["Train Stop",245],["Big Foot",226]],"the-cannonball-adderley-sextet-in-new-york":[["Introduction",116],["Gemini",696],["Planet Earth",474],["Dizzy’s Business",419],["Syn-Anthesia",420],["Scotch and Water",352],["Cannon’s Theme",195]],"into-something":[["Rasheed",0,"mono"],["When You’re Smiling",0,"mono"],["Water Pistol",0,"mono"],["You’ve Changed",0,"mono"],["I’ll Remember April",0,"mono"],["Koko’s Tune",0,"mono"],["P Bouk",0,"mono"]],"jazz-workshop-revisited-recorded-live-in-san-francisco":[["Openning Comment or Two by Cannonball…",52,"mono"],["Primitivo",553,"mono"],["Jessica’s Birthday",391,"mono"],["Marney",415,"mono"],["Another Few Words…",26,"mono"],["The Jive Samba",662,"mono"],["Lillie",284,"mono"],["Mellow Buno",352,"mono"],["Time to Go Now… Really!",45,"mono"]],"triple-threat":[["Roland’s Theme",172],["Slow Groove",412],["Stormy Weather",278],["The Nearness of You",333],["A La Carte",143],["Easy Living",280],["Triple Threat",144]],"introducing-roland-kirk":[["The Call",525],["Soul Station",330],["Our Waltz",294],["Our Love Is Here to Stay",291],["Spirit Girl",324],["Jack the Ripper",471]],"we-free-kings":[["Three for the Festival",185],["Moon Song",257],["A Sack Full of Soul",275],["The Haunted Melody",216],["Blues for Alice",244],["We Free Kings",285],["You Did It, You Did It",144],["Some Kind of Love",366],["My Delight",266]],"kirks-work":[["Three for Dizzy",311],["Makin’ Whoopee",307],["Funk Underneath",375],["Kirk’s Work",234],["Doin’ the Sixty-Eight",260],["Too Late Now",212],["Skater’s Waltz",263]],"domino":[["Domino",190],["Meeting on Termini’s Corner",217],["Time",187],["Lament",206],["A Stritch in Time",302],["3-In-1 Without the Oil",140],["Get Out of Town From “Leave It to Me”",283],["Rolando",220],["I Believe in You",260],["E.D.",141]],"reeds-and-deeds":[["Reeds & Deeds",316],["Hay Ro",179],["This Is Always",257],["Song of the Countrymen",414],["Limbo Boat",172],["Lonesome August Child",273],["Land of Peace",349],["Waltz of the Friends",277]],"gifts-and-messages":[["The Things I Love",195],["Petite fleur",186],["Hip Chops",212],["Gifts and Messages",248],["Vertigo Ro",242],["March On, Swan Lake",247],["My Heart at Thy Sweet Voice",202],["Tears Sent by You",360],["Where Does the Blame Lie?",170],["Blues for C & T",185]],"kirk-in-copenhagen":[["Narrow Bolero",322,"live, 1963-10: Jazzhus Montmartre, Copenhagen, Denmark"],["Mingus-Griff Song",487,"live, 1963-10: Jazzhus Montmartre, Copenhagen, Denmark"],["The Monkey Thing",349,"live, 1963-10: Jazzhus Montmartre, Copenhagen, Denmark"],["Mood Indigo",436,"live, 1963-10: Jazzhus Montmartre, Copenhagen, Denmark"],["Cabin in the Sky",465,"live, 1963-10: Jazzhus Montmartre, Copenhagen, Denmark"],["On the Corner of King and Scott Streets",254,"live, 1963-10: Jazzhus Montmartre, Copenhagen, Denmark"]],"i-talk-with-the-spirits":[["Serenade to a Cuckoo",274],["We’ll Be Together Again / People (From “Funny Girl”)",281],["A Quote From Clifford Brown",265],["Trees",381],["Fugue’n and Alludin’",44],["The Business Ain’t Nothin’ but the Blues",304],["I Talk With the Spirits",237],["Ruined Castles",80],["Django",290],["My Ship (From “Lady in the Dark”)",300]],"slightly-latin":[["Walk on By",145],["Raouf",182],["It’s All in the Game",317],["Juarez",333],["Shaky Money",108],["Nothing but the Truth",182],["Safari",265],["And I Love Her",182],["Ebrauqs",500],["The Shadow of Your Smile (Love Theme From the Sandpiper)",197]],"here-comes-the-whistleman":[["Roots",249,"live, 1965-03-14: Atlantic Studios, New York, NY, United States"],["Here Comes The Whistleman",293,"live, 1965-03-14: Atlantic Studios, New York, NY, United States"],["I Wished On The Moon",288,"live, 1965-03-14: Atlantic Studios, New York, NY, United States"],["Making Love After Hours",260,"live, 1965-03-14: Atlantic Studios, New York, NY, United States"],["Yesterdays",234,"live, 1965-03-14: Atlantic Studios, New York, NY, United States"],["Aluminum Baby",366,"live, 1965-03-14: Atlantic Studios, New York, NY, United States"],["Step Right Up",281,"live, 1965-03-14: Atlantic Studios, New York, NY, United States"]],"now-please-dont-you-cry-beautiful-edith":[["Blue Rol",355],["Alfie",168],["Why Don’t They Know",172],["Silverlization",293],["Fallout",178],["Now Please Don’t You Cry, Beautiful Edith",258],["Stompin’ Grounds",285],["It’s a Grand Night for Swinging",187]],"the-inflated-tear":[["The Black and Crazy Blues",368],["A Laugh for Rory",174],["Many Blessings",286],["Fingers in the Wind",256],["The Inflated Tear",298],["The Creole Love Call",234],["A Handful of Fives",162],["Fly by Night",258],["Lovellevelliloqui",244]],"left-and-right":[["Black Mystery Has Been Revealed",80],["Expansions",1179],["Lady’s Blues",228],["IX Love",221],["Hot Cha",205],["Quintessence",253],["I Waited for You",175],["A Flower Is a Lovesome Thing",236]],"volunteered-slavery":[["Volunteered Slavery",340],["Spirits Up Above",216],["My Cherie Amour",197],["Search for the Reason Why",124],["I Say a Little Prayer",476],["Roland’s Opening Remarks",40,"live, 1968: Newport Jazz Festival, Newport, RI, United States"],["One Ton",295,"live, 1968: Newport Jazz Festival, Newport, RI, United States"],["Ovation & Roland’s Remarks",105,"live, 1968: Newport Jazz Festival, Newport, RI, United States"],["A Tribute to John Coletrane: a. Lush Life, b. Afro-Blue, c. Bessie’s Blues",490,"live, 1968: Newport Jazz Festival, Newport, RI, United States"],["Three for the Festival",265,"live, 1968: Newport Jazz Festival, Newport, RI, United States"]],"of-course-of-course":[["Of Course, of Course",285],["The Song My Lady Sings",149],["The Best Thing for You",318],["The Things We Did Last Summer",369],["Apex",239],["One for Joan",308],["Goin' To Memphis",219],["Voice in the Night",405],["Third Floor Richard",376]],"forest-flower":[["Forest Flower - Sunrise",437],["Forest Flower - Sunset",619],["Sorcery",311],["Song of Her",316],["East of the Sun",620]],"charles-lloyd-in-europe":[["Tagore",588,"stereo"],["Karma",224,"stereo"],["Little Anahid's Day",373,"stereo"],["Manhattan Carousel",520,"stereo"],["European Fantasy",326,"stereo"],["Hej Da! (Hey Daw)",166,"stereo"]],"nirvana":[["Island Blues",208],["Carcara",107],["Long Time Baby",133],["East of the Sun (And West of the Moon)",299],["Love Theme From 'In Harm's Way'",133],["Sundance",199],["You Know (From 'Ecco')",101],["One for Joan / Freedom Traveler: Prayer / Journey",879]],"soundtrack":[["Sombrero Sam",639],["Voice in the Night",546],["Pre-Dawn",162],["Forest Flower '69",1028]],"charles-lloyd-in-the-soviet-union":[["Days and Nights Waiting",415],["Sweet Georgia Bright",1085],["Love Song to a Baby",742],["Tribal Dance",605]],"notes-from-big-sur":[["Requiem",478],["Sister",525],["Pilgrimage to the Mountain Part 1: Persevere",437],["Sam Song",470],["Takur",265],["Monk in Paris",572],["When Miss Jessye Sings",593],["Pilgrimage to the Mountain Part 2: Surrender",271]],"the-call":[["Nocturne",324],["Song",765],["Dwija",407],["Glimpse",513],["Imke",236],["Amarma",438],["Figure in Blue, Memories of Duke",566],["The Blessing",655],["Brother on the Rooftop",719]],"forest-flower-soundtrack":[["Forest Flower - Sunrise",439],["Forest Flower - Sunset",637],["Sorcery",319],["Song of Her",325],["East of the Sun",644],["Sombero Sam",639],["Voice in the Night",546],["Pre-Dawn",162],["Forest Flower '69",1028]],"acoustic-masters-i":[["Blues for Bill",589],["Clandestine",549],["Sweet Georgia Bright",354],["Lady Day",433],["Green Chimneys",352],["Strivers Jewels",326],["Hommage",606],["To C.L.",367]],"all-my-relations":[["Piercing the Veil",512],["Little Peace",396],["Thelonious Theonlyus",469],["Cape to Cairo Suite",926],["Evanstide, Where Lotus Bloom",656],["All My Relations",655],["Hymne to the Mother",519],["Milarepa",80]],"canto":[["Tales of Rumi",1001],["How Can I Tell You",378],["Desolation Sound",365],["Canto",801],["Nachiketa's Lament",379],["M",793],["Durga Durga",200]],"voice-in-the-night":[["Voice in the Night",390],["God Give Me Strength",286],["Dorotea's Studio",468],["Requiem",358],["Pocket Full of Blues",701],["Homage",567],["Forest Flower: Sunrise/Sunset",922],["A Flower Is a Lovesome Thing",410]],"the-water-is-wide":[["Georgia",399],["The Water Is Wide",303],["Black Butterfly",276],["Ballade and Allegro",226],["Figure in Blue",313],["Lotus Blossom",339],["The Monk and the Mermaid",516],["Song of Her",458],["Lady Day",450],["Heaven",256],["There Is a Balm in Gilead",314],["Prayer",259]],"hyperion-with-higgins":[["Dancing Waters, Big Sur To Bahia",355],["Bharati",422],["Secret Life of the Forbidden City",606],["Miss Jessye",624],["Hyperion With Higgins",441],["Darkness on the Delta Suite",761],["Dervish on the Glory B",504],["The Caravan Moves On",513]],"cityscape":[["Cityscape",526],["Habanera",487],["Nightwings",465],["In the Presence and Absence of Each Other, Part 1",536],["In the Presence and Absence of Each Other, Part 2",408],["In the Presence and Absence of Each Other, Part 3",395]],"modern-times":[["Safari",418],["Oops",380],["Self Portrait",362],["Modern Times",377],["Radio-Active",529],["Now You Know",385],["Old Town",379]],"double-double-you":[["Foxy Trot",847],["Ma Bel",230],["W.W.",468],["Three for D'Reen / Blue for Lou / Mark Time",1408]],"hearts-and-numbers":[["Pointing at the Moon",378],["More Pointing",191],["Pools",318],["Regrets",315],["The Four Sleepers",328],["Human Bites",323],["Act Natural",306],["Hearts and Numbers",185]],"michael-brecker":[["Sea Glass",351],["Syzygy",586],["Choices",487],["Nothing Personal",332],["The Cost of Living",469],["Original Rays",546]],"dont-try-this-at-home":[["Itsbynne Reel",463],["Chime This",471],["Scriabin",467],["Suspone",299],["Don’t Try This at Home",570],["Everything Happens When You're Gone",433],["Talking to Myself",310],["The Gentleman & Hizcaine",320]],"now-you-see-it-now-you-dont":[["Escher Sketch (A Tale of Two Rhythms)",326],["Minsk",547],["Ode to the Doo Da Day",351],["Never Alone",336],["Peep",448],["Dogs in the Wine Shop",395],["Quiet City",367],["The Meaning of the Blues",361]],"claus-ogerman-featuring-michael-brecker":[["Corfu",475],["Lyricosmos",530],["After the Fight",640],["Adonia",514],["Boulevard Tristesse",484]],"twin-tenors":[["The Saxophone",349],["Giant Steps (version 1)",369],["Three Pieces",225],["Tenorman's Lament",395],["Two T's",497],["Sonny",329],["Body and Soul: Everything Happens to Me",747],["Three Little Women",329],["Giant Steps (version 2)",301]],"ticino":[["This Is Not 4 U",303],["Stella by Starlight",407],["Ticino",618],["Adieu Monde Cruel",316],["The Family",259],["Polka Dots and Moonbeams",280],["Moments Notice",217],["Still Missing",254],["Reaching Up",285]],"tales-from-the-hudson":[["Slings and Arrows",380],["Midnight Voyage",438],["Song for Bilbao",345],["Beau Rivage",458],["African Skies",493],["Introduction to Naked Soul",74],["Naked Soul",526],["Willie T.",493],["Cabin Fever",419]],"two-blocks-from-the-edge":[["Madame Toulouse",319],["Two Blocks From the Edge",512],["Bye George",419],["El niño",463],["Cat's Cradle",403],["The Impaler",433],["How Long 'til the Sun",459],["Delta City Blues",341],["Skylark",304]],"old-folks":[["Old Folks",376],["Wanderlust",468],["True Blue",469],["Airegin",297],["Signs And Wonders",365],["Speak No Evil",523],["Wingspan",337],["The Oyster Dance",305],["Sonhos Do Brasil",435]],"time-is-of-the-essence":[["Arc of the Pendulum",540],["Sound Off",365],["Half Past Late",475],["Timeline",366],["The Morning of This Night",462],["Renaissance Man",516],["Dr. Slate",461],["As I Am",409],["Outrance",608]],"nearness-of-you-the-ballad-book":[["Chan’s Song",315],["Don’t Let Me Be Lonely Tonight",283],["Nascente",378],["Midnight Mood",382],["The Nearness of You",272],["Incandescence",321],["Sometimes I See",326],["My Ship",430],["Always",337],["Seven Days",332],["I Can See Your Dreams",230],["Say It (Over and Over Again)",310]],"solid-steps":[["Solid Steps",339],["Who Knows",533],["H and C's Dance",479],["Straight Shot",379],["Lofritian Mode",360],["A Picture of Her",357],["Gustavia",332],["Benjamin",292],["Pretext",312],["Soulrole",296]],"motian-in-tokyo":[["From Time to Time",418],["Shakalaka",378],["Kathelin Gray",414],["The Hoax",60],["Mumbo Jumbo",643],["Birdsong I",94],["Mode VI",449],["2 Women From Padua",293],["It Is",311],["Birdsong II",92]],"sounds-of-joy":[["Sounds of Joy",393],["Strength and Courage",398],["I'll Wait and Pray",270],["Cedar Avenue Blues",421],["Bass and Space",475],["Ettenro",574],["Until the Moment Was Now",261],["This One's for Lacy",504],["23rd Street Theme",333]],"landmarks":[["The Owl and the Fox",186],["Primal Dance",378],["Emperor Jones",314],["Landmarks Along the Way",344],["Street Talk",152],["Here and Now",342],["I Love Music",319],["Where Hawks Fly",373],["Thanksgiving",395],["Dig This",509]],"kurdish-dance":[["Kurdish Dance",490],["Back Yard",205],["Act 3–8",459],["Brooklyn Express",438],["Tiny Square",212],["Subway Gig",169],["4th Street Up",408],["K’s Gift",329]],"from-the-soul":[["Evolution",549],["Portrait of Jenny",483],["Lines and Spaces",387],["Body and Soul",455],["Modern Man",328],["Fort Worth",393],["Central Park West",366],["Work",350],["Left Behind",194],["His Dreams",345]],"universal-language":[["Luna Park",311],["Sculpture",544],["Josie & Rosie",413],["This Is Always",319],["Worship",297],["Cleveland Circle",302],["The Dawn of Time",447],["Lost Nations",387],["Hypnosis",377],["Chelsea Rendezvous",555]],"tenor-legacy":[["Miss Etna",393],["Love is a Many Splendored Thing",406],["Blackwell's Message",336],["Laura",274],["Introspection",548],["In the Land of Ephesus",422],["To Her Ladyship",546],["Web of Fire",354],["Rounder's Mood",501],["Bread and Wine",212]],"ten-tales":[["Remanence",256],["Dragons Are",198],["Yellow Shadow",264],["Moon Moth",205],["Rain Season",246],["Eternal Youth",276],["Monologue for Two",347],["Return Match",252],["Sediments",216],["Koua 1",189],["Autumn in New York",390]],"quartets-live-at-the-village-vanguard":[["Fort Worth",602],["Birds of Springtimes Gone By",404],["I Can't Get Started",513],["Uprising",455],["Sail Away",652],["Blues Not to Lose",559],["Song and Dance",508],["Lonnie's Lament",673],["Reflections",592],["Little Willie Leaps",563],["This Is All I Ask",558],["26-2",583],["Duke Ellington's Sound of Love",376],["Sounds of Joy",620]],"tribute-to-lee-morgan":[["The Lion and the Wolf",389],["Sidewinder",283],["Ceora",409],["Speedball",313],["You Don't Know What Love Is",499],["Kozo's Waltz",257],["Yama",343],["Ca-Lee-So",305],["Search for the New Land",715]],"rush-hour":[["Prelude to a Kiss",239],["Peggy's Blue Skylight",213],["Wildcat",177],["Angel Eyes",309],["Rush Hour on 23rd Street",533],["Crepuscule With Nellie",343],["Lament for M",342],["Topsy Turvy",267],["The Love I Long For",191],["Juniper's Garden",160],["Kathline Gray",206],["Headin' Out Movin' In",674],["Chelsea Bridge",221]],"celebrating-sinatra":[["I'll Never Smile Again",312],["Chicago",241],["I'm a Fool to Want You",273],["Imagination",418],["I've Got the World on a String",260],["All the Way",335],["South of the Border",321],["In Other Words",235],["I've Got You Under My Skin",259],["This Love of Mine",443],["Someone to Watch Over Me",303],["One for My Baby",241],["The Song Is You",527]],"tenor-time":[["Walkin'",425],["Why Don't I",406],["Bye Bye Blackbird",386],["Paradox",414],["Ruby My Dear",308],["Invitation",605],["Budo",416],["Like Sonny",331],["Dewey Said",481]],"flying-colors":[["Flying Colors",349],["How Deep Is the Ocean",350],["Boss Town",254],["Bird Food",206],["Spontaneous Color",131],["Phantasm",378],["Ugly Beauty",315],["Hot House",301],["Gloria's Step",333],["Mr. Hyde",422],["I Love Music",474],["Along Came Betty",317]],"benny-golsons-new-york-scene":[["Something in B Flat",365],["Whisper Not",362],["Step Lightly",415],["Just by Myself",252],["Blues It",412],["You're Mine You",262],["Capri",240]],"the-other-side-of-benny-golson":[["Strut Time",363],["Jubilation",378],["Symptoms",358],["Are You Real?",337],["Cry a Blue Tear",320],["This Night",470]],"groovin-with-golson":[["My Blues House",569],["Drumboogie",242],["I Didn't Know What Time It Was",327],["The Stroller",561],["Yesterdays",354]],"winchester-special":[["Down Fuzz",604],["If I Were a Bell",243],["Will You Still Be Mine?",424],["Mysticism",453],["How Are Things in Glocca Morra?",253],["The Dude",401]],"the-curtis-fuller-jazztet":[["It’s Alright With Me",455],["Wheatleigh Hall",840],["I’ll Walk Alone",405],["Arabia",390],["Judy’s Dilemma",330]],"gone-with-golson":[["Staccato Swing",291],["Autumn Leaves",410],["Soul Me",400],["Blues After Dark",518],["Jam for Bobbie",566]],"gettin-with-it":[["Baubles, Bangles, and Beads",378],["April in Paris",309],["Blue Streak",418],["Tippin' on Thru",403],["Bob Hurd's Blues",736]],"take-a-number-from-1-to-10":[["You’re My Thrill",96],["My Heart Belongs to Daddy",251],["The Best Thing for You Is Me",169],["Impromptune",183],["Little Karin",216],["Swing It",266],["I Fall in Love Too Easily",287],["Out of This World",234],["The Touch",316],["Time",215]],"free":[["Sock Cha Cha",430],["Mad About the Boy",435],["Just by Myself",345],["Shades of Stein",270],["My Romance",450],["Just in Time",355]],"turning-point":[["How Am I to Know",227],["(I’m Afraid) The Masquerade Is Over",297],["Dear Kathy",285],["Three Little Words",279],["Turning Point",234],["Stella by Starlight",285],["Alone Together",450]],"the-dynamic-jack-mc-duff":[["The Main Theme From The Paramount Picture \"The Carpetbaggers\"",194,"mono"],["You Better Love Me",274,"mono"],["Once In A Lifetime",331,"mono"],["The Theme From \"The Pink Panther\"",315,"mono"],["Rail Head",367,"mono"],["What's New",440,"mono"],["Bossa Nova West",350,"mono"]],"stockholm-sojourn":[["Stockholm Sojourn",279],["Tryst",207],["Are You Real?",201],["Goodbye",399],["Waltz for Debby",266],["My Foolish Heart",329],["A Swedish Villa",231],["I Remember Clifford",286],["The Call",273]],"just-jazz":[["Groovin' High",196],["Moten Swing",254],["Out Of Nowherre",252],["Autumn Leaves",280],["Donna Lee",164],["Quicksilver",233],["Stella By Starlight",261],["Ornithology",223],["If I Should Lose You",180],["Walkin'",217]],"tune-in-turn-on-to-the-hippest-commercials-of-the-sixties":[["Music to Watch Girls By",173],["Wink",162],["The Disadvantages of You",138],["No Matter What Shape (Your Stomach’s In)",141],["Right Any Time of the Day",155],["Music to Think By",152],["The Swinger",154],["The Magnificent Seven",168],["Cool Whip",155],["The Golden Glow",148],["Fried Bananas",176],["Happiness Is",129]],"im-always-dancin-to-the-music":[["Blue's March (I'm Marchin')",448],["Love Is the Key",403],["I'm Always Dancin' to the Music",375],["You",276],["Georgia on My Mind",502],["High on Sunshine",334],["Don't Ask My Neighbors",289],["Happy I'm Happy",293]],"quartet-quintet-sextet":[["If I Love Again",161],["Down Home",201],["The Best Things in Life Are Free",206],["Lou's Blues",224],["Cheek to Cheek",184],["Sweet Juice",212],["The Stroller",338],["Roccus",207],["Caracas",362],["Moe's Bluff",308]],"lou-takes-off":[["Sputnik",605],["Dewey Square",436],["Strollin’ In",874],["Groovin’ High",382]],"blues-walk":[["Blues Walk",403],["Move",353],["The Masquerade Is Over",352],["Play Ray",332],["Autumn Nocturne",294],["Callin' All Cats",314]],"light-foot":[["Light-Foot",336],["Hog Maw (false start)",78],["Hog Maw",383],["Mary Ann",408],["Green Eyes",324],["Walking by the River",339],["Daydreams",301],["Stella by Starlight",350]],"the-time-is-right":[["Lou's Blues",359],["Be My Love",346],["Idaho",311],["The Nearness of You",283],["Mack the Knife",318],["Crosstown Shuffle",315],["Tangerine",297]],"ld-3":[["Blue Moon",185],["Smooth Groove",351],["Jump Up",393],["Just Friends",311],["Three Little Words",380],["Don't Take Your Love From Me",350],["Confirmation",333]],"here-tis":[["A Foggy Day",399],["Here 'Tis",567],["Cool Blues",415],["Watusi Jump",455],["Walk Wid Me",516]],"sunny-side-up":[["Blues for J.P.",340],["The Man I Love",314],["Politely",353],["It's You or No One",239],["The Truth",322],["Goose Grease",368],["Softly as in a Morning Sunrise",392]],"gravy-train":[["Gravy Train",503],["South of the Border",334],["Polka Dots and Moonbeams",301],["Avalon",258],["Candy",561],["Twist Time",409],["Glory of Love",242]],"signifyin":[["Signifyin'",415],["Time After Time",150],["Si Si Safronia",330],["Don't Get Around Much Anymore",226],["I Feel It in My Bones",480],["Coppin' a Plea",250]],"good-gracious":[["Bad John",499],["The Holy Ghost",518],["Cherry",317],["Caracas",440],["Good Gracious",412],["Don't Worry 'Bout Me",333]],"the-natural-soul":[["Funky Mama",548],["Love Walked In",314],["Spaceman Twist",340],["Sow Belly Blues",615],["That’s All",335],["Nice ’n Greasy",325]],"possum-head":[["Possum Head",194],["Secret Love",340],["Midnight Soul",294],["Bye Bye Blackbird",390],["Laura",276],["Persimmon Tree",335],["Frenesi",369],["Man With A Horn",302]],"cole-slaw":[["There Is No Greater Love",257],["Poinciana",315],["Cole Slaw",216],["People Will Say We're in Love",250],["Li'l Miss Fine",353],["O sole mio",265],["Skylark",235],["Soul Gumbo",170]],"musty-rusty":[["Musty Rusty",363],["Midnight Sun",285],["Hipty Hop",320],["The Space Walk",370],["Ha' Mercy",330],["Cherry Pink and Apple Blossom White",320]],"jim-chapin-ensemble-featuring-phil-woods":[["In a Little Spanish Town",0],["Cherokee",0],["The Goof and I",0],["Sonny's Tune",0]],"woodlore":[["Woodlore",323],["Falling in Love All Over Again",284],["Be My Love",339],["On a Slow Boat to China",305],["Get Happy",407],["Strollin’ With Pam",320]],"the-jon-eardley-seven":[["Leap Year",299],["There's No You",348],["On the Minute",486],["Ladders",317],["Koo Koo",351],["Eard's Word",312]],"four-altos":[["Pedal Eyes",454],["Kokochee",385],["No More Nights",298],["Kinda Kanonic",359],["Don't Blame Me",297],["Staggers",503]],"phil-and-quill":[["Sax Fifth Avenue",194,"mono"],["Ready Rudy",0,"mono"],["Cabeza",0,"mono"],["Twin Funkies",0,"mono"],["Rib Roast",0,"mono"],["High Stepping Bizzes",0,"mono"],["Four Flights Up",0,"mono"],["Dig Your P's and Q's",0,"mono"],["Dry Chops in the Moonlight",0,"mono"],["Una Momento",0,"mono"],["Pottsville U.S.A.",0,"mono"],["Frank the Barber",0,"mono"]],"phil-and-quill-with-prestige":[["Creme de Funk",310],["Lazy Like",354],["Nothing but Soul",407],["A Night at St. Nicks",408],["Black Cherry Fritters",327],["Altology",391]],"a-night-at-the-five-spot":[["Parker's Mood",638],["Steeplechase",746],["Buzzy",865],["Scrapple From the Apple",519]],"the-new-york-scene":[["In Salah",326],["Up Tohickon Creek",374],["Graduation Day",295],["Indian Summer",432],["'Dis Mornin'",484],["Sol's Ollie",442]],"the-new-jazz-sound-of-show-boat":[["Make Believe",0,"stereo"],["Nobody Else but Me",0,"stereo"],["I Might Fall Back on You",0,"stereo"],["I Have the Room Above Her",0,"stereo"],["Bill",0,"stereo"],["Can’t Help Lovin’ That Man",0,"stereo"],["Life Upon the Wicked Stage",0,"stereo"],["Ol’ Man River",0,"stereo"],["Why Do I Love You",0,"stereo"],["It Still Suits Me",0,"stereo"]],"rights-of-swing":[["Prelude and Part I",420,"mono"],["Part II (Ballad)",458,"mono"],["Part III (Waltz)",339,"mono"],["Part IV (Scherzo)",679,"mono"],["Part V (Presto)",437,"mono"]],"jazz-mission-to-moscow":[["Mission to Moscow",260,"stereo"],["The Sochi Boatman",317,"stereo"],["Midnight in Moscow",359,"stereo"],["Let's Dance",272,"stereo"],["Russian Lullaby",339,"stereo"],["Red, White and Blue Eyes",293,"stereo"]],"sugan":[["Au Privave",421],["Steeplechase",450],["Last Fling",395],["Sugan",568],["Green Pines",305],["Scrapple From the Apple",458]],"alto-summit":[["Native Land",0],["Ballad Medley",0],["Prompt",0],["The Perils of Poda",0],["Good Booty",0],["Lee-O's Blues",0],["Lee's Tribute to Bach and Bird",0]],"at-the-frankfurt-jazz-festival":[["Freedom Jazz Dance",810],["Ode A Jean-Louis",810],["Josua",780],["The Meeting",660]],"genius-of-modern-music-volume-1":[["’Round About Midnight",194,"studio, 1947-11-21: Blue Note matrix # BN321-1"],["Off Minor",182,"studio, 1947-10-24: trio recording for Blue Note, matrix # BN317-1"],["Ruby, My Dear",189,"1947 Blue Note studio recording, matrix # BN313-1, master take"],["I Mean You",168,"studio, 1948-07-02: Blue Note quartet recording, matrix # BN331-1"],["Thelonious",182,"1947 Blue Note studio recording, matrix # BN311-0"],["Epistrophy",189,"studio, mono, 1948-07-02: Apex Studios, New York City, NY, USA"],["Well, You Needn’t",181,"1947 Blue Note studio recording, matrix # BN314-0, master take"],["Mysterioso",203,"studio, 1948-07-02: Blue Note matrix # BN329-0, master take"]],"genius-of-modern-music-volume-2":[["Four in One",207,"1951 Blue Note studio recording, matrix # BN392-1"],["Who Knows",160,"1947 Blue Note studio recording, matrix # BN320-0, master take"],["Nice Work If You Can Get It",180,"1947 Blue Note studio recording, matrix # BN312-1, master take"],["In Walked Bud",174,"1947 Blue Note studio recording, matrix # BN318-3"],["Humph",170,"1947 Blue Note studio recording, matrix # BN308-2"],["Straight, No Chaser",174,"studio, 1951-07-23; quintet recording for Blue Note, matrix # BN395-0"],["Suburban Eyes",178,"1947 Blue Note studio recording, matrix # BN310-1, master take"],["Ask Me Now",192,"studio, 1951-07-23: Blue Note matrix # BN396-1, master take"]],"thelonious-monk-trio":[["Little Rootie Tootie",183,"studio, 1952-10-15; trio recording for Prestige"],["Sweet and Lovely",211,"studio, 1952-10-15: trio recording for Prestige"],["Bye-Ya",163,"studio, 1952-10-15: trio recording for Prestige"],["Monk's Dream",182,"studio, 1952-10-15: trio recording for Prestige"],["Trinkle Tinkle",165,"studio, 1952-12-18; trio recording for Prestige"],["These Foolish Things",162,"studio, 1952-12-18: Prestige matrix #400, trio"],["Bemsha Swing",185,"studio, 1952-12-18: trio recording for Prestige"],["Reflections",161,"studio, 1952-12-18: Prestige matrix #402, trio"]],"piano-solo":[["’round About Midnight",318,"studio, 1954-06-07: solo piano"],["Reflections",186,"studio, 1954-06-07, solo piano"],["Smoke Gets in Your Eyes",207,"studio, 1954-06-07: solo piano"],["Well You Needn’t",208,"studio, 1954-06-07: solo piano"],["Portrait of an Ermite",299,"studio, 1954-06-07, solo piano"],["Manganése",156,"studio, 1954-06-07: solo piano"],["Eronel",154,"studio, 1954-06-07: solo piano"],["Off Minor",154,"studio, 1954-06-07: solo piano"]],"thelonious-monk-plays":[["Work",318],["Nutty",316,"studio, 1954-09-22: Prestige matrix 620, trio"],["Blue Monk",459,"Prestige studio trio recording, 1954-09-22"],["Just a Gigolo",180,"studio, 1954-09-22: Prestige matrix #622, solo piano"]],"the-unique-thelonious-monk":[["Liza",193],["Memories of You",257,"studio, 1956-03-17: solo recording for Riverside"],["Honeysuckle Rose",334],["Darn That Dream",391,"studio, 1956-04-03; trio recording for Riverside"],["Tea for Two",355,"studio, 1956-04-03"],["You Are Too Beautiful",296],["Just You, Just Me",478,"studio, 1956-03-17; trio recording for Riverside"]],"monk":[["We See",317,"studio, 1954-05-11: Prestige matrix #570, quintet"],["Smoke Gets in Your Eyes",272,"studio, 1954-05-11; quintet recording for Prestige"],["Locomotive",383,"studio, 1954-05-11; quintet recording for Prestige"],["Hackensack",312,"studio, 1954-05-11; quintet recording for Prestige"],["Let’s Call This",308,"studio, 1953-11-13; quintet recording for Prestige"],["Think of One (take two)",346,"studio, 1953-11-13; quintet recording for Prestige"],["Think of One (take one)",339,"studio, 1953-11-13; quintet recording for Prestige"]],"thelonious-monk-plays-duke-ellington":[["It Don’t Mean a Thing (If It Ain’t Got That Swing)",282],["Sophisticated Lady",271],["I Got It Bad (And That Ain’t Good)",356],["Black and Tan Fantasy",207],["Mood Indigo",196],["I Let a Song Go Out of My Heart",343],["Solitude",226],["Caravan",358,"studio, 1955-07; trio recording for Riverside"]],"thelonious-himself":[["April in Paris",233,"studio, 1957-04-16: solo piano recording for Riverside"],["Ghost of a Chance",265],["Functional",562,"studio, 1957-04-16: solo piano recording for Riverside, take 2 – master"],["I'm Getting Sentimental Over You",247,"studio, 1957-04-16: solo piano recording for Riverside"],["I Should Care",196],["'Round Midnight",403,"studio, 1957-04-05: solo piano recording for Riverside, master take 7"],["All Alone",294],["Monk's Mood",471,"studio, 1957-04-16"]],"brilliant-corners":[["Brilliant Corners",465],["Ba-lue Bolivar Ba-lues-are",787,"studio, 1956-10-09; quintet version for Riverside, without piano intro"],["Pannonica",530,"studio, 1956-10-09; quintet version for Riverside"],["I Surrender, Dear",327,"studio, 1956-12-07: solo piano recording for Riverside"],["Bemsha Swing",461]],"art-blakeys-jazz-messengers-with-thelonious-monk":[["Evidence",402],["In Walked Bud",398],["Blue Monk",469],["I Mean You",478],["Rhythm-a-ning",436],["Purple Shades",459]],"thelonious-alone-in-san-francisco":[["Blue Monk",221,"studio, 1959-10-21: solo piano, recorded at Fugazi Hall, San Francisco, CA, USA"],["Ruby, My Dear",235,"studio, 1959-10-21: solo piano, recorded at Fugazi Hall, San Francisco, CA, USA"],["Round Lights",213,"studio, 1959-10-21: solo piano, recorded at Fugazi Hall, San Francisco, CA, USA"],["Everything Happens to Me",335,"studio, 1959-10-21: solo piano, recorded at Fugazi Hall, San Francisco, CA, USA"],["You Took the Words Right Out of My Heart",238,"studio, 1959-10-22: solo piano, recorded at Fugazi Hall, San Francisco, CA, USA"],["Bluehawk",217,"studio, 1959-10-22: solo piano, recorded at Fugazi Hall, San Francisco, CA, USA"],["Pannonica",228,"studio, 1959-10-21: solo piano, recorded at Fugazi Hall, San Francisco, CA, USA"],["Remember",156,"studio, 1959-10-22: solo piano, recorded at Fugazi Hall, San Francisco, CA, USA"],["There’s Danger in Your Eyes, Cherie",257,"studio, 1959-10-21: solo piano, recorded at Fugazi Hall, San Francisco, CA, USA; take 2, master"],["Reflections",303,"studio, 1959-10-22: solo piano, recorded at Fugazi Hall, San Francisco, CA, USA"]],"criss-cross":[["Hackensack",259,"studio, 1962-11-06; quartet recording for Columbia"],["Tea for Two",232,"studio, 1963-02-26; master take"],["Criss-Cross",287,"studio, 1963-02-26; quartet recording for Columbia"],["Eronel",275],["Rhythm-a-ning",238,"studio, 1962-11-06: quartet recording for Columbia"],["Don’t Blame Me",431,"studio, 1963-02-27; solo piano"],["Think of One",323,"Columbia studio recording, 1963-02-28, edited"],["Crepuscule With Nellie",166,"Columbia studio recording, 1963-03-29"]],"in-italy":[["Jackieing",276,"live, 1961-04-21: Teatro Lirico, Milan, Italy"],["Epistrophy",293,"live, 1961-04-21: Teatro Lirico, Milan, Italy"],["Body and Soul",285,"live, 1961-04-21: Teatro Lirico, Milan, Italy"],["Straight, No Chaser",538,"live, 1961-04-21: Teatro Lirico, Milan, Italy"],["Bemsha Swing",419,"live, 1961-04-21: Teatro Lirico, Milan, Italy"],["San Francisco Holiday",354,"live, 1961-04-21: Teatro Lirico, Milan, Italy"],["Crepuscule With Nellie",162,"live, 1961-04-21: Teatro Lirico, Milan, Italy"],["Rhythm-a-ning",340,"live, 1961-04-21: Teatro Lirico, Milan, Italy"]],"its-monks-time":[["Lulu’s Back in Town",598],["Memories of You",369,"studio, 1964-03-09; solo recording for Columbia"],["Stuffy Turkey",496],["Brake’s Sake",748],["Nice Work If You Can Get It",257,"studio, 1964-01-29: solo recording for Columbia, take 3 - master"],["Shuffle Boil",431]],"piano-solos":[["Tempus Fugue-It",149],["I'll Keep Loving You",163],["Celia",181],["All God's Chillun Got Rhythm",182],["Yesterdays",173],["Strictly Confidential",190]],"bud-powells-moods":[["Parisienne Thorofare",151],["Oblivion",131],["Dusk in Sandi",135],["Hallucinations",147],["The Fruit",199],["Tea for Two",256],["Hallelujah",181],["The Last Time I Saw Paris",196],["Just One of Those Things",233],["A Nightingale Sang in Berkeley Square",224]],"the-amazing-bud-powell-volume-2":[["Autumn in New York",175],["Reets and I",202],["Sure Thing",161],["Collard Greens and Black-Eyed Peas",184],["Polka Dots and Moonbeams",244],["I Want to Be Happy",173],["Audrey",176],["Glass Enclosure",144]],"bud-powells-moods-2":[["Moonlight in Vermont",215],["Spring Is Here",207],["Buttercup",179],["Fantasy in Blue",184],["It Never Entered My Mind",176],["A Foggy Day",225],["Time Was (aka \"Duerme\" «Sleep»)",257],["My Funny Valentine",173],["I Get a Kick out of You",266],["You Go to My Head",251],["The Best (Thing for You Would Be Me)",161]],"bud-the-amazing-bud-powell-volume-3":[["Some Soul",418],["Blue Pearl",229],["Frantic Fancies",293],["Bud on Bach",151],["Keepin’ in the Groove",175],["Idaho",317],["Don’t Blame Me",452],["Moose the Mooche",347]],"time-waits-the-amazing-bud-powell-volume-4":[["Buster Rides Again",331],["Sub City",274],["Time Waits",306],["Marmalade",271],["Monopoly",290],["John's Abbey",339],["Dry Soul",403],["Sub City (alternate take)",153]],"the-scene-changes-the-amazing-bud-powell-volume-5":[["Cleopatra's Dream",265],["Duid Deed",310],["Down With It",242],["Danceland",225],["Borderick",121],["Crossin' the Channel",212],["Comin' Up",480],["Gettin' There",306],["The Scene Changes",242]],"bouncing-with-bud":[["Strictly Confidential",189],["You Go to My Head",194],["Ornithology",142],["I'll keep Lovin' You",161],["Tempus Fugit",146],["Celia",179],["Cherokee",218],["All God's Chillun Got Rhythm",181],["I'll Remember April",171],["Everything Happens to Me",159],["Indiana",162],["I Should Care",180],["Nice Work If You Can Get It",137],["Off Minor",141],["Bud's Bubble",154],["Somebody Loves Me",173],["Bouncing With Bud",182],["Wail",184],["Dance of the Infidels",172],["52nd Street Theme",168]],"bud-powell-in-paris":[["How High the Moon",235],["Dear Old Stockholm",233],["Body and Soul",365],["Jor-Du",259],["Reets and I",224],["Satin Doll",285],["Parisian Thoroughfare",117],["I Can't Get Started",340],["Little Benny",210]],"dizzy-gillespie-and-the-double-six-of-paris":[["Emanon",226],["Anthropology",167],["Tin Tin Deo",257],["One Bass Hit",208],["Two Bass Hit",213],["Groovin’ High",149],["Oo-Shoo-Be-Doo-Bee",185],["Hot House",183],["Con Alma",216],["Blue ’n’ Boogie",190],["The Champ",187],["Ow!",162]],"hawk-in-germany":[["Shaw 'Nuff",289],["Blues in the Closet",342],["Willow Weep for Me",267],["John's Abbey",232],["Salt Peanuts",239],["All the Things You Are",490],["Just You, Just Me",365],["Yesterdays",411],["Stuffy",457]],"ups-n-downs":[["Ups/Downs",227],["Like Someone In Love",150],["Earl's Impro",171],["Thelonius",176],["A Moment's Notice",211],["Caravan Riffs",181],["'Round Midnight",304],["Jazz Black/White",175],["I Can't Believe You're In Love With Me",124],["March To Paris",151]],"a-tribute-to-cannonball":[["Just One of Those Things",308],["Jackie My Little Cat",288],["Cherokee",379],["I Remember Clifford",375],["Good Bait",391],["Jeannine",359],["All the Things You Are",444],["Jackie",313],["Myth",330]],"swingin-with-bud":[["Another Dozen",210],["Like Someone in Love",299],["Salt Peanuts",144],["She",311],["Swedish Pastry",199],["Shaw 'Nuff",198],["Oblivion",154],["In the Blue of the Evening",207],["Get It",188],["Birdland Blues",262],["Midway",189]],"inner-fires":[["I Want to Be Happy",220],["Somebody Loves Me",226],["Nice Work If You Can Get It",195],["Salt Peanuts",544],["Conception",198],["Lullaby of Birdland",109],["Little Willie Leaps",425],["Hallelujah",260],["Lullaby of Birdland (alternate take)",163],["Sure Thing",111],["Woody 'n' You",478],["[interviews with Bud Powell]",291]],"new-jazz-conceptions":[["I Love You",234],["Five",241],["I Got It Bad and That Ain't Good",98],["Conception",286],["Easy Living",231],["Displacement",155],["Speak Low",309],["Waltz for Debby",79],["Our Delight",283],["My Romance",118],["No Cover, No Minimum",449]],"the-ivory-hunters":[["Honeysuckle Rose",355],["As Time Goes By",416],["The Way You Look Tonight",460],["It Could Happen to You",446],["The Man I Love",357],["I Got Rhythm",511]],"empathy":[["The Washington Twist",388],["Danny Boy",222],["Let’s Go Back to the Waltz",270],["With a Song in My Heart",552],["Goodbye",310],["I Believe in You",348]],"interplay":[["You and the Night and the Music",426],["When You Wish Upon a Star",346],["I’ll Never Smile Again",394],["Interplay",495],["You Go to My Head",307],["Wrap Your Troubles in Dreams (and Dream Your Troubles Away)",387]],"undercurrent":[["My Funny Valentine",320],["I Hear a Rhapsody",277],["Dream Gypsy",273],["Romain",320],["Skating in Central Park",319],["Darn That Dream",308]],"the-gary-mcfarland-orchestra":[["Reflections in the Park",226],["Night Images",355],["Tree Patterns",300],["Peachtree",308],["Misplaced Cowpoke",616],["A Moment Alone",374]],"conversations-with-myself":[["’Round Midnight",393],["How About You?",170],["Spartacus Love Theme",311],["Blue Monk",274],["Stella by Starlight",294],["Hey, There",270],["N.Y.C.’s No Lark",335],["Just You, Just Me",154]],"trio-64":[["Little Lulu",232],["A Sleeping Bee",331],["Always",240],["Santa Claus Is Coming to Town",262],["I’ll See You Again",232],["For Heaven’s Sake",262],["Dancing in the Dark",275],["Everything Happens to Me",275]],"waltz-for-debby":[["Come Rain or Come Shine",281],["Jag vet en dejlig rosa",173],["Once Upon a Summertime",183],["So Long Big Time",228],["Monicas vals",168],["Lucky to Be Me",216],["Vindarna sucka uti skogarna",183],["It Could Happen to You",180],["Some Other Time",336],["Om natten",101]],"bill-evans-trio-with-symphony-orchestra":[["Granadas",354],["Valse",353],["Prelude",181],["Time Remembered",251],["Pavane",242,"arr. Claus Ogerman"],["Elegia",313],["My Bells",229],["Blue Interlude",365]],"a-simple-matter-of-conviction":[["A Simple Matter of Conviction",200],["Stella by Starlight",252],["Unless It's You",224],["Laura",260],["My Melancholy Baby",317],["I'm Getting Sentimental Over You",254],["Star Eyes",299],["Only Child",245],["These Things Called Changes",215]],"intermodulation":[["I've Got You Under My Skin",205],["My Man's Gone Now",408],["Turn Out the Stars",458],["Angel Face",398],["Jazz Samba",192],["All Across the City",289]],"further-conversations-with-myself":[["Emily",295],["Yesterdays",230],["Santa Claus Is Comin' to Town",227],["Funny Man",225],["The Shadow of Your Smile",483],["Little Lulu",171],["Quiet Now",472]],"at-the-montreux-jazz-festival":[["One for Helen",321,"live, 1968-06-15: Montreux Casino, Montreux, Vaud, Switzerland"],["A Sleepin’ Bee",364,"live, 1968-06-15: Montreux Casino, Montreux, Vaud, Switzerland"],["Mother of Earl",316,"live, 1968-06-15: Montreux Casino, Montreux, Vaud, Switzerland"],["Nardis",501,"live, 1968-06-15: Montreux Casino, Montreux, Vaud, Switzerland"],["I Loves You Porgy",363,"live, 1968-06-15: Montreux Casino, Montreux, Vaud, Switzerland"],["The Touch of Your Lips",283,"live, 1968-06-15: Montreux Casino, Montreux, Vaud, Switzerland"],["Embraceable You",405,"live, 1968-06-15: Montreux Casino, Montreux, Vaud, Switzerland"],["Someday My Prince Will Come",369,"live, 1968-06-15: Montreux Casino, Montreux, Vaud, Switzerland"],["Walkin’ Up",218,"live, 1968-06-15: Montreux Casino, Montreux, Vaud, Switzerland"]],"alone":[["Here's That Rainy Day",300],["A Time for Love",303],["Midnight Mood",319],["On a Clear Day (You Can See Forever)",285],["Never Let Me Go",872]],"takin-off":[["Watermelon Man",434],["Three Bags Full",331],["Empty Pockets",372],["The Maze",410],["Driftin’",421],["Alone and I",389]],"my-point-of-view":[["Blind Man, Blind Man",502],["A Tribute to Someone",525],["King Cobra",416],["The Pleasure Is Mine",245],["And What If I Don't",394]],"empyrean-isles":[["One Finger Snap",442],["Oliloqui Valley",511],["Cantaloupe Island",334],["The Egg",841]],"inventions-and-dimensions":[["Succotash",463],["Triangle",665],["Jack Rabbit",361],["Mimosa",521],["A Jump Ahead",396]],"speak-like-a-child":[["Riot",279],["Speak Like a Child",468],["First Trip",359],["Toys",351],["Goodbye to Childhood",426],["The Sorcerer",336]],"fat-albert-rotunda":[["Wiggle-Waggle",348],["Fat Mama",225],["Tell Me a Bedtime Story",300],["Oh! Oh! Here He Comes",245],["Jessica",251],["Fat Albert Rotunda",387],["Lil' Brother",265]],"the-prisoner":[["I Have a Dream",660],["The Prisoner",479],["Firewater",455],["He Who Lives in Fear",414],["Promise of the Sun",476]],"mwandishi":[["Ostinato (Suite for Angela)",785],["You'll Know When You Get There",601],["Wandering Spirit Song",1283]],"crossings":[["Sleeping Giant",1490],["Quasar",447],["Water Torture",844]],"sextant":[["Rain Dance",556],["Hidden Shadows",613],["Hornets",1176]],"in-concert-volume-two":[["Hornets (Chicago)",583,"live, 1973-03-03: Chicago Opera House, Chicago, IL, USA"],["Interlude",78,"live, 1973-03-03: Chicago Opera House, Chicago, IL, USA"],["Hornets (Detroit)",585,"live, 1973-03-04: Ford Auditorium, Detroit, MI, USA"],["Gibraltar",1135,"live, 1973-03-04: Ford Auditorium, Detroit, MI, USA"]],"thrust":[["Palm Grease",634],["Actual Proof",581],["Butterfly",678],["Spank-a-Lee",431]],"dedication":[["Maiden Voyage",465],["Dolphin Dance",678,"acoustic piano version"],["Nobu",459],["Cantaloupe Island",837]],"inception":[["Inception",269],["There Is No Greater Love",381],["Blues for Gwen",266],["Sunset",282],["Effendi",400],["Speak Low",377]],"nights-of-ballads-and-blues":[["Satin Doll",340],["We'll Be Together Again",220],["'Round Midnight",382],["For Heaven's Sake",228],["Star Eyes",304],["Blue Monk",322],["Groove Waltz",330],["Days of Wine and Roses",203]],"today-and-tomorrow":[["Contemporary Focus",510],["A Night in Tunisia",308],["T 'N A Blues",246],["Autumn Leaves",370],["Three Flowers",612],["When Sunny Gets Blue",283]],"live-at-newport":[["Newport Romp",465],["My Funny Valentine",483],["All of You",384],["Monk’s Blues",434],["Woody’n You",540]],"mccoy-tyner-plays-ellington":[["Duke’s Place",199],["Caravan",212],["Solitude",310],["Searchin’",274],["Mr. Gentle and Mr. Cool",389],["Satin Doll",252],["Gypsy Without a Song",295]],"time-for-tyner":[["African Village",731],["Little Madimba",515],["May Street",322],["I Didn’t Know What Time It Was",430],["The Surrey With the Fringe on Top",312],["I’ve Grown Accustomed to Your Face",267]],"tender-moments":[["Mode to John",344],["Man From Tanganyika",416],["The High Priest",370],["Utopia",459],["All My Yesterdays",366],["Lee Plus Three",338]],"sahara":[["Ebony Queen",541],["A Prayer for My Family",289],["Valley of Life",320],["Rebirth",321],["Sahara",1407]],"song-for-my-lady":[["Native Song",780],["The Night Has a Thousand Eyes",493],["Song for My Lady",454],["A Silent Tear",269],["Essence",673]],"echoes-of-a-friend":[["Naima",401,"studio, 1972-11-11"],["Promise",373,"studio, 1972-11-11"],["My Favorite Things",521,"studio, 1972-11-11"],["The Discovery",1053,"studio, 1972-11-11"],["Folks",449,"studio, 1972-11-11"]],"song-of-the-new-world":[["Afro Blue",601],["Little Brother",612],["The Divine Love",452],["Some Day",411],["Song of the New World",410]],"enlightenment":[["Presenting the McCoy Tyner Quartet",78,"live, 1973-07-07: Auditorium Stravinski, Montreux, Vaud, Switzerland"],["Enlightenment Suite, Part 1: Genesis",604,"live, 1973-07-07: Auditorium Stravinski, Montreux, Vaud, Switzerland"],["Enlightenment Suite, Part 2: The Offering",258,"live, 1973-07-07: Auditorium Stravinski, Montreux, Vaud, Switzerland"],["Enlightenment Suite, Part 3: Inner Glimpse",636,"live, 1973-07-07: Auditorium Stravinski, Montreux, Vaud, Switzerland"],["Presence",631,"live, 1973-07-07: Auditorium Stravinski, Montreux, Vaud, Switzerland"],["Nebula",516,"live, 1973-07-07: Auditorium Stravinski, Montreux, Vaud, Switzerland"],["Walk Spirit, Talk Spirit (Introduction)",396],["Walk Spirit, Talk Spirit",1122]],"now-he-sings-now-he-sobs":[["Steps - What Was",833],["Matrix",389],["Now He Sings - Now He Sobs",425],["Now He Beats the Drum - Now He Stops",640],["The Law of Falling and Catching Up",148]],"tones-for-joans-bones":[["Litha",816],["This Is New",461],["Tones for Joan's Bones",372],["Straight Up and Down",754]],"is":[["Is",1740],["Jamala",845],["This",500],["It",27]],"a-r-c":[["Nefertiti",580],["Ballad for Tillie",327],["A.R.C.",341],["Vedana",452],["Thanatos",273],["Games",459]],"piano-improvisations-volume-1":[["Noon Song",248],["Song for Sally",230],["Ballad for Anna",151],["Song of the Wind",196],["Sometime Ago",509],["Where Are You Now? Picture 1",295],["Where Are You Now? Picture 2",126],["Where Are You Now? Picture 3",154],["Where Are You Now? Picture 4",167],["Where Are You Now? Picture 5",36],["Where Are You Now? Picture 6",237],["Where Are You Now? Picture 7",122],["Where Are You Now? Picture 8",96]],"the-song-of-singing":[["Toy Room",356],["Ballad I",261],["Rhymes",414],["Flesh",370],["Ballad III",337],["Nefertiti",428]],"piano-improvisations-volume-2":[["After Noon Song",174],["Song For Lee Lee",166],["Song For Thad",125],["Trinkle Trinkle",127],["Masqualero",340],["Preparation 1",161],["Preparation 2",58],["Departure From Planet Earth",461],["A New Place: Arrival / Scenery / Imps Walk / Rest",799]],"sundance":[["The Brain",613],["Song of Wind",486],["Converge",477],["Sundance",596]],"hymn-of-the-seventh-galaxy":[["Hymn of the Seventh Galaxy",205],["After the Cosmic Rain",513],["Captain Señor Mouse",536],["Theme to the Mothership",502],["Space Circus, Part I",88],["Space Circus, Part II",248],["The Game Maker",404]],"crystal-silence":[["Señor Mouse",376],["Arise, Her Eyes",305],["I’m Your Pal",240],["Desert Air",383],["Crystal Silence",541],["Falling Grace",157],["Feelings and Things",280],["Children’s Song",127],["What Game Shall We Play Today",222]],"inner-space":[["Straight Up And Down",753],["This Is New",459],["Tones For Joans Bones",366],["Litha",811],["Inner Space",561],["Windows",527],["Guijira",741],["Trio For Flute, Bassoon And Piano",310]],"where-have-i-known-you-before":[["Vulcan Worlds",471],["Where Have I Loved You Before",61],["The Shadow of Lo",454],["Where Have I Danced With You Before",72],["Beyond the Seventh Galaxy",191],["Earth Juice",225],["Where Have I Known You Before",129],["Song to the Pharoah Kings",861]],"no-mystery":[["Dayride",205],["Jungle Waterfall",184],["Flight of the Newborn",443],["Sofistifunk",232],["Excerpt From the First Movement of Heavy Metal",165],["No Mystery",370],["Interplay",136],["Celebration Suite, Part I",507],["Celebration Suite, Part II",332]],"restoration-ruin":[["Restoration Ruin",145],["All Right",172],["For You and Me",165],["Have a Real Time",176],["Sioux City Sue New",174],["You're Fortunate",146],["Fire and Rain",175],["Now He Knows Better",242],["Wonders",245],["Where Are You Going?",233]],"life-between-the-exit-signs":[["Lisbon Stomp",366],["Love No. 1",377],["Love No. 2",273],["Everything I Love",274],["Margot",226],["Long Time Gone (But Not Withdrawn)",296],["Life Between the Exit Signs",414],["Church Dreams",378]],"gary-burton-and-keith-jarrett":[["Grow Your Own",291],["Moon Child / In Your Quiet Place",439],["Como en Vietnam",422],["Fortune Smiles",508],["The Raven Speaks",495]],"the-mourning-of-a-star":[["Follow the Crooked Path (Though It Be Longer)",376],["Interlude No. 3",75],["Standing Outside",203],["Everything That Lives Laments",137],["Interlude No. 1",101],["Trust",416],["All I Want",143],["Traces of You",309],["The Mourning of a Star",564],["Interlude No. 2",56],["Sympathy",272]],"birth":[["Birth",373],["Mortgage on My Soul (Wah-Wah)",338],["Spirit",518],["Markings",37],["Forget Your Memories (and They’ll Remember You)",418],["Remorse",682]],"fort-yawuh":[["(If the) Misfits (Wear It)",618],["Fort Yawuh",671],["De Drums",728],["Still Life, Still Life",515]],"solo-concerts-bremen-lausanne":[["Bremen, July 12, 1973 Part I",1085],["Bremen, July 12, 1973 Part IIa",1180],["Bremen, July 12, 1973 Part IIb",1575],["Lausanne, March 20, 1973 Part Ia",1370],["Lausanne, March 20, 1973 Part Ib",440],["Lausanne, March 20, 1973 Part IIa",754],["Lausanne, March 20, 1973 Part IIb",1355]],"treasure-island":[["The Rich (and the Poor)",564],["Blue Streak",155],["Fullsuvollivus (Fools of All of Us)",388],["Treasure Island",259],["Introduction & Yaqui Indian Folk Song",137],["Le mistral",562],["Angles (Without Edges)",322],["Sister Fortune",266]],"in-the-light":[["Metamorphosis",1163],["Fugato for Harpsichord",329],["Brass Quintet",1253],["A Pagan Hymn",451],["String Quartet",1001],["Short Piece for Guitar and Strings",236],["Crystal Moment",298],["In the Cave, in the Light",737]],"death-and-the-flower":[["Death and the Flower",1365],["Prayer",608],["Great Bird",521]],"el-juicio-the-judgement":[["Gypsy Moth",498],["Toll Road",344],["Pardon My Rags",163],["Pre-Judgement Atmosphere",155],["El Juicio",622],["Piece for Ornette (long version)",556],["Piece for Ornette (short version)",11]],"backhand":[["In Flight",544],["Kuum",694],["Vapallia",466],["Backhand",665]],"luminessence":[["Numinor",835],["Windsong",395],["Luminessence",917]],"the-koln-concert":[["Köln, January 24, 1975, Part I",1575,"live, 1975-01-24: Köln, Germany"],["Köln, January 24, 1975, Part II a",900,"live, 1975-01-24: Köln, Germany"],["Köln, January 24, 1975, Part II b",1159,"live, 1975-01-24: Köln, Germany"],["Köln, January 24, 1975, Part II c",419,"live, 1975-01-24: Köln, Germany"]],"horace-silver-and-the-jazz-messengers":[["Room 608",321],["Creepin' In",446],["Stop Time",247],["To Whom It May Concern",311],["Hippy",323],["The Preacher",259],["Hankerin'",318],["Doodlin'",404]],"horace-silver-trio":[["Safari",171],["Ecaroh",192],["Prelude to a Kiss",171],["Message From Kenya",274],["Horoscope",230],["Yeah",172],["How About You",224],["I Remember You",235],["Opus De Funk",209],["Nothing but the Soul",251],["Silverware",158],["Day in Day Out",179]],"in-pursuit-of-the-27th-man":[["Liberated Brother",320],["Kathy",258],["Gregory Is Here",380],["Summer in Central Park",280],["Nothin' Can Stop Me Now",314],["In Pursuit of the 27th Man",585],["Strange Vibes",300]],"silver-n-brass":[["Kissin' Cousins",475],["Barbara",456],["Dameron's Dance",319],["The Sophisticated Hippie",425],["Adjustment",319],["Mysticism",488]],"silver-n-wood":[["Part One / Keep On Gettin' Up",329],["Part Two / Slow Down",422],["Part Three / Time And Effort",339],["Part Four / Perserverance And Endurance",368],["Part One / Motivation",294],["Part Two / Activation",323],["Part Three / Assimilation",319],["Part Four / Creation",470]],"silvern-percussion":[["African Ascencion Pt. 1 - The Gods of the Yoruba",369],["African Ascencion Pt. 2 - The Sun God of the Masai",246],["African Ascencion Pt. 3 - The Spirit of the Zulu",611],["The Great American Indian Uprising Pt. 1 - The Idols of the Incas",304],["The Great American Indian Uprising Pt. 2 - The Aztec Sun God",423],["The Great American Indian Uprising Pt. 3 - The Mohican and the Great Spirit",375]],"its-got-to-be-funky":[["Funky Bunky",451],["Dufus Rufus",334],["The Lunceford Legacy",423],["The Hillbilly Bebopper",329],["The Walk a Round - Look Up and Down Song",356],["It's Got to Be Funky",406],["Basically Blue",387],["Song for My Father",514],["When You're in Love",270],["Put Me in the Basement",439],["Little Mama",425],["Yo' Mama's Mambo",217]],"re-entry":[["Song For My Father",641],["The African Queen",541],["The Natives Are Restless Tonight",688],["Que Pasa",895],["The African Queen",619]],"the-hardbop-grandpop":[["I Want You",317],["The Hippest Cat in Hollywood",403],["Gratitude",338],["Hawkin'",378],["I Got the Blues in Santa Cruz",486],["We've Got Silver at Six",425],["The Hardbop Grandpop",321],["The Lady From Johannesburg",365],["Serenade to a Teakettle",385],["Diggin' on Dexter",339]],"a-prescription-for-the-blues":[["A Prescription for the Blues",314],["Whenever Lester Plays the Blues",396],["You Gotta Shake That Thing",316],["Yodel Lady Blues",402],["Brother John and Brother Gene",283],["Free at Last",388],["Walk On",386],["Sunrise in Malibu",302],["Doctor Jazz",331]],"the-baghdad-blues-1959":[["Juicy Lucy",347],["Swingin' the Samba",319],["Mellow D",337],["You Happened My Way",330],["Sister Sadie",381],["Sweet Stuff",334],["Break City",296],["The Baghdad Blues",292],["Blowin' the Blues Away",283],["Melancholy Mood",429],["The St. Vitus Dance",250],["Peace",363],["How Did It Happen",282]],"jazz-has-a-sense-of-humor":[["Satisfaction Guaranteed",347],["The Mama Suite, Part I: Not Enough Mama",336],["The Mama Suite, Part II: Too Much Mama",292],["The Mama Suite, Part III: Just Right Mama",247],["Philley Millie",285],["Ah-Ma-Tell",360],["I Love Annie's Fanny",288],["Gloria",454],["Where Do I Go From Here?",241]],"paris-blues":[["Introductions By Norman Granz And Horace Silver",110],["Where You At",642],["The Tokyo Blues",762],["Filthy McNasty",612],["Sayonara Blues",989],["Doin' The Thing",725]],"live-at-newport-58":[["Introduction by Willis Connover",44],["Tippin'",790],["The Outlaw",708],["Señor Blues",523],["Cool Eyes",621]],"beethoven-violin-concerto-mozart-violin-concerto-no-4-horace-silver-creepin-in":[["Violin Concerto in D major, op. 61: I. Allegro non troppo (cadenza: Kreisler)",1476],["Violin Concerto in D major, op. 61: II. Larghetto",771],["Violin Concerto in D major, op. 61: III. Rondo. Allegro (cadenza: Kennedy)",632],["Violin Concerto no. 4 in D major, K218: I. Allegro (cadenza: Kennedy)",566],["Violin Concerto no. 4 in D major, K218: II. Andante cantabile (cadenza: Kennedy)",473],["Violin Concerto no. 4 in D major, K218: III. Rondo: Andante grazioso - Allegro non troppo (cadenza: Kennedy)",476],["Creepin' In",280]],"red-garlands-piano":[["Please Send Me Someone to Love",591],["Stompin’ at the Savoy",192],["The Very Thought of You",253],["Almost Like Being in Love",292],["If I Were a Bell",401],["I Know Why (And So Do You)",290],["I Can’t Give You Anything but Love",304],["But Not for Me",350]],"red-in-blues-ville":[["He’s a Real Gone Guy",314],["See See Rider",481],["M-Squad",456],["That’s Your Red Wagon",351],["Trouble in Mind",350],["St. Louis Blues",570]],"at-the-prelude":[["Satin Doll",565],["Perdido",277],["There'll Never Be Another You",401],["Bye Bye Blackbird",304],["Let Me See",354],["Prelude Blues",341],["Just Squeeze Me",341],["One O'Clock Jump",205]],"when-there-are-grey-skies":[["Sonny Boy",315],["My Honey’s Lovin’ Arms",219],["St. James Infirmary",400],["I Ain’t Got Nobody",235],["Baby, Won’t You Please Come Home",248],["Nobody Knows the Trouble I See",719]],"curtis-fuller-with-red-garland":[["Seeing Red",427],["Stormy Weather",442],["Cashmere",404],["Slenderella",467],["Moonlight Becomes You",460],["Roc and Troll",463]],"the-nearness-of-you":[["Why Was I Born?",298],["The Nearness of You",342],["Where or When",374],["Long Ago and Far Away",237],["I Got It Bad and That Ain’t Good",324],["Don’t Worry About Me",285],["Lush Life",262],["All Alone",303]],"cant-see-for-lookin":[["I Can’t See for Lookin’",569],["Soon",417],["Blackout",536],["Castle Rock",585]],"soul-burnin":[["Green Dolphin Street",502],["If You Could See Me Now",535],["Rocks in My Bed",388],["Soul Burnin'",299],["Blues in the Night",308]],"red-garland-revisited":[["Billy Boy",382],["Everybody’s Somebody’s Fool",481],["Four",317],["You Keep Coming Back Like a Song",337],["Hey Now",222],["The Masquerade Is Over",524],["Walkin’",432],["It Could Happen to You",341]],"the-p-c-blues":[["Ahmad’s Blues",452,"studio, 1956-05-11"],["Lost April",388],["Why Was I Born",351],["Tweedle Dee Dee",801],["The P.C. Blues",593]],"red-alert":[["Red Alert",634],["Theme for a Tarzan Movie",236],["The Whiffenpoof Song",501],["Sweet Georgia Brown",673],["Stella by Starlight",344],["It's Impossible",339]],"crossings-2":[["Solar",312],["Railroad Crossing",325],["Never Let Me Go",320],["Oleo",319],["But Not for Me",425],["Love for Sale",686]],"i-left-my-heart":[["Will You Still Be Mine",352],["Please Send Me Someone to Love",373],["Bye Bye Blackbird",390],["Body and Soul",356],["Bag's Groove",504],["I Left My Heart in San Francisco",333]],"at-the-prelude-volume-1":[["Satin Doll",381],["Perdido",277],["There Will Never Be Another You",404],["Bye Bye Blackbird",305],["Let Me See",358],["Prelude Blues",342],["Just Squeeze Me (But Don't Tease Me)",341],["One O'Clock Jump",203],["Marie",378],["Bohemian Blues",599],["One O'Clock Jump (alternate take)",162],["A Foggy Day",337],["Mr. Wonderful",549]],"rediscovered-masters-volume-1":[["Lover",314],["Five O'Clock Whistle",313],["Blues in Mambo",444],["A-Tisket, A-Tasket",428],["Estrella",418],["It Might as Well Be Spring",521],["East of the Sun",554]],"new-faces-new-sounds-2":[["Cherokee",189],["Crazy He Calls Me",195],["Blue Moon",189],["Born to Be Blue",207],["Moonlight in Vermont",208],["There'll Never Be Another You",185],["I've Found a New Baby",175],["Good-Bye",144]],"autumn-leaves":[["Come Rain or Shine",353],["Make the Man Love Me",219],["Autumn Leaves",371],["Surry With the Fringe on Top",229],["Joe's Avenue",171],["Sassy",311],["Love, I Found You",157],["Gone With the Wind",253]],"kelly-blue":[["Kelly Blue",649],["Softly, as in a Morning Sunrise",391],["Green Dolphin Street",284],["Willow Weep for Me",368],["Keep It Moving",454,"take 4"],["Old Clothes",464]],"the-thumper":[["For Minors Only",296,"stereo"],["Who Needs It",341,"stereo"],["Don't You Know I Care",304,"stereo"],["Two Tees",259,"stereo"],["The Thumper",245,"stereo"],["New Keep",254,"stereo"],["For All We Know",279,"stereo"],["I Can Make You Love Me",213,"stereo"],["Nice People",236,"stereo"]],"kelly-great":[["Wrinkles",492],["Mama G",463],["June Night",505],["What Know",483],["Sidney",238]],"kelly-at-midnite":[["Temperence",452],["Weird Lullaby",432],["On Stage",313],["Skatin'",351],["Pot Luck",413]],"wynton-kelly":[["Come Rain or Come Shine",353],["Make the Man Love Me",219],["Autumn Leaves",371],["The Surrey With the Fringe on Top",229],["Joe's Avenue",171],["Sassy",311],["Love, I've Found You",157],["Gone with the Wind",254]],"on-the-trail":[["On the Trail",307],["Cloak and Dagger",260],["Vanity",280],["All the Things You Are",322],["Gingerbread Box",332],["I Should Care",316],["Projects",482]],"blues-on-purpose":[["Blues on Purpose",450],["If You Could See Me Now",375],["Somebody's Blues",583],["Another Blues",492],["Old Folks",351],["Milestones",323]],"full-view":[["I Want a Little Girl",289],["I Thought",300],["What a Diff'rence a Day Made",295],["Autumn Leaves",239],["Dont' Cha Hear Me Callin' to Ya",273],["On a Clear Day (You Can See Forever)",200],["Scufflin'",190],["Born to Be Blue",254],["Walk on By",197]],"someday-my-prince-will-come":[["Someday My Prince Will Come",291],["Gone With the Wind",255],["Autumn Leaves",311],["Come Rain or Come Shine",292],["Weird Lullabye",432],["Sassy",314],["Wrinkles",485],["On Stage",313],["Char's Blues",291],["Love, I've Found You",157]],"last-trio-session":[["When Love Slips Away",0],["Castilian Waltz (T12)",0],["Say a Little Prayer for Me",0],["Kelly's Blues",0],["Watch What Happens",0],["House of Cards",0],["Light My Fire",0],["Castilian Waltz (T1)",0],["Yesterday",0]],"piano":[["Whisper Not",433],["Action",434],["Dark Eyes",361],["Dark Eyes (alternate take)",324],["Strong Man",319],["Ill Wind",267],["Don't Explain",338],["You Can't Get Away",384]],"interpretations":[["On a Clear Day (interlude)",920],["Hackensack",909],["On Green Dolphin Street",911],["Milestones",945],["Speak Low",969]],"featuring-wynton-kelly":[["Sweet Lorraine",222],["You Don't Know What Love Is",242],["Softly as in a Morning Sunrise",338],["Butts Delight",246],["I Got It Bad",233],["Sylvia",462],["Indiana (Back Home Again in Indiana)",353]],"jazzmen-detroit":[["Afternoon in Paris",345],["You Turned the Tables on Me",278],["Apothegm",317],["Your Host",311],["Cottontail",326],["Tom's Thumb",389]],"jazz-its-magic":[["Two Ton",292],["Medley: It's Magic / My One And Only Love / They Didn't Believe Me",824],["Soul Station",344],["Club Car",438],["Upper Berth",512]],"overseas":[["Relaxin' at Camarillo",200],["Chelsea Bridge",225],["Eclypso",360],["Beat's Up",260],["Skal Brothers",150],["Little Rock",420],["Verdandi",130],["Delarna",275],["Willow Weep for Me",380]],"trio-and-sextet":[["An Oscar for Oscar",458],["Just Friends",221],["Grand Street",363],["Soul Support",314],["Osmosis",633],["Like Someone in Love",239],["BMT Express",377]],"the-tokyo-recital":[["All Day Long",319],["U.M.M.G. (Upper Manhattan Medical Group)",289],["Something to Live For",190],["Main Stem",420],["Daydream",284],["The Intimacy of the Blues",376],["Caravan",411],["Chelsea Bridge",383],["Take the \"A\" Train",318]],"positive-intensity":[["52nd Street Theme",203],["Smooth as the Wind",348],["Passion Flower",262],["Muffin",347],["Verdandi",172],["Ruby My Dear",243],["Bess, You Is My Woman Now",365],["Hustle Bustle",204],["Lament",219]],"eclypso":[["Oleo",245],["Denzil's Best",327],["A Blue Time",370],["Relaxin' at Camarillo",272],["Cup Bearers",223],["Eclypso",741],["Confirmation",364]],"ballads-and-blues":[["Blue Twenty",355],["Scrapple From the Apple",267],["With Malice Towards None",531],["Blues for Sarka",375],["Star Eyes",385],["They Say It’s Spring",352],["Birk’s Works",323]],"something-borrowed-something-blue":[["Bird Song",288],["Good Bait",247],["Peace",374],["Friday the 13th",229],["Something Borrowed, Something Blue",394],["West Coast Blues",402],["Groovin' High",377]],"lonely-town":[["America",355],["Lonely Town",448],["Tonight",224],["It's Love",226],["Lucky to Be Me",256],["Glitter and Be Gay",253],["Make Our Garden Grow",190]],"together-3":[["Dig",270],["If I Should Lose You",479],["Stella by Starlight",351],["I Can't Get Started",377],["Darn That Dream",326],["The Way You Look Tonight",430]],"three-for-all":[["Reets Neet",442],["It's Time to Emulate the Japanese",462],["Talking",287],["Three for All",407],["You're Me",347],["Goodbye Mr. Evans",475]],"the-magnificent-tommy-flanagan":[["Speak Low",374],["Good Morning Heartache",346],["Old Devil Moon",365],["Everything I Love",336],["Change Partners",439],["I Fall in Love Too Easily",300],["Blueish Grey",331],["Just in Time",343]],"giant-steps-in-memory-of-john-coltrane":[["Mr. P.C.",398],["Central Park West",338],["Syeeda's Song Flute",362],["Cousin Mary",434],["Naima",302],["Giant Steps",374]],"im-all-smiles":[["Relaxin' at Camarillo",322,"live, 1983-05-07: Franziskaner Concert Hall, Villingen, West Germany"],["In a Sentimental Mood",459,"live, 1983-05-07: Franziskaner Concert Hall, Villingen, West Germany"],["Someday My Prince Will Come",416,"live, 1983-05-07: Franziskaner Concert Hall, Villingen, West Germany"],["Afternoon in Paris",271,"live, 1983-05-07: Franziskaner Concert Hall, Villingen, West Germany"],["Au Privave",382,"live, 1983-05-07: Franziskaner Concert Hall, Villingen, West Germany"],["I'm All Smiles",306,"live, 1983-05-07: Franziskaner Concert Hall, Villingen, West Germany"],["Rockin' in Rhythm",289,"live, 1983-05-07: Franziskaner Concert Hall, Villingen, West Germany"],["Con Alma",406,"live, 1983-05-07: Franziskaner Concert Hall, Villingen, West Germany"]],"plays-pretty":[["You Go to My Head",232],["Small Hotel",146],["These Foolish Things",200],["Blue Moon",157],["They Can’t Take That Away From Me",157],["You Turned the Tables on Me",187],["I Can’t Get Started",176],["East of the Sun",177]],"oscar-peterson-plays-george-gershwin":[["Man I Love",0],["Fascinatin' Rhythm",0],["It Ain't Necessarily So",0],["Somebody Loves Me",0],["Strike Up The Band",0],["I've Got A Crush On You",0],["I Was Doin' All Right",0],["'S Wonderful",158],["Oh, Lady Be Good",0],["I Got Rhythm",0],["A Foggy Day",0],["Love Walked In",0]],"oscar-peterson-plays-cole-porter":[["What Is This Thing Called Love",191],["Begin The Beguine",192],["I've Got You Under My Skin",150],["Love For Sale",192],["Let's Do It",175],["I Love You",186],["So Near And Yet So Far",201],["Just One Of Those Things",182],["In The Still Of The Night",181],["Night And Day",222],["Ev'ry Time We Say Goodbye",206],["Anything Goes",178]],"oscar-peterson-plays-duke-ellington":[["John Hardy’s Wife",205,"1952-12: Radio Recorders, West Hollywood, CA, USA"],["Sophisticated Lady",181,"1952-12: Radio Recorders, West Hollywood, CA, USA"],["Things Ain’t What They Used to Be",196,"1952-12: Radio Recorders, West Hollywood, CA, USA"],["Sittin’ and Rockin’",225,"1952-12: Radio Recorders, West Hollywood, CA, USA"],["In a Mellow Tone",190,"1952-12: Radio Recorders, West Hollywood, CA, USA"],["I Got It Bad and That Ain’t Good",198,"1952-12: Radio Recorders, West Hollywood, CA, USA"],["Prelude to a Kiss",200,"1952-12: Radio Recorders, West Hollywood, CA, USA"],["Cottontail",233,"1952-12: Radio Recorders, West Hollywood, CA, USA"],["Don’t Get Around Much Anymore",241,"1952-12: Radio Recorders, West Hollywood, CA, USA"],["Take the A Train",199,"1952-12: Radio Recorders, West Hollywood, CA, USA"],["Rockin’ in Rhythm",176,"1952-12: Radio Recorders, West Hollywood, CA, USA"],["Never No Lament",181,"1952-12: Radio Recorders, West Hollywood, CA, USA"]],"recital-by-oscar-peterson":[["Pompton Turnpike",405],["Cherokee",325],["Willow Weep for Me",199],["Soft Winds",379],["Alone Together",147],["Simple Life",338],["Singin' in the Rain",356],["Love You Madly",364],["The Continental",238]],"oscar-peterson-plays-jimmy-mchugh":[["When My Sugar Walks Down the Street",206],["I Can't Believe That You're in Love With Me",214],["Sunny Side of the Street",230],["Don't Blame Me",186],["I'm in the Mood for Love",235],["I Can't Give You Anything but Love",325],["I Couldn't Sleep a Wink Last Night",214],["Digga Digga Doo",304],["You're a Sweetheart",284]],"tenderly":[["Debut",172],["They Didn't Believe Me",176],["Lover, Come Back to Me",172],["Where or When",207],["Three O'Clock in the Morning",220],["All the Things You Are",217],["Tenderly",226],["Oscar's Blues",194],["Little White Lies",190],["In the Middle of a Kiss",193],["Nameless",176],["Two Sleepy People",198]],"oscar-peterson-plays-count-basie":[["Lester Leaps In",240],["Easy Does It",388],["9:20 Special",222],["Jumping At The Woodside",342],["Blues For Basie",213],["Broadway",272],["Blue And Sentimental",149],["Topsy",262],["One O'Clock Jump",350],["Jive At Five",251]],"soft-sands":[["Soft Sands",141],["On the Outside Looking In",154],["It Happens Every Spring",163],["Chanel",161],["You Took Advantage of Me",120],["Why, Oh Why",185],["Song to the Stars",163],["Echoes",159],["I’ve Never Left Your Arms",172],["I Can’t Get Started",178],["Dream on a Summer Night",176],["Susquehanna",163]],"an-evening-with-oscar-peterson":[["Caravan",169],["Summer Nocturne",181],["Salute To Garner",169],["I Get A Kick Out Of You",183],["What's New?",197],["Dark Eyes",229],["What Is It?",210],["The Way You Look Tonight",179],["Minor Blues",220],["Slow Down",0],["How High The Moon",177],["The Nearness Of You",195]],"oscar-peterson-plays-the-duke-ellington-song-book":[["Don’t Get Around Much Anymore",154,"1959-07-14 – 08-09: Universal Recording Studios, Chicago, IL, USA"],["Sophisticated Lady",146,"1959-07-14 – 08-09: Universal Recording Studios, Chicago, IL, USA"],["Rockin’ in Rhythm",136,"1959-07-14 – 08-09: Universal Recording Studios, Chicago, IL, USA"],["Prelude to a Kiss",153,"1959-07-14 – 08-09: Universal Recording Studios, Chicago, IL, USA"],["In a Mellow Tone",224,"1959-07-14 – 08-09: Universal Recording Studios, Chicago, IL, USA"],["Cottontail",145,"1959-07-14 – 08-09: Universal Recording Studios, Chicago, IL, USA"],["Just a Sittin’ and a Rockin’",179,"1959-07-14 – 08-09: Universal Recording Studios, Chicago, IL, USA"],["Things Ain’t What They Used to Be",188,"1959-07-14 – 08-09: Universal Recording Studios, Chicago, IL, USA"],["Take the “A” Train",185,"1959-07-14 – 08-09: Universal Recording Studios, Chicago, IL, USA"],["I’ve Got It Bad and That Ain’t Good",194,"1959-07-14 – 08-09: Universal Recording Studios, Chicago, IL, USA"],["Do Nothin’ Till You Hear From Me",135,"1959-07-14 – 08-09: Universal Recording Studios, Chicago, IL, USA"],["John Hardy’s Wife",154,"1959-07-14 – 08-09: Universal Recording Studios, Chicago, IL, USA"]],"oscar-peterson-plays-porgy-and-bess":[["I Got Plenty O' Nuttin'",386],["I Wants to Stay Here (a.k.a. I Loves You, Porgy)",382],["Summertime",231,"Oscar Peterson"],["Oh Dey's So Fresh and Fine (Strawberry Woman)",56],["Oh Lawd, I'm on My Way!",156],["It Ain't Necessarily So",242,"The Oscar Peterson Trio"],["There's a Boat Dat's Leavin' Soon for New York",434],["Oh Bess, Oh Where's My Bess?",297],["Here Come de Honey Man",71],["Bess, You Is My Woman Now",208]],"oscar-peterson-plays-the-jerome-kern-songbook":[["I Won't Dance",152],["Bill",178],["The Song Is You",184],["A Fine Romance",189],["Can't Help Lovin' Dat Man",165],["Ol' Man River",158],["Long Ago (And Far Away)",155],["Lovely to Look At",168],["Pick Yourself Up",132],["Smoke Gets in Your Eyes",169],["The Way You Look Tonight",221],["Yesterdays",200]],"oscar-peterson-plays-the-harold-arlen-song-book":[["As Long as I Live",146],["Come Rain or Come Shine",157],["Ac-Cent-Tchu-Ate the Positive",122],["Between the Devil and the Deep Blue Sea",163],["I've Got the World on a String",149],["That Old Black Magic",181],["Let's Fall in Love",138],["Stormy Weather",163],["Over the Rainbow",138],["Happiness Is a Thing Called Joe",133],["The Man That Got Away",159],["Ill Wind",152]],"oscar-peterson-plays-the-cole-porter-songbook":[["In the Still of the Night",173,"Ed Thigpen, Oscar Peterson, Ray Brown"],["It's All Right With Me",175],["Love for Sale",211],["Just One of Those Things",145],["I've Got You Under My Skin",172],["Ev'ry Time We Say Goodbye",142],["Night and Day",155],["Easy to Love",158],["Why Can't You Behave",182],["I Love Paris",133,"Ed Thigpen, Oscar Peterson, Ray Brown"],["I Concentrate on You",193],["It's De-Lovely",149]],"chamber-music-of-the-new-jazz":[["New Rhumba",283],["A Foggy Day",266],["All of You",198],["It Ain't Necessarily So",183],["Medley: I Don't Want to Be Kissed (By Anyone but You) / The Alphabet Song",209],["I Get a Kick Out of You",293],["Jeff",295],["Darn That Dream",194],["Spring Is Here",245]],"portfolio-of-ahmad-jamal":[["This Can't Be Love",304],["Autumn Leaves",472],["Ahmad's Blues",239],["Ole Devil Moon",238],["Selertius",188],["It Could Happen to You",257],["Ivy",176],["Tater Pie",196],["Let's Fall in Love",303],["Aki Ukthay",196],["You Don't Know What Love Is",210],["I Didn't Know What Time It Was",274],["So Beats My Heart for You",219],["Gal in Calico",286],["Our Delight",183]],"jamal-at-the-penthouse":[["Comme Çi, Comme Ça",134,"mono"],["Ivy",242,"mono"],["Never Never Land",192,"mono"],["Tangerine",165,"mono"],["Ahmad’s Blues",266,"mono"],["Seleritus",185,"mono"],["I Like to Recognize the Tune",105,"mono"],["I’m Alone With You",194,"mono"],["Sophisticated Gentlemen",257,"mono"]],"the-piano-scene-of-ahmad-jamal":[["Old Devil Moon",225],["Ahmad's Blues",175],["Poinciana",274],["Billy Boy",159],["Will You Still Be Mine",162],["Pavanne",266],["Crazy He Calls Me",298],["The Surrey With the Fringe on Top",171],["Aki and Ukthay",187],["Slaughter on 10th Avenue",292],["A Gal in Calico",157],["It's Easy to Remember",177]],"happy-moods":[["Little Old Lady",318],["For All We Know",168],["Pavanne",348],["Excerpt From the Blues",185],["You'd Be So Easy to Love",204],["Time on My Hands",99],["Rain Check",287],["I'll Never Stop Loving You",186],["Speak Low",298],["Rhumba No. 2",161]],"ahmad-jamal-at-the-blackhawk":[["I'll Take Romance / My Funny Valentine",372],["Like Someone in Love",166],["Falling in Love With Love",255],["The Best Thing for You",277],["April in Paris",255],["The Second Time Around",247],["We Live in Two Diffirent Worlds",264],["Night Mist Blues",405]],"macanudo":[["Montevideo",177],["Bogota",240],["Sugar Loaf at Twilight",194],["Haitian Market Place",177],["Buenos Aires",239],["Bossa Nova Do Marilla",176],["Carnival in Panama",209],["Belo Horizonte",152]],"all-of-you":[["Time on My Hands",382],["Angel Eyes",253],["You Got to My Head",673],["Star Eyes",357],["All of You",307],["You're Blase",207],["What Is This Thing Called Love",373]],"naked-city-theme":[["Naked City Theme",309],["Minor Moods",441],["Haitian Market Place",429],["Beautiful Love",220],["One for Miles",540],["Lollipops and Roses",432]],"rhapsody":[["I Hear a Rhapsody",285],["This Could Be the Start of Something",215],["Then I'll Be Tired of You",232],["Effendi",246],["Invitation",180],["The Shadow of Your Smile (Love Theme From the Sandpiper)",178],["Strange",186],["You Can Be Sure",228],["Concern",357]],"extensions-2":[["Extensions",790],["Dance to the Lady",350],["This Terrible Planet",476],["Whisper Not",430]],"the-roar-of-the-greasepaint-the-smell-of-the-crowd":[["Look at That Face",170],["Where Would You Be Without Me",168],["It Isn't Enough",199],["Who Can I Turn To (When Nobody Needs Me)",169],["Sweet Beginning",185],["This Dream",142],["Feeling Good",171],["My First Love Song",258],["A Wonderful Day Like Today",155],["That's What It Is to Be Young",208],["The Beautiful Land",177]],"heat-wave":[["Heat Wave",217],["April in Paris",202],["Allison",174],["Gloria",173],["St. Thomas",260],["Misty",169],["Maybe September",170],["The Fantastic Vehicle",248],["The Girl Next Door",397]],"cry-young":[["A Beautiful Friendship",186],["Where Is Love",153],["Little Ditty",144],["Who Needs Manhattan",233],["Minor Moods",142],["Cry Young",222],["Nature Boy",193],["There Are Such Things",205],["Call Me Irresponsible",173],["Tropical Breeze",181],["C'est si bon",154]],"the-bright-the-blue-and-the-beautiful":[["Wild Is the Wind",158],["Ballad for Beverly",204],["Of Bass I Love",160],["Yesterdays",160],["I Wish I Knew (How It Would Feel to Be Free)",167],["At Long Last Love",170],["Never Let Me Go",143],["Gypsies in the Wind",175],["Lover Man",168],["By Myself",180]],"the-world-of-cecil-taylor":[["Air",525,"stereo mix"],["This Nearly Was Mine",646,"stereo mix"],["Port of Call",260],["E.B.",540,"stereo mix"],["Lazy Afternoon",883,"stereo mix"]],"live-at-the-cafe-montmartre":[["Trance",530,"live, 1962-11-23: Jazzhus Montmartre, Copenhagen, Denmark"],["Call",533,"live, 1962-11-23: Jazzhus Montmartre, Copenhagen, Denmark"],["Lena",404,"live, 1962-11-23: Jazzhus Montmartre, Copenhagen, Denmark"],["D Trad, That’s What",1276,"live, 1962-11-23: Jazzhus Montmartre, Copenhagen, Denmark"]],"unit-structures":[["Steps",621],["Enter, Evening (Soft Line Structure)",666],["Unit Structure / As of a Now / Section",1067],["Tales (8 Whisps)",434]],"conquistador":[["Conquistador",1077],["With (Exit)",1161]],"nuits-de-la-fondation-maeght-vol-1":[["Second Act of A, Vol. 1, Part 1",1286,"live, 1969-07-29: Fondation Maeght, Saint-Paul-de-Vence, France"],["Second Act of A, Vol. 1, Part 2",1190,"live, 1969-07-29: Fondation Maeght, Saint-Paul-de-Vence, France"]],"jumpin-punkins":[["Jumpin’ Punkins",450],["O.P.",554],["I Forgot",508],["Things Ain’t What They Used to Be",609]],"nuits-de-la-fondation-maeght-vol-3":[["Second Act of A, Vol. 3, Part 1",741,"live, 1969-07-29: Fondation Maeght, Saint-Paul-de-Vence, France"],["Second Act of A, Vol. 3, Part 2",1177,"live, 1969-07-29: Fondation Maeght, Saint-Paul-de-Vence, France"]],"new-york-city-r-and-b":[["O.P.",536],["Cell Walk for Celeste",679],["Cindy’s Main Mood",301],["Things Ain’t What They Used to Be",590]],"innovations":[["That’s What",1276,"live, 1962-11-23: Jazzhus Montmartre, Copenhagen, Denmark"],["Trance",530,"live, 1962-11-23: Jazzhus Montmartre, Copenhagen, Denmark"],["Call",533,"live, 1962-11-23: Jazzhus Montmartre, Copenhagen, Denmark"]],"nuits-de-la-fondation-maeght-vol-2":[["Second Act of A, Vol. 2, Part 1",1100,"live, 1969-07-29: Fondation Maeght, Saint-Paul-de-Vence, France"],["Second Act of A, Vol. 2, Part 2",982,"live, 1969-07-29: Fondation Maeght, Saint-Paul-de-Vence, France"]],"indent":[["Indent: First Layer",820,"live, 1973-03-11: Antioch Theatre, Yellow Springs, OH, USA"],["Indent: Second Layer, Part One",590,"live, 1973-03-11: Antioch Theatre, Yellow Springs, OH, USA"],["Indent: Second Layer, Part Two",230,"live, 1973-03-11: Antioch Theatre, Yellow Springs, OH, USA"],["Indent: Third Layer",1070,"live, 1973-03-11: Antioch Theatre, Yellow Springs, OH, USA"]],"student-studies":[["Student Studies, Part 1",956,"live, 1966-11-30: Paris, France"],["Student Studies, Part 2",654,"live, 1966-11-30: Paris, France"],["Amplitude",1189,"live, 1966-11-30: Paris, France"],["Niggle Feuigle",718,"live, 1966-11-30: Paris, France"]],"solo":[["Choral of Voice (Elesion)",435,"live, 1973-05-29: Iino Hall, Chiyoda, Japan"],["Lono",559,"live, 1973-05-29: Iino Hall, Chiyoda, Japan"],["Asapk in Ame",423,"live, 1973-05-29: Iino Hall, Chiyoda, Japan"],["1st Layer Part of Indent: 1/2 of First Layer",0,"live, 1973-05-29: Iino Hall, Chiyoda, Japan"],["1st Layer Part of Indent: 2nd 1/2 of First Layer",0,"live, 1973-05-29: Iino Hall, Chiyoda, Japan"]],"silent-tongues":[["Abyss (First Movement), Petals & Filaments (Second Movement), Jitney (Third Movement)",1086,"live, 1974-07-02: Montreux Jazz Festival 1974, Montreux, Switzerland"],["Crossing (Fourth Movement) Part One",510,"live, 1974-07-02: Montreux Jazz Festival 1974, Montreux, Switzerland"],["Crossing (Fourth Movement) Part Two",600,"live, 1974-07-02: Montreux Jazz Festival 1974, Montreux, Switzerland"],["After All (Fifth Movement)",572,"live, 1974-07-02: Montreux Jazz Festival 1974, Montreux, Switzerland"],["Jitney No. 2",205,"live, 1974-07-02: Montreux Jazz Festival 1974, Montreux, Switzerland"],["After All No. 2",150,"live, 1974-07-02: Montreux Jazz Festival 1974, Montreux, Switzerland"]],"nachricht-vom-lande":[["Einsamkeiten",1078],["Begegnung auf Moosham",310],["Wechselnde Begegnungen auf Moosham",1618],["Mooshamer Begegnungen (Fortsetzung): „Das Gewitter“",1158],["Mooshamer Begegnungen (Schluß): „Nach dem Gewitter“",436],["Nachklänge - Rückkehr - Zweisamkeit",810]],"so-in-love-2":[["So in Love",376],["Chiconga",206],["Body and Soul",260],["Old Devil Moon",320],["Spring Is Here",323],["Penthouse Party",167],["That's All",200]],"black-fire":[["Pumpkin",0,"mono"],["Subterfuge",0,"mono"],["Black Fire",0,"mono"],["Cantarnos",0,"mono"],["Tired Trade",0,"mono"],["McNeil Island",0,"mono"],["Land of Nod",0,"mono"]],"judgment":[["Siete ocho",540],["Flea Flop",443],["Yokada Yokada",319],["Alfred",427],["Judgment",414],["Reconciliation",444]],"point-of-departure":[["Refuge",732],["New Monastery",420],["Spectrum",582],["Flight 19",250],["Dedication",400]],"smoke-stack":[["Smoke Stack",300],["The Day After",308],["Wailing Wall",346],["Ode to Von",270],["Not So",385],["Verne",349],["30 Pier Avenue",427]],"compulsion":[["Compulsion",855],["Legacy",351],["Premonition",632],["Limbo",617]],"grass-roots":[["Grass Roots",341],["Venture Inward",286],["Mira",380],["Soul Special",503],["Bayou Red",466]],"andrew":[["The Groits",360],["Black Monday",530],["Duplicity",365],["Le Serpent Qui Danse",410],["No Doubt",260],["Symmetry",430]],"lift-every-voice":[["Hey Hey",476],["Lift Every Voice",486],["Two Lullabies",344],["Love Chant",343],["Ghetto Lights",314]],"one-for-one":[["One for One",625],["Didddy Wah",410],["Without Malice",289],["Poinsettia",380],["Illusion",417],["Fragments",300],["Euterpe",436],["Erato",240],["Pax",433],["Eris",640],["Calliope",607]],"spiral":[["Tomorrow",210],["Laverne",360],["The Message",363],["Invitation",445],["Today",285],["Spiral",545],["Quiet Dawn",444]],"live-at-montreux":[["Snake Hip Waltz",697],["Nefertisis",633],["Come Sunday",250],["Relativity",1140]],"hommage":[["East 9th Street",204],["Naked Spirit",380],["Insanity Riff",213],["Sophisticated Lady",322],["Clayton Gone",394],["Vision",231],["Rambling",519]],"blue-black":[["Golden Spook",633],["Mist Flower",448],["Remnants",358],["Blue Black",438],["One For",344]],"from-california-with-love":[["From California With Love",1198],["Reverend Dubop",1121]],"profile":[["Like Someone In Love",329],["Black Coffee",271],["Taboo",296],["I'm Glad There Is You",291],["Gate City Blues",309],["Two Mile Run",353],["Witchcraft",339]],"tender-feelins":[["Bluebird of Happiness",260],["I'm a Fool to Want You",325],["I Love You",274],["When Sunny Gets Blue",308],["The Golden Striker",328],["On Green Dolphin Street",407],["3 A.M.",536]],"at-the-half-note-cafe-volume-2":[["Jeannine",766],["Pure D Funk",369],["Kimyas",719],["When Sunny Gets Blue",350]],"at-the-half-note-cafe-volume-1":[["My Girl Shirl",707],["Soulful Kiddy",607],["A Portrait of Jennie",409],["Cecile",773],["Theme (Pure D. Funk)",114]],"wahoo":[["Amanda",566],["Bedouin",570],["Farewell Machelle",168],["Wahoo",440],["ESP (Extrasensory Perception)",471],["Fly Little Bird Fly",371]],"prairie-dog":[["The Fakir",319],["Prairie Dog",409],["Hush-A-Bye",256],["Soulin'",422],["Little Waltz",368],["Angel Eyes",329]],"sweet-honey-bee":[["Sweet Honey Bee",297],["Sudel",340],["After the Rain",284],["Gaslight",360],["Big Bertha",358],["Empathy",360],["Ready Rudy?",358]],"the-right-touch":[["Chili Peppers",417],["Make It Good",403],["My Love Waits (O Meu Amor Espera)",358],["Los Malos Hombres",397],["Scrap Iron",324],["Rotary",378]],"the-phantom":[["The Phantom",615],["Blues for Alvina",185],["Bunda Amerela (Little Yellow Streetcar)",365],["Los Ojos Alegres (The Happy Eyes)",375],["Say You're Mine",350],["The Moana Surf",445]],"angel-eyes":[["Bags' Groove",303],["Le Carrousel",291],["Angel Eyes",163],["I'm an Old Cowhand",286],["Jeannie",332],["Say You're Mine",327],["Exodus",351],["Le Carrousel (Alternate Take)",258],["I'm an Old Cowhand (Alternate Take)",272],["Say You're Mine (Alternate Take)",329]],"how-insensitive":[["Stella by Starlight",280],["Clara",165],["Give Me Your Love",205],["Cristo Redentor",234],["Little Song",174],["How Insensitive",136],["Sandalia Dela",211],["My Love Waits (O Meu Amor Espera)",277],["Tears",210],["Lamento",173]],"now-hear-this":[["Disapproachment",342],["I'm Tired Cryin' Over You",220],["Tones for Joan's Bones",330],["Amanda",220],["Dad Digs Mom (And Mom Digs Dad)",165],["Minor League",395],["Here's That Rainy Day",260],["Make It Good",340],["The Days of Wine and Roses",355]],"merry-ole-soul":[["Sleigh Ride",385],["The Little Drummer Boy",347],["Have Yourself a Merry Little Christmas",120],["Jingle Bells",310],["Santa Claus Is Coming to Town",247],["Go Tell It on the Mountain",224],["Wassail Song",184],["Silent Night",252],["O Little Town of Bethlehem",74]],"dedication-2":[["Minor Mishap",263],["Number Five (aka Miss Bertha D. Blues)",225],["The Nearness Of You",301],["Apothegm",336],["Lex",346],["Blues For Alvina",431],["Time After Time",407]],"bags-groove-2":[["I'm an Old Cowhand (From the Rio Grande, take 5)",285],["Say You're Mine (take 4)",328],["Le Carrousel (take 3)",291],["Exodus (take 1)",351],["Bags' Groove (take 1)",302],["Jeannine (take 1)",330],["I'm an Old Cowhand (From the Rio Grande, take 3)",271],["Say You're Mine (take 3)",331],["Le Carrousel (alternate take)",254]],"dial-s-for-sonny":[["Dial \"S\" for Sonny",441,"mono"],["Bootin' It",313,"mono take"],["It Could Happen to You",419,"mono"],["Sonny's Mood",518,"mono"],["Shoutin' on a Riff",405,"mono"],["Love Walked In",349,"mono"]],"cool-struttin":[["Cool Struttin’",560],["Blue Minor",617],["Sippin’ at Bells",497],["Deep Night",571]],"sonnys-crib":[["With a Song in My Heart",475,"studio, 1957-09-01"],["Speak Low",411,"studio, 1957-09-01"],["Come Rain or Come Shine",449,"studio, 1957-09-01"],["Sonny's Crib",811,"studio, 1957-09-01"],["News for Lulu",515,"studio, 1957-09-01"]],"leapin-and-lopin":[["Somethin' Special",382],["Deep in a Dream",406],["Melody for C",468],["Eric Walks",339],["Voodoo",459],["Midnight Mambo",431]],"sonny-clark-quintet":[["Royal Flush",541],["Lover",423],["Minor Meeting",413],["Eastern Incident",493],["Little Sonny",394]],"blues-in-the-night":[["Can't We Be Friends?",260],["I Cover the Waterfront",281],["Somebody Loves Me",258],["Dancing in the Dark",212],["Blues in the Night (Alternate Take)",436],["Blues in the Night",359],["All of You",234]],"my-conception":[["Junka",449],["Blues Blue",436],["Minor Meeting",405],["Royal Flush",419],["Some Clark Bars",377],["My Conception",285]],"together-4":[["Once in a While",274],["Pennies From Heaven",198],["Yesterdays",183],["There Will Never Be Another You",269],["Body and Soul",219],["Stella by Starlight",271],["You Go to My Head",414],["Jumping for Jane",189],["Invention",325]],"oakland-1955":[["What's New",435],["Willow Weep for Me",389],["There Will Never Be Another You",410],["D & E",324],["All the Things You Are",257],["But Not for Me",318],["Bags Groove",316],["You Go to My Head",352],["Between the Devil and the Deep Blue Sea",472],["Night in Tunisia",530],["Ow",371],["Theme",191]],"la-session-1956-57":[["Now I Lay Me Down to Dream",0,"mono"],["That’s All",0,"mono"],["Isn’t This a Lovely Way to Spend the Evening?",0,"mono"],["Round Midnight",0,"mono"],["Mambo Las Vegas",0,"mono"],["When Sonny Gets Blues",0,"mono"],["The Way You Look Tonight",0,"mono"]],"quartet":[["Body And Soul",222],["Once In A While",275],["Pennies From Heaven",212],["Stella By Starlight",275],["There Will Never Be Another You",272],["Yesterdays",185],["You Go To My Head",418],["Body And Soul [alt tk]*",221],["Stella By Starlight [Alternative Take 1]*",302],["Stella By Starlight [Alternative Take 2]*",246],["There Will Never Be Another You [Alternative Take]*",289],["Yesterdays [Alternative Take]*",170],["Jumping for Jane*",187],["Invention*",330],["Billie' Blues*",697],["Lover, Come Back To Me*",401]],"the-trio-volume-3-everybody-likes-hampton-hawes":[["Somebody Loves Me",330],["The Sermon",223],["Embraceable You",298],["I Remember You",269],["A Night in Tunisia",233],["Lover, Come Back to Me",313],["Polka Dots and Moonbeams",282],["Billy Boy",183],["Body and Soul",258],["Coolin’ the Blues",257]],"the-trio-volume-2-this-is-hampton-hawes":[["You and the Night and the Music",229],["Stella by Starlight",294],["Blues for Jacque",278],["Yesterdays",297],["Steeplechase",174],["'Round Midnight",323],["Just Squeeze Me",394],["Autumn in New York",324],["Section Blues",253]],"mingus-three":[["Yesterdays",252,"studio, NYC, July 9, 1957, trio"],["Back Home Blues",327,"studio, NYC, July 9, 1957, trio"],["I Can't Get Started",386,"studio, NYC, July 9, 1957, trio"],["Hamp's New Blues",231,"studio, NYC, July 9, 1957, trio"],["Summertime",277,"studio, NYC, July 9, 1957, trio"],["Dizzy Moods",409,"studio, NYC, July 9, 1957, trio"],["Laura",388,"studio, NYC, July 9, 1957, trio"]],"four":[["Yardbird Suite",397],["There Will Never Be Another You",418],["Bow Jest",390],["Sweet Sue",335],["Up Blues",310],["Like Someone in Love",194],["Love Is Just Around the Corner",340]],"for-real":[["Hip",379],["Wrap Your Troubles in Dreams",563],["Crazeology (Little Bennie)",407],["Numbers Game",488],["For Real",683],["I Love You",238]],"green-leaves-of-summer":[["Vierd Blues",325],["The Green Leaves of Summer",375],["Ill Wind",230],["St. Thomas",190],["Secret Love",330],["Blue Skies",320],["The More I See You",330],["G.K. Blues",248]],"curtis-fuller-and-hampton-hawes-with-french-horns":[["Ronnie’s Tune",453],["Roc and Troll",436],["A-Drift",377],["Lyriste",365],["Five Spot",213],["No Crooks",388]],"key-for-two":[["Key for Two",420],["Stella by Starlight",230],["Spring Can Really Hang You Up the Most",155],["Bag's Groove",267],["Lover Comes Back to Me",290],["Fly Me to the Moon",186],["The Theme",176],["Godchild",329],["Three for Two",151]],"the-seance":[["The Seance",477],["Oleo",505],["Easy Street",335],["Suddenly I Thought of You",400],["For Heaven's Sake",313],["My Romance",586]],"anglo-american-jazz-phase-1":[["Jazz Compass",0],["Jazz Rule",0],["Jazz Pause For Hawes",0],["Jazz Angles",0],["Jazz Sequence",0],["Jazz Media",0],["Jazz Curves",0],["Jazz Parallel",0]],"spanish-steps":[["Blues Enough",326],["Sonora",287],["Black Forest",359],["Dangerous",264],["Spanish Steps",193],["My Romance",536]],"im-all-smiles-2":[["I'm All Smiles",459],["Manha de Carnaval",335],["Spring Is Here",312],["The Shadow of Your Smile",605],["Searchin'",632]],"universe":[["Little Bird",77],["Drums For Peace",537],["Love Is Better",161],["Josie Black",495],["Don't Pass Me By",413],["Universe",185],["J.B.'s Mind",558]],"northern-windows":[["Sierra Morena",235],["Go Down Moses",389],["Bach",182],["Web",213],["Tune Axle Grease",307],["C & H Sugar",694]],"memory-lane-live":[["Memory Lane Blues",360],["Blues for J.L.",565],["Feelin' Happy",247],["Shake, Rattle & Roll",298],["Teddy's Blues",800]],"hank-mobley-quintet-2":[["Funk in Deep Freeze",411],["Wham and They're off",464],["Fin de L'affaire",403],["Startin' from Scratch",403],["Stella-wise",440],["Base on Balls",450]],"soul-cycle":[["Sundown Express",409],["Quiet Dawn",451],["Pensativa",388],["My Cherie Amour",253],["Easy Walker",483],["I Should Care",206]],"breakthrough":[["Breakthrough",638],["Sabia",255],["House on Maple Street",403],["Theme From Love Story",374],["Summertime",461],["Early Morning Stroll",487]],"a-night-at-boomers-volume-1":[["Holy Land",411],["This Guy's in Love With You",491],["Cheryl",521],["The Highest Mountain",382],["Down in Brazil",363],["St. Thomas",614],["Bleecker Street Theme",63]],"a-night-at-boomers-volume-2":[["Naima",469],["Stella by Starlight",647],["All the Way",308],["I'll Remember April",666],["Blue Monk",710],["Bleecker Street Theme",63]],"pit-inn":[["Suite Sunday",601],["Con Alma",460],["Without a Song",530],["Suntory Blues",563],["'round Midnight",421],["Fantasy in \"D\"",438],["Bleecker St. Theme",172]],"mobius":[["Blue Trane",604],["Soho",632],["Off Minor",474],["The Maestro",376],["Road Island Red",341]],"eastern-rebellion":[["Bolivia",610],["Naima",519],["5/4 Thing",475],["Bittersweet",414],["Mode for Joe",461]],"eastern-rebellion-2":[["Fantasy in D",409],["The Maestro",277],["Ojos de Rojo",410],["Sunday Suite",1067]],"animation":[["Animation",300],["Jacob's Ladder",344],["Charmed Circle",322],["Another Star",343],["Precious Mountain",299],["March of the Fishman",276],["If It Could Happen",319],["Ala Eduardo",300]],"eastern-rebellion-3":[["3rd Street Blues",480],["Never Never Land",392],["Incognito",246],["Seven minds",525],["Clockwise",356],["Firm Roots",452]],"the-maestro":[["The Maestro",278],["Rhythm-A-Ning",390],["Not in Love",210],["Sabia",382],["In a Sentimental Mood",410],["Blue Monk",289],["Castles",289],["On the Trail",220]],"heart-and-soul":[["Heart and Soul",123],["Django",333],["Frankie and Johnnie",296],["Little Waltz",395],["Telephone",193],["My Funny Valentine",460],["Back to Bologna",252],["Beautiful Friendship",298]],"walton-carter-and-dejohnette":[["Iron Clad",354],["Alone Together",399],["Blue Heart",306],["Ebony",323],["All the Things You Are",370],["A Slight Smile",309],["The Rubber Man",386],["B and A",282]],"it-dont-mean-a-thing-if-you-cant-tap-your-foot-to-it":[["Midnight Waltz",357],["Ain't That Nothin'",358],["Stress and Trauma",323],["Used to Be Jackson",321],["It Don't Mean a Thing If You Can't Tap Your Foot to It",427],["If I Were a Bell",348],["Close Enough for Love",465]],"mal-1":[["Stablemates",296],["Yesterdays",471],["Transfiguration",439],["Bud Study",352],["Dee's Dilemma",422],["Shome",308]],"mal-3-sounds":[["Tension",301],["Ollie's Caravan",511],["The Cattin' Toddler",373],["Portrait of a Young Mother",600],["For Every Man There's a Woman",550]],"the-blues-minus-you":[["The Twister",0],["Empty Street",0],["Dealin'",0],["Blue Gene",0],["Pedal Eyes",0],["Blue Greens n' Beans",0],["Hip Tip",0],["Earthy",0],["Gospel Truth",0],["Wheelin'",0]],"mal-4-trio":[["Splidium-Dow",320],["Like Someone in Love",432],["Get Happy",292],["J.M.'s Dream Doll",258],["Too Close for Comfort",687],["By Myself",298],["Love Span",311]],"moonglow-and-stardust-backgrounds-to-your-favorite-songs-for-singing-and-playing":[["Moonglow",0],["Stardust",0],["Idaho",0],["Sweet Lorraine",0],["Coolypso",0],["Between the Devil and the Deep Blue Sea",0],["Don't Worry 'Bout Me",0],["Sleigh Ride",0],["I Surrender Dear",0]],"impressions":[["Champs-Élysées",382],["All About Us",244],["Ciao!",595],["All the Way",347],["With a Song in My Heart",398],["You Stepped Out of a Dream",302],["C'Est Formidable",220]],"for-singers-n-swingers-sing-or-play-with-the-mal-waldron-trio":[["Taking a Chance on Love",0],["Cabin in the Sky",0],["How About You?",0],["Ruby",0],["Rose Room",0],["Laura",0],["Blue Moon",0],["Over the Rainbow",0],["When I Grow Too Old to Dream",0],["Stairway Tothe Stars",0],["Deep Purple",0],["Try a Little Tenderness",0]],"left-alone":[["Left Alone",367],["Cat Walk",416],["You Don't Know What Love Is",354],["Minor Pulsation",494],["Airegin",432],["The Way He Remembers Billie Holiday",250]],"fun-with-brushes":[["Lady Be Good",0],["Take the \"A\" Train",0],["Sweet Georgia Brown",0],["It's Only a Paper Moon",0],["September in the Rain",0],["St. Louis Blues",0],["I Remember You",0],["All God's Children Got Rhythm",0]],"the-dealers":[["Blue Calypso",537],["Falling in Love With Love",698],["Dealin' #1",600,"take 1"],["Wheelin' #1",625,"studio, 1957-09-20"]],"les-nuits-de-la-negritude":[["Summerday",181,"mono"],["Easy Going",128,"mono"],["All of My Life",188,"mono"],["Ollie’s Caravan",226,"mono"],["Modal-Air",209,"mono"],["Lullaby Chant",150,"mono"],["The Call to Arms",345,"mono"],["Skipper’s Waltz",187,"mono"],["Love-Span",207,"mono"],["Quiet Temple",307,"mono"]],"sing-or-play-the-music-of-jimmy-mchugh":[["I Can't Believe That You're in Love With Me",0],["Don't Blame Me",0],["It's a Most Unusual Day",0],["I'm in the Mood for Love",0],["I Feel a Song Comin' On",0],["Diga Diga Dao",0],["I Must Have That Man",0],["I Can't Give You Anything but Love Baby (Medium Tempo)",0],["Cuban Love Song",0],["You're a Sweetheart",0],["I Can't Give You Anything but Love Baby (Fast Tempo)",0]],"soul-eyes-jazz-live-at-the-domicile-munich":[["Prompt",470],["Soul Eyes",866],["Ruts, Grooves, Graves and Dimensions",702],["Mid-Evil Dance",778]],"spanish-bitch":[["Spanish Bitch",0],["Eleanor Rigby",0],["Black Chant",0],["All That Funk",0]],"the-call-2":[["The Call",1133],["Thoughts",1310]],"introducing-paul-bley":[["Opus 1",253],["(Teapot) Walkin'",273,"studio, Debut, NYC, November 30, 1953"],["Like Someone in Love",248],["Spontaneous Combustion",259],["Split Kick",189],["I Can't Get Started",222]],"footloose":[["When Will the Blues Leave",371],["Floater",391],["Turns",197],["Around Again",250],["Syndrome",432],["Cousins",282],["King Korn",242],["Vashkar",248]],"blood-in-haarlem":[["Blood",1124],["Mister Joy",1433]],"ballads":[["Ending",1044],["Circles",183],["So Hard It Hurts",733]],"paul-bley-nhop":[["Meeting",363],["Mating of Urgency",231],["Carla",261],["Olhos de Gato",333],["Paradise Island",140],["Upstairs",187],["Later",323],["Summer",246],["Gesture Without Plot",333]],"open-to-love":[["Closer",355],["Ida Lupino",455],["Started",321],["Open, to Love",434],["Harlem",207],["Seven",445],["Nothing Ever Was, Anyway",363]],"paul-bley-and-scorpio":[["El Cordobes",273],["Capricorn",331],["King Korn",295],["Dreams",377],["Syndrome",475],["Gesture Without Plot",585],["Ictus",245]],"jaco":[["Vashkar",595],["Poconos",61],["Donkey",388],["Vampira",434],["Overtoned",65],["Jaco",225],["Batterie",312],["King Korn",29],["Blood",92]],"quiet-song":[["Solo",56],["Duet",275],["Play Blue",203],["Clarinet",52],["Yeah, Guitar",228],["Carol",103],["Trio",104],["Goodbye",214],["Laurent",124],["Quit Song",587]],"sonor":[["Little Bells",299],["Landscape",225],["Speed",190],["Recollection",168],["Joined",286],["Sonor",384],["Waltz",214],["Set",229],["Darkness",300],["Tight Rope",80]],"tango-palace":[["Tango Palace",220],["C.G.",189],["Woogie",142],["A.G.B.",248],["But Beautiful",380],["Return Love",331],["Bound",158],["Zebra Walk",175],["Please",290],["Explain",330]],"diane":[["If I Should Lose You",436],["You Go to My Head",422],["How Deep Is the Ocean",319],["Pent-Up House",237],["Everytime We Say Goodbye",474],["Diane",333],["Skidadidlin’",256],["Little Girl Blue",624]],"fragments":[["Memories",446],["Monica Jane",429],["Line Down",438],["Seven",344],["Closer",309],["Once Around the Park",400],["Hand Dance",175],["For the Love of Sarah",346],["Nothing Ever Was, Anyway",362]],"jaco-2":[["Vashkar",595],["Poconos",61],["Donkey",388],["Vampira",434],["Overtoned",65],["Jaco",225],["Batterie",312],["King Korn",29],["Blood",92]],"turns":[["Around Again",341],["Calls",375],["King Korn",365],["Ida Lupino (alternate take)",323],["Ida Lupino",304],["Syndrome",396],["Turns",396],["Ictus",252]],"brubeck-plays-brubeck":[["Swing Bells",220],["Walkin' Line",167],["In Your Own Sweet Way",301],["Two-Part Contention",339],["Weep No More",239],["The Duke",175],["When I Was Young",199],["One Moment Worth Years",296],["The Waltz",230]],"dave-brubeck-and-jay-and-kai-at-newport":[["In Your Own Sweet Way",533],["Two-Part Contention",701],["Take The \"A\" Train",315],["I'm In A Dancing Mood",238],["Lover, Come Back To Me",404],["True Blue Tromboniums",253],["N w p t",192]],"brubeck-a-la-mode":[["Dorian Dance",209],["Peace, Brother",236],["Invention",298],["Lydian Line",325],["Catch-Me-If-You-Can",106],["Frisco Fog",361],["The Piper",167],["Soliloquy",206],["One for the Kids",191],["Ballade",239]],"take-five-at-basin-street-east":[["When I Was Young",176],["In Your Own Sweet Way",184],["Too Young for Growing Old",184],["Ode to a Cowboy",186],["There'll Be No Tomorrow",282],["Melanctha",288],["It's a Raggy Waltz",158],["Oh So Blue",158],["Lord, Lord",331],["Travellin' Blues",180],["Take Five",141],["Easy as You Go",104]],"the-real-ambassadors":[["Everybody's Comin'",106],["Cultural Exchange",278],["Good Reviews",125],["Remember Who You Are",151],["My One Bad Habit",157],["Summer Song",194],["King for a Day",221],["Blow Satchmo",44],["The Real Ambassador",186],["In the Lurch",148],["One Moment Worth Years",258],["They Say I Look Like God",326],["Since Love Had Its Way",151],["I Didn't Know Until You Told Me",178],["Swing Bells; Blow Satchmo; Finale",366]],"time-in":[["Lost Waltz",235],["Softly, William, Softly",342],["Time In",240],["40 Days",282],["Travellin' Blues",360],["He Done Her Wrong",137],["Lonesome",432],["Cassandra",258]],"summit-sessions":[["That Old Black Magic",199],["Raga Theme for Raghu",167],["Men of Old",169],["\"C\" Jam Blues",348],["Our Time of Parting",172],["Blues in the Dark",280],["Allegro Blues",336],["Because All Men Are Brothers",236],["Non-Sectarian Blues",213],["Trav'lin Blues",210],["Theme for Jobim",260],["Lonesome / Summer Song",340],["Koto Song",484]],"truth-is-fallen":[["Prelude / Merciful Men Are Taken Away",665],["Truth Is Fallen",483],["Oh, That My Head Were Waters / Speak Out / I Called and No One Answered",484],["Yea, Truth Faileth / Truth (Planets Are Spinning)",303],["Is the Lord's Hand Shortened? / Arise! Arise!",468]],"two-generations-of-brubeck":[["Circadian Dysrhythmia",206],["Three to Get Ready",261],["Blue Rondo a La Turk",481],["Unsquare Dance",166],["The Holy One",221],["Call of the Wild",178],["Knives",262],["Tin Sink",515],["Thank You (Dziekuje)",333]],"were-all-together-again-for-the-first-time":[["Truth",630],["Unfinished Woman",447],["Koto Song",311],["Take Five",968],["Rotterdam Blues",411],["Sweet Georgia Brown",73]],"brother-the-great-spirit-made-us-all":[["Mr. Broadway",164],["Forty Days",440],["The Duke",168],["It's a Raggy Waltz",356],["Sky Scape",165],["Temptation Boogie",497],["Ragaroni",170],["Christopher Columbus",240]],"all-the-things-we-are":[["Like Someone in Love",383],["In Your Own Sweet Way",460],["All the Things You Are",449],["Jimmy Van Heusen Medley: Deep in a Dream / Like Someone in Love / Here's That Rainy Day / Polka Dots and Moonbeams / It Could Happen to You",1249],["Don't Get Around Much Anymore",167]],"la-fiesta-de-la-posada":[["La fiesta de la posada: Prelude",81],["La fiesta de la posada: La posada",196],["La fiesta de la posada: Processional",66],["La fiesta de la posada: In the Beginning",73],["La fiesta de la posada: Where Is He?",161],["La fiesta de la posada: Gloria",193],["La fiesta de la posada: We Have Come to See the Son of God",84],["La fiesta de la posada: Behold! The Holy One",115],["La fiesta de la posada: Run, Run, Run",102],["La fiesta de la posada: Gold, Frankincense and Myrrh",70],["La fiesta de la posada: My Soul Magnifies the Lord",331],["La fiesta de la posada: Sleep, Holy Infant, Sleep",290],["La fiesta de la posada: In the Beginning",107],["La fiesta de la posada: Neither Death nor Life",90],["La fiesta de la posada: God's Love Made Visible",210],["La fiesta de la posada: La piñata",66]],"moscow-night":[["Three to Get Ready",511],["Theme for June",645],["Give Me a Hit",508],["Unsquare Dance",304],["St. Louis Blues",590],["Take Five",436]],"quiet-as-the-moon":[["Bicycle Built for Two",215],["Linus and Lucy",294],["Forty Days",412],["When I Was a Child",391],["Quiet as the Moon",318],["Cast Your Fate to the Wind",332],["Benjamin",228],["Looking at a Rainbow",227],["The Desert and the Parched Land",322],["Travelin' Blues",522],["Unisphere",204],["When You Wish Upon a Star",442]],"piano-2":[["Blue Skies",177],["Don’t Blame Me",183],["Memories of You",185],["Full Moon and Empty Arms",0],["If I Loved You",0],["For You",0]],"piano-solos-2":[["Embraceable You",0],["Lover Come Back to Me",0],["Always",0],["Sometimes I'm Happy",0],["I've Got You Under My Skin",0],["I Can't Get Started With You",0]],"erroll-garner-at-the-piano":[["On the Sunny Side of the Street",0],["Rosalie",0],["Everything Happens to Me",0],["Stairway to the Stars",0],["I Surrender Dear",0],["I'm in the Mood for Love",0],["All of Me",0],["Cottage for Sale",0]],"piano-moods":[["When Johnny Comes Marching Home",203],["My Heart Stood Still",256],["Long Ago",157],["Poor Butterfly",187],["Spring Is Here",145],["When You're Smiling",224],["It Could Happen to You",225],["I Don't Know Why",206]],"playing-piano-solos-vol-3":[["This Can't Be Love",0],["The Man I Love",0],["Moon Glow",0],["I Want a Little Girl",0],["She's Funny That Way",0],["Until the Real Thing Comes Along",0],["Confessin'",0],["Stormy Weather",0]],"rhapsody-2":[["Flamingo",180],["The Way You Look Tonight",192],["Reverie",181],["Twilight",170],["Skylark",192],["I Can't Give You Anything but Love",192],["Blue and Sentimental",182],["Pavanne",194],["Impressions",195],["Turquoise",174]],"erroll-garner-playing-piano-solos":[["Undecided",0],["Red Sails in the Sunset",0],["I Can't Believe That You're in Love With Me",0],["Stompin' at the Savoy",0],["I Only Have Eyes for You",0],["September Song",0],["Yesterdays",0],["All the Things You Are",0]],"gone-with-garner":[["I've Got You Under My Skin",0],["High Octane",0],["Don't Blame Me",183],["Bouncing With Me",0],["Full Moon and Empty Arms",198],["From C to C",0],["If I Loved You",168],["Fratenality",176]],"erroll-garner-vol-2":[["Laura",0],["Indiana",0],["Cherchez la femme",158],["Lavande",0],["Just You, Just Me",0],["Early in Paris",182],["Tenderly",0],["Someone to Watch Over Me",0]],"piano-solos-3":[["Margie",0],["I'll Be Seeing You",0],["There Is No Greater Love",0],["The Sheik of Araby",0],["I May Be Wrong",177],["Lullaby of the Leaves",0],["Serenade in Blue",0],["Trees",0]],"erroll-garner":[["Take the \"A\" Train",0],["Stars Fell on Alabama",0],["Erroll-A-Garner",0],["Georgia on My Mind",0],["St. Louis Blues",0],["I'm Coming Virginia",0],["Erroll's Peril",0],["My Old Kentucký Home",0]],"solo-flight":[["Cocktails for Two",0],["It Don't Mean a Thing (If It Ain't Got That Swing)",0],["Chopin Impressions",0],["Love Me or Leave Me",0],["With Every Breath I Take",0],["How Come You Do Me Like You Do",0],["Willow Me",0],["Dancing in the Dark",0]],"passport-to-fame-erroll-garners-first-recordings":[["Perdido",166],["Everything Happens to Me",0],["Soft and Warm",0],["Blues I Can’t Forget",190],["I Get a Kick Out of You",182],["I’m in the Mood for Love",175],["Boogie Woogie Boogie",199],["All the Things You Are",221]],"overture-to-dawn-the-apartment-sessions-volume-1":[["I Hear a Rhapsody",502],["You Were Born to Be Kissed",316],["Overture to Dawn",534]],"piano-stylist":[["Garner in Hollywood",0],["Lotus Blues",0],["This Is My Beloved",0],["Until the Real Thing Comes Along",0],["Six P.M.",0],["New York Concerto",0]],"jazz-studio-1":[["Tenderly",0],["Let's Split",0]],"the-hank-jones-quartet-quintet":[["Almost Like Being in Love",280],["An Evening at Papa Joe's",914],["An' Then Some",458],["Summer's Gone",436],["Don't Blame Me",392]],"flutes-and-reeds":[["Shorty George",0],["Bouncin' With Boots",678],["That's a Woman",200],["Doin' the Thing",412],["Blues in a Cold Water Flat",312],["Stereophonic",189]],"the-trio-with-guests":[["Little Girl Blue",337],["Bluebird",895],["How High the Moon",362],["Hank's Pranks",288],["Alpha",311],["Wine and Brandy",328]],"happenings":[["Broadwalk Samba",179],["Winchester Cathedral",147],["Mas Que Nada (Pow Pow Pow)",159],["Lullaby of Jazzland",155],["Jazztime, U.S.A.",143],["Cul-De-Sac",189],["Happenings",194],["Lou's Good Dues Blues",266],["Fugue Tone",270],["Spy With a Cold Nose",194],["Funky but Blues",174]],"bop-redux":[["Yardbird Suite",325],["Confirmation",390],["Ruby, My Dear",236],["Relaxin’ with Lee",303],["Bloomdido",255],["’Round Midnight",394],["Moose the Mooche",346],["Monk’s Mood",141]],"harlem-on-parade-77":[["Doc and Dick",325],["I'll Wind",334],["Oliver's Movements",612],["Budd and Buddy Blues",237],["When I Been Drinking",248],["Yesterdays",442],["Silver and Gold",272]],"the-trio":[["’S Wonderful",304],["Queen of Hearts",238],["Mona’s Feeling Lonely",324],["Right Here, Right Now",360],["I’ll Remember April",336],["Oh, What a Beautiful Morning",287],["Lullaby of the Leaves",180],["Reunion",260],["Hank You Thank",303]],"compassion":[["A Foggy Day",324],["Angel Face",388],["Alan's Allies",229],["Hank's Blues",359],["Yours Is My Heart Alone",389],["Compassion",499],["Come to Me",385]],"a-song-for-you":[["A Song for You",358],["What Are You Doing the Rest of Your Life",350],["Two Different Worlds",451],["My Funny Valentine",274],["All in Love Is Fair",233],["The Very Thought of You",381],["Wave",293],["Dark Shadows",652]],"groovin-high":[["Algo Bueno",229],["Anthropology",335],["Sippin’ at Bells",284],["Blue Monk",155],["Groovin’ High",325],["I Mean You",352],["Jackie-Ing",282]],"an-evening-with-two-grand-pianos":[["Stompin' at the Savoy",308],["Saint Louis Blues",377],["Confirmation",308],["Tears From the Children",330],["Willow Weep for Me",310],["Billie's Bounce",330],["Odds Against Tomorrow",364],["I'll Remember April",332]],"aint-misbehavin":[["Ain’t Misbehavin’",396],["Lounging at the Waldorf",378],["Mean to Me",339],["The Joint Is Jumpin’",268],["Honeysuckle Rose",362],["Squeeze Me",506]],"lionel-hampton-featuring-hank-jones-whos-who-in-jazz-presents":[["Undecided",312],["On Green Dolphin Street",300],["I Found a New Baby",290],["Ain't Misbehavin'",254],["Blues for Hamp",388],["Volare",342],["This Could Be the Start of Something New",315]],"moods-unlimited":[["Yesterdays",429],["There Is No Greater Love",467],["All the Things You Are",432],["In a Sentimental Mood",807],["Night and Day",478]],"anatomy-of-a-south-african-village":[["Anatomy of a South African Village",911],["Light Blue",416,"live, 1965-01-30: Jazzhus Montmartre, Copenhagen, Denmark"],["Tintinyana",271,"live, 1965-01-30: Jazzhus Montmartre, Copenhagen, Denmark"],["Honey",361],["'Round Midnight",390,"live, 1965-01-30: Jazzhus Montmartre, Copenhagen, Denmark"]],"hamba-khale":[["The Aloe and the Wild Rose",860],["Hamba Khale",125],["To Elsa / 81st Street",905]],"african-piano":[["Bra Joe From Kilimanjaro",671],["Selby That the Eternal Spirit Is the Only Reality",143],["The Moon",488],["Xaba",40],["Sunset in Blue",265],["Kippy",305],["Jabulani - Easter Joy",126],["Tintiyana",282],["Flute Behold the Night and Day Gently They Give Way to Each Other Dear Brother",0]],"peace":[["Shrimp Boats",710],["Salaam (Peace)",126],["Cherry",310],["Tintinyana",720],["Just a Song",249],["Little Boy",170]],"dollar-brand-3":[["African Sun",370],["Bra Joe From Kilimanjaro",370],["Old Folks",300],["Rolling",445],["You Are Too Beautiful",355],["Memories of You",295]],"this-is-dollar-brand":[["Honeysuckle Rose",236],["Resolution",292],["Knight’s Night",345],["Mood Indigo / Don’t Get Around Much Anymore / Take the “A” Train",516],["Monk’s Mood",288],["You Are Too Beautiful",370],["Little Niles",369],["Pye R Squared",177],["On the Banks of Allen Waters",342],["Reflections",252],["Which Way",191]],"sangoma":[["The Aloe and the Wild Rose",810],["Fats, Duke and the Monk",683],["Ancient Africa",1170]],"mannenberg-is-where-its-happening":[["Mannenberg",816,"aka Cape Town Fringe"],["The Pilgrim",780]],"african-breeze":[["Nim Vlula (The Rain Song)",206],["Msunduza",130],["Salaam (Peace)",125],["Ancient Africa",685],["Salaam (Peace)",86],["Single Petal of a Rose",62],["Come Sunday",100],["Monk From Harlem",313],["African Sun",260],["Tintinyana",371]],"african-sketchbook":[["Air",274],["Salaam - Peace - Hamba Kahle",141],["Slave Bell",77],["The Stride",235],["Mamma",118],["Krotoa",69],["Machopi",92],["Tokai",400],["The Dream",185],["The Aloe and the Wild Rose",293],["Tariq",103],["Nkosi",205],["African Sun",428],["Salaam - Peace - Hamba Kahle",138]],"ancient-africa":[["Medley (Bra Joe From Kilimanjaro, Gwangwa, Mamma, Tokai, [untitled], Llanga, Cherry, African Sun)",1385,"live, 1972-06: Jazzhus Montmartre, Copenhagen, Denmark"],["Medley (Tintinyana, Xaba, Peace - Salaam- Hamba Khale, Nimvula, Koisan)",1315,"live, 1972-06: Jazzhus Montmartre, Copenhagen, Denmark"]],"african-space-program":[["Tintinyana, First Part",418],["Tintinyana, Second Part",780],["Jabulani - Easter Joy",1368]],"ode-to-duke-ellington":[["Impressions on a Caravan",308],["Solitude",260],["Ode to Duke",308],["In a Sentimental Mood",263],["What Really Happened in the Cornfield Is That the Birds Made Music All the Day and So I Let a Song Go Out of My Heart at Duke’s Place",393],["Two Spirituals: From Africa: Saduva / From America: Come Sunday",390],["Rose Got It Bad in Harlem: A Single Petal of a Rose / I Got It Bad / Drop Me Off in Harlem",359]],"underground-in-africa":[["Kalahari",1380],["Ornette's Cornet (In Tribute to Ornette Coleman)",324],["All Day & All Night Long",328],["Gwidza (In Memory of Campbel Gwidza)",281]],"good-news-from-africa":[["Ntsikana’s Bell",364],["Msunduza",277],["Good News /Swazi /Waya-Wa-Egoli",446],["Adhan and Allah-O-Akbar",250],["The Pilgrim",584],["Moniebah / The Pilgrim",715]],"the-incredible-jimmy-smith-at-the-organ-volume-3":[["Judo Mambo",329],["Willow Weep for Me",339],["Lover Come Back to Me",400],["Well, You Needn't",377],["Fiddlin' the Minors",307],["Autumn Leaves",282],["I Cover the Waterfront",216]],"a-new-sound-a-new-star-jimmy-smith-at-the-organ-volume-1":[["The Way You Look Tonight",300],["You Get 'Cha",261],["Midnight Sun",263],["Lady Be Good",345],["The High and the Mighty",259],["But Not for Me",267],["The Preacher",272],["Tenderly",233],["Joy",194]],"a-new-sound-a-new-star-jimmy-smith-at-the-organ-volume-2":[["The Champ",513],["Bayou",290],["Deep Purple",432],["Moonlight in Vermont",270],["Ready 'n Able",388],["Turquoise",250],["Bubbis",269]],"at-club-baby-grand-wilmington-delaware-volume-2":[["Caravan",621],["Love Is a Many-Splendored Thing",646],["Get Happy",446],["It's Alright With Me",712]],"at-club-baby-grand-wilmington-delaware-volume-1":[["Sweet Georgia Brown",575],["Where or When",558],["The Preacher",706],["Rosetta",606]],"the-sounds-of-jimmy-smith":[["There Will Never Be Another You",338],["The Fight",308],["Blue Moon",526],["All the Things You Are",339],["Zing Went the Strings of My Heart",518],["Somebody Loves Me",313]],"jimmy-smith-at-the-organ-plays-pretty-just-for-you":[["The Nearness of You",346],["The Jitterbug Waltz",296],["East of the Sun",366],["Autumn in New York",264],["Penthouse Serenade",328],["The Very Thought of You",270],["I Can’t Get Started",288],["Old Devil Moon",340]],"jimmy-smith-at-the-organ-volume-1":[["Summertime",274],["There's a Small Hotel",716],["All Day Long",634],["Yardbird Suite",537]],"a-date-with-jimmy-smith-volume-2":[["I Let a Song Go Out of My Heart",1021],["I'm Getting Sentimental Over You",253],["Groovy Date",780]],"a-date-with-jimmy-smith-volume-1":[["Falling in Love With Love",709],["How High the Moon",347],["Funk's Oats",932]],"house-party":[["Au Privave",910],["Lover Man",421],["Just Friends",916],["Blues After All",367]],"jimmy-smith-at-the-organ-volume-2":[["Plum Nellie",463],["Billie's Bounce",506],["The Duel",628],["Buns a Plenty",417]],"home-cookin":[["See See Rider",400],["Sugar Hill",324],["I Got a Woman",237],["Messin' Around",362],["Gracie",362],["Come on Baby",415],["Motorin' Along",311]],"the-sermon":[["The Sermon",1210],["J.O.S.",714],["Flamingo",480]],"crazy-baby":[["When Johnny Comes Marching Home",479],["Makin' Whoopee",299],["A Night in Tunisia",341],["Sonnymoon for Two",439],["Mack the Knife",301],["What's New",231],["Alfredo",270]],"testifying":[["Testifying",595],["When I Grow Too Old to Dream",318],["Exercise for Chihuahuas",458],["Falling in Love With Love",307],["Some Thorny Blues",383],["Wee Dot",427],["Flamingo",323]],"young-blues":[["Young Blues",388],["A Midnight Angel",144],["African Blues",295],["Little White Lies",255],["Minor Dream",304],["Something New, Something Blue",445],["Nica's Dream",400]],"groove-street":[["Groove Street",297],["I Found a New Baby",329],["Sweet Lorraine",567],["Gettin' Into It",867],["Talkin' 'Bout J.C.",356]],"into-somethin":[["Tyrone",580],["Plaza de Toros",579],["Paris Eyes",402],["Backup",519],["Ritha",405]],"unity":[["Zoltan",457],["Monk's Dream",345],["If",402],["The Moontrane",438],["Softly as in a Morning Sunrise",381],["Beyond All Limits",362]],"of-love-and-peace":[["Pavanne",854],["Of Love and Peace",395],["Seven Steps to Heaven",620],["Falaq",609]],"contrasts":[["Majestic Soul",715],["Evening",430],["Major Affair",225],["Wild Is the Wind",285],["Tender Feelings",410],["Means Happiness",280]],"heaven-on-earth":[["The Infant",357],["The Cradle",298],["The Hereafter",514],["Heaven on Earth",364],["Call Me",447],["My Funny Valentine",281]],"larry-youngs-fuel":[["Fuel for the Fire",367],["I Ching (Book of Changes)",385],["Turn Off the Lights",423],["Floating",253],["H + J = B (Hustle + Jam = Bread)",379],["People Do Be Funny",222],["New York Electric Street Music",512]],"spaceball":[["Moonwalk",300],["Startripper",284],["Sticky Wicket",566],["Flytime",290],["Spaceball",307],["Message From Mars",449],["I'm Aware of You",309]],"the-magician":[["Space Soldier",219],["Peace Talk",553],["Love Drops",347],["Top of the World",251],["The Magician",557],["Help is on the Way",175]],"mother-ship":[["Mother Ship",455],["Street Scene",413],["Visions",401],["Trip Merchant",771],["Love Drops",425]],"wizard-of-the-vibes":[["Tahiti",206],["Lillie",192],["Criss Cross",182],["Willow Weep for Me",190],["What's New",177],["Bags' Groove",161],["On the Scene",195],["Eronel",192]],"milt-jackson-quartet":[["Wonder Why",327],["My Funny Valentine",282],["Moonray",304],["The Nearness Of You",244],["Stonewall",465],["I Should Care",257]],"opus-de-jazz":[["Opus de Funk",808],["Opus Pocus",451],["You Leave Me Breathless",391],["Opus and Interlude",391]],"miles-davis-and-milt-jackson-quintet-sextet":[["Dr. Jackle",534],["Bitty Ditty",397],["Minor March",498],["Changes",430]],"roll-em-bags":[["Conglomeration",175],["Bruz",174],["You Go To My Head",178],["Roll 'Em Bags",163],["Faultless",159],["Hey, Frenchy",159],["Come Rain Or Come Shine",342],["Fred's Mood",389],["Wild Man",341]],"ballads-and-blues-2":[["So in Love",191],["These Foolish Things",266],["Solitude",279],["The Song Is Ended",279],["They Didn't Believe Me",224],["How High the Moon",372],["Gerry's Blues",300],["Hello",224],["Bright Blues",371]],"the-jazz-skyline":[["Lover",470],["Can't Help Lovin' That Man",281],["The Lady Is a Tramp",442],["Angel Face",402],["Sometimes I'm Happy",439],["What's New",232]],"plenty-plenty-soul":[["Plenty, Plenty Soul",573,"mono"],["Boogity Boogity",295,"mono"],["Heartstrings",293,"mono"],["Sermonette",323,"mono"],["The Spirit-Feel",262,"mono"],["Ignunt Oil",335,"mono"],["Blues at Twilight",406,"mono"]],"school-days":[["Oh, Lady Be Good",163],["Pop's Confessin'",214],["Nobody Knows",160],["Bopsie's Blues",154],["I Couldn't Beat the Rap",179],["School Days",191],["I'm in a Mess",134],["Umbrella Man",147],["Love Me, Pretty Baby",184],["We Love to Boogie",172,"studio, 1951-03-01: Detroit, MI, US"]],"soul-brothers":[["Soul Brothers",575],["How Long Blues",556],["Cosmic Ray",324],["Blue Funk",487],["Bags' Guitar Blues",387]],"bags-and-flutes":[["Bags' New Groove",355,"mono"],["Sandy",236,"mono"],["Midget Rod",341,"mono"],["I'm Afraid the Masquerade Is Over",221,"mono"],["Ghana",330,"mono"],["Sweet and Lovely",284,"mono"],["Connie's Blues",585,"mono"]],"bean-bags":[["Close Your Eyes",414,"mono"],["Stuffy",346,"mono"],["Don’t Take Your Love From Me",292,"mono"],["Get Happy",332,"mono"],["Sandra’s Blues",402,"mono"],["Indian Blues",367,"mono"]],"bags-opus":[["Ill Wind",269],["Blues for Diahann",446],["Afternoon in Paris",363],["I Remember Clifford",356],["Thinking of You",265],["Whisper Not",377]],"the-ballad-artistry-of-milt-jackson":[["The Cylinder",165,"mono"],["Makin' Whoopee",182,"mono"],["Alone Together",290,"mono"],["Tenderly",269,"mono"],["Don't Worry 'Bout Me",242,"mono"],["Nuages",218,"mono"],["Deep in a Dream",219,"mono"],["I'm a Fool to Want You",279,"mono"],["The Midnight Sun Will Never Set",228,"mono"],["Tomorrow",202,"mono"]],"bags-and-trane":[["Bags & Trane",446,"studio, 1959-01-15: original stereo master recording"],["Three Little Words",450,"studio, 1959-01-15: original stereo master recording"],["The Night We Called It a Day",260,"studio, 1959-01-15: original stereo master recording"],["Be-Bop",482,"studio, 1959-01-15: original stereo master recording"],["The Late Late Blues",576,"studio, 1959-01-15: original stereo master recording"]],"components":[["Components",386],["Tranquillity",303],["Little B's Poem",311],["West 22nd Street Theme",283],["Movement",452],["Juba Dance",324],["Air",288],["Pastoral",122]],"dialogue":[["Catta",437],["Idle While",441],["Les Noirs Marchent",397],["Dialogue",598],["Ghetto Lights",372]],"happenings-2":[["Aquarian Moon",465],["Bouquet",491],["Rojo",363],["Maiden Voyage",352],["Head Start",317],["When You Are Near",232],["The Omen",420]],"total-eclipse":[["Herzog",398],["Total Eclipse",538],["Matrix",409],["Same Shame",573],["Pompeian",533]],"stick-up":[["Una muy bonita",385,"studio, 1966-07-14: Blue Note tk. 36 master take"],["8/4 Beat",415],["Summer Nights",415],["Black Circle",416,"studio, 1966-07-14: Blue Note tk 40, master take"],["Verse",570,"studio, 1966-07-14: Blue Note tk 16, master take"],["Blues Mind Matter",212]],"now":[["Slow Change",430],["Hello to the Wind",355],["Now",162],["The Creators",752],["Black Heroes",420]],"head-on":[["At the Source: Ashes & Rust / Eucalyptus / Obsidian",500],["Many Thousands Gone",677],["Mtume",505],["Clockwork of the Spirits",436],["Togo Land",943],["Jonathan",594],["Hey Harold",1059]],"san-francisco":[["Goin' Down South",425],["Prints Tie",444],["Jazz",318],["Ummh",462],["Procession",340],["A Night in Barcelona",440]],"natural-illusions":[["When You're Near",262],["The Thrill Is Gone",263],["Sophisticated Lady",369],["Rain Every Thursday",224],["The Folks Who Live on the Hill",299],["Lush Life",335],["Shirl",316]],"live-at-montreux-2":[["Anton’s Bail",761],["The Moontrane",647],["Farallone",805],["Song of Songs",844]],"cirrus":[["Rosewood",460],["Even Later",537],["Wrong or Right",447],["Zuri Dance",505],["Cirrus",438]],"linger-lane":[["People Make the World Go Round",526],["Theme from \"M*A*S*H\"",269],["NTU",351],["Manzanita",239],["Mountain Caravan",335],["Silver Rondo",167]],"montara":[["Camel Rise",335],["Montara",298],["(Se Acabo) La Malanga",257],["Love Song",337],["Little Angel",235],["Yuyo",402],["Oye Como Va",308]],"waiting":[["Waiting",425],["Prime Thought",430],["Roses Poses",390],["Don't Be Afraid (To Fall in Love Again)",437],["Searchin' the Trane",578],["Hangin' Out (With You)",268]],"the-view-from-the-inside":[["Later, Even",228],["Houston St., Thursday Afternoon",383],["Same Shame",617],["Love Can Be Many Things",287],["Song for Annie",385],["Laugh, Laugh Again",255],["For Heaven's Sake",392]],"montgomeryland":[["Monk's Shop",238],["Summertime",294],["Falling in Love",377],["Renie",213],["Far Wes",355],["Leila",211],["Old Folks",398],["Wes' Tune",250]],"the-incredible-jazz-guitar-of-wes-montgomery":[["Airegin",270],["D-Natural Blues",325],["Polka Dots and Moonbeams",285],["Four on Six",377],["West Coast Blues",447],["In Your Own Sweet Way",296],["Mr. Walker (Renie)",275],["Gone With the Wind",383]],"movin-along":[["Movin' Along",340],["Tune-Up",279],["Ghost of a Chance",307],["Sandu",201],["Body and Soul",438],["So Do It!",364],["Says You",297]],"so-much-guitar":[["Twisted Blues",345],["Cotton Tail",223],["I Wish I Knew",332],["I'm Just a Lucky So and So",359],["Repetition",241],["Somethin' Like Bags",291],["While We're Young",140],["One for My Baby (And One More for the Road)",461]],"bags-meets-wes":[["“S.K.J.”",314,"master take 7"],["Stablemates",340,"master take 4"],["Stairway to the Stars",214,"master take 6"],["Blue Roz",283,"master take 4"],["Sam Sack",363,"master take 3"],["Jingles",416,"master take 9"],["Delilah",367,"master take 4"]],"full-house":[["Full House",555],["I've Grown Accustomed to Her Face",210],["Blue 'n' Boogie",581],["Cariba",582,"take 2 - master"],["Come Rain or Come Shine",421],["S.O.S.",302,"master take 3"]],"boss-guitar":[["Besame Mucho",392],["Dearly Beloved",292],["Days of Wine and Roses",230],["The Trick Bag",267],["Canadian Sunset",308],["Fried Pies",405],["The Breeze and I",251],["For Heaven's Sake",279]],"fusion":[["All the Way",156],["Pretty Blue",218],["In the Wee Small Hours of the Morning",169],["Prelude to a Kiss",185],["The Girl Next Door",186],["My Romance",148],["God Bless the Child",196],["Tune-Up",192],["Somewhere",206],["Baubles, Bangles and Beads",139]],"movin-wes":[["Caravan",159],["People",263],["Movin' Wes (Part I)",212],["Moca Flor",193],["Matchmaker, Matchmaker",173],["Movin' Wes (Part II)",175],["Senza fine",208],["Theodora",238],["In and Out",174],["Born to Be Blue",221],["West Coast Blues",192]],"smokin-at-the-half-note":[["No Blues",776,"live, 1965-06-24: The Half Note, New York, NY, USA"],["If You Could See Me Now",507,"live, 1965-06-24: The Half Note, New York, NY, USA"],["Unit 7",406],["Four on Six",405],["What’s New?",376]],"bumpin":[["Bumpin’",400],["Tear It Down",190],["A Quiet Thing",207],["Con Alma",205],["Love Theme From “the Sandpiper” (The Shadow of Your Smile)",135],["Mi Cosa",195],["Here’s That Rainy Day",290],["Musty",252]],"straight-no-chaser-2":[["Straight, No Chaser",485],["Just Friends",541],["In a Mellow Tone",877],["We Got Rhythm",492],["The Theme",356]],"tequila":[["Tequila",198],["Little Child (Daddy Dear)",146],["What the World Needs Now Is Love",294],["The Big Hurt",269],["Bumpin' on Sunset",286],["How Insensitive (aka Insensatez)",286],["The Thumb",284],["Midnight Mood",321]],"jimmy-and-wes-the-dynamic-duo":[["Down by the Riverside",605],["Happy-Go-Lucky Local (aka Night Train)",411],["James and Wes",495],["13 (Death March)",324],["Baby, It’s Cold Outside",358]],"california-dreaming":[["California Dreamin'",188],["Sun Down",360],["Oh You Crazy Moon",220],["More, More Amor",170],["Without You",180],["Winds of Barcelona",187],["Sunny",240],["Green Peppers",145],["Mr. Walker",215],["South of the Border (Down Mexico Way)",195]],"space-flight":[["Dig a Little Deeper",226],["We Don't Know",171],["Caramu",221],["Ruby",236],["Gigi Blues",241],["Space Flight",159],["Mad Lad",136],["Funky Blues",151],["Big Willie",202],["My Babe",252]],"sunday-mornin":[["Freedom March",519],["Sunday Mornin'",238],["Exodus",418],["God Bless the Child",440],["Come Sunrise",271],["So What",585]],"grants-first-stand":[["Miss Ann's Tempo",341],["Lullaby of the Leaves",464],["Blues for Willarene",430],["Baby's Minor Lope",440],["'Tain't Nobody's Business If I Do",268],["A Wee Bit o' Green",469]],"reaching-out":[["Reaching Out",330,"take 4"],["Our Miss Brooks",420,"take 4"],["A Flick of a Trick",506,"take 1"],["One for Elena",373,"take 5"],["Baby You Should Know It",564,"take 3"],["Falling in Love With Love",329,"take 1"]],"green-street":[["No. 1 Green Street",442,"stereo"],["’Round About Midnight",424,"stereo"],["Grant’s Dimensions",477,"stereo"],["Green With Envy",587,"stereo"],["Alone Together",435,"stereo"]],"feelin-the-spirit":[["Just a Closer Walk With Thee",448],["Joshua Fit De Battle Ob Jericho",485],["Nobody Knows the Trouble I've Seen",371],["Go Down Moses",451],["Sometimes I Feel Like a Motherless Child",544]],"am-i-blue":[["Am I Blue",416],["Take These Chains From My Heart",372],["I Wanna Be Loved",459],["Sweet Slumber",437],["For All We Know",839]],"the-latin-bit":[["Mambo Inn",0,"mono"],["Besame Mucho",0,"mono"],["Mama Inez",0,"mono"],["Brazil",0,"mono"],["Tico Tico",0,"mono"],["My Little Suede Shoes",0,"mono"]],"idle-moments":[["Idle Moments",896],["Jean de Fleur",410],["Django",524],["Nomad",737]],"talkin-about":[["Talkin' About J.C.",704],["People",448],["Luny Tune",463],["You Don't Know What Love Is",458],["I'm an Old Cowhand",390]],"his-majesty-king-funk":[["The Selma March",511],["Willow Weep for Me",602],["The Cantaloupe Woman",295],["That Lucky Old Sun (Just Rolls Around Heaven All Day)",321],["Daddy Grapes",275]],"i-want-to-hold-your-hand":[["I Want to Hold Your Hand",441],["Speak Low",434],["Stella by Starlight",390],["Corcovado",358],["This Could Be the Start of Something",427],["At Long Last Love",438]],"street-of-dreams":[["I Wish You Love",526],["Lazy Afternoon",466],["Street of Dreams",545],["Somewhere in the Night",481]],"goin-west":[["On Top of Old Smokey",424],["I Can't Stop Loving You",206],["Wagon Wheels",383],["Red River Valley",366],["Tumbling Tumbleweeds",660]],"alive":[["Let The Music Take Your Mind",510,"live, 1970-08-15: Cliché Lounge, Newark, NJ, USA"],["Time to Remember",630],["Sookie, Sookie",660,"live, 1970-08-15: Cliché Lounge, Newark, NJ, USA"],["Down Here on the Ground",405,"live, 1970-08-15: Cliché Lounge, Newark, NJ, USA"]],"kenny-burrell":[["Get Happy",243],["But Not for Me",230],["Mexico City",363],["Moten Swing",368],["Cheeta",283],["Now See How You Are",354],["Phinupi",282,"mono, studio, 1956-03-12: Audio-Video Studios, New York, NY, USA"],["How About You?",315]],"north-south-east-wess":[["What'd Ya Say",586],["Dill Pickles",369],["Dancing on the Ceiling",451],["Hard Sock Dance",460],["Salvation",232],["Lazy Sal",371]],"opus-in-swing":[["Monday Stroll",258],["East Wind",310],["Wess Side",299],["Southern Exposure",407],["Woolafunt's Lament",422],["Over The Rainbow",358],["Kansas City Side",508]],"introducing-kenny-burrell":[["This Time the Dream's on Me",300,"mono"],["Fugue 'n Blues",408,"mono"],["Takeela",259,"mono"],["Weaver of Dreams",283,"mono"],["Delilah",364,"mono"],["Rhythmorama",388,"mono"],["Blues for Skeeter",485,"mono"]],"2-guitars":[["Blue Duke",530],["Dead Heat",247],["Pivot",313],["Close Your Eyes",290],["Little Melonae",569],["This Way",745],["Out of Nowhere",271]],"all-day-long":[["All Day Long",1102],["Slim Jim",452],["Say Listen",405],["A.T.",405]],"john-jenkins-with-kenny-burrell":[["From This Moment On",459],["Motif",377],["Everything I Have Is Yours",372],["Sharon",469],["Chalumeau",358],["Blues for Two",284],["Sharon (Stereo TK)",389],["Chalumeau (Stereo TK)",358]],"all-night-long":[["All Night Long",1032,"Kenny Burrell composition"],["Boo-Lu",408],["Flickers",374],["Lil' Hankie",503]],"after-hours":[["Steamin'",569],["Blue Jelly",686],["Count One",476],["Empty Street",758]],"kenny-burrell-2":[["Don’t Cry Baby",500],["Drum Boogie",557],["Strictly Confidential",389],["All of You",381],["Perception",366]],"blue-lights-volume-1":[["Yes Baby",0,"mono"],["Scotch Blues",0,"mono"],["Autumn in New York",0,"mono"],["Caravan",0,"mono"]],"blue-lights-volume-2":[["Rock Salt",683],["The Man I Love",407],["Chuckin'",734],["Phinupi",587,"stereo, studio, 1958-05-14: Manhattan Towers, New York, NY, USA"]],"on-view-at-the-five-spot-cafe":[["Birks' Works",588,"live"],["Hallelujah",703,"live"],["Lady Be Good",599,"live"],["Lover Man",502,"live"],["36-23-36",228,"live"]],"weaver-of-dreams-2":[["I'll Buy You a Star",130],["Weaver of Dreams",146],["The More I See You",171],["I'm Just a Lucky So and So",176],["A Fine Romance",123],["Until the Real Thing Comes Along",182],["The Blues Is Awful Mean",157],["That Old Feeling",208],["If I Had You",126],["Hootchie-Koo",236],["Afternoon in Paris",258],["Like Someone in Love",132]],"kenny-burrell-and-john-coltrane":[["Freight Trane",441,"studio, 1958-03-07: original mono master recording"],["I Never Knew",425,"studio, 1958-03-07: original mono master recording"],["Lyresto",345,"studio, 1958-03-07: original mono master recording"],["Why Was I Born",194,"studio, 1958-03-07: original mono master recording"],["Big Paul",845,"studio, 1958-03-07: original mono master recording"]],"western-suite":[["Western Suite I. Pony Express",353,"stereo"],["Western Suite II. Apaches",254,"stereo"],["Western Suite III. Saturday Night Dance",175,"stereo"],["Western Suite IV. Big Pow Wow",298,"stereo"],["Topsy",688,"stereo"],["Blue Monk",531,"stereo"]],"to-sweden-with-love":[["Va da Du? (Was It You?)",319],["De Salde Sina Hemman (They Sold Their Homestead)",370],["Den Motstravige Brudgummen (The Reluctant Groom)",347],["Och Hor Du Unca Dora (And Listen Young Dora)",350],["Kristallen Den Fina (The Fine Crystal)",191],["Visa Vid Midsommartid (Midsummer Song)",382]],"live-at-the-half-note-2":[["Stompin' at the Savoy",747,"mono"],["Swing Spring",351,"mono"],["What's New",264,"mono"],["I Want to Be Happy",581,"mono"],["I'm Getting Sentimental Over You",303,"mono"]],"its-nice-to-be-with-you-jim-hall-in-berlin":[["Up, Up and Away",299],["My Funny Valentine, My Funny Valentine",209],["Young One, for Debra",269],["Blue Joe, Blue Joe",288],["It's Nice to Be With You",286],["In a Sentimental Mood",353],["Body and Soul",383],["Romaine",177]],"concierto":[["You'd Be So Nice to Come Home To",427],["Two's Blues",232],["The Answer Is Yes",463],["Concierto de Aranjuez",1161]],"big-blues":[["Whisper Not",526],["A Child Is Born",462],["Big Blues",443],["Pavane for a Dead Princess",649]],"studio-trieste":[["Malagueña",584],["Django",602],["Swan Lake",522],["All Blues",583]],"live-at-village-west":[["Bag’s Groove",251],["All the Things You Are",338],["Blue Monk",307],["New Waltz",361],["St. Thomas",267],["Embraceable You",397],["Laverne Walk",313],["Baubles, Bangles and Beads",302]],"jim-halls-three":[["Hide and Seek",251],["Skylark",435],["Bottlenose Blues",279],["And I Do",308],["All the Things You Are",303],["Poor Butterfly",362],["Three",529]],"where-would-i-be":[["Simple Samba",262],["Where Would I Be?",313],["Careful",298],["Baubles, Bangles and Beads",209],["Minotaur",492],["I Should Care",233],["Vera Cruz",238],["Goodbye, My Love",339]],"loose-blues":[["Loose Bloose",425],["Loose Bloose (alternate)",333],["Time Remembered",360],["Funkallero",371],["My Bells",322],["There Came You",351],["Fudgesickle Built for Four",269],["Fun Ride",315]],"first-edition":[["Street of Dreams",247],["To Antonio Carlos Jobin",196],["Careful",354],["I See Nothing to Laugh About",309],["Without Words",303],["I Hear a Rhapsody",222],["To Tommy Flanagan",311],["Emily",353]],"subsequently":[["Subsequently",342],["Mister Blues",330],["Pancho",498],["The Answer Is Yes",405],["Waiting to Dance",324],["I'm in the Mood for Love",373],["What's It Like to Love?",302],["Waltz for Sonny",225],["More Than You Know",433]],"something-special":[["Something Special",373],["Somewhere",310],["Down From Antigua",585],["Steps",263],["Deep in a Dream",239],["When Little Girls Play",378],["Three",482],["Lucky Thing",407],["Up for Air",304],["Consequently",289]],"all-across-the-city":[["Beija-Flor",392],["Bemsha Swing",314],["Prelude to a Kiss",291],["Young One (For Debra)",268],["R.E.M. State",335],["Jane",300],["All Across the City",332],["Drop Shot",333],["How Deep Is the Ocean?",210],["Something Tells Me",300],["Big Blues",386]],"bright-size-life":[["Bright Size Life",286],["Sirabhorn",330],["Unity Village",220],["Missouri Uncompromised",262],["Midwestern Nights Dream",361],["Unquity Road",215],["Omaha Celebration",259],["Round Trip / Broadway Blues",298]],"watercolors":[["Watercolors",388],["Icefire",367],["Oasis",242],["Lakes",283],["River Quay",296],["Suite: I. Florida Greeting Song",150],["Suite: Il. Legend of the Fountain",148],["Sea Song",616]],"new-chautauqua":[["New Chautauqua",319],["Country Poem",155],["Long-Ago Child / Fallen Star",620],["Hermitage",340],["Sueño con México",359],["Daybreak",519]],"80-81":[["Two Folk Songs: 1st",797],["Two Folk Songs: 2nd",451],["80/81",448],["The Bat",358],["Turnaround",425],["Open",865],["Pretty Scattered",416],["Every Day (I Thank You)",796],["Goin’ Ahead",236]],"as-falls-wichita-so-falls-wichita-falls":[["As Falls Wichita, So Falls Wichita Falls",1244],["Ozark",243],["September Fifteenth (Dedicated to Bill Evans)",464],["\"It's for You\"",500],["Estupenda Graça",160]],"under-fire-original-motion-picture-sound-track":[["Bajo Fuego",336],["Sniper",207],["House of Hammocks",195],["Betrayal",259],["19 de Julio",210],["Rafael",157],["A New Love",227],["Sandino",219],["Alex’s Theme",221],["Fall of Managua",150],["Rafael’s Theme",252],["Nicaragua",255]],"rejoicing":[["Lonely Woman",410],["Tears Inside",230],["Humpty Dumpty",342],["Blues for Pat",366],["Rejoicing",204],["Story From a Stranger",353],["The Calling",592],["Waiting for an Answer",136]],"song-x":[["Song X",336],["Mob Job",247],["Endangered Species",796],["Video Games",317],["Kathelin Gray",253],["Trigonometry",308],["Song X Duo",190],["Long Time No See",459]],"different-trains-electric-counterpoint":[["Different Trains: I. America - Before the War",539],["Different Trains: II. Europe - During the War",451],["Different Trains: III. After the War",632],["Electric Counterpoint: I. Fast",411],["Electric Counterpoint: II. Slow",202],["Electric Counterpoint: III. Fast",270]],"question-and-answer":[["Solar",508],["Question and Answer",430],["H & H",411],["Never Too Far Away",355],["Law Years",414],["Change of Heart",376],["All the Things You Are",506],["Old Folks",400],["Three Flights Up",372]],"parallel-realities-live":[["Shadow Dance",930,"live, 1990-06-23: Mellon Jazz Festival, Philadelphia, PA, USA"],["Indigo Dreamscapes",424,"live, 1990-06-23: Mellon Jazz Festival, Philadelphia, PA, USA"],["9 Over Reggae",457,"live, 1990-06-23: Mellon Jazz Festival, Philadelphia, PA, USA"],["Solar",787,"live, 1990-06-23: Mellon Jazz Festival, Philadelphia, PA, USA"],["Silver Hollow",506,"live, 1990-06-23: Mellon Jazz Festival, Philadelphia, PA, USA"],["The Good Life",369,"live, 1990-06-23: Mellon Jazz Festival, Philadelphia, PA, USA"],["Blue",422,"live, 1990-06-23: Mellon Jazz Festival, Philadelphia, PA, USA"],["Eye of the Hurricane",931,"live, 1990-06-23: Mellon Jazz Festival, Philadelphia, PA, USA"],["The Bat",505,"live, 1990-06-23: Mellon Jazz Festival, Philadelphia, PA, USA"],["Cantaloupe Island",582,"live, 1990-06-23: Mellon Jazz Festival, Philadelphia, PA, USA"]],"secret-story":[["Above The Treetops",164],["Facing West",359],["Cathedral In A Suitcase",292],["Finding And Believing",597],["The Longest Summer",392],["Sunlight",233],["Rain River",429],["Always And Forever",325],["See The World",288],["As A Flower Blossoms (I Am Running To You)",113],["Antonia",371],["The Truth Will Always Be",550],["Tell Her You Saw Me",307],["Not To Be Forgotten (Our Final Hour)",140]],"zero-tolerance-for-silence":[["Zero Tolerance for Silence, Part 1",1113],["Zero Tolerance for Silence, Part 2",317],["Zero Tolerance for Silence, Part 3",259],["Zero Tolerance for Silence, Part 4",313],["Zero Tolerance for Silence, Part 5",354]],"summertime-2":[["Everybody's Party",1125],["The Red One",512],["No Matter What",932],["No Way Jose",1041],["Message to My Friend",659],["Summertime",690],["You Speak My Language",988],["Bass Desires",780],["Samurai Hee-Haw",576]],"i-can-see-your-house-from-here":[["I Can See Your House From Here",467],["The Red One",259],["No Matter What",438],["Everybody’s Party",380],["Message to My Friend",373],["No Way Jose",441],["Say the Brother’s Name",442],["S.C.O.",286],["Quiet Rising",329],["One Way to Be",349],["You Speak My Language",420]],"extrapolation":[["Extrapolation",233],["It’s Funny",263],["Arjen’s Bag",251],["Pete the Poet",288],["This Is for Us to Share",216],["Spectrum",165],["Binky’s Beam",425],["Really You Know",265],["Two for Two",223],["Peace Piece",109]],"my-goals-beyond":[["Peace One",435],["Peace Two",738],["Goodbye Pork Pie Hat",200],["Something Spiritual",209],["Hearts and Flowers",131],["Phillip Lane",157],["Waltz for Bill Evans",121],["Follow Your Heart",199],["Song for My Mother",154],["Blue in Green",158]],"where-fortune-smiles":[["Glancing Backwards",544],["Earth Bound Hearts",261],["Where Fortune Smiles",243],["New Place, Old Place",638],["Hope",438]],"love-devotion-surrender":[["A Love Supreme",471],["Naima",195],["The Life Divine",566],["Let Us Go Into the House of the Lord",943],["Meditation",162]],"inner-worlds":[["All in the Family",362],["Miles Out",405],["In My Life",202],["Gita",268],["Morning Calls",83],["The Way of the Pilgrim",315],["River of My Heart",221],["Planetary Citizen",135],["Lotus Feet",263],["Inner Worlds, Parts 1 & 2",397]],"electric-guitarist":[["New York on My Mind",347],["Friendship",422],["Every Tear From Every Eye",413],["Do You Hear the Voices That You Left Behind?",462],["Are You the One? Are You the One?",283],["Phenomenon: Compulsion",204],["My Foolish Heart",205]],"friday-night-in-san-francisco":[["Mediterranean Sundance / Rio Ancho",678,"live, 1980-12-05: The Warfield Theatre, San Francisco, USA"],["Short Tales of the Black Forest",503,"live, 1980-12-05: The Warfield Theatre, San Francisco, USA"],["Frevo Rasgado",459,"live, 1980-12-05: The Warfield Theatre, San Francisco, USA"],["Fantasia Suite",500,"live, 1980-12-05: The Warfield Theatre, San Francisco, USA"],["Guardian Angel",239]],"music-spoken-here":[["Aspan",339],["Blues for L.W.",380],["The Translators",157],["Honky Tonk Haven",247],["Viene Clareando",28],["David",464],["Negative Ions",231],["Brise de cœur",319],["Loro",128]],"passion-grace-and-fire":[["Aspan",249],["Orient Blue Suite, Parts I–III",428],["Chiquito",287],["Sichia",230],["David",390],["Passion, Grace & Fire",326]],"adventures-in-radioland":[["The Wait",336],["Just Ideas",110],["Jozy (for Joe Zawinul)",339],["Half Man - Half Cookie",175],["Florianapolis",329],["Gotta Dance",257],["The Wall Will Fall",370],["Reincarnation",182],["Mitch Match",238],["20th Century Ltd",156]],"concerto-for-guitar-and-orch-and-duos-for-guitar-and-piano":[["Concerto for Guitar and Orchestra: I. Rhythmic",720],["Concerto for Guitar and Orchestra: II. Slow and Sad",935],["Concerto for Guitar and Orchestra: III. Animato",523],["Duos for Guitar and Piano: Brise de coeur",467],["Duos for Guitar and Piano: Montana",269],["Duos for Guitar and Piano: Two Sisters",234],["Duos for Guitar and Piano: Until Such Time",270],["Duos for Guitar and Piano: Zakir",253]],"tokyo-live":[["1 Nite Stand",425],["Hijacked",625],["When Love Is Far Away",296],["Little Miss Valley",656],["Juju at the Crossroads",315],["Vukovar",731],["No Blues",267],["Mattinale",1182]],"after-the-rain":[["Take the Coltrane",362],["My Favorite Things",377],["Sing Me Softly of the Blues",391],["Encuentros",453],["Naima",284],["Tones for Elvin Jones",396],["Crescent",462],["Afro Blue",414],["After the Rain",294]],"the-promise":[["Django",444],["Thelonius Melodius",322],["Amy and Joseph",148],["No Return",440],["El Ciego",550],["Jazz Jungle",885],["The Wish",519],["English Jam",72],["Tokyo Decadence",39],["Shin Jin Rui",647],["The Peacocks",353]],"brasamba":[["If I Should Lose You",177],["O' Barquinho",206],["Serenidade",199],["Elizete",256],["Samba De Orfeu",182],["Ontem A Note",254],["Autumn Leaves (Les Feuilles Mortes)",244],["Sambinha",218],["Gostoso",235],["Brasamba",233]],"sounds-of-synanon":[["C.E.D.",194],["Aaron's Song",270],["Stay Loose",262],["Projections",310],["Hang Tough",390],["Self-Image",546],["Last Call for Coffee",283]],"catch-me":[["Falling in Love With Love",348],["Summertime",381],["Mood Indigo",312],["Catch Me",192],["Just Friends",218],["Walkin’ Up",199],["But Beautiful",161],["No Cover, No Minimum",339],["You Stepped Out of a Dream",188]],"for-django":[["Django",203,"stereo"],["Rosetta",189,"stereo"],["Nuages",156,"stereo"],["For Django",180,"stereo"],["Night and Day",229,"stereo"],["Fleur d'ennui",177,"stereo"],["Insensiblement",194,"stereo"],["Cavalerie",265,"stereo"],["Django's Castle",231,"stereo"],["Limehouse Blues",136,"stereo"]],"joy-spring":[["Joy Spring",519],["Sometime Ago",394],["The Night Has A Thousand Eyes",418],["Relaxin' At Camarillo",629],["There Is No Greater Love",542]],"the-stones-jazz":[["Play With Fire",178],["19th Nervous Breakdown",178],["I Am Waiting",173],["Lady Jane",172],["Not Fade Away",155],["Mother's Little Helper",174],["I Can't Get No Satisfaction",190],["Paint It Black",205],["What a Shame",178],["As Tears Go By",185],["Stone Jazz",170]],"intercontinental":[["Chloe",325],["Meditation",326],["I Cover the Waterfront",256],["I Love You",301],["Stompin’ at the Savoy",262],["Watch What Happens",325],["Joe’s Blues",360],["El Gento",243],["Ode to Billy Joe",210],["Lil’ Darling",225]],"better-days":[["Better Days",175],["Free Sample",197],["After School",187],["Balloons",176],["Burning Spear",136],["Head Start",170],["It’s Too Late",174],["Gotcha!",135],["Alison",150],["We’ll Be Together Again",129]],"take-love-easy":[["Take Love Easy",275],["Once I Loved",140],["Don’t Be That Way",279],["You’re Blasé",207],["Lush Life",215],["A Foggy Day",369],["Gee Baby, Ain’t I Good to You",244],["You Go to My Head",345],["I Want to Talk About You",204]],"the-trio-2":[["Blues Etude",331],["Chicago Blues",834],["Easy Listening Blues",473],["Come Sunday",226],["Secret Love",435]],"virtuoso":[["Night and Day",212],["Stella by Starlight",311],["Here’s That Rainy Day",217],["My Old Flame",318],["How High the Moon",300],["Cherokee",217],["Sweet Lorraine",250],["Have You Met Miss Jones?",283],["’Round Midnight",218],["All the Things You Are",241],["Blues for Alican",329],["The Song Is You",275]],"joe-pass-at-the-montreux-jazz-festival-1975":[["You Are the Sunshine of My Life",354],["The Very Thought of You",212],["Nobs",277],["Li'l Darlin'",202],["Blues for Nina",244],["How Long Has This Been Going On?",283],["More Than You Know",258],["Grete",236],["Nuages",244],["I'm Glad There Is You",261],["Willow Weep for Me",261]],"happy-time":[["Sweethearts on Parade",260],["Willow Weep for Me",422],["Makin' Whoopee",283],["Gee Baby Ain't I Good to You",213],["All of Me",285],["I Want a Little Girl",250],["On the Sunny Side of the Street",415],["I Can't Get Started",284],["Stormy Monday",318],["Let Me Off Uptown",184]],"fitzgerald-and-pass-again":[["I Ain’t Got Nothin’ but the Blues",248],["’Tis Autumn",307],["My Old Flame",293],["That Old Feeling",169],["Rain",144],["I Didn’t Know About You",283],["You Took Advantage of Me",217],["I’ve Got the World on a String",250],["All Too Soon",268],["The One I Love (Belongs to Somebody Else)",244],["Solitude",227],["Nature Boy",147],["Tennessee Waltz",232],["One Note Samba (Samba de uma nota só)",302]],"the-big-3":[["The Pink Panther",352],["Nuages",446],["Blue Bossa",303],["Come Sunday",180],["Wave",410],["Moonglow",292],["You Stepped Out of a Dream",238],["Blues for Sammy",385]],"strings-and-keys":[["What Is This Thing Called Love",182],["Darn That Dream",219],["Yesterdays",184,"studio, Hollywood, CA, April 1951, piano solo"],["Body and Soul",215],["Blue Moon",214],["Blue Tide",191]],"jazz-collaborations-vol-i":[["One More",450],["I Can't Get Started",366],["More of the Same",314],["Get Out of the Town",477]],"jazzical-moods":[["Thrice Upon a Theme",401],["Four Hands",532],["The Spur of the Moment/Echonitus",516]],"the-charles-mingus-quintet-max-roach":[["A Foggy Day",337,"\"Cafe Bohemia\", NYC, December 23, 1955"],["Drums",338],["Haitian Fight Song",327],["Lady Bird",358],["I'll Remember April",618],["Love Chant",420]],"move":[["Move",156],["I Can’t Believe That You’re in Love With Me",172],["I’ll Remember April",205],["September Song",212],["Zing! Went the Strings of My Heart",206],["I’ve Got You Under My Skin",142],["I Get a Kick Out of You",145],["If I Had You",246],["Godchild",287],["This Can’t Be Love",145],["Cheek to Cheek",160],["Swedish Pastry",145]],"jazz-composers-workshop":[["Purple Heart",333],["Gregorian Chant",168],["Eulogy for Rudy Williams",379],["Tea for Two",376],["Smog L.A.",190],["Level Seven",254],["Transeason",259],["Rose Geranium",249],["Getting Together",267]],"pithecanthropus-erectus":[["Pithecanthropus Erectus",635,"Audio-Video Studios, NYC, January 30, 1956"],["A Foggy Day",468,"Audio-Video Studios, NYC, January 30, 1956"],["Profile of Jackie",190,"Audio-Video Studios, NYC, January 30, 1956"],["Love Chant",894,"Audio-Video Studios, NYC, January 30, 1956"]],"mingus-at-the-bohemia":[["Jump Monk",404],["Serenade in Blue",357],["Percussion Discussion",505],["Work Song",376],["Septemberly",415],["All the Things You C#",407]],"four-trombones":[["Now's the Time",867],["Trombosphere",210],["Ow!",919],["Chazzanova",297]],"a-modern-jazz-symposium-of-music-and-poetry-with-charles-mingus":[["Scenes in the City",698],["Nouroog",285],["New York Sketchbook",523],["Duke's Choice",381],["Slippers",201]],"east-coasting":[["Memories of You (take 7)",267,"studio, NYC, August, 1957, \"East Coasting\""],["East Coasting (take 4)",313,"studio, NYC, August, 1957, \"East Coasting\""],["West Coast Ghost (take 6)",537,"studio, NYC, August, 1957, \"East Coasting\""],["Celia (take 5)",425,"studio, NYC, August, 1957, \"East Coasting\""],["Conversation (take 16)",328,"studio, NYC, August, 1957, \"East Coasting\""],["Fifty-First Street Blues (take 4)",346,"studio, NYC, August, 1957, \"East Coasting\""]],"the-clown":[["Haitian Fight Song",722],["Blue Cee",473],["Reincarnation of a Lovebird",514],["The Clown",731]],"mingus-ah-um":[["Better Git It in Your Soul",443,"studio, Columbia, NYC, May 5, 1959"],["Goodbye Pork Pie Hat",287,"studio, Columbia, NYC, May 12, 1959"],["Boogie Stop Shuffle",224,"studio, Columbia, NYC, May 12, 1959"],["Self-Portrait in Three Colors",186,"studio, Columbia, NYC, May 12, 1959"],["Open Letter to Duke",296,"studio, Columbia, NYC, May 12, 1959"],["Bird Calls",194,"studio, Columbia, NYC, May 5, 1959"],["Fables of Faubus",494,"studio, Columbia, NYC, May 5, 1959"],["Pussy Cat Dues",389,"studio, Columbia, NYC, May 5, 1959"],["Jelly Roll",242,"studio, Columbia, NYC, May 5, 1959"]],"jazz-portraits-mingus-in-wonderland":[["Nostalgia in Times Square",738,"live, 1959-01-16: Nonagon Art Gallery, New York City, NY, USA"],["I Can't Get Started",609,"live, 1959-01-16: Nonagon Art Gallery, New York City, NY, USA"],["No Private Income Blues",771,"live, 1959-01-16: Nonagon Art Gallery, New York City, NY, USA"],["Alice's Wonderland",535,"live, 1959-01-16: Nonagon Art Gallery, New York City, NY, USA"]],"charles-mingus-presents-charles-mingus":[["Folk Forms, No. 1",787],["Original Faubus Fables",562],["What Love?",924],["All the Things You Could Be by Now If Sigmund Freud’s Wife Was Your Mother",514]],"all-blues":[["A Feeling",200],["Light Blue",405],["117 Special",425],["Rufus",311],["All Blues",575],["Will You Still Be Mine",238]],"spanish-blue-2":[["El Noche Sol",360],["So What",689],["Sabado Sombrero",378],["Arkansas",635]],"anything-goes":[["Anything Goes",326],["De Samba",350],["Barreta's Theme (Keep Your Eye on the Sparrow)",305],["Can't Give You Anything",312],["Quarto Azul",417],["Big Fro",307]],"recorded-live-at-jimmys":[["Watch What Happens",915],["Blue, Green, Grey and Gone",338],["You Must Believe in Spring",600],["Brian's Song",395],["Orson's Theme",355],["Organ Eyes",445],["I Will Wait for You",525]],"pastels":[["Woolaphant",478],["Ballad",525],["One Bass Rag",448],["Pastels",381],["12 + 12",396]],"yellow-and-green":[["Tenaj",461],["Receipt, Please",422],["Willow Weep for Me",155],["Yellow & Green",370],["Opus 1.5",414],["Epistrophy",366]],"third-plane":[["Third Plane",354],["Quiet Times",475],["Lawra",369],["Stella by Starlight",506],["United Blues",182],["Dolphin Dance",497]],"a-song-for-you-2":[["Song for You",286],["El Ojo de Dios",382],["A Quiet Place",362],["Good Time",378],["Someday My Prince Will Come",297],["N.O. Blues",379]],"peg-leg":[["Peg Leg",486],["Sheila's Song (Hasta luego, mi amiga)",374],["Chapter XI",341],["Epistrophy",366],["My Ship",310],["Patchouli",426]],"lonnie-smith-featuring-george-benson-ron-carter":[["Apex",414],["Flavors",600],["High on You",558],["Good Morning",480]],"parade":[["Parade",539],["A Theme in 3/4",352],["Sometimes I Feel Like a Motherless Child",163],["Tinderbox",306],["Gypsy",521],["G.J.T.",288]],"1-3":[["Muffin",536],["Mr. T.W.",841],["Doom",536],["New Song # 3",740]],"milestone-jazzstars-in-concert":[["The Cutting Edge",653],["Alone Together",553],["Continuum",323],["Nubia",901],["N.O. Blues",676],["Willow Weep for Me",612],["In a Sentimental Mood",420],["A Little Pianissimo",497],["Stop the Carnival",411]],"tender-variations-original-soundtrack-aus-dem-film-der-windhund":[["Flic Ou Voyou (Der Windhund)",0],["Clarinet Tenderness",0],["The First Murder",0],["Bass and Guitar Tenderness",0],["Horn Intervention",0],["Variation on the Thriller Theme",0],["Tender Variations",0],["Variations on the Voyou Theme",0],["Completely Naked",0],["Secret Persecution",0],["Final Voyou",0]],"new-york-slick":[["NY Slick",244],["A Slight Smile",267],["Tierra Espanola",531],["Aromatic",530],["Alternate Route",575]],"chambers-music":[["Dexterity",405],["Stablemates",354],["Easy to Love",231],["Visitation",294],["John Paul Jones (a.k.a. Trane’s Blues)",415],["Eastbound",262]],"les-jazz-modes":[["Town and Country",254],["When the Blues Come On",253],["Blue Modes",268],["You Are Too Beautiful",221],["So Far",174],["Idle Evening",0],["Garden Delights",0],["Strange Tale",0],["Two Songs",0]],"kenny-drew-trio":[["Caravan",296],["Come Rain or Come Shine",368],["Ruby My Dear",346],["Weirdo",244],["Taking a Chance on Love",282],["When You Wish Upon a Star",319],["Blues for Nica",331],["It's Only a Paper Moon",385]],"paul-chambers-quintet":[["Minor Run Down",457],["The Hand of Love",383],["Softly, as in a Morning Sunrise",187],["Four Strings",327],["What's New",339],["Beauteous",485]],"bass-on-top":[["Yesterdays",355,"mono"],["You'd Be So Nice to Come Home To",438,"mono"],["Chasin' the Bird",380,"mono"],["Dear Old Stockholm",405,"mono"],["The Theme",375,"mono"],["Confessin'",252,"mono"]],"go-2":[["Awful Mean",422],["Just Friends",319],["Julie Ann",366],["There Is No Greater Love",500],["Ease It",423],["I Got Rhythm",368]],"1st-bassman":[["Melody",251],["Bass Region",638],["Retrogress",213],["Mopp Shoe Blues",368],["Blessed",423]],"jazz-in-japan-recorded-in-tokyo":[["Kisarazu Jink",315],["Lament",286],["The Shout",354],["Israel",246],["Land of Peace",260],["Walkin'",297],["Santa Barbara",320]],"tune-in":[["Tune In",226],["With Silence",111],["Get Up",191],["Fly",310],["Beyond the Moon",370],["Clarity",399],["Never the Same",193],["From Now On",270],["Tune In",236]],"improvisations-for-cello-and-guitar":[["Improvised Piece III",1201],["Improvised Piece IV",500],["Improvised Piece V",607]],"music-from-two-basses":[["Improvised Piece I",634],["Improvised Piece II",467],["Beans",190],["Raindrops",254],["May Be I Can Sing It for You",108],["Just a Whisper",297],["Song for Clare",293]],"muun-music-universe-vol-i-the-peace-church-concerts":[["Part I: Live Time",840],["Part II: Dance Now Is We Are",1440],["Part I: The Continual Pattern",840],["Part II: Music Is",570],["Part III: Tune in Time In",1330]],"norman-blake-tut-taylor-sam-bush-butch-robins-vassar-clements-david-holland-jethro-burns":[["Sweet Georgia Brown",173],["Sauerkraut 'N Solar Energy",453],["The Old Brown Case",238],["'A' Train",216],["Going Home",182],["McKinley's Blues",261],["Oconee",326],["Vassar & Dave",354]],"dave-holland-sam-rivers":[["Waterfall",1028],["Cascade",1279]],"all-kinds-of-time":[["Simplicity",477],["Perfect Love",242],["Fragments",560],["The Beginning",306],["Now Is, D'Accord, All Kinds of Time, We Are",955]],"quartet-at-moers-festival":[["6-------77--(NJD)--T AR--36K",1583],["489M 70-2--(THB) M",1310],["84°--KELVIN–M",102],["84°--KELVIN–M",540],["BOR---N-K64 (60)--M 0 H S",1095],["F64-- H488",608],["RBHM-F KNNK",659]],"vol-2":[["Ripples",1429],["Deluge",1403]],"gateway-2":[["Opening",977],["Reminiscence",272],["Sing Song",415],["Nexus",475],["Blue",494]],"emerald-tears":[["Spheres",362],["Emerald Tears",395],["Combination",321],["B-40 M23-6K RS-4-W",319],["Under Redwoods",398],["Solar",382],["Flurries",280],["Hooveling",245]],"life-cycle":[["Life Cycle: I. Inception",259],["Life Cycle: II. Discovery",268],["Life Cycle: III. Longing",270],["Life Cycle: IV. Search",208],["Life Cycle: V. Resolution",283],["Sonnet",145],["Rune",271],["Troubadour Tale",187],["Grapevine",213],["Morning Song",123],["Chanson pour la nuit",294]],"vassar-clements-john-hartford-dave-holland":[["Pea Patch Jig",305],["You Can't Run Away From Your Feet",210],["Memories of Home",195],["Home Cooking",240],["Ten Past Eleven",240],["Scapin' Out on the Roof",206],["Till Something Better Comes Along",350],["You and the Way You Do",174],["Evening Prayer",235],["Illinois River Rag",159]],"scratch":[["Scratch",318],["Quiet Times",330],["Water Lilly",616],["Song for Abdullah",330],["The Third Eye",385],["Jacob's Ladder",244],["And Then Again",318]],"liberation-music-orchestra":[["The Introduction / Song of the United Front",193],["El quinto regimento (The Fifth Regiment) / Los cuatro generales (The Four Generals) / Viva la quince brigada (Long Live the Fifteenth Brigade)",1262],["The Ending to the First Side",130],["Song for Chè",572],["War Orphans",405],["The Interlude (Drinking Music)",87],["Circus '68 '69",372],["We Shall Overcome",79]],"closeness-duets":[["Ellen David",552],["O.C.",575],["For Turiya",744],["For a Free Portugal",472]],"the-golden-number":[["Out of Focus",446],["Shepp’s Way",727],["Turnaround",472],["The Golden Number",778]],"as-long-as-theres-music":[["Irene",476],["Rain Forest",334],["Hello/Goodbye",480],["As Long as There’s Music",491],["This Is Called Love",550]],"gitane":[["Django",536],["Boléro",265],["Manoir de mes rêves",357],["Gitane",195],["Nuages",540],["Dinette",367],["Improvisation",175]],"old-and-new-dreams":[["Lonely Woman",740],["Togo",337],["Guinea",332],["Open or Close",489],["Orbit of La-Ba",446],["Song for the Whales",465]],"magico":[["Bailarina",863],["Mágico",461],["Silence",614],["Spor",367],["Palhaço",301]],"folk-songs":[["Folk Song",492],["Bôdas de prata",284],["Cego Aderaldo",474],["Veien",470],["Equilibrista",516],["For Turiya",462]],"time-remembers-one-time-once":[["Chairman Mao",395,"live, 1981-07: Keystone Korner, San Francisco, CA, USA"],["Bird Food",593,"live, 1981-07: Keystone Korner, San Francisco, CA, USA"],["As Long as There’s Music",413,"live, 1981-07: Keystone Korner, San Francisco, CA, USA"],["Time Remembers One Time Once",267,"live, 1981-07: Keystone Korner, San Francisco, CA, USA"],["Love for Sale",424,"live, 1981-07: Keystone Korner, San Francisco, CA, USA"],["Ellen David",397,"live, 1981-07: Keystone Korner, San Francisco, CA, USA"],["Satellite / How High the Moon",485,"live, 1981-07: Keystone Korner, San Francisco, CA, USA"],["The Dolphin",246,"live, 1981-07: Keystone Korner, San Francisco, CA, USA"]],"the-ballad-of-the-fallen":[["Els Segadors",255],["The Ballad of the Fallen",260],["If You Want to Write Me",236],["Grandola Vila Morena",131],["Introduction to People",235],["The People United Will Never Be Defeated",100],["Silence",350],["Too Late",504],["La Pasionaria",626],["La Santa Espina",418]],"first-meeting":[["When Will the Blues Leave?",509],["Nardis",336],["Beaup",144],["J.S.",290],["Monk’s Moment",172],["Chairman Mao",652],["What’ll I Do?",269],["Silence",263]],"sarabande":[["I Have Dreamed",327],["Enfant",387],["The Peacocks",430],["What Is This Thing Called Love?",310],["Sarabande",337],["This Heart of Mine",328],["Child’s Song",270],["Blue in Green",286],["Cadences",301]],"quartet-west":[["Hermitage",479],["Body and Soul",379],["The Good Life",279],["In the Moment",366],["Bay City",406],["My Foolish Heart",407],["Passport",285],["Taney County",459]],"etudes":[["Lonely Woman",595],["Dolphy’s Dance",240],["Sandino",283],["Fiasco",338],["Etude II",127],["Blues in Motion",419],["Silence",396],["Shuffle Montgomery",384],["Etude I",132]],"segments":[["Law Years",348],["You’ll Never Know",301],["Marmaduke",284],["Cabala/Drum Music",459],["Home",93],["I’m All Smiles",363],["Segment",268],["La Pasionaria",565],["Rain",215]],"jaco-pastorius":[["Donna Lee",147],["Come On, Come Over",233],["Continuum",272],["Kuru / Speak Like a Child",461],["Portrait of Tracy",145],["Opus Pocus",328],["Okonkolé Y Trompa",265],["(Used to Be a) Cha-Cha",536],["Forgotten Love",135]],"ivanhoe-theatre":[["Chameleon",897],["Hang up your Hangups",896],["Gentle Thoughts",958],["It Remains to be Seen",779],["Solo Medley",402],["Maiden Voyage",515]],"word-of-mouth":[["Crisis",320],["3 Views of a Secret",370],["Liberty City",720],["Chromatic Fantasy",181],["Blackbird",168],["Word of Mouth",233],["John and Mary",654]],"invitation":[["Invitation",418],["Amerika",69],["Soul Intro / The Chicken",409],["Continuum",268],["Liberty City",275],["Sophisticated Lady",318],["Reza / Giant Steps / Reza (reprise)",624],["Fannie Mae",158],["Eleven",49]],"invitation-2":[["Invitation",418],["Amerika",69],["Soul Intro / The Chicken",409],["Continuum",268],["Liberty City",275],["Sophisticated Lady",318],["Reza / Giant Steps / Reza (reprise)",624],["Fannie Mae",158],["Eleven",49]],"brian-melvins-night-food":[["Ain't Nothing but a Party",108],["Don't Forget the Bass",288],["Night Food",173],["Zen Turtles",326],["For Max",270],["Poly Wanna Rhythm",407],["Primalass",300],["The Warrior",689],["Continuum",366]],"pdb":[["Invitation",583],["Three Views of a Secret",457],["Son of Creeper",361],["Ode to Billy Joe",217],["Continuum",276],["Dolphin Dance",621]],"honestly-live-solo":[["Part 1",599],["Part 2",235],["Part 3",125],["Part 4",204],["Part 5",449],["Part 6",343],["Part 7",205],["Part 8",601],["Part 9",423],["Part 10",694]],"live-in-italy":[["Improvisation No.1 / Teen Town",826],["I Shot the Sheriff",631],["Continuum",117],["Fannie Mae",453],["Black Market",476],["Satin Doll",497]],"live-in-new-york-city-volume-5-raca":[["Blackbird",165],["Continuum",349],["Mood Swings",985],["After You",543],["Sly Shuffle",843],["Raça",477],["Teen Town",830],["Three Women",121],["Good Morning Anya",134]],"stuttgart-aria":[["American Boy",284],["Donna Lee",284],["Stuttgart Aria I",459],["Jaco Reggae",362],["The Chicken",352],["Teresa",535],["Stuttgart Aria II",608],["The Days of Wine and Roses",386]],"live-voyage":[["Cantaloupe Island",502],["Hang Up Your Hang Ups",880],["Maiden Voyage",425],["Jaco Bass Solo",550],["People Music",448],["Chameleon",884]],"trio-of-doom":[["Drum Improvisation (live)",146,"live, 1979-03-03: Karl Marx Theater, La Habana, Cuba"],["Dark Prince (live)",396,"live, 1979-03-03: Karl Marx Theater, La Habana, Cuba"],["Continuum (live)",311,"live, 1979-03-03: Karl Marx Theater, La Habana, Cuba"],["Para Oriente (live)",342,"live, 1979-03-03: Karl Marx Theater, La Habana, Cuba"],["Are You the One, Are You the One? (live)",294,"live, 1979-03-03: Karl Marx Theater, La Habana, Cuba"],["Dark Prince (studio)",248],["Continuum (studio)",229],["Para Oriente (alternate take one) (studio)",65],["Para Oriente (alternate take two) (studio)",20],["Para Oriente (studio)",328]],"truth-liberty-and-soul-live-in-nyc-the-complete-1982-npr-jazz-alive-recording":[["Invitation",783],["Soul Intro / The Chicken",542],["Donna Lee",796],["Three Views of a Secret",396],["Liberty City",603],["Sophisticated Lady",466],["Bluesette",337],["I Shot the Sheriff",410,"live, 1982-06-27: Avery Fisher Hall, New York, NY, USA"],["Okonkolé y Trompa",899],["Reza / Giant Steps (medley)",631],["Mr. Fonebone",628],["Bass and Drum Improvisation",846],["Twins",170],["Fannie Mae",350]],"live-in-chicago-1977":[["Introduction / Chameleon",925],["Hang Up Your Hang Ups",884],["Maiden Voyage",444],["It Remains to Be Seen",815]],"new-sounds":[["Prince Albert",349],["Maximum",208],["The Thin Man",180],["Tomorrow (Yesterdays)",363],["Just Moody",181],["The Bop Alley",191,"studio, 1947-12-22 or 1947-12-27"]],"vol-2-2":[["How About You",225],["I Remember You",236],["Silverware",158],["Message From Kenya",274],["Opus De Funk",210],["Nothing But The Soul",249],["Buhaina",187],["Day In Day Out",181]],"orgy-in-rhythm-volume-two":[["Amuck",411],["Elephant Walk",417],["Come Out and Meet Me Tonight",342],["Abdallah's Delight",587]],"orgy-in-rhythm-volume-one":[["Buhaina Chant",628],["Ya Ya",424],["Toffi",738],["Split Skins",533]],"trio-and-solo":[["Sweet Sue",0],["Pam's Waltz",227],["Solemn Meditation",423],["Again",309],["Zulu",212],["Little Girl Blue",241],["We'll Be Together Again",254],["Softness",271],["Lover",249],["If You Could See Me Now",222]],"holiday-for-skins-volume-1":[["The Feast",534],["Aghano",368],["Lament Africano",504],["Mirage",625]],"holiday-for-skins-volume-2":[["O'Tinde",378],["Swingin' Kilts",533],["Dinga",541],["Reflection",546]],"paris-jam-session":[["Dance of the Infidels",740,"live, 1959-12-18: Théâtre des Champs Elysées, Paris; mono"],["Bouncing with Bud",692,"live, 1959-12-18: Théâtre des Champs Elysées, Paris; mono"],["The Midget",665,"live, 1959-12-18: Théâtre des Champs Elysées, Paris; mono"],["Night in Tunisia",415,"live, 1959-12-18: Théâtre des Champs Elysées, Paris; mono"]],"golden-boy":[["Theme From Golden Boy",335],["Yes I Can",325],["Lorna's Here",309],["This Is the Life",356],["There's a Party",300],["I Want to Be With You",243]],"hold-on-im-coming":[["Daydream",179],["Hold On, I’m Coming",148],["Secret Agent Man",172],["I Can’t Grow Peaches on a Cherry Tree",127],["Walking My Cat Named Dog",107],["Sakeena",219],["Got My Mojo Working",197],["Mame",171],["She Blew a Good Thing",134],["Monday Monday",134],["Slowly but Surely",425]],"the-giants-of-jazz":[["Tin Tin Deo",705,"live: Victoria Theatre, London, England"],["Night in Tunisia",626,"live: Victoria Theatre, London, England"],["Woody ’n’ You",514,"live: Victoria Theatre, London, England"],["Tour De Force",802,"live: Victoria Theatre, London, England"],["Allen’s Alley (Be Bop Tune)",503,"live: Victoria Theatre, London, England"],["Blue ’n’ Boogie",830,"live: Victoria Theatre, London, England"],["Everything Happens to Me",292,"live: Victoria Theatre, London, England"],["Dizzy’s Rap",87,"live: Victoria Theatre, London, England"],["Blue Monk",560,"live: Victoria Theatre, London, England"],["’Round Midnight",497,"live: Victoria Theatre, London, England"]],"childs-dance":[["C.C",740],["Child's Dance (Christian's Song)",460],["Song For A Lonely Woman",580],["I Can't Get Started",450]],"percussion-discussion":[["Scotch Blues",475],["Flight to Jordan",440],["Transfiguration",308],["Exhibit A",397],["Gerschwin (medley)",357],["Crackle Hut",345],["Speculate",298],["That Ole Devil Love",384],["Audio Blues",390],["CM",300],["Four-X",240]],"live-messengers":[["The Promised Land",791],["Arabia",685,"live, 1961-08: the Village Gate, New York City, New York"],["Its Only a Paper Moon",797],["Mosaic",743],["Ping Pong",734],["Up Jumped Spring (alternate version)",310,"live, 1962-03: Renaissance Club, Hollywood, CA, USA"],["Weet Dot",416,"live, 1954-02-21: Birdland, New York City, New York"],["Blues",515,"live, 1954-02-21: Birdland, New York City, New York"],["The Way You Look Tonight",595,"live, 1954-02-21: Birdland, New York City, New York"]],"blues-march":[["Blues March",331],["Jodi",616],["Cami",417],["Miwako",268],["Time Will Tell",420],["Ronnie’s a Dynamite Lady",475],["Malibu",284],["Woodyn’ You",372]],"max-roach-4":[["Ezz-Thetic",554],["Dr. Free-Zee",126],["Just One of Those Things",436],["Mr. X",310],["Body and Soul",407],["Woody 'n You",411]],"jazz-in-3-4-time":[["Blues Waltz",395],["Valse Hot",859],["I'll Take Romance",272],["Little Folks",335],["Lover",335],["The Most Beautiful Girl in the World",425]],"drummin-the-blues":[["Facts About Max",0],["Milano Blues",0],["Swingin’ the Blues",0],["Breadline Blues",0],["Bye Bye Blues",0],["Blues in the Night",0],["Royal Garden Blues",0],["Count’s Blues",0]],"deeds-not-words":[["You Stepped Out of a Dream",465],["Filide",426],["It's You or No One",252],["Jodie's Cha-Cha",296],["Deeds, Not Words",272],["Larry-Larue",311],["Conversation",227]],"max-roach-4-on-the-chicago-scene":[["Shirley (mono version)",402],["My Old Flame (mono version)",221],["Sporty",353],["Stella by Starlight",263],["Stompin' at the Savoy (mono edit)",175],["Memo: To Maurice (mono version)",467]],"max-roach-4-at-newport":[["La Villa",379],["A Night in Tunisia",500],["Deeds, Not Words",268],["Minor Mode",330],["Tune Up",326],["Love for Sale",600]],"rich-versus-roach":[["Sing, Sing, Sing (With a Swing)",246],["The Casbah",300],["Sleep",199],["Figure Eights",271],["Yesterdays",343],["Big Foot",287],["Limehouse Blues",225],["Toot, Toot, Tootsie Goodbye",238]],"quiet-as-its-kept":[["Quiet as It's Kept",370],["To Lady",367],["Lotus Blossom",333],["As Long as You're Living",355],["The More I See You",244],["Juliano",341]],"booker-little-4-and-max-roach":[["Milestones",335,"studio, \"4\", 1958/10"],["Sweet and Lovely",256,"studio, \"4\", 1958/10"],["Rounders Mood",320,"studio, \"4\", 1958/10"],["Dungeon Waltz",270,"studio, \"4\", 1958/10"],["Jewel's Tempo",397,"studio, \"4\", 1958/10"],["Moonlight Becomes You",343,"studio, \"4\", 1958/10"]],"newport-58":[["Lover Come Back to Me",136],["Back Water Blues",273],["Crazy Love",207],["All of Me",318],["Backstage Blues",550],["Julie and Jake",520]],"award-winning-drummer":[["Tuba de Nod",235],["Milano",390],["Variations on the Scene",375],["Pies of Quincy",200],["Old Folks",257],["Sadiga",392],["Gandolfo's Bounce",330]],"sonny-clark-trio":[["Minor Meeting",225],["Nica",373],["Sonny's Crib",375],["Blues Mambo",297],["Blues Blue",261],["Junka",368],["My Conception",267],["Sonia",307]],"percussion-bitter-sweet":[["Garvey's Ghost",474],["Mama",291],["Tender Warriors",414],["Praise for a Martyr",430],["Mendacity",535],["Man From South Africa",313]],"we-insist-max-roachs-freedom-now-suite":[["Driva’ Man",318,"mono"],["Freedom Day",369,"mono"],["Triptych: Prayer / Protest / Peace",490,"mono"],["All Africa",482,"mono"],["Tears for Johannesburg",583,"mono"]],"money-jungle":[["Money Jungle",325],["Les Fleurs Africaines (African Flower)",212],["Very Special",265],["Warm Valley",210],["Wig Wise",200],["Caravan",255],["Solitude",330]],"and-then-again":[["Azan",217,"stereo"],["All Deliberate Speed",455,"stereo"],["Elvin Elpus",353,"stereo"],["Soon After",217,"stereo"],["Forever Summer",246,"stereo"],["Len Sirrah",222,"stereo"],["And Then Again",385,"stereo"]],"dear-john-c":[["Dear John C.",234],["Smoke Rings",221],["Love Bird",229],["Feeling Good",247],["Anthropology",251],["This Love of Mine",261],["Fantazm",237],["Ballade",319],["Everything Happens to Me",349]],"midnight-walk":[["Midnight Walk",210,"mono"],["Lycra Too?",290,"mono"],["Tintiyana",345,"mono"],["H.M. on f.M.",300,"mono"],["Cross Purpose",360,"mono"],["All of Us",385,"mono"],["The Juggler",270,"mono"]],"the-ultimate":[["In the Truth",303],["What Is This?",426],["Ascendant",314],["Yesterdays",337],["Sometimes Joie",637],["We’ll Be Together Again",184]],"poly-currents":[["Agenda",835],["Agappe Love",348],["Mr. Jones",454],["Yes",140],["Whew",567]],"genesis":[["P.P. Phoenix",301],["For All the Other Times",609],["Slumber",334],["Three Card Molly",510],["Cecilia Is Love",610]],"merry-go-round":[["'Round Town",206],["Brite Piece",287],["Lungs",143],["A Time for Love",288],["Tergiversation",208],["La Fiesta",367],["The Children's Merry-Go-Round March",168],["Who's Afraid...",262]],"live-at-the-lighthouse":[["Introduction",101],["Fancy Free",1267],["Sambra",807],["The Children, Save the Children",518],["Happy Birthday Greeting",52],["Sweet Mama",930],["New Breed",733],["My Ship",533]],"mr-jones":[["One's Native Place",374],["Gee Gee",345],["Mr. Jones",454],["What's Up-That's It",336],["Soultrane",370],["New Breed",414]],"new-agenda":[["Someone's Rocking My Jazz Boat",412],["Naima",371],["Haresah",489],["Anti-Calypso",320],["Stefanie",281],["My Lover (Tsume)",218],["Agenda",470]],"the-main-force":[["Salty Iron",315],["Sweet Mama",382],["Mini Modes",632],["Philomene",278],["Song of Rejoicing After Returning From a Hunt",943]],"time-capsule":[["Frost Bite",473],["Digital Display",451],["Moon Dance",380],["Time Capsule",487],["Spacing",635]],"summit-meeting":[["Tee Pee Music",490],["Blues for Clark",358],["Moody Magic",373],["Summit Song",615],["Jones",587]],"skyscrapers-volume-1":[["Night in Tunisia, Part I",960],["Night in Tunisia, Part II",717],["Blues Inside Out",432]],"hollow-out":[["Apple",623],["Ginkai",507],["Little Abi",363],["Bell",260],["Hollow Out",344]],"life-time":[["2 Pieces of One: Red",486],["2 Pieces of One: Green",640],["Tomorrow Afternoon",333],["Memory",489],["Barb’s Song to the Wizard",356]],"spring":[["Extras",489],["Echo",303],["From Before",411],["Love Song",504],["Tee",628]],"the-joy-of-flying":[["Going Far",253],["Hip Skip",483],["Hittin’ on 6",378],["Open Fire",375],["Tony",410],["Eris",213],["Coming Back Home",366],["Morgan’s Motion",498]],"play-or-die":[["Beach Ball Tango",671],["Spencer Tracy",0],["The Big Man",401],["Para Oriente",393],["Lawra",338,"aka There Comes a Time"]],"herbie-hancock-trio-with-ron-carter-tony-williams":[["Stablemates",663],["Dolphin Dance",617],["A Slight Smile",542],["That Old Black Magic",512],["La Maison gorée",402]],"etudes-2":[["Last Resort",449],["Bottoms Up",378],["Arboretum",271],["Rufus",312],["Echoes",250],["Doctors’ Row",491]],"carnaval-2":[["Chelsea Bridge",612],["Manha de Carnaval",541],["I’m Old Fashioned",498],["Confirmation",400],["Moose the Mooche",485]],"foreign-intrigue":[["Foreign Intrigue",325],["My Michele",412],["Life of the Party",369],["Takin’ My Time",402],["Clearways",305],["Sister Cheryl",418],["Arboretum",356]],"civilization":[["Geo Rose",445],["Warrior",334],["Ancient Eyes",329],["Soweto Nights",398],["The Slump",389],["Civilization",273],["Mutants on the Beach",360],["Citadel",403]],"angel-street":[["Angel Street",500],["Touch Me",83],["Red Mask",429],["Kiss Me",54],["Dreamland",577],["Only With You",356],["Pee Wee",399],["Thrill Me",46],["Obsession",259]],"native-heart":[["Native Heart",524],["City of Lights",388],["Extreme Measures",523],["Juicy Fruit",588],["Two Worlds",317],["Crystal Palace",422],["Liberty",318]],"the-story-of-neptune":[["Neptune: Overture",304],["Neptune: Fear Not",416],["Neptune: Creatures of Conscience",418],["Blackbird",336],["Crime Scene",425],["Poinciana",610],["Birdlike",211]],"tokyo-live-2":[["Geo Rose",693,"live, 1992-03: Tokyo, Japan"],["Blackbird",367,"live, 1992-03: Tokyo, Japan"],["Ancient Eyes",689,"live, 1992-03: Tokyo, Japan"],["Citadel",1086,"live, 1992-03: Tokyo, Japan"],["Warriors",923,"live, 1992-03: Tokyo, Japan"],["Angel Street",670,"live, 1992-03: Tokyo, Japan"],["Sister Cheryl",881,"live, 1992-03: Tokyo, Japan"],["The Slump",591,"live, 1992-03: Tokyo, Japan"],["Mutants on the Beach",887,"live, 1992-03: Tokyo, Japan"],["Civilization",731,"live, 1992-03: Tokyo, Japan"],["Crystal Palace",621,"live, 1992-03: Tokyo, Japan"],["Life of the Party",151,"live, 1992-03: Tokyo, Japan"],["The Announcements",221,"live, 1992-03: Tokyo, Japan"]],"twenty-one":[["RTG",165],["If I Should Lose You",276],["Drummer’s Song",229],["Introspection / Thelonious",275],["A Beautiful Friendship",201],["In the Morning (For Sister Leola)",369],["Tea for Two",198],["Lullaby of the Leaves",313],["Feed the Fire",376],["Old Folks",377],["A Place of Power",196],["In the Middle",265]],"a-tribute-to-miles":[["So What (live)",620],["RJ",247],["Little One",440],["Pinocchio",345],["Elegy",522],["Eighty One",451],["All Blues (live)",916]],"thank-you-thank-you":[["Thank You Thank You",421],["Bullfight",668],["Quiet Fire",494],["Processional",324],["Sweet Song",379]],"new-departure":[["Cleopatra's Dream",256],["Dusk in Sandi",242],["29 Greene Street",421],["Filthy McNasty",361],["Sonora",367],["Blues Limited",312]],"vistalite":[["Vistalite",355],["More Pain Than Purpose",342],["Wonderin’",246],["Venus Eyes",279],["Rok Out",392],["Water Children",402],["Invitation",362]],"trio-music":[["Trio Improvisation 1",201],["Trio Improvisation 2",231],["Trio Improvisation 3",188],["Duet Improvisation 1",266],["Duet Improvisation 2",326],["Trio Improvisation 4",280],["Trio Improvisation 5",463],["Slippery When Wet",354],["Rhythm-A-Ning",306],["'Round Midnight",315],["Eronel",278],["Think of One",268],["Little Rootie Tootie",290],["Reflections",407],["Hackensack",372]],"trio-music-live-in-europe":[["The Loop",388],["I Hear a Rhapsody",401],["Summer Night / Night and Day",867],["Prelude No. 2 / Mock Up",742],["Transformation",308],["Hittin' It",324],["Mirovisions",687]],"true-or-false":[["Limehouse Blues",304],["In a Sentimental Mood",440],["The Everywhere Calypso",561],["Big Foot",278],["Psalm",748],["True or False",160],["Played Twice",317],["Bud Powell",577],["Free-Fi-Fo-Rum",498]],"encounters":[["First Encounters",219],["Exclamation",215],["Incantation",187],["Rumours",317],["Jewelette",206],["Direct Input",254],["Ringside",139],["Tai-Min",310]],"wanton-spirit":[["Take the Coltrane",368],["Sail Away",386],["Be Bop",513],["Passion Flower",457],["Madman",336],["Nightlake",410],["The Loss of a Moment",479],["Wanton Spirit",323],["Melancholia",157],["One Finger Snap",359]],"live-in-montreux":[["Introduction",53,"live in Montreux"],["Hairy Canary",629,"live in Montreux"],["Folk Song",550,"live in Montreux"],["Psalm",771,"live in Montreux"],["Quintet #2",535,"live in Montreux"],["Up, Up And...",492,"live in Montreux"],["Trinkle, Tinkle",621,"live in Montreux"],["So In Love",396,"live in Montreux"],["Drum Interlude",249,"live in Montreux"],["Slippery When Wet, Intro Of Band",118,"live in Montreux"]],"te-vou":[["Like This",327],["John McKee",385],["James",275],["If I Could",492],["Blues M45",427],["Trinkle Twinkle",382],["Trigonometry",435],["Good for the Soul",404]],"like-minds":[["Question and Answer",383],["Elucidation",321],["Windows",377],["Futures",641],["Like Minds",351],["Country Roads",387],["Tears of Rain",394],["Soon",384],["For a Thousand Years",324],["Straight Up and Down",542]],"the-roy-haynes-trio":[["Wail",199],["Question and Answer",428],["Shulie a Bop",215],["Dear Old Stockholm",365],["It's Easy to Remember",401],["Folk Song",333],["Sippin' at Bells",427],["Bright Mississippi",579],["Prelude to a Kiss",478],["Green Chimneys",748]],"birds-of-a-feather-a-tribute-to-charlie-parker":[["Diverse",320],["Ah Leu Cha",315],["April in Paris",315],["Moose the Mooch",341],["Now's the Time",366],["Rocker",363],["Barbados",304],["Yardbird Suite",289],["The Gypsy",404],["My Heart Belongs to Daddy",423],["What Is This Thing Called Love?",444]],"love-letters":[["The Best Thing For You",228],["That Old Feeling",389],["Afro Blue",435],["Qué Pasa",452],["How Deep Is the Ocean?",394],["Love Letters",463],["My Shining Hour",347],["Stompin' at the Savoy",433],["Shades Of Senegal 2",258]],"fountain-of-youth":[["Greensleeves",500],["Trinkle Tinkle",355],["Summer Night",475],["Ask Me Now",535],["Butch and Butch",290],["Inner Trust",653],["Green Chimneys",487],["Remember",372],["Question & Answer",614]],"blues-for-dracula":[["Blues For Dracula",491],["Trick Street",227],["Fiesta",625],["Tune-Up",480],["Ow!",728]],"philly-joes-beat":[["Salt Peanuts",0,"mono"],["Muse Rapture",0,"mono"],["Dear Old Stockholm",0,"mono"],["Two Bass Hit",0,"mono"],["Lori",0,"mono"],["Got to Take Another Chance",0,"mono"],["That's Earl Brother",0,"mono"]],"showcase":[["Battery Blues",249],["Minor Mode",270],["Gwen",242],["Joe's Debut",338],["Gone",283],["Joe's Delight",236],["Julia",209],["I'll Never Be the Same",242],["Interpretation",246]],"the-two-sides-of-jack-wilson":[["The Scene Is Clean",331,"stereo"],["Glass Enclosure",275,"stereo"],["Good Time",305,"stereo"],["Kinta",238,"stereo"],["Once Upon a Summertime",178,"stereo"],["Sometime Ago",178,"stereo"],["The Good Life",280,"stereo"],["The End of a Love Affair",415,"stereo"]],"philly-joe-jones-avec-jef-gilson-et-son-ensemble":[["Sursaults",0],["Tabar Blues",0],["Espagnolade",0],["Fable of Gutemberg",0],["Invitation au voyage",0],["Interlude",0],["Activite",0],["Spontaneous Expression",0]],"archie-shepp-and-philly-joe-jones":[["The Lowlands",1113],["Howling in the Silence",1300]],"mo-joe":[["Mo' Joe",274],["Gone, Gone, Gone",461],["Baubles, Bangles and Breads",392],["Trailways Express",246],["Here's That Rainy Day",550],["Ladybird",320]],"quintessence":[["Sweet Dulcinea Blue",368],["Martina",497],["Second Time Around",224],["A Child Is Born",455],["Bass Face",609]],"four-seasons":[["I Mean You",352],["All of You",356],["Spring Is Here",426],["Star Eye",470],["If I Where a Bell",340],["Summertime",412],["Autumn Leaves",395]],"drum-songs":[["Trailways",417],["Invitation",419],["Helena",357],["Midnight Waltz",661],["Smoke Gets in Your Eyes",496],["Our Delight",375],["I Waited for You",344],["Bird",395],["Two Bass Hit",318],["Hi-Fly",466],["Drum Song",381]],"look-stop-and-listen":[["Look, Stop, and Listen",352],["If You Could See Me Now",335],["Choose Now",331],["Focus",350],["Killer Joe",368],["Dial 'B' for Beauty",305],["Our Delight",268],["Theme of No Repeat",352],["If You Could See Me Now (1st take)",342],["Look, Stop, and Listen (1st take)",313]],"song-for-wounded-knee":[["Song for Wounded Knee",286],["Watergate",327],["Itt and Allende",324],["Mr. Nixon and General Thieu",451],["The Rise and Fall of Tricky Dick",308],["America the Beautiful?",146],["Agnewistic",350]],"time-and-space":[["Turned Around",417],["Farah's Song",169],["The Rain Forest",239],["Hegwineeway",129],["Lydia",374],["Papa Daddy Revisited",826],["Stride Vibes",166],["Outside - Inside Blues",163],["Time & Space",207]],"sorcery":[["Sorcery #1",834],["The Right Time",141],["The Rock Thing",256],["The Reverend King Suite",862],["Four Levels of Joy",192],["Epilog",191]],"tales-of-another":[["Vignette",427],["Tone Field",478],["Major Major",545],["Trilogy I",514],["Trilogy II",586],["Trilogy III",381]],"pictures":[["Picture 1",288],["Picture 2",477],["Picture 3",313],["Picture 4",321],["Picture 5",365],["Picture 6",472]],"batik":[["Waterwheel",556],["Shades of Sutton Hoo",273],["Trellis",498],["Batik",974],["Green Room",374]],"percussion-profiles":[["Movement 1",465],["Movement 2",382],["Movement 3",290],["Movement 4",340],["Movement 5",1125],["Movement 6",142]],"new-directions":[["Bayou Fever",520],["Where or Wayne",747],["Dream Stalker",356],["One Handed Woman",650],["Silver Hollow",503]],"terje-rypdal-and-miroslav-vitous-and-jack-dejohnette":[["Sunrise",510],["Den forste sne",400],["Will",485],["Believer",388],["Flight",330],["Seasons",443]],"new-directions-in-europe":[["Salsa for Eddie G.",965],["Where or Wayne",753],["Bayou Fever",1104],["Multo Spiliagio",572]],"special-edition":[["One for Eric",591],["Zoot Suite",683],["Central Park West",194],["India",362],["Journey to the Twin Planet",524]],"to-be-continued":[["Maya",383],["Mountain in the Clouds",302],["Morning Lake",446],["To Be Continued",557],["This Morning",329],["Topplue, Votter & Skjerf",230],["Uncomposed Appendix",111]],"werner-pirchner-harry-pepl-and-jack-dejohnette":[["African Godchild",883],["Air, Love And Vitamines",437],["Good-bye, Baby Post",580],["Better Times In Sight",587]],"the-jack-dejohnette-piano-album":[["Minority",513],["Lydia",226],["Countdown",158],["Spiral",422],["Time After Time",240],["Milton",305],["Ahmad the Terrible",406],["Quiet Now",355]],"in-our-style":[["In Your Style",375],["Tin Can Alley",339],["Both Feet on the Ground",309],["The Dice",497],["Pastel Rhapsody",399],["Great Peace",409],["Kalimba",336]],"waltz-for-debby-2":[["My Foolish Heart",296],["Waltz for Debby",410],["Detour Ahead",434],["My Romance",435],["Some Other Time",307],["Milestones",395]],"conception-vessel":[["Georgian Bay",448],["Ch'i Energy",154],["Rebica",671],["Conception Vessel",464],["American Indian: Song of Sitting Bull",161],["Inspiration From a Vietnamese Lullaby",581]],"unexpected":[["Swirls",282],["Trio 3",261],["The Sunflower",323],["Predicament in Three Parts",329],["Synonym",312],["Statement",209],["Loops",485],["Unexpected",751]],"notes":[["Notes",260],["Batterie",281],["Piano Solo No. 1",324],["West 107th Street",300],["Just Us",269],["No. 3",250],["Turns",285],["Ballade",155],["Excerpt",168],["Love Hurts",295],["Inside",320],["Finale",197],["Diane",250]],"monk-in-motian":[["Crepuscule with Nellie",297],["Justice (Evidence)",281],["Ruby My Dear",292],["Straight No Chaser",268],["Bye-Ya",300],["Ugly Beauty",297],["Trinkle Tinkle",295],["Epistrophy",421],["Off Minor",261],["Reflections",289]],"on-broadway-volume-1":[["Liza",270],["Somewhere Over the Rainbow",195],["They Didn’t Believe Me",261],["What Is This Thing Called Love",295],["My Heart Belongs to Daddy",295],["Last Night When We Were Young",320],["I Concentrate on You",195],["Someone to Watch Over Me",561],["So in Love",246]],"in-the-year-of-the-dragon":[["Oblivion",200],["For John Malachi",214],["Rollano",253],["See You at Per Tutti’s",359],["Last Call",311],["No More Mr Nice Guy",428],["Invisible",278],["First Song",341],["In the Year of the Dragon",476]],"on-broadway-volume-2":[["Good Morning Heartache",293],["You and the Night and the Music",336],["Moonlight Becomes You",282],["But Not for Me",446],["Bess, Oh Where Is My Bess",264],["I Got Rhythm",327],["All the Things You Are",424],["Nice Work If You Can Get It",259],["It Might as Well Be Spring",355],["Look to the Rainbow",197],["Body and Soul",345]],"bill-evans":[["Show-Type Tune",377],["Turn Out the Stars",435],["Walkin' Up",340],["Very Early",355],["Five",215],["Time Remembered",449],["34 Skidoo",497],["Re:Person I Knew",435],["Children's Play Song",257]],"live-in-zurich":[["Areas / Solstice",1320],["Night Light Beach II",608],["Duets / Point In Time",819],["Dear Lord",381]],"paul-motian-on-broadway-vol-iii":[["How Deep Is the Ocean",413],["I Wish I Knew",406],["Just One of Those Things",377],["Crazy She Calls Me",259],["Tico Tico",169],["Weaver of Dreams",420],["The Way You Look Tonight",322],["Handfull of Stars",407],["Pennies From Heaven",325],["Skylark",300]],"live-at-the-village-vanguard":[["A Prayer for Peace",392,"live, 1990-12: Village Vanguard, New York, NY, United States"],["Obtuse Angles",367,"live, 1990-12: Village Vanguard, New York, NY, United States"],["It Should Have Happened a Long Time Ago",432,"live, 1990-12: Village Vanguard, New York, NY, United States"],["For Turiya",61,"live, 1990-12: Village Vanguard, New York, NY, United States"],["Fiasco",503,"live, 1990-12: Village Vanguard, New York, NY, United States"],["In the Year of the Dragon",461,"live, 1990-12: Village Vanguard, New York, NY, United States"],["Vanguard Blues",464,"live, 1990-12: Village Vanguard, New York, NY, United States"],["Mumbo Jumbo",569,"live, 1990-12: Village Vanguard, New York, NY, United States"],["Song for the Whales",480,"live, 1990-12: Village Vanguard, New York, NY, United States"]],"memoirs":[["Memoirs",590],["Monk’s Dream",476],["Dark Victory",259],["Latin Genetics",469],["This Is the Hour",370],["Insanity",254],["New Flame",586],["Sting a Ring",428],["Blues for Josh",328],["Enough Is Enough",494]],"untold-story":[["Chantango",489],["Abacus",427],["Episode",196],["For Your Peace",457],["September Waltz",341],["Mode VI",523],["Improlude",431],["Dream Book",330],["Django",271]],"the-montreal-tapes":[["Turnaround / When Will the Blues Leave?",797,"live, 1989-07-07: Festival international de jazz de Montréal 1989, UQAM / Salle Marie-Gérin-Lajoie, Montréal, QC, Canada"],["New Beginning",527,"live, 1989-07-07: Festival international de jazz de Montréal 1989, UQAM / Salle Marie-Gérin-Lajoie, Montréal, QC, Canada"],["Crossroads",400,"live, 1989-07-07: Festival international de jazz de Montréal 1989, UQAM / Salle Marie-Gérin-Lajoie, Montréal, QC, Canada"],["So Far So Good",447,"live, 1989-07-07: Festival international de jazz de Montréal 1989, UQAM / Salle Marie-Gérin-Lajoie, Montréal, QC, Canada"],["Ida Lupino",679,"live, 1989-07-07: Festival international de jazz de Montréal 1989, UQAM / Salle Marie-Gérin-Lajoie, Montréal, QC, Canada"],["Latin Genetics",275,"live, 1989-07-07: Festival international de jazz de Montréal 1989, UQAM / Salle Marie-Gérin-Lajoie, Montréal, QC, Canada"],["Body Beautiful",483,"live, 1989-07-07: Festival international de jazz de Montréal 1989, UQAM / Salle Marie-Gérin-Lajoie, Montréal, QC, Canada"],["Turnaround",471,"live, 1989-07-07: Festival international de jazz de Montréal 1989, UQAM / Salle Marie-Gérin-Lajoie, Montréal, QC, Canada"]],"piano-reflections":[["In a Sentimental Mood",146],["Things Ain’t What They Used to Be",172],["Reflections in D",210],["Who Knows",154],["Melancholia",199],["All Too Soon",185],["Prelude to a Kiss",180],["B Sharp Blues",152],["Passion Flower",183],["Janet",130],["Retrospection",235],["Dancers in Love",113],["Night Time",150],["Kinda Dukish",148]],"back-to-back-duke-ellington-and-johnny-hodges-play-the-blues":[["Wabash Blues",374],["Basin Street Blues",483],["Beale Street Blues",455],["Weary Blues",415],["St. Louis Blues",347],["Loveless Love",430],["Royal Garden Blues",323]],"side-by-side":[["Stompy Jones",397],["Squeeze Me",275],["Big Shoe",333],["Going Up",291],["Just a Memory",353],["Let's Fall in Love",408],["Ruint",153],["Bend One",179],["You Need to Rock",350]],"dance-air-force-date-1960":[["Stardust",0],["Paris Blues",0],["Portrait of Louis Armstrong (Such Sweet Thunder)",0],["Overture (Nutcracker Suite)",0],["Tenderly",0],["Black and Tan Fantasy / Creole Love Call / The Mooche",0],["Take the a Train",205],["Jeeps Blues",0],["Moonglow",0]],"blues-in-orbit":[["Three J's Blues",174],["Smada",159],["Pie Eye's Blues",209],["Sweet & Pungent",244],["C Jam Blues",294],["In a Mellow Tone",163],["Blues in Blueprint",220],["The Swingers Get the Blues, Too",191],["The Swinger's Jump",231],["Blues in Orbit",148],["Villes Ville Is the Place, Man",154]],"first-time-the-count-meets-the-duke":[["Battle Royal",336],["To You",237],["Take the \"A\" Train",229],["Until I Met You",297],["Wild Man",345],["Segue in C",505],["B D B",245],["Jumpin' at the Woodside",187]],"piano-in-the-foreground":[["I Can't Get Started",261],["Cong-Go",254],["Body and Soul",282],["Blues for Jerry",278],["Fontainebleau Forest",167],["Summertime",230],["It's Bad to Be Forgotten",196],["A Hundred Dreams Ago",145],["So",272],["Searching (Pleading for Love)",107],["Springtime in Africa",224]],"duke-ellington-and-john-coltrane":[["In a Sentimental Mood",252,"studio, 1962-09-26: original stereo master recording"],["Take the Coltrane",280,"studio, 1962-09-26: original stereo master recording"],["Big Nick",265,"studio, 1962-09-26: original stereo master recording"],["Stevie",260,"studio, 1962-09-26: original stereo master recording"],["My Little Brown Book",320,"studio, 1962-09-26: original stereo master recording"],["Angelica",356,"studio, 1962-09-26: original stereo master recording"],["The Feeling of Jazz",330,"studio, 1962-09-26: original stereo master recording"]],"duke-ellington-meets-coleman-hawkins":[["Limbo Jazz",313],["Mood Indigo",357],["Ray Charles' Place",246],["Wanderlust",302,"Gray remastering"],["You Dirty Dog",259],["Self Portrait (of the Bean)",232],["The Jeep Is Jumpin'",289],["The Ricitic",352]],"ella-at-dukes-place":[["Something to Live For",213],["A Flower Is a Lovesome Thing",298],["Passion Flower",276],["I Like the Sunrise",204],["Azure",410],["Imagine My Frustation",287],["Duke's Place",248],["Brown Skin Gal in the Calico Gown",302],["What Am I Here For",330],["Cotton Tail",220]],"serenade-to-sweden":[["Serenade to Sweden",190],["The Boy in My Dreams",150],["Stoona",173],["La de Doody Doo",135],["Strange Visitor",150],["Azure",170],["Come Sunday",290],["\"C\" Jam Blues",156],["I Didn't Know About You",250],["Satin Doll",175],["Take Love Easy",202],["Babsie",125],["(I Want) Something to Live For",168],["I'm Beginning to See the Light",158],["Untitled Lullaby",153]],"concert-of-sacred-music":[["In the Beginning God",954],["Tell Me It’s the Truth",170],["Come Sunday",233],["The Lord’s Prayer",162],["Come Sunday",365],["Will You Be There? / Ain’t but the One",283],["New World A-Coming",507],["David Danced Before the Lord With All His Might",392]],"francis-a-and-edward-k":[["Follow Me",237],["Sunny",255,"original studio master"],["All I Need Is the Girl",302],["Indian Summer",255],["I Like the Sunrise",302],["Yellow Days",300],["Poor Butterfly",270],["Come Back to Me",202]],"the-far-east-suite":[["Tourist Point of View",310],["Bluebird of Delhi (Mynah)",195],["Isfahan",246,"take 1"],["Depk",170],["Mount Harissa",462],["Blue Pepper (Far East of the Blues)",182],["Agra",156],["Amad",267],["Ad Lib on Nippon",692]],"ella-and-duke-at-the-cote-dazur":[["Mack the Knife",296],["The Old Circus Train Turn-Around Blues",657],["Lullaby of Birdland",173,"live, 1966-07-28: Jazz à Juan, Juan-les-Pins, France"],["Trombonio-Bustoso-Issimo",247],["Going Out of My Head",183],["How Long Has This Been Going On?",174],["Diminuendo in Blue and Blow by Blow",454],["It Don’t Mean a Thing (If It Ain’t Got That Swing)",431],["All Too Soon",458],["Misty",184],["Jazz Samba",349],["Rose of the Rio Grande",192],["The More I See You",238],["The Matador (El viti)",251],["Squeeze Me",227]],"sing-along-with-basie":[["Jumpin’ at the Woodside",201],["Going to Chicago Blues",254],["Tickle Toe",160],["Let Me See",196],["Every Tub",207],["Shorty George",189],["Rusty Dusty Blues",228],["The King",206],["Swingin’ the Blues",185],["Li’l Darlin’",278]],"basie-plays-hefti":[["Has Anyone Here Seen Basie",163],["Cute",192],["Pensive Miss",230],["Sloo Foot",189],["It's Awf'ly Nice to Be With You",214],["Scoot",150],["A Little Tempo, Please",158],["Late Date",199],["Countdown",167],["Bag'a Bones",164],["Pony Tail",179]],"the-atomic-mr-basie":[["Kid From Red Bank",158,"stereo"],["Duet",249,"stereo"],["After Supper",243,"stereo"],["Flight of the Foo Birds",200,"stereo"],["Teddy the Toad",197,"stereo"],["Whirlybird",269,"stereo"],["Splanky",214,"stereo"],["Fantail",214,"stereo"],["Lil’ Darlin’",328,"stereo"]],"count-basie-and-his-orchestra-swings-tony-bennett-sings":[["Life Is a Song",173],["Plenty of Money",93],["Jeepers Creepers",128],["Are You Havin’ Any Fun",168],["Anything Goes",142],["Strike Up the Band",93],["Chicago",128],["I’ve Grown Accustomed to Her Face",184],["Poor Little Rich Girl",212],["Growing Pains",216],["I Guess I’ll Have to Change My Plans",102]],"count-basie-sarah-vaughan":[["Perdido",133],["Lover Man",238],["I Cried for You",176],["Alone",236],["There Are Such Things",192],["The Gentleman Is a Dope",166],["You Go to My Head",293],["Until I Met You",191],["You Turned the Tables on Me",204],["Little Man (You've Had a Busy Day)",291]],"sammy-davis-and-count-basie-our-shining-hour":[["My Shining Hour",132],["Teach Me Tonight",185],["Work Song",135],["Why Try to Change Me Now",207],["Blues for Mr. Charlie",221],["April in Paris",170],["New York City Blues",170],["You're Nobody Till Somebody Loves You",181],["She's a Woman (W-O-M-A-N)",141],["The Girl From Ipanema",247],["Keepin' Out the Mischief Now",173],["Bill Basie Won't You Please Come Home",159]],"basie-picks-the-winners":[["Watermelon Man",0,"stereo"],["That's All",0,"stereo"],["I Won't Cry Anymore",0,"stereo"],["Main Theme From \"Exodus\"",0,"stereo"],["I'll Get By (As long as I Have You)",0,"stereo"],["My Kind of Town",0,"stereo"],["I'm Walking",0,"stereo"],["Come Rain or Come Shine",0,"stereo"],["Volare (Nel Blu, Dipinto di Blu)",0,"stereo"],["Nobody Knows You When You're Down and Out",0,"stereo"],["Oh, Lonesome Me",0,"stereo"]],"big-band-scene-65":[["The Big Walk",175,"stereo"],["Molasses",370,"stereo"],["Loneliness",218,"stereo"],["Ubeknownst",218,"stereo"],["Toot Sweet",185,"stereo"],["\"X\" Stream",190,"stereo"],["Sin Blues",169,"stereo"],["By Bye Blackbird",178,"stereo"],["Sometimes I Feel Like a Motherless Child",174,"stereo"],["Saturday Nite",167,"stereo"],["Maria",180,"stereo"]],"arthur-prysock-count-basie":[["I Could Have Told You",225,"stereo"],["Ain’t No Use",163,"stereo"],["I Could Write a Book",220,"stereo"],["Gone Again",185,"stereo"],["Come Home",220,"stereo"],["I Worry Bout You",135,"stereo"],["What Will I Tell My Heart",165,"stereo"],["Don’t Go to Strangers",180,"stereo"],["I’m Lost",200,"stereo"],["I’m Gonna Sit Right Down and Write Myself a Letter",172,"stereo"],["Come Rain or Come Shine",141,"stereo"]],"the-board-of-directors-annual-report":[["Gentle on My Mind",165],["Cherry",208],["You Never Miss the Water 'Till the Well Runs Dry",174],["Glow Worm",146],["Sent for You Yesterday and Here You Come Today",218],["Sunny",214],["I'll Be Around",165],["Cielito Lindo",141],["Blue and Sentimental",215],["Every Day",177]],"at-the-savoy-ballroom-1937-1944":[["Moten Swing",100],["Shout and Feel It",138],["The Me and You Used to Be",217],["The Count Steps In",152],["I'll Always Be in Love With You",175],["When My Dream-Boat Comes Home",132],["Swing Brother Swing",110],["Down for Double",185],["Rockin' the Blues",171],["Wiggle Woogie",120],["Andy's Blues",283],["I've Found a New Baby",175],["Basie Boogie",130]],"count-basie-voices":[["Perdido",129],["Sent for You Yesterday",186],["Segue in C",371],["Shorty George",189],["Strike Up the Band",91],["Broadway",200],["Lil’ Darlin",277],["Little Pony",144],["Gee Baby",151],["H.R.H",160],["Lover Man",238],["Lonesome",188],["Everyday",282],["Jelly Jelly",185],["Whirly Bird",246],["Chicago",128],["Mean to Me",169],["Rat Race",159],["Stormy Monday Blue",191],["Cute",191],["You Go to My Head",289],["Rusty Dusty Blues",226],["Lullaby of Birland",113],["Boogie Woogie",179]],"the-bosses":[["The Honeydripper",407],["Honey Hush",161],["Cherry Red",286],["Night Time Is the Right Time",239],["Blues Around the Clock",303],["Since I Fell for You",241],["Flip, Flop, and Fly",212],["Wee Baby Blues",341],["Good Mornin' Blues",234],["Roll 'em Pete",257]],"basie-jam":[["Doubling Blues",417],["Hanging Out",563],["Red Bank Blues",530],["One-Nighter",690],["Freeport Blues",584]],"satch-and-josh":[["Buns Blues",276],["These Foolish Things",344],["“RB”",334],["Burning",252],["Exactly Like You",377],["Jumpin’ at the Woodside",174],["Louie B.",382],["Lester Leaps In",248],["Big Stockings",268],["S & J Blues",472]],"gil-evans-and-ten":[["Remember",274],["Ella Speed",351],["Big Stuff",289],["Nobody’s Heart",266],["Just One of Those Things",266],["If You Could See Me Now",259],["Jambangle",298]],"great-jazz-standards":[["Davenport Blues",265],["Straight, no Chaser",379],["Ballad of the Sad Young Men",240],["Joy Spring",169],["Django",485],["Chant of the Weed",265],["La Nevada (Theme)",375]],"the-individualism-of-gil-evans":[["The Barbara Song",595],["Las Vegas Tango",373],["Flute Song / Hotel Me",745],["El Toreador",210]],"masabumi-kikuchi-gil-evans":[["Ictus",99],["Thoroughbred",638],["Priestess",549],["Love In The Open",689],["Drizzling Rain",360],["Eleven #11",158]],"svengali":[["Thoroughbred",393],["Blues in Orbit",614],["Eleven",100],["Cry of Hunger",618],["Summertime",235],["Zee Zee",460]],"there-comes-a-time":[["King Porter Stomp",228],["There Comes a Time",970],["Makes Her Move",85],["Little Wing",303],["The Meaning of the Blues",351],["Aftermath the Fourth Movement Children of the Fire",345],["Anita's Dance",173]],"little-wing":[["Dr. Jeckyll (Jackle)",1032],["The Meaning of the Blues",594],["Little Wing",1588]],"heroes":[["Prince of Darkness",372],["Reincarnation of a Loverbird",409],["Aprilling",507],["What Am I Here For",377],["All the Things You Are",413],["Prelude N° 20 en C minor, Opus 28",378],["Blues Improvisation/ Zee Zee",378],["Lover Man (Oh, Where Can You Be?)",381]],"misa-espiritual-airtos-brazilian-mass":[["Entróito",571],["Kyrie",491],["Gloria",688],["Comunhão / Finis",470]],"priestess":[["Priestess",1184],["Short Visit",727],["Lunar Eclipse",264],["Orange Was the Color of Her Dress Then Blue Silk",282]],"live-at-sweet-basil":[["Parabola",1107],["Voodoo Chile",436],["Orange Was the Color of Her Dress, Then Silk Blue",363],["Prince of Darkness",349],["Blues in ''c''",1482],["Goodbye Pork Pie Hat",570],["Up From the Skies",508]],"live-at-the-public-theater-volume-2-new-york-1980":[["Copenhagen Sight",385],["Zee Zee",665],["Sirhan's Blues",465],["Stone Free",838],["Orange Was the Colour of Her Dress",575]],"live-at-the-public-theater-volume-1-new-york-1980":[["Anita's Dance",1032],["Jelly Rolls",288],["Alyrio",194],["Variations on the Misery",380],["Gone, Gone. Gone",470],["Up From the Skies",259]],"the-gil-evans-orchestra-plays-the-music-of-jimi-hendrix":[["Angel",252],["Crosstown Traffic / Little Miss Lover",394],["Castles Made of Sand / Foxey Lady",687],["Up From the Skies (take 1 - original master)",559],["1983 - A Merman I Should Turn to Be",451],["Voodoo Chile",303],["Gypsy Eyes",222],["Little Wing",334],["Up From the Skies (take 2 - alternate take)",594]],"concierto-de-aranjuez":[["Concierto De Aranjuez, Parts 1 & 2",1012,"live, 1961-05-19: Carnegie Hall, New York, NY, USA"],["Teo/Walkin'/I Thought About You",1407],["Spring Is Here/No Blues",892],["Oleo / Someday My Prince Will Come / The Meaning of the Blues / Lament / New Rhumba",1115]],"jazz-by-sun-ra":[["Brainville",269],["Call for All Demons",270],["Transition",220],["Possession",300],["Street Named Hell",235],["Lullaby for Realville",280],["Future",195],["New Horizons",185],["Fall Off the Log",240],["Sun Song",220]],"the-heliocentric-worlds-of-sun-ra-volume-1":[["Heliocentric",261],["Outer Nothingness",458],["Other Worlds",276],["The Cosmos",450],["Of Heavenly Things",346],["Nebulae",200],["Dancing in the Sun",116]],"monorails-and-satellites":[["Space Towers",217],["Cogitation",395],["Skylight",239],["The Alter Destiny",188],["Easy Street",218],["Blue Differentials",174],["Monorails and Satellites",336],["The Galaxy Way",197]],"space-is-the-place":[["Space Is the Place",1275],["Images",376],["Discipline 33",293],["Sea of Sounds",462],["Rocket Number Nine",174]],"st-louis-blues-solo-piano":[["Ohosnisixaeht",350,"live, 1977-07-03: The Axis in SoHo, New York, NY, USA"],["St. Louis Blues",300,"live, 1977-07-03: The Axis in SoHo, New York, NY, USA"],["Three Little Words",340,"live, 1977-07-03: The Axis in SoHo, New York, NY, USA"],["Honeysuckle Rose",200,"live, 1977-07-03: The Axis in SoHo, New York, NY, USA"],["Sky and Sun",365,"live, 1977-07-03: The Axis in SoHo, New York, NY, USA"],["I Am We Are I",375,"live, 1977-07-03: The Axis in SoHo, New York, NY, USA"],["Thoughts on Thoth",387,"live, 1977-07-03: The Axis in SoHo, New York, NY, USA"]],"new-steps":[["My Favorite Things",494],["Moon People",464],["Sun Steps",691],["Exactly Like You",360],["Friend and Friendship",409],["Rome at Twilight",306],["When There Is No Sun",276],["The Horo",920]],"omniverse":[["The Place of Five Points",257],["West End Side of Magic City",365],["Dark Lights in a White Forest",653],["Omniverse",522],["Visitant of the Ninth Ultimate",572]],"visions":[["Astro",470],["Utopia",490],["Visions",170],["Constructive Neutrons",610],["Space Dance",490]],"aurora-borealis":[["Prelude in C# Minor",248],["Quiet Ecstasy",287],["Aurora Borealis",266],["Omniscience",552]],"john-cage-meets-sun-ra":[["[untitled]",1283],["[untitled]",1339]],"blue-delight":[["Blue Delight",673],["Out of Nowhere",329],["Sunrise",711],["Nashira",251],["They Dwell on Other Planes",885],["Gone With the Wind",353],["Your Guest Is as Good as Mine",356],["Days of Wine and Roses",418]],"standards-2":[["Can This Be Love",366,"1955: Sun Ra's apartment, Chicago, IL, USA"],["Sometimes I'm Happy",408,"late 1962 - early 1963: Choreographer's Workshop, New York, NY, USA"],["Time After Time",213,"late 1962 - early 1963: Choreographer's Workshop, New York, NY, USA"],["Easy to Love",209,"late 1962 - early 1963: Choreographer's Workshop, New York, NY, USA"],["Keep Your Sunny Side Up",217,"late 1962 - early 1963: Choreographer's Workshop, New York, NY, USA"],["But Not for Me",403,"late 1962 - early 1963: Choreographer's Workshop, New York, NY, USA"]],"piano-recital-teatro-la-fenice":[["Free Improvisation",297],["Blues",273],["Love in Outer Space",315],["Outer Spaceways Inc.",415],["Take the \"A\" Train",252],["St. Louis Blues",266],["Penthouse Serenade (When We're Alone)",352],["Angel Race",237],["Free Improvisation",247],["Honeysuckle Rose",440],["Friendly Galaxy / Spontaneous Simplicity",456]],"the-anthology-album":[["Posession",293],["Tapestry from and Asteroid",180],["Space Jazz Reverie",293],["China Gates",202],["Blues at Midnight",388],["Velvet",197],["The Beginning",387],["Looking Outward",168],["Enlightenment",300],["Horoscope",222],["Sunology, Pt. II",422],["Saturn",215],["New Horizons",180],["New Day",349],["Sun Song",216],["Transition",215],["El Is a Sound of Joy",234],["Of Wounds and Something Else",171],["Jet Flight",193],["Hours After",220],["Street Named Hell",214],["What's That",133],["Kingdom of Not",329],["Bassism",244],["Medicine for a Nightmare",143],["Fall off the Log",234],["Soft Talk",159],["Portrait of the Living Sky",107],["India",286],["Future",169],["Call for All Demons",309],["Sunology",339],["Where Is Tomorrow",167],["Lullaby for Realville",277],["Images",227],["Super Blonde",153],["Brainville",249],["Advice to Medics",120],["Ancient Aiethopia",542]],"haverford-college-1980-solo-rhodes-piano":[["Love in Outer Space",253],["Haverford Impromptu #1",201],["Rhapsody in Blue",286],["St. Louis Blues",261],["Space Is the Place / Over the Rainbow",438],["Haverford Impromptu #2",369],["Walt Dickerson Vibraphone Solo",1480]],"lover-man":[["Lover Man (Oh, Where Can You Be?)",197],["That Ole Devil Called Love",175],["You're My Thrill",204],["Crazy He Calls Me",185],["My Man (Mon Homme)",178],["Porgy",177],["There Is No Greater Love",179],["Solitude",190,"1947-02-13"]],"billie-holiday-sings":[["I Only Have Eyes for You",177],["You Turned the Tables on Me",209],["Blue Moon",211],["Solitude",211],["These Foolish Things",218],["You'd Be So Easy to Love",181],["You Go to My Head",176],["East of the Sun",174]],"solitude":[["East of the Sun (and West of the Moon)",176],["Blue Moon",211],["You Go to My Head",177],["You Turned the Tables on Me",208],["Easy to Love",182],["These Foolish Things (Remind Me of You)",215],["I Only Have Eyes for You",174],["Solitude",212],["Everything I Have Is Yours",225],["Love for Sale",179],["Moonglow",180],["Tenderly",205]],"an-evening-with-billie-holiday":[["Stormy Weather",221],["Lover Come Back to Me",216],["My Man",157,"1952 version"],["He's Funny That Way",191],["Yesterdays",169],["Tenderly",203],["I Can't Face the Music",194],["Remember",154]],"billie-holiday":[["Love for Sale",176],["Moon Glow",178],["Everything I Have Is Yours",223],["If the Moon Turns Green",166],["Autumn in New York",223],["How Deep Is the Ocean",180],["What a Little Moonlight Can Do",194],["I Cried for You",147]],"jazz-at-the-philharmonic":[["Body and Soul",205,"live, 1945-02-12: Philharmonic Auditorium, Los Angeles, CA, USA"],["Strange Fruit",173,"live, 1945-02-12: Philharmonic Auditorium, Los Angeles, CA, USA"],["Travelin' Light",208,"live, 1946-10-07: Shrine Auditorium, Los Angeles, CA, USA"],["He's Funny That Way",172],["The Man I Love",184,"live, 1946-06-03: Carnegie Hall, New York, NY, USA"],["Gee Baby Ain't I Good to You",140,"live, 1946-06-03: Carnegie Hall, New York, NY, USA"],["All of Me",116,"live, 1946-06-03: Carnegie Hall, New York, NY, USA"],["Billie's Blues",213]],"music-for-torching":[["It Had to Be You",243],["Come Rain or Come Shine",265],["I Don't Want to Cry Anymore",236],["I Don't Stand a Ghost of a Chance With You",269],["A Fine Romance",214],["Gone With the Wind",205],["I Get a Kick Out of You",342],["Isn't This a Lovely Day?",257]],"velvet-mood":[["Prelude to a Kiss",334],["When Your Lover Has Gone",297],["Please Don't Talk About Me When I'm Gone",259],["Nice Work If You Can Get It",229],["I Gotta Right to Sing the Blues",352],["What's New",256],["I Hadn't Anyone Till You",242],["Everything I Have Is Yours",271]],"lady-sings-the-blues":[["Lady Sings the Blues",229],["Trav'lin' Light",193],["I Must Have That Man",189],["Some Other Spring",223],["Strange Fruit",189],["No Good Man",207],["God Bless the Child",242,"1956 version"],["Good Morning Heartache",213],["Love Me or Leave Me",160],["Too Marvelous for Words",138],["Willow Weep for Me",195],["I Thought About You",172]],"body-and-soul-2":[["Body and Soul",382],["They Can't Take That Away From Me",253],["Darn That Dream",379],["Let's Call the Whole Thing Off",207],["Comes Love",243,"mono"],["Gee, Baby, Ain't I Good to You",339],["Embraceable You",411,"mono"],["Moonlight in Vermont",236],["Comes Love (false start 1)",33],["Comes Love (false start 2)",49],["Comes Love (alternate take)",237]],"songs-for-distingue-lovers":[["Day in Day Out",411],["A Foggy Day",284],["Stars Fell on Alabama",272],["One for My Baby (and One More for the Road)",343],["Just One of Those Things",335],["I Didn’t Know What Time It Was",360]],"stay-with-me":[["I Wished on the Moon",409,"1955-02-14"],["Ain't Misbehavin'",278],["Everything Happens to Me",380],["Say It Isn't So",181,"1955-02-14"],["I've Got My Love to Keep Me Warm",236],["Always",237],["Do Nothing Till You Hear From Me",300]],"the-blues-are-brewin":[["Keeps On Rainin’",194],["Gimme a Pigfoot and a Bottle of Beer",165],["Baby, I Don’t Cry Over You",192],["My Sweet Hunk o’ Trash",200],["Somebody’s on My Mind",177],["Guilty",193],["The Blues Are Brewin’",184],["Do Your Duty",197],["Baby Get Lost",199],["You Can’t Lose a Broken Heart",195],["Now or Never",197],["Big Stuff",152]],"at-newport-2":[["This Can’t Be Love",104,"live, 1957-07-04: Newport Jazz Festival, Freebody Park, Newport, RI, USA"],["I Got It Bad and That Ain’t Good",267,"live, 1957-07-04: Newport Jazz Festival, Freebody Park, Newport, RI, USA"],["Body and Soul",268,"live, 1957-07-04: Newport Jazz Festival, Freebody Park, Newport, RI, USA"],["April in Paris",242,"live, 1957-07-04: Newport Jazz Festival, Freebody Park, Newport, RI, USA"],["I’ve Got a Crush on You",146,"live, 1957-07-04: Newport Jazz Festival, Freebody Park, Newport, RI, USA"],["Airmail Special",274,"live, 1957-07-04: Newport Jazz Festival, Freebody Park, Newport, RI, USA"],["I Can’t Give You Anything but Love",420,"live, 1957-07-04: Newport Jazz Festival, Freebody Park, Newport, RI, USA"],["Nice Work If You Can Get It",159,"live, 1957-07-06: Newport Jazz Festival, Freebody Park, Newport, RI, USA"],["Willow Weep for Me",190,"live, 1957-07-06: Newport Jazz Festival, Freebody Park, Newport, RI, USA"],["My Man",212,"live, 1957-07-06: Newport Jazz Festival, Freebody Park, Newport, RI, USA"],["Lover Come Back to Me",127,"live, 1957-07-06: Newport Jazz Festival, Freebody Park, Newport, RI, USA"],["Lady Sings the Blues",182,"live, 1957-07-06: Newport Jazz Festival, Freebody Park, Newport, RI, USA"],["What a Little Moonlight Can Do",199,"live, 1957-07-06: Newport Jazz Festival, Freebody Park, Newport, RI, USA"]],"lady-in-satin":[["I´m a Fool to Want You",206],["For Heaven’s Sake",209],["You Don’t Know What Love Is",231],["I Get Along Without You Very Well",182],["For All We Know",176],["Violets for Your Furs",206],["You’ve Changed",200],["It’s Easy to Remember",243],["But Beautiful",272],["Glad to Be Unhappy",250],["I’ll Be Around",207],["The End of a Love Affair",288],["Prelude to a Kiss",335],["A Ghost of a Chance",267],["Gone With the Wind",204],["Come Rain or Come Shine",262],["What’s New?",256],["Fine and Mellow",381],["When Your Lover Has Gone",150],["Don’t Explain",172]],"ella-sings-gershwin":[["Someone to Watch Over Me",197,"1950-09-12, mx. 76836-A"],["My One and Only (What Am I Gonna Do)",197,"1950-09-11, mx. 76824-A"],["But Not for Me",195,"1950-09-12, mx. 76834-A"],["Looking for a Boy",190,"1950-09-11, mx. 76823-A"],["I’ve Got a Crush on You",190,"1950-09-11, mx. 76826-A"],["How Long Has This Been Going On?",192,"1950-09-11, mx. 76825-A"],["Maybe",207,"1950-09-12, mx. 76837-A"],["Soon",167,"1950-09-12, mx. 76835-A"]],"ella-songs-in-a-mellow-mood":[["I’m Glad There Is You (in This World of Ordinary People)",186],["What Is There to Say?",199],["People Will Say We’re in Love",189],["Please Be Kind",213],["Until the Real Thing Comes Along",175,"1954-03-29, mx. 86091"],["Makin’ Whoopee!",184],["Imagination",154],["Star Dust",239],["My Heart Belongs to Daddy",156],["You Leave Me Breathless",184,"1954-03-30, mx. 86096"],["Baby, What Else Can I Do?",227],["Nice Work If You Can Get It",158]],"sweet-and-hot":[["Thanks for the Memory",148],["It Might as Well Be Spring",162,"1955-04-01, mx. L-8281"],["You’ll Never Know",189],["I Can’t Started",186],["Moanin’ Low",162,"mx. L 7519; live, Bing Crosby Show"],["Taking a Chance on Love",188,"mx. L 7520; live, Bing Crosby Show"],["That Old Black Magic",151],["Old Devil Moon",179],["Lover, Come Back to Me",121],["Between the Devil and the Deep Blue Sea",138,"1955-04-27, mx. L-8366"],["(If You Can’t Sing It) You’ll Have to Swing It",310,"Parts 1 & 2"]],"lullabies-of-birdland":[["Lullaby of Birdland",171,"1954-06-04, mx. 86367"],["Rough Ridin’",195],["Angel Eyes",175],["Smooth Sailing",186],["Oh, Lady Be Good",188,"1947-03-19, mx. 73820-A"],["Later",153],["Ella Hums the Blues",313],["How High the Moon",195],["Basin Street Blues",188],["Air Mail Special",183],["Flying Home",148,"1945-10-04, mx. 73066-A"]],"ella-fitzgerald-sings-the-rodgers-and-hart-song-book":[["Have You Met Miss Jones?",223],["You Took Advantage of Me",211],["A Ship Without a Sail",251],["To Keep My Love Alive",218],["Dancing on the Ceiling",250],["The Lady Is a Tramp",204],["With a Song in My Heart",166],["Manhattan",171,"1956-08-29"],["Johnny One Note",136],["I Wish I Were in Love Again",160],["Spring Is Here",222],["It Never Entered My Mind",250],["This Can’t Be Love",178],["Thou Swell",127],["My Romance",226],["Where or When",171],["Little Girl Blue",233],["Give It Back to the Indians",195],["Ten Cents a Dance",250],["There’s a Small Hotel",170],["I Didn’t Know What Time it Was",229],["Everything I’ve Got",205],["I Could Write a Book",220],["Blue Room",194,"1956-08-29"],["My Funny Valentine",235],["Bewitched",424],["Mountain Greenery",136],["Wait Til You See Her",94],["Lover",196],["Isn’t It Romantic",182],["Here in My Arms",116],["Blue Moon",194,"1956-08-29"],["My Heart Stood Still",186],["I’ve Got Five Dollars",162]],"ella-fitzgerald-sings-the-cole-porter-song-book":[["All Through the Night",197],["Anything Goes",203],["Miss Otis Regrets (She’s Unable to Lunch Today)",182],["Too Darn Hot",230],["In the Still of the Night",160],["I Get a Kick Out of You",241],["Do I Love You?",231],["I’m Always True to You in My Fashion",170],["Let’s Do It (Let’s Fall in Love)",213],["Just One of Those Things",212],["Ev’ry Time We Say Goodbye",214],["All of You",105],["Begin the Beguine",219],["Get Out of Town",204],["I Am in Love",248],["From This Moment On",196],["I Love Paris",296],["You Do Something to Me",140,"1956-02-08"],["Ridin’ High",197],["Easy to Love",204],["It’s All Right With Me",186],["Why Can’t You Behave?",304],["What Is This Thing Called Love?",121],["You’re the Top",217],["Love for Sale",352],["It’s Delovely",124],["Night and Day",182],["Ace in the Hole",117],["So in Love",230],["I’ve Got You Under My Skin",163,"1956-02-09"],["I Concentrate on You",192],["Don’t Fence Me In",198]],"ella-fitzgerald-sings-the-duke-ellington-song-book":[["Rockin’ in Rhythm",317],["Drop Me Off in Harlem",228],["Day Dream",236],["Caravan",231],["Take the “A” Train",397],["I Ain’t Got Nothing but the Blues",279],["Clementine",157],["I Didn’t Know About You",250],["I’m Beginning to See the Light",204],["Lost in Meditation",204],["Perdido",370],["Cotton Tail",203],["Do Nothin’ Till You Hear From Me",458],["Just A-Sittin’ and A-Rockin’",210],["Solitude",124,"1956-09-04"],["Rocks in My Bed",236],["Satin Doll",206],["Sophisticated Lady",318],["Just Squeeze Me",253],["It Don’t Mean a Thing (If It Ain’t Got That Swing)",252],["Azure",138]],"ella-fitzgerald-sings-the-duke-ellington-song-book-volume-2":[["I Let a Song Go Out of My Heart",248],["In a Sentimental Mood",164],["Don't Get Around Much Anymore",299],["Prelude to a Kiss",326],["Mood Indigo",204],["In a Mellow Tone",307],["Love You Madly",277],["Lush Life",217],["Squatty Roo",218],["I'm Just a Lucky So and So",252],["All Too Soon",262],["Everything but You",173],["I Got It Bad and That Ain't Good",371],["Bli-Blip",181],["Chelsea Bridge",200],["Portrait of Ella Fitzgerald",970],["The E and D Blues (E for Ella D for Duke)",288]],"like-someone-in-love":[["There’s a Lull in My Life",208],["More Than You Know",198],["What Will I Tell My Heart",213,"1957 recording"],["I Never Had a Chance",169,"1957 recording"],["Close Your Eyes",178],["We’ll Be Together Again",202],["Then I’ll Be Tired of You",195],["Like Someone in Love",192],["Midnight Sun",239],["I Thought About You",177],["You’re Blase",240],["Night Wind",201],["What’s New",188],["Hurry Home",282],["How Long Has This Been Going On",351]],"ella-fitzgerald-sings-the-irving-berlin-song-book":[["Let’s Face the Music and Dance",178],["You’re Laughing at Me",197],["Let Yourself Go",139],["You Can Have Him",226],["Russian Lullaby",115],["Puttin’ On the Ritz",138],["Get Thee Behind Me Satan",228],["Alexander’s Ragtime Band",163],["Top Hat, White Tie and Tails",156],["How About Me",197],["Cheek to Cheek",228],["I Used to Be Color Blind",153],["Lazy",160],["How Deep Is the Ocean (How High Is the Sky)",191],["All by Myself",149],["Remember",207],["Suppertime",199],["How’s Chances",169],["Heat Wave",145],["Isn’t This a Lovely Day",209],["You Keep Coming Back Like a Song",216],["Reaching for the Moon",138],["Slumming on Park Avenue",144],["The Song Is Ended",150],["I’m Putting All My Eggs in One Basket",180],["Now It Can Be Told",192],["Always",189],["It’s a Lovely Day Today",148],["Change Partners",198],["No Strings (I’m Fancy Free)",183],["I’ve Got My Love to Keep Me Warm",178,"1958-03-18, Songbooks version"]],"ella-fitzgerald-sings-the-gershwin-song-book-volume-1":[["But Not for Me",214],["Fascinatin’ Rhythm",204],["They All Laughed",184,"1959 Song Books recording"],["The Man I Love",233],["Nice Work If You Can Get It",212],["Clap Yo’ Hands",149],["Let’s Call the Whole Thing Off",268,"1959-03-26, Songbooks version"],["Love Is Here to Stay",234],["I Was Doing All Right",207],["He Loves and She Loves",168],["Lorelei",181],["(I’ve Got) Beginner’s Luck",188]],"ella-fitzgerald-sings-the-gershwin-song-book-vol-2":[["Someone to Watch Over Me",273],["’S Wonderful",211,"1959 \"Complete American Songbook\" recording"],["Embraceable You",293],["They Can’t Take That Away From Me",191],["For You, for Me, for Evermore",206],["Soon",143],["A Foggy Day",214],["I’ve Got a Crush on You",211],["Looking for a Boy",186,"1959-03-26, 22774-6"],["Oh, Lady Be Good!",242],["Who Cares?",186],["Love Walked In",234]],"get-happy":[["Somebody Loves Me",158],["Cheerful Little Earful",130],["You Make Me Feel So Young",142],["Beat Me, Daddy, Eight to the Bar",151],["Like Young",183],["Cool Breeze",120],["Moonlight Becomes You",189],["Blue Skies",226],["You Turned the Tables on Me",153],["Gypsy in My Soul",162],["Goody-Goody",151],["St. Louis Blues",242]],"ella-swings-lightly":[["Little White Lies",152],["You Hit the Spot",165],["What’s Your Story, Morning Glory?",161],["Just You, Just Me",141],["As Long as I Live",228],["Teardrops From My Eyes",227],["Gotta Be This or That",187],["Moonlight on the Ganges",144],["My Kinda Love",223],["Blues in the Night",430],["If I Were a Bell",155],["You’re an Old Smoothie",167],["Little Jazz",185],["You Brought a New Kind of Love to Me",140],["Knock Me a Kiss",248],["720 in the Books",174]],"ella-fitzgerald-sings-the-george-and-ira-gershwin-song-book":[["Ambulatory Suite (instrumental)",441],["The Preludes (instrumental)",397],["Sam and Delilah",199],["But Not for Me",215],["My One and Only",158],["Let’s Call the Whole Thing Off",270,"1959-03-26, Songbooks version"],["Beginner’s Luck",190],["Oh, Lady Be Good",243],["Nice Work If You Can Get It",215],["Things Are Looking Up",186],["Just Another Rhumba",337],["How Long Has This Been Going On?",228],["’S Wonderful",212,"1959 \"Complete American Songbook\" recording"],["The Man I Love",234],["That Certain Feeling",186],["By Strauss",153],["Someone to Watch Over Me",275],["The Real American Folk Song (Is a Rag)",227],["Who Cares?",185],["Looking for a Boy",185,"1959-03-26, 22774-6"],["They All Laughed",186,"1959 Song Books recording"],["My Cousin in Milwaukee",191],["Somebody From Somewhere",189],["A Foggy Day",230],["Clap Your Hands",148],["For You, for Me, for Everyone",203],["Stiff Upper Lip",170],["Boy Wanted",213],["Strike Up the Band",153],["Soon",140],["I’ve Got a Crush on You",206],["Bidin’ My Time",160],["Aren’t You Kind of Glad We Did?",208],["Of Thee I Sing (Baby)",187],["“The Half of It, Dearie” Blues",225],["I Was Doing All Right",205],["He Loves and She Loves",166],["Love Is Sweeping the Country",204],["Treat Me Rough",174],["Love Is Here to Stay",232],["Slap That Bass",203],["Isn’t It a Pity?",203],["Shall We Dance?",188],["Love Walked In",232],["You’ve Got What Gets Me",133],["They Can’t Take That Away From Me",187],["Embraceable You",289],["I Can’t Be Bothered Now",168],["Boy! What Love Has Done to Me!",226],["Fascinatin’ Rhythm",202],["Funny Face",203],["Lorellei",201],["Oh, So Nice",220],["Let’s Kiss and Make Up",229],["I Got Rhythm",187]],"sarah-vaughan":[["East of the Sun (and West of the Moon)",189,"1950-05-19, mx. CO-43832"],["Ain’t Misbehavin’",182,"1950-05-18, mx. CO-43825"],["Nice Work If You Can Get It",157],["Goodnight My Love",210,"1950-05-18, mx. CO-43826"],["Come Rain or Come Shine",205,"1950-05-19, mx. CO-43830"],["Can’t Get Out of This Mood",171,"1950-05-18, mx. CO-43827"],["Mean to Me",170,"1950-05-19, mx. CO-43829"],["It Might as Well Be Spring",193,"1950-05-18, mx. CO-43828"]],"in-the-land-of-hi-fi-2":[["Over the Rainbow",210,"original LP mono mix"],["Soon",157,"original LP mono mix"],["Cherokee",151,"original LP mono mix"],["I’ll Never Smile Again",155,"original LP mono mix"],["Don’t Be on the Outside",181,"original LP mono mix"],["How High the Moon",157,"original LP mono mix"],["It Shouldn’t Happen to a Dream",199,"original LP mono mix"],["Sometimes I’m Happy",177,"original LP mono mix"],["Maybe",153,"original LP mono mix"],["An Occasional Man",152,"original LP mono mix"],["Why Can’t I",175,"original LP mono mix"],["Oh My",142,"original LP mono mix"]],"my-kinda-love":[["Tenderly",186],["If You Could See Me Now",172],["Don't Blame Me",194],["I'm Thru With Love",171],["Body and Soul",176],["I've Got a Crush on You",183],["Once in a While",188],["I Cover the Waterfront",174],["The Man I Love",167],["Don't Worry 'Bout Me",175],["My Kinda Love (One Way to Paradise)",160],["I Don't Stand a Ghost of a Chance With You",166]],"after-hours-with-sarah-vaughan":[["After Hours",173],["Street of Dreams",183],["You Taught Me to Love Again",196],["You’re Mine, You",192],["My Reverie",155],["Summertime",196],["Black Coffee",198],["Thinking of You",184],["I Cried for You",147],["Perdido",152],["Deep Purple",191],["Just Friends",179]],"sarah-vaughan-2":[["Lullaby of Birdland",235],["April in Paris",390],["He’s My Guy",250],["Jim",350],["You’re Not the Kind",283],["Embracable You",288],["I’m Glad There Is You",306],["September Song",340],["It’s Crazy",295]],"sarah-vaughan-sings-george-gershwin":[["Isn’t It a Pity",236],["Of Thee I Sing",193],["I’ll Build a Stairway to Paradise",163],["Someone to Watch Over Me",242],["Bidin’ My Time",182],["The Man I Love",218],["How Long Has This Been Going On",241],["My One and Only (What Am I Gonna Do)",195],["Lorelei",155],["I’ve Got a Crush on You",243],["Summertime",175],["Aren’t You Kind of Glad We Did?",210],["They All Laughed",146],["Looking for a Boy",221],["He Loves and She Loves",207],["My Man’s Gone Now",262],["I Won’t Say I Will",205],["A Foggy Day",232],["Let’s Call the Whole Thing Off",147],["Things Are Looking Up",218],["Do It Again",198],["Love Walked In",199]],"sings-broadway-great-songs-from-hit-shows":[["A Tree in the Park",163],["Little Girl Blue",232],["Comes Love",154],["But Not for Me",207],["My Darling, My Darling",202],["Lucky in Love",115],["Autumn in New York",200],["It Never Entered My Mind",222],["If This Isn’t Love",132],["The Touch of Your Hand",137],["Homework",195],["Bewitched, Bothered and Bewildered",211],["Dancing in the Dark",157],["September Song",184],["A Ship Without a Sail",206],["Lost in the Stars",219],["It’s Got to Be Love",148],["All the Things You Are",189],["Poor Butterfly",209],["Let’s Take an Old-Fashioned Walk",143],["My Heart Stood Still",181],["He’s Only Wonderful",198],["They Say It’s Wonderful",178],["My Ship",175]],"wonderful-sarah":[["Mr. Wonderful",164],["I Wanna Play House",121],["My One and Only Love",165],["Oh Yeah",167],["And This Is My Beloved",177],["Whatever Lola Wants",155],["The Other Woman",135],["Experience Unnecessary",167],["Johnny, Be Smart",133],["Old Devil Moon",150],["It’s Easy to Remember",160],["Idle Gossip",158]],"in-a-romantic-mood":[["It Happened Again",146],["You Ought to Have a Wife",145],["Slowly With Feeling",163],["Exactly Like You",140],["How Important Can It Be",147],["Fabulous Character",159],["C’est la vie",150],["Never",145],["The Edge of the Sea",161],["Waltzing Down the Aisle",133],["Don’t Let Me Love You",137],["The Second Time",165]],"vaughan-and-violins":[["Gone With the Wind",205],["Day by Day",186],["Please Be Kind",192],["Live for Love",200],["I’ll Close My Eyes",216],["Misty",179],["The Midnight Sun Will Never Set",167],["That’s All",208],["I’m Lost",217],["Love Me",190],["The Thrill Is Gone",147]],"the-magic-of-sarah-vaughan":[["That Old Black Magic",170],["Careless",125],["Separate Ways",140],["Are You Certain",132],["Mary Contrary",158],["Broken-Hearted Melody",135],["I’ve Got the World On a String",185],["Don’t Look at Me That Way",130],["Love Is a Random Thing",167],["Friendly Enemies",135],["What’s So Bad About It",115],["Sweet Affection",121]],"after-hours-at-the-london-house":[["Like Someone in Love",218],["Detour Ahead",328],["Three Little Words",220],["I'll String Along With You",316],["You'd Be So Nice to Come Home To",240],["Speak Low",292],["All of You",255],["Thanks for the Memory",418]],"no-count-sarah":[["Smoke Gets in Your Eyes",240],["Doodlin’",277],["Darn That Dream",225],["Just One of Those Things",155],["Moonlight in Vermont",202],["No ’count Blues",330],["Cheek to Cheek",312],["Stardust",199],["Missing You",208]],"close-to-you":[["Say It Isn’t So",172],["Missing You",176],["I’ve Got to Talk to My Heart",180],["I’ll Never Be the Same",149],["There’s No You",143],["I Should Care",209],["If You Are but a Dream",171],["Maybe You’ll Be There",175],["Out of This World",152],["Last Night When We Were Young",175],["Funny",179],["Close to You",186]],"dreamy":[["Dreamy",174],["Hands Across the Table",172],["The More I See You",185],["I’ll Be Seeing You",171],["Star Eyes",174],["You’ve Changed",215],["Trees",181],["Why Was I Born",149],["My Ideal",176],["Crazy He Calls Me",185],["Stormy Weather",207],["Moon Over Miami",149]],"out-there-with-betty-carter":[["You're Driving Me Crazy",105],["I Can't Help It",164],["By the Bend of the River",127],["Babe's Blues",169],["Foul Play",141],["You're Getting to Be a Habit With Me",210],["On the Isle of May",122],["But Beautiful",238],["All I've Got",135],["Make It Last",270],["Bluebird of Happiness",90],["Something Wonderful",215]],"the-modern-sound-of-betty-carter":[["What A Little Moonlight Can Do",126],["There's No You",192],["I Don't Want to Set the World on Fire",145],["Remember",145],["My Reverie",170],["Mean to Me",126],["Don't Weep for the Lady",183],["Jazz (Ain't Nothin' But Soul)",119],["For You",142],["Stormy Weather",204],["At Sundown",165],["On the Alamo",117]],"ray-charles-and-betty-carter":[["Ev’ry Time We Say Goodbye",281],["You and I",210],["Intro: Goodbye / We’ll Be Together Again",201],["People Will Say We’re in Love",174],["Cocktails for Two",196],["Side by Side",143],["Baby, It’s Cold Outside",253],["Together",97],["For All We Know",226],["Takes Two to Tango",205],["Alone Together",287],["Just You, Just Me",120]],"inside-betty-carter":[["This Is Always",192],["Look No Further",118],["Beware My Heart",309],["Something Big",120],["My Favorite Things",98],["Some Other Time",228],["Open the Door",192],["Spring Can Really Hang You Up the Most",318]],"the-betty-carter-album":[["You're a Sweetheart",240],["I Can't Help It",167],["What Is It",337],["On Your Way Up (Sister Candy)",97],["We Tried",354],["Happy",130],["Sunday, Monday or Always",261],["Tight",98],["Children Learn What They Live",258],["Sounds",435]],"finally":[["Medley: Seems Like Old Times / I Remember You / You Forgot to Remember",508],["Blue Moon",125],["The Sun Died",332],["I Only Have Eyes for You",149],["Medley: Body and Soul / Heart and Soul",541],["Medley: I Didn't Know What Time It Was / All the Things You Are / I Could Write a Book",354],["Girl Talk",348],["You're a Sweetheart",283],["Ego",206],["All Through the Day",520]],"now-its-my-turn":[["Music Maestro Please / Swing Brother Swing",269],["I Was Telling Him About You",304],["Wagon Wheels",437],["New Blues (You Purr)",325],["Most Gentlemen Don't Like Love",183],["Making Dreams Come True",175],["Open the Door",276],["Just Friends / Star Eyes (medley)",275],["No More Words",424]],"look-what-i-got":[["Look What I Got",343],["That Sunday, That Summer",297],["The Man I Love",460],["All I Got",281],["Just Like the Movies (Time)",261],["Imagination",295],["Mr. Gentleman",161],["Make It Last",395],["The Good Life",417]],"the-audience-with-betty-carter":[["Sounds (Movin' On)",1520],["I Think I Got It Now",213],["Caribbean Sun",257],["The Trolley Song",217],["Everything I Have Is Yours",376],["I'll Buy You a Star",132],["I Could Write a Book",221],["Can't We Talk It Over / Either It's Love or It Isn't",447],["Deep Night",165],["Spring Can Really Hang You Up the Most",443],["Tight",224],["Fake",257],["So...",423],["My Favorite Things",279],["Open the Door (Theme Song)",309]],"the-bebop-girl":[["Moonlight in Vermont",208],["Thou Swell",103],["I Could Write a Book",163],["Gone With the Wind",255],["The Way You Look Tonight",165],["Can't We Be Friends",149],["Tell Him I Said Hello",157],["Social Call",161],["Runaway",153],["Frenesi",155],["Let's Fall in Love",121],["Red Top",196],["Jay Bird",231],["The Hucklebuck",185]],"droppin-things":[["30 Years",240],["Star Dust / Memories of You",758],["What's the Use of Wond'rin'",321],["Open the Door '90",321],["Droppin' Things",394],["I Love Music",463],["Why Him",471],["Dull Day (In Chicago)",733]],"its-not-about-the-melody":[["Naima's Love Song",506],["Stay as Sweet as You Are",431],["Make Him Believe",310],["I Should Care",205],["Once Upon a Summertime",359],["You Go to My Head",335],["In the Still Of the Night",248],["When It's Sleepy Time Down South",466],["The Love We Had Yesterday",437],["Dip Bag",536],["You're Mine, Too",432]],"feed-the-fire":[["Feed The Fire",680],["Love Notes",430],["Sometimes I'm Happy",213],["Lover Man",553],["I'm All Smiles",325],["If I Should Lose You",384],["All Or Nothing At All",491],["What Is This Tune?",439],["Daydream",728],["B's Blues",141]],"meet-betty-carter-and-ray-bryant-little-susie":[["Sneaking Around",200],["Moonlight in Vermont",208],["What Is This Thing Called Love",176],["Thou Swell",104],["Willow Weep for Me",218],["I Could Write a Book",161],["Threesome",167],["Gone with the Wind",255],["Old Devil Moon",243],["The Way You Look Tonight",166],["No Moon at All",175],["Can't We Be Friends",149],["Little Susie",289],["By Myself",204],["Blues for Norine",277],["Moon-Faced, Starry-Eyed",210],["Big Buddy",337],["Willow Weep for Me",314],["Greensleeves",150],["So in Love",341],["Misty",245]],"the-carmen-mcrae-and-betty-carter-duets":[["What's New?",262],["Stolen Moments",219],["But Beautiful",355],["Am I Blue?",406],["Glad to Be Unhappy / Where or When",334],["Sometimes I'm Happy",476],["Isn't It Romantic?",178],["Sophisticated Lady",216],["It Don't Mean a Thing (If It Ain't Got That Swing)",373],["I Hear Music",172],["Love Dance",488],["That Old Devil Moon",229]],"abbey-lincolns-affair-a-story-of-a-girl-in-love":[["Love Walked In",153],["I Didn’t Know About You",169],["Would I Love You",145],["I Wake Up Smiling",128],["This Can’t Be Love",144],["Crazy He Calls Me",177],["Two Cigarettes in the Dark",160],["The Masquerade Is Over",204],["Take Me in Your Arms",189],["Together",116],["Affair",183],["No More",191],["Warm Valley",199],["You Do Something to Me",154],["Do Nothin’ Till You Hear From Me",136],["The Answer Is No",140],["Lonesome Cup of Coffee",160],["She Didn’t Say Yes",140]],"thats-him":[["Strong Man",303,"mono"],["Happiness Is Just a Thing Called Joe",357,"mono"],["My Man",238,"mono"],["Tender as a Rose",179,"mono"],["That’s Him",205,"mono"],["I Must Have That Man",238,"mono"],["Porgy",267,"mono"],["When a Woman Loves a Man",268,"mono"],["Don’t Explain",398,"mono"]],"its-magic":[["I Am in Love",169],["It’s Magic",244],["Just for Me",216],["An Occasional Man",204],["Ain’t Nobody’s Business",270],["Out of the Past",287],["Music, Maestro, Please",199],["Love",162],["Exactly Like You",176],["Little Niles",303]],"abbey-is-blue":[["Afro-Blue",201],["Lonely House",222],["Let Up",332],["Thursday’s Child",213],["Brother, Where Are You?",192],["Laugh, Clown, Laugh",326],["Come Sunday",315],["Softly, as in a Morning Sunrise",168],["Lost in the Stars",252],["Long as You’re Living",153]],"straight-ahead-2":[["Straight Ahead",318,"mono"],["When Malindy Sings",240,"mono"],["In the Red",503,"mono"],["Blue Monk",392,"mono"],["Left Alone",402,"studio, \"Straight Ahead\", 1961/02/22, mono"],["African Lady",222,"studio, 1961-02-22: Candid, main take, mono"],["Retribution",225,"mono"]],"people-in-me":[["You and Me Love",268],["Natas (Playmate)",151],["Dorian (The Man with the Magic)",276],["Africa",429],["People in Me",296],["Living Room",321],["Kohjoh-No-Tsuki",209],["Naturally",279]],"talking-to-the-sun":[["The River",301],["Whistling Away the Dark",272],["Talking to the Sun",348],["You and I",240],["People on the Street",363],["You’re My Thrill",357],["Prelude / A Wedding Song",506]],"a-tribute-to-billie-holliday":[["What a Little Moonlight Can Do",199],["I Only Have Eyes for You",172],["Gloomy Sunday",309],["Crazy He Calls Me",267],["Strange Fruit",376],["Lover Man",342],["These Foolish Things",281],["I’ll Be Seeing You",320],["Soul Eyes",618],["I’ll Wind",543]],"the-world-is-falling-down":[["The World Is Falling Down",382],["First Song (For Ruth)",391],["You Must Believe in Spring",358],["I Got Thunder (and It Rings)",349],["How High the Moon",453],["When Love Was You and Me",346],["Hi-Fly",394],["Live for Life",289]],"you-gotta-pay-the-band":[["Bird Alone",514],["I’m in Love",374],["You Gotta Pay the Band",291],["Brother, Can You Spare a Dime?",411],["You Made Me Funny",183],["And How I Hoped for Your Love",219],["When I’m Called Home",328],["Summer Wishes, Winter Dreams",390],["Up Jumped Spring",281],["A Time for Love",520]],"devils-got-your-tongue":[["Rainbow",284],["Evalina Coffey (The Legend Of)",426],["Story of My Father",331],["A Child Is Born",382],["People in Me",375],["A Circle of Love",357],["Jungle Queen",372],["The Merry Dancer",472],["Devil’s Got Your Tongue",352],["Spring Will Be a Little Late This Year",469],["The Music Is the Magic",349]],"abbey-sings-billie-volume-2":[["Gimme a Pigfoot",423],["No More",420],["God Bless the Child",324],["Don’t Explain",383],["For Heaven’s Sake",331],["Please Don’t Talk About Me When I’m Gone",202],["For All We Know",337]],"when-there-is-love":[["A Part of Me / There Are Such Things",276],["When There Is Love",284],["Black Butterfly",208],["Angel Face",338],["The Nearness of You",340],["Can’t Help Singing",152],["Close Your Eyes",188],["I Should Care",346],["You Came a Long Way From St. Louis",237],["C’est si bon",344],["The Jitterbug Waltz",196],["Time After Time",274],["You Won’t Forget Me",315],["First Came Woman",340]],"a-turtles-dream":[["Throw It Away",345],["A Turtle's Dream",389],["Down Here Below",530],["Nature Boy",306],["Avec le temps",340],["Should've Been",478],["My Love Is You",343],["Storywise",261],["Hey, Lordy Mama",433],["Not to Worry",347],["Being Me",377]],"who-used-to-dance":[["Love Has Gone Away",456],["Who Used to Dance",580],["Love Lament",431],["Mr. Tambourine Man",413],["When Autumn Sings",249],["Love What You Doin’",506],["Street of Dreams",394],["I Sing a Song",348],["The River",300]]});
})(window.DB);
