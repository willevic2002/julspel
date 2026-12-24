// Bilderna. Ordningen slumpas när man spelar. x/y = punkten (i % av bilden) som zoomen startar på. accept = fler godkända svar.
export const CELEBS = [
  {"file": "img/22.jpg", "name": "Björn Borg", "accept": ["Borg"], "x": 49, "y": 22, "author": "Henrik Mill", "license": "CC BY 3.0", "source": "https://commons.wikimedia.org/wiki/File:Bj%C3%B6rn_Borg_2013-11-06_001_(cropped).jpg"},
  {"file": "img/21.jpg", "name": "Drottning Silvia", "accept": ["Silvia", "Drottningen"], "x": 63, "y": 29, "author": "Frankie Fouganthin", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Queen_Silvia_of_Sweden_in_June_2023-2_(cropped).jpg"},
  {"file": "img/14.jpg", "name": "Rowan Atkinson (Mr Bean)", "accept": ["Rowan Atkinson", "Atkinson", "Mr Bean", "Mister Bean", "Bean"], "x": 58, "y": 32, "author": "Eva Rinaldi", "license": "CC BY-SA 2.0", "source": "https://commons.wikimedia.org/wiki/File:Rowan_Atkinson,_2011.jpg"},
  {"file": "img/28.jpg", "name": "Elvis Presley", "accept": ["Elvis", "Presley"], "x": 53, "y": 40, "author": "Okänd", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Elvis_Presley,_Modern_Screen,_June_1958.jpg"},
  {"file": "img/02.jpg", "name": "Carola Häggkvist", "accept": ["Carola", "Häggkvist"], "x": 56, "y": 29, "author": "Frankie Fouganthin", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Carola_H%C3%A4ggkvist_in_June_2015-3.jpg"},
  {"file": "img/34.jpg", "name": "Olof Palme", "accept": ["Palme", "Olof"], "x": 45, "y": 53, "author": "Firma Hagblom-Foto", "license": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Olof_Palme_-_Alvin_(239694).jpg"},
  {"file": "img/10.jpg", "name": "Donald Trump", "accept": ["Trump", "Donald"], "x": 65, "y": 41, "author": "Daniel Torok", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Official_Presidential_Portrait_of_President_Donald_J._Trump_(2025).jpg"},
  {"file": "img/30.jpg", "name": "Ernst Kirchsteiger", "accept": ["Ernst", "Kirchsteiger"], "x": 54, "y": 31, "author": "Vogler", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Ernst_Kirchsteiger.jpg"},
  {"file": "img/07.jpg", "name": "Kronprinsessan Victoria", "accept": ["Victoria", "Prinsessan Victoria", "Kronprinsessan"], "x": 35, "y": 35, "author": "Steffen Prößdorf", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:2025-11-18_Event,_Besuch_der_Kronprinzessin_Victoria_von_Schweden_beim_deutschen_Bundespr%C3%A4sidenten_Frank-Walter_Steinmeier_im_November_2025_STP_9817-2.jpg"},
  {"file": "img/25.jpg", "name": "Astrid Lindgren", "accept": ["Astrid", "Lindgren"], "x": 38, "y": 44, "author": "Okänd", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Lindgren_1960.jpg"},
  {"file": "img/01.jpg", "name": "Zlatan Ibrahimović", "accept": ["Zlatan", "Ibrahimović"], "x": 40, "y": 27, "author": "Colleen Sturtevant", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Zlatan_Ibrahimovi%C4%87_nyc.jpg"},
  {"file": "img/27.jpg", "name": "Drottning Elizabeth", "accept": ["Elizabeth", "Elisabeth", "Elizabeth II", "Drottning Elizabeth II", "Drottning Elizabeth den andra", "Drottningen av England", "Englands drottning"], "x": 47, "y": 9, "author": "Donald McKague", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Queen_Elizabeth_II_official_portrait_for_1959_tour_(retouched)_(cropped)_(3-to-4_aspect_ratio).jpg"},
  {"file": "img/29.jpg", "name": "Leif GW Persson", "accept": ["Leif GW", "GW", "GW Persson", "Leif Persson", "Persson"], "x": 61, "y": 17, "author": "Albin Olsson", "license": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Leif_GW_Persson,_Bokm%C3%A4ssan_2013_3_(crop).jpg"},
  {"file": "img/24.jpg", "name": "Agnetha Fältskog", "accept": ["Agnetha", "Agneta", "Fältskog", "Agneta i ABBA"], "x": 67, "y": 37, "author": "Stockholm Pride", "license": "CC BY 3.0", "source": "https://commons.wikimedia.org/wiki/File:Agnetha_F%C3%A4ltskog_2013-07-22_002_(cropped).jpg"},
  {"file": "img/26.jpg", "name": "Barack Obama", "accept": ["Obama", "Barack"], "x": 49, "y": 26, "author": "Official White House Photo by Pete Souza", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:President_Barack_Obama.jpg"},
  {"file": "img/05.jpg", "name": "Kung Carl XVI Gustaf", "accept": ["Kungen", "Carl XVI Gustaf", "Carl Gustaf", "Kung Carl Gustaf", "Carl den sextonde Gustaf", "Kung Carl den sextonde Gustaf", "Knugen", "Sveriges kung"], "x": 33, "y": 34, "author": "Lula Oficial", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:06.11.2025_%E2%80%93_Recep%C3%A7%C3%A3o_Oficial_dos_Chefes_de_Delega%C3%A7%C3%A3o_da_C%C3%BApula_do_Clima_(54906269035)_(Carlos_XVI_Gustavo).jpg"},
  {"file": "img/15.jpg", "name": "Robert Gustafsson", "accept": ["Gustafsson"], "x": 49, "y": 45, "author": "Frankie Fouganthin", "license": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Robert_Gustafsson,_2015.jpg"},
  {"file": "img/33.jpg", "name": "Marilyn Monroe", "accept": ["Marilyn", "Monroe"], "x": 41, "y": 36, "author": "Bert Parry", "license": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Monroecirca1953.jpg"},
];

// Demon (spela.html#DEMO): får inte innehålla kändisar från det riktiga spelet.
export const DEMO = [
  {"file": "img/31.jpg", "name": "Gunde Svan", "accept": ["Gunde", "Svan"], "x": 61, "y": 44, "author": "Ailura", "license": "CC BY-SA 3.0 at", "source": "https://commons.wikimedia.org/wiki/File:20190225_Seefeld_3347_Gunde_Svan.jpg"},
  {"file": "img/36.jpg", "name": "Benny Andersson", "accept": ["Benny", "Benny i ABBA"], "x": 41, "y": 25, "author": "Nicho Södling", "license": "CC BY 3.0", "source": "https://commons.wikimedia.org/wiki/File:Benny_Andersson_2012-09-24_001_(cropped).jpg"},
  {"file": "img/11.jpg", "name": "Leonardo DiCaprio", "accept": ["DiCaprio", "Di Caprio", "Leonardo", "Leo"], "x": 36, "y": 34, "author": "Raph_PH", "license": "CC BY 4.0", "source": "https://commons.wikimedia.org/wiki/File:LeoPTABFI191125-28_(cropped).jpg"},
];

// Tv-läget: felaktiga alternativ tas ur samma grupp som rätt svar, så att de är rimliga.
export const GROUPS = [
  ["Drottning Silvia", "Kronprinsessan Victoria", "Drottning Elizabeth", "Drottning Margrethe", "Drottning Sonja", "Prinsessan Madeleine", "Prinsessan Sofia", "Prinsessan Christina"],
  ["Agnetha Fältskog", "Carola Häggkvist", "Anni-Frid Lyngstad", "Lena Philipsson", "Pernilla Wahlgren", "Kikki Danielsson", "Lotta Engberg", "Helen Sjöholm"],
  ["Marilyn Monroe", "Grace Kelly", "Sophia Loren", "Brigitte Bardot", "Ingrid Bergman", "Doris Day", "Anita Ekberg"],
  ["Astrid Lindgren", "Tove Jansson", "Selma Lagerlöf", "Elsa Beskow", "Barbro Lindgren", "Kerstin Ekman"],
  ["Kung Carl XVI Gustaf", "Kung Harald", "Kung Charles", "Prins Philip", "Prins Bertil", "Kung Juan Carlos"],
  ["Björn Borg", "Zlatan Ibrahimović", "Stefan Edberg", "Mats Wilander", "Ingemar Stenmark", "Henrik Larsson", "Fredrik Ljungberg", "Tomas Brolin"],
  ["Olof Palme", "Ingvar Carlsson", "Carl Bildt", "Göran Persson", "Thorbjörn Fälldin", "Tage Erlander"],
  ["Donald Trump", "Joe Biden", "Bill Clinton", "George W. Bush", "Boris Johnson", "Ronald Reagan"],
  ["Barack Obama", "Nelson Mandela", "Denzel Washington", "Will Smith", "Morgan Freeman", "Martin Luther King"],
  ["Elvis Presley", "James Dean", "Cliff Richard", "Frank Sinatra", "Paul Anka", "Jerry Lee Lewis"],
  ["Leif GW Persson", "Jan Guillou", "Lasse Åberg", "Sven Wollter", "Lasse Berghagen", "Sven-Bertil Taube"],
  ["Robert Gustafsson", "Johan Rheborg", "Peter Dalle", "Johan Ulveson", "Henrik Dorsin", "Claes Månsson"],
  ["Ernst Kirchsteiger", "Per Morberg", "Leif Mannerström", "Mikael Persbrandt", "Peter Stormare", "Plura Jonsson"],
  ["Rowan Atkinson (Mr Bean)", "Roger Moore (James Bond)", "Peter Falk (Columbo)", "John Cleese (Pang i bygget)", "Larry Hagman (Dallas)", "David Suchet (Poirot)"],
];

// Felaktiga alternativ i provrundan. Passar vem som än är på bilden.
export const JOKES = ['Jultomten', 'Kalle Anka', 'Grinchen', 'Karl-Bertil Jonsson', 'Rudolf med röda mulen', 'Pippi Långstrump', 'Alfons Åberg'];
