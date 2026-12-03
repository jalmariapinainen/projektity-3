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

const answerCountPerQuestion = 160;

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

const questionGroups = [
  {
    category: "animals",
    questions: [
      "Nimeä jokin eläin.",
      "Mikä eläin tulee ensimmäisenä mieleesi?",
      "Nimeä yksi eläin, jonka tunnet."
    ]
  },
  {
    category: "foods",
    questions: [
      "Nimeä jokin ruoka.",
      "Minkä ruoan valitsisit lounaaksi?",
      "Nimeä ruoka, jota moni syö."
    ]
  },
  {
    category: "countries",
    questions: [
      "Nimeä jokin maa.",
      "Mikä valtio tulee mieleesi?",
      "Nimeä yksi maailman valtioista."
    ]
  },
  {
    category: "cities",
    questions: [
      "Nimeä jokin suomalainen paikkakunta.",
      "Missä suomalaisessa paikkakunnassa voisit käydä?",
      "Nimeä paikkakunta Suomesta."
    ]
  },
  {
    category: "colors",
    questions: [
      "Nimeä jokin väri.",
      "Mikä väri tulee mieleesi ensimmäisenä?",
      "Nimeä yksi mahdollinen väri."
    ]
  },
  {
    category: "sports",
    questions: [
      "Nimeä jokin urheilulaji.",
      "Mitä urheilulajia voisi harrastaa?",
      "Nimeä yksi tunnettu liikuntalaji."
    ]
  },
  {
    category: "objects",
    questions: [
      "Nimeä jokin tavallinen esine.",
      "Mikä esine löytyy usein kotoa?",
      "Nimeä yksi arjessa käytettävä tavara."
    ]
  },
  {
    category: "jobs",
    questions: [
      "Nimeä jokin ammatti.",
      "Mikä työ tulee mieleesi ensimmäisenä?",
      "Nimeä ammatti, jossa joku voisi työskennellä."
    ]
  },
  {
    category: "plants",
    questions: [
      "Nimeä jokin kasvi.",
      "Mikä kukka tai kasvi tulee mieleesi?",
      "Nimeä yksi luonnossa kasvava kasvi."
    ]
  },
  {
    category: "transport",
    questions: [
      "Nimeä jokin kulkuväline.",
      "Millä tavalla voisi matkustaa?",
      "Nimeä yksi ajoneuvo tai muu kulkuväline."
    ]
  },
  {
    category: "athletes",
    questions: [
      "Nimeä tunnettu urheilija.",
      "Kuka urheilija tulee mieleesi ensimmäisenä?",
      "Nimeä suomalainen tai kansainvälinen huippu-urheilija."
    ]
  },
  {
    category: "famousPeople",
    questions: [
      "Nimeä jokin tunnettu henkilö.",
      "Kuka julkisuuden henkilö tulee mieleesi?",
      "Nimeä kuuluisa näyttelijä, muusikko, kirjailija tai muu henkilö."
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

  return group.questions.map((question) => ({
    question,
    category: group.category,
    answers
  }));
});

window.GAME_QUESTION_BANK = gameQuestionBank;
window.GAME_ANSWERS_PER_QUESTION = answerCountPerQuestion;
