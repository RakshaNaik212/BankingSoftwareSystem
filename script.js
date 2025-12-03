let balance = 1000;  // starting balance

$("#processBtn").click(function () {
    let acc = $("#accno").val();
    let name = $("#name").val();
    let amount = parseFloat($("#amount").val());
    let operation = $("#operation").val();

    if (!acc || !name || !amount) {
        alert("Please fill all fields!");
        return;
    }

    if (operation === "deposit") {
        balance += amount;
    } else if (operation === "withdraw") {
        if (amount > balance) {
            $("#result").html("<b>Insufficient Balance!</b>");
            return;
        }
        balance -= amount;
    }

    $("#result").html(
        "Account No: " + acc + "<br>" +
        "Name: " + name + "<br>" +
        "Operation: " + operation + "<br>" +
        "Amount: " + amount + "<br>" +
        "<b>Updated Balance: " + balance + "</b>"
    );
});