
/* ==================================================
   1. KONFIGURACJA GHOST CONTENT API
   ================================================== */

/* Adres lokalnego systemu zarządzania treścią Ghost */

const API_URL = "http://localhost:2368";

/* Klucz Content API umożliwia odczyt publicznych artykułów */

const API_KEY = "93bb5a399e582750068b2dd80c";

/* Adres endpointu zwracającego opublikowane artykuły */

const POSTS_URL =
    `${API_URL}/ghost/api/content/posts/?key=${API_KEY}&limit=3`;


/* ==================================================
   2. POBIERANIE ARTYKUŁÓW Z API
   ================================================== */

/* Funkcja asynchroniczna pobiera dane z Ghost CMS
   za pomocą mechanizmu Fetch API. */

async function pobierzArtykuly() {

    const kontener = document.getElementById("aktualnosci-lista");

    /* Sprawdzenie, czy kontener istnieje na stronie */

    if (!kontener) {
        return;
    }

    kontener.textContent = "Trwa ładowanie artykułów...";

    try {

        const odpowiedz = await fetch(POSTS_URL);

        /* Sprawdzenie poprawności odpowiedzi serwera */

        if (!odpowiedz.ok) {
            throw new Error(`Błąd HTTP: ${odpowiedz.status}`);
        }

        /* Konwersja odpowiedzi na format JSON */

        const dane = await odpowiedz.json();

        wyswietlArtykuly(dane.posts, kontener);

    } catch (blad) {

        /* Obsługa błędów połączenia z API */

        console.error("Błąd pobierania artykułów:", blad);

        kontener.textContent =
            "Nie udało się pobrać aktualności. Spróbuj ponownie później.";
    }
}


/* ==================================================
   3. WYŚWIETLANIE ARTYKUŁÓW
   ================================================== */

/* Funkcja dynamicznie tworzy karty artykułów
   na podstawie danych otrzymanych z Ghost CMS. */

function wyswietlArtykuly(artykuly, kontener) {

    kontener.replaceChildren();

    if (artykuly.length === 0) {
        kontener.textContent = "Brak aktualności.";
        return;
    }

    artykuly.forEach(artykul => {

        const karta = document.createElement("article");
        karta.className = "aktualnosc-karta";

        const tytul = document.createElement("h3");
        tytul.textContent = artykul.title;

        const opis = document.createElement("p");
        opis.textContent = artykul.excerpt || "";

        const data = document.createElement("p");
        data.className = "aktualnosc-data";

        /* Formatowanie daty zgodnie z polskimi ustawieniami */

        data.textContent = new Date(
            artykul.published_at
        ).toLocaleDateString("pl-PL");

        const link = document.createElement("a");
        link.className = "aktualnosc-link";
        link.href = artykul.url;
        link.textContent = "Czytaj więcej";

        karta.append(tytul, data, opis, link);
        kontener.appendChild(karta);
    });
}


/* ==================================================
   4. URUCHOMIENIE SKRYPTU
   ================================================== */

/* Pobranie artykułów po załadowaniu dokumentu HTML */

document.addEventListener("DOMContentLoaded", pobierzArtykuly);
