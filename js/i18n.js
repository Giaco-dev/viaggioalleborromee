const translations = {
  it: {
    home: "Home",
    storia: "Storia",
    flora: "Flora",
    fauna: "Fauna",
    personaggi: "Personaggi",
    leggende: "Leggende",
    curiosita: "Curiosità",
    missioni: "Missioni",
    quiz: "Quiz",
    
    // Homepage
    museoDilitale: "Museo digitale vivo del Lago Maggiore",
    titleHome: "Guida alle Isole Borromee",
    heroText: "Un viaggio immersivo tra meraviglia, scoperta e cultura: preparati a conoscere le isole come un vero esploratore, prima, durante e dopo la visita.",
    iniziaAvventura: "Inizia l'avventura",
    scopriStoria: "Scopri la storia",
    esperienza: "Esperienza",
    raggiungimenti: "Raggiungimenti",
    statico: "statico",
    isoleEsplorare: "Le isole da esplorare",
    ogniBuogo: "Ogni luogo racconta una storia",
    isolaBella: "Isola Bella",
    isolaBellaDesc: "Palazzi, giardini, terrazze e il teatro più spettacolare del lago.",
    isplloraPiu: "Scopri di più",
    isolaMadre: "Isola Madre",
    isolaMadreDesc: "Un giardino botanico che si trasforma in un museo vivente di piante rare.",
    isolaPescatori: "Isola dei Pescatori",
    isolaPescatoriDesc: "Vicoli, barche, reti e un tessuto urbano sospeso tra acqua e tradizione.",
    percorsoGuidato: "Percorso guidato",
    viaGgio: "Un viaggio che unisce storia, natura e gioco",
    storiaTile: "Storia",
    storiaDesc: "Dalla preistoria alla famiglia Borromeo, fino alle trasformazioni del Novecento.",
    apriTimeline: "Apri la timeline",
    missioniTitle: "Missioni",
    missioniDesc: "Completa sfide, raccogli punti e sblocca badge per diventare un vero esploratore.",
    vaiMissioni: "Vai alle missioni",
    quizTitle: "Quiz",
    quizDesc: "Metti alla prova la tua conoscenza con domande a tre livelli e feedback istantanei.",
    provaQuiz: "Prova il quiz",
  },
  en: {
    home: "Home",
    storia: "History",
    flora: "Flora",
    fauna: "Fauna",
    personaggi: "Characters",
    leggende: "Legends",
    curiosita: "Curiosities",
    missioni: "Missions",
    quiz: "Quiz",
    
    // Homepage
    museoDilitale: "Living digital museum of Lake Maggiore",
    titleHome: "Guide to the Borromean Islands",
    heroText: "An immersive journey through wonder, discovery and culture: prepare to get to know the islands like a true explorer, before, during and after your visit.",
    iniziaAvventura: "Start the adventure",
    scopriStoria: "Discover the history",
    esperienza: "Experience",
    raggiungimenti: "Achievements",
    statico: "static",
    isoleEsplorare: "Islands to explore",
    ogniBuogo: "Every place tells a story",
    isolaBella: "Bella Island",
    isolaBellaDesc: "Palaces, gardens, terraces and the most spectacular theater on the lake.",
    isplloraPiu: "Learn more",
    isolaMadre: "Madre Island",
    isolaMadreDesc: "A botanical garden that transforms into a living museum of rare plants.",
    isolaPescatori: "Fishermen Island",
    isolaPescatoriDesc: "Alleys, boats, nets and an urban fabric suspended between water and tradition.",
    percorsoGuidato: "Guided path",
    viaGgio: "A journey that unites history, nature and play",
    storiaTile: "History",
    storiaDesc: "From prehistory to the Borromeo family, to the transformations of the twentieth century.",
    apriTimeline: "Open the timeline",
    missioniTitle: "Missions",
    missioniDesc: "Complete challenges, collect points and unlock badges to become a true explorer.",
    vaiMissioni: "Go to missions",
    quizTitle: "Quiz",
    quizDesc: "Test your knowledge with three-level questions and instant feedback.",
    provaQuiz: "Try the quiz",
  },
  hu: {
    home: "Kezdőlap",
    storia: "Történelem",
    flora: "Növényzet",
    fauna: "Állatok",
    personaggi: "Karakterek",
    leggende: "Legendák",
    curiosita: "Érdekességek",
    missioni: "Missziók",
    quiz: "Kvíz",
    
    // Homepage
    museoDilitale: "A Maggiore-tó élő digitális múzeuma",
    titleHome: "Útmutató a Borromean-szigetekhez",
    heroText: "Egy lenyűgöző utazás a csodán, felfedezésen és kultúrán keresztül: készülj fel, hogy igazi felfedezőként ismerd meg a szigeteket, a látogatás előtt, alatt és után.",
    iniziaAvventura: "Kezdd az kalandot",
    scopriStoria: "Fedezd fel a történelmet",
    esperienza: "Tapasztalat",
    raggiungimenti: "Eredmények",
    statico: "statikus",
    isoleEsplorare: "Feltárandó szigetek",
    ogniBuogo: "Minden hely egy történetet mesél",
    isolaBella: "Bella sziget",
    isolaBellaDesc: "Paloták, kertek, teraszok és a tó legspektakulárisabb színháza.",
    isplloraPiu: "Tudj meg többet",
    isolaMadre: "Madre sziget",
    isolaMadreDesc: "Botanikus kert, amely ritka növények élő múzeumává alakul.",
    isolaPescatori: "Halász sziget",
    isolaPescatoriDesc: "Sikátorok, csónak, hálók és a víz és hagyomány között lebegő városi szövet.",
    percorsoGuidato: "Vezetett út",
    viaGgio: "Egy olyan utazás, amely egyesíti a történelmet, a természetet és a játékot",
    storiaTile: "Történelem",
    storiaDesc: "Az őskorig, a Borromeo családig és a huszadik századi átalakulásokig.",
    apriTimeline: "Nyisd meg az idővonalon",
    missioniTitle: "Missziók",
    missioniDesc: "Teljesítsd a kihívásokat, gyűjtsd össze a pontokat és oldj fel kitűzőket, hogy igazi felfedezővé válj.",
    vaiMissioni: "Menj a misszióhoz",
    quizTitle: "Kvíz",
    quizDesc: "Tesztelni tudásodat háromszintű kérdésekkel és azonnali visszajelzéssel.",
    provaQuiz: "Próbáld ki a kvízt",
  }
};

let currentLanguage = localStorage.getItem('language') || 'it';

function setLanguage(lang) {
  if (translations[lang]) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    applyTranslations(lang);
  }
}

function getTranslation(key) {
  return translations[currentLanguage][key] || translations['it'][key] || key;
}

function applyTranslations(lang) {
  document.documentElement.lang = lang;
  
  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = translations[lang][key];
    if (translation) {
      if (el.tagName === 'INPUT' || el.tagName === 'BUTTON' || el.tagName === 'TEXTAREA') {
        el.placeholder = translation;
      } else if (el.tagName === 'IMG') {
        el.alt = translation;
      } else {
        el.textContent = translation;
      }
    }
  });

  // Update language selector
  const selector = document.getElementById('language-selector');
  if (selector) {
    selector.value = lang;
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  applyTranslations(currentLanguage);
  
  const selector = document.getElementById('language-selector');
  if (selector) {
    selector.addEventListener('change', function(e) {
      setLanguage(e.target.value);
    });
  }
});
