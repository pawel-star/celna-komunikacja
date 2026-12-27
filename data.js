/* Baza scenariuszy. Każdy wpis: ctx (sytuacja), said (słaba fraza albo słowa drugiej osoby), better (dwie mocniejsze wersje), why (mechanizm). */
const DATA = {
 "flirt": {
  "fraza": [
   {
    "ctx": "Odprowadzasz ją po kolacji. Mówi: „Dzięki za miły wieczór”.",
    "said": "Nie ma za co.",
    "better": [
     "Cała przyjemność po mojej stronie.",
     "Dla takich wieczorów warto wychodzić z domu. Powtórzmy to."
    ],
    "why": "„Nie ma za co” unieważnia to, co dałeś. Odpowiedź, która przyjmuje podziękowanie, zostawia wrażenie, że wieczór miał dla Ciebie wartość."
   },
   {
    "ctx": "Dopasowaliście się w aplikacji i piszesz pierwszą wiadomość.",
    "said": "Pewnie dostajesz setki takich wiadomości, ale spróbuję.",
    "better": [
     "Na trzecim zdjęciu stoisz z deską na plaży. Hel czy coś dalej?",
     "Piszesz, że robisz najlepsze pierogi w mieście. Poproszę o dowody."
    ],
    "why": "Zaczynając od tłumaczenia się, sam ustawiasz się w kolejce. Jedno zdanie o czymś z jej profilu pokazuje, że go przeczytałeś, i daje jej łatwy temat."
   },
   {
    "ctx": "Pisaliście codziennie, a od dwóch dni nie odpowiedziała na Twoją ostatnią wiadomość.",
    "said": "Halo, żyjesz? Chyba Cię zanudziłem.",
    "better": [
     "Minąłem dziś tę piekarnię, o której pisałaś. Miałaś rację co do drożdżówek.",
     "Jeśli tydzień Cię przejechał, to kawa dalej aktualna. A jeśli wolisz na tym skończyć, też w porządku."
    ],
    "why": "Wyrzut zmusza ją do tłumaczenia się, a lekka wiadomość zostawia otwarte drzwi. Pamiętaj jednak, że jedna taka wiadomość wystarczy, bo dalsza cisza też jest odpowiedzią."
   },
   {
    "ctx": "Rano po pierwszej randce piszesz do niej SMS-a.",
    "said": "Mam nadzieję, że Cię wczoraj nie zanudziłem.",
    "better": [
     "Dobrze się wczoraj bawiłem. Do dziś śmieję się z historii o Twoim sąsiedzie.",
     "Wczoraj było mi z Tobą dobrze i chcę to powtórzyć. Jak wygląda Twój przyszły tydzień?"
    ],
    "why": "Takim zdaniem prosisz ją o pocieszenie zamiast powiedzieć, jak Tobie było. Kiedy mówisz wprost, że wieczór Ci się podobał, ona wie, na czym stoi."
   },
   {
    "ctx": "Wchodzisz do baru dziesięć minut po czasie. Ona już siedzi.",
    "said": "Sorry za spóźnienie.",
    "better": [
     "Dzięki, że poczekałaś. Pierwsza kolejka jest moja.",
     "Dziękuję za cierpliwość. Już jestem cały Twój."
    ],
    "why": "Przeprosiny stawiają Cię w roli winnego, podziękowanie docenia ją. Pamiętaj jednak, że przy poważnym spóźnieniu zwykłe „przepraszam” jest na miejscu."
   },
   {
    "ctx": "Pisze Ci wieczorem, że miała fatalny dzień w pracy.",
    "said": "Nie przejmuj się, będzie dobrze.",
    "better": [
     "Brzmi jak dzień do wymazania. Chcesz o tym opowiedzieć, czy wolisz, żebym Cię czymś rozśmieszył?",
     "Współczuję. Co Cię dziś najbardziej wymęczyło?"
    ],
    "why": "„Nie przejmuj się” zamyka temat, zanim ona zdąży cokolwiek powiedzieć. Pytanie pokazuje, że chcesz posłuchać, a nie zbyć sprawę."
   },
   {
    "ctx": "W dniu umówionej randki chcesz potwierdzić spotkanie.",
    "said": "To co, dzisiaj aktualne, czy coś Ci wypadło?",
    "better": [
     "Stolik mam na 19. Do zobaczenia wieczorem.",
     "Cieszę się na dzisiaj. Będę o 19 przy wejściu."
    ],
    "why": "Pytając, czy coś jej wypadło, sam podsuwasz wymówkę i pokazujesz, że spodziewasz się odwołania. Spokojne potwierdzenie mówi, że Ty swoje ustalenia traktujesz poważnie."
   },
   {
    "ctx": "Piszecie od tygodnia i chcesz pierwszy raz porozmawiać z nią przez telefon.",
    "said": "Nie wiem, czy lubisz gadać przez telefon, ale może kiedyś zadzwonię?",
    "better": [
     "Łatwiej mi to opowiedzieć, niż napisać. Zadzwonię o 20, pasuje?",
     "Chciałbym usłyszeć Twój głos. Masz dziś wieczorem dziesięć minut?"
    ],
    "why": "Wątpliwość wypowiedziana na wstępie i „może kiedyś” nie dają jej nic, na co mogłaby odpowiedzieć. Powód i godzina wystarczą, żeby mogła się zgodzić albo zaproponować inną porę."
   },
   {
    "ctx": "Dobrze Wam się rozmawia i chcesz ją zaprosić.",
    "said": "Może kiedyś gdzieś wyjdziemy, jeśli będziesz miała czas?",
    "better": [
     "W czwartek idę na wino na Jeżyce. Chodź ze mną.",
     "Chcę dokończyć tę rozmowę przy kolacji. Sobota Ci pasuje?"
    ],
    "why": "„Może”, „kiedyś” i „gdzieś” zrzucają na nią całą robotę. Konkretny dzień i miejsce pokazują, że wiesz, czego chcesz, a jej łatwiej odpowiedzieć tak albo nie."
   },
   {
    "ctx": "Pisze, że jednak nie da rady w piątek, bo coś jej wypadło.",
    "said": "Spoko, nic się nie stało, jak coś to daj znać.",
    "better": [
     "Szkoda, liczyłem na ten piątek. Wtorek albo środa?",
     "Rozumiem. Zaproponuj dzień, który Ci pasuje, a ja się dopasuję."
    ],
    "why": "„Jak coś to daj znać” brzmi, jakby było Ci wszystko jedno, i zostawia spotkanie w próżni. Pamiętaj jednak, że jeśli odwołuje drugi raz i sama nie proponuje terminu, to grzeczne „nie” i lepiej odpuścić."
   },
   {
    "ctx": "Wesele znajomych. Chcesz poprosić do tańca kobietę, z którą rozmawiałeś przy stole.",
    "said": "Słabo tańczę, ale może byś zatańczyła?",
    "better": [
     "Zatańczysz ze mną?",
     "Chodź, ta piosenka jest za dobra, żeby ją przesiedzieć."
    ],
    "why": "Ostrzeżenie na wstępie każe jej spodziewać się najgorszego, zanim wyjdziecie na parkiet. Krótkie zaproszenie brzmi pewniej niż każde tłumaczenie, a o umiejętnościach i tak przekona się sama."
   },
   {
    "ctx": "Wspólna znajoma przedstawia Was sobie na domówce. Ona podaje rękę i mówi swoje imię.",
    "said": "Miło mi.",
    "better": [
     "Paweł. Marta mówiła, że to Ty wyciągnęłaś ich w zeszłym roku na Rysy. Jak było?",
     "Paweł. Skąd znasz gospodarzy?"
    ],
    "why": "„Miło mi” kończy powitanie i zostawia Was w ciszy. Imię i jedno pytanie od razu dają rozmowie początek."
   },
   {
    "ctx": "Zaczynasz rozmowę w aplikacji albo na imprezie.",
    "said": "Co tam słychać?",
    "better": [
     "Co było najlepszą częścią Twojego tygodnia?",
     "Wyglądasz na kogoś, kto ma dziś dobrą historię do opowiedzenia."
    ],
    "why": "Na „co słychać” da się odpowiedzieć tylko „w porządku”. Pytanie z haczykiem daje jej coś, o czym może opowiedzieć."
   },
   {
    "ctx": "Rozmawiacie od kwadransa na imprezie i nagle zapada cisza.",
    "said": "No i tak… nie wiem, co jeszcze powiedzieć.",
    "better": [
     "Wróćmy do Lizbony. Co Cię tam zatrzymało na całe pół roku?",
     "Zgubiłem wątek, bo się zasłuchałem. Na czym skończyłaś?"
    ],
    "why": "Kiedy nazywasz własną pustkę w głowie, cisza robi się niezręczna dla obojga. Wystarczy wrócić do czegoś, co już powiedziała, bo to pokazuje, że słuchałeś."
   },
   {
    "ctx": "Rozmawiacie chwilę przy barze. Ona uśmiecha się i mówi, że wraca już do znajomych.",
    "said": "A, okej, sorry, że zawracałem Ci głowę.",
    "better": [
     "Jasne. Miło było Cię poznać, baw się dobrze.",
     "Dzięki za rozmowę. Miłego wieczoru."
    ],
    "why": "Przepraszając, umniejszasz rozmowę i zmuszasz ją, żeby Cię pocieszała. Krótkie, pogodne pożegnanie zostawia dobre wrażenie. Pamiętaj jednak, że to grzeczne „nie”, więc nie proś o numer i nie podchodź drugi raz."
   },
   {
    "ctx": "Sobotni targ śniadaniowy. Stoisz obok niej przy stoisku z serami i chcesz zagadać.",
    "said": "Głupie pytanie, ale wiesz może, co tu jest dobre?",
    "better": [
     "Wybierasz jak ktoś, kto wie, co brać. Co polecasz?",
     "Jestem tu pierwszy raz i trochę się gubię. Od którego sera zacząć?"
    ],
    "why": "Nazywając własne pytanie głupim, zachęcasz ją, żeby tak je potraktowała. Zwykłe pytanie zadane bez przepraszania brzmi naturalnie i łatwo na nie odpowiedzieć."
   },
   {
    "ctx": "Powiedziała Ci, że świetnie się z Tobą rozmawia.",
    "said": "Eee, przesadzasz.",
    "better": [
     "Dziękuję, miło to słyszeć.",
     "Dzięki. Przy Tobie to akurat łatwe."
    ],
    "why": "Odbijając komplement, mówisz jej, że źle oceniła. Przyjęcie go jednym zdaniem to najprostszy sygnał pewności siebie."
   },
   {
    "ctx": "Rozmawiacie na imprezie i ona pyta, co lubisz robić po pracy.",
    "said": "A, nic specjalnego, takie tam.",
    "better": [
     "W soboty rano jeżdżę rowerem nad Wartę, zanim miasto wstanie.",
     "Ostatnio uczę się piec chleb. Trzy zakalce za mną, czwarty dobrze rokuje."
    ],
    "why": "„Nic specjalnego” odbiera jej szansę, żeby się czegoś o Tobie dowiedziała. Jeden konkretny obraz, nawet zwyczajny, daje jej o co dopytać."
   },
   {
    "ctx": "Umawiacie się na pierwszą randkę i ona pyta, dokąd pójdziecie.",
    "said": "Mnie obojętnie, wybierz Ty.",
    "better": [
     "Znam małą gruzińską knajpę na Łazarzu. Zarezerwuję stolik na 19.",
     "Mam dwa pomysły: wino na Śródce albo spacer nad Maltą i kawa. Co wolisz?"
    ],
    "why": "„Obojętnie” brzmi jak brak pomysłu i zostawia jej całe planowanie. Gotowa propozycja albo wybór z dwóch pokazuje, że o tym spotkaniu pomyślałeś."
   },
   {
    "ctx": "Pierwsza randka dobiega końca i kelner kładzie rachunek na stole.",
    "said": "To jak robimy, na pół czy jak?",
    "better": [
     "Dzisiaj ja zapraszam.",
     "Kolacja jest moja. Ty wybierasz, dokąd idziemy na deser."
    ],
    "why": "Pytanie zadane nad rachunkiem robi z miłego wieczoru rozliczenie. Pamiętaj jednak, że jeśli ona chce zapłacić za siebie, przyjmij to bez dyskusji."
   },
   {
    "ctx": "Rozmowa się kończy, a Ty chcesz ją jeszcze zobaczyć.",
    "said": "To może się jeszcze kiedyś zgadamy.",
    "better": [
     "Dobrze się z Tobą rozmawia. Daj numer, odezwę się w tygodniu.",
     "Nie chcę, żeby to była nasza ostatnia rozmowa. Jak Cię znajdę?"
    ],
    "why": "Powiedz wprost, o co Ci chodzi, i nazwij następny krok. Ona zdecyduje, a Ty nie zostaniesz z domysłami."
   },
   {
    "ctx": "Na randce opowiadasz dłuższą historię i orientujesz się, że mówisz już od kilku minut.",
    "said": "Przepraszam, zanudzam Cię swoimi historiami.",
    "better": [
     "Dość o mnie. Teraz Ty: jak trafiłaś do Poznania?",
     "Rozgadałem się, bo dobrze mi się przy Tobie mówi. Twoja kolej."
    ],
    "why": "Przepraszając, podpowiadasz jej, że było nudno, i zmuszasz ją do zaprzeczania. Wystarczy oddać jej głos konkretnym pytaniem."
   },
   {
    "ctx": "Koniec drugiej randki. Stoicie pod jej domem i chcesz ją pocałować.",
    "said": "Mogę Cię pocałować, czy to za wcześnie?",
    "better": [
     "Bardzo chcę Cię teraz pocałować.",
     "Mam ochotę Cię pocałować. Mogę?"
    ],
    "why": "Dopisując „czy to za wcześnie”, sam podważasz to, o co pytasz. Powiedz wprost, czego chcesz, i poczekaj na jej reakcję. Pamiętaj jednak, że jeśli się odsuwa albo zmienia temat, to jest odpowiedź i wtedy po prostu ciepło się pożegnaj."
   },
   {
    "ctx": "Na drugiej randce pyta, dlaczego rozpadł się Twój poprzedni związek.",
    "said": "A, długa historia, nie ma o czym gadać.",
    "better": [
     "Byliśmy razem sześć lat i rozeszliśmy się bez wojny. Dziś lepiej wiem, czego szukam.",
     "Opowiem Ci, ale to temat na dłuższy spacer. Dziś wolę słuchać o Tobie."
    ],
    "why": "Zbywając pytanie, sprawiasz wrażenie, że coś ukrywasz. Dwa spokojne zdania albo jasne „opowiem później” pokazują, że masz ten temat poukładany."
   },
   {
    "ctx": "Pyta, czym się zajmujesz.",
    "said": "Jestem konsultantem sprzedaży.",
    "better": [
     "Naprawiam firmom sprzedaż, żeby nie wisiała na jednym człowieku. Brzmi poważnie, ale w praktyce dużo słucham.",
     "Zawodowo zadaję ludziom niewygodne pytania. Prywatnie staram się tego nie robić przed deserem."
    ],
    "why": "Nazwa stanowiska zamyka temat. Jedno zdanie o tym, co robisz naprawdę, plus odrobina dystansu, daje jej punkt zaczepienia."
   },
   {
    "ctx": "Randka trwa w najlepsze i chcesz jej powiedzieć, że dobrze się bawisz.",
    "said": "Fajnie się z Tobą gada.",
    "better": [
     "Od godziny nie spojrzałem na telefon. Rzadko mi się to zdarza.",
     "Lubię patrzeć, jak się zapalasz, kiedy opowiadasz o swojej pracowni."
    ],
    "why": "„Fajnie się gada” słyszał każdy i od każdego. Kiedy mówisz, po czym to poznajesz, ona wie, że mówisz o tym wieczorze i o niej."
   },
   {
    "ctx": "Jesteście razem od kilku lat. Po raz kolejny rzucasz przy kolacji, że przydałby się Wam wyjazd.",
    "said": "Musimy kiedyś gdzieś razem wyjechać.",
    "better": [
     "Chcę Cię zabrać na trzy dni w Karkonosze. Drugi weekend lutego masz wolny?",
     "Wyjedźmy we dwoje jeszcze tej zimy. Dziś wieczorem siadamy i wybieramy termin."
    ],
    "why": "„Musimy kiedyś” to życzenie, po którym nic się nie dzieje. Termin i miejsce zamieniają je w plan, a ona widzi, że naprawdę Ci zależy."
   },
   {
    "ctx": "Wczoraj w kłótni z partnerką powiedziałeś o kilka słów za dużo. Dziś chcesz to naprawić.",
    "said": "Przepraszam, jeśli Cię uraziłem.",
    "better": [
     "Przepraszam za to, co powiedziałem o Twojej mamie. To było niesprawiedliwe.",
     "Podniosłem wczoraj głos i to był mój błąd. Chcę usłyszeć, jak Ty to widzisz."
    ],
    "why": "Słowo „jeśli” sugeruje, że problemem jest jej wrażliwość, a nie Twoje słowa. Przeprosiny działają dopiero wtedy, gdy nazywasz, za co dokładnie przepraszasz."
   },
   {
    "ctx": "Chcesz podejść, ale zaczynasz od usprawiedliwienia.",
    "said": "Nie chcę przeszkadzać, ale…",
    "better": [
     "Cześć, jestem Paweł. Zauważyłem Cię od wejścia i wolałem podejść, niż się zastanawiać.",
     "Cześć. Mam do Ciebie jedno pytanie i potem oddaję Cię koleżankom."
    ],
    "why": "Zaczynając od „nie chcę przeszkadzać”, sam mówisz, że przeszkadzasz. Przedstaw się i powiedz, po co podszedłeś."
   },
   {
    "ctx": "Wracasz do domu po ciężkim dniu, jesteś milczący, a partnerka pyta, czy wszystko w porządku.",
    "said": "Nic, wszystko okej.",
    "better": [
     "Mam za sobą słaby dzień i jestem rozdrażniony. To nie ma nic wspólnego z Tobą.",
     "Gryzie mnie rozmowa z klientem. Daj mi pół godziny, potem Ci opowiem."
    ],
    "why": "Ona widzi, że coś jest nie tak, więc „nic” zostawia ją z domysłami, często na własny temat. Jedno zdanie prawdy i informacja, czego teraz potrzebujesz, uspokajają bardziej niż zapewnienia."
   },
   {
    "ctx": "Chcesz spędzić piątkowy wieczór z kolegami i mówisz o tym partnerce.",
    "said": "Nie obraź się, ale chyba pójdę w piątek z chłopakami, jeśli nie masz nic przeciwko.",
    "better": [
     "W piątek idę z chłopakami na mecz. Sobota jest cała nasza i mam już na nią pomysł.",
     "W piątek wychodzę z chłopakami. Mamy na ten dzień coś wspólnego, o czym zapomniałem?"
    ],
    "why": "„Nie obraź się” zapowiada coś złego, a „chyba” i „jeśli” brzmią jak prośba o pozwolenie. Powiedz spokojnie, co planujesz, i pokaż, że pamiętasz też o czasie dla Was."
   },
   {
    "ctx": "Partnerka wychodzi z sypialni ubrana na wieczorne wyjście i pyta, jak wygląda.",
    "said": "No dobrze, dobrze, chodźmy już.",
    "better": [
     "Zatrzymaj się na chwilę. Chcę się napatrzeć, zanim wyjdziemy.",
     "W tej zielonej sukience wyglądasz pięknie. Będę dziś chodził dumny jak paw."
    ],
    "why": "Rzucone w biegu „dobrze” mówi jej, że nawet nie spojrzałeś. Pięć sekund uwagi i jedno zdanie znaczą po latach więcej niż na początku."
   },
   {
    "ctx": "Od kilku tygodni mijacie się z partnerką w biegu i zaczyna Ci to doskwierać.",
    "said": "Ty nigdy nie masz dla mnie czasu.",
    "better": [
     "Brakuje mi Ciebie w tygodniu. Ustalmy jeden wieczór tylko dla nas, bez telefonów.",
     "Chcę mieć z Tobą więcej czasu. Co możemy w tym miesiącu zdjąć z kalendarza?"
    ],
    "why": "„Nigdy” to zarzut i ona zacznie się bronić, zamiast Cię usłyszeć. Kiedy mówisz, czego Ci brakuje, i od razu coś proponujesz, rozmawiacie o tym, jak to zmienić."
   }
  ],
  "konkret": [
   {
    "ctx": "Ma nietypowe, wyraźnie nie sieciówkowe kolczyki.",
    "said": "Ładnie wyglądasz.",
    "better": [
     "Te kolczyki wyglądają, jakby miały historię. Skąd są?",
     "Mało kto dobiera biżuterię tak, że widać w tym charakter."
    ],
    "why": "„Ładnie wyglądasz” słyszała sto razy. Szczegół, który wybrała sama, mówi jej, że naprawdę patrzysz."
   },
   {
    "ctx": "Aplikacja randkowa. Zamiast listy przymiotników ma w opisie jedno zdanie: „Nie umiem w small talk, umiem w długie śniadania”.",
    "said": "Fajny opis.",
    "better": [
     "„Umiem w długie śniadania” to najlepsze zdanie, jakie dziś przeczytałem. Co musi być na stole, żeby takie śniadanie się liczyło?",
     "Po jednym zdaniu w opisie wiem o Tobie więcej niż po dziesięciu zdjęciach. Ktoś tu umie pisać krótko."
    ],
    "why": "Cytujesz jej słowa, więc widać, że przeczytałeś profil do końca. Pytanie o szczegół daje jej łatwy początek odpowiedzi."
   },
   {
    "ctx": "Aplikacja randkowa. Na jednym zdjęciu siedzi przy kole garncarskim, na innym trzyma krzywy, ręcznie robiony kubek.",
    "said": "Widzę, że masz ciekawe hobby.",
    "better": [
     "Ten kubek na drugim zdjęciu jest Twojej roboty? Ile poszło do kosza, zanim wyszedł ten?",
     "Lepisz z gliny, czyli masz cierpliwość do rzeczy, co nie wychodzą od razu. Od czego się to zaczęło?"
    ],
    "why": "„Ciekawe hobby” pasuje do każdego profilu. Pytanie o nieudane kubki pokazuje, że rozumiesz, ile za tym stoi prób."
   },
   {
    "ctx": "Piszecie od kilku dni. Na Twoje pytanie o przeprowadzkę do Gdańska odpowiedziała długą, przemyślaną wiadomością.",
    "said": "Fajnie się z Tobą pisze.",
    "better": [
     "Odpowiedziałaś mi trzema akapitami zamiast „haha”. Doceniam, bo rzadko się to zdarza.",
     "Po tej historii z Gdańskiem mam jeszcze trzy pytania i wolę je zadać przy kawie. Masz czas w czwartek po pracy?"
    ],
    "why": "Nazywasz wysiłek, jaki włożyła w odpowiedź, zamiast oceniać rozmowę ogólnie. Druga wersja zamienia zainteresowanie w konkretną propozycję."
   },
   {
    "ctx": "Opowiada o swojej pracy i wyraźnie się ożywia.",
    "said": "Fajną masz pracę.",
    "better": [
     "Zmienia Ci się głos, kiedy o tym mówisz. Widać, że to lubisz.",
     "Mówisz o tym tak, że mam ochotę zmienić zawód."
    ],
    "why": "Doceniasz ją, a nie stanowisko. Obserwacja zachowania jest trudna do podrobienia, więc brzmi szczerze."
   },
   {
    "ctx": "Aplikacja randkowa. W opisie wymienia ulubione książki, a na końcu dopisała jedną, której nie skończyła i się tego nie wstydzi.",
    "said": "Też lubię czytać.",
    "better": [
     "Pierwszy raz widzę profil, gdzie ktoś przyznaje się do porzuconej książki. Rzuciłaś ją z ulgą czy z wyrzutami sumienia?",
     "Reportaż obok kryminału, czyli czytasz to, co Cię ciekawi, a nie to, co wypada. Co Cię ostatnio trzymało do rana?"
    ],
    "why": "„Też lubię” mówi o Tobie, a nie o niej. Zauważony szczegół pokazuje, co Ci się spodobało w jej sposobie myślenia."
   },
   {
    "ctx": "Po kilku dniach pisania dostajesz wiadomość: „Dzięki za rozmowę, ale nie czuję, żeby to było to”.",
    "said": "Szkoda, wydawałaś się naprawdę fajna.",
    "better": [
     "Dzięki, że napisałaś wprost, zamiast zniknąć. Powodzenia.",
     "Doceniam jasną odpowiedź, mało kto ją daje. Wszystkiego dobrego."
    ],
    "why": "Jedyna rzecz, jaką warto tu docenić, to jej uczciwość, i na tym rozmowa się kończy. Ogólny komplement na pożegnanie brzmi jak wyrzut albo próba zmiany jej zdania. Pamiętaj jednak, że po takiej wiadomości nie dopytujesz o powody i nie piszesz drugi raz."
   },
   {
    "ctx": "Aplikacja randkowa. Zamiast odpisać tekstem, nagrała Ci krótką wiadomość głosową.",
    "said": "Masz ładny głos.",
    "better": [
     "Nagrałaś się, zamiast pisać, i już wiem, że śmiejesz się w połowie zdania. Dużo lepsze niż emotki.",
     "Po tej głosówce rozmowa zrobiła się prawdziwsza. Odważny ruch, odwdzięczę się tym samym."
    ],
    "why": "Głos dostała, decyzję o nagraniu podjęła sama. Chwalisz jej ruch i efekt, jaki wywołał, więc łatwiej jej zrobić następny."
   },
   {
    "ctx": "Śmieje się głośno, bez krępowania się.",
    "said": "Masz ładny uśmiech.",
    "better": [
     "Śmiejesz się tak, że stolik obok też się uśmiecha.",
     "Lubię, że śmiejesz się całą sobą, a nie pół gębkiem."
    ],
    "why": "Komplement o tym, jak coś robi, jest mocniejszy niż o tym, jak wygląda. Wygląd dostała, sposób bycia jest jej."
   },
   {
    "ctx": "Bar. Stoi obok Ciebie i wypytuje barmana o gin tak, że widać, że się zna.",
    "said": "Widzę, że znasz się na drinkach.",
    "better": [
     "Zadałaś barmanowi takie pytanie, że aż się wyprostował. Co mi polecisz, skoro wiesz, co tu jest dobre?",
     "Zamawiasz bez patrzenia w kartę. Lubię ludzi, co wiedzą, czego chcą, nawet jeśli chodzi tylko o drinka."
    ],
    "why": "Opisujesz to, co widziałeś, więc nie brzmi to jak zagajenie z zapasu. Prośba o polecenie daje jej rolę eksperta i powód, żeby odpowiedzieć."
   },
   {
    "ctx": "Domówka. W kuchni opowiada historię o promie i zepsutym samochodzie, a wszyscy przestali rozmawiać i słuchają.",
    "said": "Fajnie opowiadasz.",
    "better": [
     "Zrobiłaś pauzę dokładnie przed puentą i cała kuchnia czekała. Tego się nie da nauczyć z książki.",
     "Przyszedłem tu po lód i zostałem na dwadzieścia minut przez Twoją historię. Co się w końcu stało z tym samochodem?"
    ],
    "why": "Pokazujesz, co konkretnie zrobiła dobrze i jak to zadziałało na ludzi. Pytanie o dalszy ciąg jest naturalnym powodem, żeby rozmawiać dalej we dwoje."
   },
   {
    "ctx": "Spotkanie autorskie w księgarni. Powiedziała autorowi, że się z nim nie zgadza, spokojnie i z argumentem. Potem stoicie obok siebie przy stoliku z książkami.",
    "said": "Dobre pytanie zadałaś.",
    "better": [
     "Powiedziałaś mu, że się nie zgadzasz, i zrobiłaś to tak, że się uśmiechnął. Rzadko widzę, żeby ktoś to umiał.",
     "Pół sali myślało to samo, a odezwałaś się Ty. Jestem Paweł, chętnie posłucham reszty tego argumentu."
    ],
    "why": "Doceniasz odwagę i sposób, a nie samo pytanie. To komplement dla jej myślenia, więc dalsza rozmowa od razu ma temat."
   },
   {
    "ctx": "To ona wybrała miejsce na spotkanie i jest naprawdę dobre.",
    "said": "Fajne miejsce.",
    "better": [
     "Dobrze wybierasz. Sam bym tu nie trafił, a już wiem, że wrócę.",
     "Po tym miejscu widzę, że masz gust. Następnym razem też Ty wybierasz."
    ],
    "why": "Chwalisz jej decyzję, czyli coś, na co miała wpływ. Przy okazji zapowiadasz następny raz."
   },
   {
    "ctx": "Wesele znajomych. Wyciągnęła na parkiet starszego wujka, a potem pół stołu, i tańczy bez oglądania się na innych.",
    "said": "Świetnie tańczysz.",
    "better": [
     "Wyciągnęłaś na parkiet wujka, a on siedział przy stole cały wieczór. Przy Tobie ludziom się chce.",
     "Widać, że tańczysz dla siebie, a nie dla sali. Mogę dołączyć na jeden kawałek?"
    ],
    "why": "Technikę tańca ocenia się jak na konkursie, a Ty mówisz o tym, co jej obecność robi z ludźmi. Druga wersja kończy się prostym pytaniem, na które łatwo odpowiedzieć „tak” albo „nie”."
   },
   {
    "ctx": "Pub. Kelner wylał jej pół piwa na stół i zaczął nerwowo przepraszać, a ona go uspokoiła i sama sięgnęła po serwetki.",
    "said": "Miła jesteś.",
    "better": [
     "Kelner wylał Ci piwo na stół, a Ty jeszcze jego uspokajałaś. Dużo to mówi o człowieku.",
     "Widziałem, jak zareagowałaś na tę wpadkę. Większość przewróciłaby oczami, a Ty mu uratowałaś wieczór."
    ],
    "why": "„Miła” to etykieta bez pokrycia, bo jej nie znasz. Opisana scena jest dowodem, że mówisz o niej, a nie o każdej kobiecie w tym pubie."
   },
   {
    "ctx": "Pub quiz. Zagadałeś do kapitanki drużyny przy sąsiednim stoliku. Odpowiedziała uprzejmie jednym zdaniem i odwróciła się do znajomych.",
    "said": "Naprawdę robisz wrażenie, wiesz?",
    "better": [
     "To pytanie o stolice wzięłaś w trzy sekundy, szacunek. Nie przeszkadzam, miłej gry.",
     "Dobrze się Was słuchało przez cały quiz. Powodzenia w finale."
    ],
    "why": "Krótka odpowiedź i powrót do znajomych to grzeczne „nie”. Konkretny komplement bez żadnej prośby zostawia dobre wrażenie, a dokładany ogólnik byłby już naciskiem. Pamiętaj jednak, że po takim zdaniu wracasz do swojego stolika i nie próbujesz drugi raz."
   },
   {
    "ctx": "Zadała Ci pytanie, nad którym musiałeś się chwilę zastanowić.",
    "said": "Jesteś mądra.",
    "better": [
     "O to zapytała mnie dotąd jedna osoba i myślałem nad tym tydzień.",
     "Lubię, że nie zadajesz pytań z listy. Daj mi sekundę, bo to dobre."
    ],
    "why": "Etykieta „mądra” jest oceną z góry. Pokazanie, jaki efekt wywołało jej pytanie, jest dowodem."
   },
   {
    "ctx": "Pierwsza randka, szary listopad. Przyszła w intensywnie żółtym płaszczu.",
    "said": "Ładnie się ubrałaś.",
    "better": [
     "Żółty płaszcz w listopadzie. Poznałem Cię z drugiego końca ulicy i od razu poprawił mi się humor.",
     "Lubię, że wybrałaś ten kolor, kiedy całe miasto chodzi na szaro. To odwaga czy przekora?"
    ],
    "why": "Mówisz o jej wyborze i o tym, co z Tobą zrobił, a nie oceniasz wyglądu. Kolor wybrała sama, więc komplement trafia w jej gust i charakter."
   },
   {
    "ctx": "Randka. Wraca do tematu Twojego brata, o którym wspomniałeś jednym zdaniem w wiadomości dwa tygodnie temu.",
    "said": "Dobrze się z Tobą rozmawia.",
    "better": [
     "Pamiętasz, że wspomniałem o bracie dwa tygodnie temu, w jednej wiadomości. Mało kto tak słucha.",
     "Wracasz do rzeczy, o których sam zapomniałem, że Ci mówiłem. Czuję się przy Tobie wysłuchany, a to rzadkie."
    ],
    "why": "Uważne słuchanie to wysiłek i mało kto go zauważa. Kiedy nazwiesz dokładnie, co zapamiętała, wie, że Ty też słuchasz."
   },
   {
    "ctx": "Randka. Powiedziała wprost, że Twój ulubiony film jest nudny, i podała dwa powody.",
    "said": "Masz charakter.",
    "better": [
     "Powiedziałaś, że mój ulubiony film jest nudny, i nawet nie mrugnęłaś. Wolę to niż grzeczne potakiwanie.",
     "Podoba mi się, że się ze mną nie zgadzasz i umiesz powiedzieć dlaczego. Prawie mnie przekonałaś, mów dalej."
    ],
    "why": "Pokazujesz, że jej własne zdanie Cię przyciąga, a nie uraża. Dzięki temu na kolejnych spotkaniach nie musi niczego wygładzać."
   },
   {
    "ctx": "W aplikacji randkowej ma zdjęcie z grani w Tatrach.",
    "said": "Hej, ładne zdjęcia.",
    "better": [
     "Trzecie zdjęcie to Orla Perć, dobrze widzę? Wyglądasz tam na kogoś, kto nie zawraca w połowie.",
     "To zdjęcie z gór wygląda na koniec długiego dnia. Warto było?"
    ],
    "why": "Pierwsza wiadomość ma pokazać, że obejrzałeś profil, a nie rozesłałeś to samo do dwudziestu osób."
   },
   {
    "ctx": "Druga randka na ściance wspinaczkowej. Ona wspina się od lat, Ty jesteś pierwszy raz i trzeci raz pytasz o to samo.",
    "said": "Dobra jesteś w tym.",
    "better": [
     "Wytłumaczyłaś mi ten chwyt trzy razy i ani razu nie westchnęłaś. Masz cierpliwość dobrego trenera.",
     "Zanim ruszysz, oglądasz całą drogę od dołu do góry. Zgaduję, że poza ścianą robisz tak samo?"
    ],
    "why": "Że dobrze się wspina, wie od lat. Nowe jest to, co zauważyłeś w jej sposobie działania, a pytanie przenosi rozmowę ze sportu na nią samą."
   },
   {
    "ctx": "Randka. Opowiada, że rok temu odeszła z etatu w korporacji i otworzyła własną pracownię.",
    "said": "Odważna jesteś.",
    "better": [
     "Zostawiłaś pewną pensję i mówisz o tym bez dramatyzowania. Co było najtrudniejsze w pierwszym miesiącu?",
     "Większość ludzi o takim ruchu gada latami. Ty go zrobiłaś i to mi imponuje bardziej niż sam pomysł."
    ],
    "why": "„Odważna” zamyka temat jednym słowem. Pytanie o najtrudniejszy moment pokazuje, że interesuje Cię jej droga, a nie tylko efektowna historia."
   },
   {
    "ctx": "Wieczór po udanej randce. Piszesz do niej pierwszą wiadomość.",
    "said": "Było bardzo miło.",
    "better": [
     "Dalej myślę o Twojej teorii, że ludzi poznaje się po tym, jak traktują psy. Sprawdziłem na sąsiedzie, działa.",
     "Najlepszy moment wieczoru: kiedy zaczęłaś rysować mi mapę Lizbony na serwetce. Chcę zobaczyć ciąg dalszy, pasuje Ci sobota?"
    ],
    "why": "„Było miło” pisze się też po nudnym spotkaniu. Konkretny moment mówi jej, co z wieczoru zostało Ci w głowie, a druga wersja od razu proponuje następny krok."
   },
   {
    "ctx": "Ugotowała kolację i widać, że się przyłożyła.",
    "said": "Bardzo dobre.",
    "better": [
     "Ten sos jest zrobiony od zera, prawda? Czuć, że ktoś nad nim stał.",
     "Zjadłbym to w dobrej restauracji i nie mrugnął przy rachunku."
    ],
    "why": "Nazwij to, w co włożyła wysiłek. Ogólna pochwała brzmi jak grzeczność, konkretna jak uwaga."
   },
   {
    "ctx": "Randka. Wspomina mimochodem, że w zeszły weekend pojechała trzysta kilometrów, żeby pomóc przyjaciółce w przeprowadzce.",
    "said": "Dobra z Ciebie przyjaciółka.",
    "better": [
     "Pojechałaś trzysta kilometrów, żeby nosić komuś kartony. Twoi znajomi mają szczęście i chyba o tym wiedzą.",
     "Opowiadasz o tym i ani razu nie padło „musiałam”. Po tym poznaję ludzi, na których można polegać."
    ],
    "why": "Powtarzasz jej fakt i wyciągasz z niego wniosek o niej. Taki komplement trudno zbyć, bo opiera się na tym, co sama przed chwilą powiedziała."
   },
   {
    "ctx": "Stały związek. Partnerka wraca z pracy po ważnej prezentacji, nad którą siedziała trzy wieczory, i mówi, że poszło dobrze.",
    "said": "Brawo, jestem z Ciebie dumny.",
    "better": [
     "Siedziałaś nad tym trzy wieczory i się opłaciło. Opowiedz mi moment, kiedy wiedziałaś, że ich masz.",
     "Najbardziej podoba mi się, że nie odpuściłaś slajdu z liczbami, chociaż wszyscy radzili go wyciąć."
    ],
    "why": "„Jestem dumny” jest o Tobie, a ona chce opowiedzieć o sobie. Kiedy przywołujesz jej wysiłek i decyzję, widzi, że śledziłeś całą drogę, a nie tylko wynik."
   },
   {
    "ctx": "Stały związek. Partnerka sama zaplanowała Wasz wyjazd: nocleg, prom, trasę.",
    "said": "Dzięki, że to ogarnęłaś.",
    "better": [
     "Znalazłaś nocleg, sprawdziłaś prom i jeszcze pamiętałaś o moim uczuleniu na orzechy. Ja bym na to potrzebował tygodnia.",
     "Dzięki Tobie w piątek po prostu wsiadam do auta i jadę. Wiem, ile za tym stoi telefonów."
    ],
    "why": "„Ogarnęłaś” chowa całą robotę w jednym słowie. Wymienione szczegóły pokazują, że widzisz pracę, a nie tylko gotowy plan."
   },
   {
    "ctx": "Stały związek. Partnerka wraca od fryzjera z krótkim cięciem, o którym mówiła od pół roku.",
    "said": "Ładnie Ci w tych włosach.",
    "better": [
     "Mówiłaś o tym od pół roku i wreszcie to zrobiłaś. Pasuje Ci, a najbardziej to, że się zdecydowałaś.",
     "Odważne cięcie. Widać Ci teraz całą twarz i wyglądasz na kogoś, kto dokładnie wie, czego chce."
    ],
    "why": "Przy dużej zmianie czeka na coś więcej niż grzeczne „ładnie”. Kiedy chwalisz decyzję, pokazujesz, że pamiętasz, ile się nad nią zastanawiała."
   },
   {
    "ctx": "Stały związek, dzień po kłótni. Wczoraj to ona pierwsza zaproponowała spokojną rozmowę, chociaż wina była po Twojej stronie.",
    "said": "Dobrze, że się pogodziliśmy.",
    "better": [
     "Wczoraj pierwsza powiedziałaś „pogadajmy”, chociaż to ja zawaliłem. Doceniam, bo wiem, że łatwiej było się obrazić.",
     "Podoba mi się, jak się kłócisz: mówisz, o co Ci chodzi, i nie wyciągasz spraw sprzed roku. Uczę się tego od Ciebie."
    ],
    "why": "Zgodę zrobiła ona, a ogólne zdanie rozmywa jej zasługę. Nazwany gest sprawia, że następnym razem łatwiej będzie zrobić go każdemu z Was. Pamiętaj jednak, że komplement nie zastępuje przeprosin, jeśli jeszcze ich nie usłyszała."
   },
   {
    "ctx": "Stały związek. Wracacie z obiadu u Twojej mamy, a ona trzeci raz opowiadała partnerce tę samą historię z sanatorium.",
    "said": "Dzięki, że byłaś miła dla mojej mamy.",
    "better": [
     "Mama trzeci raz opowiadała Ci o sanatorium, a Ty dopytywałaś, jakbyś słyszała pierwszy. Widziałem to i bardzo to doceniam.",
     "Pomogłaś jej w kuchni tak, żeby nie poczuła, że sobie nie radzi. To było bardzo delikatne."
    ],
    "why": "„Byłaś miła” brzmi, jakby zdała egzamin z zachowania. Opis tego, co zrobiła, pokazuje, że widziałeś jej takt, a nie tylko brak zgrzytów."
   },
   {
    "ctx": "Stały związek. Partnerka od pół roku uczy się włoskiego, a wczoraj w restauracji zamówiła po włosku całą kolację.",
    "said": "Fajnie, że Ci się chce.",
    "better": [
     "Zamówiłaś wczoraj całą kolację po włosku i kelner nie przeszedł na angielski. Pół roku temu znałaś tylko „ciao”.",
     "Co wieczór dwadzieścia minut z tym włoskim, nawet po ciężkim dniu. Imponuje mi to bardziej, niż Ci mówię."
    ],
    "why": "Zestawienie punktu startu z wczorajszą kolacją pokazuje jej postęp, a sama może go nie widzieć. Doceniasz systematyczność, a nie talent."
   },
   {
    "ctx": "Stały związek. Wczoraj wróciłeś wykończony po trudnym dniu, a ona o nic nie pytała, zrobiła herbatę i dała Ci godzinę spokoju.",
    "said": "Jesteś kochana.",
    "better": [
     "Zobaczyłaś, w jakim stanie wróciłem, i o nic nie pytałaś, tylko zrobiłaś herbatę. Dokładnie tego potrzebowałem.",
     "Skąd wiedziałaś, że wczoraj lepiej nie pytać o to spotkanie? Dobrze mieć obok kogoś, kto mnie tak czyta."
    ],
    "why": "Czułe słowo jest miłe, ale nie mówi, za co dziękujesz. Kiedy nazwiesz, co zrobiła i co Ci to dało, wie, że jej uważność nie przeszła bez echa."
   }
  ],
  "riposta": [
   {
    "ctx": "Siedzisz przy barze z kartą w ręku. Kobieta obok zagaduje z uśmiechem.",
    "said": "Wyglądasz, jakbyś miał zaraz zamówić coś, czego pożałujesz.",
    "better": [
     "Serio? To co byś poleciła?",
     "Zdecydowanie. Uratuj mnie, co bierzesz?"
    ],
    "why": "Przyjmujesz zaczepkę bez tłumaczenia się i oddajesz jej prowadzenie pytaniem. Tak zaczyna się rozmowa z filmu."
   },
   {
    "ctx": "Piszecie w aplikacji od dwóch dni. Zaproponowałeś kawę.",
    "said": "Wolę najpierw trochę dłużej popisać.",
    "better": [
     "Jasne, piszmy. To wracam do pytania, na które nie odpowiedziałaś: skąd ten rower na trzecim zdjęciu?",
     "W porządku, nie ma pośpiechu. Powiedz, gdy będziesz miała ochotę na kawę, zaproszenie jest aktualne."
    ],
    "why": "Przyjmujesz jej tempo bez urazy i bez targowania się o termin. Rozmowa toczy się dalej, a propozycja zostaje na stole, więc nie musisz jej powtarzać co dwa dni."
   },
   {
    "ctx": "Masz parę w aplikacji. Ona zaczyna od zaczepki.",
    "said": "Twój profil niewiele o Tobie mówi.",
    "better": [
     "Fakt, pisałem go w pięć minut. Co chciałabyś wiedzieć najpierw?",
     "Zgadza się, resztę wolę opowiadać niż opisywać. Zadaj jedno pytanie, odpowiem bez wykrętów."
    ],
    "why": "Zgadzasz się z uwagą, zamiast bronić profilu, i od razu dajesz jej łatwy ruch. Tłumaczenie się brzmiałoby jak przeprosiny za siebie."
   },
   {
    "ctx": "Pisaliście przez tydzień. Zapytałeś o spotkanie, odpowiedź przyszła wieczorem.",
    "said": "Wiesz co, poznałam kogoś i chcę dać temu szansę.",
    "better": [
     "Dzięki, że dałaś znać, mało kto to robi. Powodzenia.",
     "To dobra wiadomość dla Ciebie. Trzymam kciuki i nie zawracam już głowy."
    ],
    "why": "To jasne „nie” podane uczciwie. Dziękujesz, życzysz dobrze i kończysz, bez pytań o tego drugiego i bez „gdyby coś się zmieniło”."
   },
   {
    "ctx": "Rozmawiacie od kilku minut i dobrze się bawicie.",
    "said": "Jesteś dość pewny siebie jak na kogoś, kto nawet nie zna mojego imienia.",
    "better": [
     "To naprawmy to. Paweł.",
     "Słuszna uwaga. Paweł. A Ty jesteś?"
    ],
    "why": "Zgadzasz się i od razu robisz następny krok. Żadnej obrony, żadnego popisu."
   },
   {
    "ctx": "Odpisała po czterech dniach ciszy.",
    "said": "Sorki, że dopiero teraz, miałam szalony tydzień.",
    "better": [
     "Nic się nie stało. Już po wszystkim, czy jeszcze trwa?",
     "Spokojnie. Opowiesz przy kawie, co było w nim najbardziej szalone? Pasuje mi czwartek albo sobota."
    ],
    "why": "Nie wypominasz ciszy i nie udajesz, że jej nie było. Pytasz o nią albo od razu podajesz dwa terminy, żeby rozmowa nie utknęła znowu na pisaniu."
   },
   {
    "ctx": "Trzecia wiadomość w aplikacji. Pyta wprost.",
    "said": "Czego Ty tu właściwie szukasz?",
    "better": [
     "Związku, ale bez pośpiechu. Najpierw chcę sprawdzić, czy dobrze nam się rozmawia. A Ty?",
     "Kogoś, z kim po godzinie rozmowy chce się zamówić drugą kawę. Na dłużej, nie na chwilę. A Ty czego szukasz?"
    ],
    "why": "Na proste pytanie odpowiadasz prosto, bo „zobaczymy, co życie przyniesie” brzmi jak unik. Oddajesz pytanie, żeby to była rozmowa, a nie przesłuchanie."
   },
   {
    "ctx": "Zaproponowałeś spotkanie w sobotę. Odpowiedziała jednym zdaniem, bez innego terminu.",
    "said": "W ten weekend nie dam rady.",
    "better": [
     "Jasne. Jeśli masz ochotę w innym terminie, podaj dzień, dopasuję się.",
     "Rozumiem. Odezwij się, gdy będziesz miała wolny wieczór, chętnie się spotkam."
    ],
    "why": "Odmowa bez kontrpropozycji to często miękkie „nie”. Zostawiasz jedną otwartą furtkę i czekasz na jej ruch. Pamiętaj jednak, że trzy kolejne daty wysłane z rzędu zamieniają zaproszenie w nacisk."
   },
   {
    "ctx": "Powiedziałeś jej komplement.",
    "said": "Pewnie mówisz to każdej.",
    "better": [
     "Każdej, która zamawia negroni i czyta kartę od końca. Czyli na razie jednej.",
     "Gdybym mówił to każdej, miałbym lepiej przećwiczone."
    ],
    "why": "To test, czy się spłoszysz. Odpowiedz lekko i wróć do konkretu, który dotyczy tylko jej."
   },
   {
    "ctx": "Piszecie wieczorem, rozmowa idzie dobrze.",
    "said": "Opowiedz mi o sobie coś, czego nie ma w profilu.",
    "better": [
     "Robię żurek na własnym zakwasie i przegrywam w każdą planszówkę. Twoja kolej.",
     "Pojechałem kiedyś przez pół Polski na koncert i pomyliłem daty. Teraz Ty, tylko coś równie kompromitującego."
    ],
    "why": "Jeden konkretny szczegół mówi o Tobie więcej niż życiorys w trzech akapitach. Podaj prawdziwy, najlepiej trochę śmieszny, i oddaj jej kolejkę."
   },
   {
    "ctx": "Wesele znajomych. Posadzono Was obok siebie, ona odzywa się pierwsza.",
    "said": "Niech zgadnę, Ty też nikogo tu nie znasz?",
    "better": [
     "Znam pana młodego i od minuty Ciebie. Paweł.",
     "Zgadłaś. To trzymajmy się razem, przynajmniej do tortu."
    ],
    "why": "Sama otworzyła rozmowę, więc wystarczy ją przyjąć i dodać jeden krok: imię albo wspólny plan na najbliższą godzinę."
   },
   {
    "ctx": "Parapetówka u znajomych. Zaprosiłeś ją do tańca.",
    "said": "Nie tańczę.",
    "better": [
     "W porządku, nie namawiam. Mogę się dosiąść na jedną piosenkę?",
     "Jasne. To miłego wieczoru."
    ],
    "why": "Odmówiła tańca i tę odmowę przyjmujesz od razu, bez „no chodź, tylko jeden”. Pytanie o dosiadanie się daje jej drugi, łatwy wybór. Pamiętaj jednak, że jeśli odpowie krótko albo odwróci wzrok, pasuje już tylko druga wersja."
   },
   {
    "ctx": "Zapytałeś, co poleca.",
    "said": "Zależy. Na ile kłopotów masz dziś ochotę?",
    "better": [
     "Zaskocz mnie.",
     "Na tyle, żeby było co wspominać. Wybieraj."
    ],
    "why": "Krótka odpowiedź pokazuje, że nie musisz niczego udowadniać. Im mniej słów, tym więcej pewności."
   },
   {
    "ctx": "Bar, rozmawiacie od kilku minut. Zapytałeś, czy da się zaprosić na kawę.",
    "said": "Mam chłopaka.",
    "better": [
     "To ma szczęście. Miłego wieczoru.",
     "Jasne, dzięki, że mówisz. Dobrej zabawy."
    ],
    "why": "Nie sprawdzasz, czy to prawda, i nie pytasz, czy to coś poważnego. Krótkie, życzliwe zakończenie to jedyna odpowiedź, po której oboje czujecie się dobrze."
   },
   {
    "ctx": "Wernisaż. Zagadnąłeś ją o obraz, przed którym stała.",
    "said": "Ty tak zawsze zagadujesz obce kobiety?",
    "better": [
     "Rzadko. Dziś zrobiłem wyjątek, bo stoisz przed tym obrazem dłużej niż cała reszta sali razem.",
     "Nie. Zwykle stoję z boku i potem żałuję przez tydzień, więc dziś wolałem spróbować."
    ],
    "why": "Pyta, czy to rutyna, czy chodzi o nią. Pierwsza wersja odpowiada obserwacją, druga szczerością. Obie działają, bo niczego nie udajesz."
   },
   {
    "ctx": "Impreza u znajomych. Stoicie w kuchni z kieliszkami.",
    "said": "A Ty czym się zajmujesz?",
    "better": [
     "Jeżdżę po firmach i sprawdzam, czemu sprzedaż wisi na jednym człowieku. Brzmi nudno, a bywa jak kryminał. A Ty?",
     "Pomagam firmom poukładać sprzedaż. Ale dziś mam wolne, więc powiedz lepiej, skąd znasz gospodarzy."
    ],
    "why": "Nazwa stanowiska zamyka temat, a obrazek go otwiera. Jedno zdanie o pracy wystarczy, potem oddajesz głos, bo impreza to nie prezentacja."
   },
   {
    "ctx": "Poprosiłeś o numer.",
    "said": "Nie daję numeru nieznajomym.",
    "better": [
     "Rozsądnie. To zostawię Ci swój, a Ty zdecydujesz.",
     "Szanuję to. W takim razie mam jeszcze dziesięć minut, żeby przestać być nieznajomym."
    ],
    "why": "Nie naciskasz i nie obrażasz się. Zostawiasz jej wybór, a to działa lepiej niż każda sztuczka."
   },
   {
    "ctx": "Bar. Zaproponowałeś, że postawisz jej drinka.",
    "said": "Stawiasz mi drinka, żeby mnie poderwać?",
    "better": [
     "Trochę tak. Ale drink do niczego Cię nie zobowiązuje, najwyżej do powiedzenia, czy dobry.",
     "Stawiam, bo dobrze się rozmawia. Jeśli wolisz, każde płaci za siebie i gadamy dalej."
    ],
    "why": "Nazwała rzecz po imieniu, więc wykręcanie się wypadłoby gorzej niż prawda. Przyznajesz się do zainteresowania i od razu zdejmujesz z niej jakiekolwiek zobowiązanie."
   },
   {
    "ctx": "Pierwsza randka, siedzicie od kwadransa.",
    "said": "Szczerze mówiąc, prawie odwołałam.",
    "better": [
     "Cieszę się, że jednak przyszłaś. Co przeważyło?",
     "Ja też miałem chwilę zawahania przed wejściem. Skoro już oboje jesteśmy, zamówmy coś dobrego."
    ],
    "why": "Powiedziała coś szczerego, więc nie obracaj tego w żart o sobie ani w pretensję. Zaciekawienie albo własna szczerość pokazują, że przy Tobie można mówić wprost."
   },
   {
    "ctx": "Pierwsza randka. Pyta z ciekawością, bez złośliwości.",
    "said": "Dlaczego właściwie jesteś sam?",
    "better": [
     "Bo po rozstaniu wolałem poczekać, niż być z kimś na siłę. Teraz mam ochotę próbować.",
     "Krótka wersja: poprzedni związek się skończył i dałem sobie czas. Dłuższą opowiem, gdy poznamy się lepiej."
    ],
    "why": "Odpowiadasz spokojnie i krótko, bez narzekania na byłą i bez „sam nie wiem”. Wolno Ci zostawić szczegóły na później, o ile powiesz to wprost."
   },
   {
    "ctx": "Podszedłeś, a ona odpowiada uprzejmie, ale krótko.",
    "said": "Jestem tu z koleżankami.",
    "better": [
     "Jasne, nie zabieram Ci wieczoru. Bawcie się dobrze.",
     "To nie przeszkadzam. Gdybyś później miała ochotę na pięć minut rozmowy, siedzę przy barze."
    ],
    "why": "To często grzeczne „nie”. Wycofanie się z klasą jest jedyną dobrą odpowiedzią i zostawia najlepsze wrażenie."
   },
   {
    "ctx": "Spóźniłeś się na randkę dziesięć minut. Wita Cię z uniesioną brwią.",
    "said": "Już myślałam, że mnie wystawiłeś.",
    "better": [
     "Przepraszam, źle policzyłem dojazd. Co pijesz? Pierwsze zamówienie biorę na siebie.",
     "Masz prawo być zła, dziesięć minut to dużo. Przepraszam, to moja wina."
    ],
    "why": "Jedno zdanie przeprosin i jedna przyczyna, bez listy korków i objazdów. Pamiętaj jednak, że to nie miejsce na ripostę: żart zamiast „przepraszam” powie jej, że jej czas mało Cię obchodzi."
   },
   {
    "ctx": "Koniec pierwszej randki. Kelner przynosi rachunek, sięgasz po portfel.",
    "said": "Podzielmy się rachunkiem.",
    "better": [
     "Dziś zapraszam ja, bo to ja Cię tu wyciągnąłem. Jeśli wolisz po połowie, nie będę się spierał.",
     "Dobrze, dzielimy. Następnym razem Ty wybierasz miejsce."
    ],
    "why": "Mówisz raz, co proponujesz, i zostawiasz jej ostatnie słowo. Przepychanka o rachunek pokazuje, że nie słuchasz, a dla części kobiet płacenie za siebie to sposób, żeby czuć się swobodnie."
   },
   {
    "ctx": "Odprowadzasz ją po drugiej randce i proponujesz kolejne spotkanie.",
    "said": "Fajnie było, ale zostańmy chyba przy koleżeństwie.",
    "better": [
     "Dziękuję, że mówisz wprost. Dobrze mi się z Tobą rozmawiało, powodzenia.",
     "Rozumiem. Koleżeństwa Ci nie obiecam, bo szukam czegoś innego, ale oba wieczory były udane."
    ],
    "why": "Przyjmujesz decyzję bez pytania „dlaczego” i bez przekonywania. Druga wersja jest na sytuację, gdy koleżeństwo byłoby z Twojej strony czekaniem na zmianę zdania. Wtedy uczciwiej powiedzieć to od razu."
   },
   {
    "ctx": "Masz parę w aplikacji. Jej pierwsza wiadomość.",
    "said": "Hej",
    "better": [
     "Hej. Jedno ważne pytanie na start: pierogi ruskie czy z mięsem?",
     "Hej. Uprzedzam, że po Twoim profilu mam trzy pytania. Zacznę od najłatwiejszego."
    ],
    "why": "Na „hej” nie odpowiadaj „hej, co tam”. Daj coś lekkiego, na co łatwo odpisać."
   },
   {
    "ctx": "Druga randka, spacer. Od minuty idziecie w ciszy.",
    "said": "Zamilkłeś. O czym myślisz?",
    "better": [
     "Że dobrze mi się z Tobą milczy, a to mi się rzadko zdarza.",
     "Zastanawiałem się, czy zaproponować Ci kolację po tym spacerze. Proponuję."
    ],
    "why": "Mówisz prawdziwą myśl zamiast „a, o niczym”. Cisza przestaje być niezręczna, gdy ją nazwiesz albo zamienisz w konkretną propozycję."
   },
   {
    "ctx": "Pierwsza randka. Właśnie powiedziałeś, że pracujesz w sprzedaży.",
    "said": "Handlowiec? To pewnie każdemu umiesz wszystko wcisnąć.",
    "better": [
     "Dobry handlowiec głównie słucha. Wciskanie zostawiam tym od garnków na pokazach.",
     "Dlatego dziś niczego nie sprzedaję. Najwyżej namówię Cię na deser, i to tylko jeśli sama zechcesz."
    ],
    "why": "Stereotyp przyjmujesz z uśmiechem, bez wykładu o zawodzie. Jedno lekkie zdanie pokazuje dystans do siebie, a obrona potwierdziłaby, że trafiła w czuły punkt."
   },
   {
    "ctx": "Wieczór w domu. Siedzicie na kanapie, Ty przewijasz ekran.",
    "said": "Znowu siedzisz w telefonie.",
    "better": [
     "Masz rację. Odkładam, jestem.",
     "Fakt. Daj mi dwie minuty na jednego maila, potem telefon ląduje w drugim pokoju."
    ],
    "why": "Pod tą uwagą jest prośba o uwagę, nie spór o telefon. Odpowiadasz czynem albo konkretnym terminem, bo „przecież tylko sprawdzam” zaczyna kłótnię."
   },
   {
    "ctx": "Drugi drink. Patrzy na Ciebie z przymrużonym okiem.",
    "said": "Jeszcze nie zdecydowałam, czy Cię lubię.",
    "better": [
     "Spokojnie, mam cały wieczór, żeby Ci pomóc.",
     "Uczciwie. Powiedz, gdy będziesz wiedziała, ja już zdecydowałem."
    ],
    "why": "Nie zabiegasz o werdykt. Pokazujesz, że dobrze Ci w tej rozmowie niezależnie od wyniku."
   },
   {
    "ctx": "Rozmawiacie o weekendzie. Mówi to pół żartem, pół serio.",
    "said": "Ty nigdy niczego nie planujesz, zawsze ja.",
    "better": [
     "Coś w tym jest. Sobota jest moja: Ty nic nie robisz, o osiemnastej bądź gotowa.",
     "Masz rację, ostatnie wyjścia wymyśliłaś Ty. Ten weekend biorę na siebie. Wolisz góry czy miasto?"
    ],
    "why": "Nie spierasz się o słowo „nigdy”, bo to nie o statystykę chodzi. Bierzesz jeden konkretny termin na siebie i zarzut znika szybciej niż po jakimkolwiek tłumaczeniu."
   },
   {
    "ctx": "Jedziecie na weekend, zjechałeś ze złego zjazdu. Ona się śmieje.",
    "said": "Przyznaj, że zgubiliśmy się przez Ciebie.",
    "better": [
     "Przyznaję. Ale dzięki mnie widziałaś trzy wsie, których nie ma w żadnym przewodniku.",
     "Przeze mnie. Za karę stawiam obiad w pierwszej knajpie przy drodze."
    ],
    "why": "W przekomarzaniu wygrywa ten, kto przyznaje się pierwszy. Bierzesz winę lekko i dokładasz coś od siebie, zamiast szukać winnego w nawigacji."
   },
   {
    "ctx": "Wraca do domu i staje przed Tobą z wyczekującym uśmiechem.",
    "said": "Nie zauważyłeś niczego nowego?",
    "better": [
     "Widzę, że coś się zmieniło, i nie umiem nazwać co. Podpowiedz, zanim strzelę źle.",
     "Włosy? Jeśli pudło, przyznaję się bez bicia i przyglądam się jeszcze raz."
    ],
    "why": "Uczciwe „nie wiem, ale patrzę” jest lepsze niż udawany zachwyt nad czymś, czego nie widzisz. Zatrzymujesz się i naprawdę jej się przyglądasz, a o to w tym pytaniu chodzi."
   },
   {
    "ctx": "Piątek wieczorem. Zaproponowałeś wyjście do kina.",
    "said": "Nie dziś, jestem padnięta.",
    "better": [
     "Jasne. To zostajemy, ja robię kolację, Ty wybierasz film.",
     "Rozumiem. Przełóżmy kino na niedzielę, a dziś masz wolne od wszystkiego."
    ],
    "why": "W związku „nie” też jest odpowiedzią, a nie początkiem negocjacji. Zmieniasz plan bez westchnienia i pokazujesz, że Twoja propozycja była dla niej, a nie dla samego wyjścia."
   },
   {
    "ctx": "Leżycie wieczorem, ona pyta z uśmiechem, ale patrzy uważnie.",
    "said": "Kochasz mnie jeszcze, czy to już przyzwyczajenie?",
    "better": [
     "Kocham. I lubię, a po tylu latach to wcale nie jest oczywiste.",
     "Kocham. Przyzwyczaiłem się tylko do tego, że zabierasz mi kołdrę."
    ],
    "why": "Najpierw pada jasna odpowiedź, dopiero potem żart. Odwrotna kolejność zabrzmiałaby jak unik, a w tym pytaniu jest trochę prawdziwej ciekawości."
   }
  ]
 },
 "biznes": {
  "fraza": [
   {
    "ctx": "Klient pisze: „Dziękuję za szybką odpowiedź”.",
    "said": "Nie ma za co.",
    "better": [
     "Zawsze. Gdyby coś jeszcze blokowało decyzję, proszę pisać od razu.",
     "Po to jestem. Co jest następnym krokiem po Państwa stronie?"
    ],
    "why": "„Nie ma za co” zamyka wymianę i umniejsza Twoją pracę. Przyjmij podziękowanie i przesuń rozmowę o krok."
   },
   {
    "ctx": "Prospekt przyjął Twoje zaproszenie na LinkedIn. Piszesz pierwszą wiadomość.",
    "said": "Dziękuję za przyjęcie zaproszenia do sieci kontaktów.",
    "better": [
     "Zaprosiłem Pana po wpisie o prognozie, która co kwartał rozjeżdża się z wynikiem. Skąd Pana zdaniem bierze się ta różnica?",
     "Widziałem, że od stycznia sam prowadzi Pan zespół sprzedaży po odejściu dyrektora. Co zabiera Panu teraz najwięcej czasu?"
    ],
    "why": "Podziękowanie za kliknięcie nic nie mówi o tym, po co się odzywasz. Powiedz, co Cię do tej osoby przyprowadziło, i zadaj jedno pytanie, na które ona zna odpowiedź od ręki."
   },
   {
    "ctx": "Zaczynasz zimnego maila do prezeski agencji.",
    "said": "Pozwalam sobie napisać, ponieważ chciałbym przedstawić naszą ofertę.",
    "better": [
     "Szukacie drugiego handlowca w ciągu roku. Piszę, bo zwykle przyczyna leży we wdrożeniu, nie w rekrutacji, i mam pytanie, jak ono u Was wygląda.",
     "Pani zespół urósł z 15 do 40 osób, a sprzedaż, z tego co widzę, nadal prowadzi Pani sama. Czy to Pani wybór, czy nie było komu jej oddać?"
    ],
    "why": "„Pozwalam sobie” prosi o zgodę na coś, co już robisz, a „przedstawić ofertę” mówi tylko o Tobie. Pierwsze zdanie ma pokazać, że wiesz, do kogo piszesz."
   },
   {
    "ctx": "Dołączasz do calla pięć minut po czasie.",
    "said": "Przepraszam za spóźnienie.",
    "better": [
     "Dziękuję za cierpliwość. Zaczynajmy, zmieścimy się w czasie.",
     "Dziękuję, że Państwo poczekali. Od razu przejdę do rzeczy."
    ],
    "why": "Podziękowanie docenia drugą stronę i nie ustawia Cię w defensywie. Pamiętaj jednak, że gdy spóźnienie kogoś realnie kosztowało, przeprosiny są potrzebne."
   },
   {
    "ctx": "Prospekt nie odpowiedział na dwie wiadomości. Piszesz trzecią.",
    "said": "Podbijam wiadomość, żeby nie zginęła w skrzynce.",
    "better": [
     "Zakładam, że temat spadł z listy. Jeśli tak, wystarczy jedno słowo, zamknę go u siebie i nie będę wracać.",
     "Nie chcę zgadywać, co oznacza cisza. Wrócić do tego w marcu czy odpuścić?"
    ],
    "why": "„Podbijam” przerzuca na odbiorcę winę za brak odpowiedzi. Gdy dajesz mu łatwą drogę do „nie”, częściej dostajesz jakąkolwiek odpowiedź i wiesz, na czym stoisz."
   },
   {
    "ctx": "Po spotkaniu wysyłasz klientowi podsumowanie diagnozy.",
    "said": "W załączniku przesyłam obiecane materiały.",
    "better": [
     "W załączniku jest podsumowanie. Proszę zacząć od strony 3, bo tam widać, na którym etapie giną zapytania.",
     "Wysyłam podsumowanie. Jedna rzecz wymaga Pana decyzji przed czwartkiem: kto ma prowadzić przeglądy szans."
    ],
    "why": "Załącznik bez wskazówki ląduje w kolejce do przeczytania kiedyś. Powiedz, na co patrzeć i co z tym zrobić."
   },
   {
    "ctx": "Wysyłasz follow-up tydzień po ofercie.",
    "said": "Chciałem tylko zapytać, czy udało się zapoznać z ofertą.",
    "better": [
     "W ofercie zostawiłem otwarty termin startu. Który wariant jest bliżej tego, co ustaliliście z zespołem?",
     "Po naszej rozmowie policzyłem, ile kosztuje Was miesiąc zwłoki. Mogę to pokazać w 10 minut w czwartek."
    ],
    "why": "„Chciałem tylko zapytać” prosi o uwagę i nic nie daje. Follow-up ma wnosić coś nowego albo zadawać pytanie, na które łatwo odpowiedzieć."
   },
   {
    "ctx": "Kończysz udany projekt i chcesz poprosić klienta o polecenie.",
    "said": "Gdyby znał Pan kogoś, komu mógłbym pomóc, będę wdzięczny za polecenie.",
    "better": [
     "Wspominał Pan o znajomym z software house'u, gdzie całą sprzedaż robi właściciel. Czy mogę do niego napisać i powołać się na Pana?",
     "Szukam dwóch firm usługowych od 20 do 50 osób, w których sprzedaje głównie szef. Kto z Pana znajomych przychodzi Panu na myśl?"
    ],
    "why": "Na „kogoś, komu mógłbym pomóc” nikt nie umie odpowiedzieć z głowy. Opisz konkretną firmę albo osobę, a klient od razu zobaczy twarz."
   },
   {
    "ctx": "Klient zalega z fakturą dwa tygodnie. Piszesz do niego maila.",
    "said": "Przepraszam, że przypominam, ale faktura chyba jeszcze nie została opłacona.",
    "better": [
     "Termin faktury z 3 listopada minął 14 dni temu. Kiedy mogę spodziewać się przelewu?",
     "Faktura za diagnozę jest dwa tygodnie po terminie. Czy czegoś brakuje po Państwa stronie, żeby opłacić ją w tym tygodniu?"
    ],
    "why": "Przepraszasz za to, że ktoś Ci nie zapłacił, a „chyba” daje mu wygodną furtkę. Podaj fakt, datę i zapytaj o termin, bez pretensji w tonie."
   },
   {
    "ctx": "Dzwonisz na zimno do właściciela firmy.",
    "said": "Przepraszam, że zawracam głowę.",
    "better": [
     "Dzień dobry, mówi Paweł. Dzwonię w jednej sprawie, zajmę pół minuty i Pan zdecyduje, czy rozmawiamy dalej.",
     "Dzwonię, bo widziałem, że szukacie trzeciego handlowca. Mam pytanie o to, jak wdrażacie nowych."
    ],
    "why": "Przepraszając na starcie, sam nazywasz swój telefon kłopotem. Powiedz, kim jesteś i po co dzwonisz."
   },
   {
    "ctx": "Dzwonisz do firmy i odbiera asystentka prezesa.",
    "said": "Czy mógłbym ewentualnie porozmawiać z kimś, kto odpowiada u Państwa za sprzedaż?",
    "better": [
     "Dzień dobry, mówi Paweł. Dzwonię do pana Marka w sprawie jego ogłoszenia o szefie sprzedaży. Zastałem go?",
     "Dzień dobry, mówi Paweł. Potrzebuję Pani pomocy: kto u Państwa decyduje o tym, jak pracują handlowcy?"
    ],
    "why": "„Ewentualnie z kimś” brzmi jak telefon, który można spokojnie zbyć. Imię, powód i konkretna osoba albo uczciwa prośba o pomoc dają asystentce coś, z czym może pracować."
   },
   {
    "ctx": "Prospekt nie odbiera. Nagrywasz się na pocztę głosową.",
    "said": "Proszę oddzwonić w wolnej chwili.",
    "better": [
     "Mówi Paweł, dzwonię w sprawie Pana wpisu o rotacji handlowców. Spróbuję jeszcze raz jutro o 9:00.",
     "Mam jedno pytanie o to, jak wdrażacie nowych handlowców. Wyślę je SMS-em, wystarczy odpisać jednym zdaniem."
    ],
    "why": "Obcy człowiek nie oddzwoni, bo nie wie po co, a „wolna chwila” nie nadchodzi nigdy. Zostaw powód i weź następny krok na siebie."
   },
   {
    "ctx": "Na spotkaniu zarządu przedstawiasz rekomendację.",
    "said": "Wydaje mi się, że może warto byłoby rozważyć…",
    "better": [
     "Rekomenduję zacząć od jednego etapu lejka, bo tam tracicie najwięcej.",
     "Na Waszym miejscu zrobiłbym najpierw X. Powiem dlaczego."
    ],
    "why": "Trzy asekuracje w jednym zdaniu mówią słuchaczom, że sam nie jesteś pewien. Zastrzeżenia zostaw na pytania."
   },
   {
    "ctx": "Rozmowa telefoniczna z prospektem poszła dobrze i zbliża się do końca.",
    "said": "To może odezwę się jakoś w przyszłym tygodniu.",
    "better": [
     "Zadzwonię we wtorek o 10:00. Wysyłam zaproszenie do kalendarza, żeby termin nam nie uciekł.",
     "Umówmy się od razu. Do wtorku Pan sprawdzi, ile szans zamknęliście w tym kwartale, a ja przygotuję pytania do tych liczb."
    ],
    "why": "„Jakoś w przyszłym tygodniu” to termin, o którym obie strony zapomną do piątku. Dzień, godzina i zadanie dla każdej ze stron robią z rozmowy proces."
   },
   {
    "ctx": "Dzwonisz do klienta z informacją, że raport z diagnozy będzie dwa dni później.",
    "said": "Mam taką małą sprawę, raport może się troszkę opóźnić.",
    "better": [
     "Raport dostanie Pan w piątek, nie w środę. Dwóch handlowców przełożyło rozmowy, a bez nich wnioski byłyby niepełne.",
     "Dzwonię z gorszą wiadomością: raport przesuwa się o dwa dni. W środę wyślę to, co już jest pewne, żeby mógł Pan przygotować się na zarząd."
    ],
    "why": "Zdrobnienia i „może” każą klientowi zgadywać, jak bardzo jest źle. Złą wiadomość podaj wprost, z nowym terminem i powodem. Pamiętaj jednak, że gdy opóźnienie wynika z Twojego błędu, krótkie „przepraszam” jest na miejscu."
   },
   {
    "ctx": "Klient pyta o cenę.",
    "said": "Niestety to będzie kosztować 40 tysięcy.",
    "better": [
     "To kosztuje 40 tysięcy. W tej kwocie jest diagnoza, warsztat i trzy miesiące wdrożenia.",
     "40 tysięcy. Rozłożę to na etapy, żeby było widać, za co płacicie."
    ],
    "why": "„Niestety” mówi klientowi, że sam uważasz cenę za problem. Podaj kwotę spokojnie i od razu powiedz, co w niej jest."
   },
   {
    "ctx": "Zaczynasz spotkanie discovery z właścicielem firmy.",
    "said": "To może na początek opowiem kilka słów o nas.",
    "better": [
     "Mamy 45 minut. Proponuję tak: najpierw Pana sytuacja, potem powiem, czy umiem pomóc, na końcu ustalimy, co dalej. Pasuje?",
     "O sobie powiem za chwilę. Najpierw chcę zapytać, co sprawiło, że znalazł Pan czas na tę rozmowę."
    ],
    "why": "Klient przyszedł ze swoją sprawą, a nie po Twoją historię. Plan spotkania i pierwsze pytanie o niego pokazują, że prowadzisz rozmowę."
   },
   {
    "ctx": "W discovery chcesz dojść do tego, co naprawdę boli klienta.",
    "said": "Jakie są Państwa potrzeby?",
    "better": [
     "Co dzieje się z klientami handlowca, gdy ten odchodzi z firmy?",
     "Gdy w poniedziałek patrzy Pan na prognozę, której liczbie Pan wierzy, a której nie?"
    ],
    "why": "Na pytanie o potrzeby klient odpowiada ogólnikiem, bo sam ich jeszcze nie nazwał. Zapytaj o konkretną sytuację, a potrzeba wyjdzie w odpowiedzi."
   },
   {
    "ctx": "Kończysz maila z ofertą.",
    "said": "W razie pytań proszę śmiało pisać.",
    "better": [
     "Która część wymaga jeszcze doprecyzowania, żebyście mogli podjąć decyzję?",
     "Proponuję 20 minut w środę albo czwartek, żeby przejść przez zakres. Który dzień pasuje?"
    ],
    "why": "To zdanie jest w każdym mailu, więc nikt go nie czyta. Zakończ pytaniem albo konkretną propozycją."
   },
   {
    "ctx": "Pokazujesz klientowi ofertę na spotkaniu.",
    "said": "Przygotowałem taką wstępną propozycję, oczywiście wszystko jest do zmiany.",
    "better": [
     "Proponuję trzy etapy. Pierwszy powinien zostać w tej formie, o dwóch kolejnych możemy rozmawiać.",
     "Oparłem to na rozmowach z Panem i z handlowcami. Proszę mi przerwać, jeśli gdzieś rozminąłem się z tym, jak jest naprawdę."
    ],
    "why": "Mówiąc „wszystko do zmiany”, zapraszasz do rozbierania oferty, zanim klient ją zobaczy. Powiedz, co jest stałe i dlaczego, a zmiany zostaw na konkretne uwagi."
   },
   {
    "ctx": "Klient mówi, że jest za drogo, i prosi o rabat.",
    "said": "No dobrze, mogę zejść o dziesięć procent.",
    "better": [
     "Mogę zejść o 10 procent, jeśli zapłacicie całość z góry zamiast w trzech ratach.",
     "Ceny za ten zakres nie obniżę. Mogę za to zdjąć warsztat dla handlowców i wtedy wychodzi 32 tysiące."
    ],
    "why": "Rabat dany za nic mówi klientowi, że pierwsza cena była zawyżona, i zachęca do kolejnej prośby. Ustępuj tylko w zamian za coś albo zmieniaj zakres."
   },
   {
    "ctx": "Chcesz podzielić się obserwacją z diagnozy.",
    "said": "Nie jestem ekspertem od Waszej branży, ale…",
    "better": [
     "W firmach tej wielkości widziałem to kilkanaście razy i zwykle przyczyna jest w tym samym miejscu.",
     "Z rozmów z Waszymi handlowcami wynika jedna rzecz, o której warto powiedzieć wprost."
    ],
    "why": "Podważasz swoją pozycję, zanim cokolwiek powiesz. Powiedz, na czym opierasz obserwację."
   },
   {
    "ctx": "Spotkanie ofertowe dobiega końca, klient mówi, że musi to przemyśleć.",
    "said": "Jasne, proszę to sobie spokojnie przemyśleć.",
    "better": [
     "Rozumiem. Co musi Pan jeszcze wiedzieć albo z kim porozmawiać, żeby podjąć decyzję?",
     "Dobrze. Umówmy się na 15 minut w czwartek. Jeśli odpowiedź będzie „nie”, też chcę ją usłyszeć."
    ],
    "why": "Samo „proszę przemyśleć” zostawia Cię bez terminu i bez wiedzy, nad czym klient się zastanawia. Zapytaj o to, czego brakuje do decyzji, i ustal, kiedy wracacie do rozmowy."
   },
   {
    "ctx": "W trakcie projektu klient prosi, żebyś „przy okazji” przeszkolił też dział obsługi.",
    "said": "W sumie mogę to zrobić przy okazji.",
    "better": [
     "Mogę to zrobić. To dodatkowe dwa dni pracy, wycenię je osobno i wyślę jutro.",
     "Tego nie ma w zakresie. Możemy to dołożyć albo zamienić na jeden z zaplanowanych warsztatów. Co Pan woli?"
    ],
    "why": "Praca dodana „przy okazji” szybko staje się standardem, za który nikt nie płaci. Nazwij ją jako osobną rzecz i daj wybór. Pamiętaj jednak, że drobiazg możesz dać gratis, jeśli powiesz wprost, że to gest."
   },
   {
    "ctx": "Klient prosi o dodatkową rzecz na jutro, a Ty nie masz kiedy.",
    "said": "Niestety nie dam rady.",
    "better": [
     "Jutro tego nie zrobię. Mogę w środę albo jutro dać wersję skróconą. Co wolicie?",
     "Nie zdążę zrobić tego dobrze do jutra. W środę dostaniecie całość."
    ],
    "why": "Odmowa z alternatywą brzmi jak decyzja profesjonalisty, a nie jak porażka."
   },
   {
    "ctx": "Po wspólnie odsłuchanej rozmowie chcesz dać handlowcowi uwagę.",
    "said": "Nie chcę się czepiać, ale…",
    "better": [
     "W dziesiątej minucie klient wspomniał o budżecie, a Ty przeszedłeś do prezentacji. Co wtedy pomyślałeś?",
     "Mam jedną uwagę do tej rozmowy i jedną rzecz, która poszła bardzo dobrze. Od czego zacząć?"
    ],
    "why": "Po „nie chcę się czepiać” każdy słyszy czepianie. Opisz konkretny moment i zapytaj o perspektywę handlowca, wtedy rozmawiacie o rozmowie, a nie o nim."
   },
   {
    "ctx": "Na warsztacie z handlowcami przechodzisz do pracy z CRM-em.",
    "said": "Wiem, że nikt nie lubi wypełniać CRM-a, ale niestety musimy.",
    "better": [
     "Umawiamy się na trzy pola po każdej rozmowie: kwota, następny krok, data. Zajmuje to minutę i od tego zależy prognoza.",
     "CRM ma służyć Wam, nie tylko szefowi. Pokażę widok, po którym w poniedziałek rano wiesz, do kogo dzwonić."
    ],
    "why": "Sam potwierdzasz, że CRM to kara, i zespół już nie musi tego mówić. Pokaż, ile to naprawdę pracy i co handlowiec z tego ma."
   },
   {
    "ctx": "Członek zarządu klienta pyta o liczbę, której nie sprawdzałeś.",
    "said": "Szczerze mówiąc, nie mam pojęcia.",
    "better": [
     "Tego nie sprawdzałem. Do piątku przejrzę dane z CRM-a i wyślę odpowiedź całemu zarządowi.",
     "Nie mam na to Waszych danych. Mogę powiedzieć, jak to wyglądało w trzech podobnych firmach, z zastrzeżeniem, że to nie Wasze liczby."
    ],
    "why": "„Szczerze mówiąc” sugeruje, że wcześniej szczery nie byłeś, a „nie mam pojęcia” kończy temat. Przyznaj granicę wiedzy i powiedz, kiedy ją uzupełnisz."
   },
   {
    "ctx": "Prezes pyta na korytarzu, jak idzie wdrożenie.",
    "said": "Generalnie idzie całkiem nieźle.",
    "better": [
     "Z pięciu etapów skończyliśmy dwa. Trzeci stoi, bo od tygodnia czekam na dostęp do CRM-a.",
     "Handlowcy wpisują już następny krok przy ośmiu szansach na dziesięć, miesiąc temu przy trzech. Słabiej idą przeglądy, szef sprzedaży zrobił dopiero jeden."
    ],
    "why": "„Generalnie nieźle” nie mówi prezesowi niczego, więc nie może Ci w niczym pomóc. Jedna liczba i jedna przeszkoda dają mu obraz i powód do działania."
   },
   {
    "ctx": "Na spotkaniu branżowym ktoś pyta, czym się zajmujesz.",
    "said": "Zajmuję się szeroko pojętą sprzedażą.",
    "better": [
     "Układam sprzedaż w firmach IT i usługowych. Najczęściej wtedy, gdy wszystko sprzedaje właściciel i ma już tego dość.",
     "Przychodzę do firm, w których każdy handlowiec pracuje po swojemu i nikt nie wie, ile sprzedadzą za kwartał. A Ty czym się zajmujesz?"
    ],
    "why": "„Szeroko pojęta” znaczy tyle, co nic, i rozmówca nie ma jak Cię zapamiętać ani polecić. Opisz sytuację, w której ktoś Cię potrzebuje."
   },
   {
    "ctx": "Wchodzisz na scenę i zaczynasz 15-minutowe wystąpienie na konferencji.",
    "said": "Postaram się Was długo nie zanudzać.",
    "better": [
     "Mam 15 minut i jedną tezę: Wasi handlowcy nie potrzebują więcej leadów, tylko jednego wspólnego sposobu pracy.",
     "Zacznę od pytania. Kto z Was wie dzisiaj, z dokładnością do 20 procent, ile sprzeda w przyszłym kwartale?"
    ],
    "why": "Zapowiadasz nudę, zanim powiesz cokolwiek, i sala Ci wierzy. Pierwsze zdanie ma dać powód, żeby słuchać następnych."
   },
   {
    "ctx": "Kończysz dobrą rozmowę z nowo poznanym szefem sprzedaży na konferencji.",
    "said": "To musimy się kiedyś zdzwonić.",
    "better": [
     "Chętnie dokończę tę rozmowę. Masz kalendarz pod ręką? Pasuje mi wtorek albo środa rano.",
     "Wyślę Ci jutro arkusz do przeglądu szans, o którym mówiłem. Na jaki adres?"
    ],
    "why": "„Kiedyś” to grzeczne pożegnanie i obie strony o tym wiedzą. Termin albo konkretna rzecz do wysłania sprawiają, że znajomość ma ciąg dalszy."
   },
   {
    "ctx": "Po panelu chcesz podejść do prelegenta, którego nie znasz.",
    "said": "Przepraszam, mogę na chwilkę przeszkodzić?",
    "better": [
     "Powiedziałeś, że połowa szans umiera u Was po wysłaniu oferty. Jak to policzyliście?",
     "Cześć, Paweł. Twój przykład z przeglądem szans raz w tygodniu wezmę do klienta. Ile trwało, zanim zespół się do tego przekonał?"
    ],
    "why": "Prelegent stoi tam po to, żeby z nim rozmawiać, więc nie masz za co przepraszać. Pytanie do konkretnego zdania z wystąpienia pokazuje, że słuchałeś, i od razu daje temat."
   }
  ],
  "konkret": [
   {
    "ctx": "Handlowiec z Twojego zespołu domknął trudny kontrakt.",
    "said": "Dobra robota.",
    "better": [
     "Zauważyłem, że po drugim spotkaniu wróciłeś do dyrektora finansowego z wyliczeniem. To przesądziło.",
     "Nie odpuściłeś, kiedy zamilkli na trzy tygodnie, i trafiłeś z tym mailem w punkt."
    ],
    "why": "Pochwała konkretnego ruchu mówi człowiekowi, co powtórzyć. „Dobra robota” niczego nie uczy."
   },
   {
    "ctx": "Klientka przysłała Ci eksport z CRM-u potrzebny do diagnozy, wcześniej niż się umawialiście.",
    "said": "Dziękuję za szybkie przesłanie danych.",
    "better": [
     "Dostałem eksport dwa dni przed terminem, już z podziałem na handlowców i etapy. Dzięki temu w czwartek przyjdę z wnioskami, a nie z pytaniami.",
     "Dopisała Pani przy każdej szansie, skąd przyszedł lead. Zwykle sam odtwarzam to przez tydzień."
    ],
    "why": "Mówisz, co dokładnie Ci pomogło i co klientka z tego ma. Następnym razem przygotuje dane tak samo."
   },
   {
    "ctx": "Prezes firmy klienta przesiedział z zespołem cały warsztat sprzedażowy. Żegnacie się po zajęciach.",
    "said": "Dziękuję, że znalazł Pan czas.",
    "better": [
     "Został Pan na całe cztery godziny i ani razu nie wyszedł do telefonu. Handlowcy to widzieli i po przerwie zaczęli mówić, co naprawdę ich blokuje.",
     "Kiedy powiedział Pan przy wszystkich, że sam nie uzupełnia CRM-u, w sali zrobiło się luźniej. Od tej chwili rozmawialiśmy o faktach."
    ],
    "why": "Łączysz zachowanie prezesa z tym, co zmieniło w sali. Wie wtedy, że jego obecność była częścią pracy, a nie grzecznością."
   },
   {
    "ctx": "Szefowa sprzedaży u klienta po Waszym warsztacie sama przerobiła wzór oferty i pokazuje Ci nową wersję.",
    "said": "Widzę, że dużo się zmieniło.",
    "better": [
     "Nowa oferta ma trzy strony zamiast czternastu i zaczyna się od problemu klienta. Jak przyjęli ją handlowcy?",
     "Wyrzuciła Pani cały rozdział o firmie. Wiem, ile kosztuje taka decyzja, bo zwykle broni go pół zarządu."
    ],
    "why": "Nazywasz zmianę, którą faktycznie widzisz, więc wiadomo, że przeczytałeś dokument. Pytanie o handlowców od razu prowadzi do następnego tematu."
   },
   {
    "ctx": "Na discovery klient otwarcie mówi, co u niego nie działa.",
    "said": "Dziękuję za rozmowę.",
    "better": [
     "Rzadko słyszę, żeby ktoś tak wprost mówił, że wynik wisi na jednej osobie. Dzięki temu możemy od razu rozmawiać o przyczynie.",
     "Doceniam, że nie upiększał Pan obrazu. To skraca diagnozę o połowę."
    ],
    "why": "Doceniasz zachowanie, które chcesz widzieć częściej, i pokazujesz, że słuchałeś."
   },
   {
    "ctx": "Klient odesłał raport z diagnozy z krytycznymi uwagami do jednego z wniosków.",
    "said": "Dziękuję za uwagi.",
    "better": [
     "Napisał Pan wprost, że wniosek o prowizjach nie zgadza się z tym, co widzi Pan w zespole. Wolę usłyszeć to teraz, niż żeby raport trafił do szuflady.",
     "Zaznaczył Pan trzy miejsca, w których dane z CRM-u różnią się od Pana wiedzy. Przejdźmy przez nie w czwartek, bo jeśli ma Pan rację, zmieni się cała rekomendacja."
    ],
    "why": "Doceniasz samą krytykę i pokazujesz, że traktujesz ją poważnie. Klient, którego uwagi coś zmieniają, będzie je zgłaszał dalej."
   },
   {
    "ctx": "Właściciel firmy miesiąc temu oddał handlowcom trzech największych klientów, których dotąd prowadził sam.",
    "said": "To duży krok.",
    "better": [
     "Oddał Pan trzech największych klientów i przez miesiąc nie zadzwonił do żadnego z nich za plecami handlowców. To drugie jest trudniejsze.",
     "Od miesiąca nie ma Pana na żadnym spotkaniu handlowym. Na co poszedł odzyskany czas?"
    ],
    "why": "Chwalisz to, co wymagało wysiłku, czyli wytrwanie w decyzji, a nie samą decyzję. Pytanie o czas pokazuje właścicielowi, co zyskał."
   },
   {
    "ctx": "Spotkanie zamykające trzymiesięczny projekt u klienta. Zarząd siedzi przy stole.",
    "said": "Dobrze się z Państwem pracowało.",
    "better": [
     "U Państwa każda decyzja zapadała na spotkaniu, a nie dwa tygodnie po nim. Dlatego skończyliśmy w trzy miesiące, a nie w pięć.",
     "Przez cały projekt nie przełożyli Państwo żadnego spotkania. Widać to w tempie, w jakim zespół przeszedł na nowy sposób pracy."
    ],
    "why": "Wskazujesz, co klient zrobił dobrze jako partner w projekcie. To uczciwsze niż kurtuazja i przypomina, że wynik zależał też od nich."
   },
   {
    "ctx": "Potencjalny klient opublikował post na LinkedIn. Chcesz skomentować.",
    "said": "Świetny post, zgadzam się w stu procentach!",
    "better": [
     "Zatrzymało mnie zdanie, że CRM pokazuje aktywność, a nie postęp. Jak to rozróżniacie u siebie?",
     "U trzech klientów widziałem dokładnie to, o czym Pan pisze w drugim akapicie. Co u Was zadziałało?"
    ],
    "why": "Komentarz z cytatem i pytaniem zaczyna rozmowę. „Świetny post” jest szumem."
   },
   {
    "ctx": "Odsłuchałeś nagranie rozmowy discovery, którą prowadził handlowiec z zespołu klienta.",
    "said": "Dobra rozmowa, tak trzymaj.",
    "better": [
     "W dwunastej minucie klient wspomniał, że tracą zlecenia, a Ty zapytałeś, ile ich było w zeszłym kwartale. Od tego pytania mówił głównie on.",
     "Przez pierwsze dziesięć minut nie padło ani słowo o ofercie. Wiesz dzięki temu o nich więcej niż po trzech poprzednich spotkaniach razem."
    ],
    "why": "Wskazujesz minutę i pytanie, więc handlowiec wie, co powtórzyć. „Tak trzymaj” nie mówi, co właściwie ma trzymać."
   },
   {
    "ctx": "Handlowiec przez weekend uporządkował swoje szanse w CRM-ie. Widzisz to w poniedziałek.",
    "said": "Widzę, że ogarnąłeś CRM.",
    "better": [
     "Zamknąłeś jedenaście szans, w których od pół roku nic się nie działo. Twój lejek pierwszy raz pokazuje to, nad czym naprawdę pracujesz.",
     "Przy każdej otwartej szansie masz datę następnego kroku. Na przeglądzie zajmie nam to dziesięć minut zamiast czterdziestu."
    ],
    "why": "Pokazujesz korzyść dla niego samego, nie dla systemu. Porządek w CRM-ie utrzymuje się wtedy, kiedy handlowiec widzi, co z niego ma."
   },
   {
    "ctx": "Siedziałeś jako obserwator na pierwszej rozmowie 1:1, którą świeżo awansowany kierownik sprzedaży przeprowadził z handlowcem.",
    "said": "Dobrze Ci poszło.",
    "better": [
     "Zadałeś pytanie i wytrzymałeś ciszę, zamiast podpowiedzieć odpowiedź. Sam doszedł do tego, że dzwoni do klientów za późno.",
     "Skończyłeś jednym ustaleniem z datą, a nie listą pięciu rzeczy. Jest szansa, że za tydzień będzie zrobione."
    ],
    "why": "Nowy kierownik nie wie jeszcze, które z jego odruchów są dobre. Nazwany moment zamienia przypadek w nawyk."
   },
   {
    "ctx": "Kolega z zespołu dobrze poprowadził prezentację dla klienta.",
    "said": "Fajna prezentacja.",
    "better": [
     "Slajd z lejkiem przed i po zrobił całą robotę. Po nim nikt już nie pytał, po co ta zmiana.",
     "Dobrze, że zacząłeś od ich liczb, a nie od nas. Widziałem, jak prezes odłożył telefon."
    ],
    "why": "Mówisz, co zadziałało i jaki dało efekt. Taka informacja zwrotna jest użyteczna i zostaje w pamięci."
   },
   {
    "ctx": "Handlowiec przegrał duży przetarg, choć poprowadził go lepiej niż poprzednie.",
    "said": "Nie przejmuj się, dobrze walczyłeś.",
    "better": [
     "Przegraliśmy ceną, ale dotarłeś do prezesa i dyrektora finansowego, a rok temu kończyłeś na kierowniku. To zostaje na następne rozmowy.",
     "Zadzwoniłeś po decyzji i zapytałeś wprost, dlaczego wybrali konkurencję. Mamy dzięki temu odpowiedź, a nie domysły."
    ],
    "why": "Po porażce pocieszenie brzmi pusto, a konkret pokazuje, co mimo wyniku poszło do przodu. Pamiętaj jednak, że to nie zastępuje osobnej rozmowy o tym, co następnym razem zrobić inaczej."
   },
   {
    "ctx": "Handlowczyni z zespołu podpisała umowę bez rabatu, choć klient o niego prosił.",
    "said": "Super, że nie dałaś rabatu.",
    "better": [
     "Kiedy poprosił o dziesięć procent, zapytałaś, z czego w zakresie chce zrezygnować. Podpisał pełną cenę i nikt się nie obraził.",
     "Nie odpowiedziałaś na prośbę o rabat od razu, tylko wróciłaś następnego dnia z dwoma wariantami. Ty zyskałaś czas, a on wybór."
    ],
    "why": "Chwalisz sposób, a nie sam wynik. Wynik bywa szczęściem, sposób da się powtórzyć przy następnym kliencie."
   },
   {
    "ctx": "Młody handlowiec od tygodnia ćwiczy cold calle. Słuchałeś dziś jego rozmów.",
    "said": "Coraz lepiej Ci idzie przez telefon.",
    "better": [
     "W trzech rozmowach na pięć powiedziałeś w pierwszym zdaniu, po co dzwonisz. Tydzień temu zaczynałeś od przedstawiania firmy i rozłączali się szybciej.",
     "Kiedy usłyszałeś „proszę wysłać maila”, zapytałeś, co ma w nim być. Z tej jednej rozmowy masz umówione spotkanie."
    ],
    "why": "Porównanie z zeszłym tygodniem pokazuje postęp na faktach. Początkujący najszybciej uczy się na własnych udanych rozmowach."
   },
   {
    "ctx": "Właściciel firmy opowiada, że zamknął nierentowną linię usług.",
    "said": "Odważna decyzja.",
    "better": [
     "Zamknął Pan coś, co dawało przychód, bo zjadało czas zespołu. Mało który właściciel to w ogóle liczy.",
     "Większość firm ciągnie taką usługę latami. Po czym Pan poznał, że to już ten moment?"
    ],
    "why": "Pokazujesz, że rozumiesz, z czego ta decyzja wynikała. Pytanie na końcu pogłębia rozmowę."
   },
   {
    "ctx": "Prezes firmy, do której chcesz dotrzeć, wrzucił na LinkedIn ogłoszenie o rekrutacji handlowca.",
    "said": "Powodzenia w rekrutacji!",
    "better": [
     "Zwróciłem uwagę, że opisujecie pierwsze 90 dni nowego handlowca tydzień po tygodniu. Kto u Was prowadzi to wdrożenie?",
     "Rzadko widzę ogłoszenie, w którym firma pisze wprost, ilu klientów handlowiec dostaje na start. Skąd pomysł, żeby to podać?"
    ],
    "why": "Odnosisz się do szczegółu ogłoszenia, więc widać, że je przeczytałeś. Pytanie daje prezesowi powód, żeby odpowiedzieć właśnie Tobie."
   },
   {
    "ctx": "Wysyłasz zaproszenie na LinkedIn do osoby, z którą nigdy nie rozmawiałeś, i dopisujesz notkę.",
    "said": "Chętnie dołączę Pana do sieci kontaktów, działamy w podobnej branży.",
    "better": [
     "Słuchałem Pana rozmowy w podcaście o sprzedaży usług IT. Zapamiętałem zdanie, że handlowcy sprzedają godziny, bo nikt ich nie nauczył sprzedawać efektu.",
     "Trafiłem na Pani komentarz o tym, że prognoza sprzedaży w agencji to zgadywanie. Mam podobne obserwacje, stąd zaproszenie."
    ],
    "why": "Podajesz prawdziwy powód zaproszenia i niczego nie chcesz w zamian. Taką notkę odróżnia się od automatu po pierwszym zdaniu."
   },
   {
    "ctx": "Kierownik sprzedaży z firmy z Twojej listy prospektów ogłosił awans na dyrektora.",
    "said": "Gratuluję awansu!",
    "better": [
     "Gratuluję. Przez cztery lata rozbudował Pan ten zespół z dwóch do dziewięciu osób, więc chyba nikogo to nie zaskoczyło.",
     "Gratuluję. Co zmieni Pan jako dyrektor w pierwszej kolejności, czego nie mógł Pan ruszyć jako kierownik?"
    ],
    "why": "Pod takim postem jest sto identycznych gratulacji. Jedno zdanie o jego drodze albo pytanie o plany sprawia, że to Twoje zapamięta."
   },
   {
    "ctx": "Na konferencji ktoś zadał prelegentowi celne pytanie. Chcesz zagadać w przerwie.",
    "said": "Dobre pytanie zadałeś.",
    "better": [
     "Twoje pytanie o koszt pozyskania było jedynym, na które prelegent nie miał gotowej odpowiedzi. Czym się zajmujesz?",
     "Zapytałeś o to, o czym myślała połowa sali. Skąd u Ciebie ten temat?"
    ],
    "why": "Konkretne nawiązanie otwiera networking lepiej niż wymiana wizytówek."
   },
   {
    "ctx": "Firma, którą obserwujesz, ogłosiła na LinkedIn wejście na rynek niemiecki. Post napisała jej prezeska.",
    "said": "Brawo, trzymam kciuki za rozwój!",
    "better": [
     "Wchodzicie do Niemiec z własnym handlowcem na miejscu, a nie przez partnera. Co przesądziło o takim wyborze?",
     "Zaciekawiło mnie, że zaczynacie od klientów obsługiwanych już w Polsce. Ilu z nich ma centralę po tamtej stronie?"
    ],
    "why": "Pytanie o decyzję stojącą za ogłoszeniem pokazuje, że rozumiesz ich sytuację. O sobie nie mówisz nic i właśnie dlatego jest szansa na rozmowę."
   },
   {
    "ctx": "Dyrektor handlowy, z którym chciałbyś porozmawiać, skomentował Twój post o CRM-ie i opisał, jak to wygląda u niego.",
    "said": "Dziękuję za komentarz!",
    "better": [
     "Pisze Pan, że handlowcy uzupełniają CRM dopiero przed przeglądem. Co się dzieje z szansami między przeglądami?",
     "Dziękuję, zwłaszcza za przykład z ofertą wysyłaną bez rozmowy. Mogę go przytoczyć w następnym tekście, bez nazwy firmy?"
    ],
    "why": "Ktoś poświęcił czas na komentarz, więc odpowiadasz na jego treść, a nie na sam fakt. Tak z komentarza robi się rozmowa."
   },
   {
    "ctx": "Po prelekcji na konferencji sprzedażowej podchodzisz do prelegentki.",
    "said": "Świetne wystąpienie.",
    "better": [
     "Pokazałaś nagranie własnej nieudanej rozmowy z klientem. Nikt inny dziś nie odważył się pokazać czegoś, co nie wyszło.",
     "Zanotowałem Twoje zdanie, że lejek kłamie tam, gdzie handlowiec boi się zapytać. Jak to sprawdzasz w praktyce?"
    ],
    "why": "Prelegent słyszy „świetne wystąpienie” od każdego w kolejce. Cytat albo nazwany moment dowodzi, że słuchałeś, i daje temat na dalszą rozmowę."
   },
   {
    "ctx": "Klient po trzech miesiącach wdrożenia faktycznie używa CRM-u.",
    "said": "Cieszę się, że się udało.",
    "better": [
     "W zeszłym tygodniu każdy handlowiec miał następny krok przy każdej szansie. Trzy miesiące temu miało go dwóch na siedmiu.",
     "To Pana cotygodniowy przegląd lejka zrobił różnicę. Bez tego system dalej by stał."
    ],
    "why": "Liczby i wskazanie, czyja to zasługa, zamieniają uprzejmość w dowód postępu."
   },
   {
    "ctx": "Przerwa kawowa na spotkaniu branżowym. Nowo poznany właściciel firmy opowiedział Ci, czym się zajmuje.",
    "said": "Ciekawy biznes.",
    "better": [
     "Mówisz, że sprzedajecie tylko biurom rachunkowym do dwudziestu osób. Jak doszliście do tak wąskiej grupy?",
     "Zaciekawiło mnie, że nie masz handlowców, a rośniecie z poleceń. Co robisz, żeby przychodziły regularnie?"
    ],
    "why": "Powtarzasz jeden szczegół z jego opowieści i dopytujesz. Ludzie pamiętają tych, którzy ich słuchali, a nie tych, którzy przytakiwali."
   },
   {
    "ctx": "Dzień po konferencji piszesz do osoby, z którą rozmawiałeś dłużej przy stoliku.",
    "said": "Miło było poznać, zostańmy w kontakcie.",
    "better": [
     "Wracam do Twojej historii o handlowcu, który odchodząc zabrał pół bazy klientów. Obiecałem listę rzeczy do zabezpieczenia w CRM-ie, jest w załączniku.",
     "Chodzi za mną Twoje pytanie o prowizję od marży. Masz kwadrans w przyszłym tygodniu? Opowiem, jak ustawiły to dwie firmy, z którymi pracowałem."
    ],
    "why": "Nawiązujesz do konkretu z rozmowy i dajesz coś albo proponujesz termin. „Zostańmy w kontakcie” kończy znajomość, bo nikt nie wie, co dalej."
   },
   {
    "ctx": "Wychodzisz ze śniadania biznesowego i żegnasz się z organizatorem.",
    "said": "Fajne wydarzenie, dzięki za zaproszenie.",
    "better": [
     "Posadziłeś mnie obok dwóch osób z software house'ów i z jedną jestem już umówiony na rozmowę. Widać, że ktoś pomyślał nad stolikami.",
     "Dobrze zadziałało to, że każdy miał dwie minuty i zegar na ekranie. Pierwszy raz wyszedłem z takiego spotkania, wiedząc, czym zajmuje się każda osoba w sali."
    ],
    "why": "Organizator rzadko słyszy, co konkretnie się sprawdziło. Powiesz mu to, a zapamięta Cię przy układaniu następnej listy gości."
   },
   {
    "ctx": "Znajomy z branży polecił Cię prezesowi firmy i jesteś już po pierwszej rozmowie.",
    "said": "Dzięki za polecenie, odwdzięczę się.",
    "better": [
     "Rozmawiałem wczoraj z prezesem z Twojego polecenia. Opisałeś mu tak dokładnie, w czym pomagam, że pominęliśmy pół godziny wstępu.",
     "Dzięki Tobie jestem po pierwszym spotkaniu, a w czwartek mam drugie. Powiedz, kogo Ty teraz szukasz, to rozejrzę się u siebie."
    ],
    "why": "Polecający chce wiedzieć, co się stało z jego poleceniem. Informacja o efekcie i konkretna propozycja wzajemności zachęcają do kolejnych."
   },
   {
    "ctx": "Twój dawny klient zgodził się porozmawiać z firmą, która rozważała współpracę z Tobą. Umowa jest podpisana.",
    "said": "Dziękuję za referencje.",
    "better": [
     "Prezes powtórzył mi Pana zdanie, że pierwsze dwa miesiące były niewygodne. Po tej szczerości uwierzył w resztę i w piątek podpisaliśmy umowę.",
     "Poświęcił Pan czterdzieści minut obcej osobie i opowiedział też o tym, co szło opornie. To zważyło więcej niż moja oferta."
    ],
    "why": "Pokazujesz, co dokładnie w jego rozmowie zadziałało i jaki był skutek. Klient widzi, że jego czas miał znaczenie, i chętniej pomoże ponownie."
   },
   {
    "ctx": "Analityczka, której zlecasz konfigurację raportów w CRM-ie klientów, oddała kolejną pracę.",
    "said": "Dzięki, jak zwykle świetnie.",
    "better": [
     "Raport pokazuje teraz, ile dni szansa stoi na każdym etapie, choć o to nie prosiłem. Klient zaczął spotkanie właśnie od tego wykresu.",
     "Oddałaś konfigurację dzień przed terminem i z instrukcją na jedną stronę. Dzięki temu szkolenie handlowców trwało godzinę, a nie pół dnia."
    ],
    "why": "Podwykonawca rzadko widzi, co się dzieje z jego pracą u klienta. Kiedy mu to powiesz, wie, na co następnym razem położyć nacisk."
   },
   {
    "ctx": "Piszesz na LinkedIn rekomendację dla osoby, z którą prowadziłeś wdrożenie.",
    "said": "Polecam, pełen profesjonalizm i zaangażowanie.",
    "better": [
     "Wdrażaliśmy razem CRM dla ośmiu handlowców. Karolina w dwa tygodnie zebrała od każdego, co mu przeszkadza w starym systemie, i dzięki temu nowy przyjął się bez buntu.",
     "Kiedy klient w połowie projektu zmienił zakres, Karolina w dwa dni przeliczyła harmonogram i sama zadzwoniła z trzema wariantami. Poleciłbym ją każdemu, kto nie ma czasu pilnować wykonawcy."
    ],
    "why": "Rekomendacja z jedną sceną mówi czytelnikowi, czego może się spodziewać. „Profesjonalizm i zaangażowanie” pasują do każdego, więc nie znaczą nic."
   },
   {
    "ctx": "Klient pyta Cię, czy znasz kogoś od budowania baz kontaktów. Masz sprawdzonego podwykonawcę.",
    "said": "Polecam ich, są naprawdę dobrzy.",
    "better": [
     "Polecam ich do jednej rzeczy: baz kontaktów w firmach produkcyjnych. Dwa razy oddali mi listę, w której nie musiałem poprawiać ani jednego stanowiska.",
     "Robili dla mnie trzy kampanie do firm IT. Po każdej dostałem odpowiedzi podzielone na zainteresowanych i odmowy, bez dopraszania się."
    ],
    "why": "Mówisz, do czego ich polecasz i na jakiej podstawie, więc klient wie, czego oczekiwać. Pamiętaj jednak, że polecasz tylko to, co sam widziałeś, bo za resztę ręczysz własnym nazwiskiem."
   }
  ],
  "riposta": [
   {
    "ctx": "Przedstawiłeś zakres i cenę.",
    "said": "To za drogo.",
    "better": [
     "W porównaniu z czym?",
     "Rozumiem. Co musiałoby się w tym znaleźć, żeby ta kwota miała dla Państwa sens?"
    ],
    "why": "Nie bronisz ceny i nie schodzisz z niej. Najpierw dowiadujesz się, co klient z czym porównuje."
   },
   {
    "ctx": "Zimny telefon do właściciela firmy usługowej. Zanim powiesz, po co dzwonisz, pada pytanie.",
    "said": "Skąd Pan ma mój numer?",
    "better": [
     "Z Państwa strony, z zakładki „Kontakt”. Dzwonię, bo od czterech miesięcy szukacie handlowca i mam o to jedno pytanie.",
     "Z Pana profilu na LinkedInie. Jeśli woli Pan, żebym z niego nie korzystał, usuwam go dziś i więcej nie zadzwonię."
    ],
    "why": "Odpowiadasz wprost i bez tłumaczenia się, bo wykręty brzmią jak coś do ukrycia. Od razu podajesz powód telefonu albo oddajesz rozmówcy decyzję."
   },
   {
    "ctx": "Napisałeś na LinkedInie do szefa sprzedaży. Po dwóch dniach przychodzi odpowiedź.",
    "said": "Dziękuję, nie jestem zainteresowany.",
    "better": [
     "Dziękuję za jasną odpowiedź, oszczędza czas nam obu. Nie będę więcej pisał, powodzenia w czwartym kwartale.",
     "Rozumiem i szanuję. Gdyby temat kiedyś wrócił, wie Pan, gdzie mnie znaleźć."
    ],
    "why": "Jasne „nie” przyjmujesz bez dopytywania i bez ostatniej próby. Tak zamknięta rozmowa zostawia otwarte drzwi, a kolejna wiadomość by je zamknęła."
   },
   {
    "ctx": "Cold call, dyrektor handlowy chce Cię odesłać na później.",
    "said": "Zamykamy kwartał, proszę się odezwać za trzy miesiące.",
    "better": [
     "Odezwę się. Co się do tego czasu zmieni, żeby ta rozmowa miała wtedy sens?",
     "Dobrze, wpisuję połowę marca. A jeśli to grzeczne „nie”, proszę powiedzieć wprost, nie obrażę się i nie będę zawracał głowy."
    ],
    "why": "Sprawdzasz, czy to prawdziwy termin, czy uprzejma odmowa. Jedno i drugie jest w porządku, ale warto wiedzieć, z czym masz do czynienia."
   },
   {
    "ctx": "Po pierwszej rozmowie telefonicznej.",
    "said": "Proszę wysłać ofertę mailem.",
    "better": [
     "Wyślę. Żeby nie była ogólna: co musi w niej być, żeby trafiła na stół, a nie do folderu?",
     "Chętnie. Potrzebuję jeszcze dwóch informacji, inaczej dostanie Pan cennik, a nie ofertę."
    ],
    "why": "„Proszę wysłać ofertę” bywa grzecznym zakończeniem rozmowy. Jedno pytanie sprawdza, czy jest o czym pisać."
   },
   {
    "ctx": "Dzwonisz do prezesa firmy IT. Słychać, że ma dość telefonów.",
    "said": "Dostaję pięć takich telefonów dziennie.",
    "better": [
     "Wierzę, i pewnie każdy zaczyna od tego, że zajmie tylko chwilę. Powiem jednym zdaniem, po co dzwonię, a Pan zdecyduje, czy się rozłączyć.",
     "To nie będę szóstym, który udaje, że dzwoni w innej sprawie. Chcę sprzedać Państwu diagnozę procesu sprzedaży i mam jedno pytanie, żeby sprawdzić, czy to w ogóle ma sens."
    ],
    "why": "Nie udajesz, że jesteś inny niż reszta, tylko skracasz drogę do sedna. Szczerość co do celu telefonu obniża napięcie szybciej niż uprzejmości."
   },
   {
    "ctx": "Próbujesz dodzwonić się do prezesa. Odbiera asystentka.",
    "said": "Prezes nie rozmawia z handlowcami, proszę pisać na adres biura.",
    "better": [
     "Rozumiem, pilnuje Pani jego kalendarza. Co musi być w takim mailu, żeby przekazała go Pani dalej, a nie do kosza?",
     "Napiszę. Kto u Państwa odpowiada za wyniki sprzedaży, jeśli nie prezes? Może to z tą osobą powinienem rozmawiać."
    ],
    "why": "Traktujesz asystentkę jak osobę, która zna firmę, a nie jak przeszkodę do obejścia. Pytasz o radę albo o właściwego rozmówcę, zamiast naciskać na połączenie."
   },
   {
    "ctx": "Discovery z właścicielem agencji. Na pytanie o sprzedaż odpowiada bez wahania.",
    "said": "U nas wszystko działa, sprzedaż rośnie.",
    "better": [
     "To dobry moment na taką rozmowę. Gdyby jutro odszedł Państwa najlepszy handlowiec, ile z tego wzrostu by zostało?",
     "Cieszę się. Po czym poznaje Pan w połowie kwartału, czy plan się zamknie?"
    ],
    "why": "Nie podważasz jego oceny i nie szukasz problemu na siłę. Pytasz o konkretny scenariusz, w którym sam sprawdzi, na czym ten wzrost stoi."
   },
   {
    "ctx": "Zimny telefon do dyrektora sprzedaży.",
    "said": "Mamy już kogoś od tego.",
    "better": [
     "To dobrze, czyli temat jest dla Was ważny. Co musiałoby się wydarzyć, żebyście chcieli porównać?",
     "Rozumiem. Jedno pytanie i kończę: czego Wam dziś w tej współpracy brakuje?"
    ],
    "why": "Nie atakujesz obecnego dostawcy. Szukasz luki, a jeśli jej nie ma, kończysz rozmowę z klasą."
   },
   {
    "ctx": "Discovery. Pytasz szefa sprzedaży, ile trwa u nich sprzedaż od pierwszej rozmowy do umowy.",
    "said": "Różnie, każdy klient jest inny.",
    "better": [
     "Jasne. To weźmy ostatnią podpisaną umowę: ile minęło od pierwszego kontaktu do podpisu?",
     "A w tym roku najkrócej i najdłużej ile to trwało?"
    ],
    "why": "Na ogólnik nie odpowiadasz kolejnym ogólnym pytaniem. Schodzisz do jednego przypadku albo do skrajnych wartości, bo na takie pytania łatwo odpowiedzieć z pamięci."
   },
   {
    "ctx": "Piąta minuta discovery. Prezes się niecierpliwi.",
    "said": "Proszę po prostu powiedzieć, co Pan proponuje, bez tych pytań.",
    "better": [
     "Mogę, ale usłyszy Pan wtedy to samo, co każdy. Trzy pytania i powiem, czy w ogóle mam Państwu co proponować.",
     "Uczciwie: jeszcze nie wiem. Powiem to za dziesięć minut, a jeśli nie będę miał nic sensownego, też Pan to usłyszy."
    ],
    "why": "Nie ulegasz i nie wchodzisz w prezentację na ślepo. Pokazujesz, czemu pytania służą jemu, i ograniczasz je do konkretnej liczby albo czasu."
   },
   {
    "ctx": "Discovery z właścicielem firmy usługowej. Opowiadasz, jak wygląda diagnoza, a on się krzywi.",
    "said": "Przerabialiśmy to już z firmą doradczą i nic z tego nie zostało.",
    "better": [
     "Dobrze, że Pan o tym mówi. Co po tamtym projekcie zostało w firmie, a co zniknęło miesiąc po wyjeździe doradców?",
     "Rozumiem ostrożność. Po czym poznałby Pan po pierwszym miesiącu, że tym razem idzie inaczej?"
    ],
    "why": "Nie tłumaczysz, czym się różnisz od poprzedników, bo to słyszał już wtedy. Pytasz o tamto doświadczenie i o jego własną miarę, a z odpowiedzi wyjdą warunki, na jakich w ogóle warto zaczynać."
   },
   {
    "ctx": "Dzwonisz, rozmówca odbiera w biegu.",
    "said": "Nie mam teraz czasu.",
    "better": [
     "Jasne. Powiem w 20 sekund, po co dzwonię, a Pan zdecyduje, czy warto do tego wrócić.",
     "Rozumiem. Jutro o 9 czy po 15 będzie lepiej?"
    ],
    "why": "Szanujesz jego czas i dajesz mu kontrolę. Najgorsza odpowiedź to „to tylko chwilka”."
   },
   {
    "ctx": "Początek discovery, zanim poznałeś wielkość zespołu.",
    "said": "Zanim pójdziemy dalej: ile to będzie kosztować?",
    "better": [
     "Powiem przed końcem tej rozmowy. Żeby podać kwotę, a nie widełki, muszę wiedzieć, ilu jest handlowców i na ilu rynkach sprzedajecie.",
     "Widełki mogę podać od razu, dokładną kwotę po dwóch pytaniach. Od czego woli Pan zacząć?"
    ],
    "why": "Nie uciekasz od pytania o cenę, bo unik budzi nieufność. Obiecujesz odpowiedź w konkretnym momencie i mówisz, czego do niej potrzebujesz. Pamiętaj jednak, że jeśli klient zapyta drugi raz, podajesz widełki od razu."
   },
   {
    "ctx": "Negocjacje po wysłaniu oferty. Prezes kładzie warunek.",
    "said": "Jak da Pan dwadzieścia procent rabatu, podpisujemy dziś.",
    "better": [
     "Rabatu za sam podpis nie dam, bo praca zostaje ta sama. Mogę rozłożyć płatność na trzy części, czy to coś zmienia?",
     "A jeśli go nie dam, to nie podpisze Pan wcale, czy podpisze później? Pytam, bo chcę zrozumieć, co naprawdę stoi na przeszkodzie."
    ],
    "why": "Odmawiasz spokojnie i z powodem, a potem dajesz coś innego niż cenę albo sprawdzasz, czy rabat to prawdziwy warunek. Ustępstwo bez wymiany uczy klienta, że pierwsza cena była zawyżona."
   },
   {
    "ctx": "Rozmowa o ofercie. Klient ma na stole drugą propozycję.",
    "said": "Konkurencja zrobi to samo za połowę ceny.",
    "better": [
     "Możliwe. Połóżmy obie oferty obok siebie i sprawdźmy punkt po punkcie, czy to na pewno to samo.",
     "Jeśli zakres jest ten sam i ufa im Pan tak samo, powinien Pan wziąć tańszą. Co sprawia, że jeszcze rozmawiamy?"
    ],
    "why": "Nie krytykujesz konkurenta i nie bronisz własnej ceny. Proponujesz porównanie na faktach albo pytasz o powód, dla którego klient wciąż siedzi przy stole."
   },
   {
    "ctx": "Koniec spotkania ofertowego.",
    "said": "Muszę to przemyśleć.",
    "better": [
     "Oczywiście. Nad którą częścią będzie Pan myślał najdłużej?",
     "Jasne. Co musi Pan wiedzieć za tydzień, czego nie wie Pan dziś?"
    ],
    "why": "„Przemyślę” zwykle kryje konkretną wątpliwość. Lepiej usłyszeć ją teraz niż zgadywać przez miesiąc."
   },
   {
    "ctx": "Klient zaakceptował ofertę, ale chce ruszyć natychmiast.",
    "said": "Potrzebujemy tego na już, najlepiej od poniedziałku.",
    "better": [
     "Od poniedziałku mogę zacząć rozmowy z handlowcami, warsztat realnie za trzy tygodnie. Co się u Państwa dzieje, że termin jest tak ciasny?",
     "Mogę zacząć szybko, ale nie wszystko naraz. Co musi być gotowe najpierw, żeby reszta mogła poczekać?"
    ],
    "why": "Nie obiecujesz terminu, którego nie utrzymasz, i nie odmawiasz. Mówisz, co jest możliwe od razu, i pytasz o przyczynę pośpiechu, bo ona zwykle zmienia kolejność prac."
   },
   {
    "ctx": "Omawiasz ofertę na trzydniowy warsztat z zespołem sprzedaży.",
    "said": "A nie da się tego zrobić w jeden dzień?",
    "better": [
     "Da się. W jeden dzień ustalimy etapy procesu i na tym koniec, a scenariusze rozmów i CRM zostają po Państwa stronie. Czy to Panu wystarczy?",
     "Jeden dzień to inny efekt, nie ten sam w krótszym czasie. Co jest powodem: budżet czy trzy dni bez handlowców przy telefonach?"
    ],
    "why": "Pokazujesz, co konkretnie wypada przy krótszym zakresie, zamiast bronić trzech dni z zasady. Pytanie o powód często odsłania przeszkodę, którą da się obejść inaczej niż cięciem."
   },
   {
    "ctx": "Dzwonisz po decyzję w sprawie oferty na diagnozę.",
    "said": "Wybraliśmy inną firmę.",
    "better": [
     "Dziękuję, że mówi Pan wprost. Powodzenia w projekcie, a jeśli znajdzie Pan kiedyś dwie minuty, chętnie usłyszę, co przeważyło.",
     "Rozumiem, dobrze, że decyzja zapadła. Czy mogę odezwać się za pół roku i zapytać, jak poszło?"
    ],
    "why": "Przyjmujesz decyzję bez kontroferty i bez żalu w głosie. Prosisz najwyżej o informację zwrotną albo zgodę na kontakt, a sposób, w jaki przegrywasz, klient zapamięta."
   },
   {
    "ctx": "Discovery z prezesem firmy IT.",
    "said": "CRM u nas nie działa, handlowcy go po prostu nie wypełniają.",
    "better": [
     "A co mają z tego, że go wypełnią?",
     "Kto i do czego używa dziś tych danych?"
    ],
    "why": "Zamiast przytakiwać objawowi, pytasz o przyczynę. Jedno krótkie pytanie często robi więcej niż pięć minut wyjaśnień."
   },
   {
    "ctx": "Szef sprzedaży jest przekonany do oferty, ale nie on podpisuje.",
    "said": "Mnie się podoba, ale musi to jeszcze zatwierdzić zarząd.",
    "better": [
     "Jasne. Kto w zarządzie będzie miał najwięcej pytań i o co zapyta?",
     "Co mogę przygotować, żeby nie musiał Pan bronić tego sam? Mogę też przyjść na piętnaście minut i odpowiedzieć na pytania."
    ],
    "why": "Nie czekasz biernie na wynik spotkania, na którym Cię nie będzie. Pomagasz swojemu rozmówcy przygotować się na pytania albo proponujesz, że odpowiesz na nie sam."
   },
   {
    "ctx": "Warsztat z zespołem. Handlowiec z najlepszym wynikiem siedzi z założonymi rękami.",
    "said": "Ja mam wyniki, mnie to nie dotyczy.",
    "better": [
     "Masz, widziałem liczby. Dlatego chcę, żebyś pokazał, jak prowadzisz pierwszą rozmowę, bo reszta nie ma skąd tego wziąć.",
     "Zgoda, Twojego sposobu nie ruszam. Powiedz tylko, co z niego da się przekazać komuś, kto pracuje tu od miesiąca."
    ],
    "why": "Uznajesz jego wynik i dajesz mu rolę zamiast lekcji. Najlepszy handlowiec przestaje się bronić, kiedy widzi, że nikt nie chce go poprawiać."
   },
   {
    "ctx": "Pierwsze minuty warsztatu. Jeden z handlowców rzuca przez salę.",
    "said": "A Ty w ogóle kiedyś sprzedawałeś, czy tylko o tym opowiadasz?",
    "better": [
     "Dwadzieścia lat, w tym sporo telefonów, po których nikt nie oddzwonił. Wybierz najtrudniejszego klienta z tego miesiąca i przejdźmy tę rozmowę razem.",
     "Dobre pytanie, sam bym je zadał. Sprzedawałem i dalej sprzedaję, a czy coś z tego Ci się przyda, ocenisz po pierwszej godzinie."
    ],
    "why": "Odpowiadasz krótko i bez urazy, a potem proponujesz sprawdzian na ich własnym przypadku. Lista osiągnięć brzmiałaby jak obrona, wspólna praca nad trudnym klientem przekonuje szybciej."
   },
   {
    "ctx": "Spotkanie networkingowe, ktoś pyta z grzeczności.",
    "said": "A czym Pan się właściwie zajmuje?",
    "better": [
     "Sprawiam, że sprzedaż w firmie przestaje zależeć od jednej osoby. U Was od kogo dziś zależy?",
     "Porządkuję sprzedaż w firmach, które urosły szybciej niż ich proces. A Pan?"
    ],
    "why": "Jedno zdanie o efekcie, bez nazwy stanowiska, i pytanie zwrotne. Rozmowa przechodzi na niego."
   },
   {
    "ctx": "Rozmowa z kierownikiem zespołu sprzedaży przed startem wdrożenia. Mówi to półżartem.",
    "said": "Wiadomo, szef Cię ściągnął, żeby nas kontrolować.",
    "better": [
     "Rozumiem, że tak to może wyglądać. Ustalmy od razu: co z tego, co mi powiesz, ma zostać między nami?",
     "Kontrolować Was może bez mojej pomocy. Mnie interesuje, gdzie Twoi ludzie tracą najwięcej czasu, i od tego chcę zacząć."
    ],
    "why": "Nie zaprzeczasz gorliwie, bo to tylko potwierdza podejrzenie. Nazywasz obawę i ustalasz zasady poufności albo pokazujesz, czym naprawdę się zajmiesz."
   },
   {
    "ctx": "Ustalasz z kierownikiem sprzedaży termin całodniowego warsztatu.",
    "said": "Nie mogę zdjąć ludzi z telefonów na cały dzień.",
    "better": [
     "Rozumiem, dzień bez telefonów kosztuje. Mogę podzielić to na dwa poranki po trzy godziny. Które dni są u Was najspokojniejsze?",
     "To zawęźmy skład. Kto musi być na sali, żeby ustalenia miały sens, a kto może dostać podsumowanie?"
    ],
    "why": "Traktujesz jego ograniczenie poważnie i szukasz innego układu, zamiast przekonywać, że warsztat jest ważniejszy niż telefony. Kierownik, któremu pomogłeś chronić wynik, będzie potem po Twojej stronie."
   },
   {
    "ctx": "Koniec warsztatu, zbierasz opinie. Jeden z handlowców mówi głośno to, co myśli reszta.",
    "said": "Fajnie było, ale w poniedziałek i tak wszystko wróci do starego.",
    "better": [
     "Pewnie tak, jeśli spróbujecie zmienić wszystko naraz. Wybierz jedną rzecz z dzisiaj, którą zrobisz w poniedziałek przy pierwszym telefonie.",
     "Masz rację, zwykle tak to się kończy. Co musiałoby się wydarzyć w pierwszym tygodniu, żeby tym razem nie wróciło?"
    ],
    "why": "Zgadzasz się z ryzykiem, bo jest prawdziwe, i od razu zmniejszasz zadanie do jednego kroku albo pytasz o warunek. Zapewnienie, że będzie inaczej, nikogo by nie przekonało."
   },
   {
    "ctx": "Warsztat z zespołem sprzedaży. Najstarszy stażem handlowiec przerywa.",
    "said": "To się u nas nie sprawdzi.",
    "better": [
     "Możliwe. Co już próbowaliście i na czym się to wyłożyło?",
     "Chcę to usłyszeć. Co konkretnie nie zadziała u Waszych klientów?"
    ],
    "why": "Nie wchodzisz w spór o rację. Zamieniasz opór w informację i pokazujesz, że jego doświadczenie się liczy."
   },
   {
    "ctx": "Faktura za pierwszy etap jest trzy tygodnie po terminie. Dzwonisz do prezesa.",
    "said": "Faktura? Pewnie leży w księgowości, zapłacimy niedługo.",
    "better": [
     "Dziękuję. Żebym nie musiał wracać do tematu: którego dnia przelew wyjdzie?",
     "Rozumiem. Termin minął trzy tygodnie temu, więc poproszę o konkretną datę, a drugi etap zaczniemy po zaksięgowaniu wpłaty."
    ],
    "why": "„Niedługo” zamieniasz na datę, spokojnie i bez wyrzutów. Druga wersja łączy płatność z dalszą pracą. Pamiętaj jednak, że sięgasz po nią dopiero wtedy, gdy sama prośba o datę nie zadziałała."
   },
   {
    "ctx": "Trwa wdrożenie w dziale sprzedaży. Prezes zagaduje Cię po spotkaniu.",
    "said": "Przy okazji przeszkoli Pan też nasz dział obsługi klienta, prawda?",
    "better": [
     "Chętnie, to osobny temat poza naszą umową. Do piątku wyślę zakres i cenę, a Pan zdecyduje.",
     "Mogę, pytanie tylko, kosztem czego. Robimy to zamiast warsztatu z ofertowania czy jako dodatkowe zlecenie?"
    ],
    "why": "Nie odmawiasz i nie zgadzasz się za darmo. Nazywasz prośbę nowym zakresem i dajesz klientowi wybór, zanim „przy okazji” stanie się zwyczajem."
   },
   {
    "ctx": "Spotkanie statusowe po pierwszym miesiącu wdrożenia. Prezes jest wyraźnie niezadowolony.",
    "said": "Minął miesiąc i ja nie widzę żadnych efektów.",
    "better": [
     "Dobrze, że mówi Pan to teraz. Na pierwszy miesiąc umówiliśmy się na trzy rzeczy, przejdźmy je po kolei i zobaczmy, czego brakuje.",
     "Jakiego efektu spodziewał się Pan po miesiącu? Chcę sprawdzić, czy mierzymy to samo."
    ],
    "why": "Nie bronisz się i nie przepraszasz na zapas. Wracasz do ustaleń albo pytasz o oczekiwanie, bo zarzut braku efektów często wynika z dwóch różnych miar sukcesu. Pamiętaj jednak, że jeśli coś zawaliłeś, mówisz to pierwszy."
   },
   {
    "ctx": "Kończysz diagnozę i liczyłeś na etap wdrożenia. Właściciel firmy ma inny plan.",
    "said": "Na tym kończymy, dalej poradzimy sobie sami.",
    "better": [
     "Rozumiem, to Państwa decyzja. Zostawię listę rzeczy do dopilnowania w pierwszych trzech miesiącach, żeby ustalenia się nie rozmyły.",
     "Dobrze. Zróbmy jeszcze jedno spotkanie zamykające, na którym przekażę wszystko kierownikowi sprzedaży, i na tym kończę."
    ],
    "why": "Przyjmujesz decyzję bez dosprzedawania i dbasz o to, żeby klient dał sobie radę bez Ciebie. Dobrze zamknięty projekt częściej wraca poleceniem niż projekt przedłużany na siłę."
   },
   {
    "ctx": "Klient po raz trzeci odwołuje termin warsztatu, tym razem dwa dni przed.",
    "said": "Musimy znowu przełożyć, mamy pilny przetarg.",
    "better": [
     "Przełożymy. To trzeci raz, więc zapytam wprost: czy ten projekt jest nadal dla Państwa ważny, czy lepiej go zawiesić?",
     "Rozumiem, przetarg ma pierwszeństwo. Ustalmy jeden termin, którego już nie ruszamy, a jeśli takiego nie ma, wróćmy do tematu po wakacjach."
    ],
    "why": "Nie robisz wyrzutów i nie udajesz, że nic się nie dzieje. Nazywasz wzorzec i dajesz klientowi uczciwe wyjście, bo zawieszony projekt jest lepszy niż ciągnięty bez przekonania."
   }
  ]
 }
};
