let heroName = "John Doe";
let xp = 2542;
let rank = null;

const rankClassification = {
    iron: xp <= 1000,
    brass: xp <= 2000,
    silver: xp <= 5000,
    gold: xp <= 7000,
    platinum: xp <= 8000,
    ascendant: xp <= 9000,
    immortal: xp <= 10000,
    radiant: xp > 10000
}

function getHeroRank() {
    if (rankClassification.iron) {
        rank = "Ferro";
    } else if (rankClassification.brass) {
        rank = "Bronze";
    } else if (rankClassification.silver) {
        rank = "Prata";
    } else if (rankClassification.gold) {
        rank = "Ouro";
    } else if (rankClassification.platinum) {
        rank = "Platina";
    } else if (rankClassification.ascendant) {
        rank = "Ascendente";
    } else if (rankClassification.immortal) {
        rank = "Imortal";
    } else {
        rank = "Radiante";
    }

    return `O Héroi de nome ${heroName} está no nível ${rank}`;
}

console.log(getHeroRank());