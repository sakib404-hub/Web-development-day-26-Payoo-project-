// Add money section
const validPin = 1234;
document
  .getElementById("btn-add-money")
  .addEventListener("click", function (e) {
    e.preventDefault();

    // getting the necessary things
    const addBank = document.getElementById("add_bank").value;
    const bankAccountNumber = document.getElementById("acc_number").value;
    const addAmount = parseInt(document.getElementById("add_amount").value);
    const pNumber = document.getElementById("add_pin_number").value;
    // console.log(addBank);
    // console.log(bankAccountNumber);
    // console.log(addAmount);
    // console.log(pNumber);
    if (bankAccountNumber.length < 11) {
      alert("Invalid Credentials");
      return;
    }
    if (validPin !== parseInt(pNumber)) {
      alert("Invalid Credentials");
      return;
    }
    if (addAmount < 500) {
      alert("Amount is Too Low to transfar");
    }
    let availabalbeBalance = parseInt(
      document.getElementById("balance").innerText
    );
    let totalNewBalance = availabalbeBalance + addAmount;
    document.getElementById("balance").innerText = totalNewBalance;
  });
