let billNo = 1;
let totalAmount = 0;
let report = [];

function addEntry() {
    let place = document.getElementById("place").value;
    let district = document.getElementById("district").value;
    let name = document.getElementById("name").value;
    let amount = document.getElementById("amount").value;

    if (place === "" || district === "" || name === "" || amount === "") {
        alert("Please fill all fields");
        return;
    }

    let date = new Date().toLocaleString();

    report.push({
        billNo,
        date,
        place,
        district,
        name,
        amount
    });

    let row = `
        <tr>
            <td>${billNo}</td>
            <td>${date}</td>
            <td>${place}</td>
            <td>${district}</td>
            <td>${name}</td>
            <td>${amount}</td>
        </tr>
    `;

    document.getElementById("tableBody").innerHTML += row;

    totalAmount += Number(amount);
    document.getElementById("total").innerText = totalAmount;

    billNo++;

    document.getElementById("place").value = "";
    document.getElementById("district").value = "";
    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
}

function downloadExcel() {
    let csv = "Bill No,Date,Place,District,Name,Amount\n";

    report.forEach(r => {
        csv += `${r.billNo},${r.date},${r.place},${r.district},${r.name},${r.amount}\n`;
    });

    csv += `,,,,, \nTotal,,,,,${totalAmount}\n`;

    let blob = new Blob([csv], { type: "text/csv" });
    let url = window.URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "Billing_Report.csv";
    a.click();
}
