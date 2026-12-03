# Harvinainen vastaus

Suomenkielinen sanapeli, jossa yritetään keksiä mahdollisimman harvinaisia vastauksia.

## Tietokanta ja pisteytys

Pelissä on 36 kysymyksen paikallinen tietokanta: 12 aihetta, joista jokaisesta on kolme kysymysmuotoilua. Uudet aiheet ovat urheilijat ja tunnetut henkilöt. Jokaisella kysymyksellä on 150 valmista vastausta. Peli valitsee yhden kysymyksen jokaisesta aiheesta, joten pelikerralla tulee 12 eri aihetta.

Pisteet tulevat vastausrivin järjestyksestä: yleisemmät vastaukset antavat vähemmän ja harvinaisemmat enemmän pisteitä (1–150). Kirjainkoolla tai välimerkeillä ei ole väliä. Tietokannasta puuttuva vastaus antaa 0 pistettä. Harvinaisuus on valmiin listan arvio, ei oikeiden pelaajien vastaustilasto.

## Käynnistä peli

1. Avaa PowerShell projektin kansiossa.
2. Käynnistä paikallinen palvelin:

   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File .\server.ps1
   ```

3. Avaa selaimessa http://localhost:8765/ .
4. Pysäytä palvelin painamalla PowerShellissä Ctrl+C.

Peli ei tarvitse tekoälypalvelua, API-avainta eikä internetyhteyttä.
