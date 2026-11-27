const allCountries = [
  "India", "USA", "Jamaica", "Kenya", "Ethiopia", "Australia", "UK",
  "China", "Japan", "South Korea", "Germany", "France", "Italy", "Spain",
  "Norway", "Sweden", "Canada", "Brazil", "South Africa", "Nigeria",
  "New Zealand", "Pakistan", "Sri Lanka"
];

const sportsData = {
  "100m Sprint": {
    type: "time",
    world: { men: "9.58s (Usain Bolt, JAM, 2009)", women: "10.49s (Florence Griffith-Joyner, USA, 1988)" },
    fallback: { men: "10.12s (National Record)", women: "11.24s (National Record)" },
    national: {
      India: { men: "10.09s (Gurindervir Singh, 2026)", women: "11.17s (Dutee Chand, 2021)" },
      USA: { men: "9.69s (Tyson Gay, 2009)", women: "10.49s (Florence Griffith-Joyner, 1988)" },
      Jamaica: { men: "9.58s (Usain Bolt, 2009)", women: "10.54s (Elaine Thompson-Herah, 2021)" },
      Kenya: { men: "9.77s (Ferdinand Omanyala, 2021)", women: "11.35s (Maximila Imali, 2022)" },
      Ethiopia: { men: "10.30s (Wetere Galcha, 2008)", women: "11.55s (Tegest Tamangnu, 2016)" },
      Australia: { men: "9.93s (Patrick Johnson, 2003)", women: "10.96s (Torrie Lewis, 2024)" },
      UK: { men: "9.83s (Zharnel Hughes, 2023)", women: "10.83s (Dina Asher-Smith, 2019)" },
      China: { men: "9.83s (Su Bingtian, 2021)", women: "10.79s (Li Xuemei, 1997)" },
      Japan: { men: "9.95s (Ryota Yamagata, 2021)", women: "11.21s (Chisato Fukushima, 2010)" },
      "South Korea": { men: "10.07s (Kim Kuk-young, 2017)", women: "11.49s (Lee Young-sook, 1994)" },
      Germany: { men: "9.99s (Owen Ansah, 2024)", women: "10.81s (Marlies Göhr, 1983)" },
      France: { men: "9.86s (Jimmy Vicaut, 2015)", women: "10.73s (Christine Arron, 1998)" },
      Italy: { men: "9.80s (Marcell Jacobs, 2021)", women: "11.01s (Zaynab Dosso, 2024)" },
      Spain: { men: "10.06s (Bruno Hortelano, 2016)", women: "11.06s (Sandra Myers, 1991)" },
      Norway: { men: "9.99s (Jaysuma Saidy Ndure, 2011)", women: "11.10s (Ezinne Okparaebo, 2012)" },
      Sweden: { men: "10.08s (Henrik Larsson, 2024)", women: "11.16s (Linda Haglund, 1980)" },
      Canada: { men: "9.84s (Donovan Bailey, 1996)", women: "10.95s (Audrey Leduc, 2024)" },
      Brazil: { men: "9.93s (Erik Cardoso, 2025)", women: "10.91s (Rosângela Santos, 2017)" },
      "South Africa": { men: "9.82s (Akani Simbine, 2024)", women: "10.98s (Carina Horn, 2018)" },
      Nigeria: { men: "9.85s (Olusoji Fasuba, 2006)", women: "10.79s (Blessing Okagbare, 2013)" },
      "New Zealand": { men: "10.08s (Eddie Osei-Nketia, 2022)", women: "11.13s (Zoe Hobbs, 2023)" },
      Pakistan: { men: "10.35s (Shajar Abbas, 2022)", women: "11.81s (Sadaf Siddiqui, 2008)" },
      "Sri Lanka": { men: "9.96s (Yupun Abeykoon, 2022)", women: "11.04s (Susanthika Jayasinghe, 2000)" }
    },
    tnState: { men: "10.27s (Elakkiyadasan Kanadasan, TN)", women: "11.26s (Dhanalakshmi Sekar, TN)" },
    state: { men: "10.55s – 10.95s", women: "11.80s – 12.30s" },
    school: { men: "11.50s – 12.50s", women: "13.00s – 14.20s" }
  },
  "200m Sprint": {
    type: "time",
    world: { men: "19.19s (Usain Bolt, JAM, 2009)", women: "21.34s (Florence Griffith-Joyner, USA, 1988)" },
    fallback: { men: "20.25s (National Record)", women: "22.75s (National Record)" },
    national: {
      India: { men: "20.32s (Animesh Kujur, 2025)", women: "22.82s (Saraswati Saha, 2002)" },
      USA: { men: "19.31s (Noah Lyles, 2022)", women: "21.34s (Florence Griffith-Joyner, 1988)" },
      Jamaica: { men: "19.19s (Usain Bolt, 2009)", women: "21.41s (Shericka Jackson, 2023)" },
      UK: { men: "19.73s (Zharnel Hughes, 2023)", women: "21.88s (Dina Asher-Smith, 2019)" },
      Australia: { men: "20.02s (Gout Gout, 2025)", women: "22.23s (Melinda Gainsford-Taylor, 1997)" },
      China: { men: "19.88s (Xie Zhenye, 2019)", women: "22.01s (Li Xuemei, 1997)" },
      Japan: { men: "20.03s (Shota Iizuka, 2016)", women: "22.88s (Chisato Fukushima, 2016)" },
      Kenya: { men: "20.14s (Carvin Nkanata, 2015)", women: "23.12s (Maximila Imali, 2022)" },
      Germany: { men: "20.02s (Joshua Hartmann, 2023)", women: "21.71s (Marita Koch, 1979)" },
      France: { men: "19.80s (Christophe Lemaitre, 2011)", women: "21.99s (Marie-José Pérec, 1993)" },
      Italy: { men: "19.72s (Pietro Mennea, 1979)", women: "22.56s (Libania Grenot, 2016)" },
      Canada: { men: "19.62s (Andre De Grasse, 2021)", women: "22.36s (Audrey Leduc, 2024)" },
      Brazil: { men: "19.89s (Claudinei da Silva, 1999)", women: "22.47s (Vitória Cristina Rosa, 2022)" },
      "South Africa": { men: "19.69s (Clarence Munyai, 2018)", women: "22.06s (Evette de Klerk, 1989)" },
      Nigeria: { men: "19.73s (Divine Oduduru, 2019)", women: "21.96s (Favour Ofili, 2022)" },
      "Sri Lanka": { men: "20.37s (Yupun Abeykoon, 2022)", women: "22.28s (Susanthika Jayasinghe, 2000)" }
    },
    tnState: { men: "20.73s (Ragul Kumar / Dharun, TN)", women: "23.14s (Dhanalakshmi Sekar, TN)" },
    state: { men: "21.40s – 22.20s", women: "24.20s – 25.50s" },
    school: { men: "23.50s – 25.50s", women: "27.00s – 29.50s" }
  },
  "400m Sprint": {
    type: "time",
    world: { men: "43.03s (Wayde van Niekerk, RSA, 2016)", women: "47.60s (Marita Koch, GDR, 1985)" },
    fallback: { men: "44.85s (National Record)", women: "50.65s (National Record)" },
    national: {
      India: { men: "44.98s (Vishal TK, 2026)", women: "50.79s (Hima Das, 2018)" },
      USA: { men: "43.18s (Michael Johnson, 1999)", women: "48.25s (Sydney McLaughlin-Levrone, 2025)" },
      Jamaica: { men: "43.93s (Rusheen McDonald, 2015)", women: "48.57s (Nickisha Pryce, 2024)" },
      UK: { men: "43.44s (Matthew Hudson-Smith, 2024)", women: "49.41s (Christine Ohuruogu, 2013)" },
      Australia: { men: "44.38s (Darren Clark, 1988)", women: "48.63s (Cathy Freeman, 1996)" },
      "South Africa": { men: "43.03s (Wayde van Niekerk, 2016)", women: "50.12s (Miranda Coetzee, 2024)" },
      Germany: { men: "44.33s (Thomas Schönlebe, 1987)", women: "47.60s (Marita Koch, 1985)" },
      France: { men: "44.46s (Leslie Djhone, 2007)", women: "48.25s (Marie-José Pérec, 1996)" },
      Norway: { men: "44.39s (Håvard Bentdal Ingvaldsen, 2023)", women: "50.80s (Henriette Jæger, 2024)" },
      Japan: { men: "44.77s (Kentaro Sato, 2023)", women: "51.75s (Asami Tanno, 2008)" }
    },
    tnState: { men: "44.98s (Vishal TK / Arokia Rajiv, TN)", women: "52.34s (Vithya Ramraj, TN)" },
    state: { men: "47.20s – 49.00s", women: "54.00s – 57.00s" },
    school: { men: "52.00s – 56.00s", women: "60.00s – 65.00s" }
  },
  "800m Run": {
    type: "time",
    world: { men: "1:40.91 (David Rudisha, KEN, 2012)", women: "1:53.28 (Jarmila Kratochvílová, TCH, 1983)" },
    fallback: { men: "1:44.80 (National Record)", women: "1:58.90 (National Record)" },
    national: {
      India: { men: "1:44.93 (Mohammed Afsal, 2025)", women: "1:59.17 (Tintu Luka, 2010)" },
      Kenya: { men: "1:40.91 (David Rudisha, 2012)", women: "1:54.01 (Pamela Jelimo, 2008)" },
      Ethiopia: { men: "1:42.37 (Mohammed Aman, 2013)", women: "1:56.67 (Werkwuha Getachew, 2021)" },
      USA: { men: "1:41.77 (Bryce Hoppel, 2024)", women: "1:54.97 (Athing Mu, 2023)" },
      UK: { men: "1:41.73 (Sebastian Coe, 1981)", women: "1:54.61 (Keely Hodgkinson, 2024)" },
      Canada: { men: "1:41.20 (Marco Arop, 2024)", women: "1:57.01 (Melissa Bishop, 2015)" },
      "South Africa": { men: "1:42.69 (Hezekiél Sepeng, 1999)", women: "1:54.25 (Caster Semenya, 2018)" }
    },
    tnState: { men: "1:47.80 (Tamil Nadu State Meet Best)", women: "2:04.50 (Gomathi Marimuthu, TN)" },
    state: { men: "1:51 – 1:56", women: "2:08 – 2:15" },
    school: { men: "2:05 – 2:18", women: "2:25 – 2:40" }
  },
  "1500m Run": {
    type: "time",
    world: { men: "3:26.00 (Hicham El Guerrouj, MAR, 1998)", women: "3:48.68 (Faith Kipyegon, KEN, 2023)" },
    fallback: { men: "3:34.50 (National Record)", women: "4:02.10 (National Record)" },
    national: {
      India: { men: "3:35.24 (Jinson Johnson, 2019)", women: "4:02.60 (Harmilan Bains, 2021)" },
      Kenya: { men: "3:26.34 (Bernard Lagat, 2001)", women: "3:48.68 (Faith Kipyegon, 2023)" },
      Ethiopia: { men: "3:29.51 (Lamecha Girma, 2023)", women: "3:50.07 (Genzebe Dibaba, 2015)" },
      Norway: { men: "3:26.73 (Jakob Ingebrigtsen, 2024)", women: "4:00.55 (Grete Waitz, 1978)" },
      UK: { men: "3:27.79 (Josh Kerr, 2024)", women: "3:52.61 (Laura Muir, 2023)" },
      Australia: { men: "3:29.41 (Ollie Hoare, 2023)", women: "3:50.83 (Jessica Hull, 2024)" }
    },
    tnState: { men: "3:42.10 (Tamil Nadu State Record)", women: "4:18.40 (Tamil Nadu State Record)" },
    state: { men: "3:50 – 4:02", women: "4:30 – 4:48" },
    school: { men: "4:20 – 4:45", women: "5:05 – 5:35" }
  },
  "3000m Run": {
    type: "time",
    world: { men: "7:17.55 (Jakob Ingebrigtsen, NOR, 2024)", women: "8:06.11 (Wang Junxia, CHN, 1993)" },
    fallback: { men: "7:38.00 (National Record)", women: "8:45.00 (National Record)" },
    national: {
      India: { men: "7:34.49 (Gulveer Singh, 2025)", women: "8:57.19 (Parul Chaudhary, 2023)" },
      Norway: { men: "7:17.55 (Jakob Ingebrigtsen, 2024)", women: "8:31.75 (Grete Waitz, 1979)" },
      Ethiopia: { men: "7:21.28 (Berihu Aregawi, 2024)", women: "8:16.60 (Genzebe Dibaba, 2014)" },
      Kenya: { men: "7:20.67 (Daniel Komen, 1996)", women: "8:18.49 (Beatrice Chebet, 2024)" },
      China: { men: "7:56.19 (Zhang Guowei, 1987)", women: "8:06.11 (Wang Junxia, 1993)" }
    },
    state: { men: "8:20 – 8:50", women: "9:50 – 10:30" },
    school: { men: "9:30 – 10:15", women: "11:00 – 12:00" }
  },
  "5000m Run": {
    type: "time",
    world: { men: "12:35.36 (Joshua Cheptegei, UGA, 2020)", women: "13:58.06 (Beatrice Chebet, KEN, 2023)" },
    fallback: { men: "13:05.00 (National Record)", women: "14:55.00 (National Record)" },
    national: {
      India: { men: "12:59.77 (Gulveer Singh, 2025)", women: "15:10.35 (Parul Chaudhary, 2023)" },
      Ethiopia: { men: "12:37.35 (Kenenisa Bekele, 2004)", women: "14:00.21 (Gudaf Tsegay, 2023)" },
Kenya: { men: "12:39.74 (Daniel Komen, 1997)", women: "13:58.06 (Beatrice Chebet, 2023)" },
USA: { men: "12:46.96 (Grant Fisher, 2022)", women: "14:19.45 (Alicia Monson, 2023)" },
Norway: { men: "12:48.45 (Jakob Ingebrigtsen, 2021)", women: "14:31.07 (Karoline Bjerkeli Grøvdal, 2024)" }
},
tnState: { men: "13:48.50 (G. Lakshmanan, TN)", women: "15:52.10 (L. Suriya, TN)" },
state: { men: "14:20 – 15:10", women: "17:00 – 18:10" },
school: { men: "16:30 – 18:00", women: "19:30 – 21:30" }
},
"10000m Run": {
type: "time",
world: { men: "26:11.00 (Joshua Cheptegei, UGA, 2020)", women: "28:54.14 (Beatrice Chebet, KEN, 2024)" },
fallback: { men: "27:25.00 (National Record)", women: "31:15.00 (National Record)" },
national: {
India: { men: "27:14.88 (Gulveer Singh, 2025)", women: "31:50.47 (Preeja Sreedharan, 2010)" },
Ethiopia: { men: "26:17.53 (Kenenisa Bekele, 2005)", women: "29:01.03 (Letesenbet Gidey, 2021)" },
Kenya: { men: "26:27.85 (Paul Tergat, 1997)", women: "28:54.14 (Beatrice Chebet, 2024)" },
USA: { men: "26:33.84 (Grant Fisher, 2022)", women: "30:03.82 (Alicia Monson, 2023)" }
},
tnState: { men: "28:54.20 (G. Lakshmanan, TN)", women: "32:39.86 (L. Suriya, TN)" },
state: { men: "30:30 – 32:00", women: "36:00 – 38:30" },
school: { men: "35:00 – 38:00", women: "41:00 – 45:00" }
},
"Marathon (42.2 km)": {
type: "time",
world: { men: "2:00:35 (Kelvin Kiptum, KEN, 2023)", women: "2:09:56 (Ruth Chepngetich, KEN, 2024)" },
fallback: { men: "2:08:30 (National Record)", women: "2:26:00 (National Record)" },
national: {
India: { men: "2:12:00 (Shivnath Singh, 1978)", women: "2:34:43 (O. P. Jaisha, 2015)" },
Kenya: { men: "2:00:35 (Kelvin Kiptum, 2023)", women: "2:09:56 (Ruth Chepngetich, 2024)" },
Ethiopia: { men: "2:01:41 (Kenenisa Bekele, 2019)", women: "2:11:53 (Tigst Assefa, 2023)" },
Japan: { men: "2:04:56 (Kengo Suzuki, 2021)", women: "2:18:59 (Honami Maeda, 2024)" },
USA: { men: "2:04:58 (Khalid Khannouchi, 2002)", women: "2:18:29 (Emily Sisson, 2022)" }
},
state: { men: "2:28:00 – 2:40:00", women: "2:55:00 – 3:15:00" },
school: { men: "Half-Marathon recommended (<18 yrs)", women: "Half-Marathon recommended (<18 yrs)" }
},
"Sprint Hurdles (110m/100m)": {
type: "time",
world: { men: "12.80s (Aries Merritt, USA, 2012)", women: "12.12s (Tobi Amusan, NGR, 2022)" },
fallback: { men: "13.25s (National Record)", women: "12.75s (National Record)" },
national: {
India: { men: "13.27s (Tejas Shirse, 2026)", women: "12.78s (Jyothi Yarraji, 2023)" },
USA: { men: "12.80s (Aries Merritt, 2012)", women: "12.17s (Masai Russell, 2024)" },
Nigeria: { men: "13.27s (Antwon Hicks, 2016)", women: "12.12s (Tobi Amusan, 2022)" },
Jamaica: { men: "12.90s (Omar McLeod, 2017)", women: "12.24s (Ackera Nugent, 2024)" },
China: { men: "12.88s (Liu Xiang, 2006)", women: "12.64s (Zhang Yu, 1993)" }
},
tnState: { men: "13.72s (Surendhar Jayakumar, TN)", women: "13.10s (Nithya Ramraj, TN)" },
state: { men: "14.10s – 14.80s", women: "13.90s – 14.70s" },
school: { men: "14.80s – 16.00s", women: "15.20s – 16.80s" }
},
"400m Hurdles": {
type: "time",
world: { men: "45.94s (Karsten Warholm, NOR, 2021)", women: "50.37s (Sydney McLaughlin-Levrone, USA, 2024)" },
fallback: { men: "48.60s (National Record)", women: "54.90s (National Record)" },
national: {
India: { men: "48.80s (Ayyasamy Dharun, 2019)", women: "55.42s (P. T. Usha, 1984)" },
Norway: { men: "45.94s (Karsten Warholm, 2021)", women: "53.91s (Line Kloster, 2022)" },
USA: { men: "46.17s (Rai Benjamin, 2021)", women: "50.37s (Sydney McLaughlin-Levrone, 2024)" },
Brazil: { men: "46.29s (Alison dos Santos, 2022)", women: "55.15s (Chayenne da Silva, 2021)" }
},
tnState: { men: "48.80s (Ayyasamy Dharun, TN)", women: "55.42s (Vithya Ramraj - Equal NR, TN)" },
state: { men: "51.50s – 53.50s", women: "60.00s – 63.00s" },
school: { men: "56.00s – 60.00s", women: "65.00s – 70.00s" }
},
  "4×400m Relay": {
type: "time",
world: { men: "2:54.29 (USA Team, 1993)", women: "3:15.17 (USSR Team, 1988)" },
fallback: { men: "3:00.50 (National Record)", women: "3:26.50 (National Record)" },
national: {
India: { men: "2:59.05 (Indian Men's Team, 2023)", women: "3:26.89 (Indian Women's Team, 2004)" },
USA: { men: "2:54.29 (USA Team, 1993)", women: "3:15.27 (USA Team, 2024)" },
UK: { men: "2:55.83 (GB Team, 2024)", women: "3:19.72 (GB Team, 2024)" }
},
state: { men: "3:12 – 3:20", women: "3:45 – 3:58" },
school: { men: "3:28 – 3:42", women: "4:05 – 4:25" }
},
"Long Jump": {
type: "distance",
world: { men: "8.95m (Mike Powell, USA, 1991)", women: "7.52m (Galina Chistyakova, URS, 1988)" },
fallback: { men: "8.32m (National Record)", women: "6.82m (National Record)" },
national: {
India: { men: "8.42m (Jeswin Aldrin, 2023)", women: "6.88m (Ancy Sojan, 2026)" },
USA: { men: "8.95m (Mike Powell, 1991)", women: "7.49m (Jackie Joyner-Kersee, 1994)" },
Jamaica: { men: "8.69m (Tajay Gayle, 2019)", women: "7.16m (Elva Goulbourne, 2004)" },
Germany: { men: "8.54m (Lutz Dombrowski, 1980)", women: "7.48m (Heike Drechsler, 1992)" },
Italy: { men: "8.47m (Andrew Howe, 2007)", women: "7.11m (Fiona May, 1998)" }
},
tnState: { men: "8.42m (Jeswin Aldrin - National Record, TN)", women: "6.45m (Sherin Abdul Gafoor, TN)" },
state: { men: "7.20m – 7.65m", women: "5.80m – 6.20m" },
school: { men: "6.20m – 6.80m", women: "5.00m – 5.60m" }
},
"Triple Jump": {
type: "distance",
world: { men: "18.29m (Jonathan Edwards, GBR, 1995)", women: "15.74m (Yulimar Rojas, VEN, 2022)" },
fallback: { men: "17.20m (National Record)", women: "14.25m (National Record)" },
national: {
India: { men: "17.37m (Praveen Chithravel, 2023)", women: "14.11m (Mayookha Johny, 2011)" },
UK: { men: "18.29m (Jonathan Edwards, 1995)", women: "15.15m (Ashia Hansen, 1997)" },
USA: { men: "18.21m (Christian Taylor, 2015)", women: "14.92m (Keturah Orji, 2021)" },
Spain: { men: "18.18m (Jordan Díaz, 2024)", women: "14.87m (Ana Peleteiro, 2021)" }
},
tnState: { men: "17.37m (Praveen Chithravel - National Record, TN)", women: "13.65m (Karthika Gothandapani, TN)" },
state: { men: "15.00m – 15.80m", women: "12.20m – 13.00m" },
school: { men: "13.00m – 14.20m", women: "10.50m – 11.60m" }
},
"High Jump": {
type: "distance",
world: { men: "2.45m (Javier Sotomayor, CUB, 1993)", women: "2.10m (Yaroslava Mahuchikh, UKR, 2024)" },
fallback: { men: "2.30m (National Record)", women: "1.94m (National Record)" },
national: {
India: { men: "2.31m (Sarvesh Kushare, 2026)", women: "1.93m (Pooja Singh, 2025)" },
Italy: { men: "2.39m (Gianmarco Tamberi, 2016)", women: "2.03m (Antonietta Di Martino, 2007)" },
Sweden: { men: "2.42m (Patrik Sjöberg, 1987)", women: "2.06m (Kajsa Bergqvist, 2003)" },
USA: { men: "2.40m (Charles Austin, 1991)", women: "2.05m (Chaunté Lowe, 2010)" }
},
tnState: { men: "2.22m (Bharathi Viswanathan / Jesse Sandesh, TN)", women: "1.84m (Gobika K, TN)" },
state: { men: "2.02m – 2.12m", women: "1.70m – 1.78m" },
school: { men: "1.75m – 1.90m", women: "1.50m – 1.65m" }
},
  "Pole Vault": {
type: "distance",
world: { men: "6.31m (Armand Duplantis, SWE, 2026)", women: "5.06m (Yelena Isinbayeva, RUS, 2009)" },
fallback: { men: "5.65m (National Record)", women: "4.45m (National Record)" },
national: {
India: { men: "5.50m (Dev Meena, 2026)", women: "4.21m (Rosy Meena Paulraj, 2022)" },
Sweden: { men: "6.31m (Armand Duplantis, 2026)", women: "4.83m (Michaela Meijer, 2020)" },
USA: { men: "6.07m (KC Lightfoot, 2023)", women: "4.95m (Katie Moon, 2021)" },
France: { men: "6.05m (Renaud Lavillenie, 2014)", women: "4.75m (Ninon Guillon-Romarin, 2018)" }
},
tnState: { men: "5.31m (Siva Subramani, TN)", women: "4.21m (Rosy Meena Paulraj - National Record, TN)" },
state: { men: "4.50m – 4.90m", women: "3.40m – 3.80m" },
school: { men: "3.40m – 4.10m", women: "2.60m – 3.20m" }
},
"Shot Put": {
type: "distance",
world: { men: "23.56m (Ryan Crouser, USA, 2023)", women: "22.63m (Natalya Lisovskaya, URS, 1987)" },
fallback: { men: "20.80m (National Record)", women: "18.60m (National Record)" },
national: {
India: { men: "21.77m (Tajinderpal Singh Toor, 2023)", women: "18.06m (Manpreet Kaur, 2017)" },
USA: { men: "23.56m (Ryan Crouser, 2023)", women: "20.76m (Chase Jackson, 2023)" },
"New Zealand": { men: "22.90m (Tom Walsh, 2018)", women: "21.24m (Valerie Adams, 2011)" },
Germany: { men: "23.06m (Ulf Timmermann, 1988)", women: "22.45m (Ilona Slupianek, 1980)" }
},
state: { men: "16.00m – 18.00m", women: "13.50m – 15.00m" },
school: { men: "12.00m – 14.50m", women: "10.00m – 12.00m" }
},
"Discus Throw": {
type: "distance",
world: { men: "75.56m (Mykolas Alekna, LTU, 2024)", women: "76.80m (Gabriele Reinsch, GDR, 1988)" },
fallback: { men: "66.50m (National Record)", women: "64.80m (National Record)" },
national: {
India: { men: "66.28m (Vikas Gowda, 2012)", women: "66.59m (Kamalpreet Kaur, 2021)" },
Germany: { men: "74.08m (Jürgen Schult, 1986)", women: "76.80m (Gabriele Reinsch, 1988)" },
USA: { men: "72.34m (Ben Plucknett, 1981)", women: "73.09m (Valarie Allman, 2025)" },
Australia: { men: "71.48m (Matthew Denny, 2025)", women: "69.64m (Dani Stevens, 2017)" }
},
state: { men: "50.00m – 56.00m", women: "44.00m – 50.00m" },
school: { men: "38.00m – 45.00m", women: "32.00m – 38.00m" }
},
"Javelin Throw": {
type: "distance",
world: { men: "98.48m (Jan Železný, CZE, 1996)", women: "72.28m (Barbora Špotáková, CZE, 2008)" },
fallback: { men: "85.50m (National Record)", women: "63.50m (National Record)" },
national: {
India: { men: "90.23m (Neeraj Chopra, 2025)", women: "63.82m (Annu Rani, 2022)" },
Pakistan: { men: "92.97m (Arshad Nadeem, 2024)", women: "52.10m (National Best)" },
Germany: { men: "97.76m (Johannes Vetter, 2020)", women: "70.20m (Christina Obergföll, 2007)" },
Kenya: { men: "92.72m (Julius Yego, 2015)", women: "53.58m (Cecilia Kiplagat, 2007)" },
Japan: { men: "87.60m (Kazuhiro Mizoguchi, 1989)", women: "67.38m (Haruka Kitaguchi, 2023)" }
},
state: { men: "68.00m – 75.00m", women: "48.00m – 54.00m" },
school: { men: "50.00m – 60.00m", women: "36.00m – 44.00m" }
},
  "Hammer Throw": {
type: "distance",
world: { men: "86.74m (Yuriy Sedykh, URS, 1986)", women: "82.98m (Anita Włodarczyk, POL, 2016)" },
fallback: { men: "76.50m (National Record)", women: "71.20m (National Record)" },
national: {
India: { men: "70.73m (Neeraj Kumar, 2016)", women: "65.25m (Sarita Singh, 2017)" },
Japan: { men: "84.86m (Koji Murofushi, 2003)", women: "67.77m (Yuka Murofushi, 2004)" },
USA: { men: "82.71m (Rudy Winkler, 2021)", women: "80.31m (DeAnna Price, 2021)" },
Canada: { men: "84.38m (Ethan Katzberg, 2024)", women: "78.80m (Camryn Rogers, 2023)" }
},
state: { men: "56.00m – 63.00m", women: "50.00m – 56.00m" },
school: { men: "42.00m – 50.00m", women: "36.00m – 44.00m" }
},
"50m Freestyle Swimming": {
type: "time",
world: { men: "20.91s (César Cielo, BRA, 2009)", women: "23.61s (Sarah Sjöström, SWE, 2023)" },
fallback: { men: "21.95s (National Record)", women: "24.85s (National Record)" },
national: {
India: { men: "22.30s (Virdhawal Khade, 2023)", women: "25.92s (Maana Patel, 2023)" },
Brazil: { men: "20.91s (César Cielo, 2009)", women: "24.43s (Etiene Medeiros, 2016)" },
Sweden: { men: "21.45s (Stefan Nystrand, 2009)", women: "23.61s (Sarah Sjöström, 2023)" },
USA: { men: "21.04s (Caeleb Dressel, 2019)", women: "23.97s (Simone Manuel, 2017)" },
Australia: { men: "21.06s (Cameron McEvoy, 2023)", women: "23.78s (Cate Campbell, 2018)" }
},
tnState: { men: "23.15s (Benedicton Rohit / Danush Suresh, TN)", women: "26.60s (Jayaveena AV, TN)" },
state: { men: "24.20s – 25.50s", women: "27.50s – 29.00s" },
school: { men: "26.50s – 29.00s", women: "30.00s – 33.00s" }
},
"100m Freestyle Swimming": {
type: "time",
world: { men: "46.40s (Pan Zhanle, CHN, 2024)", women: "51.71s (Sarah Sjöström, SWE, 2017)" },
fallback: { men: "48.60s (National Record)", women: "54.40s (National Record)" },
national: {
India: { men: "49.47s (Srihari Nataraj, 2023)", women: "56.60s (Dhinidhi Desinghu, 2025)" },
China: { men: "46.40s (Pan Zhanle, 2024)", women: "52.37s (Yang Junxuan, 2024)" },
USA: { men: "46.96s (Caeleb Dressel, 2019)", women: "52.04s (Simone Manuel, 2019)" },
Australia: { men: "47.04s (Cameron McEvoy, 2016)", women: "51.96s (Emma McKeon, 2021)" }
},
state: { men: "53.00s – 56.00s", women: "60.00s – 63.50s" },
school: { men: "58.00s – 64.00s", women: "65.00s – 72.00s" }
},
"200m Freestyle Swimming": {
type: "time",
world: { men: "1:42.00 (Paul Biedermann, GER, 2009)", women: "1:52.23 (Ariarne Titmus, AUS, 2024)" },
fallback: { men: "1:47.20 (National Record)", women: "1:58.50 (National Record)" },
national: {
India: { men: "1:48.66 (Sajan Prakash, 2023)", women: "2:03.24 (Dhinidhi Desinghu, 2025)" },
Germany: { men: "1:42.00 (Paul Biedermann, 2009)", women: "1:55.26 (Annika Lurz, 2007)" },
Australia: { men: "1:44.06 (Ian Thorpe, 2001)", women: "1:52.23 (Ariarne Titmus, 2024)" }
},
state: { men: "1:56 – 2:02", women: "2:12 – 2:20" },
school: { men: "2:08 – 2:20", women: "2:24 – 2:38" }
},
"100m Backstroke Swimming": {
type: "time",
world: { men: "51.60s (Thomas Ceccon, ITA, 2022)", women: "57.13s (Regan Smith, USA, 2024)" },
fallback: { men: "54.10s (National Record)", women: "1:00.80 (National Record)" },
national: {
India: { men: "53.77s (Srihari Nataraj, 2021)", women: "1:03.77 (Maana Patel, 2021)" },
Italy: { men: "51.60s (Thomas Ceccon, 2022)", women: "58.92s (Margherita Panziera, 2019)" },
USA: { men: "51.85s (Ryan Murphy, 2016)", women: "57.13s (Regan Smith, 2024)" }
},
state: { men: "58.50s – 1:02.00", women: "1:07.00 – 1:11.00" },
school: { men: "1:05.00 – 1:12.00", women: "1:13.00 – 1:20.00" }
},
  "100m Breaststroke Swimming": {
type: "time",
world: { men: "56.88s (Adam Peaty, GBR, 2019)", women: "1:04.13 (Lilly King, USA, 2017)" },
fallback: { men: "1:00.40 (National Record)", women: "1:08.20 (National Record)" },
national: {
India: { men: "1:01.17 (Likith SP, 2023)", women: "1:12.67 (Chahat Arora, 2023)" },
UK: { men: "56.88s (Adam Peaty, 2019)", women: "1:05.37 (Angharad Evans, 2024)" },
USA: { men: "58.14s (Michael Andrew, 2021)", women: "1:04.13 (Lilly King, 2017)" }
},
tnState: { men: "1:01.90 (Danush Suresh, TN)", women: "1:14.20 (Jayaveena AV, TN)" },
state: { men: "1:05.00 – 1:09.00", women: "1:15.00 – 1:20.00" },
school: { men: "1:12.00 – 1:18.00", women: "1:22.00 – 1:30.00" }
},
"100m Butterfly Swimming": {
type: "time",
world: { men: "49.45s (Caeleb Dressel, USA, 2021)", women: "55.18s (Gretchen Walsh, USA, 2024)" },
fallback: { men: "51.90s (National Record)", women: "58.60s (National Record)" },
national: {
India: { men: "52.38s (Sajan Prakash, 2021)", women: "1:01.82 (Astha Choudhury, 2023)" },
USA: { men: "49.45s (Caeleb Dressel, 2021)", women: "55.18s (Gretchen Walsh, 2024)" },
France: { men: "50.56s (Maxime Grousset, 2023)", women: "56.14s (Marie Wattel, 2022)" }
},
tnState: { men: "53.12s (Benedicton Rohit, TN)", women: "1:03.40 (Tamil Nadu State Best)" },
state: { men: "56.00s – 59.50s", women: "1:04.00 – 1:08.00" },
school: { men: "1:02.00 – 1:08.00", women: "1:10.00 – 1:18.00" }
},
"Cricket (Fastest Bowling)": {
type: "distance",
world: { men: "161.3 km/h (Shoaib Akhtar, PAK, 2003)", women: "132.1 km/h (Shabnim Ismail, RSA, 2024)" },
fallback: { men: "148.0 km/h (National Pace Record)", women: "121.0 km/h (National Pace Record)" },
national: {
India: { men: "157.0 km/h (Mayank Yadav / Umran Malik)", women: "126.5 km/h (Jhulan Goswami / Pooja Vastrakar)" },
Pakistan: { men: "161.3 km/h (Shoaib Akhtar, 2003)", women: "123.0 km/h (Fatima Sana)" },
Australia: { men: "161.1 km/h (Shaun Tait / Brett Lee)", women: "130.5 km/h (Tayla Vlaeminck / Ellyse Perry)" },
"South Africa": { men: "156.2 km/h (Anrich Nortje)", women: "132.1 km/h (Shabnim Ismail, 2024)" },
"New Zealand": { men: "157.3 km/h (Lockie Ferguson)", women: "127.0 km/h (Lea Tahuhu)" },
"Sri Lanka": { men: "153.0 km/h (Matheesha Pathirana)", women: "120.0 km/h (Udeshika Prabodhani)" },
UK: { men: "156.2 km/h (Mark Wood / Jofra Archer)", women: "128.0 km/h (Katherine Sciver-Brunt)" }
},
tnState: { men: "146+ km/h (T. Natarajan / Sandeep Warrier, TNPL)", women: "118+ km/h (S. B. Keerthana / TNCA)" },
state: { men: "130 – 140 km/h", women: "105 – 115 km/h" },
school: { men: "105 – 122 km/h", women: "85 – 100 km/h" }
},
"Football (Sprint Speed)": {
type: "distance",
world: { men: "37.8 km/h (Micky van de Ven, NED, 2024)", women: "34.8 km/h (Racheal Kundananji / Trinity Rodman)" },
fallback: { men: "36.1 km/h (National Top Sprint)", women: "33.0 km/h (National Top Sprint)" },
national: {
India: { men: "35.4 km/h (Lallianzuala Chhangte)", women: "31.8 km/h (Manisha Kalyan)" },
France: { men: "37.9 km/h (Kylian Mbappé)", women: "34.1 km/h (Delphine Cascarino)" },
Brazil: { men: "36.9 km/h (Vinícius Júnior)", women: "33.5 km/h (Marta / Kerolin)" },
Spain: { men: "36.4 km/h (Nico Williams)", women: "33.6 km/h (Salma Paralluelo)" },
"South Korea": { men: "36.7 km/h (Son Heung-min)", women: "32.4 km/h (Ji So-yun)" },
UK: { men: "37.3 km/h (Kyle Walker)", women: "33.9 km/h (Lauren Hemp)" }
},
tnState: { men: "34.5 km/h (Nandhakumar Sekar / Rahim Ali, TN)", women: "31.2 km/h (Indumathi Kathiresan, TN)" },
state: { men: "31.0 – 33.5 km/h", women: "28.0 – 30.5 km/h" },
school: { men: "26.0 – 29.5 km/h", women: "23.0 – 26.5 km/h" }
},
  "Kabaddi (Match & Raid Standard)": {
type: "time",
world: { men: "40 mins match · 30s max raid (IKF World Record)", women: "30 mins match · 30s max raid (IKF World Record)" },
fallback: { men: "30s Max Raid · Senior National Tier", women: "30s Max Raid · Senior National Tier" },
national: {
India: { men: "369 raid pts in 1 season (Pardeep Narwal - PKL)", women: "Senior National Gold Medal Tier (30 mins)" },
"South Korea": { men: "30s Max Raid · Asian Games Silver Tier", women: "30s Max Raid · Asian Games Tier" },
Pakistan: { men: "30s Max Raid · Asian Championship Tier", women: "30s Max Raid · National Championship Tier" }
},
tnState: { men: "Tamil Thalaivas / Ajith Kumar (TN State Gold)", women: "TN State Women's Championship (30s Raid)" },
state: { men: "20–20 mins halves · Agility < 4.2s", women: "15–15 mins halves · Agility < 4.6s" },
school: { men: "15–15 mins halves · 30s raid limit", women: "15–15 mins halves · 30s raid limit" }
},
"Basketball (Vertical Leap)": {
type: "distance",
world: { men: "122 cm / 48 in (Michael Jordan / Darrell Griffith)", women: "91 cm / 36 in (Candace Parker / WNBA Elite)" },
fallback: { men: "104 cm (National Pro Combine)", women: "79 cm (National Pro Combine)" },
national: {
India: { men: "96 cm (Amjyot Singh / Princepal Singh)", women: "74 cm (Shireen Limaye)" },
USA: { men: "122 cm (NBA Combine Elite)", women: "91 cm (WNBA Elite)" },
France: { men: "106 cm (Victor Wembanyama / Bilal Coulibaly)", women: "82 cm (Gabby Williams)" },
Australia: { men: "108 cm (Dante Exum / Josh Giddey)", women: "84 cm (Lauren Jackson)" }
},
tnState: { men: "94 cm (Aravind Annadurai / Muin Bek, TN)", women: "73 cm (Sathya / TNBA Senior Team)" },
state: { men: "75 – 85 cm", women: "58 – 68 cm" },
school: { men: "55 – 68 cm", women: "42 – 54 cm" }
},
"Volleyball (Spike Speed)": {
type: "distance",
world: { men: "135.4 km/h (Wilfredo León, POL, 2020)", women: "112.7 km/h (Tijana Bošković, SRB, 2021)" },
fallback: { men: "124 km/h (National League Record)", women: "101 km/h (National League Record)" },
national: {
India: { men: "118 km/h (Ashwal Rai / Vinit Kumar)", women: "94 km/h (Minimol Abraham)" },
Italy: { men: "134 km/h (Ivan Zaytsev)", women: "112.0 km/h (Paola Egonu)" },
Brazil: { men: "131 km/h (Wallace de Souza)", women: "108.0 km/h (Tandara Caixeta)" }
},
tnState: { men: "116 km/h (Jerome Vinith / Naveen Raja Jacob, TN)", women: "91 km/h (TN State Women's Team)" },
state: { men: "95 – 108 km/h", women: "78 – 88 km/h" },
school: { men: "70 – 85 km/h", women: "58 – 70 km/h" }
},
  "Field Hockey (Drag Flick Speed)": {
type: "distance",
world: { men: "145 km/h (Mink van der Weerden, NED)", women: "118 km/h (Maartje Paumen, NED)" },
fallback: { men: "134 km/h (National Penalty Corner)", women: "107 km/h (National Penalty Corner)" },
national: {
India: { men: "142 km/h (Harmanpreet Singh / Jugraj Singh)", women: "112 km/h (Gurjit Kaur / Deepika)" },
Australia: { men: "143 km/h (Blake Govers)", women: "115 km/h (Jodie Kenny)" },
Germany: { men: "141 km/h (Gonzalo Peillat)", women: "113 km/h (Nike Lorenz)" }
},
tnState: { men: "132 km/h (Karthi Selvam / Mareeswaran, TN)", women: "102 km/h (Hockey Unit of Tamil Nadu)" },
state: { men: "105 – 120 km/h", women: "85 – 98 km/h" },
school: { men: "80 – 100 km/h", women: "65 – 82 km/h" }
},
"Badminton (Fastest Smash)": {
type: "distance",
world: { men: "565 km/h (Satwiksairaj Rankireddy, IND, 2023)", women: "438 km/h (Tan Pearly, MAS, 2023)" },
fallback: { men: "402 km/h (National BWF Tour)", women: "362 km/h (National BWF Tour)" },
national: {
India: { men: "565 km/h (Satwiksairaj Rankireddy - World Record)", women: "380+ km/h (P. V. Sindhu)" },
"South Korea": { men: "420+ km/h (Seo Seung-jae)", women: "395+ km/h (An Se-young)" },
China: { men: "426 km/h (Fu Haifeng)", women: "390+ km/h (Chen Yufei)" },
Japan: { men: "415+ km/h (Kento Momota / Yuta Watanabe)", women: "385+ km/h (Akane Yamaguchi)" }
},
tnState: { men: "390+ km/h (Sankar Muthusamy / Sathish Kumar, TN)", women: "340+ km/h (TNBA State Champion)" },
state: { men: "280 – 330 km/h", women: "230 – 275 km/h" },
school: { men: "180 – 240 km/h", women: "150 – 200 km/h" }
},
"Tennis (Fastest Serve)": {
type: "distance",
world: { men: "263.4 km/h (Sam Groth, AUS, 2012)", women: "210.8 km/h (Sabine Lisicki, GER, 2014)" },
fallback: { men: "226 km/h (National ATP Record)", women: "194 km/h (National WTA Record)" },
national: {
India: { men: "222 km/h (Yuki Bhambri / Sumit Nagal)", women: "192 km/h (Sania Mirza)" },
Australia: { men: "263.4 km/h (Sam Groth, 2012)", women: "204 km/h (Sam Stosur)" },
USA: { men: "253 km/h (John Isner, 2016)", women: "207.6 km/h (Venus Williams)" },
Spain: { men: "232 km/h (Carlos Alcaraz / Feliciano López)", women: "199 km/h (Garbiñe Muguruza)" },
Italy: { men: "234 km/h (Jannik Sinner / Matteo Berrettini)", women: "196 km/h (Camila Giorgi)" }
},
tnState: { men: "214 km/h (Ramkumar Ramanathan / Prajnesh, TN)", women: "178 km/h (TNTA State Record)" },
state: { men: "175 – 195 km/h", women: "150 – 170 km/h" },
school: { men: "130 – 160 km/h", women: "110 – 140 km/h" }
},
"Table Tennis (Smash Speed)": {
type: "distance",
world: { men: "116 km/h (Kenta Matsudaira / Elite Pro)", women: "105 km/h (Sun Yingsha / Elite Pro)" },
fallback: { men: "106 km/h (National ITTF Tour)", women: "94 km/h (National ITTF Tour)" },
national: {
India: { men: "104 km/h (Sharath Kamal / Manav Thakkar)", women: "92 km/h (Manika Batra / Sreeja Akula)" },
China: { men: "116 km/h (Fan Zhendong / Wang Chuqin)", women: "105 km/h (Sun Yingsha)" },
Japan: { men: "115 km/h (Tomokazu Harimoto)", women: "102 km/h (Hina Hayata)" }
},
tnState: { men: "104 km/h (Sharath Kamal / Sathiyan Gnanasekaran, TN)", women: "86 km/h (Nithyashree Mani, TN)" },
state: { men: "75 – 88 km/h", women: "65 – 78 km/h" },
school: { men: "55 – 70 km/h", women: "45 – 60 km/h" }
},
"Weightlifting (Clean & Jerk)": {
type: "distance",
world: { men: "267 kg (Lasha Talakhadze, GEO, +109kg)", women: "187 kg (Li Wenwen, CHN, +87kg)" },
fallback: { men: "218 kg (National Heavyweight Record)", women: "142 kg (National Heavyweight Record)" },
national: {
India: { men: "212 kg (Gurdeep Singh, +109kg)", women: "119 kg (Mirabai Chanu, 49kg)" },
China: { men: "232 kg (Liu Huanhua, 102kg)", women: "187 kg (Li Wenwen, +87kg)" }
},
tnState: { men: "185 kg (Sathish Sivalingam, TN)", women: "112 kg (Aarthi Arun, TN)" },
state: { men: "120 – 150 kg (Category based)", women: "75 – 95 kg (Category based)" },
school: { men: "60 – 90 kg (Youth supervised)", women: "40 – 60 kg (Youth supervised)" }
},
  "Boxing (Punch Speed)": {
type: "distance",
world: { men: "72 km/h / 45 mph (Keith Thurman / Manny Pacquiao)", women: "58 km/h (Claressa Shields / Katie Taylor)" },
fallback: { men: "65 km/h (National Elite Squad)", women: "54 km/h (National Elite Squad)" },
national: {
India: { men: "64 km/h (Amit Panghal / Vijender Singh)", women: "54 km/h (Mary Kom / Nikhat Zareen)" }
},
state: { men: "48 – 56 km/h", women: "40 – 47 km/h" },
school: { men: "36 – 45 km/h", women: "30 – 38 km/h" }
},
"Wrestling (Freestyle Match)": {
type: "time",
world: { men: "6 mins (2×3 min rounds · 10-pt Tech Superiority)", women: "6 mins (2×3 min rounds · 10-pt Tech Superiority)" },
fallback: { men: "2×3 mins · UWW National Championship", women: "2×3 mins · UWW National Championship" },
national: {
India: { men: "Olympic Silver/Bronze Tier (Ravi Dahiya / Aman Sehrawat)", women: "World/Olympic Finalist Tier (Vinesh Phogat / Antim)" }
},
state: { men: "2×3 mins · State Championship Tier", women: "2×3 mins · State Championship Tier" },
school: { men: "2×2 mins · School Games Federation Tier", women: "2×2 mins · School Games Federation Tier" }
},
"Judo & Taekwondo (Kick Speed)": {
type: "distance",
world: { men: "219 km/h (Brendon LePage / Elite Black Belt)", women: "185 km/h (Jade Jones / Elite Black Belt)" },
fallback: { men: "188 km/h (National Black Belt Squad)", women: "162 km/h (National Black Belt Squad)" },
national: {
India: { men: "182 km/h (National Taekwondo / Judo Squad)", women: "158 km/h (National Taekwondo / Judo Squad)" },
"South Korea": { men: "215 km/h (Kukkiwon / Olympic Team)", women: "182 km/h (Olympic Team)" }
},
state: { men: "145 – 165 km/h", women: "125 – 142 km/h" },
school: { men: "110 – 135 km/h", women: "95 – 118 km/h" }
},
"Archery (70m Recurve Score)": {
type: "distance",
world: { men: "702 / 720 pts (Brady Ellison, USA, 2019)", women: "694 / 720 pts (Lim Si-hyeon, KOR, 2024)" },
fallback: { men: "684 / 720 pts (National Record)", women: "676 / 720 pts (National Record)" },
national: {
India: { men: "686 / 720 pts (Dhiraj Bommadevara / Atanu Das)", women: "680 / 720 pts (Deepika Kumari / Bhajan Kaur)" },
"South Korea": { men: "700 / 720 pts (Kim Woo-jin)", women: "694 / 720 pts (Lim Si-hyeon, 2024)" },
USA: { men: "702 / 720 pts (Brady Ellison, 2019)", women: "679 / 720 pts (Casey Kaufhold)" }
},
state: { men: "635 – 660 / 720 pts", women: "620 – 650 / 720 pts" },
school: { men: "560 – 610 / 720 pts (30m–50m)", women: "540 – 595 / 720 pts (30m–50m)" }
},
"Shooting (10m Air Rifle)": {
type: "distance",
world: { men: "637.9 pts Qual / 255.0 Final (Sheng Lihao, CHN)", women: "636.3 pts Qual / 254.5 Final (Han Jiayu, CHN)" },
fallback: { men: "633.5 pts (National Record)", women: "632.8 pts (National Record)" },
national: {
India: { men: "635.8 pts (Rudrankksh Patil / Arjun Babuta)", women: "635.2 pts (Elavenil Valarivan / Ramita Jindal)" },
China: { men: "637.9 pts (Sheng Lihao, 2024)", women: "636.3 pts (Han Jiayu, 2024)" },
Norway: { men: "635.0 pts (Jon-Hermann Hegg)", women: "634.5 pts (Jeanette Hegg Duestad)" }
},
tnState: { men: "631.5 pts (Pruthviraj Tondaiman, TN)", women: "635.2 pts (Elavenil Valarivan, TN)" },
state: { men: "618 – 626 pts", women: "616 – 625 pts" },
school: { men: "590 – 610 pts", women: "588 – 608 pts" }
},
  "Track Cycling (200m Sprint)": {
type: "time",
world: { men: "9.088s (Matthew Richardson, AUS, 2024)", women: "10.029s (Lea Friedrich, GER, 2024)" },
fallback: { men: "9.65s (National Record)", women: "10.75s (National Record)" },
national: {
India: { men: "9.84s (Esow Alben / Ronaldo Singh)", women: "11.12s (Deborah Herold)" },
Australia: { men: "9.088s (Matthew Richardson, 2024)", women: "10.35s (Kaarle McCulloch)" },
Germany: { men: "9.36s (Stefan Bötticher)", women: "10.029s (Lea Friedrich, 2024)" },
UK: { men: "9.21s (Jack Carlin, 2024)", women: "10.15s (Emma Finucane, 2024)" }
},
state: { men: "10.60s – 11.40s", women: "11.80s – 12.60s" },
school: { men: "11.80s – 13.00s", women: "13.00s – 14.50s" }
},
"Rowing (2000m Single Sculls)": {
type: "time",
world: { men: "6:30.74 (Robbie Manson, NZL, 2017)", women: "7:07.71 (Kara Kohler, USA, 2023)" },
fallback: { men: "6:48.00 (National Record)", women: "7:32.00 (National Record)" },
national: {
India: { men: "6:54.10 (Balraj Panwar / Dattu Bhokanal)", women: "7:42.50 (Khushpreet Kaur)" },
"New Zealand": { men: "6:30.74 (Robbie Manson, 2017)", women: "7:13.00 (Emma Twigg)" },
Germany: { men: "6:33.26 (Oliver Zeidler)", women: "7:14.00 (Katrin Rutschow)" }
},
state: { men: "7:25 – 7:50", women: "8:15 – 8:45" },
school: { men: "8:00 – 8:40 (1000m–2000m)", women: "8:50 – 9:30 (1000m–2000m)" }
},
"Gymnastics (Vault / Floor)": {
type: "distance",
world: { men: "15.666 pts (Carlos Yulo / Artur Davtyan)", women: "15.800 pts (Simone Biles, USA)" },
fallback: { men: "14.600 pts (National Record)", women: "14.400 pts (National Record)" },
national: {
India: { men: "14.450 pts (Ashish Kumar / Yogeshwar Singh)", women: "14.866 pts (Dipa Karmakar)" },
USA: { men: "15.100 pts (Frederick Richard)", women: "15.800 pts (Simone Biles)" },
Japan: { men: "15.500 pts (Daiki Hashimoto / Kenzo Shirai)", women: "14.700 pts (Mai Murakami)" }
},
state: { men: "12.20 – 13.40 pts", women: "11.80 – 13.00 pts" },
school: { men: "10.00 – 11.80 pts", women: "9.80 – 11.50 pts" }
},
"Chess (Peak FIDE Rating)": {
type: "distance",
world: { men: "2882 Elo (Magnus Carlsen, NOR, 2014)", women: "2735 Elo (Judit Polgár, HUN, 2005)" },
fallback: { men: "2730 Elo (National Grandmaster Peak)", women: "2510 Elo (National WGM Peak)" },
national: {
India: { men: "2817 Elo (Viswanathan Anand / Arjun Erigaisi / D Gukesh)", women: "2586 Elo (Koneru Humpy)" },
Norway: { men: "2882 Elo (Magnus Carlsen)", women: "2350 Elo (National Women's Top)" },
USA: { men: "2844 Elo (Fabiano Caruana)", women: "2560 Elo (Irina Krush)" },
China: { men: "2816 Elo (Ding Liren)", women: "2686 Elo (Hou Yifan)" }
},
tnState: { men: "2817 Elo (Viswanathan Anand / D Gukesh / Praggnanandhaa, TN)", women: "2515 Elo (R. Vaishali, TN)" },
state: { men: "1900 – 2200 FIDE Rating", women: "1750 – 2050 FIDE Rating" },
school: { men: "1400 – 1750 FIDE Rating", women: "1300 – 1650 FIDE Rating" }
}
};
let gender = "";
let selectedCountry = "India";
let selectedLevel = "world";
let eventName = "";
function chooseGender(g) {
gender = g;
document.getElementById("genderStep").classList.add("hidden");
document.getElementById("countryStep").classList.remove("hidden");
}
function chooseCountry() {
selectedCountry = document.getElementById("country").value;
const label = document.getElementById("natSubLabel");
if (selectedCountry === "World") {
label.textContent = "All 23 Countries Comparison";
} else {
label.textContent = selectedCountry + " National Record";
}
document.getElementById("countryStep").classList.add("hidden");
document.getElementById("levelStep").classList.remove("hidden");
}
function chooseLevel(lvl) {
selectedLevel = lvl;
document.getElementById("levelStep").classList.add("hidden");
document.getElementById("eventStep").classList.remove("hidden");
}
function goBack(hideId, showId) {
document.getElementById(hideId).classList.add("hidden");
document.getElementById(showId).classList.remove("hidden");
}
function getCountryRecord(data, country, gen) {
if (data.national && data.national[country] && data.national[country][gen]) {
return data.national[country][gen];
}
if (data.fallback && data.fallback[gen]) {
return data.fallback[gen];
}
return data.world[gen];
}
function getSavedSchoolRecord(ev, gen) {
const key = "sr_school_" + ev + "_" + gen;
return localStorage.getItem(key) || "";
}
function saveSchoolRecord() {
const nameVal = document.getElementById("customHolder").value.trim();
const scoreVal = document.getElementById("customScore").value.trim();
if (!nameVal || !scoreVal) {
alert("Please enter both Record Holder Name and Time/Score.");
return;
}
const key = "sr_school_" + eventName + "_" + gender;
localStorage.setItem(key, scoreVal + " (" + nameVal + ")");
showRecord();
}
function showRecord() {
const eventSelect = document.getElementById("event");
eventName = eventSelect.value;
if (!eventName) {
alert("Please select a sport or event.");
return;
}
  const data = sportsData[eventName];
const genderTitle = gender === "men" ? "BOY / MEN'S" : "GIRL / WOMEN'S";
const badge = document.getElementById("resultBadge");
badge.textContent = genderTitle + " · " + selectedCountry.toUpperCase() + " · " + selectedLevel.toUpperCase() + " LEVEL";
const worldVal = data.world[gender];
const stateVal = data.state[gender];
const schoolVal = data.school[gender];
const tnRecord = (selectedCountry === "India" && data.tnState && data.tnState[gender]) ? data.tnState[gender] : "";
const savedSchool = getSavedSchoolRecord(eventName, gender);
let nationalSection = "";
if (selectedCountry === "World") {
let rows = "";
for (let i = 0; i < allCountries.length; i++) {
const c = allCountries.at(i);
const rec = getCountryRecord(data, c, gender);
rows += "" + c + ": " + rec + "";
}
nationalSection = "🌍 ALL COUNTRIES NATIONAL RECORDS (2026)" + rows + "";
} else {
const natVal = getCountryRecord(data, selectedCountry, gender);
nationalSection = "🏅 " + selectedCountry.toUpperCase() + " NATIONAL RECORD" + natVal + "";
}
let tnSection = "";
if (tnRecord) {
tnSection = "🏛️ TAMIL NADU STATE RECORD (OFFICIAL)" + tnRecord + "";
}
const schoolDisplay = savedSchool ? savedSchool + " [Saved School Record]" : schoolVal;
let primaryHighlight = "";
if (selectedLevel === "world") {
primaryHighlight = "🌍 " + genderTitle + " WORLD RECORD" + worldVal + "";
} else if (selectedLevel === "state" && !tnRecord) {
primaryHighlight = "🏛️ STATE LEVEL BENCHMARK (" + selectedCountry.toUpperCase() + ")" + stateVal + "";
} else if (selectedLevel === "school") {
primaryHighlight = "🏫 SCHOOL LEVEL RECORD / BENCHMARK" + schoolDisplay + "";
}
let html = "" + eventName + "";
if (primaryHighlight) {
html += primaryHighlight;
}
if (selectedLevel !== "world") {
html += "🌍 WORLD RECORD (BENCHMARK)" + worldVal + "";
}
html += nationalSection;
if (tnSection) {
html += tnSection;
}
if (selectedLevel !== "state" || tnRecord) {
html += "🏛️ STATE LEVEL QUALIFYING BENCHMARK" + stateVal + "";
}
if (selectedLevel !== "school") {
html += "🏫 SCHOOL LEVEL RECORD / BENCHMARK" + schoolDisplay + "";
}
html +=
"" +
"✍️ ADD / UPDATE YOUR SCHOOL RECORD HOLDER" +
"" +
"" +
"" +
"" +
"Save School Record" +
"";
  document.getElementById("recordOutput").innerHTML = html;
document.getElementById("trainingOutput").innerHTML = "";
document.getElementById("eventStep").classList.add("hidden");
document.getElementById("resultStep").classList.remove("hidden");
}
function showTraining() {
const current = document.getElementById("current").value.trim();
const data = sportsData[eventName];
const isTime = data && data.type === "time";
const tips = isTime ? [
"Build a strong aerobic and stamina base before doing maximum-speed training.",
"Focus on proper form, start reaction, and pacing with a certified coach.",
"First aim to beat the School Level (" + data.school[gender] + "), then State Level (" + data.state[gender] + ").",
"Record your timings every week under the same conditions.",
"Warm up for 15 minutes before practice, cool down after, and take rest days."
] : [
"Master the basic technique and body posture before adding heavy power or speed.",
"Follow age-appropriate strength and flexibility drills supervised by a coach.",
"Set your first milestone at the School Level (" + data.school[gender] + "), then aim for State Level (" + data.state[gender] + ").",
"Measure and log your best attempts each week to track steady improvement.",
"Never train through joint or muscle pain; prioritize recovery and sleep."
];
const currentHtml = current ? "YOUR CURRENT PERFORMANCE" + current + "" : "";
const listHtml = tips.map(function(t) { return "" + t + ""; }).join("");
document.getElementById("trainingOutput").innerHTML =
"Your Step-by-Step Improvement Plan" +
currentHtml +
"" + listHtml + "" +
"Coach's Note: Progress step-by-step: School Level → State Level → National Level → World Record. Always train safely under a qualified coach.";
}
function restart() {
gender = "";
selectedCountry = "India";
selectedLevel = "world";
eventName = "";
document.getElementById("event").value = "";
document.getElementById("current").value = "";
document.getElementById("resultStep").classList.add("hidden");
document.getElementById("eventStep").classList.add("hidden");
document.getElementById("levelStep").classList.add("hidden");
document.getElementById("countryStep").classList.add("hidden");
document.getElementById("genderStep").classList.remove("hidden");
document.getElementById("trainingOutput").innerHTML = "";
}
