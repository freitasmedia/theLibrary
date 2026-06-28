# 📌 Rättningsrapport – fed25s-the-library-freitasmedia

## 🎯 Uppgiftens Krav:
# Inlämningsuppgift - The Library

Denna inlämningsuppgift fokuserar på att du skall lära dig hantera server side kod i next. Du skall hämta data från ett api: <https://openlibrary.org/dev/docs/api/search>

Läs gärna på kring dokumentationen om detta api och se över vilka querystrings som just du kommer behöva i ditt projekt.

## Uppgiften

Denna uppgift består av två delar.

### Hämta böcker

Du skall söka efter böcker från openlibrary och presentera den med:

- Titel
- Författare
- Utgivningsår
- Omslagsbild (om det finns)

Detta skall ske i en server component så att du hämtar data till din applikation från servern istället för via webbläsaren.

För att se böckerna skall en egen route användas, t.ex. /books

### Skapa en läslista

För att träna lite mer på att hantera egen data kommer du i denna del att skapa den egen läslista och lagra den i en mongoose-databas.

Här behöver du hitta anslutningssträngen till din databas igen, kika gärna i den tidigare kursens kod om du behöver. Sedan behöver du skapa en mongoose model för ett objekt i din läslista. Och nu behöver du sedan skapa crud-operationerna för denna model så att du kan hantera läslistan via server actions.

För att se din läslista skall en egen route användas, t.ex. /reading-list

## Krav

### Betyg G

- Göra en sökning av böcker baserat på en textruta
- Hantera all data på servern
- Ha kontroll över antalet böcker som du hämtar (bör inte vara alla utan ett begränsat antal)
- Presentera böckerna enligt beskrivningen ovan
- Kunna klicka på en bok för att lägga till den i din läslista
- Kunna se din läslista
- Samtliga punkter ovan skall skötas via server actions och server components
- Responsiv design med hjälp av tailwind

### Betyg VG

- Kunna ta bort böcker från läslistan
- Använda paginering för att presentera böckerna i /books
- Använda paginering för att presentera läslistan i /reading-list
- Validering av data som skall sparas i databasen
- Felhantering implementeras om t.ex. databasen eller api:t inte svarar
- Statusmeddelande om när en bok läggs till i läslistan eller tas bort ur läslistan

## Övrigt

Det är ok att ett krav inte är 100% uppfyllt, studenterna lär sig fortfarande. Så länge funktionaliteten är genomtänkt och ett bra försök att lösa problemet har gjorts.

## 🔍 ESLint-varningar:


## 🏆 **Betyg: G**
📌 **Motivering:** Projektet uppfyller tydligt samtliga G-krav: det finns en sökruta som leder till /books, bokdata hämtas och renderas server-side via server component (OpenLibrary via fetchBooks) med begränsat antal resultat (limit=12), och varje bok presenteras med titel, författare, år och omslagsbild när den finns. Det går att lägga till en bok i en läslista via server action som sparar i MongoDB/Mongoose, och läslistan visas på en egen route (/reading-list). Layouten använder Tailwind och är responsiv.

För VG finns flera delar på plats (paginering i /books och /reading-list samt validering innan DB-save), men två VG-krav faller i den faktiska implementationen: (1) statusmeddelande vid borttagning saknas (add har toast, men remove saknar UI-feedback), och (2) felhantering för DB/API är inte helt genomförd enligt kravet (API-hämtning har try/catch, men DB-operationer—särskilt removeFromList—saknar robust try/catch och strukturerat resultat som UI kan visa). Därför landar helheten på G trots att projektet är nära VG.

💡 **Förbättringsförslag:**  
För att nå VG (och höja robustheten):
- Lägg till statusmeddelande även vid borttagning: låt removeFromList returnera t.ex. `{ success: boolean, message: string }` och visa toast/alert i RemoveFromListBtn på samma sätt som vid add.
- Implementera konsekvent felhantering för DB-lagret: wrap:a DB-anrop i addToList/removeFromList i try/catch, returnera strukturerade fel och visa dem i UI (istället för att bara låta exceptions bubbla utan tydlig feedback).
- Säkerställ att paginering är “riktig” i datakällan: för /books bör OpenLibrary-anropet använda page/offset (inte bara UI-sidor), och för /reading-list bör Mongo-frågan använda `skip/limit` (eller motsvarande) så att ni inte hämtar allt och bara delar upp i UI.

Kodkvalitet/städning som förbättrar helhetsintrycket:
- Rätta `await searchParams` i app/books/page.tsx (searchParams är normalt ett objekt, inte en Promise).
- Sätt `type="button"` på remove-knappen för att undvika oavsiktlig form-submit.
- Välj ett språk i hela UI (Pagination är på svenska medan andra vyer är på engelska).
- Ta bort dubbelimport av globals.css om den redan importeras i layout.

Fortsätt så—du har en tydlig struktur, bra server-side tänk och flera VG-delar redan på plats. Med lite mer konsekvent felhantering och UX-feedback vid borttagning är du i mål för VG.