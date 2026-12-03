const answerBanks = {
  animals: "koira|kissa|hevonen|lehmä|sika|lammas|vuohi|kana|kukko|ankka|hanhi|kalkkuna|hiiri|rotta|kani|hamsteri|marsu|gerbiili|orava|jänis|rusakko|hirvi|poro|peura|karhu|susi|kettu|ilves|ahma|mäyrä|siili|lepakko|saukko|majava|minkki|supikoira|näätä|hilleri|fretti|apina|gorilla|simpanssi|oranki|paviaani|leijona|tiikeri|leopardi|gepardi|jaguaari|elefantti|kirahvi|seepra|virtahepo|sarvikuono|kameli|dromedaari|laama|alpaka|panda|koala|kenguru|wallaby|opossumi|haisunäätä|pesukarhu|laiskiaiskarhu|muurahaiskarhu|vyötiäinen|sammakko|rupikonna|salamanteri|lisko|gekko|kameleontti|käärme|kyykäärme|kobra|boa|krokotiili|alligaattori|kilpikonna|merikilpikonna|delfiini|valas|miekkavalas|hylje|norppa|mursu|hai|lohi|hauki|ahven|kuha|silakka|silli|turska|makrilli|sardelli|tonnikala|kampela|rausku|meduusa|mustekala|kalmari|rapu|hummeri|katkarapu|simpukka|osteri|etana|kotilo|kastemato|iilimato|perhonen|mehiläinen|ampiainen|muurahainen|kimalainen|kärpänen|hyttynen|sääski|sudenkorento|leppäkerttu|kovakuoriainen|hämähäkki|skorpioni|punkki|tuhatjalkainen|toukka|mato|kotka|hiirihaukka|pöllö|varis|harakka|naakka|varpunen|talitiainen|sinitiainen|punatulkku|peippo|västäräkki|pääsky|joutsen|kurki|haikara|flamingo|pingviini|strutsi|riikinkukko|papukaija|kanarialintu|fasaani|metso|teeri|lokki|merikotka|kiuru|kiitäjä|tikli|korppi|kiivi|emu",
  foods: "pizza|hampurilainen|hot dog|ranskalaiset|pasta|makaroni|spagetti|lasagne|keitto|kalakeitto|hernekeitto|tomaattikeitto|lohikeitto|pinaattikeitto|puuro|kaurapuuro|riisipuuro|leipä|ruisleipä|sämpylä|patonki|paahtoleipä|voileipä|karjalanpiirakka|lihapiirakka|korvapuusti|pulla|donitsi|kakku|suklaakakku|juustokakku|pannukakku|vohveli|lettu|jäätelö|suklaa|karkki|lakritsi|keksi|muffinssi|brownie|marjapiirakka|omenapiirakka|riisi|peruna|muusi|lohi|kirjolohi|silakka|tonnikala|kana|broileri|lihapulla|liha|pihvi|makkara|nakki|pekoni|kinkku|salaatti|caesarsalaatti|kurkku|tomaatti|porkkana|herne|maissi|paprika|sipuli|valkosipuli|sieni|herkkusieni|kaali|parsakaali|kukkakaali|pinaatti|pavut|linssit|soija|tofu|kananmuna|munakas|juusto|feta|raejuusto|jogurtti|rahka|voi|tortilla|taco|burrito|sushi|nuudeli|curry|risotto|kiusaus|maksalaatikko|makaronilaatikko|lihapullakastike|karjalanpaisti|poronkäristys|mämmi|mustikkapiirakka|hedelmäsalaatti|smoothie|popcorn|nachot|kebab|falafel|hummus|pesto|pitsa|quesadilla|wokki|paella|dumpling|croissant|bagel|scone|vaahtokarkki|marianne|toffee|fudge|vohvelikeksi|suklaapatukka|pähkinä|manteli|cashew|rusina|taateli|viinirypäle|vesimeloni|meloni|ananas|mango|kiivi|appelsiini|mandariini|banaani|omena|päärynä|persikka|luumu|mansikka|mustikka|vadelma|puolukka|karpalo|lakka|tyrni",
  countries: "Suomi|Ruotsi|Norja|Tanska|Islanti|Viro|Latvia|Liettua|Saksa|Ranska|Espanja|Portugali|Italia|Kreikka|Puola|Tšekki|Slovakia|Unkari|Romania|Bulgaria|Albania|Kroatia|Slovenia|Serbia|Montenegro|Bosnia ja Hertsegovina|Pohjois-Makedonia|Kosovo|Moldova|Ukraina|Valko-Venäjä|Venäjä|Alankomaat|Belgia|Luxemburg|Sveitsi|Itävalta|Irlanti|Yhdistynyt kuningaskunta|Malta|Kypros|Turkki|Georgia|Armenia|Azerbaidžan|Kazakstan|Uzbekistan|Turkmenistan|Kirgisia|Tadžikistan|Afganistan|Pakistan|Intia|Nepal|Bhutan|Bangladesh|Sri Lanka|Malediivit|Kiina|Mongolia|Pohjois-Korea|Etelä-Korea|Japani|Taiwan|Thaimaa|Vietnam|Laos|Kambodža|Myanmar|Malesia|Singapore|Indonesia|Filippiinit|Brunei|Itä-Timor|Australia|Uusi-Seelanti|Papua-Uusi-Guinea|Fidzi|Samoa|Tonga|Kanada|Yhdysvallat|Meksiko|Guatemala|Belize|Honduras|El Salvador|Nicaragua|Costa Rica|Panama|Kuuba|Jamaika|Haiti|Dominikaaninen tasavalta|Bahama|Barbados|Kolumbia|Venezuela|Guyana|Suriname|Ecuador|Peru|Bolivia|Chile|Argentiina|Uruguay|Paraguay|Brasilia|Marokko|Algeria|Tunisia|Libya|Egypti|Sudan|Etelä-Sudan|Etiopia|Eritrea|Djibouti|Somalia|Kenia|Uganda|Tansania|Ruanda|Burundi|Kongon demokraattinen tasavalta|Kongon tasavalta|Gabon|Kamerun|Nigeria|Ghana|Norsunluurannikko|Senegal|Gambia|Mali|Niger|Tšad|Burkina Faso|Guinea|Sierra Leone|Liberia|Togo|Benin|Angola|Sambia|Zimbabwe|Botswana|Namibia|Etelä-Afrikka|Lesotho|Eswatini|Madagaskar|Mauritius|Seychellit|Mosambik|Malawi|Komorit|Kap Verde|Qatar|Bahrain|Kuwait|Saudi-Arabia|Yhdistyneet arabiemiirikunnat|Oman|Jemen|Irak|Iran|Syyria|Libanon|Israel|Palestiina|Jordania",
  cities: "Helsinki|Tampere|Turku|Oulu|Jyväskylä|Lahti|Kuopio|Pori|Kouvola|Joensuu|Lappeenranta|Vaasa|Hämeenlinna|Seinäjoki|Rovaniemi|Mikkeli|Kotka|Salo|Porvoo|Kokkola|Lohja|Hyvinkää|Järvenpää|Rauma|Kajaani|Savonlinna|Imatra|Kemi|Tornio|Iisalmi|Varkaus|Riihimäki|Valkeakoski|Ylöjärvi|Nokia|Kerava|Kirkkonummi|Espoo|Vantaa|Kauniainen|Äänekoski|Forssa|Raahe|Kankaanpää|Uusikaupunki|Naantali|Kaarina|Lieto|Raisio|Kangasala|Lempäälä|Pirkkala|Ylivieska|Alavus|Kauhava|Keuruu|Kitee|Lieksa|Nurmes|Orimattila|Heinola|Hollola|Mäntsälä|Loimaa|Huittinen|Eura|Eurajoki|Harjavalta|Nakkila|Ulvila|Kauhajoki|Kurikka|Lapua|Ilmajoki|Ähtäri|Alajärvi|Kruunupyy|Pietarsaari|Kannus|Kalajoki|Oulainen|Haapajärvi|Nivala|Liminka|Ii|Kempele|Sodankylä|Inari|Kittilä|Kuusamo|Kemijärvi|Pelkosenniemi|Karkkila|Vihti|Nurmijärvi|Tuusula|Sipoo|Loviisa|Hanko|Tammisaari|Kemiönsaari|Maarianhamina",
  colors: "punainen|sininen|keltainen|vihreä|musta|valkoinen|harmaa|ruskea|oranssi|violetti|purppura|pinkki|vaaleanpunainen|turkoosi|syaani|magenta|beige|kulta|hopea|pronssi|viininpunainen|vaaleansininen|tummansininen|taivaansininen|laivastonsininen|koboltinsininen|kuninkaansininen|petrolinsininen|turkoosinsininen|jäänsininen|mintunvihreä|oliivinvihreä|ruohonvihreä|metsänvihreä|limenvihreä|kuusenvihreä|salviavihreä|smaragdinvihreä|pullonvihreä|jade|khaki|vaaleanvihreä|tummanvihreä|sitruunankeltainen|sinapinkeltainen|kullankeltainen|okrankeltainen|vaaleankeltainen|tummankeltainen|persikka|aprikoosi|koralli|lohenpunainen|fuksia|vadelmanpunainen|kirsikanpunainen|tiilenpunainen|ruosteenpunainen|verenpunainen|karmiininpunainen|helakanpunainen|vaaleanpunainen|tummanpunainen|laventeli|lila|liila|munakoiso|luumu|laventelinsininen|indigo|ametisti|luumunvioletti|vaaleanvioletti|tummanvioletti|norsunluu|kerma|luonnonvalkoinen|lumenvalkoinen|savunharmaa|hopeanharmaa|teräksenharmaa|tuhkanharmaa|hiilenharmaa|grafiitti|antrasiitti|vaaleanharmaa|tummanharmaa|suklaanruskea|kahvinruskea|kastanjanruskea|kuparinruskea|hiekanruskea|kaneli|karamelli|toffee|maitosuklaa|kaakao|hiekka|hiekanbeige|kameli|taupe|vaaleanruskea|tummanruskea|okra|terrakotta|mahonki|meripihka|jadevihreä|neonvihreä|neonpinkki|neonkeltainen|neonoranssi|neonsininen",
  sports: "jalkapallo|jääkiekko|koripallo|lentopallo|tennis|sulkapallo|salibandy|pesäpallo|golf|uinti|juoksu|hiihto|alppihiihto|lumilautailu|luistelu|taitoluistelu|paini|nyrkkeily|judo|karate|taekwondo|miekkailu|ratsastus|pyöräily|maantiepyöräily|maastopyöräily|suunnistus|yleisurheilu|korkeushyppy|pituushyppy|seiväshyppy|keihäänheitto|kuulantyöntö|kiekonheitto|maraton|aitajuoksu|soutu|melonta|purjehdus|sukellus|vesipallo|vesihiihto|surffaus|purjelautailu|voimistelu|telinevoimistelu|rytminen voimistelu|trampoliini|painonnosto|voimanosto|keilailu|biljardi|snooker|darts|jousiammunta|ampumahiihto|ampumaurheilu|curling|ratakelaus|skeittaus|rullaluistelu|parkour|kiipeily|laskuvarjohyppy|alppihiihto|freestylehiihto|mäkihyppy|yhdistetty|maastoratsastus|ringette|kaukalopallo|rugby|amerikkalainen jalkapallo|kriketti|käsipallo|futsal|pöytätennis|pöytätennis|squash|padel|pickleball|lacrosse|maahockey|vesijuoksu|triathlon|duathlon|crossfit|kehonrakennus|jooga|pilates|tanssi|tanssiurheilu|breakdance|cheerleading|ralliautoilu|formulakisat|karting|moottoripyöräily|motocross|drag racing|koiravaljakkoajo|ratsastus|esteratsastus|ravit|shakki|e-urheilu|frisbeegolf|ultimate|petanque|boccia|pöytälätkä",
  objects: "puhelin|tietokone|kannettava tietokone|tabletti|televisio|radio|kamera|kuulokkeet|kaiutin|näppäimistö|hiiri|näyttö|laturi|johto|lamppu|valaisin|tuoli|pöytä|sohva|sänky|tyyny|peitto|kaappi|hylly|laatikko|peili|kello|herätyskello|ovi|ikkuna|avain|lukko|lompakko|laukku|reppu|matkalaukku|sateenvarjo|takki|paita|housut|sukat|kengät|hattu|huivi|hanskat|lasit|aurinkolasit|kirja|vihko|kynä|lyijykynä|pyyhekumi|terotin|sakset|liima|teippi|viivain|pullo|muki|kuppi|lasi|lautanen|kulho|haarukka|veitsi|lusikka|kattila|paistinpannu|kauha|lastenvaunut|vispilä|leikkuulauta|leivänpaahdin|kahvinkeitin|vedenkeitin|mikroaaltouuni|jääkaappi|pakastin|liesi|uuni|astianpesukone|pesukone|kuivausrumpu|imuri|luuta|moppi|ämpäri|sieni|saippua|pyyhe|hammasharja|hammastahna|kampi|hiusharja|hiustenkuivaaja|partakone|lääkepakkaus|laastari|termospullo|eväsrasia|lounasrasia|kassi|kori|kynttilä|tulitikku|taskulamppu|paristo|ruuvimeisseli|vasara|naula|ruuvi|pihdit|mittanauha|porakone|liitin|ompeluneula|lanka|nappi|kampa|lelukaru|nukke|palikka|pallo|polkupyörä|kypärä|rullalauta|potkulauta|sähköhammasharja|kaukosäädin|peliohjain|peli|palapeli|korttipakka|soitin|kitara|piano|viulu|nuotti|taulu|valokuva|maljakko|ruukku|kasvi|matto|verho|lakanat",
  jobs: "opettaja|lääkäri|sairaanhoitaja|poliisi|palomies|pelastaja|kokki|tarjoilija|leipuri|kampaaja|parturi|hammaslääkäri|eläinlääkäri|farmaseutti|kirjastonhoitaja|myyjä|kassatyöntekijä|siivooja|vartija|kuljettaja|bussinkuljettaja|taksinkuljettaja|rekka-autonkuljettaja|junankuljettaja|lentäjä|kapteeni|merimies|postinkantaja|toimittaja|kirjailija|valokuvaaja|näyttelijä|muusikko|laulaja|tanssija|taiteilija|maalari|kuvanveistäjä|suunnittelija|arkkitehti|insinööri|ohjelmoija|kehittäjä|sähköasentaja|putkimies|rakentaja|kirvesmies|hitsaaja|mekaanikko|autonasentaja|puuseppä|puutarhuri|maanviljelijä|metsuri|kalastaja|tutkija|kemisti|fyysikko|biologi|astronomi|psykologi|terapeutti|sosiaalityöntekijä|asianajaja|tuomari|pappi|pastori|valmentaja|urheilija|personal trainer|hieroja|fysioterapeutti|kätilö|ensihoitaja|hammasteknikko|laborantti|optikko|kondiittori|lukkoseppä|katontekijä|laatoittaja|vahtimestari|isännöitsijä|kiinteistönhoitaja|metsänhoitaja|maanmittaaja|kartografi|kääntäjä|tulkki|sihteeri|kirjanpitäjä|talouspäällikkö|pankkivirkailija|yrittäjä|kauppias|toimitusjohtaja|markkinoija|mainossuunnittelija|graafikko|web-suunnittelija|pelisuunnittelija|animaattori|äänittäjä|äänisuunnittelija|tuottaja|ohjaaja|käsikirjoittaja|tietoturva-asiantuntija|data-analyytikko|tilastotieteilijä|opinto-ohjaaja|rehtori|päiväkodinopettaja|lastenhoitaja|nuoriso-ohjaaja|ravintolapäällikkö|baarimikko|barista|hotellivirkailija|matkaopas|lentoemäntä|metsästäjä|poronhoitaja|maatalousyrittäjä|mehiläistarhaaja|kukkakauppias|ompelija|muotisuunnittelija|suutari|kelloseppä|verhoilija|keraamikko|seppä|muurari|nosturinkuljettaja|varastotyöntekijä|lähetti|pakettiautonkuljettaja|jäteautonkuljettaja|sähköinsinööri|rakennusinsinööri|konetekniikan insinööri|ohjelmistokehittäjä",
  plants: "ruusu|tulppaani|voikukka|apila|auringonkukka|päivänkakkara|orvokki|kielo|sinivuokko|valkovuokko|krookus|narsissi|lilja|pioni|neilikka|orkidea|laventeli|hortensia|pelargonia|begonia|petunia|kehäkukka|unikko|krysanteemi|asteri|kielo|mustikka|puolukka|mansikka|vadelma|karhunvatukka|lakka|tyrni|karpalo|kataja|kuusi|mänty|koivu|tammi|vaahtera|leppä|haapa|pihlaja|paju|lehtikuusi|sembra|saarni|jalava|lehmus|omenapuu|päärynäpuu|kirsikkapuu|luumupuu|kirsikka|omena|päärynä|luumu|mustaherukka|punaherukka|karviainen|herne|papu|porkkana|peruna|lanttu|nauris|punajuuri|retiisi|sipuli|valkosipuli|purjo|kaali|lehtikaali|salaatti|pinaatti|rucola|tomaatti|kurkku|paprika|munakoiso|kesäkurpitsa|kurpitsa|maissi|parsakaali|kukkakaali|ruusukaali|raparperi|parsa|tilli|persilja|basilika|timjami|rosmariini|oregano|minttu|ruohosipuli|salvia|korianteri|kamomilla|nokkonen|saniainen|sammal|jäkälä|kaktus|aloe vera|palmu|bambu|muratti|peikonlehti|limoviikuna|anopinkieli|rahapuu|kultaköynnös|vehka|kärhö|humala|heinä|ruoko|kaisla|lumme|ulpukka|vesiheinä|metsätähti|suopursu|kanerva|variksenmarja|kuusama|terttuselja|tuomi|raita",
  transport: "auto|henkilöauto|sähköauto|hybridi|bussi|linja-auto|taksi|juna|metro|raitiovaunu|ratikka|polkupyörä|sähköpyörä|mopo|moottoripyörä|skootteri|potkulauta|sähköpotkulauta|rekka|kuorma-auto|pakettiauto|traktori|ambulanssi|paloauto|poliisiauto|roska-auto|lakaisuauto|maastoauto|ralliauto|kilpa-auto|urheiluauto|avoauto|limusiini|asuntoauto|matkailuauto|asuntovaunu|peräkärry|traktori|mönkijä|moottorikelkka|kelkka|reki|hevoskärry|vene|purjevene|moottorivene|soutuvene|laiva|risteilyalus|rahtilaiva|lautta|sukellusvene|vesiskootteri|kajakki|kanootti|purjelauta|lauta|lentokone|matkustajakone|rahtikone|helikopteri|kuumailmapallo|purjelentokone|liitolentokone|droni|avaruusalus|raketti|riksa|hissi|liukuportaat|liukukäytävä|köysirata|gondoli|funikulaari|panssarivaunu|juna|pikajuna|lähijuna|tavarajuna|höyryjuna|raitiovaunu|metro|trolleybussi|sähköbussi|koulubussi|kaksikerrosbussi|kaupunkipyörä|tandempyörä|maastopyörä|kilpapyörä|ratapyörä|lastipyörä|yksipyöräinen|rullaluistimet|rullalauta|skeittilauta|lumilauta|sukset|vesisukset|sukset|koiravaljakko|pororeki|veturi|vaunu|golfauto|trukki|nosturi|kaivinkone|puskutraktori|tiehöylä|jyrä|lakaisukone|mönkijä|golfkärry|karting-auto|formula-auto|ambulanssi|paloauto|mönkijä|reittialus"
};

const answerCountPerQuestion = 250;

Object.assign(answerBanks, {
  athletes: "Lionel Messi|Cristiano Ronaldo|Kylian Mbappé|Neymar|Pelé|Diego Maradona|Zinedine Zidane|David Beckham|Ronaldinho|Erling Haaland|Jari Litmanen|Teemu Pukki|Sami Hyypiä|Marta|Alex Morgan|Megan Rapinoe|Serena Williams|Roger Federer|Rafael Nadal|Novak Djokovic|Maria Sharapova|Naomi Osaka|Coco Gauff|Steffi Graf|Michael Jordan|LeBron James|Kobe Bryant|Stephen Curry|Magic Johnson|Shaquille O'Neal|Usain Bolt|Carl Lewis|Mo Farah|Eliud Kipchoge|Paavo Nurmi|Lasse Virén|Matti Nykänen|Janne Ahonen|Iivo Niskanen|Kerttu Niskanen|Krista Pärmäkoski|Marit Bjørgen|Johannes Høsflot Klæbo|Bjørn Dæhlie|Bode Miller|Lindsey Vonn|Mikaela Shiffrin|Michael Phelps|Katie Ledecky|Mark Spitz|Ian Thorpe|Simone Biles|Nadia Comăneci|Jesse Owens|Jackie Joyner-Kersee|Florence Griffith-Joyner|Armand Duplantis|Karsten Warholm|Yelena Isinbayeva|Valentino Rossi|Lewis Hamilton|Michael Schumacher|Ayrton Senna|Kimi Räikkönen|Mika Häkkinen|Valtteri Bottas|Kalle Rovanperä|Sébastien Loeb|Max Verstappen|Fernando Alonso|Jenson Button|Niki Lauda|Tiger Woods|Rory McIlroy|Jack Nicklaus|Annika Sörenstam|Jon Rahm|Tony Hawk|Kelly Slater|Shaun White|Ester Ledecká|Wayne Gretzky|Sidney Crosby|Teemu Selänne|Saku Koivu|Aleksander Barkov|Patrik Laine|Mikko Rantanen|Connor McDavid|Mario Lemieux|Bobby Orr|Jaromír Jágr|Alexander Ovechkin|Dominik Hašek|Mikko Koivu|Jari Kurri|Timo Jutila|Teddy Riner|Ronda Rousey|Conor McGregor|Muhammad Ali|Mike Tyson|Floyd Mayweather|Oleksandr Usyk|Marja-Liisa Kirvesniemi|Andre Agassi|Martina Navratilova|Billie Jean King|Venus Williams|Björn Borg|Andy Murray|Carlos Alcaraz|Aryna Sabalenka|Viktor Axelsen|Lin Dan|Tadej Pogačar|Eddy Merckx|Chris Froome|Mark Cavendish|Tom Brady|Patrick Mahomes|Peyton Manning|Rafael Márquez|Mia Hamm|Hicham El Guerrouj|Yulimar Rojas|Abebe Bikila|Rikard Grönborg|Paavo Väyrynen",
  famousPeople: "Albert Einstein|Isaac Newton|Marie Curie|Leonardo da Vinci|William Shakespeare|Cleopatra|Julius Caesar|Napoleon Bonaparte|Abraham Lincoln|Nelson Mandela|Mahatma Gandhi|Martin Luther King Jr.|Barack Obama|Kuningatar Elisabet II|Winston Churchill|Charles Darwin|Galileo Galilei|Stephen Hawking|Nikola Tesla|Thomas Edison|Ada Lovelace|Alan Turing|Frida Kahlo|Pablo Picasso|Vincent van Gogh|Claude Monet|Salvador Dalí|Ludwig van Beethoven|Wolfgang Amadeus Mozart|Johann Sebastian Bach|Elvis Presley|Michael Jackson|Madonna|Beyoncé|Taylor Swift|Adele|Bob Dylan|Freddie Mercury|Elton John|David Bowie|John Lennon|Paul McCartney|Rihanna|Ed Sheeran|Billie Eilish|Lady Gaga|Whitney Houston|Aretha Franklin|Frank Sinatra|Marilyn Monroe|Charlie Chaplin|Audrey Hepburn|Meryl Streep|Tom Hanks|Leonardo DiCaprio|Morgan Freeman|Denzel Washington|Brad Pitt|Angelina Jolie|Johnny Depp|Keanu Reeves|Jackie Chan|Bruce Lee|J.K. Rowling|Stephen King|Agatha Christie|Jane Austen|Charles Dickens|George Orwell|Mark Twain|Homer|Oscar Wilde|J.R.R. Tolkien|Anne Frank|Malala Yousafzai|Greta Thunberg|Paavi Franciscus|Dalai Lama|Äiti Teresa|Prinsessa Diana|Kuningas Charles III|Tove Jansson|Jean Sibelius|Alvar Aalto|Elias Lönnrot|Aleksis Kivi|Minna Canth|Väinö Linna|Mika Waltari|Helene Schjerfbeck|Akseli Gallen-Kallela|Linus Torvalds|Tarja Halonen|Sauli Niinistö|Sanna Marin|Mannerheim|Donald Trump|Joe Biden|Vladimir Putin|Volodymyr Zelenskyi|Emmanuel Macron|Angela Merkel|Margaret Thatcher|John F. Kennedy|Franklin D. Roosevelt|Martin Luther|Joan of Arc|Marco Polo|Christopher Columbus|Amelia Earhart|Rosa Parks|Harriet Tubman|Florence Nightingale|Louis Pasteur|Sigmund Freud|Carl Jung|Jane Goodall|David Attenborough|Alexander Stubb|Armi Ratia|Eeva Kilpi|Sofi Oksanen|Kari Hotakainen|Jorma Uotinen|Aki Kaurismäki|Kaisa Mäkäräinen|Paula Koivuniemi|Vesa-Matti Loiri|Katri Helena|Ismo Alanko|Käärijä|Tomi Putaansuu|Robin Packalen|Alma Miettinen|Satu Hassi|Pekka Haavisto|Mikael Agricola|Minna Parikka|Sirkka Hämäläinen|Reino Helismaa|Tapio Rautavaara|Mauri Kunnas|Renny Harlin|Sami Järvi|Arto Paasilinna|Risto Ryti|Urho Kekkonen|Mannerheim|Tove Jansson|Ellen Thesleff|Arto Nyberg|Kari Suomalainen|Pirkko Saisio|Jari Tervo"
});

const additionalAnswers = {
  foods: "pho|pad thai|gnocchi|härkäruukku|suolakurkut|mustikkakeitto|lohikukko|muikku|maksapihvi|kaalikääryle|kasvissosekeitto",
  cities: "Kuhmo|Suomussalmi|Hyrynsalmi|Puolanka|Paltamo|Ristijärvi|Sotkamo|Juva|Rantasalmi|Sulkava|Rautalampi|Leppävirta|Suonenjoki|Pieksämäki|Joroinen|Heinävesi|Enonkoski|Rautavaara|Tuusniemi|Kaavi|Tervo|Vesanto|Muonio|Kolari|Enontekiö|Utsjoki|Savukoski|Salla|Ranua|Posio|Pello|Ylitornio|Tervola|Keminmaa|Simo|Alavieska|Pyhäjoki|Siikajoki|Haapavesi|Sievi|Kärsämäki|Pyhäjärvi|Reisjärvi|Tyrnävä|Muhos|Utajärvi|Vaala|Kustavi|Taivassalo|Vehmaa|Masku|Mynämäki|Nousiainen|Pöytyä|Somero|Säkylä|Pomarkku|Siikainen|Merikarvia|Karvia|Jämijärvi|Akaa|Mänttä-Vilppula|Jämsä|Orivesi|Ikaalinen|Parkano|Virrat|Kaskinen|Kristiinankaupunki|Närpiö|Uusikaarlepyy|Mustasaari|Laihia|Isokyrö|Teuva|Kuortane",
  colors: "ultramariini|akvamariini|safiirinsininen|lapislasuli|sähkönsininen|yönsininen|merensininen|teräksensininen|kirkkaansininen|pastellinsininen|vauvansininen|deniminsininen|musteensininen|malva|ruusukulta|shampanja|messinki|platinanharmaa|kupari|vaalea kulta|vanha kulta|mattamusta|kiiltävänmusta|hiilenmusta|pistaasinvihreä|havunvihreä|saniaisenvihreä|ruusunpunainen|roosa|vanha roosa|aniliininpunainen|persikanroosa|burgundinpunainen|bordeaux|karmosiini|punaruskea|harmaanvihreä|harmaansininen|harmaanruskea|kermanvalkoinen|likaisenvalkoinen|merenvaahdonvihreä|ruusupuu|munankuori|suklaanpunainen|vaalea persikka|tummaturkoosi|vaaleaturkoosi|auringonkeltainen|hämäränvioletti",
  sports: "jääpallo|rantalentopallo|rantalentis|rantajalkapallo|rantalentopalloilu|beach volley|beach soccer|beach handball|rugby sevens|lippupallo|pyöräpallo|racquetball|nopeusluistelu|short track|maastojuoksu|polkujuoksu|kilpakävely|estejuoksu|kymmenottelu|seitsenottelu|viisiottelu|hiihtosuunnistus|sauvakävely|taitouinti|avovesiuinti|korkeushyppysukellus|räpyläuinti|melontapujottelu|kanoottilaispallo|dragon boat|koskenlasku|suppailu|miekkailun floretti|miekkailun kalpa|miekkailun säilä|käpykeilailu|minigolf|jääkiipeily|boulderointi|urheilukiipeily|telemark-hiihto|lentomäki|vuorijuoksu|sokkojalkapallo|maalipallo|pyörätuolikoripallo|pyörätuolitennis|pyörätuolirugby|pyörätuolicurling|para-jääkiekko|sambo|potkunyrkkeily|vapaaottelu|brasilialainen jujutsu|muay thai|sukkulaviesti|sprinttisuunnistus|esteratsastus|paini|vesipaini",
  objects: "silitysrauta|ompelukone|leivänleikkuri|sauvasekoitin|vatkain|parranajokone|ompelurasia|taskuvaaka|kiikari|kaukoputki|kompassi|ruuvipuristin|poranterä|hiomapaperi|termometri",
  jobs: "kirurgi|silmälääkäri|neurologi|kardiologi|ortopedi|professori|tutkimusjohtaja|kustannustoimittaja|kustantaja|kirjakauppias|ääniteknikko|sähköinsinööri|sääennustaja|meteorologi|pelisuunnittelija|sukeltaja|ääninäyttelijä|oopperalaulaja|sirkustaiteilija",
  plants: "syreeni|jasmiini|magnolia|alppiruusu|atsalea|kuunlilja|ukonhattu|puksipuu|sypressi|mahonia|ruusupensas|pähkinäpensas|pähkinäpuu|kastanja|poppeli|metsälehmus|koristeomenapuu|tuija|marjakuusi|peikonkämmen|kiinanruusu|kiinanpioni|jaloangervo|särkynyt sydän|leimukukka|kullero|kurjenmiekka|kurjenpolvi|tädyke|idänunikko|sahrami",
  transport: "ilmatyynyalus|kantosiipialus|vesibussi|vesitaksi|katamaraani|trimaraani|jokilaiva|jokivene|kalastusvene|pelastusvene|ponttonivene|vesitaso|amfibioauto|riksataksi|hammasratasjuna|yksikiskojuna|kaupunkijuna|raitiobussi|koulutaksi|sairaalabussi|minibussi|matkailubussi|kaksikerrosraitiovaunu|matalalattiabussi|telibussi|nivelbussi|sähköraitiovaunu|hybridibussi|polkutaksi|tavarapyörä|riksa|käsikärry|matkalaukkuvaunu|pienlentokone|vesilentokone|liitovarjo|riippuliidin|jääpurjevene|purjelaiva|höyrylaiva|lossivene|moottorikelkkareki|reittivene|vesiskootteri|pelastuslautta|soutuvene|venetaksi|lentotaksi|raitiotiejuna|junavaunu|rahtivaunu|makuuvaunu|sähköveturi|dieselveturi|raitiovaunubussi|kuntopyörä",
  athletes: "Kimmo Timonen|Ville Peltonen|Joonas Donskoi|Teuvo Teräväinen|Mikael Granlund|Juha Kankkunen|Tommi Mäkinen|Ari Vatanen|Tero Pitkämäki|Kaisa Mäkäräinen|Matti Heikkinen|Sami Jauhojärvi|Virpi Kuitunen|Hannu Manninen|Antti Ruuskanen|Mika Kohonen|Jukka Jalonen|Sami Lepistö|Jussi Jokinen|Tuukka Rask|Pekka Rinne|Miikka Kiprusoff|Henrik Lundqvist|Patrick Kane|Carey Price|Joe Sakic|Martin Brodeur|Jarome Iginla|Evgeni Malkin|Pavel Datsyuk|Kaká|Ronaldo Nazário|Romário|Thierry Henry|Andrés Iniesta|Xavi Hernández|Luka Modrić|Robert Lewandowski|Harry Kane|Didier Drogba",
  famousPeople: "oprah winfrey|steve jobs|bill gates|elon musk|walt disney|coco chanel|maya angelou|stan lee"
};

for (const category of Object.keys(additionalAnswers)) {
  answerBanks[category] += `|${additionalAnswers[category]}`;
}

const expandedAnswers = {
  animals: "maasika|okapi|tapiiri|puuleopardi|lumileopardi|karakali|servaali|oselotti|manuli|kojootti|dingo|sakaali|fennekki|villisika|visentti|biisoni|myskihärkä|jakki|vesipuhveli|gnu|impala|gaselli|kapibara|mara|aguti|kuskus|mandrilli|gibboni|makaki|lemuri|tamariini|marmosetti|saiga|mufloni|dugongi|manaatti|elefanttihylje|merileijona|narvali|beluga|kaskelotti|ryhävalas|sinivalas|komodonvaraani|leguaani|anakonda|quokka|pika|vyötiäissika|harjasika",
  foods: "ramen|ravioli|tortellini|cannelloni|ratatouille|gazpacho|minestrone|bruschetta|focaccia|polenta|tiramisu|panna cotta|creme brulee|baklava|shakshuka|moussaka|spanakopita|bibimbap|kimchi|bulgogi|japchae|okonomiyaki|takoyaki|tempura|udon|soba|misokeitto|onigiri|samosa|biryani|dal|naan|chapati|tandoorikana|voikana|wieninleike|pierogi|borssi|stroganoff|blini|pelmeni|khinkali|ceviche|arepa|empanada|tamale|churro|flan|pastel de nata|mochi",
  countries: "Andorra|Monaco|San Marino|Vatikaanivaltio|Liechtenstein|Nauru|Palau|Tuvalu|Kiribati|Marshallinsaaret|Mikronesian liittovaltio|Salomonsaaret|Vanuatu|Antigua ja Barbuda|Saint Kitts ja Nevis|Saint Lucia|Saint Vincent ja Grenadiinit|Grenada|Dominica|Trinidad ja Tobago|Mauritania|Guinea-Bissau|Päiväntasaajan Guinea|São Tomé ja Príncipe|Keski-Afrikan tasavalta|Grönlanti|Färsaaret|Gibraltar|Aruba|Curaçao|Puerto Rico|Guam|Bermuda|Caymansaaret|Falklandinsaaret|Uusi-Kaledonia|Ranskan Polynesia|Réunion|Martinique|Guadeloupe|Kanariansaaret|Madeira|Azorit|Jersey|Guernsey|Mansaari|Cookinsaaret|Niue|Amerikan Samoa|Pohjois-Mariaanit|Brittiläiset Neitsytsaaret|Yhdysvaltain Neitsytsaaret|Anguilla|Montserrat|Turks- ja Caicossaaret|Länsi-Sahara|Hongkong|Macao",
  cities: "Lemi|Taipalsaari|Luumäki|Savitaipale|Rautjärvi|Ruokolahti|Parikkala|Puumala|Hirvensalmi|Kangasniemi|Mäntyharju|Pertunmaa|Joutsa|Luhanka|Toivakka|Hankasalmi|Laukaa|Petäjävesi|Multia|Kivijärvi|Kyyjärvi|Perho|Veteli|Kaustinen|Halsua|Lestijärvi|Toholampi|Luoto|Pedersören kunta|Vöyri|Korsnäs|Maalahti|Vimpeli|Soini|Evijärvi|Lappajärvi|Kihniö|Ruovesi|Juupajoki|Kuhmoinen|Padasjoki|Asikkala|Sysmä|Hartola|Pukkila|Myrskylä|Lapinjärvi|Pyhtää|Virolahti|Miehikkälä",
  colors: "preussinsininen|berliininsininen|ruiskukansininen|persiansininen|sähkövioletti|heliotrooppi|malvanpunainen|vaalea mauve|sinivioletti|punavioletti|harmaavioletti|kirsikanvioletti|laventeliroosa|pölyroosa|puuteriroosa|jääroosa|mansikanpunainen|karpalonpunainen|granaatinpunainen|unikonpunainen|ruusunpunainen|lohenoranssi|kuparioranssi|poltettu oranssi|kurpitsanoranssi|okraoranssi|sahraminkeltainen|hunajankeltainen|maissinkeltainen|oljenkeltainen|voikukankeltainen|vihertävänkeltainen|sitruunankuorenkeltainen|salviansävyinen|havunvihreä|sananjalanvihreä|sammaleenvihreä|merenvihreä|kuparinvihreä|laakerinvihreä|pähkinänruskea|kastanjanpunainen|kivenharmaa|savunruskea|terrakotanpunainen|vaalea hiekka|tumma hiekka|vaalea grafiitti|sinertävänharmaa|kellertävänvalkoinen",
  sports: "polttopallo|korfball|netball|hurling|gaelilainen jalkapallo|australialainen jalkapallo|saappaanheitto|mölkky|köydenveto|sumopaini|kreikkalais-roomalainen paini|vapaapaini|nykyaikainen viisiottelu|uimahyppy|vesijuoksu|synkronoitu uimahyppy|koskimelonta|avovesimelonta|jääpurjehdus|jäärata-ajo|speedway|enduro|rallisprint|drifting|trialpyöräily|BMX-pyöräily|alamäkipyöräily|maastopyöräily|nyrkkeilyn olympiatyyli|nyrkkeilyn ammattilaisottelu|pöytälätkä|jääkolkka|kyykkä|frisbeetennis|rantatennis|beach tennis|rantalentopallo|puhallustikka|tarkkuusammunta|praktinen ammunta|pistooliammunta|kivääriammunta|trap-ammunta|skeet-ammunta|lumikenkäily|telemark-lasku|retkiluistelu|retkihiihto|polkujuoksu|vuorikiipeily",
  objects: "ompelukori|neulatyyny|silmälasikotelo|avaimenperä|matkalaturi|muistitikku|ulkoinen kovalevy|webkamera|mikrofoni|projektori|jatkojohto|pistorasia|sulake|palovaroitin|häkävaroitin|ilmapuntari|kompassi|kiikarit|suurennuslasi|mittalasi|koeväline|laboratoriopullo|retkikeitin|termospussi|jäähdytyslaukku|eväsreppu|matkakortti|henkilökortti|passikotelo|matkatyyny|korvatulpat|silmänaamio|kengännauha|kenkälusikka|vaateharja|nukkaleikkuri|silityslauta|vaateripustin|kenkäteline|pyykkikori|pyykkipoika|kuivausteline|astianpesuharja|pullonavaaja|purkinavaaja|valkosipulipuristin|perunankuorija|juustohöylä|pastakauha|uunivuoka",
  jobs: "arkeologi|antropologi|sosiologi|kielitieteilijä|kääntäjä|kustannustoimittaja|museonjohtaja|museo-opas|konservaattori|restauroija|huutokaupanpitäjä|äänikirjan lukija|tekstittäjä|pelitestaaja|käyttöliittymäsuunnittelija|käytettävyystutkija|pilviarkkitehti|koneoppimisinsinööri|robotiikkainsinööri|verkkoasiantuntija|järjestelmäasiantuntija|pilvipalveluasiantuntija|laatuinsinööri|tuotantoinsinööri|materiaalitutkija|geologi|geofyysikko|meribiologi|ekologi|ornitologi|entomologi|kasvitieteilijä|virologi|epidemiologi|ravitsemusterapeutti|puheterapeutti|toimintaterapeutti|audiologi|proviisori|sairaankuljettaja|rikostutkija|palotarkastaja|rajavartija|diplomaatti|konsuli|tullitarkastaja|matkailuneuvoja|tapahtumatuottaja|lavastaja|pukusuunnittelija",
  plants: "lumikello|helmililja|idäntähti|ukonlaukka|sormustinkukka|akileija|tähtiputki|töyhtöangervo|jättipoimulehti|syysleimu|tarhaneilikka|jaloakileija|kevätkaihonkukka|lehtosinilatva|keltakurjenmiekka|siperiankurjenmiekka|komealupiini|päivänlilja|kamelia|koristekaali|ruusukaali|mustakaali|paksoi|kiinankaali|kyssäkaali|selleri|varsiselleri|palsternakka|juuriselleri|maa-artisokka|ruohosipuli|sitruunamelissa|meirami|kirveli|fenkoli|kumina|anis|rakuuna|sikuri|endiivi|sokerijuurikas|kärsimyskukka|kääpiömänty|serbiankuusi|douglaskuusi|metsävaahtera|kynäjalava|tervaleppä|purppuraheisi|marjakuusipensas",
  transport: "vesitaso|amfibioalus|maihinnousualus|jäänmurtaja|kantosiipivene|ilmatyynyalus|vesibussi|vesitaksi|lossi|hinaaja|proomu|purjelentokone|ultrakevytlentokone|liitokone|kuumailmalaiva|ilmalaiva|laskuvarjoliidin|moottoriliidin|monorail|hammasratasjuna|raitiobussi|trolleybussi|nivelraitiovaunu|pikaratikkajuna|johdinauto|kaupunkijuna|pendelijuna|kiskobussi|dieselmoottorijuna|sähkömoottorijuna|kaksikerrosjuna|junayksikkö|kaivosjuna|rautatielautta|autolautta|junalautta|pyörätuolitaksi|sähkömopo|skootterimopo|kolmipyörä|tavarapyörä|rekipyörä|fatbike|gravelpyörä|cyclocrosspyörä|velomobiili|sähköskootteri|traktoritaksi|maatalouskone|metsätraktori",
  athletes: "Pete Sampras|John McEnroe|Stan Wawrinka|Dominic Thiem|Daniil Medvedev|Jannik Sinner|Stefanos Tsitsipas|Alexander Zverev|Casper Ruud|Kei Nishikori|Juan Martín del Potro|Simona Halep|Ashleigh Barty|Iga Świątek|Elina Svitolina|Ons Jabeur|Caroline Wozniacki|Kim Clijsters|Justine Henin|Chris Evert|Monica Seles|Lindsay Davenport|Garbiñe Muguruza|Angelique Kerber|Victoria Azarenka|Petra Kvitová|Gabriela Sabatini|Goran Ivanišević|Gustavo Kuerten|Andy Roddick|Stanley Matthews|George Best|Bobby Charlton|Zlatan Ibrahimović|Andriy Shevchenko|Gianluigi Buffon|Iker Casillas|Manuel Neuer|Marta Vieira da Silva|Christine Sinclair|Abby Wambach|Carli Lloyd|Mikaela Mayer|Claressa Shields|Katie Taylor|Ole Einar Bjørndalen|Dario Cologna|Therese Johaug|Jutta Leerdam|Nils van der Poel",
  famousPeople: "Hypatia|Archimedes|Platon|Aristoteles|Sokrates|Pythagoras|Konfutse|Sunzi|Murasaki Shikibu|Ibn Sina|Ibn Battuta|Rumi|Omar Khayyam|Tšingis-kaani|Kublai-kaani|Ashoka|Akbar Suuri|Shaka Zulu|Kuningatar Viktoria|Henrik VIII|Elisabet I|Katariina Suuri|Pietari Suuri|Mustafa Kemal Atatürk|Simón Bolívar|José de San Martín|Che Guevara|Fidel Castro|Ho Tši Minh|Mao Zedong|Deng Xiaoping|Xi Jinping|Indira Gandhi|Jawaharlal Nehru|Benazir Bhutto|Wangari Maathai|Rachel Carson|Rosalind Franklin|Katherine Johnson|Emmy Noether|Dorothy Hodgkin|Tu Youyou|Hedy Lamarr|Nefertiti|Ramses II|Hammurabi|Mansa Musa|Suleiman Suuri|Thomas More|Blaise Pascal|René Descartes|Baruch Spinoza|Mary Wollstonecraft|Mary Shelley|Emily Dickinson|Langston Hughes|Chinua Achebe|Gabriel García Márquez|Octavio Paz|Rabindranath Tagore|Satyajit Ray"
};

for (const category of Object.keys(expandedAnswers)) {
  answerBanks[category] += `|${expandedAnswers[category]}`;
}

const furtherAnswers = {
  animals: "karibu|gemsbok|nyala|kudu|oryx|soopeliantilooppi|uakari|titiapina|siamang|lori|punapanda|mustavalas|grönlanninvalas|pallaspäävalas|valkohäntäkauris|metsäkauris|saksanhirvi|kuusipeura|metsäpeura|tunturisopuli|sopuli|vesimyyrä|metsämyyrä|peltohiiri|siipiorava|liito-orava|isokauris|pussiahma|tasmaniandevil|kääpiömarmosetti|sormiapina|kultaleijonatamariini|mustajaguari|mustaleopardi|afrikannorsu|aasialainen norsu|merisaukko|merikäärme|ripsisiippa|pikkulepakko|kaljurotta|juovasiili|jättiläiskani|harmaapapukaija|kakapo|kea|albatrossi|merimetso|töyhtöpingviini|kuningaspingviini",
  foods: "maki|nigiri|sashimi|yakitori|tonkatsu|chawanmushi|donburi|kuskus|tabbouleh|mujadara|harira|tagine|jollof-riisi|injera|doro wat|bobotie|burek|sarma|gözleme|mantı|lokum|halva|kulfi|gulab jamun|pavlova|lamington|vegemite|haggis|paimenenpiiras|fish and chips|cornish pasty|welsh rarebit|poutine|gumbo|jambalaya|simpukkakeitto|key lime pie|pekaanipiirakka|maissipuuro|nyhtöpossu|chili con carne|enchilada|tostada|pozole|mole poblano|panettone|stollen|stracciatella-jäätelö|granita|arancini|rösti",
  countries: "Skotlanti|Wales|Englanti|Pohjois-Irlanti|Katalonia|Baskimaa|Galicia|Andalusia|Bretagne|Normandia|Korsika|Sardinia|Sisilia|Toscana|Veneto|Lombardia|Baijeri|Saksi|Preussi|Flanderi|Vallonia|Friesland|Transnistria|Abhasia|Etelä-Ossetia|Pohjois-Kypros|Artsakh|Kurdistan|Tiibet|Länsiranta|Gazan kaista|Etelämanner|Sansibar|Borneo|Jaava|Sumatra|Bali|Mindanao|Luzon|Hokkaido|Okinawa|Jeju|Patagonia|Grönlanti|Ahvenanmaa|Macao|Madeira|Azorit|Tšerkessia|Kashmir|Sikkim",
  cities: "Merijärvi|Pyhäntä|Piippola|Rantsila|Kestilä|Pulkkila|Temmes|Lumijoki|Hailuoto|Manamansalo|Kortesjärvi|Ylistaro|Peräseinäjoki|Nurmo|Töysä|Sumiainen|Konginkangas|Saarijärvi|Viitasaari|Pihtipudas|Kannonkoski|Karstula|Pylkönmäki|Punkaharju|Kerimäki|Haukivuori|Punkalaidun|Kuru|Teisko|Terälahti|Vammala|Karkku|Suodenniemi|Mouhijärvi|Kiikoinen|Lavia|Luvia|Vampula|Kullaa|Noormarkku|Köyliö|Kiukainen|Panelia|Jäppilä|Virtasalmi|Haukivuori|Kangaslampi|Heinämaa|Pohjaslahti|Vilppula",
  colors: "sinappiruskea|auringonlaskunoranssi|kuunvalkoinen|kalkkivalkoinen|savunsininen|savunvioletti|tummanluumu|luumuroosa|mustikanvioletti|mustikansininen|vadelmavioletti|karpalonvioletti|ruusunmarjanpunainen|pihlajanmarjanpunainen|kirkas smaragdi|vaalea smaragdi|syvä jadenvihreä|meripihkanruskea|hunajaokranvärinen|pähkinäpuunruskea|saksanpähkinänruskea|tammenruskea|lehtikuparinruskea|kuivuneen ruusun väri|puolukanpunainen|puolukanvioletti|kanervanliila|kanervanpunainen|orvokinvioletti|orvokinsininen|sinivuokon sininen|jäänharmaa|ukkosenharmaa|pilvenharmaa|kuplaveden sininen|laguuninsininen|syvänmeren sininen|arktinen sininen|jäätikönsininen|sähköturkoosi|vaalea jade|tummanoliivi|kirkas lime|happamanvihreä|neonvioletti|neonpunainen|neonvalkoinen|kalkkikivenharmaa|kahvinmustanruskea|kuparinpunainen",
  sports: "käsipainonnosto|kahvakuulaurheilu|voimakävely|sauvarullaluistelu|retkiluistelu|retkipyöräily|ultrajuoksu|suunnistusmaraton|rogaining|pyöräsuunnistus|tarkkuussuunnistus|hiihtovaellus|telemark-hiihto|mäkijuoksu|maastopyöräenduro|cyclocross|radalla ajettava pyöräily|keirin|omnium|ratapyöräilyn takaa-ajo|kolmiloikka|kymmenottelu|seiväshyppy|kuulantyöntö|keihäänheitto|kuvioluistelu|jäätanssi|synkroniluistelu|pariluistelu|rullataitoluistelu|rullakiekko|katukoripallo|kolmen hengen koripallo|kolmen hengen jalkapallo|rantalentopalloilu|rantalentopallo kahdella|rantalentopallo neljällä|istumalentopallo|istumakäsipallo|pyörätuolimiekkailu|paratriathlon|parajousiammunta|pöytätennisnelinpeli|tennisnelinpeli|sulkapallonelinpeli|tandempyöräily|koirafrisbee|koiratanssi|agility|valjakkoajo",
  objects: "paperileikkuri|reiittäjä|nitoja|niitinpoistaja|kirjekuori|postimerkki|kirjanmerkki|kirjapidike|lukuteline|sivellin|vesiväripaletti|hiilipiirustuspuikko|piirustuslauta|askarteluveitsi|katkoteräveitsi|ompelusakset|kangasmitta|nuppineula|hakaneula|neulepuikko|virkkuukoukku|sukkamitta|napinlävistäjä|kenkäharja|saapasrasia|vaatehöyrystin|nukanpoistoharja|matkalaukun nimilappu|matkatavaravaaka|passikotelo|sähköadapteri|varavirtalähde|muistikortinlukija|verkkokamera|kuulokemikrofoni|äänikortti|reititin|verkkokytkin|ethernet-kaapeli|HDMI-kaapeli|USB-muistitikku|kaapelipidike|puhelinteline|tablettiteline|kirjavalaisin|otsalamppu|retkilyhty|ensiapulaukku|kompassirasia|sadeviitta",
  jobs: "kaupunkisuunnittelija|maisema-arkkitehti|sisustusarkkitehti|valaistussuunnittelija|teollinen muotoilija|palvelumuotoilija|äänikirjatuottaja|lokalisoija|terminologi|korpustutkija|murteentutkija|arkeobotanisti|paleontologi|paleoklimatologi|hydrologi|glasiologi|vulkanologi|seismologi|limnologi|taksonomi|mykologi|geneetikko|immunologi|farmakologi|toksikologi|sytologi|histologi|neuropsykologi|kliininen psykologi|uniterapeutti|seksuaalineuvoja|perheterapeutti|päihdetyöntekijä|kriisityöntekijä|muistitutkija|kuulontutkija|proteesimestari|ortoosimestari|suuhygienisti|terveysvalmentaja|työnohjaaja|sovittelija|konkurssipesänhoitaja|patenttiasiamies|tavaramerkkiasiamies|ympäristötarkastaja|vesiensuojelusuunnittelija|luontokartoittaja|riistanhoitaja|siemenasiantuntija",
  plants: "tarhakurjenpolvi|verikurjenpolvi|jaloangervo|idänkannusruoho|idänsinililja|posliinikukka|sulkasaniainen|hirvensarvisaniainen|joulutähti|huonearalia|kahvipensas|sitruunapuu|oliivipuu|kumiviikuna|kirjovehka|kirjorönsylilja|apostolinmiekka|sulkaköynnös|kiinanasteri|kesäasteri|jaloauringonkukka|punahattu|kaunopunahattu|tarhapiisku|syyshortensia|köynnöshortensia|japaninhappomarja|kultasade|onnenpensas|kanadankultapiisku|jaloangervo|kevätkaihonkukka|jättiläisukonputki|karhunputki|suoputki|keltamo|rohtoraunioyrtti|maarianohdake|peltokanankaali|peltotaskuruoho|humalanvieras|vaivero|juolukka|riekonmarja|mesimarja|hilla|variksenmarja|tuoksuvatukka|valkopyökki|serbiankuusi",
  transport: "sähköskate|sähkölongboard|sähköyksipyöräinen|tasapainoskootteri|segway|rataslautta|ketjulaiva|jokilautta|kanavavene|retkivene|asuntolaiva|venebussi|vesipolkupyörä|hydrokopteri|jäävene|jääpurjehtija|moottoripurjelentokone|autogiro|gyroplane|helikopteritaksi|pelastushelikopteri|lääkärihelikopteri|rahtikopteri|kuumailmapallo|kaapelivaunu|ilmarata|ripustusraitiovaunu|köysiraitiovaunu|funikulaari|vuoristojuna|hammasratasrata|kaivosveturi|teollisuusveturi|siirtoveturi|kiskobussi|rautatievaunu|säiliövaunu|konttivaunu|autonkuljetusvaunu|hevosraitiovaunu|polkuauto|kartingauto|traktorimönkijä|telaketjuajoneuvo|lumiaura|tiehöylä|metsäkuormain|puutavara-auto|säiliöauto|betoniauto",
  athletes: "Allyson Felix|Sifan Hassan|Shelly-Ann Fraser-Pryce|Sha'Carri Richardson|Faith Kipyegon|Caster Semenya|Sydney McLaughlin-Levrone|Ruth Beitia|Mondo Duplantis|Mutaz Barshim|Jonathan Edwards|David Rudisha|Haile Gebrselassie|Kenenisa Bekele|Eliud Kipchoge|Marianne Vos|Annemiek van Vleuten|Demi Vollering|Jonas Vingegaard|Remco Evenepoel|Primož Roglič|Egan Bernal|Nairo Quintana|Fabian Cancellara|Bjarne Riis|Hilary Knight|Marie-Philip Poulin|Hayley Wickenheiser|Noora Räty|Jenni Hiirikoski|Sofia Goggia|Federica Brignone|Mikaela Mayer|Katie Taylor|Amanda Nunes|Valentina Shevchenko|Zhang Weili|Rieko Ioane|Eliud Kipchoge|Jan Železný|Jonathan Brownlee|Alistair Brownlee|Kristin Armstrong|Nino Schurter|Mathieu van der Poel|Marcel Hirscher|Hermann Maier|Adam Peaty|Léon Marchand|Rebecca Adlington",
  famousPeople: "Hypatia Aleksandrialainen|Enheduanna|Sargon Akkadilainen|Hatshepsut|Thutmosis III|Naram-Sin|Perikles|Aspasia|Zenon Kitionilainen|Epikuros|Marcus Aurelius|Seneca|Cicero|Plinius vanhempi|Ibn Khaldun|Al-Khwarizmi|Al-Biruni|Al-Ghazali|Maimonides|Rashid al-Din|Rumi|Ferdinand Magellan|Vasco da Gama|Hernán Cortés|Francisco Pizarro|Bartolomeu Dias|James Cook|Zheng He|Hernando de Soto|Toussaint Louverture|Frederick Douglass|Sojourner Truth|Susan B. Anthony|Emmeline Pankhurst|Eleanor Roosevelt|Golda Meir|Lech Wałęsa|Vaclav Havel|Desmond Tutu|Kofi Annan|Ban Ki-moon|Amin Maalouf|Naguib Mahfouz|Isabel Allende|Toni Morrison|Maya Angelou|Ursula K. Le Guin|Octavia E. Butler|Terry Pratchett|Margaret Atwood"
};

for (const category of Object.keys(furtherAnswers)) {
  answerBanks[category] += `|${furtherAnswers[category]}`;
}

const questionGroups = [
  {
    category: "animals",
    questions: [
      "Nimeä jokin eläin.",
      "Mikä eläin tulee ensimmäisenä mieleesi?",
      "Nimeä yksi eläin, jonka tunnet.",
      "Mikä eläin elää luonnossa?",
      "Mikä eläin on sinulle tuttu?"
    ]
  },
  {
    category: "foods",
    questions: [
      "Nimeä jokin ruoka.",
      "Minkä ruoan valitsisit lounaaksi?",
      "Nimeä ruoka, jota moni syö.",
      "Nimeä ruoka, jota voisit syödä tänään.",
      "Nimeä jokin ruoka tai ruoka-aine."
    ]
  },
  {
    category: "countries",
    questions: [
      "Nimeä jokin maa tai alue.",
      "Mikä valtio tai alue tulee mieleesi?",
      "Nimeä yksi maailman maista tai alueista.",
      "Nimeä maa tai alue, josta olet kuullut.",
      "Mikä maa tai alue tulee mieleesi matkustamisesta?"
    ]
  },
  {
    category: "cities",
    questions: [
      "Nimeä jokin suomalainen paikkakunta.",
      "Missä suomalaisessa paikkakunnassa voisit käydä?",
      "Nimeä paikkakunta Suomesta.",
      "Nimeä paikkakunta, josta olet kuullut.",
      "Minkä suomalaisen paikkakunnan nimen muistat?"
    ]
  },
  {
    category: "colors",
    questions: [
      "Nimeä jokin väri.",
      "Mikä väri tulee mieleesi ensimmäisenä?",
      "Nimeä yksi mahdollinen väri.",
      "Minkä värin valitsisit maalaukseen?",
      "Mikä väri sopisi vaatteeseen?"
    ]
  },
  {
    category: "sports",
    questions: [
      "Nimeä jokin urheilulaji.",
      "Mitä urheilulajia voisi harrastaa?",
      "Nimeä yksi tunnettu liikuntalaji.",
      "Mitä urheilulajia haluaisit kokeilla?",
      "Mikä urheilulaji on sinulle tuttu?"
    ]
  },
  {
    category: "objects",
    questions: [
      "Nimeä jokin tavallinen esine.",
      "Mikä esine löytyy usein kotoa?",
      "Nimeä yksi arjessa käytettävä tavara.",
      "Mikä esine voisi löytyä huoneesta?",
      "Nimeä tavara, jonka voisit ottaa matkalle mukaan."
    ]
  },
  {
    category: "jobs",
    questions: [
      "Nimeä jokin ammatti.",
      "Mikä työ tulee mieleesi ensimmäisenä?",
      "Nimeä ammatti, jossa joku voisi työskennellä.",
      "Mitä ammattia voisi opiskella?",
      "Mitä työtä voisit kokeilla?"
    ]
  },
  {
    category: "plants",
    questions: [
      "Nimeä jokin kasvi.",
      "Mikä kukka tai kasvi tulee mieleesi?",
      "Nimeä yksi luonnossa kasvava kasvi.",
      "Nimeä jokin kasvi, josta olet kuullut."
    ]
  },
  {
    category: "transport",
    questions: [
      "Nimeä jokin kulkuväline.",
      "Millä tavalla voisi matkustaa?",
      "Nimeä yksi ajoneuvo tai muu kulkuväline.",
      "Nimeä kulkuväline, jota voisi käyttää matkalla."
    ]
  },
  {
    category: "athletes",
    questions: [
      "Nimeä tunnettu urheilija.",
      "Kuka urheilija tulee mieleesi ensimmäisenä?",
      "Nimeä suomalainen tai kansainvälinen huippu-urheilija.",
      "Nimeä urheilija, josta olet kuullut."
    ]
  },
  {
    category: "famousPeople",
    questions: [
      "Nimeä jokin tunnettu henkilö.",
      "Kuka julkisuuden henkilö tulee mieleesi?",
      "Nimeä kuuluisa näyttelijä, muusikko, kirjailija tai muu henkilö.",
      "Nimeä tunnettu henkilö, jonka muistat."
    ]
  }
];

const gameQuestionBank = questionGroups.flatMap((group) => {
  const answers = Array.from(new Map(
    answerBanks[group.category]
      .split("|")
      .map((answer) => {
        const normalizedAnswer = answer
          .trim()
          .normalize("NFC")
          .toLocaleLowerCase("fi-FI");
        return [normalizedAnswer, normalizedAnswer];
      })
  ).values()).slice(0, answerCountPerQuestion);

  // Answer banks are ordered from common to rare, so rank is the score.
  return group.questions.map((question) => ({
    question,
    category: group.category,
    answers: answers.map((answer, index) => ({
      text: answer,
      score: index + 1
    }))
  }));
});

window.GAME_QUESTION_BANK = gameQuestionBank;
window.GAME_ANSWERS_PER_QUESTION = answerCountPerQuestion;
