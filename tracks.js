// 曲目データ（2026-12-08 に iTunes Search API / MusicBrainz から取得して整形）
// tracks: 作品id -> [[曲名, 秒数, 注記?], ...]   注記はテイク違い・ライブの公演情報など
// songAlias: 表記ゆれを同じ曲として扱うための対応表（曲キー -> 代表キー）
window.DB.tracks = {
  "round-trip": [
    ["Round Trip: Going and Coming",1202],
    ["Nostalgia",352],
    ["Pastoral",885],
    ["Sao Paulo",456]
  ],
  "old-fashioned": [
    ["Confirmation",295],
    ["Gary",272],
    ["Blues",347],
    ["Episode",396],
    ["I Concentrate on You",357],
    ["Chelsea Bridge",352],
    ["I'm Old Fashioned",491],
    ["One for C",158]
  ],
  "california-shower": [
    ["California Shower",334],
    ["Duo-Creatics",415],
    ["Desert Ride",323],
    ["Seventh High",316],
    ["Turning Pages of Wind",234],
    ["Ngoma Party",289],
    ["My Country",292]
  ],
  "love-nature": [
    ["Each Other",0],
    ["Love Nature",0],
    ["Sister Mayumi",0]
  ],
  "neighborhood": [
    ["Racism (Blues in Double Bb Minor)",587,"Live"],
    ["On A Misty Night",519,"Live"],
    ["Laura",809,"Live"],
    ["Tadd's Delight",539,"Live"],
    ["Impressions",609,"Live"],
    ["I've Never Been In Love Before",614,"Live"],
    ["Flight Path",552,"Live"]
  ],
  "west42": [
    ["West 42nd Street",532],
    ["Speak Low",1151],
    ["Its Easy to Remember",706],
    ["Cousins",603],
    ["The Night Has a Thousand Eyes",1137]
  ],
  "red-orange": [
    ["By Myself",421],
    ["Nusia's Poem",567],
    ["I'm Gonna Laugh You Right Out of My Life",356],
    ["J Seas",405],
    ["Relentless",596],
    ["Along the Twelve Tone Row",252],
    ["Soul Mate",358],
    ["But Not for Me",564]
  ],
  "uhuru": [
    ["Blue (A Folk Tale)",1087],
    ["Uhuru Sasa",409],
    ["Vietcong",318],
    ["Celestial Blues",456],
    ["The Planets",308]
  ],
  "rivers": [
    ["Nommo - The Majick Song",257],
    ["Sifa Zote",388],
    ["Jujuman",639],
    ["Bertha Baptist",427],
    ["Don't Fight That Feeling",408],
    ["Mama's Soul",452],
    ["I've Known Rivers",512],
    ["The Warrior's Song",399],
    ["Uhuru Sasa",139],
    ["Dr. Follow's Dance",631],
    ["Peace and Love",454]
  ],
  "soul-finger": [
    ["Soul Finger",196],
    ["Buh's Bossa",332],
    ["Spot Session",440],
    ["Freedom Monday",377],
    ["A Quiet Thing",415],
    ["The Hub",441]
  ],
  "expansions": [
    ["Vision",737],
    ["Song of Happiness",720],
    ["Smitty's Place",320],
    ["Peresina",620],
    ["I Thought I'd Let You Know",388]
  ],
  "paper-man": [
    ["Earl's World",266],
    ["Peace With Myself",576],
    ["Right Now",350],
    ["Household of Saud",368],
    ["Lil's Paradise",426],
    ["Paper Man",370]
  ],
  "brilliant-circles": [
    ["Brilliant Circles",947,"Take 3"],
    ["Earthly Heavens",413],
    ["Musical Prayers",626],
    ["Boo Ann's Grand",561],
    ["Bobby's Tune",665],
    ["Brilliant Circles",946,"Take 2"]
  ],
  "blackstone": [
    ["Blackstone Legacy",969],
    ["Think On Me",650],
    ["Lost And Found",646],
    ["New World",1027],
    ["Boo-Ann's Grand",865],
    ["A Deed For Dolphy",537]
  ],
  "cellar-door": [
    ["Directions",535,"1st Set · December 16, 1970"],
    ["Yesternow",1025,"1st Set · December 16, 1970"],
    ["What I Say",790,"1st Set · December 16, 1970"],
    ["Improvisation #1",269,"1st Set · December 16, 1970"],
    ["Inamorata",840,"1st Set · December 16, 1970"],
    ["What I Say",813,"2nd Set · December 17, 1970"],
    ["Honky Tonk",1199,"2nd Set · December 17, 1970"],
    ["It's About That Time",881,"2nd Set · December 17, 1970"],
    ["Improvisation #2",399,"2nd Set · December 17, 1970"],
    ["Inamorata",873,"2nd Set · December 17, 1970"],
    ["Sanctuary",30,"2nd Set · December 17, 1970"],
    ["Directions",792,"2nd Set · December 18, 1970"],
    ["Honky Tonk",1112,"2nd Set · December 18, 1970"],
    ["What I Say",909,"2nd Set · December 18, 1970"],
    ["Directions",713,"3rd Set · December 18, 1970"],
    ["Honky Tonk",1021,"3rd Set · December 18, 1970"],
    ["What I Say",852,"3rd Set · December 18, 1970"],
    ["Sanctuary",124,"3rd Set · December 18, 1970"],
    ["Improvisation #3",305,"3rd Set · December 18, 1970"],
    ["Inamorata",914,"3rd Set · December 18, 1970"],
    ["Directions",909,"2nd Set · December 19, 1970"],
    ["Honky Tonk",1249,"2nd Set · December 19, 1970"],
    ["What I Say",1291,"2nd Set · December 19, 1970"],
    ["Directions",1145,"3rd Set · December 19, 1970"],
    ["Improvisation #4",304,"3rd Set · December 19, 1970"],
    ["Inamorata",1107,"3rd Set · December 19, 1970"],
    ["Sanctuary",133,"3rd Set · December 19, 1970"],
    ["It's About That Time",469,"3rd Set · December 19, 1970"]
  ],
  "live-evil": [
    ["Sivad",917,"Live"],
    ["Little Church",197],
    ["Gemini / Double Image",354],
    ["What I Say",1272,"Live"],
    ["Nem Um Talvez",243],
    ["Selim",136],
    ["Funky Tonk",1408,"Live"],
    ["Inamorata and Narration By Conrad Roberts",1589,"Live"]
  ],
  "extensions": [
    ["Message from the Nile",743],
    ["The Wanderer",464],
    ["Survival Blues",796],
    ["His Blessing",411]
  ],
  "kind-of-blue": [
    ["So What",548],
    ["Freddie Freeloader",588],
    ["Blue In Green",336],
    ["All Blues",693],
    ["Flamenco Sketches",561]
  ],
  "silent-way": [
    ["Shhh / Peaceful",1098],
    ["In a Silent Way",1193]
  ],
  "bitches-brew": [
    ["Pharaoh's Dance",1204],
    ["Bitches Brew",1619],
    ["Spanish Key",1052],
    ["John McLaughlin",263],
    ["Miles Runs the Voodoo Down",841],
    ["Sanctuary",656],
    ["Feio",709]
  ],
  "love-supreme": [
    ["A Love Supreme, Pt. 1: Acknowledgement",463],
    ["A Love Supreme, Pt. 2: Resolution",439],
    ["A Love Supreme, Pt. 3: Pursuance",643],
    ["A Love Supreme, Pt. 4: Psalm",424]
  ],
  "real-mccoy": [
    ["Passion Dance",525],
    ["Contemplation",556],
    ["Four By Five",400],
    ["Search for Peace",396],
    ["Blues On the Corner",363]
  ],
  "speak-no-evil": [
    ["Witch Hunt",491],
    ["Fee-Fi-Fo-Fum",354],
    ["Dance Cadaverous",406],
    ["Speak No Evil",504],
    ["Infant Eyes",414],
    ["Wild Flower",367],
    ["Dance Cadaverous",395,"Alternate Take"]
  ],
  "maiden-voyage": [
    ["Maiden Voyage",475],
    ["The Eye of the Hurricane",361],
    ["Little One",529],
    ["Survival of the Fittest",606],
    ["Dolphin Dance",559]
  ],
  "head-hunters": [
    ["Chameleon",945],
    ["Watermelon Man",390],
    ["Sly",621],
    ["Vein Melter",549]
  ],
  "karma": [
    ["The Creator Has a Master Plan",1967],
    ["Colors",338]
  ],
  "sidewinder": [
    ["The Sidewinder",625],
    ["Totem Pole",615],
    ["Gary's Notebook",370],
    ["Boy, What a Night",455],
    ["Hocus-Pocus",386],
    ["Totem Pole",598,"Alternate Take"]
  ],
  "moanin": [
    ["Moanin'",572],
    ["Are You Real",289],
    ["Along Came Betty",370],
    ["The Drum Thunder Suite",452],
    ["Blues March",375],
    ["Come Rain or Come Shine",356]
  ],
  "facing-you": [
    ["In Front",614],
    ["Ritooria",355],
    ["Lalene",511],
    ["My Lady, My Child",445],
    ["Landscape for Future Earth",215],
    ["Starbright",306],
    ["Vapallia",235],
    ["Semblence",182]
  ],
  "gateway": [
    ["Back-Woods Song",477],
    ["Waiting",132],
    ["May Dance",665],
    ["Unshielded Desire",291],
    ["Jamala",287],
    ["Sorcery I",658]
  ],
  "rtf": [
    ["Return To Forever",734],
    ["Crystal Silence",419],
    ["What Game Shall We Play Today",271],
    ["Sometime Ago - La Fiesta",1394]
  ],
  "light-feather": [
    ["You're Everything",311],
    ["Light as a Feather",655],
    ["Captain Marvel",292],
    ["500 Miles High",545,"Alternate Take"],
    ["Children's Song",168,"Alternate Take"],
    ["Spain",589,"Alternate Take"],
    ["Matrix",490],
    ["Light as a Feather",646,"Alternate Take"],
    ["500 Miles High",632,"Alternate Take"],
    ["Children's Song",238],
    ["Spain",334],
    ["Spain",542],
    ["What Games Shall We Play Today?",232],
    ["What Games Shall We Play Today?",246,"Alternate Take"],
    ["What Games Shall We Play Today?",227,"Alternate Take"],
    ["What Games Shall We Play Today?",229,"Alternate Take"]
  ],
  "inner-flame": [
    ["Meeting of the Spirits",412],
    ["Dawn",310],
    ["The Noonward Race",388],
    ["A Lotus on Irish Streams",340],
    ["Vital Transformation",376],
    ["The Dance of Maya",437],
    ["You Know You Know",307],
    ["Awakening",210],
    ["The Noonward Race",923,"Live"]
  ],
  "libra": [
    ["Eastern Blues",238],
    ["Disjunction",430],
    ["Cabin In The Sky",239],
    ["Air And Fire",352],
    ["Libra",382],
    ["Bloomdido",286],
    ["Deep River",291],
    ["Freedom One Day",306]
  ],
  "another-earth": [
    ["Another Earth",1437],
    ["Dark Nebula",304],
    ["UFO",289],
    ["Lost in the Stars",244],
    ["Perihelion and Aphelion",227]
  ],
  "home": [
    ["B.A.M.",677],
    ["Love",688],
    ["Rise",525],
    ["Amal",438],
    ["It Don't Mean a Thing",312]
  ],
  "taifa": [
    ["Rise",327],
    ["People Dance",634],
    ["Du (Rain)",259],
    ["Drinking Song",317],
    ["Taifa",254],
    ["Parted",119],
    ["The Warrior's Song",367]
  ],
  "juju": [
    ["I Wanna Be Where You Are",604],
    ["Black Maybe",578],
    ["Bertha Baptist",392],
    ["Africans Unite",390],
    ["Teheran",500]
  ],
  "medicine": [
    ["Sifa Zote",470],
    ["Whasaname",443],
    ["Betcha by Golly, Wow",287],
    ["Dr. Follow's Dance",157],
    ["Standin' on the Corner",177],
    ["Etoiles Des Neiges",520],
    ["Sing Me a Song Today",422]
  ],
  "members": [
    ["Abstrutions",221],
    ["Libra",355],
    ["Effi",376],
    ["Equipoise",382],
    ["Members, Don't Git Weary",332],
    ["Absolutions",279]
  ],
  "people-time": [
    ["East of the Sun (And West of the Moon)",569],
    ["Night and Day",496],
    ["I'm Okay",324],
    ["Like Someone in Love",482],
    ["Stablemates",527],
    ["I Remember Clifford",544],
    ["Gone With the Wind",432],
    ["First Song (for Ruth)",595],
    ["(There Is) No Greater Love",516],
    ["The Surrey With the Fringe on Top",562],
    ["People Time",374],
    ["Softly, as in a Morning Sunrise",474],
    ["Hush-A-Bye",573],
    ["Soul Eyes",452]
  ],
  "birth-cool": [
    ["Move",154],
    ["Jeru",194],
    ["Moon Dreams",200],
    ["Venus de Milo",193],
    ["Budo",156],
    ["Deception",169],
    ["Godchild",190],
    ["Boplicity",182],
    ["Rocker",187],
    ["Israel",138],
    ["Rouge",196]
  ],
  "dig": [
    ["Dig",457],
    ["It's Only a Paper Moon",327],
    ["Denial",342],
    ["Bluing",600],
    ["Out of the Blue",376]
  ],
  "walkin": [
    ["Walkin'",809],
    ["Blue 'N' Boogie",499],
    ["Solar",285],
    ["You Don't Know What Love Is",265],
    ["Love Me Or Leave Me",415]
  ],
  "bags-groove": [
    ["Bags' Groove",675,"Take 1"],
    ["Bags' Groove",562,"Take 2"],
    ["Airegin",300],
    ["Oleo",312],
    ["But Not For Me",277,"Take 2"],
    ["Doxy",294],
    ["But Not For Me",344,"Take 1"]
  ],
  "round-midnight": [
    ["'Round Midnight",362],
    ["Ah-Leu-Cha",357],
    ["All of You",428],
    ["Bye Bye Blackbird",478],
    ["Tadd's Delight",271],
    ["Dear Old Stockholm",468]
  ],
  "cookin": [
    ["My Funny Valentine",359],
    ["Blues By Five",596],
    ["Airegin",264],
    ["Tune Up/When Lights Are Low (Medley)",789]
  ],
  "relaxin": [
    ["If I Were A Bell",499],
    ["You're My Everything",321],
    ["I Could Write A Book",313],
    ["Oleo",392],
    ["It Could Happen To You",400],
    ["Woody'n You",301]
  ],
  "workin": [
    ["It Never Entered My Mind",326],
    ["Four",437],
    ["In Your Own Sweet Way",346],
    ["The Theme",123,"Take 1"],
    ["Trane's Blues",517],
    ["Ahmad's Blues",450],
    ["Half Nelson",288],
    ["The Theme",63,"Take 2"]
  ],
  "steamin": [
    ["Surrey With the Fringe On Top",544],
    ["Salt Peanuts",367],
    ["Something I Dreamed Last Night",373],
    ["Diane",469],
    ["Well You Needn't",380],
    ["When I Fall In Love",264]
  ],
  "miles-ahead": [
    ["Springsville",207],
    ["The Maids of Cadiz",233],
    ["The Duke",215],
    ["My Ship",268],
    ["Miles Ahead",209],
    ["Blues For Pablo",318],
    ["New Rhumba",277],
    ["The Meaning of the Blues",168],
    ["Lament",138],
    ["I Don't Wanna Be Kissed (By Anyone But You)",182],
    ["Springsville",194],
    ["Blues For Pablo",208],
    ["Medley: The Meaning of the Blues/Lament",308],
    ["I Don't Wanna Be Kissed (By Anyone But You)",192]
  ],
  "milestones": [
    ["Dr. Jekyll",346],
    ["Sid's Ahead",779],
    ["Two Bass Hit",311],
    ["Milestones",342],
    ["Billy Boy",430],
    ["Straight, No Chaser",635],
    ["Two Bass Hit",270,"Alternate Take"],
    ["Milestones",359,"Alternate Take"],
    ["Straight, No Chaser",629,"Alternate Take"]
  ],
  "ascenseur": [
    ["Générique",172],
    ["L'Assassinat de Carala",132],
    ["Sur l'autoroute",141],
    ["Julien dans l'ascenseur",133],
    ["Florence sur les Champs-Élysées",173],
    ["Dîner au motel",239],
    ["Évasion de julien",55],
    ["Visite du vigile",125],
    ["Au bar du Petit Bac",175],
    ["Chez le photographe du motel",236]
  ],
  "somethin-else": [
    ["Autumn Leaves",660],
    ["Love For Sale",425],
    ["Somethin' Else",494],
    ["One For Daddy-O",505],
    ["Dancing In the Dark",247],
    ["Bangoon",309]
  ],
  "porgy": [
    ["Summertime",178],
    ["A Woman Is a Sometime Thing",219],
    ["My Man's Gone Now",256],
    ["I Got Plenty O' Nuttin'",207],
    ["Bess, You Is My Woman",290],
    ["It Ain't Necessarily So",235],
    ["I Loves You Porgy",227],
    ["There's a Boat Dat's Leavin' Soon for New York",239],
    ["Oh Bess, Where's My Bess",206],
    ["Oh Lawd, I'm On My Way",164]
  ],
  "sketches": [
    ["Concierto de Aranjuez (Adagio)",982],
    ["Will O' the Wisp",230],
    ["The Pan Piper",237],
    ["Saeta",336],
    ["Solea",735]
  ],
  "prince": [
    ["Someday My Prince Will Come",542],
    ["Old Folks",314],
    ["Pfrancing",510],
    ["Drad Dog",289],
    ["Teo",573],
    ["I Thought About You",292],
    ["Blues No. 2",425],
    ["Someday My Prince Will Come",334,"Alternate Take"]
  ],
  "blackhawk": [
    ["Walkin'",862],
    ["Bye Bye Blackbird",595],
    ["All of You",942],
    ["No Blues",536],
    ["Bye Bye (Theme)",161],
    ["Love, I've Found You",114]
  ],
  "seven-steps": [
    ["Basin Street Blues",628],
    ["Seven Steps to Heaven",384],
    ["I Fall In Love Too Easily",404],
    ["So Near, So Far",417],
    ["Baby Won't You Please Come Home",505],
    ["Joshua",418],
    ["So Near, So Far (Bonus Track)",309],
    ["Summer Night (Bonus Track)",362]
  ],
  "valentine": [
    ["My Funny Valentine",901,"Live"],
    ["All of You",895,"Live"],
    ["Stella By Starlight",779,"Live"],
    ["All Blues",535,"Live"],
    ["I Thought About You",675,"Live"]
  ],
  "four-more": [
    ["So What",550,"Live"],
    ["Walkin'",489,"Live"],
    ["Joshua",569,"Live"],
    ["Go-Go (Theme and Announcement)",103,"Live"],
    ["Four",380,"Live"],
    ["Seven Steps To Heaven",468,"Live"],
    ["There Is No Greater Love",607,"Live"],
    ["Go-Go (Theme and Announcement)",82,"Version 2"]
  ],
  "berlin": [
    ["Milestones",538,"Live"],
    ["Autumn Leaves",758,"Live"],
    ["So What",627,"Live"],
    ["Stella By Starlight",774,"Live"],
    ["Walkin'",640,"Live"],
    ["Go-Go (Theme and Announcement)",106,"Live"]
  ],
  "esp": [
    ["E.S.P.",333],
    ["Eighty-One",377],
    ["Little One",446],
    ["R.J.",243],
    ["Agitation",469],
    ["Iris",516],
    ["Mood",529]
  ],
  "smiles": [
    ["Orbits",280],
    ["Circle",354],
    ["Footprints",589],
    ["Dolores",382],
    ["Freedom Jazz Dance",435],
    ["Gingerbread Boy",464]
  ],
  "sorcerer": [
    ["Prince of Darkness",393],
    ["Pee Wee",292],
    ["Masqualero",538],
    ["The Sorcerer",314],
    ["Limbo",442],
    ["Vonetta",342],
    ["Nothing Like You",117]
  ],
  "nefertiti": [
    ["Nefertiti",474],
    ["Fall",398],
    ["Hand Jive",537],
    ["Madness",453],
    ["Riot",186],
    ["Pinocchio",307]
  ],
  "sky": [
    ["Stuff",1022],
    ["Paraphernalia",761],
    ["Black Comedy",451],
    ["Country Son",831]
  ],
  "filles": [
    ["Frelon brun (Brown Hornet)",341],
    ["Tout de suite",847],
    ["Petits machins (Little Stuff)",488],
    ["Filles de Kilimanjaro",723],
    ["Mademoiselle Mabry (Miss Mabry)",994]
  ],
  "fillmore": [
    ["Wednesday Miles",1459],
    ["Thursday Miles",1619],
    ["Friday Miles",1682],
    ["Saturday Miles",1342]
  ],
  "jack-johnson": [
    ["Right Off",1613],
    ["Yesternow",1534]
  ],
  "on-the-corner": [
    ["On the Corner / New York Girl / Thinkin' of One Thing and Doin' Another / Vote for Miles",1199],
    ["Black Satin",320],
    ["One and One",369],
    ["Helen Butte / Mr. Freedom X",1398]
  ],
  "black-beauty": [
    ["Directions",646,"Live"],
    ["Miles Runs the Voodoo Down",742,"Live"],
    ["Willie Nelson",398,"Live"],
    ["I Fall In Love Too Easily",79,"Live"],
    ["Sanctuary",241,"Live"],
    ["It's About That Time",599,"Live"],
    ["Bitches Brew",773,"Live"],
    ["Masqualero",547,"Live"],
    ["Spanish Key / The Theme",734,"Live"]
  ],
  "agharta": [
    ["Prelude, Pt. 1",1561],
    ["Prelude, Pt. 2",394],
    ["Maiysha",740],
    ["Interlude",1580],
    ["Theme from Jack Johnson",1531]
  ],
  "pangaea": [
    ["Zimbabwe",2508],
    ["Gondwana",2810]
  ],
  "man-horn": [
    ["Fat Time",594],
    ["Back Seat Betty",674],
    ["Shout",351],
    ["Aida",490],
    ["The Man With the Horn",392],
    ["Ursula",645]
  ],
  "decoy": [
    ["Decoy",513],
    ["Robot 415",70],
    ["Code M.D.",358],
    ["Freaky Deaky",270],
    ["What It Is",272],
    ["That's Right",670],
    ["That's What Happened",211]
  ],
  "arrest": [
    ["One Phone Call/Street Scenes",275],
    ["Human Nature",269],
    ["MD1/Something's On Your Mind/MD2",437],
    ["Ms. Morrisine",292],
    ["Katia Prelude",42],
    ["Katia",458],
    ["Time After Time",218],
    ["You're Under Arrest",373],
    ["Jean Pierre/You're Under/ Then There Were None",206]
  ],
  "tutu": [
    ["Tutu",315],
    ["Tomaas",336],
    ["Portia",377],
    ["Splatch",284],
    ["Backyard Ritual",288],
    ["Perfect Way",274],
    ["Don't Lose Your Mind",350],
    ["Full Nelson",308]
  ],
  "amandla": [
    ["Catémbe",336],
    ["Cobra",315],
    ["Big Time",340],
    ["Hannibal",350],
    ["Jo-Jo",291],
    ["Amandla",320],
    ["Jilli",304],
    ["Mr. Pastorius",341]
  ]
};
window.DB.songAlias = {
  "inamorata-and-narration-by-conrad-roberts": "inamorata",
  "what-game-shall-we-play-today": "what-games-shall-we-play-today"
};
