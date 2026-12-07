/*
  AARNA RACING TEAM – HOOAJA TULEMUSED
  ------------------------------------
  Siin failis on kõik lehe "Tulemused" jaotise andmed.
  Uue tulemuse lisamiseks kopeeri mõni olemasolev rida { date: ..., event: ..., result: ... }
  õige sõitja "results" alla ja muuda tekst ära. Muud koodi pole vaja puutuda.

  type:   "kv"   = külgvanker,   "solo" = soolo
  top:    true   = näidatakse ka üleval esiletõstetud tulemuste reas
  source: link, kust tulemus pärit on (võib ka ära jätta)
*/
window.ART_RESULTS = {
    season: 2026,

    riders: [
        {
            name: 'Robert Lihtsa / Oliver Sebastian Lamp',
            number: '444',
            type: 'kv',
            class: 'Külgvankrid · Husqvarna',
            results: [
                { date: 'Sept 2026', event: 'Külgvankrite Rahvuste Motokross, Prantsusmaa', result: 'Lihtsa esindas Eesti koondist', source: 'https://msport.ee/en/2026/09/20/karl-robin-rillo-krooniti-maardus-quad-open-klassi-eesti-meistriks/' },
                { date: 'Sept 2026', event: 'Motokrossi Eesti meistrivõistlused, üldarvestus', result: '3. koht, 148 p', top: true, source: 'https://msport.ee/en/2026/09/07/normak-ja-dukulis-voitsid-parast-kolmeaastast-pausi-eesti-meistritiitli/' },
                { date: 'Sept 2026', event: 'MM-sari 2026, lõppseis', result: '32. koht, 30 p', source: 'https://sidecarcross.com/2026/09/standing-worldchampionship-2026/' },
                { date: '6.09.2026', event: 'EMV etapp, Lange', result: '3. koht (Lihtsa koos Markus Linaga)', source: 'https://msport.ee/en/2026/09/07/normak-ja-dukulis-voitsid-parast-kolmeaastast-pausi-eesti-meistritiitli/' },
                { date: '26.07.2026', event: 'MM-etapp, Madona (Läti)', result: '1. sõit: 12. koht', source: 'https://sidecarcross.com/2026/07/2026-gp9-madona-lat/' },
                { date: '21.06.2026', event: 'EMV 2. etapp, Tihemetsa', result: '1. koht – võitsid mõlemad sõidud', source: 'https://msport.ee/en/2026/06/21/tihemetsas-alistas-rillo-saare-lihtsa-ja-lamp-jatkasid-voidulainel/' },
                { date: '14.06.2026', event: 'MM-etapp, Karksi-Nuia', result: '10. koht (sõidud 9. ja 12.) – elu parim MM-etapp', source: 'https://msport.ee/en/2026/06/14/voimas-rillo-ja-saar-votsid-eesti-mm-etapil-kaksikvoidu-elu-voistluse-teinud-normak-ja-dukulis-olid-kulgvankritel-kuuendad/' },
                { date: '31.05.2026', event: 'Eesti karikavõistlused, 1. etapp, Valga', result: '2. koht, 44 p (mõlemas sõidus 2.)', source: 'https://msport.ee/en/2026/06/01/normak-ja-dukulis-voitsid-valgas-rein-haavistu-randkarika-ja-1000-eurose-rahalise-preemia/' },
                { date: '2.05.2026', event: 'EMV 1. etapp, Põlva', result: '1. koht – etapivõit', source: 'https://msport.ee/en/2026/05/02/kodurajal-kulgvankrite-klassis-voitnud-robert-lihtsa-ei-olnud-lihtne/' }
            ]
        },
        {
            name: 'Kaarel Tilk',
            number: '733',
            type: 'solo',
            class: 'MX Open · Husqvarna',
            results: [
                { date: '13.–14.11.2026', event: 'Tallinna Supercross, Saku Suurhall', result: 'Reedese finaali 9., laupäevase finaali 11.', source: 'https://speedhive.mylaps.com/events/3780558' },
                { date: '17.10.2026', event: 'Väike-Maarja Müüriku Sügiskross (MX Open)', result: '2. koht (sõidud 4. ja 2.)', source: 'https://speedhive.mylaps.com/events/3752390' },
                { date: '10.10.2026', event: 'EHK2 Saku Staadionikross (MX Pro)', result: '2. koht (sõidud 1., 3., 2. ja 1.)', source: 'https://speedhive.mylaps.com/events/3749390' },
                { date: 'Okt 2026', event: 'EHK2 karikasari MX Pro, üldarvestus', result: '2. koht, 212 p', source: 'https://speedhive.mylaps.com/organizations/21235/championships' },
                { date: '3.–4.10.2026', event: 'Rahvuste Motokross, Ernée (Prantsusmaa)', result: 'Eesti koondis 12.; Tilk kvalifikatsioonis 17., 3. sõidus 29.', source: 'https://msport.ee/en/2026/10/04/eesti-lopetas-rahvuste-motokrossi-12-kohaga/' },
                { date: 'Sept 2026', event: 'ADAC MX Masters (Saksamaa), hooaja lõppseis', result: '15. koht, 115 p', source: 'https://crossmagazin.de/rennergebnisse/adac-mx-masters-2026/das-adac-mx-masters-in-fuerstlich-drehna-in-zahlen-6' },
                { date: 'Sept 2026', event: 'Motokrossi Eesti meistrivõistlused MX Open, üldarvestus', result: '3. koht, 247 p', top: true, source: 'https://msport.ee/en/2026/09/19/1130533/' },
                { date: '19.09.2026', event: 'EMV 5. etapp, Maardu', result: '5. koht (sõidud 5., 3. ja 5.)', source: 'https://speedhive.mylaps.com/events/3713225' },
                { date: '12.09.2026', event: 'EHK2 Rakvere Motokross (MX Pro)', result: '1. koht – võitis mõlemad sõidud', source: 'https://speedhive.mylaps.com/events/3701457' },
                { date: '5.09.2026', event: 'EMV 4. etapp, Lange', result: '4. koht (sõidud 2. ja 5.)', source: 'https://speedhive.mylaps.com/events/3689715' },
                { date: '20.08.2026', event: 'EMV 3. etapp, Pärnu', result: '1. koht – võitis mõlemad sõidud, superfinaalis 2.', source: 'https://speedhive.mylaps.com/events/3664647' },
                { date: '2026', event: 'Motokrossi Euroopa meistrivõistlused EMX Open', result: '8. koht, 23 p', source: 'https://mxgpresults.com/emxopen/standings' },
                { date: '1.07.2026', event: 'Kolmapäevakross, 4. etapp', result: '1. koht – võitis mõlemad sõidud', source: 'https://speedhive.mylaps.com/events/3586674' },
                { date: '20.06.2026', event: 'EMV 2. etapp, Tihemetsa', result: '6. koht (sõidud 7. ja 5.)', source: 'https://speedhive.mylaps.com/events/3572268' },
                { date: '1.05.2026', event: 'EMV 1. etapp, Põlva', result: '2. koht, 59 p (sõidud 1., 4. ja 5.)', source: 'https://speedhive.mylaps.com/events/3485517' },
                { date: '18.04.2026', event: 'Mulgikross, MX Liiga 1. etapp (Mehed 500cc)', result: '2. koht, 106 p (sõidud 4. ja 1.)', source: 'https://speedhive.mylaps.com/events/3466377' },
                { date: '11.04.2026', event: 'Eesti Liivakuningas, Saku', result: '1. koht – Eesti Liivakuningas 2026 (sõidud 3., 1. ja 1.)', top: true, source: 'https://speedhive.mylaps.com/events/3456168' }
            ]
        },
        {
            name: 'Janno Kuus / Cheron Lukk',
            number: '76',
            type: 'kv',
            class: 'Külgvankrid · KTM',
            results: [
                { date: 'Sept 2026', event: 'Motokrossi Eesti meistrivõistlused, üldarvestus', result: '6. koht, 104 p', source: 'https://speedhive.mylaps.com/organizations/23942/championships' },
                { date: '6.09.2026', event: 'EMV 4. etapp, Lange', result: '5. koht', source: 'https://speedhive.mylaps.com/events/3689715' },
                { date: '16.08.2026', event: 'EMV 3. etapp, Pärnu', result: '4. koht (1. sõidus 3.)', source: 'https://speedhive.mylaps.com/events/3659955' },
                { date: '25.–26.07.2026', event: 'MM-etapp, Madona (Läti)', result: 'Osalesid MM-etapil', source: 'https://sidecarcross.com/2026/07/2026-gp9-madona-lat/' },
                { date: '21.06.2026', event: 'EMV 2. etapp, Tihemetsa', result: '4. koht', source: 'https://speedhive.mylaps.com/events/3572268' }
            ]
        },
        {
            name: 'Janno Kuus / Marken Järv',
            number: '76',
            type: 'kv',
            class: 'Külgvankrid · Eesti karikavõistlused',
            results: [
                { date: 'Sept 2026', event: 'Eesti karikavõistlused, üldarvestus', result: '16. koht, 36 p', source: 'https://speedhive.mylaps.com/organizations/23942/championships' },
                { date: '20.09.2026', event: 'Eesti karikavõistluste etapp, Maardu', result: '3. koht', top: true, source: 'https://speedhive.mylaps.com/events/3713225' }
            ]
        },
        {
            name: 'Janno Kuus',
            number: '6',
            type: 'solo',
            class: 'MX Liiga Hobi D',
            results: [
                { date: 'Sept 2026', event: 'Eesti karikavõistlused (MX Liiga) Hobi D, üldarvestus', result: '6. koht, 240 p', source: 'https://speedhive.mylaps.com/organizations/23942/championships' },
                { date: '29.08.2026', event: 'MX Liiga 5. etapp, Karksi-Nuia', result: '7. koht', source: 'https://speedhive.mylaps.com/events/3678339' },
                { date: '31.05.2026', event: 'MX Liiga 2. etapp, Valga', result: '3. koht, 100 p', source: 'https://speedhive.mylaps.com/events/3535608' },
                { date: '1.05.2026', event: 'EMV 1. etapp, Põlva (MX Hobi)', result: '10. koht', source: 'https://speedhive.mylaps.com/events/3485517' },
                { date: '19.04.2026', event: 'Vilaski kestvuskross (Hobi D)', result: '4. koht', source: 'https://speedhive.mylaps.com/events/3470400' },
                { date: '18.04.2026', event: 'Mulgikross, MX Liiga 1. etapp', result: '9. koht', source: 'https://speedhive.mylaps.com/events/3466377' }
            ]
        },
        {
            name: 'Cheron Lukk',
            number: '76',
            type: 'solo',
            class: 'MX Liiga Hobi D · kestvuskross',
            results: [
                { date: 'Okt 2026', event: 'Kestvuskrossi Eesti meistrivõistlused Enduro, üldarvestus', result: '5. koht, 30 p', source: 'https://speedhive.mylaps.com/organizations/23942/championships' },
                { date: 'Sept 2026', event: 'Eesti karikavõistlused (MX Liiga) Hobi D, üldarvestus', result: '8. koht, 214 p', source: 'https://speedhive.mylaps.com/organizations/23942/championships' },
                { date: '11.10.2026', event: 'Paikuse kestvuskross (Hobi B)', result: '5. koht', source: 'https://speedhive.mylaps.com/events/3747203' },
                { date: '29.08.2026', event: 'MX Liiga 5. etapp, Karksi-Nuia', result: '12. koht', source: 'https://speedhive.mylaps.com/events/3678339' },
                { date: '1.08.2026', event: 'MMM 2026, Tihemetsa (Kärnatajad)', result: '7. koht', source: 'https://speedhive.mylaps.com/events/3637215' },
                { date: '31.05.2026', event: 'MX Liiga 2. etapp, Valga', result: '9. koht', source: 'https://speedhive.mylaps.com/events/3535608' },
                { date: '24.05.2026', event: 'Mõedaka kestvuskross (Enduro)', result: '5. koht', source: 'https://speedhive.mylaps.com/events/3523620' },
                { date: '1.05.2026', event: 'EMV 1. etapp, Põlva (MX Hobi)', result: '19. koht', source: 'https://speedhive.mylaps.com/events/3485517' },
                { date: '19.04.2026', event: 'Vilaski kestvuskross (Enduro)', result: '7. koht', source: 'https://speedhive.mylaps.com/events/3470400' },
                { date: '18.04.2026', event: 'Mulgikross, MX Liiga 1. etapp', result: '4. koht', source: 'https://speedhive.mylaps.com/events/3466377' }
            ]
        },
        {
            name: 'Oliver Sebastian Lamp',
            number: '2',
            type: 'solo',
            class: 'MX Liiga Hobi E · EHK2 MX Zero',
            results: [
                { date: 'Sept 2026', event: 'EHK2 karikasari MX Zero, üldarvestus', result: '12. koht, 77 p', source: 'https://speedhive.mylaps.com/organizations/21235/championships' },
                { date: 'Sept 2026', event: 'Eesti karikavõistlused (MX Liiga) Hobi E, üldarvestus', result: '29. koht, 78 p', source: 'https://speedhive.mylaps.com/organizations/23942/championships' },
                { date: '26.09.2026', event: 'Saku Tankodroomi Motokross (MX E)', result: '5. koht', source: 'https://speedhive.mylaps.com/events/3724988' },
                { date: '8.08.2026', event: 'EHK2 Võnnu Motokross (MX Zero)', result: '6. koht', source: 'https://speedhive.mylaps.com/events/3645519' },
                { date: '18.04.2026', event: 'Mulgikross, MX Liiga 1. etapp', result: '6. koht', source: 'https://speedhive.mylaps.com/events/3466377' },
                { date: '11.04.2026', event: 'Eesti Liivakuningas, Saku (MX Zero)', result: '2. koht', source: 'https://speedhive.mylaps.com/events/3456168' }
            ]
        },
        {
            name: 'Marken Järv',
            number: '8',
            type: 'solo',
            class: 'MX Hobi · Husqvarna',
            results: [
                { date: 'Sept 2026', event: 'Eesti karikavõistlused (MX Liiga) Hobi D, üldarvestus', result: '20. koht, 131 p', source: 'https://speedhive.mylaps.com/organizations/23942/championships' },
                { date: '5.09.2026', event: 'EMV 4. etapp, Lange (MX Hobi)', result: '9. koht', source: 'https://speedhive.mylaps.com/events/3689715' },
                { date: '29.08.2026', event: 'MX Liiga 5. etapp, Karksi-Nuia', result: '6. koht', source: 'https://speedhive.mylaps.com/events/3678339' },
                { date: '8.08.2026', event: 'EHK2 Võnnu Motokross (MX X)', result: '3. koht', source: 'https://www.ehkk.ee/ehk2-vonnu-motokross-2026/' },
                { date: '1.08.2026', event: 'MMM 2026, Tihemetsa (Kärnatajad)', result: '18. koht', source: 'https://speedhive.mylaps.com/events/3637215' },
                { date: '31.05.2026', event: 'MX Liiga 2. etapp, Valga', result: '13. koht', source: 'https://speedhive.mylaps.com/events/3535608' },
                { date: '1.05.2026', event: 'EMV 1. etapp, Põlva (MX Hobi)', result: '11. koht', source: 'https://speedhive.mylaps.com/events/3485517' }
            ]
        },
        {
            name: 'Sten Saarnits',
            number: '279',
            type: 'solo',
            class: 'MX Liiga Hobi E · EHK2 MX Zero',
            results: [
                { date: 'Sept 2026', event: 'Eesti karikavõistlused (MX Liiga) Hobi E, üldarvestus', result: '9. koht, 188 p', source: 'https://speedhive.mylaps.com/organizations/23942/championships' },
                { date: 'Sept 2026', event: 'EHK2 karikasari MX Zero, üldarvestus', result: '13. koht, 76 p', source: 'https://speedhive.mylaps.com/organizations/21235/championships' },
                { date: '12.09.2026', event: 'EHK2 Rakvere Motokross (MX Zero)', result: '14. koht', source: 'https://speedhive.mylaps.com/events/3701457' },
                { date: '29.08.2026', event: 'MX Liiga 5. etapp, Karksi-Nuia', result: '12. koht', source: 'https://speedhive.mylaps.com/events/3678339' },
                { date: '8.08.2026', event: 'EHK2 Võnnu Motokross (MX Zero)', result: '9. koht', source: 'https://speedhive.mylaps.com/events/3645519' },
                { date: '31.05.2026', event: 'MX Liiga 2. etapp, Valga', result: '10. koht', source: 'https://speedhive.mylaps.com/events/3535608' },
                { date: '10.05.2026', event: 'EHK2 Türi Motokross (MX Zero)', result: '6. koht', source: 'https://speedhive.mylaps.com/events/3501612' },
                { date: '1.05.2026', event: 'EMV 1. etapp, Põlva (MX Hobi)', result: '31. koht', source: 'https://speedhive.mylaps.com/events/3485517' },
                { date: '18.04.2026', event: 'Mulgikross, MX Liiga 1. etapp', result: '10. koht', source: 'https://speedhive.mylaps.com/events/3466377' }
            ]
        },
        {
            name: 'Karl-Markus Jens',
            number: '757',
            type: 'solo',
            class: 'MX Liiga Hobi D',
            results: [
                { date: 'Sept 2026', event: 'Eesti karikavõistlused (MX Liiga) Hobi D, üldarvestus', result: '26. koht, 68 p', source: 'https://speedhive.mylaps.com/organizations/23942/championships' },
                { date: '8.08.2026', event: 'EHK2 Võnnu Motokross (MX X)', result: '19. koht', source: 'https://speedhive.mylaps.com/events/3645519' },
                { date: '31.05.2026', event: 'MX Liiga 2. etapp, Valga', result: '8. koht', source: 'https://speedhive.mylaps.com/events/3535608' },
                { date: '1.05.2026', event: 'EMV 1. etapp, Põlva (MX Hobi)', result: '23. koht', source: 'https://speedhive.mylaps.com/events/3485517' }
            ]
        },
        {
            name: 'Kaarel Libe',
            number: '19',
            type: 'solo',
            class: 'EHK2 MX Zero',
            results: [
                { date: 'Sept 2026', event: 'EHK2 karikasari MX Zero, üldarvestus', result: '32. koht, 29 p', source: 'https://speedhive.mylaps.com/organizations/21235/championships' },
                { date: '8.08.2026', event: 'EHK2 Võnnu Motokross (MX Zero)', result: '7. koht', source: 'https://speedhive.mylaps.com/events/3645519' },
                { date: '1.08.2026', event: 'MMM 2026, Tihemetsa (Kärnatajad)', result: '25. koht', source: 'https://speedhive.mylaps.com/events/3637215' },
                { date: '1.05.2026', event: 'EMV 1. etapp, Põlva (MX Hobi)', result: '32. koht', source: 'https://speedhive.mylaps.com/events/3485517' }
            ]
        },
        {
            name: 'Harri Oberg',
            number: '200',
            type: 'solo',
            class: 'MX Liiga Hobi E · EHK2 MX Zero',
            results: [
                { date: '8.08.2026', event: 'EHK2 Võnnu Motokross (MX Zero)', result: '21. koht', source: 'https://speedhive.mylaps.com/events/3645519' },
                { date: '18.04.2026', event: 'Mulgikross, MX Liiga 1. etapp', result: '27. koht', source: 'https://speedhive.mylaps.com/events/3466377' }
            ]
        },
        {
            name: 'Sander Jõeots',
            number: '4',
            type: 'solo',
            class: 'MX Liiga Hobi E · EHK2 MX Zero',
            results: [
                { date: '8.08.2026', event: 'EHK2 Võnnu Motokross (MX Zero)', result: '28. koht', source: 'https://speedhive.mylaps.com/events/3645519' },
                { date: '18.04.2026', event: 'Mulgikross, MX Liiga 1. etapp', result: '26. koht', source: 'https://speedhive.mylaps.com/events/3466377' }
            ]
        },
        {
            name: 'Keiro Lukk',
            number: '78',
            type: 'solo',
            class: 'MX Hobi',
            results: [
                { date: '1.05.2026', event: 'EMV 1. etapp, Põlva (MX Hobi)', result: '34. koht', source: 'https://speedhive.mylaps.com/events/3485517' }
            ]
        }
    ],

    // Sõitjad, kelle 2026. aasta tulemusi ajavõtu andmetest ei leitud.
    // Kui tulemus olemas, tõsta sõitja ülemisse nimekirja.
    // Andreas Tobreluts (#91), Lauri Lammertson (#666) ja Henry Mandel – 2026. aasta tulemusi ei leitud.
    // Lisa siia kujul { name: 'Nimi', number: '91', class: 'MX Hobi E' }, kui soovid neid nimekirjas näidata.
    pending: [
    ]
};
