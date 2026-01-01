let form = document.querySelector("form");
form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.querySelector("#Ename").value;
    let amount = document.querySelector("#Eamount").value;
    let date = document.querySelector("#Edate").value;

    document.querySelector("#expenseTable").innerHTML +=
        "<tr><td class='border border-gray-300 px-4 py-3'>"
        + name +
        "</td><td class='border border-gray-300 px-4 py-3'>₹"
        + amount +
        "</td><td class='border border-gray-300 px-4 py-3'>"
        + date +
        "</td><td class='border border-gray-300 px-4 py-3 text-center'><button onclick='removeRow(this)' class='bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600'>Delete</button></td></tr>";

    form.reset();
});

function removeRow(btn) {
    btn.closest('tr').remove();
}

let Addexpense = document.querySelector("#Addexpense");
let tracker = document.querySelector("#tracker");
let added = document.querySelector("#Added")
Addexpense.addEventListener("click", function () {
    tracker.style.display = "flex";
   
});
added.addEventListener("click", function () {
    tracker.style.display = "none";
});
