
/* ==========================================
   CONVITE DIGITAL DE PAULETE & ARLINDO
   Sistema de pesquisa de convidados
   ========================================== */

// LISTA DE CONVIDADOS

const guests = [


  // BODAS DE PAPEL
  { name: "Hermenegildo Cuna", displayName: "Hermenegildo Cuna e esposa", table: "Bodas de Papel", seats: 2 },
  { name: "Martina Cuna", displayName: "Martina Cuna e esposo", table: "Bodas de Papel", seats: 2 },
  { name: "Natercia Cuna", displayName: "Natercia Cuna e esposo", table: "Bodas de Papel", seats: 2 },
  { name: "Arao Cuna", displayName: "Arao Cuna e esposa", table: "Bodas de Papel", seats: 2 },
  { name: "Benigna Cuna", displayName: "Benigna Cuna", table: "Bodas de Papel", seats: 1 },
  { name: "Angelica Cuna", displayName: "Angelica Cuna", table: "Bodas de Papel", seats: 2 },


  // BODAS DE OURO
  { name: "Lurdes Alface", displayName: "Lurdes Alface e esposo", table: "Bodas de Ouro", seats: 2 },
  { name: "Wiliamo Alface", displayName: "Wiliamo Alface e esposa", table: "Bodas de Ouro", seats: 2 },
  { name: "Esmeralda Alface", displayName: "Esmeralda Alface e esposo", table: "Bodas de Ouro", seats: 2 },
  { name: "Mariana Alface", displayName: "Mariana Alface e esposo", table: "Bodas de Ouro", seats: 2 },
  { name: "Augusto Alface", displayName: "Augusto Alface", table: "Bodas de Ouro", seats: 1 },

  // BODAS DE ALGODÃO
  { name: "Ilda Cuna", displayName: "Ilda Cuna e esposo", table: "Bodas de Algodão", seats: 2 },
  { name: "Crimildo Cuna", displayName: "Crimildo Cuna e esposa", table: "Bodas de Algodão", seats: 2 },
  { name: "Alfeu Cuna", displayName: "Alfeu Cuna e esposa", table: "Bodas de Algodão", seats: 2 },
  { name: "Helio Nganhane", displayName: "Helio Nganhane e esposa", table: "Bodas de Algodão", seats: 2 },
  { name: "Helena", displayName: "Helena e esposo", table: "Bodas de Algodão", seats: 2 },

  // BODAS DE PERFUME
  { name: "Antony Fortunato", displayName: "Antony Fortunato e esposa", table: "Bodas de Perfume", seats: 2 },
  { name: "Paulo Tenente", displayName: "Paulo Tenente", table: "Bodas de Perfume", seats: 1 },
  { name: "Crimildo Gregorio", displayName: "Crimildo Gregorio", table: "Bodas de Perfume", seats: 1 },
  { name: "Delbio Anselmo Zandamela", displayName: "Delbio Anselmo Zandamela e esposa", table: "Bodas de Perfume", seats: 2 },
  { name: "Gratendo ", displayName: "Gratendo e esposa", table: "Bodas de Perfume", seats: 2 },
  { name: "Juan Miguel ", displayName: "Juan Miguel", table: "Bodas de Perfume", seats: 2 },
  { name: "Yowelvis Liano Liano ", displayName: "Yowelvis Liano Liano", table: "Bodas de Perfume", seats: 2 },

  // BODAS DE MADEIRA
  { name: "Mama Atalia", displayName: "Mama Atalia e acompanhante", table: "Bodas de Madeira", seats: 2 },
  { name: "Almina", displayName: "Tia Almina", table: "Bodas de Madeira", seats: 1 },
  { name: "Pascualina", displayName: "Pascualina", table: "Bodas de Madeira", seats: 1 },
  { name: "Cristina Lambo", displayName: "Cristina Lambo e esposo", table: "Bodas de Madeira", seats: 1 },
  { name: "Jao Batista", displayName: "Jao Batista e esposa", table: "Bodas de Madeira", seats: 2 },
  { name: "Isabel", displayName: "Tia Isabel", table: "Bodas de Madeira", seats: 1 },

  // BODAS DE LATÃO
  { name: "Maxwel Santos", displayName: "Maxwel Santos e esposa", table: "Bodas de Latão", seats: 2 },
  { name: "Violeta Bombi", displayName: "Violeta e esposo", table: "Bodas de Latão", seats: 2 },
  { name: "Felix Sendela Sengo", displayName: "Felix Sengo e esposa", table: "Bodas de Latão", seats: 2 },
  { name: "Maria Wanzo", displayName: "Maria Wanzo e esposo", table: "Bodas de Latão", seats: 1 },
  { name: "Constancio Cucu", displayName: "Constancio Cucu e esposa", table: "Bodas de Latão", seats: 2 },

  // BODAS DE BARRO
  { name: "Paulino Nhancale", displayName: "Paulino Nhancale e esposa", table: "Bodas de Barro", seats: 2 },
  { name: "Elias Azarias Mindu", displayName: "Elias Azarias Mindu e esposa", table: "Bodas de Barro", seats: 2 },
  { name: "Victorino Macuacua", displayName: "Victorino Macuacua e esposa", table: "Bodas de Barro", seats: 2 },
  { name: "Ilidio Tembe", displayName: "Ilidio Tembe e esposa", table: "Bodas de Barro", seats: 2 },
  { name: "Edite ", displayName: "Edite", table: "Bodas de Barro", seats: 1 },

  // BODAS DE CERÂMICA
  { name: "Zacarias Junior Maoze", displayName: "Zacarias Junior Maoze e esposa", table: "Bodas de Cerâmica", seats: 2 },
  { name: "Enoque Vasco Mathava", displayName: "Enoque Vasco Mathava e esposa", table: "Bodas de Cerâmica", seats: 2 },
  { name: "Lucas Chiluvane", displayName: "Lucas Chiluvane e esposa", table: "Bodas de Cerâmica", seats: 2 },
  { name: "Flora", displayName: "Flora e esposo", table: "Bodas de Cerâmica", seats: 2 },
  { name: "Isaias Macia", displayName: "Isaias Macia e esposa", table: "Bodas de Cerâmica", seats: 2 },

  // BODAS DE ESTANHO
  { name: "Carmelio Virgilio Libombo", displayName: "Carmelio Libombo e esposa", table: "Bodas de Estanho", seats: 2 },
  { name: "Catia Libombo", displayName: "Catia Libombo e esposo", table: "Bodas de Estanho", seats: 2 },
  { name: "Adelia Libombo", displayName: "Adelia Libombo", table: "Bodas de Estanho", seats: 4 },
  { name: "Terezinha Macuacua", displayName: "Terezinha Macuacua e esposo", table: "Bodas de Estanho", seats: 2 },

  // BODAS DE AÇO
  { name: "Angelo Naene", displayName: "Angelo Naene e esposa", table: "Bodas de Aço", seats: 2 },
  { name: "Americo Macamo", displayName: "Americo Macamo e esposa", table: "Bodas de Aço", seats: 2 },
  { name: "Rosita Novele", displayName: "Rosita Novele e esposo", table: "Bodas de Aço", seats: 2 },
  { name: "Alcino Deve", displayName: "Alcino Deve e esposa", table: "Bodas de Aço", seats: 2 },
  { name: "Mario Saute", displayName: "Mario Saute e esposa", table: "Bodas de Aço", seats: 2 },

  // BODAS DE SEDA
  { name: "Lito Caetano", displayName: "Litos Caitano e esposa", table: "Bodas de Seda", seats: 2 },
  { name: "Anabela Abner Tchamo", displayName: "Anabela Abner Tchamo e esposo", table: "Bodas de Seda", seats: 2 },
  { name: "Ricardina Muthemba", displayName: "Ricardina Muthemba", table: "Bodas de Seda", seats: 1 },
  { name: "Franciosa Fulane", displayName: "Franciosa Fulane e esposo", table: "Bodas de Seda", seats: 2 },
  { name: "Elsio Bauazi", displayName: "Elsio Bauazi e esposa", table: "Bodas de Seda", seats: 2 },
  { name: "Mariamo Cuamba", displayName: "Mariamo Cuamba", table: "Bodas de Seda", seats: 1 },

  // BODAS DE LINHO
  { name: "Dulce", displayName: "Dulce", table: "Bodas de Linho", seats: 1 },
  { name: "Etelvina", displayName: "Etelvina", table: "Bodas de Linho", seats: 1 },
  { name: "Eulalia", displayName: "Eulalia e esposo", table: "Bodas de Linho", seats: 2 },
  { name: "Epifania", displayName: "Epifania e esposo", table: "Bodas de Linho", seats: 2 },
  { name: "Samima Taju", displayName: "Samima Taju", table: "Bodas de Linho", seats: 1 },
  { name: "Jonatas Cossa", displayName: "Jonatas Cossa", table: "Bodas de Linho", seats: 1 },
  { name: "Daniel Mazuze", displayName: "Daniel Mazuze", table: "Bodas de Linho", seats: 1 },
  { name: "Rabeca", displayName: "Rabeca", table: "Bodas de Linho", seats: 1 },

  // BODAS DE MARFIM
  { name: "Adelia Cuna", displayName: "Adelia Cuna e esposo", table: "Bodas de Marfim", seats: 2 },
  { name: "Artur Cuna", displayName: "Artur Cuna e esposa", table: "Bodas de Marfim", seats: 2 },
  { name: "Alvaro Cuna", displayName: "Alvaro Cuna e esposa", table: "Bodas de Marfim", seats: 2 },
  { name: "Edney Cuna", displayName: "Edney Cuna e esposa", table: "Bodas de Marfim", seats: 2 },
  { name: "Ermelinda Cau", displayName: "Ermelinda Cau e esposo", table: "Bodas de Marfim", seats: 2 },


  // BODAS DE CRISTAL
  { name: "Acelio Cuna", displayName: "Acelio Cuna e esposa", table: "Bodas de Cristal", seats: 2 },
  { name: "Arsenio Cuna", displayName: "Arsenio Cuna e esposa", table: "Bodas de Cristal", seats: 2 },
  { name: "Emilia Cuna", displayName: "Emilia Cuna", table: "Bodas de Cristal", seats: 1 },
  { name: "Aurora Cuna", displayName: "Aurora Cuna e esposo", table: "Bodas de Cristal", seats: 2 },
  { name: "Benedito Cuna", displayName: "Benedito Cuna e esposa", table: "Bodas de Cristal", seats: 2 },
  { name: "Angelica Bulha", displayName: "Angelica Bulha", table: "Bodas de Cristal", seats: 1 },

  // BODAS DE TURMALINA
  { name: "Erminio Cuna", displayName: "Erminio Cuna", table: "Bodas de Turmalina", seats: 1 },
  { name: "Pedro Cuna", displayName: "Pedro Cuna", table: "Bodas de Turmalina", seats: 1 },
  { name: "Ilidio Fenias Cuna", displayName: "Ilidio Fenias Cuna", table: "Bodas de Turmalina", seats: 1 },
  { name: "Anselmo Cuna ", displayName: "Anselmo Cuna e esposa ", table: "Bodas de Turmalina", seats: 2 },
   { name: "Anita Armando Cuna ", displayName: "Anita Armando Cuna ", table: "Bodas de Turmalina", seats: 1 },
   { name: "Lianda Cuna ", displayName: "Lianda Cuna ", table: "Bodas de Turmalina", seats: 1 },
   { name: "Arlindo Alexandre", displayName: "Arlindo Alexandre e Esposa", table: "Bodas de Turmalina", seats: 2 },
   { name: "Anita Filimao Cuna ", displayName: "Anita Filimao Cuna ", table: "Bodas de Turmalina", seats: 1 },
   
   
   
   

  // BODAS DE ROSAS
  { name: "Almeida Guilume", displayName: "Almeida Guilume e esposo", table: "Bodas de Rosas", seats: 2 },
  { name: "Alberto Niquice", displayName: "Alberto Niquice e esposa", table: "Bodas de Rosas", seats: 2 },
  { name: "Regina Dimande", displayName: "Regina Dimande e esposo", table: "Bodas de Rosas", seats: 2 },
  { name: "Elisete Machava", displayName: "Elisete Machava", table: "Bodas de Rosas", seats: 1 },
  { name: "Claudete Fernandes", displayName: "Claudete Fernandes e esposo", table: "Bodas de Rosas", seats: 2 },


  // BODAS DE TURQUESA
  { name: "Joao Cabral", displayName: "Joao Cabral e esposa", table: "Bodas de Turquesa", seats: 2 },
  { name: "Reginaldo Madede", displayName: "Reginaldo Madede e esposa", table: "Bodas de Turquesa", seats: 2 },
  { name: "Aidante Malaze", displayName: "Aidante Malaze e esposa", table: "Bodas de Turquesa", seats: 2 },
  { name: "Arsenio Cumbe", displayName: "Arsenio Cumbe e esposa", table: "Bodas de Turquesa", seats: 2 },
  { name: "Carmelia Sandra", displayName: "Carmelia Sandra e esposo", table: "Bodas de Turquesa", seats: 2 },

  // BODAS DE CRETONE
  { name: "Fernando Muchanga", displayName: "Fernando Muchanga e esposa", table: "Bodas de Cretone", seats: 2 },
  { name: "Nina", displayName: "Nina e esposo", table: "Bodas de Cretone", seats: 2 },
  { name: "Vania", displayName: "Vania e esposo", table: "Bodas de Cretone", seats: 2 },
  { name: "Joana", displayName: "Joana", table: "Bodas de Cretone", seats: 1 },
  { name: "Alcinda Alaxandre", displayName: "Alcinda Alexandre", table: "Bodas de Cretone", seats: 1 },
   { name: "Bento", displayName: "Bento e esposa", table: "Bodas de Cretone", seats: 2 },

  // BODAS DE PORCELANA
  { name: "Americo Macamo", displayName: "Americo Macamo e esposa", table: "Bodas de Porcelana", seats: 1 },
  { name: "Mateus Titos", displayName: "Mateus Titos e esposa", table: "Bodas de Porcelana", seats: 2 },
  { name: "Flavia Mate", displayName: "Flavia Mate", table: "Bodas de Porcelana", seats: 1 },
  { name: "Odete Dingane", displayName: "Odete Dingane", table: "Bodas de Porcelana", seats: 1 },
  { name: "Instituto Industrial e Comercial 7 de Setembo", displayName: "Instituto Industrial e Comercial 7 de Setembo", table: "Bodas de Porcelana", seats: 4 },

  // BODAS DE ZIRCÃO
  { name: "Josue Arlindo dos anjos Cuna", displayName: "Josue Cuna", table: "Bodas de Zircão", seats: 1 },
  { name: "Vander Nhancale", displayName: "Vander Nhancale", table: "Bodas de Zircão", seats: 1 },
  { name: "Lino Simoes", displayName: "Lino Simoes e esposa", table: "Bodas de Zircão", seats: 2 },
  { name: "Alfredo Simoes", displayName: "Fedinho e esposa", table: "Bodas de Zircão", seats: 2 },
  { name: "Eder Marcos Mangave", displayName: "Eder Marcos Mangave e esposa", table: "Bodas de Zircão", seats: 2 },
  { name: "Inercio Cuna", displayName: "Inercio Cuna", table: "Bodas de Zircão", seats: 1 },
  { name: "Amacio Cuna", displayName: "Amacio Cuna", table: "Bodas de Zircão", seats: 1 },

  // BODAS DE OPALA
  { name: "Elton Cuna", displayName: "Elton Cuna e esposa", table: "Bodas de Opala", seats: 2 },
  { name: "Monica Simoes", displayName: "Monica Simoes", table: "Bodas de Opala", seats: 1 },
  { name: "Ivanilson", displayName: "Ivanilson e Neide", table: "Bodas de Opala", seats: 1 },
  { name: "Melissa Cuna", displayName: "Melissa Cuna e esposo", table: "Bodas de Opala", seats: 2 },
  { name: "Gloria Aurelio Muholovi", displayName: "Gloria Aurelio Muholovi e esposo", table: "Bodas de Opala", seats: 2 },
  { name: "Nordino", displayName: "Nordino", table: "Bodas de Opala", seats: 1 },

    // BODAS DE crisoprasio
  { name: "Edvaldo", displayName: "Edvaldo", table: "Bodas de Crisoprasio", seats: 1 },
  { name: "Wilson", displayName: "Wilson", table: "Bodas de Crisoprasio", seats: 1},
  { name: "Sharon", displayName: "Sharon", table: "Bodas de Crisoprasio", seats: 1 },
  { name: "Abdul", displayName: "Abdul", table: "Bodas de Crisoprasio", seats: 1 },
  { name: "Ibraimo", displayName: "Ibraimo", table: "Bodas de Crisoprasio", seats: 1 },
  { name: "Jose", displayName: "Jose", table: "Bodas de Crisoprasio", seats: 1 },

  // BODAS DE Flores
  { name: "Gil Alface", displayName: "Gil Alface e esposa", table: "Bodas de Flores", seats: 2 },
  { name: "Paula Caetano", displayName: "Paula Caetano", table: "Bodas de Flores", seats: 1 },
  { name: "Paula Vaz", displayName: "Paula Vaz", table: "Bodas de Flores", seats: 1 },
  { name: "Ines", displayName: "Ines e esposo", table: "Bodas de Flores", seats: 2 },
  { name: "Angela", displayName: "Angela", table: "Bodas de Flores", seats: 2 },
  { name: "Elisa Dimande", displayName: "Elisa Dimande", table: "Bodas de Flores", seats: 1 },
  { name: "Julieta Chambisse", displayName: "Julieta Chambisse  e esposo", table: "Bodas de Flores", seats: 1 }




];

// ==========================================
// NORMALIZAÇÃO DOS NOMES
// ==========================================

function normalizeName(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Procura por nomes abreviados ou nomes completos.
// Exemplo: "Yunat Ricardo Vilanculos"
// encontra "Yunat Vilanculos".

function findGuestMatches(searchValue) {
  const query = normalizeName(searchValue);

  if (!query) return [];

  const queryWords = query.split(" ");

  return guests.filter(guest => {
    const registeredName = normalizeName(guest.name);
    const registeredWords = registeredName.split(" ");

    // Correspondência exacta
    if (query === registeredName) return true;

    // Pesquisa de uma palavra, como "Yunat"
    if (queryWords.length === 1) {
      return registeredWords.some(word =>
        word.startsWith(query)
      );
    }

    // Todos os nomes registados aparecem na pesquisa.
    // Permite nomes intermédios adicionais.
    const allRegisteredWordsIncluded = registeredWords.every(word =>
      queryWords.some(queryWord =>
        queryWord === word ||
        (queryWord.length === 1 && word.startsWith(queryWord))
      )
    );

    if (allRegisteredWordsIncluded) return true;

    // Permite pesquisar pelo apelido e por outro nome,
    // mesmo quando o nome intermédio não está registado.
    const lastRegisteredName = registeredWords[registeredWords.length - 1];
    const lastQueryName = queryWords[queryWords.length - 1];

    const lastNameMatches =
      lastRegisteredName === lastQueryName ||
      lastRegisteredName.startsWith(lastQueryName);

    const firstNameMatches = registeredWords[0] === queryWords[0];

    return firstNameMatches && lastNameMatches;
  });
}

// ==========================================
// ELEMENTOS HTML
// ==========================================

const guestForm = document.getElementById("guestForm");
const guestNameInput = document.getElementById("guestName");
const searchMessage = document.getElementById("searchMessage");
const invitation = document.getElementById("invitation");

// ==========================================
// MOSTRAR CONVITE
// ==========================================

function showGuest(guest) {
  document.getElementById("displayName").textContent = guest.displayName;

  document.getElementById("tableNumber").textContent = "—";

  document.getElementById("tableName").textContent = guest.table;

  document.getElementById("seatCount").textContent =
    `${String(guest.seats).padStart(2, "0")} ${
      guest.seats === 1 ? "lugar" : "lugares"
    }`;

  searchMessage.textContent = "";

  invitation.classList.remove("hidden");

  invitation.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// ==========================================
// PESQUISA DE CONVIDADOS
// ==========================================

guestForm?.addEventListener("submit", function(event) {
  event.preventDefault();

  const searchedName = guestNameInput.value.trim();

  if (!searchedName) {
    searchMessage.textContent = "Por favor, escreva o seu nome.";
    invitation.classList.add("hidden");
    return;
  }

  const matches = findGuestMatches(searchedName);

  invitation.classList.add("hidden");
  searchMessage.textContent = "";

  if (matches.length === 0) {
    searchMessage.textContent =
      "Nome não encontrado. Verifique a escrita ou contacte os noivos.";
    return;
  }

  if (matches.length === 1) {
    showGuest(matches[0]);
    return;
  }

  searchMessage.textContent =
    "Encontrámos mais de um convidado. Seleccione a mesa correspondente:";

  const choices = document.createElement("div");
  choices.className = "guest-choices";

  matches.forEach(guest => {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = guest.table;

    button.addEventListener("click", function() {
      showGuest(guest);
    });

    choices.appendChild(button);
  });

  searchMessage.appendChild(choices);
});

// ==========================================
// LEITOR DE MÚSICA
// ==========================================

const coupleMusic = document.getElementById("coupleMusic");
const playMusicButton = document.getElementById("playMusic");
const musicProgress = document.getElementById("musicProgress");
const musicTime = document.getElementById("musicTime");

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

// Reproduzir e pausar

playMusicButton?.addEventListener("click", async function() {
  if (!coupleMusic) return;

  if (coupleMusic.paused) {
    try {
      await coupleMusic.play();

      playMusicButton.textContent = "Ⅱ";
      playMusicButton.setAttribute("aria-label", "Pausar música");

    } catch (error) {
      if (musicTime) {
        musicTime.textContent = "Não foi possível reproduzir a música.";
      }
    }

  } else {
    coupleMusic.pause();

    playMusicButton.textContent = "▶";
    playMusicButton.setAttribute("aria-label", "Reproduzir música");
  }
});

// Actualizar progresso da música

coupleMusic?.addEventListener("timeupdate", function() {
  if (!coupleMusic.duration) return;

  if (musicProgress) {
    musicProgress.value =
      (coupleMusic.currentTime / coupleMusic.duration) * 100;
  }

  if (musicTime) {
    musicTime.textContent =
      `${formatTime(coupleMusic.currentTime)} / ${formatTime(coupleMusic.duration)}`;
  }
});

// Carregamento da música

coupleMusic?.addEventListener("loadedmetadata", function() {
  if (musicTime) {
    musicTime.textContent =
      `0:00 / ${formatTime(coupleMusic.duration)}`;
  }
});

// Quando a música termina

coupleMusic?.addEventListener("ended", function() {
  if (playMusicButton) {
    playMusicButton.textContent = "▶";
    playMusicButton.setAttribute("aria-label", "Reproduzir música");
  }

  if (musicProgress) {
    musicProgress.value = 0;
  }
});

// Permitir avançar ou recuar na música

musicProgress?.addEventListener("input", function() {
  if (!coupleMusic || !coupleMusic.duration) return;

  coupleMusic.currentTime =
    (Number(musicProgress.value) / 100) * coupleMusic.duration;
});
