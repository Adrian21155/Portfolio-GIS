# Adrian Barbasiewicz | GIS Data Analyst

[**Otwórz portfolio**](https://adrian21155.github.io/Portfolio-GIS/) · [LinkedIn](https://www.linkedin.com/in/adrian-barbasiewicz-380842368/) · [Kontakt e-mail](mailto:adrian.barbasiewicz@icloud.com)

Studia inżynierskie z geoinformatyki na Politechnice Wrocławskiej kończę w lutym 2027 r. Szukam pracy jako analityk GIS lub specjalista ds. danych przestrzennych. W QGIS i ArcGIS Pro łączę dane z różnych źródeł, porównuję warianty i sprawdzam, jak dobór metody wpływa na wynik.

## Moje projekty GIS

### [Zabudowa w 35 obrębach gminy Kąty Wrocławskie](https://adrian21155.github.io/Portfolio-GIS/projekty/katy-wroclawskie/)

Podczas praktyk w urzędzie gminy porównałem zabudowę miejscowości na podstawie EGiB i danych ludnościowych. Do analizy wykorzystałem QGIS i Python.

W 2025 r. na mieszkańca przypadało średnio **131 m² powierzchni zabudowy** w gminie. W Smolcu było to 50,6 m², a w Nowej Wsi Wrocławskiej 2 250,5 m². W tej ostatniej 88,8% powierzchni zabudowy zajmowały obiekty przemysłowe, magazynowe i handlowo-usługowe.

[![Mapa powierzchni zabudowy na mieszkańca w 35 obrębach gminy Kąty Wrocławskie](assets/img/katy-na-mieszkanca-1000.webp)](https://adrian21155.github.io/Portfolio-GIS/projekty/katy-wroclawskie/)

*Mapę przygotowałem podczas praktyk. Opracowanie: GP – Kąty Wrocławskie. Źródła danych — EGiB i dane ludnościowe gminy.*

[Zobacz wyniki na pięciu slajdach (PDF)](assets/docs/katy-wroclawskie.pdf)

### [Czernica III — model wyrobiska z danych LiDAR](https://adrian21155.github.io/Portfolio-GIS/projekty/czernica-iii/)

W ArcGIS Pro obliczyłem bilans wykopu i nasypu metodą Cut and Fill na modelu TIN. W granicach złoża objętość wykopu była o **1,95 mln m³** większa od objętości nasypu.

[Zobacz projekt na pięciu slajdach (PDF)](assets/docs/czernica-iii.pdf)

### [Klasyfikacja chmur punktów w CloudCompare](https://adrian21155.github.io/Portfolio-GIS/projekty/chmury-punktow/)

W CloudCompare przygotowałem chmurę **66,5 mln punktów** ze skanów z sześciu stanowisk. Klasyfikator CANUPO dobrze rozróżnił ścianę i barierkę, a przy ławce i podłodze część punktów przypisał błędnie.

[Skrót PDF](assets/docs/chmury-punktow.pdf) · [Sprawozdanie](assets/docs/chmury-punktow-sprawozdanie.pdf)

### [Pokrycie terenu z danych satelitarnych EnMAP](https://adrian21155.github.io/Portfolio-GIS/projekty/klasyfikacja-enmap/)

W ArcGIS Pro porównałem Random Forest, SVM i sieć U-Net na zobrazowaniu hiperspektralnym okolic Lipska. Najwyższą dokładność ogólną miał Random Forest (**55,4%** na 157 punktach kontrolnych). Każda metoda najczęściej myliła trawę z odsłoniętą glebą.

### [Luka płacowa w powiatach](https://adrian21155.github.io/Portfolio-GIS/projekty/luka-placowa/)

Baza PostgreSQL/PostGIS z danymi GUS o zarobkach kobiet i mężczyzn w dziewięciu powiatach. Średnia luka płacowa wyniosła **od 0,7% do 16,1%**. Osobny test pokazuje, jak indeks GiST skraca zapytanie przestrzenne z 68 s do 0,6 s.

## Pozostałe projekty

- **MiniAPI — dostępność przystanków w gminie Kobierzyce** (projekt zespołowy). Po dodaniu 10 lokalizacji udział budynków mieszkalnych w promieniu 500 m od przystanku wzrósłby z 93,1% do 99,0%. Odległość w linii prostej. [Mapa dostępności](assets/img/kobierzyce-przystanki-2600.webp)

- **PM10 w Polsce** — porównałem interpolację IDW, funkcji radialnych i kriging. Najniższy błąd RMS w walidacji krzyżowej miał kriging (3,55 µg/m³). [Prezentacja PDF](assets/docs/pm10-polska.pdf)
- **Mobilny GIS** — przeprowadziłem inwentaryzację terenową i analizę zagrożenia powodziowego we Wrocławiu w ArcGIS Field Maps i ArcGIS Online.
- **Web GIS** — przygotowałem interaktywną mapę restauracji w ArcGIS Experience Builder. [Otwórz aplikację](https://experience.arcgis.com/experience/9d8fb3701e7f4b209f7e0cce643344d7)

## Doświadczenie i narzędzia

- **Wsparcie sprzedaży i serwis GNSS** — kalibracja odbiorników geodezyjno-budowlanych i obsługa klientów.
- **Praktyki GIS, sierpień 2026 r.** — Urząd Miasta i Gminy Kąty Wrocławskie. Analizy zabudowy, użytkowania gruntów i zmian demograficznych.
- **Dane i automatyzacja** — korzystam z SQLite i SpatiaLite. Znam podstawy SQL i Pythona. Przy tworzeniu skryptów do analiz korzystam z narzędzi AI.

## Kontakt

Chętnie porozmawiam o pracy przy analizie danych przestrzennych, projektach GIS i wsparciu technicznym sprzętu GNSS. [adrian.barbasiewicz@icloud.com](mailto:adrian.barbasiewicz@icloud.com)

## Struktura repozytorium

GitHub Pages publikuje stronę z gałęzi `main`. Strona główna jest w `index.html`, opisy projektów w `projekty/`, mapy w `assets/img/`, a prezentacje w `assets/docs/`. Witryna korzysta z HTML, CSS i JavaScript. Do lokalnego podglądu wystarczy serwer HTTP uruchomiony w katalogu repozytorium.
