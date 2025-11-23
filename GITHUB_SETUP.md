# Instrukcje - Utworzenie repozytorium na GitHub

## Krok 1: Utwórz nowe repozytorium na GitHub

1. Przejdź na https://github.com/new
2. Wypełnij formularz:
   - **Repository name**: np. `mrc-carchem-website` (lub wybierz swoją nazwę)
   - **Description**: Opcjonalnie dodaj opis
   - **Public** lub **Private** - wybierz według preferencji
   - **NIE zaznaczaj**: "Initialize this repository with a README" (bo już mamy pliki)
3. Kliknij **"Create repository"**

## Krok 2: Połącz lokalne repozytorium z GitHub

Po utworzeniu repozytorium na GitHub, zobaczysz instrukcje. Użyj tych komend:

```bash
cd /Users/piotrporadowski/Downloads/project
git remote add origin https://github.com/TWOJA_NAZWA_UZYTKOWNIKA/NAZWA_REPOZYTORIUM.git
git push -u origin main
```

**LUB jeśli preferujesz SSH:**

```bash
git remote add origin git@github.com:TWOJA_NAZWA_UZYTKOWNIKA/NAZWA_REPOZYTORIUM.git
git push -u origin main
```

## Krok 3: Weryfikacja

Po push, sprawdź czy wszystko poszło:

```bash
git remote -v
git status
```

## Ważne!

Plik `.env` z kluczami EmailJS jest już w `.gitignore`, więc nie zostanie wrzucony do GitHub - to dobrze dla bezpieczeństwa!

## Uruchomienie lokalnego serwera

Serwer deweloperski powinien działać na: **http://localhost:5173**

Jeśli nie działa, uruchom:
```bash
npm run dev
```

