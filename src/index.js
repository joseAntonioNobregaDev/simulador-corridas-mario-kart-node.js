const mario = {
    name : "Mário",
    speed : 4,
    maneuverability : 3,
    power : 3,
    points : 0
};

const peach = {
    name : "Peach",
    speed : 3,
    maneuverability : 4,
    power : 2,
    points : 0
};

const yoshi = {
    name : "Yoshi",
    speed : 2,
    maneuverability : 4,
    power : 3,
    points : 0
};

const bowser = {
    name : "Bowser",
    speed : 5,
    maneuverability : 2,
    power : 5,
    points : 0
};

const luigi = {
    name : "Luigi",
    speed : 3,
    maneuverability : 4,
    power : 4,
    points : 0
};

const donkeyKong = {
    name : "Donkey Kong",
    speed : 2,
    maneuverability : 2,
    power : 5,
    points : 0
};

async function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock() {
    let random = Math.random();
    let result;

    switch (true) {
        case random < 0.33:
            result = "RETA";
            break;
        case random < 0.66:
            result = "CURVA";
            break;
        default:
            result = "CONFRONTO";
            break;
    }

    return result;
}

async function logRollResult(playerName, block, diceResult, attribute) {
    console.log(`${playerName} rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`);
}

async function playRaceEngine(player1, player2) {

    for (let i = 1; i <= 5; i++) {
        console.log(`Rodada ${i}`);

        let block = await getRandomBlock();
        console.log(`Bloco: ${block}`);

        let diceResult1 = await rollDice();
        let diceResult2 = await rollDice();

        let testSkill1 = 0;
        let testSkill2 = 0;

        if (block == "RETA") {
            testSkill1 = diceResult1 + player1.speed;
            testSkill2 = diceResult2 + player2.speed;

            await logRollResult(player1.name, "velocidade", diceResult1, player1.speed);
            await logRollResult(player2.name, "velocidade", diceResult2, player2.speed);
        } else if (block == "CURVA") {
            testSkill1 = diceResult1 + player1.maneuverability;
            testSkill2 = diceResult2 + player2.maneuverability;

            await logRollResult(player1.name, "manobrabilidade", diceResult1, player1.maneuverability);
            await logRollResult(player2.name, "manobrabilidade", diceResult2, player2.maneuverability);
        } else {
            let powerResult1 = diceResult1 + player1.power;
            let powerResult2 = diceResult2 + player2.power;

            console.log(`${player1.name} confrontou com ${player2.name}!`)

            await logRollResult(player1.name, "poder", diceResult1, player1.power);
            await logRollResult(player2.name, "poder", diceResult2, player2.power);


            if (powerResult1 > powerResult2 && player2.points > 0) {
                console.log(`${player1.name} venceu o confronto! ${player2.name} perdeu 1 ponto!`)
                player2.points--;
            }

            if (powerResult2 > powerResult1 && player1.points > 0) {
                console.log(`${player2.name} venceu o confronto! ${player1.name} perdeu 1 ponto!`)
                player1.points--;
            }
            
            console.log(powerResult1 == powerResult2 ? "Confromto empatado, nenhhum ponto foi perdido!" : "");
        }

        if (testSkill1 > testSkill2) {
            console.log(`${player1.name} marcou um ponto!`);
            player1.points++;
        } else if (testSkill2 > testSkill1){
            console.log(`${player2.name} marcou um ponto!`);
            player2.points++;
        }

        console.log("---------------------------")
    }
}

async function declareWinner(player1, player2) {
    console.log("Resultado final:");
    console.log(`${player1.name}: ${player1.points} ponto(s)`)
    console.log(`${player2.name}: ${player2.points} ponto(s)`)

    if (player1.points > player2.points) {
        console.log(`\n${player1.name} venceu a corrida! Parabéns!`)
    } else if (player2.points > player1.points) {
         console.log(`\n${player2.name} venceu a corrida! Parabéns!`)
    } else {
        console.log("A corrida terminou em empate");
    }
}

(async function main() {
    console.log(
       `Corrida entre ${mario.name} e ${luigi.name} começando` 
    );

    await playRaceEngine(mario, luigi);
    await declareWinner(mario, luigi);
 })();