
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
