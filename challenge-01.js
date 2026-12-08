//test1
const massJohn = 92
const heightJohn = 1.95
const massMark = 78
const heightMark = 1.69
const bMIMark = massMark / (heightMark * heightMark)
const bMIJohn = massJohn / (heightJohn * heightJohn)
const markHigherBMI = bMIMark > bMIJohn
console.log(bMIJohn.toFixed(2), bMIMark.toFixed(2))
console.log(markHigherBMI)
//test2
const massJohn2 = 85
const heightJohn2 = 1.76
const massMark2 = 95
const heightMark2 = 1.88
const bMIMark2 = massMark2 / (heightMark2 * heightMark2)
const bMIJohn2 = massJohn2 / (heightJohn2 * heightJohn2)
const markHigherBMI2 = bMIMark2 > bMIJohn2
console.log(bMIJohn2.toFixed(2), bMIMark2.toFixed(2))
console.log(markHigherBMI2)
//challenge 2
//test1  
if (markHigherBMI) {
    console.log(`Mark's BMI ${bMIMark} is higher than John's ${bMIJohn}`)
} else {
    console.log(`John's  BMI  ${bMIJohn} is higher than Mark's ${bMIMark}`)
}
//test2
if (markHigherBMI2) {
    console.log(`Mark's BMI ${bMIMark2} is higher than John's ${bMIJohn2}`)
} else {
    console.log(`John's  BMI  ${bMIJohn2} is higher than Mark's ${bMIMark2}`)
}