const products = {
    "Laptop":45000,
    "Mouse":500,
    "Keyboard":1200,
    "Monitor":12000,
    "Printer":8000,
    "USB Drive":700,
    "Router":2500,
    "Webcam":1800
};

document.getElementById("invoiceNo").innerText =
"INV-" + Math.floor(Math.random()*100000);

document.getElementById("currentDate").innerText =
new Date().toLocaleDateString();

function addRow(){

    let options =
    '<option value="">Select Product</option>';

    for(let product in products){
        options += `<option value="${product}">
                    ${product}
                   </option>`;
    }

    const row = `
    <tr>

        <td>
            <select class="product"
                onchange="setPrice(this)">
                ${options}
            </select>
        </td>

        <td>
            <input type="number"
                   class="qty"
                   value="1"
                   min="1"
                   oninput="calculateBill()">
        </td>

        <td>
            <input type="number"
                   class="price"
                   readonly>
        </td>

        <td class="amount">
            ₹0.00
        </td>

        <td>
            <button class="btn delete-btn"
                onclick="removeRow(this)">
                Remove
            </button>
        </td>

    </tr>
    `;

    document
    .getElementById("tableBody")
    .insertAdjacentHTML("beforeend",row);
}

function setPrice(select){

    const row = select.closest("tr");

    const price =
    products[select.value] || 0;

    row.querySelector(".price").value =
    price;

    calculateBill();
}

function calculateBill(){

    let subtotal = 0;

    document
    .querySelectorAll("#tableBody tr")
    .forEach(row=>{

        const qty =
        parseFloat(
        row.querySelector(".qty").value)
        || 0;

        const price =
        parseFloat(
        row.querySelector(".price").value)
        || 0;

        const amount =
        qty * price;

        row.querySelector(".amount")
        .innerText =
        "₹" + amount.toFixed(2);

        subtotal += amount;
    });

    const discount =
    parseFloat(
    document.getElementById("discount")
    .value) || 0;

    const discountedAmount =
    subtotal - (subtotal*discount/100);

    const gst =
    discountedAmount * 0.18;

    const total =
    discountedAmount + gst;

    document.getElementById("subtotal")
    .innerText =
    subtotal.toFixed(2);

    document.getElementById("gst")
    .innerText =
    gst.toFixed(2);

    document.getElementById("grandTotal")
    .innerText =
    total.toFixed(2);
}

function removeRow(btn){
    btn.closest("tr").remove();
    calculateBill();
}

document
.getElementById("discount")
.addEventListener("input",
calculateBill);

addRow();
