
# Pixel Forge Studio

## Opis projektu

Pixel Forge Studio to responsywny serwis internetowy fikcyjnego,
niezależnego studia tworzącego gry komputerowe.

Projekt został przygotowany w ramach zajęć laboratoryjnych
z technologii internetowych.

Celem projektu jest zastosowanie semantycznego kodu HTML5,
responsywnego układu CSS Grid, systemu kontroli wersji Git
oraz automatycznego wdrażania strony internetowej.

## Wykorzystane technologie

- HTML5 – semantyczna struktura dokumentu.
- CSS3 – stylizacja i responsywność strony.
- CSS Grid – automatyczne rozmieszczanie kart.
- Flexbox – rozmieszczanie elementów wewnątrz kart.
- CSS Custom Properties – zmienne kolorystyczne.
- Media Queries – obsługa motywów i responsywności.
- SVG – grafiki prezentujące gry.
- Git – system kontroli wersji.
- GitHub – zdalne repozytorium kodu.
- GitHub Pages – planowana publikacja strony.
- Zed – edytor kodu źródłowego.

## Funkcjonalności

- Responsywny układ strony.
- Automatyczny motyw jasny i ciemny.
- Płynna typografia z wykorzystaniem funkcji clamp().
- Karty informacyjne prezentujące gry komputerowe.
- Animacje wykorzystujące transform i opacity.
- Obsługa nawigacji za pomocą klawiatury.
- Obsługa preferencji ograniczonego ruchu.
- Nawigacja względna pomiędzy trzema podstronami.
- Wyróżnienie aktualnie otwartej podstrony.

## Struktura projektu

- index.html – strona główna.
- o-nas.html – informacje o studiu.
- kontakt.html – dane kontaktowe.
- style.css – wspólny arkusz stylów.
- images/ – katalog grafik SVG.
- .gitignore – konfiguracja ignorowanych plików.
- README.md – dokumentacja projektu.

## Uruchomienie lokalne

1. Pobierz lub sklonuj repozytorium projektu.
2. Otwórz folder pixel-forge-studio.
3. Uruchom plik index.html w przeglądarce internetowej.

Projekt nie wymaga instalowania dodatkowych bibliotek,
pakietów ani uruchamiania serwera lokalnego.

## Testowanie

Responsywność strony sprawdzono w narzędziach
deweloperskich przeglądarki Microsoft Edge
w zakresie szerokości od 320 px do 2560 px.

Sprawdzono również działanie jasnego i ciemnego motywu.

Walidacja HTML w W3C Nu HTML Checker pozostaje
do wykonania z powodu niedostępności serwera.

## Automatyczne wdrożenie CI/CD

Projekt wykorzystuje GitHub Pages do automatycznego
wdrażania strony internetowej.

Konfiguracja wdrożenia:

- Source: Deploy from a branch
- Branch: main
- Folder: / (root)
- Protokół: HTTPS

Każda aktualizacja przesłana do gałęzi main
za pomocą polecenia git push uruchamia
automatyczny proces publikacji strony.

## Wersja online

Strona internetowa jest publikowana za pomocą GitHub Pages.

Adres witryny:
https://mblszcz1.github.io/pixel-forge-studio/

## Licencja i przeznaczenie

Projekt edukacyjny przygotowany na potrzeby
zaliczenia zajęć laboratoryjnych.

Pixel Forge Studio jest fikcyjnym studiem gier komputerowych.


## Integracja z Ghost Content API

Strona internetowa Pixel Forge Studio została zintegrowana
z systemem zarządzania treścią Ghost CMS za pomocą Content API.

### Wykorzystane technologie

- JavaScript
- Fetch API
- Async/Await
- JSON
- DOM
- Ghost Content API
- Docker Compose
- MySQL

### Funkcjonalności integracji

- Automatyczne pobieranie trzech najnowszych artykułów.
- Dynamiczne generowanie kart aktualności.
- Wyświetlanie tytułów, opisów i dat publikacji.
- Formatowanie dat zgodnie z polskimi ustawieniami.
- Przekierowanie do pełnej treści artykułów.
- Obsługa błędów połączenia z API.
- Responsywny układ kart aktualności.
- Obsługa jasnego i ciemnego motywu strony.

### Uruchomienie lokalne

Ghost CMS działa pod adresem:

http://localhost:2368

Statyczna strona internetowa działa pod adresem:

http://localhost:8000

Do uruchomienia lokalnego serwera strony wykorzystano polecenie:

    python -m http.server 8000

### Ograniczenia środowiska

Statyczna strona internetowa została opublikowana na GitHub Pages.
Ghost CMS działa lokalnie w środowisku Docker.

Pełna funkcjonalność integracji wymaga dostępu do uruchomionego
serwera Ghost CMS. Publiczne udostępnienie aktualności wszystkim
użytkownikom wymaga publicznie dostępnego API.
