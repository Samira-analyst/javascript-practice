// const bill = 275;
// const tip = bill >= 50 && 300 <= bill ? bill * 0.15 : bill * 0.2
// console.log(`The bill was ${bill} ,the tip was ${tip} and the total value ${bill + tip}`)
function calcTip(bill) {
    if (bill >= 50 && bill <= 300) {
        const tip = (15 * bill) / 100
        return tip;
    } else {
        const tip = (20 * bill) / 100
        return tip;
    }
}
// console.log(calcTip(100));
// const bills = [125, 555, 44];
// const tips = []
// for (let i = 0; i < bills.length; i++) {
//     tips.push(calcTip(bills[i]))
// }
// console.log(tips);
// const totals = []
// for (let i = 0; i < bills.length; i++) {
//     totals.push(tips[i] + bills[i])
// };
// console.log(totals);
// //one for loop for tip and bill
// for (let i = 0; i < bills.length; i++) {
//     const tip = calcTip(bills[i])
//     tips.push(tip)
//     totals.push(tip + bills[i])
// }
const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
const tips = [];
const totals = [];
for (let i = 0; i < bills.length; i++) {
    tips.push(calcTip(bills[i]));
    totals.push(tips[i] + bills[i])
}
const calcAverage = (arr) => {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    const average_bills = sum / arr.length;
    return average_bills;
}
console.log(tips);
console.log(totals)
console.log(calcAverage(totals));


