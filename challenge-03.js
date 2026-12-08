const bill = 275;
const tip = bill >= 50 && 300 <= bill ? bill * 0.15 : bill * 0.2
console.log(`The bill was ${bill} ,the tip was ${tip} and the total value ${bill + tip}`)