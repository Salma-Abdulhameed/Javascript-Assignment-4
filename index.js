let choice = +prompt(
`Choose your activity:
1) Forward Counting
2) Backward Counting
3) Multiplication Table
4) Even Numbers
5) Odd Numbers`
);

// 1 Forward Counting
if (choice === 1) {

    let start = +prompt("Enter start number:");
    let end = +prompt("Enter end number:");

    for (let i = start; i <= end; i++) {
        document.writeln(`${i} <br>`);
    }
}

// 2 Backward Counting
else if (choice === 2) {

    let start = +prompt("Enter start number:");
    let end = +prompt("Enter end number:");

    for (let i = start; i >= end; i--) {
        document.writeln(`${i} <br>`);
    }
}

// 3 Table
else if (choice === 3) {

    let num = +prompt("Enter number for table:");
    let start = +prompt("Enter start number:");
    let end = +prompt("Enter end number:");

    for (let i = start; i <= end; i++) {
        document.writeln(`${num} x ${i} = ${num * i} <br>`);
    }
}

// 4️⃣ Even Numbers
else if (choice === 4) {

    let start = +prompt("Enter start number:");
    let end = +prompt("Enter end number:");

    for (let i = start; i <= end; i++) {
        if (i % 2 === 0) {
            document.writeln(`${i} <br>`);
        }
    }
}

// 5️⃣ Odd Numbers
else if (choice === 5) {

    let start = +prompt("Enter start number:");
    let end = +prompt("Enter end number:");

    for (let i = start; i <= end; i++) {
        if (i % 2 !== 0) {
            document.writeln(`${i} <br>`);
        }
    }
}

else {
    document.writeln("Invalid choice");
}