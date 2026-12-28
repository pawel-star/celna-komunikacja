/* Baza scenariuszy. Każdy wpis: ctx (sytuacja), said (słaba fraza albo słowa drugiej osoby), better (dwie mocniejsze wersje), why (mechanizm). */
const DATA = {
 "codzien": {
  "fraza": [
   {
    "ctx": "Znajomi wychodzą od Was po kolacji. W drzwiach słyszysz: „Dzięki za miły wieczór”.",
    "said": "Nie ma za co.",
    "better": [
     "Cała przyjemność po naszej stronie.",
     "Dla takich wieczorów warto gotować. Powtórzmy to przed świętami."
    ],
    "why": "„Nie ma za co” unieważnia to, co dałeś. Odpowiedź, która przyjmuje podziękowanie, zostawia wrażenie, że wieczór miał dla Ciebie wartość."
   },
   {
    "ctx": "Piszesz do kolegi ze studiów, z którym nie rozmawiałeś od pięciu lat.",
    "said": "Pewnie mnie już nie pamiętasz, ale spróbuję.",
    "better": [
     "Cześć, Tomek. Widziałem, że otworzyłeś własną pracownię. Jak Ci się żyje na swoim?",
     "Znalazłem zdjęcie z naszego wyjazdu w Bieszczady i od razu pomyślałem, żeby się odezwać. Co u Ciebie?"
    ],
    "why": "Zaczynając od tłumaczenia się, sam umniejszasz powód, dla którego piszesz. Jedno konkretne zdanie pokazuje, że naprawdę o nim pomyślałeś, i daje mu łatwy temat."
   },
   {
    "ctx": "Zaproponowałeś przyjacielowi wspólny wyjazd na narty, a on od trzech dni nie odpisuje.",
    "said": "Halo, żyjesz? Widzę, że mnie olewasz.",
    "better": [
     "Rezerwację muszę potwierdzić do piątku. Jedziesz z nami czy tym razem odpuszczasz?",
     "Jeśli tydzień Cię przejechał, to spokojnie. Daj znać do piątku, wtedy potwierdzam nocleg."
    ],
    "why": "Wyrzut zmusza go do tłumaczenia się. Termin i proste pytanie dają mu łatwą odpowiedź, a Ty wiesz, na czym stoisz."
   },
   {
    "ctx": "Rano po imprezie u znajomych, na której sporo mówiłeś, piszesz do gospodarzy.",
    "said": "Mam nadzieję, że Was wczoraj nie zanudziłem.",
    "better": [
     "Dobrze się wczoraj bawiłem. Do dziś śmieję się z historii o Waszym sąsiedzie.",
     "Dzięki za wczoraj. Następnym razem zapraszamy my, pasuje Wam pierwsza sobota marca?"
    ],
    "why": "Takim zdaniem prosisz o pocieszenie zamiast powiedzieć, jak Tobie było. Kiedy mówisz wprost, że wieczór Ci się podobał, gospodarze wiedzą, że było warto."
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
    "ctx": "Wchodzisz do restauracji dziesięć minut po czasie. Znajomi już siedzą.",
    "said": "Sorry za spóźnienie.",
    "better": [
     "Dzięki, że poczekaliście. Pierwsza kolejka jest moja.",
     "Dziękuję za cierpliwość. Co już zamówiliście?"
    ],
    "why": "Przeprosiny stawiają Cię w roli winnego, podziękowanie docenia tych, którzy czekali. Pamiętaj jednak, że przy poważnym spóźnieniu zwykłe „przepraszam” jest na miejscu."
   },
   {
    "ctx": "Siostra pisze Ci wieczorem, że miała fatalny dzień w pracy.",
    "said": "Nie przejmuj się, będzie dobrze.",
    "better": [
     "Brzmi jak dzień do wymazania. Chcesz o tym opowiedzieć, czy wolisz, żebym Cię czymś rozśmieszył?",
     "Współczuję. Co Cię dziś najbardziej wymęczyło?"
    ],
    "why": "„Nie przejmuj się” zamyka temat, zanim ona zdąży cokolwiek powiedzieć. Pytanie pokazuje, że chcesz posłuchać, a nie zbyć sprawę."
   },
   {
    "ctx": "W dniu umówionego squasha z kolegą chcesz potwierdzić spotkanie.",
    "said": "To co, dzisiaj aktualne, czy coś Ci wypadło?",
    "better": [
     "Kort mam na 19. Do zobaczenia wieczorem.",
     "Widzimy się o 19 przy recepcji. Rakietę dla Ciebie biorę."
    ],
    "why": "Pytając, czy coś wypadło, sam podsuwasz wymówkę. Potwierdzenie z godziną pokazuje, że Ty na pewno będziesz, i zostawia mu tylko zwykłe „do zobaczenia”."
   },
   {
    "ctx": "Od tygodnia wymieniasz z bratem długie wiadomości o prezencie dla rodziców i nic z tego nie wynika.",
    "said": "Nie wiem, czy masz czas, ale może kiedyś zadzwonię?",
    "better": [
     "Łatwiej to obgadać, niż opisać. Zadzwonię o 20, pasuje?",
     "Dziesięć minut rozmowy i mamy to z głowy. Dzisiaj wieczorem czy jutro rano?"
    ],
    "why": "„Może kiedyś” nie jest propozycją, więc nic po nim nie następuje. Godzina i krótkie uzasadnienie wystarczą, żeby sprawa ruszyła."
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
    "ctx": "Dobrze Ci się rozmawia z nowym sąsiadem i chcesz zaprosić go z żoną.",
    "said": "Może kiedyś do nas wpadniecie, jak będziecie mieli czas?",
    "better": [
     "W sobotę robimy grilla. Przyjdźcie o 17.",
     "Chcemy Was lepiej poznać. Kolacja u nas w piątek albo w sobotę, który dzień Wam pasuje?"
    ],
    "why": "„Kiedyś” to formuła grzecznościowa, której nikt nie traktuje jak zaproszenia. Dzień i godzina pokazują, że naprawdę Ci zależy, a odpowiedź sprowadza się do „tak” albo „inny termin”."
   },
   {
    "ctx": "Przyjaciel pisze, że jednak nie da rady w piątek, bo coś mu wypadło.",
    "said": "Spoko, nic się nie stało, jak coś to daj znać.",
    "better": [
     "Szkoda, liczyłem na ten piątek. Wtorek albo środa?",
     "Rozumiem. Podaj dzień, który Ci pasuje, a ja się dopasuję."
    ],
    "why": "„Jak coś to daj znać” przerzuca na niego cały wysiłek i spotkanie zwykle przepada. Możesz powiedzieć, że Ci szkoda, i od razu podać dwa terminy."
   },
   {
    "ctx": "Przeprowadzasz się w sobotę i chcesz poprosić kolegę o pomoc.",
    "said": "Głupio mi prosić, pewnie masz swoje plany, ale może byś pomógł?",
    "better": [
     "Przeprowadzam się w sobotę. Pomożesz mi od 9 do 12? Stawiam obiad.",
     "Potrzebuję Twojej pomocy przy przeprowadzce. Sobota rano, trzy godziny. Dasz radę?"
    ],
    "why": "Kiedy prosisz i z góry przepraszasz, druga osoba musi najpierw Cię uspokajać. Prośba z zakresem i godzinami pozwala uczciwie odpowiedzieć „tak” albo „nie”."
   },
   {
    "ctx": "Wspólna znajoma przedstawia Ci na domówce swoją koleżankę z pracy. Ta podaje rękę i mówi swoje imię.",
    "said": "Miło mi.",
    "better": [
     "Paweł. Marta mówiła, że to Ty wyciągnęłaś ich w zeszłym roku na Rysy. Jak było?",
     "Paweł. Skąd znasz gospodarzy?"
    ],
    "why": "„Miło mi” kończy powitanie i zostawia Was w ciszy. Imię i jedno pytanie dają drugiej osobie coś, od czego łatwo zacząć."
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
    "ctx": "Spotykasz na mieście znajomego, którego nie widziałeś od roku.",
    "said": "Co tam słychać?",
    "better": [
     "Ostatnio mówiłeś o budowie domu. Na jakim jesteście etapie?",
     "Co Cię ostatnio najbardziej zajmuje?"
    ],
    "why": "Na „co słychać” ludzie odpowiadają „po staremu” i rozmowa gaśnie. Pytanie o konkretną sprawę pokazuje, że pamiętasz, o czym rozmawialiście."
   },
   {
    "ctx": "Rozmawiasz od kwadransa na imprezie z kimś nowo poznanym i nagle zapada cisza.",
    "said": "No i tak… nie wiem, co jeszcze powiedzieć.",
    "better": [
     "Wróćmy do Lizbony. Co Cię tam zatrzymało na całe pół roku?",
     "Zgubiłem wątek, bo się zasłuchałem. Na czym skończyliśmy?"
    ],
    "why": "Komentowanie ciszy tylko ją wydłuża. Wystarczy wrócić do czegoś, co ta osoba już powiedziała, bo to znak, że słuchałeś."
   },
   {
    "ctx": "Rozmawiasz chwilę z kimś na imprezie. Ta osoba uśmiecha się i mówi, że wraca już do znajomych.",
    "said": "A, okej, sorry, że zawracałem głowę.",
    "better": [
     "Jasne. Miło było Cię poznać, baw się dobrze.",
     "Dzięki za rozmowę. Miłego wieczoru."
    ],
    "why": "Przepraszając za rozmowę, sugerujesz, że była kłopotem. Spokojne pożegnanie zostawia dobre wrażenie i nikogo nie stawia w niezręcznej sytuacji."
   },
   {
    "ctx": "Sobotni targ śniadaniowy. Przy stoisku z serami stoi obok Ciebie kobieta, która wybiera bez wahania, a Ty chcesz poprosić o radę.",
    "said": "Głupie pytanie, ale wie pani może, co tu jest dobre?",
    "better": [
     "Wybiera pani jak ktoś, kto wie, co brać. Co pani poleca?",
     "Jestem tu pierwszy raz i trochę się gubię. Od którego sera zacząć?"
    ],
    "why": "Nazywając własne pytanie głupim, każesz rozmówcy zaprzeczać. Lepiej powiedzieć, czemu pytasz właśnie tę osobę, bo wtedy chętniej pomoże."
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
    "ctx": "Znajoma mówi Ci po kolacji, że świetnie się z Tobą rozmawia.",
    "said": "Eee, przesadzasz.",
    "better": [
     "Dziękuję, miło to słyszeć.",
     "Dzięki. Z Wami to akurat łatwe."
    ],
    "why": "Odrzucając komplement, podważasz ocenę osoby, która go powiedziała. Wystarczy przyjąć go jednym zdaniem."
   },
   {
    "ctx": "Na imprezie ktoś nowo poznany pyta, co lubisz robić po pracy.",
    "said": "A, nic specjalnego, takie tam.",
    "better": [
     "W soboty rano jeżdżę rowerem nad Wartę, zanim miasto wstanie.",
     "Ostatnio uczę się piec chleb. Trzy zakalce za mną, czwarty dobrze rokuje."
    ],
    "why": "„Nic specjalnego” zamyka rozmowę i nie daje punktu zaczepienia. Jeden konkretny obraz wystarczy, żeby ktoś mógł o coś dopytać."
   },
   {
    "ctx": "Umawiasz się z przyjaciółmi na sobotę i pada pytanie, dokąd idziecie.",
    "said": "Mnie obojętnie, wybierzcie Wy.",
    "better": [
     "Znam małą gruzińską knajpę na Łazarzu. Zarezerwuję stolik na 19.",
     "Mam dwa pomysły: wino na Śródce albo spacer nad Maltą i kawa. Co wolicie?"
    ],
    "why": "„Obojętnie” brzmi jak brak zdania i zrzuca decyzję na innych. Propozycja albo dwa warianty do wyboru zdejmują z grupy najtrudniejszą część."
   },
   {
    "ctx": "Kolacja z przyjacielem, który miesiąc temu pomógł Ci przy remoncie. Kelner kładzie rachunek na stole.",
    "said": "To jak robimy, na pół czy jak?",
    "better": [
     "Dzisiaj ja zapraszam. To za tamtą sobotę z wiertarką.",
     "Kolacja jest moja. Ty stawiasz następnym razem."
    ],
    "why": "Pytanie o podział robi z rachunku temat do negocjacji. Krótkie „ja zapraszam” z powodem zamyka sprawę i przy okazji dziękuje za pomoc."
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
    "ctx": "Na weselu dobrze Ci się rozmawiało z kuzynem panny młodej, który też biega. Rozmowa się kończy.",
    "said": "To może się jeszcze kiedyś zgadamy.",
    "better": [
     "Dobrze się z Tobą rozmawia. Daj numer, odezwę się przed poznańskim półmaratonem.",
     "Szkoda byłoby na tym skończyć. Jak Cię znajdę?"
    ],
    "why": "„Kiedyś się zgadamy” oznacza w praktyce, że się nie zgadacie. Prośba o kontakt i powód, żeby się odezwać, zamieniają dobrą rozmowę w znajomość."
   },
   {
    "ctx": "Na kolacji ze znajomymi opowiadasz dłuższą historię i orientujesz się, że mówisz już od kilku minut.",
    "said": "Przepraszam, zanudzam Was swoimi historiami.",
    "better": [
     "Dość o mnie. Teraz Wy: jak było w Gruzji?",
     "Rozgadałem się. Twoja kolej, Aniu, co z tą przeprowadzką?"
    ],
    "why": "Przeprosiny zmuszają resztę do zapewniania, że nie nudzisz. Oddanie głosu konkretnym pytaniem załatwia sprawę bez umniejszania sobie."
   },
   {
    "ctx": "Kolega prosi, żebyś w weekend pomógł mu malować mieszkanie, a Ty masz już zajętą sobotę i niedzielę.",
    "said": "No nie wiem, zobaczę, może się uda.",
    "better": [
     "W ten weekend nie dam rady. Mogę przyjść w środę po pracy na trzy godziny.",
     "Tym razem nie pomogę, mam zajęte oba dni. Daj znać, jeśli coś zostanie na przyszły tydzień."
    ],
    "why": "„Zobaczę” zostawia go bez odpowiedzi i bez planu. Jasna odmowa razem z tym, co możesz dać, jest uczciwsza i pozwala mu poszukać innej pomocy."
   },
   {
    "ctx": "Na rodzinnym obiedzie ciocia pyta, dlaczego odszedłeś z etatu.",
    "said": "A, długa historia, nie ma o czym gadać.",
    "better": [
     "Chciałem sam wybierać, z kim pracuję. Zarabiam nierówno, ale wstaję chętniej.",
     "Opowiem Ci, ale to temat na dłuższą kawę. Dziś wolę posłuchać, jak było w sanatorium."
    ],
    "why": "Zbywając pytanie, sugerujesz, że jest w tym coś do ukrycia. Dwa spokojne zdania albo uczciwe przełożenie tematu zamykają sprawę bez napięcia."
   },
   {
    "ctx": "Od kilku tygodni mijacie się z partnerką w biegu i zaczyna Ci to doskwierać.",
    "said": "Ty nigdy nie masz dla mnie czasu.",
    "better": [
     "Brakuje mi Ciebie w tygodniu. Ustalmy jeden wieczór tylko dla nas, bez telefonów.",
     "Chcę mieć z Tobą więcej czasu. Co możemy w tym miesiącu zdjąć z kalendarza?"
    ],
    "why": "„Nigdy” to zarzut i ona zacznie się bronić, zamiast Cię usłyszeć. Kiedy mówisz, czego Ci brakuje, i od razu coś proponujesz, rozmawiacie o tym, jak to zmienić."
   },
   {
    "ctx": "Na urodzinach znajomego ktoś pyta, czym się zajmujesz.",
    "said": "Jestem konsultantem sprzedaży.",
    "better": [
     "Naprawiam firmom sprzedaż, żeby nie wisiała na jednym człowieku. Brzmi poważnie, ale w praktyce dużo słucham.",
     "Zawodowo zadaję ludziom niewygodne pytania. Prywatnie staram się tego nie robić przed deserem."
    ],
    "why": "Nazwa stanowiska nic nie mówi komuś spoza branży. Jedno zdanie o tym, co faktycznie robisz, daje rozmówcy coś, o co może dopytać."
   },
   {
    "ctx": "Wieczór z przyjacielem trwa w najlepsze i chcesz mu powiedzieć, że dobrze się bawisz.",
    "said": "Fajnie się z Tobą gada.",
    "better": [
     "Od godziny nie spojrzałem na telefon. Rzadko mi się to zdarza.",
     "Brakowało mi takich rozmów. Róbmy to raz w miesiącu, pierwszy czwartek?"
    ],
    "why": "„Fajnie się gada” pasuje do każdej rozmowy. Konkretny dowód albo propozycja powtórki mówią to samo, tylko wiarygodnie."
   },
   {
    "ctx": "Od roku mijasz tego samego człowieka na basenie. Dziś stoicie obok siebie w szatni i chcesz się wreszcie przedstawić.",
    "said": "Nie chcę przeszkadzać, ale…",
    "better": [
     "Cześć, jestem Paweł. Widujemy się tu od roku i wypada się wreszcie przedstawić.",
     "Paweł. Pływasz zawsze o szóstej rano, prawda? Podziwiam, mnie się to udaje raz w tygodniu."
    ],
    "why": "Zaczynając od usprawiedliwienia, sam nazywasz siebie kłopotem. Imię i jedno zdanie o tym, skąd się znacie, w zupełności wystarczą."
   },
   {
    "ctx": "Sąsiadka z naprzeciwka odebrała za Ciebie paczkę i przyniosła ją wieczorem.",
    "said": "Dzięki, nie trzeba było.",
    "better": [
     "Dziękuję, uratowała mi pani dzień. Czekałem na tę paczkę od tygodnia.",
     "Bardzo dziękuję. Gdyby pani kiedyś potrzebowała tego samego, proszę dzwonić do nas śmiało."
    ],
    "why": "„Nie trzeba było” brzmi tak, jakby przysługa była niepotrzebna. Powiedz, co Ci dała, a ta osoba będzie wiedziała, że jej wysiłek miał sens."
   }
  ],
  "konkret": [
   {
    "ctx": "Znajomy przyszedł na kolację w marynarce wyraźnie szytej na miarę.",
    "said": "Dobrze wyglądasz.",
    "better": [
     "Ta marynarka leży, jakby ją szyto na Tobie. Gdzie ją robiłeś?",
     "Mało kto dobiera rzeczy tak, że widać w tym charakter."
    ],
    "why": "„Dobrze wyglądasz” pasuje do każdego. Szczegół, który ktoś wybrał sam, mówi mu, że naprawdę patrzysz."
   },
   {
    "ctx": "Znajomy wygłosił na weselu brata krótki toast: jedno wspomnienie i jedno życzenie.",
    "said": "Fajny toast.",
    "better": [
     "Minuta, jedno wspomnienie z dzieciństwa i cała sala miała mokre oczy. Długo to układałeś?",
     "Opowiedziałeś o bracie jedną historię zamiast listy zalet. Dlatego wszyscy to zapamiętają."
    ],
    "why": "Nazywasz to, co w toaście zadziałało, więc widać, że słuchałeś. Taka pochwała jest dla mówcy cenniejsza niż ogólne „fajnie”."
   },
   {
    "ctx": "Znajoma pokazuje na kolacji krzywy, ręcznie robiony kubek. Od roku chodzi na zajęcia z ceramiki.",
    "said": "Widzę, że masz ciekawe hobby.",
    "better": [
     "Ten kubek jest Twojej roboty? Ile poszło do kosza, zanim wyszedł ten?",
     "Lepisz z gliny, czyli masz cierpliwość do rzeczy, co nie wychodzą od razu. Od czego się to zaczęło?"
    ],
    "why": "„Ciekawe hobby” pasuje do każdego zajęcia. Pytanie o nieudane kubki pokazuje, że rozumiesz, ile za tym stoi prób."
   },
   {
    "ctx": "Zapytałeś kolegę o przeprowadzkę do Gdańska, a on odpowiedział długą, przemyślaną wiadomością.",
    "said": "Dzięki za info.",
    "better": [
     "Odpisałeś mi trzema akapitami zamiast „jest okej”. Doceniam, bo wiem, że to zajęło czas.",
     "Po tej historii z Gdańskiem mam jeszcze trzy pytania i wolę je zadać przy piwie. Będziesz w Poznaniu przed świętami?"
    ],
    "why": "Nazywasz wysiłek, jaki włożył w odpowiedź, zamiast kwitować ją jednym słowem. Druga wersja zamienia wdzięczność w konkretną propozycję."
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
    "ctx": "Szwagier opowiada o swojej pracy w warsztacie stolarskim i wyraźnie się ożywia.",
    "said": "Fajną masz pracę.",
    "better": [
     "Zmienia Ci się głos, kiedy o tym mówisz. Widać, że to lubisz.",
     "Mówisz o tym tak, że mam ochotę zmienić zawód."
    ],
    "why": "Doceniasz jego, a nie zawód. Obserwację zachowania trudno podrobić, więc brzmi szczerze."
   },
   {
    "ctx": "Znajoma poleca Ci książki i przyznaje, że jednej głośnej powieści nie skończyła i się tego nie wstydzi.",
    "said": "Też lubię czytać.",
    "better": [
     "Rzadko kto przyznaje się do porzuconej książki. Rzuciłaś ją z ulgą czy z wyrzutami sumienia?",
     "Reportaż obok kryminału, czyli czytasz to, co Cię ciekawi, a nie to, co wypada. Co Cię ostatnio trzymało do rana?"
    ],
    "why": "„Też lubię” mówi o Tobie, a nie o niej. Zauważony szczegół pokazuje, co Ci się spodobało w jej sposobie myślenia."
   },
   {
    "ctx": "Zaproponowałeś sąsiadowi, żebyście wspólnie postawili płot. Odpisał: „Dzięki, ale w tym roku nie mam na to budżetu”.",
    "said": "Szkoda, myślałem, że się dogadamy.",
    "better": [
     "Dzięki, że piszesz wprost. Wróćmy do tematu wiosną.",
     "Doceniam jasną odpowiedź. Postawię na razie swoją część, resztę obgadamy, kiedy będziesz gotowy."
    ],
    "why": "Zamiast robić wyrzut, doceniasz to, że dostałeś jasną odpowiedź. Sąsiadami będziecie jeszcze długo, więc lepiej zostawić temat otwarty niż urażony."
   },
   {
    "ctx": "Mama, która zawsze pisze SMS-y, pierwszy raz nagrała Ci wiadomość głosową.",
    "said": "Fajnie, że się nagrałaś.",
    "better": [
     "Nagrałaś się i od razu słyszę, w jakim jesteś humorze. Dużo lepsze niż SMS.",
     "Słuchałem Twojej wiadomości w aucie dwa razy. Nagrywaj częściej, lubię słyszeć Twój głos."
    ],
    "why": "Mówisz, co konkretnie dała Ci ta wiadomość, więc mama wie, że warto to powtórzyć. Ogólne „fajnie” tego nie załatwia."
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
    "ctx": "Przyjaciel śmieje się głośno, bez krępowania się.",
    "said": "Wesoły z Ciebie człowiek.",
    "better": [
     "Śmiejesz się tak, że stolik obok też się uśmiecha.",
     "Przy Tobie nawet słaby żart brzmi dobrze, bo śmiejesz się całym sobą."
    ],
    "why": "Opisujesz efekt, jaki jego śmiech ma na innych, zamiast przyklejać mu etykietę. Taki komplement zostaje w pamięci, bo jest tylko o nim."
   },
   {
    "ctx": "Bar. Kolega wypytuje barmana o gin tak, że widać, że się zna.",
    "said": "Widzę, że znasz się na drinkach.",
    "better": [
     "Zadałeś barmanowi takie pytanie, że aż się wyprostował. Co mi polecisz, skoro wiesz, co tu jest dobre?",
     "Zamawiasz bez patrzenia w kartę. Wybierz dziś też dla mnie."
    ],
    "why": "Opisujesz scenę, którą widziałeś, a nie wystawiasz ocenę. Prośba o polecenie pozwala mu z tej wiedzy skorzystać."
   },
   {
    "ctx": "Domówka. Znajoma opowiada w kuchni historię o promie i zepsutym samochodzie, a wszyscy przestali rozmawiać i słuchają.",
    "said": "Fajnie opowiadasz.",
    "better": [
     "Zrobiłaś pauzę dokładnie przed puentą i cała kuchnia czekała. Tego się nie da nauczyć z książki.",
     "Przyszedłem tu po lód i zostałem na dwadzieścia minut przez Twoją historię. Co się w końcu stało z tym samochodem?"
    ],
    "why": "Wskazujesz moment, w którym jej opowieść zadziałała. To pokazuje, że słuchałeś uważnie, a nie tylko grzecznie."
   },
   {
    "ctx": "Zebranie wspólnoty mieszkaniowej. Sąsiadka powiedziała zarządcy, że się z nim nie zgadza, spokojnie i z argumentem. Po zebraniu stoicie obok siebie na klatce.",
    "said": "Dobrze pani powiedziała.",
    "better": [
     "Powiedziała mu pani, że się nie zgadza, i zrobiła to tak, że zaczął notować. Rzadko widzę, żeby ktoś to umiał.",
     "Pół sali myślało to samo, a odezwała się pani. Dziękuję, bo ten remont dotyczy też mojego piętra."
    ],
    "why": "Mówisz, co dokładnie zrobiła i jaki to dało efekt. Dzięki temu pochwała brzmi jak obserwacja, a nie uprzejmość."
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
    "ctx": "To przyjaciel wybrał miejsce na spotkanie i jest naprawdę dobre.",
    "said": "Fajne miejsce.",
    "better": [
     "Dobrze wybierasz. Sam bym tu nie trafił, a już wiem, że wrócę.",
     "Po tym miejscu widzę, że masz nosa. Następnym razem też Ty wybierasz."
    ],
    "why": "Chwalisz jego wybór, a nie lokal. To on poświęcił czas na szukanie i to chce usłyszeć."
   },
   {
    "ctx": "Wesele w rodzinie. Kuzynka wyciągnęła na parkiet starszego wujka, a potem pół stołu.",
    "said": "Świetnie tańczysz.",
    "better": [
     "Wyciągnęłaś na parkiet wujka, a on siedział przy stole cały wieczór. Przy Tobie ludziom się chce.",
     "Bez Ciebie nasz stół przesiedziałby całe wesele. Dzięki, że nas ruszyłaś."
    ],
    "why": "Nie oceniasz tańca, tylko nazywasz to, co zrobiła dla innych. Taką rzecz rzadko ktoś zauważa na głos."
   },
   {
    "ctx": "Pub. Kelner wylał Twojemu koledze pół piwa na stół i zaczął nerwowo przepraszać, a kolega go uspokoił i sam sięgnął po serwetki.",
    "said": "Miły jesteś.",
    "better": [
     "Kelner wylał Ci piwo na stół, a Ty jeszcze jego uspokajałeś. Dużo to mówi o człowieku.",
     "Widziałem, jak zareagowałeś na tę wpadkę. Większość przewróciłaby oczami, a Ty mu uratowałeś wieczór."
    ],
    "why": "„Miły” to etykieta, a opis konkretnej reakcji jest dowodem. Kolega dowiaduje się, co dokładnie w jego zachowaniu zrobiło na Tobie wrażenie."
   },
   {
    "ctx": "Pub quiz. Po grze mijasz kapitana drużyny, która wygrała z Wami o punkt.",
    "said": "Dobrzy jesteście.",
    "better": [
     "To pytanie o stolice wziąłeś w trzy sekundy, szacunek.",
     "Przegraliśmy z Wami o punkt i nie mam żalu. Odpowiedź o Burkina Faso była nie do przebicia."
    ],
    "why": "Gratulujesz konkretnego zagrania, więc słychać, że śledziłeś grę. Krótko i bez przeciągania, bo to tylko gest po meczu."
   },
   {
    "ctx": "Nastoletni syn znajomych zadał Ci pytanie o Twoją pracę, nad którym musiałeś się chwilę zastanowić.",
    "said": "Mądry jesteś.",
    "better": [
     "O to zapytała mnie dotąd jedna osoba i myślałem nad tym tydzień.",
     "Lubię, że nie zadajesz pytań z listy. Daj mi sekundę, bo to dobre."
    ],
    "why": "Doceniasz pytanie, a nie inteligencję w ogóle. Nastolatek od razu słyszy różnicę między pochwałą z grzeczności a prawdziwym zainteresowaniem."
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
    "ctx": "Szary listopad. Koleżanka z dawnej pracy przychodzi na kawę w intensywnie żółtym płaszczu.",
    "said": "Ładny płaszcz.",
    "better": [
     "Żółty płaszcz w listopadzie. Poznałem Cię z drugiego końca ulicy i od razu poprawił mi się humor.",
     "Całe miasto chodzi na szaro, a Ty w żółtym. To odwaga czy przekora?"
    ],
    "why": "Mówisz o jej wyborze i o tym, jaki dał efekt, zamiast oceniać wygląd. Pytanie na końcu zamienia komplement w rozmowę."
   },
   {
    "ctx": "Przyjaciel wraca do tematu Twojego brata, o którym wspomniałeś jednym zdaniem dwa tygodnie temu.",
    "said": "Dobrze się z Tobą rozmawia.",
    "better": [
     "Pamiętasz, że wspomniałem o bracie dwa tygodnie temu, jednym zdaniem. Mało kto tak słucha.",
     "Wracasz do rzeczy, o których sam zapomniałem, że Ci mówiłem. Dobrze mieć takiego rozmówcę."
    ],
    "why": "Nazywasz dokładnie to, co zrobił: zapamiętał i wrócił do tematu. Dzięki temu wie, że jego uważność nie przeszła niezauważona."
   },
   {
    "ctx": "Kolega powiedział wprost, że Twój ulubiony film jest nudny, i podał dwa powody.",
    "said": "Masz charakter.",
    "better": [
     "Powiedziałeś, że mój ulubiony film jest nudny, i nawet nie mrugnąłeś. Wolę to niż grzeczne potakiwanie.",
     "Podoba mi się, że się ze mną nie zgadzasz i umiesz powiedzieć dlaczego. Prawie mnie przekonałeś, mów dalej."
    ],
    "why": "Doceniasz szczerość i argumenty, więc on nie musi się wycofywać ze swojego zdania. Niezgoda zostaje ciekawą rozmową, a nie sporem."
   },
   {
    "ctx": "Znajomy wrzucił zdjęcie z grani w Tatrach.",
    "said": "Ładne zdjęcie.",
    "better": [
     "To Orla Perć, dobrze widzę? Wyglądasz tam na kogoś, kto nie zawraca w połowie.",
     "To zdjęcie wygląda na koniec długiego dnia. Warto było?"
    ],
    "why": "„Ładne zdjęcie” dostaje każdy. Pytanie o miejsce albo o to, co było przed zdjęciem, pokazuje, że Cię zaciekawiło."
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
    "ctx": "Kolega, który wspina się od lat, zabrał Cię pierwszy raz na ściankę. Trzeci raz pytasz go o to samo.",
    "said": "Dobry jesteś w tym.",
    "better": [
     "Wytłumaczyłeś mi ten chwyt trzy razy i ani razu nie westchnąłeś. Masz cierpliwość dobrego trenera.",
     "Zanim ruszysz, oglądasz całą drogę od dołu do góry. Zgaduję, że poza ścianą robisz tak samo?"
    ],
    "why": "To, że dobrze się wspina, wie od dawna. O tym, że cierpliwie tłumaczy i najpierw czyta drogę, pewnie nikt mu jeszcze nie powiedział."
   },
   {
    "ctx": "Znajoma opowiada, że rok temu odeszła z etatu w korporacji i otworzyła własną pracownię.",
    "said": "Odważna jesteś.",
    "better": [
     "Zostawiłaś pewną pensję i mówisz o tym bez dramatyzowania. Co było najtrudniejsze w pierwszym miesiącu?",
     "Większość ludzi o takim ruchu gada latami. Ty go zrobiłaś i to mi imponuje bardziej niż sam pomysł."
    ],
    "why": "„Odważna” słyszała od wszystkich. Pytanie o najtrudniejszy moment pokazuje, że interesuje Cię, jak było naprawdę."
   },
   {
    "ctx": "Wieczór po udanej kolacji u przyjaciół. Piszesz do nich wiadomość.",
    "said": "Było bardzo miło.",
    "better": [
     "Dalej myślę o Waszej teorii, że ludzi poznaje się po tym, jak traktują psy. Sprawdziłem na sąsiedzie, działa.",
     "Najlepszy moment wieczoru: kiedy Marek zaczął rysować mapę Lizbony na serwetce. Ciąg dalszy u nas, pasuje Wam sobota za dwa tygodnie?"
    ],
    "why": "„Było miło” pisze się po każdej kolacji. Jeden zapamiętany szczegół pokazuje, że ten wieczór różnił się od innych."
   },
   {
    "ctx": "Teściowa ugotowała obiad i widać, że się przyłożyła.",
    "said": "Bardzo dobre.",
    "better": [
     "Ten sos jest zrobiony od zera, prawda? Czuć, że ktoś nad nim stał.",
     "Zjadłbym to w dobrej restauracji i nie mrugnął przy rachunku."
    ],
    "why": "Doceniasz pracę, a nie tylko smak. Kto stał dwie godziny przy garnku, chce usłyszeć, że to widać."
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
    "ctx": "Kolega wspomina mimochodem, że w zeszły weekend pojechał trzysta kilometrów, żeby pomóc przyjacielowi w przeprowadzce.",
    "said": "Dobry z Ciebie kumpel.",
    "better": [
     "Pojechałeś trzysta kilometrów, żeby nosić komuś kartony. Twoi znajomi mają szczęście i chyba o tym wiedzą.",
     "Opowiadasz o tym i ani razu nie padło „musiałem”. Po tym poznaję ludzi, na których można polegać."
    ],
    "why": "Powtarzasz fakt, który sam podał, i dodajesz, co on dla Ciebie znaczy. To mocniejsze niż ogólna pochwała charakteru."
   },
   {
    "ctx": "Ojciec sam odnowił starą komodę po babci: zdjął lakier, wymienił okucia, dorobił brakującą szufladę.",
    "said": "Ładnie wyszło.",
    "better": [
     "Dorobiłeś szufladę tak, że nie umiem wskazać, która jest nowa. Ile to zajęło wieczorów?",
     "Babcia by ją poznała i jednocześnie by nie poznała. Najbardziej podobają mi się te okucia, skąd je wziąłeś?"
    ],
    "why": "„Ładnie wyszło” ocenia efekt, a pomija pracę. Szczegół, który zauważyłeś, i pytanie o proces pokazują, że rozumiesz, ile to kosztowało."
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
    "ctx": "Siedzisz w restauracji z kartą w ręku. Przyjaciel zagaduje z uśmiechem.",
    "said": "Wyglądasz, jakbyś miał zaraz zamówić coś, czego pożałujesz.",
    "better": [
     "Serio? To co byś polecił?",
     "Zdecydowanie. Uratuj mnie, co bierzesz?"
    ],
    "why": "Przyjmujesz zaczepkę bez tłumaczenia się i oddajesz prowadzenie pytaniem. Rozmowa od razu robi się lżejsza."
   },
   {
    "ctx": "Zaproponowałeś znajomemu wspólny wyjazd na weekend.",
    "said": "Muszę to jeszcze przemyśleć.",
    "better": [
     "Jasne. Nocleg trzymają mi do środy, daj znać do tego czasu.",
     "W porządku. Czego Ci brakuje do decyzji: terminu, kosztów czy składu?"
    ],
    "why": "Przyjmujesz jego tempo bez urazy i bez nacisku. Termin albo pytanie o to, czego brakuje, chronią przed tym, że sprawa rozmyje się w „zobaczymy”."
   },
   {
    "ctx": "Spotkanie klasowe po dwudziestu latach. Kolega wita Cię zaczepką.",
    "said": "No proszę, a mówili, że Ty się nigdy nie ustatkujesz.",
    "better": [
     "Też tak mówiłem. A potem poznałem kogoś, kto miał inne zdanie.",
     "Zgadza się, zajęło mi to dłużej niż innym. A Ty co robiłeś przez te dwadzieścia lat?"
    ],
    "why": "Zgadzasz się z zaczepką, zamiast się bronić, i od razu oddajesz piłkę. Tłumaczenie się brzmiałoby tak, jakby żart trafił w czuły punkt."
   },
   {
    "ctx": "Zaprosiłeś kolegę do wspólnego biegania w soboty. Odpowiedź przyszła wieczorem.",
    "said": "Wiesz co, zapisałem się już do innej grupy.",
    "better": [
     "Dzięki, że dajesz znać. Powodzenia, widzimy się na mecie półmaratonu.",
     "Dobrze, że biegasz. Gdyby Wam kiedyś brakowało jednego do sztafety, dzwoń."
    ],
    "why": "To jasne „nie” podane uczciwie. Dziękujesz, życzysz dobrze i nie dopytujesz, czemu tamta grupa jest lepsza."
   },
   {
    "ctx": "Wieczór w domu. Siedzicie z partnerką na kanapie, Ty przewijasz ekran.",
    "said": "Znowu siedzisz w telefonie.",
    "better": [
     "Masz rację. Odkładam, jestem.",
     "Fakt. Daj mi dwie minuty na jednego maila, potem telefon ląduje w drugim pokoju."
    ],
    "why": "Pod tą uwagą jest prośba o uwagę, nie spór o telefon. Odpowiadasz czynem albo konkretnym terminem, bo „przecież tylko sprawdzam” zaczyna kłótnię."
   },
   {
    "ctx": "Grill u sąsiadów. Od kwadransa rozmawiasz z kimś nowo poznanym i dobrze się bawicie.",
    "said": "Gadamy już kwadrans, a ja dalej nie wiem, jak masz na imię.",
    "better": [
     "To naprawmy to. Paweł.",
     "Słuszna uwaga. Paweł, mieszkam pod siódemką. A Ty?"
    ],
    "why": "Zgadzasz się i od razu robisz następny krok. Żadnej obrony, żadnego popisu."
   },
   {
    "ctx": "Przyjaciel odpisał po czterech dniach ciszy.",
    "said": "Sorki, że dopiero teraz, miałem szalony tydzień.",
    "better": [
     "Nic się nie stało. Już po wszystkim, czy jeszcze trwa?",
     "Spokojnie. Opowiesz przy piwie, co było w nim najbardziej szalone? Pasuje mi czwartek albo sobota."
    ],
    "why": "Nie wypominasz ciszy i nie udajesz, że jej nie było. Pytasz o niego albo od razu podajesz dwa terminy."
   },
   {
    "ctx": "Imieniny u cioci. Wujek pyta przy całym stole.",
    "said": "A ile Ty właściwie zarabiasz na tym swoim?",
    "better": [
     "Wystarczająco, żebym nie chciał wracać na etat. A jak Twoja działka, wujku?",
     "Tyle, że starcza na życie i na wakacje. Szczegóły zostawiam księgowej."
    ],
    "why": "Odpowiadasz lekko, nie podajesz kwoty i nie obrażasz się. Stawiasz granicę bez awantury, a zmiana tematu pozwala wujkowi wyjść z twarzą."
   },
   {
    "ctx": "Zaproponowałeś bratu wspólny obiad w sobotę. Odpowiedział jednym zdaniem, bez innego terminu.",
    "said": "W ten weekend nie dam rady.",
    "better": [
     "Jasne. Podaj dzień, który Ci pasuje, dopasuję się.",
     "Rozumiem. To celuję w kolejną sobotę, chyba że wolisz niedzielę."
    ],
    "why": "Nie robisz wyrzutu i nie zgadujesz, co się za tym kryje. Zostawiasz mu prosty ruch albo sam podajesz następny termin."
   },
   {
    "ctx": "Rozmawiasz z partnerką o weekendzie. Mówi to pół żartem, pół serio.",
    "said": "Ty nigdy niczego nie planujesz, zawsze ja.",
    "better": [
     "Coś w tym jest. Sobota jest moja: Ty nic nie robisz, o osiemnastej bądź gotowa.",
     "Masz rację, ostatnie wyjścia wymyśliłaś Ty. Ten weekend biorę na siebie. Wolisz góry czy miasto?"
    ],
    "why": "Nie spierasz się o słowo „nigdy”, bo to nie o statystykę chodzi. Bierzesz jeden konkretny termin na siebie i zarzut znika szybciej niż po jakimkolwiek tłumaczeniu."
   },
   {
    "ctx": "Pochwaliłeś sąsiadkę za ogród.",
    "said": "E tam, pan to pewnie każdemu tak mówi.",
    "better": [
     "Każdemu, komu w lipcu kwitną trzy odmiany róż naraz. Czyli na razie tylko pani.",
     "Gdybym mówił każdemu, miałbym lepiej przećwiczone. Te róże naprawdę robią wrażenie."
    ],
    "why": "Na niedowierzanie najlepiej odpowiedzieć szczegółem, bo dowodzi, że komplement był o niej. Zapewnianie „ależ skąd” brzmiałoby słabiej."
   },
   {
    "ctx": "Kolacja u znajomych, przy stole kilka nowych osób. Gospodyni zwraca się do Ciebie.",
    "said": "Opowiedz o sobie coś, czego jeszcze nie wiemy.",
    "better": [
     "Robię żurek na własnym zakwasie i przegrywam w każdą planszówkę. Kto następny?",
     "Pojechałem kiedyś przez pół Polski na koncert i pomyliłem daty. Teraz ktoś z Was, tylko coś równie kompromitującego."
    ],
    "why": "Dajesz krótki, konkretny obraz zamiast życiorysu i od razu oddajesz głos. Odrobina autoironii rozluźnia cały stół."
   },
   {
    "ctx": "Wesele znajomych. Posadzono Cię obok nieznajomego mężczyzny, który odzywa się pierwszy.",
    "said": "Niech zgadnę, Ty też nikogo tu nie znasz?",
    "better": [
     "Znam pana młodego i od minuty Ciebie. Paweł.",
     "Zgadłeś. To jest nas dwóch, zawsze raźniej. Skąd znasz młodych?"
    ],
    "why": "Podchwytujesz jego ton i od razu się przedstawiasz. Po takim początku macie temat na pierwsze pół godziny."
   },
   {
    "ctx": "Impreza u znajomych. Proponujesz koledze drinka.",
    "said": "Dzięki, nie piję.",
    "better": [
     "Jasne. Mam też tonik z cytryną i dobrą kawę, co wolisz?",
     "W porządku. To nalewam Ci wody i wracamy do rozmowy."
    ],
    "why": "Przyjmujesz odmowę bez pytania o powód i bez namawiania. Kolega nie musi się tłumaczyć, a rozmowa toczy się dalej."
   },
   {
    "ctx": "Jedziecie z partnerką na weekend, zjechałeś ze złego zjazdu. Ona się śmieje.",
    "said": "Przyznaj, że zgubiliśmy się przez Ciebie.",
    "better": [
     "Przyznaję. Ale dzięki mnie widziałaś trzy wsie, których nie ma w żadnym przewodniku.",
     "Przeze mnie. Za karę stawiam obiad w pierwszej knajpie przy drodze."
    ],
    "why": "W przekomarzaniu wygrywa ten, kto przyznaje się pierwszy. Bierzesz winę lekko i dokładasz coś od siebie, zamiast szukać winnego w nawigacji."
   },
   {
    "ctx": "Zapytałeś kelnera, co poleca.",
    "said": "Zależy. Na ile odważnie chce pan dziś zjeść?",
    "better": [
     "Proszę mnie zaskoczyć.",
     "Na tyle, żeby było co wspominać. Proszę wybrać za mnie."
    ],
    "why": "Krótka odpowiedź pokazuje, że podejmujesz grę. Im dłużej byś się zastanawiał na głos, tym mniej zostałoby z żartu."
   },
   {
    "ctx": "Poprosiłeś sąsiada, żeby pożyczył Ci przyczepkę na weekend.",
    "said": "Wolę nie, nie pożyczam jej nikomu.",
    "better": [
     "Jasne, rozumiem. Dzięki za jasną odpowiedź.",
     "W porządku. Wiesz może, gdzie w okolicy da się taką wynająć?"
    ],
    "why": "To jasne „nie”, więc przyjmujesz je bez targowania się i bez urazy. Dobre sąsiedztwo jest warte więcej niż jedna przyczepka."
   },
   {
    "ctx": "Wernisaż. Zagadnąłeś stojącą obok kobietę o obraz, na który oboje patrzycie.",
    "said": "Pan tak zawsze zagaduje obcych ludzi?",
    "better": [
     "Tylko wtedy, gdy czegoś nie rozumiem, a ktoś wygląda, jakby rozumiał. Co pani w nim widzi?",
     "Rzadko. Zwykle stoję z boku i wychodzę z wystawy z tymi samymi pytaniami, z którymi przyszedłem."
    ],
    "why": "Odpowiadasz szczerze i bez tłumaczenia się, a pytanie wraca do obrazu. Jeśli rozmówczyni odpowie krótko, dziękujesz i idziesz dalej."
   },
   {
    "ctx": "Impreza u znajomych. Stoicie w kuchni z kieliszkami i ktoś nowo poznany pyta.",
    "said": "A Ty czym się zajmujesz?",
    "better": [
     "Jeżdżę po firmach i sprawdzam, czemu sprzedaż wisi na jednym człowieku. Brzmi nudno, a bywa jak kryminał. A Ty?",
     "Pomagam firmom poukładać sprzedaż. Ale dziś mam wolne, więc powiedz lepiej, skąd znasz gospodarzy."
    ],
    "why": "Jedno obrazowe zdanie zamiast nazwy stanowiska i pytanie zwrotne. Rozmowa nie zamienia się w prezentację firmy."
   },
   {
    "ctx": "Partnerka wraca do domu i staje przed Tobą z wyczekującym uśmiechem.",
    "said": "Nie zauważyłeś niczego nowego?",
    "better": [
     "Widzę, że coś się zmieniło, i nie umiem nazwać co. Podpowiedz, zanim strzelę źle.",
     "Włosy? Jeśli pudło, przyznaję się bez bicia i przyglądam się jeszcze raz."
    ],
    "why": "Uczciwe „nie wiem, ale patrzę” jest lepsze niż udawany zachwyt nad czymś, czego nie widzisz. Zatrzymujesz się i naprawdę jej się przyglądasz, a o to w tym pytaniu chodzi."
   },
   {
    "ctx": "Zbierasz w bloku podpisy pod wnioskiem o próg zwalniający. Otwiera nowa sąsiadka.",
    "said": "Nie podpisuję niczego na szybko.",
    "better": [
     "Rozsądnie. Zostawię pani treść i zajrzę jutro po odpowiedź.",
     "Szanuję to. Mogę w dwóch zdaniach powiedzieć, o co chodzi, a decyzja należy do pani."
    ],
    "why": "Przyznajesz jej rację, zamiast przekonywać w progu. Dajesz czas i informację, a to zwykle działa lepiej niż nacisk."
   },
   {
    "ctx": "Zaproponowałeś koledze, że zapłacisz za jego obiad.",
    "said": "A co to, masz do mnie jakiś interes?",
    "better": [
     "Tym razem nie. Po prostu ostatnio płaciłeś Ty.",
     "Trochę tak: chcę, żebyś następnym razem wybrał równie dobre miejsce."
    ],
    "why": "Odpowiadasz na żart żartem albo prostym faktem. Nie tłumaczysz się z gestu, więc nie robi się z niego temat."
   },
   {
    "ctx": "Spotkanie z kolegą, z którym nie widziałeś się od lat. Siedzicie od kwadransa.",
    "said": "Szczerze mówiąc, prawie odwołałem.",
    "better": [
     "Cieszę się, że jednak przyszedłeś. Co przeważyło?",
     "Ja też miałem chwilę zawahania przed wejściem. Skoro już jesteśmy, zamówmy coś dobrego."
    ],
    "why": "Nie obrażasz się na szczerość, tylko ją doceniasz. Pytanie albo własne przyznanie się zdejmują napięcie z obu stron."
   },
   {
    "ctx": "Rodzinny obiad. Ciocia pyta z troską, bez złośliwości.",
    "said": "A Wy kiedy wreszcie weźmiecie ślub?",
    "better": [
     "Kiedy oboje uznamy, że chcemy. Dowiesz się pierwsza, ciociu.",
     "Dobrze nam tak, jak jest. A zaproszenie, jeśli będzie, przyniosę osobiście."
    ],
    "why": "Odpowiadasz ciepło i krótko, bez tłumaczenia się z własnych decyzji. Ciocia dostaje odpowiedź, a temat się zamyka."
   },
   {
    "ctx": "Piątek wieczorem. Zaproponowałeś partnerce wyjście do kina.",
    "said": "Nie dziś, jestem padnięta.",
    "better": [
     "Jasne. To zostajemy, ja robię kolację, Ty wybierasz film.",
     "Rozumiem. Przełóżmy kino na niedzielę, a dziś masz wolne od wszystkiego."
    ],
    "why": "W związku „nie” też jest odpowiedzią, a nie początkiem negocjacji. Zmieniasz plan bez westchnienia i pokazujesz, że Twoja propozycja była dla niej, a nie dla samego wyjścia."
   },
   {
    "ctx": "Na ulicy spotykasz dawnego znajomego. Odpowiada uprzejmie, ale krótko.",
    "said": "Sorry, trochę się spieszę.",
    "better": [
     "Jasne, nie zatrzymuję. Dobrze Cię było zobaczyć.",
     "Leć. Odezwę się w tygodniu i umówimy się na spokojnie."
    ],
    "why": "Bierzesz jego słowa dosłownie i nie przedłużasz. Jeśli zależy Ci na kontakcie, zapowiadasz, że to Ty się odezwiesz."
   },
   {
    "ctx": "Spóźniłeś się dziesięć minut na spotkanie z przyjacielem. Wita Cię z uniesioną brwią.",
    "said": "Już myślałem, że mnie wystawiłeś.",
    "better": [
     "Przepraszam, źle policzyłem dojazd. Co pijesz? Pierwsze zamówienie biorę na siebie.",
     "Masz prawo być zły, dziesięć minut to dużo. Przepraszam, to moja wina."
    ],
    "why": "Tu ktoś realnie czekał, więc potrzebne są zwykłe przeprosiny bez wykrętów. Jedno zdanie o przyczynie i gest wystarczą."
   },
   {
    "ctx": "Koniec kolacji z kolegą. Kelner przynosi rachunek, sięgasz po portfel.",
    "said": "Podzielmy się rachunkiem.",
    "better": [
     "Dziś zapraszam ja, bo to ja Cię tu wyciągnąłem. Jeśli wolisz po połowie, nie będę się spierał.",
     "Dobrze, dzielimy. Następnym razem Ty wybierasz miejsce."
    ],
    "why": "Mówisz, co proponujesz, i szanujesz jego zdanie. Przepychanka o rachunek psuje końcówkę dobrego wieczoru."
   },
   {
    "ctx": "Opowiadasz teściowi o planowanym remoncie łazienki.",
    "said": "Ja bym to zrobił zupełnie inaczej.",
    "better": [
     "Chętnie posłucham. Co byś zmienił w pierwszej kolejności?",
     "Możliwe. Powiedz, gdzie widzisz największe ryzyko, zanim zamówię materiały."
    ],
    "why": "Zamiast bronić planu, pytasz o konkret. Albo dostajesz dobrą radę, albo okazuje się, że za uwagą niewiele stoi, i to bez spięcia."
   },
   {
    "ctx": "Leżycie wieczorem z partnerką. Ona pyta z uśmiechem, ale patrzy uważnie.",
    "said": "Kochasz mnie jeszcze, czy to już przyzwyczajenie?",
    "better": [
     "Kocham. I lubię, a po tylu latach to wcale nie jest oczywiste.",
     "Kocham. Przyzwyczaiłem się tylko do tego, że zabierasz mi kołdrę."
    ],
    "why": "Najpierw pada jasna odpowiedź, dopiero potem żart. Odwrotna kolejność zabrzmiałaby jak unik, a w tym pytaniu jest trochę prawdziwej ciekawości."
   },
   {
    "ctx": "Dawny znajomy odzywa się po latach na Messengerze. To cała wiadomość.",
    "said": "Hej, co tam?",
    "better": [
     "Hej. W skrócie: dalej Poznań, własna firma, mniej włosów. A u Ciebie co się zmieniło?",
     "Hej, miło Cię widzieć. Co Cię do mnie sprowadza po tylu latach?"
    ],
    "why": "Na puste otwarcie odpowiadasz treścią albo pytaniem wprost o powód. Dzięki temu rozmowa nie utknie na wymianie „co tam” i „po staremu”."
   },
   {
    "ctx": "Spacer z przyjacielem. Od minuty idziecie w ciszy.",
    "said": "Zamilkłeś. O czym myślisz?",
    "better": [
     "O rozmowie z ojcem, którą odkładam od miesiąca. Mogę Ci o niej opowiedzieć?",
     "Że rzadko mam z kim tak pochodzić bez gadania. Dobrze mi to robi."
    ],
    "why": "Odpowiadasz szczerze, zamiast zbyć pytanie słowem „nic”. Przyjaciel dostaje sygnał, że może zapytać o więcej."
   },
   {
    "ctx": "Kolacja u znajomych. Właśnie powiedziałeś, że pracujesz w sprzedaży.",
    "said": "Handlowiec? To pewnie każdemu umiesz wszystko wcisnąć.",
    "better": [
     "Dobry handlowiec głównie słucha. Wciskanie zostawiam tym od garnków na pokazach.",
     "Dlatego dziś niczego nie sprzedaję. Najwyżej namówię Cię na deser."
    ],
    "why": "Nie obrażasz się na stereotyp i nie wygłaszasz wykładu o zawodzie. Jedno lekkie zdanie pokazuje, jak jest naprawdę."
   },
   {
    "ctx": "Dzwoni mama. Zaczyna od wyrzutu.",
    "said": "Do matki to już w ogóle nie dzwonisz.",
    "better": [
     "Masz rację, za rzadko. Od dziś dzwonię w każdą niedzielę o 18.",
     "Fakt, zaniedbałem to. Opowiedz, co u Ciebie, mam teraz pół godziny tylko dla Ciebie."
    ],
    "why": "Za wyrzutem stoi tęsknota, więc tłumaczenie się brakiem czasu niczego nie załatwia. Przyznajesz rację i od razu dajesz konkret."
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
