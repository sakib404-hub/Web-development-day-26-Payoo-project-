// getting the login button
document.getElementById("login-btn").addEventListener("click", function (e) {
  console.log("Button clicked");
  //   console.log(e);
  //   e.stopPropagation();
  e.preventDefault();
  const phoneNumber = 13268204631;
  const fixedPassWord = 1234;
  const PhnNumber = document.getElementById("phn_number");
  const phnNumberValue = parseInt(PhnNumber.value);
  //   console.log(typeof phnNumberValue);

  const passWord = document.getElementById("pin_number");
  const passwordvalue = parseInt(passWord.value);
  //checking if the password and the phone number is correct

  if (phoneNumber === phnNumberValue && fixedPassWord === passwordvalue) {
    // console.log("Your are Allowed to Enter");
    PhnNumber.value = "";
    passWord.value = "";
    window.location.href = "main.html";
  } else {
    alert("Invalid Credentials");
    PhnNumber.value = "";
    passWord.value = "";
  }
});
