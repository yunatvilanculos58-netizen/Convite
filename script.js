
// ====================================
// 1. LISTA DE CONVIDADOS (DEMONSTRAÇÃO)
// ====================================

const guests = [
    {
        name: "Família Silva",
        message: "É com imensa alegria que convidamos vocês para compartilhar connosco um dos dias mais importantes das nossas vidas.",
        table: "08",
        tableName: "Bodas de Papel",
        seats: 4
    },
    {
        name: "Maria Manuel",
        message: "a participar da celebracao do nosso enlace matrimonial.",
        table: "03",
        tableName: "Jardim das Rosas",
        seats: 1
    },
    {
        name: "João Pedro",
        message: "Preparamos este dia com muito carinho e esperamos poder partilhá-lo consigo!",
        table: "12",
        tableName: "Amor Eterno",
        seats: 2
    }
];


// ====================================
// 2. PESQUISA DO CONVIDADO
// ====================================

const guestForm = document.getElementById("guestForm");
const guestInput = document.getElementById("guestName");
const searchMessage = document.getElementById("searchMessage");
const invitation = document.getElementById("invitation");

function normalizeName(name) {
    return name
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, " ")
        .toLowerCase();
}

guestForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredName = normalizeName(guestInput.value);

    const guest = guests.find(person =>
        normalizeName(person.name) === enteredName
    );

    if (guest) {

        // Apresentar informações personalizadas

        document.getElementById("displayName").textContent = guest.name;

        document.getElementById("displayMessage").textContent =
            guest.message;

        document.getElementById("tableNumber").textContent =
            guest.table;

        document.getElementById("tableName").textContent =
            guest.tableName;

        document.getElementById("seatCount").textContent =
            `${String(guest.seats).padStart(2, "0")} pessoas`;

        searchMessage.textContent = "Convite encontrado! Seja bem-vindo.";
        searchMessage.style.color = "#65834e";

        invitation.classList.remove("hidden");

        setTimeout(() => {
            invitation.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 150);

    } else {

        invitation.classList.add("hidden");

        searchMessage.textContent =
            "Não encontramos esse nome. Verifique a escrita ou contacte os noivos.";

        searchMessage.style.color = "#a33d35";
    }

});


// ====================================
// 3. LEITOR DE MÚSICA
// ====================================

const music = document.getElementById("coupleMusic");
const playButton = document.getElementById("playMusic");
const progress = document.getElementById("musicProgress");
const musicTime = document.getElementById("musicTime");

function formatTime(seconds) {

    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

playButton.addEventListener("click", async function() {

    if (music.paused) {

        try {
            await music.play();
            playButton.textContent = "Ⅱ";
        } catch (error) {
            musicTime.textContent = "Não foi possível reproduzir";
        }

    } else {

        music.pause();
        playButton.textContent = "▶";

    }

});

music.addEventListener("timeupdate", function() {

    if (!music.duration) return;

    progress.value = (music.currentTime / music.duration) * 100;

    musicTime.textContent =
        `${formatTime(music.currentTime)} / ${formatTime(music.duration)}`;

});

progress.addEventListener("input", function() {

    if (!music.duration) return;

    music.currentTime = (progress.value / 100) * music.duration;

});

music.addEventListener("ended", function() {

    playButton.textContent = "▶";

});

music.addEventListener("loadedmetadata", function() {

    musicTime.textContent = `0:00 / ${formatTime(music.duration)}`;

});
