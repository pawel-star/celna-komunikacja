# Celna komunikacja

Codzienny trening komunikacji w dwóch trybach: flirt i biznes. Trzy ćwiczenia na rundę: wytarta fraza, konkret zamiast ogólnika, riposta.

Jedna strona HTML bez zależności i bez serwera. Po pierwszym otwarciu działa offline i da się ją dodać do ekranu głównego telefonu.

## Uruchomienie

Włącz GitHub Pages dla gałęzi `main` (Settings → Pages) i otwórz adres strony. Lokalnie: `python3 -m http.server` w katalogu repozytorium.

## Co gdzie jest

- `index.html`: cała aplikacja
- `data.js`: baza 200 scenariuszy (stała `DATA`)
- `sw.js`: pamięć podręczna do pracy offline
- `manifest.webmanifest`, `icon-*.png`: instalacja na ekranie głównym

Postęp zapisuje się w `localStorage` przeglądarki.

## Ocena odpowiedzi przez Claude

Ocena odpowiedzi i zakładka „Moja sytuacja” wymagają klucza API Claude. Wkleja się go w zakładce Ustawienia. Klucz zostaje w `localStorage` urządzenia i idzie wyłącznie do `api.anthropic.com`. W repozytorium nie ma żadnego klucza.
