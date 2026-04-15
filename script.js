function getClicked(operator) {
    const val1 = document.getElementById("value1").value;
    const val2 = document.getElementById("value2").value;

    const num1 = Number(val1);
    const num2 = Number(val2);

    let final = 0;

    if (operator === "+") {
        final = num1 + num2;
    } else if (operator === "-") {
        final = num1 - num2;
    } else if (operator === "*") {
        final = num1 * num2;
    } else if (operator === "/") {
        final = num1 / num2;
    } 

    document.getElementById("result").innerText = final;
}

// function clearf() {
//     document.getElementById("value1").value = "";
//     document.getElementById("value2").value = "";
//     document.getElementById("result").innerText = "Result: ";
// }