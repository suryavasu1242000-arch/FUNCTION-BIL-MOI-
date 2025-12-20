let billNo = 1;
let totalAmount = 0;
let report = [];

// Load saved data
window.onload = function () {
    const data = localStorage.getItem("billingData");
    const total = localStorage.getItem("totalAmount");
    const lastBill = localStorage.getItem("billNo");

    if (data) {
        report = JSON.parse(data);
        report.forEach(r => addRow(r));
    }
    if (total) {
        totalAmount = Number(total);
        document.getElementById("total").innerText = totalAmount;
    }
    if (lastBill) {
        billNo = Number(lastBill);
    }
};

// Add Entry
function addEntry() {
    const place = document.getElementById("place").value;
    const district = document.getElementById("district").value;
    const name = document.getElementById("name").value;
    const amount = Number(document.getElementById("amount").value);
    const things = document.getElementById("Things").value;

    if (!place || !district || !name || !amount || !things) {
        alert("Please fill all fields");
        return;
    }

    const entry = {
        billNo,
        date: new Date().toLocaleString(),
        place, district, name, amount, things
    };

    report.push(entry);
    addRow(entry);

    totalAmount += amount;
    document.getElementById("total").innerText = totalAmount;
    billNo++;

    saveData();
    clearInputs();
}

// Add row to table
function addRow(r) {
    document.getElementById("tableBody").innerHTML += `
        <tr id="row-${r.billNo}">
            <td>${r.billNo}</td>
            <td>${r.date}</td>
            <td>${r.time}</td>
            <td>${r.place}</td>
            <td>${r.district}</td>
            <td>${r.name}</td>
            <td>${r.amount}</td>
            <td>${r.things}</td>
            <td><button class="delete-btn" onclick="deleteEntry(${r.billNo})">Delete</button></td>
        </tr>
    `;
}

// Delete single entry
function deleteEntry(bill) {
    const index = report.findIndex(r => r.billNo === bill);
    if (index !== -1) {
        totalAmount -= report[index].amount;
        report.splice(index, 1);
        document.getElementById("row-" + bill).remove();
        document.getElementById("total").innerText = totalAmount;
        saveData();
    }
}

// Clear all data
function clearAll() {
    if (confirm("Are you sure you want to delete all data?")) {
        report = [];
        totalAmount = 0;
        billNo = 1;
        document.getElementById("tableBody").innerHTML = "";
        document.getElementById("total").innerText = totalAmount;
        localStorage.clear();
    }
}

// Save data
function saveData() {
    localStorage.setItem("billingData", JSON.stringify(report));
    localStorage.setItem("billingTime", JSON.stringify(report));
    localStorage.setItem("totalAmount", totalAmount);
    localStorage.setItem("billNo", billNo);
}

// Clear input fields
function clearInputs() {
    document.getElementById("place").value = "";
    document.getElementById("district").value = "";
    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("Things").value = "";
}

// Download CSV/Excel
function downloadExcel() {
    let csv = "Bill No,Date,Time,Place,District,Name,Amount,Things\n";
    report.forEach(r => {
        csv += `${r.billNo},${r.date},${r.time},${r.place},${r.district},${r.name},${r.amount},${r.things}\n`;
    });
    csv += `,,,,,Total,${totalAmount}\n`;

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Billing_Report.csv";
    a.click();
    URL.revokeObjectURL(url);
}

function printThermalBill() {
    // Get the last row of the table (the most recent entry)
    const table = document.querySelector('#tableBody tr:last-child');

    // If there's no entry, show an alert
    if (!table) {
        alert("No data to print!");
        return;
    }

    // Open a new window for printing
    const printWindow = window.open('', '', 'height=600,width=800');

    // Write the HTML structure for the print window
    printWindow.document.write(`
        <html>
            <head>
                <title>Print Thermal Bill</title>
                <style>
                    body {
                        font-family: monospace; /* Monospace font for thermal printers */
                        font-size: 10px; /* Small font for thermal printers */
                        padding: 5px;
                        text-align: left;
                        width: 80mm; /* Fits 80mm thermal paper */
                        margin: 0 auto;
                    }
                    table {
                        width: 100%;
                        border-collapse: collapse;
                    }
                    th, td {
                        padding: 3px;
                        font-size: 10px;
                    }
                    th {
                        text-align: left;
                        font-weight: bold;
                    }
                    td {
                        text-align: left;
                    }
                    h2, h3 {
                        margin: 2px 0;
                        font-size: 12px;
                    }
                    .center {
                        text-align: center;
                    }
                    .bold {
                        font-weight: bold;
                    }
                </style>
            </head>
            <body>
                <div class="center">
                    <h2>Supermarket XYZ</h2>
                    <p>Thank you for shopping with us!</p>
                    <hr>

                    <h3>Receipt</h3>
                    <p class="bold">Bill No: ${document.getElementById('billNo').value}</p>
                    <p>Date: ${new Date().toLocaleDateString()}</p>

                    <hr>

                    <table>
                        <thead>
                            <tr>
                                <th>Item</th>
                                <th>Qty</th>
                                <th>Price</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${table.outerHTML}
                        </tbody>
                    </table>

                    <hr>

                    <p class="bold">Total Amount: ₹ ${document.getElementById('total').innerText}</p>
                    <p>Have a great day!</p>
                </div>
            </body>
        </html>
    `);

    // Close the document and trigger the print dialog
    printWindow.document.close();
    printWindow.print();
}
