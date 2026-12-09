const john = {
    mass: 92,
    fullName: 'John Smith',
    height: 1.95,
    calcBMI: function () {
        this.bmi = this.mass / (this.height * this.height);
        return this.bmi;
    }
}
const mark = {
    mass: 78,
    fullName: 'Mark Miller',
    height: 1.69,
    calcBMI: function () {
        this.bmi = this.mass / (this.height * this.height);
        return this.bmi;
    }
}
// const calcBMI = (objectName) => {
//     const BMI = objectName.mass / (objectName.height * (objectName.height))
//     objectName.bmi = BMI;
//     return BMI;
// }
john.calcBMI();
mark.calcBMI();
const compare = john.bmi > mark.bmi ? `${john.fullName}'s BMI (${john.bmi}) is higher than ${mark.fullName}'s BMI (${mark.bmi})` : `${mark.fullName}'s BMI (${mark.bmi}) is higher than ${john.fullName}'s BMI (${john.bmi})`;

console.log(compare);