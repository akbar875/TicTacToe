let papan;
let pemainO = "O";
let pemainX = "X";
let currPemain = pemainO;
let gameOver = false;
let mode = "";
let simbolPlayer = "O";
let simbolBot = "X";

function pilihMode(selectedMode) {
    mode = selectedMode;
    document.getElementById("menu-container").classList.add("tersembunyi");
    document.getElementById("game-container").classList.remove("tersembunyi");

    const kontrolBot = document.getElementById("kontrol-bot");
    const status = document.getElementById("status-tampilan");

    if (mode === 'bot') {
        kontrolBot.classList.remove("tersembunyi");

        simbolPlayer = "O";
        simbolBot = "X";
        document.getElementById("simbol-pemain").innerText = simbolPlayer;
        status.innerText = "Bot - You: " + simbolPlayer;
    } else {
        kontrolBot.classList.add("tersembunyi");
        status.innerText = "Player 1 (O) vs Player 2 (X)";
    }

    setGame();
}

function kembaliKeMenu() {
    document.getElementById("game-container").classList.add("tersembunyi");
    document.getElementById("menu-container").classList.remove("tersembunyi");
    gameOver = true;
}

function gantiSimbol() {
    if (mode != 'bot')
        return;

    if (simbolPlayer == "O") {
        simbolPlayer = "X";
        simbolBot = "O";
    } else {
        simbolPlayer = "O";
        simbolBot = "X";
    }

    document.getElementById("simbol-pemain").innerText = simbolPlayer;
    setGame();
}

function setGame() {
    papan = [
        [" ", " ", " "],
        [" ", " ", " "],
        [" ", " ", " "]
    ]
    currPemain = pemainO;
    gameOver = false;

    document.getElementById("papan").innerHTML = "";

    for (let b = 0; b < 3; b++) {
        for (let k =0; k < 3; k++) {

            let tile = document.createElement("div");
            tile.id = b.toString() + "-" + k.toString();
            tile.classList.add("tile");
            if (b == 0 || b == 1) {
                tile.classList.add("horizontal-line");
            }
            if (k == 0 || k == 1) {
                tile.classList.add("vertical-line");
            }
            tile.addEventListener("click", setTile);
            document.getElementById("papan").append(tile);
        }
    }

    updateStatus();

    if (mode == 'bot' && simbolBot == "O") {
        setTimeout(gerakanBot, 500);
    }
}

function updateStatus() {
    let status = document.getElementById("status-tampilan");
    if (gameOver) 
        return;

    if (mode == 'vs-player') {
        let namaPlayer = currPemain == "O" ? "Player 1 (O)" : "Player 2 (X)";
        status.innerText = "Turn: " + namaPlayer;
    } else {
        if (currPemain == simbolPlayer) {
            status.innerText = "Your turn (" + simbolPlayer + ")";
        } else {
            status.innerText = "Bot is thinking...";
        }
    }
}

function setTile() {
    if (gameOver) {
        return;
    }

    if (mode == 'bot' && currPemain != simbolPlayer)
        return;

    let coards = this.id.split("-");
    let b = parseInt(coards[0]);
    let k = parseInt(coards[1]);

    if (papan[b][k] != " ") {
        return;
    }

    lakukanLangkah(this, b, k);

    if (mode == 'bot' && !gameOver) {
        setTimeout(gerakanBot, 600);
    }
}

function lakukanLangkah(tileElement, b, k) {
    papan[b][k] = currPemain;
    tileElement.innerText = currPemain;

    cekPemenang();

    if (!gameOver) {
        currPemain = (currPemain == pemainO) ? pemainX : pemainO;
        updateStatus();
    } 
}

function resetGame() {
    setGame();
}

function gerakanBot() {
    if (gameOver)
        return;

    let skorTerbaik = -Infinity;
    let gerak = { b: -1, k: -1};

    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            if (papan[r][c] == " ") {
                papan[r][c] = simbolBot;
                let skor = minimax(papan, 0, false);
                papan[r][c] = " ";

                if (skor > skorTerbaik) {
                    skorTerbaik = skor;
                    gerak = {b: r, k: c};
                }
            }
        }
    }

    if (gerak.b != -1) {
        let tile = document.getElementById(gerak.b.toString() + "-" + gerak.k.toString());
        lakukanLangkah(tile, gerak.b, gerak.k);
    }
}

function minimax(papan, kedalaman, isMaximizing) {
    let hasil = cekMenangSimulasi();
    if (hasil != null) {
        return hasil;
    }

    if (isMaximizing) {
        let skorTerbaik = -Infinity;
        for (let b = 0; b < 3; b++) {
            for (let k = 0; k < 3; k++) {
                if (papan[b][k] == " ") {
                    papan[b][k] = simbolBot;
                    let skor = minimax(papan, kedalaman + 1, false);
                    papan[b][k] = " ";
                    skorTerbaik = Math.max(skor, skorTerbaik); 
                }
            }
        }
        return skorTerbaik;
    } else {
        let skorTerbaik = Infinity;
        for (let b = 0; b < 3; b++) {
            for (let k = 0; k < 3; k++) {
                if (papan[b][k] == " ") {
                    papan[b][k] = simbolPlayer;
                    let skor = minimax(papan, kedalaman + 1, true);
                    papan[b][k] = " ";
                    skorTerbaik = Math.min(skor, skorTerbaik); 
                }
            }
        }
        return skorTerbaik;
    }
}

function cekMenangSimulasi() {
    let menang = null;

    for (let i = 0; i < 3; i++) {
        if (samaDengan(papan[i][0], papan[i][1], papan[i][2])) menang = papan[i][0];
    }

    for (let i = 0; i < 3; i++) {
        if (samaDengan(papan[0][i], papan[1][i], papan[2][i])) menang = papan[0][i];
    }

    if (samaDengan(papan[0][0], papan[1][1], papan[2][2])) menang = papan[0][0];
    if (samaDengan(papan[2][0], papan[1][1], papan[0][2])) menang = papan[2][0];

    let bukaSpot = 0;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (papan[i][j] == " ") bukaSpot++;
        } 
    }

    if (menang == simbolBot)
        return 10;
    
    if (menang == simbolPlayer)
        return -10;

    if (bukaSpot == 0)
        return 0;

    return null;
}

function samaDengan(a, b, c) {
    return a == b && b== c && a != " ";
}

function cekPemenang() {
    // horizontal
    for (let b = 0; b < 3; b++) {
        if (papan[b][0] == papan[b][1] && papan[b][1] == papan[b][2] && papan[b][0] != " ") {
            highlightPemenang([b + "-0", b + "-1", b + "-2"]);
            return;
        }
    }

    // vertikal
    for (let k = 0; k < 3; k++) {
        if (papan[0][k] == papan[1][k] && papan[1][k] == papan[2][k] && papan[0][k] != " ") {
            highlightPemenang(["0-" + k, "1-" + k, "2-" + k]);
            return;
        }
    }

    // diagonal
    if (papan[0][0] == papan[1][1] && papan[1][1] == papan[2][2] && papan[0][0] != " "){
        highlightPemenang(["0-0", "1-1", "2-2"]);
        return;
    }

    // anti diagonal
    if (papan[0][2] == papan[1][1] && papan[1][1] == papan[2][0] && papan[0][2] != " ") {
        highlightPemenang(["0-2", "1-1", "2-0"]);
        return;
    }
}

function highlightPemenang(tilesId) {
    for (let id of tilesId) {
        document.getElementById(id).classList.add("menang");
    }
    gameOver = true;

    let status = document.getElementById("status-tampilan");
    let pemenang = papan[parseInt(tilesId[0].split("-")[0])][parseInt(tilesId[0].split("-")[1])];

    if (mode == 'bot') {
        if (pemenang == simbolPlayer) {
            status.innerText = "GREAT!! You Win!!!";
        } else {
            status.innerText = "NOO, BOT WIN!!";
        }
    } else {
        status.innerText = "The Winner: " + pemenang;
    }
}