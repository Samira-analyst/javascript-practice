// const scoreDolphins = (96 + 108 + 89) / 3
// const scoreKoalas = (88 + 91 + 110) / 3
// console.log(`scoreDolphins is ${scoreDolphins} and scoreKoalas is ${scoreKoalas}`)
// if (scoreDolphins > scoreKoalas) {
//     console.log(`Dolphins win the trophy`)
// } else if (scoreDolphins < scoreKoalas) {
//     console.log(`Koalas win the trophy`)
// } else {
//     console.log(`Both win the trophy`)
// }
const scoreDolphins1 = 44;
const scoreDolphins2 = 23;
const scoreDolphins3 = 71;
const scoreKoalas1 = 65;
const scoreKoalas2 = 54;
const scoreKoalas3 = 49;
const calcAverage = (score1, score2, score3) => (score1 + score2 + score3) / 3
const avgDolphins = calcAverage(scoreDolphins1, scoreDolphins2, scoreDolphins3);
const avgKoalas = calcAverage(scoreKoalas1, scoreKoalas2, scoreKoalas3);
const checkWinner = (avgDolphins, avgKoalas) => {
    if (avgDolphins >= 2 * avgKoalas) {
        console.log(`Dolphins win (${avgDolphins}vs. ${avgKoalas})`)
    } else if (avgKoalas >= 2 * avgDolphins) {
        console.log(`Koalas win (${avgKoalas}vs. ${avgDolphins})`)
    } else {
        console.log(`No team wins ...`);
    }
};
checkWinner(avgDolphins, avgKoalas);

