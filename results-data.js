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
                { date: '14.06.2026', event: 'MM-etapp, Karksi-Nuia', result: '10. koht (sõidud 9. ja 12.) – elu parim MM-etapp', top: true, source: 'https://msport.ee/en/2026/06/14/voimas-rillo-ja-saar-votsid-eesti-mm-etapil-kaksikvoidu-elu-voistluse-teinud-normak-ja-dukulis-olid-kulgvankritel-kuuendad/' },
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
                { date: 'Okt 2026', event: 'Rahvuste Motokross, Ernée (Prantsusmaa)', result: 'Eesti koondises, MX Open klass', source: 'https://msport.ee/en/2026/09/24/rahvuste-motokrossi-koondises-asendab-harri-kullast-kaarel-tilk/' },
                { date: 'Sept 2026', event: 'Motokrossi Eesti meistrivõistlused MX Open, üldarvestus', result: '3. koht', top: true, source: 'https://msport.ee/en/2026/09/19/1130533/' },
                { date: '1.05.2026', event: 'EMV 1. etapp, Põlva', result: '2. koht, 59 p (1. sõidu võit)', source: 'https://mx1onboard.com/race-results-estonia-mx-masters-round-1-2026/' },
                { date: '18.04.2026', event: 'Mulgikross (MX Liiga 1. etapp), Mehed 500cc', result: '2. koht, 106 p (2. sõidu võit)', source: 'https://msport.ee/en/2026/04/20/harri-kullas-voitis-40-juubelit-tahistanud-mulgikrossi/' },
                { date: '11.04.2026', event: 'Eesti Liivakuningas, Saku', result: '1. koht – Eesti Liivakuningas 2026', top: true, source: 'https://www.ehkk.ee/liivakuningas/' }
            ]
        },
        {
            name: 'Marken Järv',
            number: '8',
            type: 'solo',
            class: 'MX Hobi · Husqvarna',
            results: [
                { date: 'Aug 2026', event: 'EHK2 Võnnu Motokross', result: '3. koht, MX X klass', source: 'https://www.ehkk.ee/ehk2-vonnu-motokross-2026/' }
            ]
        },
        {
            name: 'Janno Kuus / Cheron Lukk',
            number: '76',
            type: 'kv',
            class: 'Külgvankrid · KTM',
            results: [
                { date: '25.–26.07.2026', event: 'MM-etapp, Madona (Läti)', result: 'Osalesid MM-etapil', source: 'https://sidecarcross.com/2026/07/2026-gp9-madona-lat/' },
                { date: '16.08.2026', event: 'EMV 3. etapp, Pärnu', result: '1. sõit: 3. koht', source: 'https://msport.ee/en/2026/08/17/karl-robin-rillo-voitis-arctic-sport-mx-masters-3-etapi-parnus/' }
            ]
        },
        {
            name: 'Janno Kuus / Marken Järv',
            number: '',
            type: 'kv',
            class: 'Külgvankrid',
            results: [
                { date: '2026', event: 'Eesti karikavõistlused', result: 'Sõitsid ühise ekipaažina' }
            ]
        },
        {
            name: 'Janno Kuus',
            number: '6',
            type: 'solo',
            class: 'MX Liiga Hobi D · Husqvarna',
            results: [
                { date: '31.05.2026', event: 'MX Liiga 2. etapp, Valga', result: '3. koht, 100 p', source: 'https://msport.ee/en/2026/06/01/normak-ja-dukulis-voitsid-valgas-rein-haavistu-randkarika-ja-1000-eurose-rahalise-preemia/' }
            ]
        }
    ],

    // Sõitjad, kelle 2026. aasta tulemused on veel lisamata.
    // Kui tulemus olemas, tõsta sõitja ülemisse nimekirja.
    pending: [
        { name: 'Karl-Markus Jens', number: '82', class: 'MX Hobi D' },
        { name: 'Kaarel Libe', number: '19', class: 'MX Hobi E' },
        { name: 'Sten Saarnits', number: '279', class: 'MX Hobi E' },
        { name: 'Harri Oberg', number: '200', class: 'MX Hobi E' },
        { name: 'Andreas Tobreluts', number: '91', class: 'MX Hobi E' },
        { name: 'Lauri Lammertson', number: '666', class: 'MX Hobi E' },
        { name: 'Sander Jõeots', number: '4', class: 'MX Hobi E' },
        { name: 'Henry Mandel', number: '', class: '' },
        { name: 'Keiro Lukk', number: '', class: '' }
    ]
};
