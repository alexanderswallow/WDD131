const steps = ["one", "two", "three"]
function listTemplate(step) {
    return `<li>${step}</li>`;

}

const stepsHtml = steps.map(listTemplate)
document.querySelector("#myList").innerHTML = stepsHtml;

const grades = ["A", "B", "C"];

function convertToPoints(grade){
    const cleanGrade = grade.toUpperCase()
    switch(cleanGrade) {
        case"A":
            return 4;
        case"B":
            return 3;
        case"C":
            return 2;
        default:
            return 0;
    }
}
const gpaPoints = grades.map(convertToPoints);
console.log(gpaPoints);

const fruit = ['watermelon']

function testlength(item) {
    if(item.length < 6) {
        return true;
    }
    else return false;
}
const shortFruit = fruit.filter(testLength);