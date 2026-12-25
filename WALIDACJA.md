
# Raport walidacji HTML5 i CSS3

## 1. Informacje o projekcie

- Nazwa projektu: Pixel Forge Studio
- Data walidacji: 24.12.2026
- Narzędzie: Nu HTML Checker
- Wersja walidatora: 26.12.22
- Środowisko: Docker Desktop
- Metoda: walidacja lokalna

## 2. Uzasadnienie wyboru metody

Ze względu na niedostępność internetowego walidatora W3C,
spowodowaną incydentem bezpieczeństwa z 19–20 grudnia 2026 r.,
walidację przeprowadzono lokalnie przy użyciu oficjalnego
obrazu Docker Nu HTML Checker.

Kontener uruchomiono bez dostępu do sieci, a pliki projektu
udostępniono wyłącznie w trybie odczytu.

## 3. Wyniki walidacji

| Plik | Błędy | Ostrzeżenia | Wynik |
|---|---:|---:|---|
| index.html | 0 | 0 | Poprawny |
| o-nas.html | 0 | 0 | Poprawny |
| kontakt.html | 0 | 0 | Poprawny |
| style.css | 0 | 0 | Poprawny |

## 4. Polecenia walidacyjne

Walidacja HTML:

```powershell
docker run --rm --network none -v "${PWD}:/project:ro" --entrypoint java ghcr.io/validator/validator:latest -jar /vnu.jar --format text /project/index.html /project/o-nas.html /project/kontakt.html
```

Walidacja CSS:

```powershell
docker run --rm --network none -v "${PWD}:/project:ro" --entrypoint java ghcr.io/validator/validator:latest -jar /vnu.jar --css --format text /project/style.css
```

## 5. Wnioski

Wszystkie sprawdzone pliki HTML i CSS przeszły walidację
bez błędów i ostrzeżeń.

Komunikat końcowy walidatora:

Document checking completed. No errors found.

## 6. Wersja online projektu

https://mblszcz1.github.io/pixel-forge-studio/



## Testy integracji z Ghost Content API

### Cel testów

Celem testów było sprawdzenie poprawności integracji
statycznej strony internetowej Pixel Forge Studio
z systemem zarządzania treścią Ghost CMS.

### Środowisko testowe

- System operacyjny: Windows 11
- Przeglądarka: Google Chrome
- Edytor kodu: Zed
- Ghost CMS: Docker
- Baza danych: MySQL
- Lokalny serwer HTTP: Python
- Adres Ghost CMS: http://localhost:2368
- Adres strony statycznej: http://localhost:8000

### Wyniki testów funkcjonalnych

| Nr | Zakres testu | Wynik |
|---|---|---|
| 1 | Połączenie z Ghost Content API | Pozytywny |
| 2 | Pobieranie danych w formacie JSON | Pozytywny |
| 3 | Pobieranie trzech artykułów | Pozytywny |
| 4 | Dynamiczne generowanie kart artykułów | Pozytywny |
| 5 | Wyświetlanie tytułów i opisów | Pozytywny |
| 6 | Formatowanie dat w języku polskim | Pozytywny |
| 7 | Działanie odnośników do artykułów | Pozytywny |
| 8 | Obsługa niedostępności Ghost CMS | Pozytywny |
| 9 | Ponowne pobieranie danych po uruchomieniu CMS | Pozytywny |

### Testy responsywności

| Nr | Zakres testu | Wynik |
|---|---|---|
| 1 | Wyświetlanie na komputerze | Pozytywny |
| 2 | Wyświetlanie na tablecie | Pozytywny |
| 3 | Wyświetlanie na telefonie | Pozytywny |
| 4 | Dostosowanie układu kart aktualności | Pozytywny |
| 5 | Responsywność przycisku powrotu | Pozytywny |
| 6 | Dostępność menu nawigacyjnego | Pozytywny |

### Wykryte i usunięte problemy

Podczas testów responsywności wykryto problem
nakładania się przycisku powrotu na nagłówek strony
na urządzeniach mobilnych.

Problem rozwiązano poprzez zastosowanie CSS Media Queries
oraz rozdzielenie tekstu przycisku i symbolu strzałki
na niezależne elementy HTML.

Na komputerach wyświetlany jest pełny przycisk,
natomiast na telefonach i tabletach wyświetlana
jest wyłącznie fioletowa strzałka.

### Test obsługi błędów

W celu sprawdzenia obsługi błędów zatrzymano
kontener Ghost CMS poleceniem:

    docker compose stop ghost

Strona wyświetliła komunikat:

"Nie udało się pobrać aktualności.
Spróbuj ponownie później."

Następnie przywrócono działanie Ghost CMS:

    docker compose start ghost

Po odświeżeniu strony artykuły zostały ponownie pobrane.

### Ograniczenia integracji

Testy pobierania artykułów przeprowadzono w środowisku
lokalnym. Publiczna wersja strony na GitHub Pages
wymaga dostępu do działającego API Ghost CMS.

### Wnioski

Przeprowadzone testy potwierdziły poprawność
lokalnej integracji strony internetowej z Ghost Content API,
dynamicznego pobierania danych, obsługi błędów
oraz responsywności interfejsu użytkownika.



## Końcowa walidacja kodu po integracji z Ghost CMS

Data przeprowadzenia walidacji: 25.12.2026

### Wykorzystane narzędzia

- Nu HTML Checker uruchomiony w środowisku Docker.
- Node.js 22 uruchomiony w środowisku Docker.

### Wyniki walidacji

| Plik | Zakres walidacji | Wynik |
|---|---|---|
| index.html | Poprawność HTML | Pozytywny |
| o-nas.html | Poprawność HTML | Pozytywny |
| kontakt.html | Poprawność HTML | Pozytywny |
| style.css | Poprawność CSS | Pozytywny |
| script.js | Poprawność składni JavaScript | Pozytywny |

### Podsumowanie

Walidatory nie zgłosiły błędów w sprawdzanych plikach.

Testy funkcjonalne potwierdziły poprawność lokalnej
integracji z Ghost Content API, obsługi błędów
oraz responsywności strony internetowej.

Publiczne udostępnienie aktualności wymaga
publicznie dostępnego serwera Ghost CMS.
