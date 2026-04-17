function validateForm(event) {

  /* STOP PAGE RELOAD */
  event.preventDefault();

  //Reset errors & Sucess messages
  const errorSpans = document.getElementsByClassName("error");
  for (let i = 0; i < errorSpans.length; i++) {
    errorSpans[i].innerHTML = "";
  }
  document.getElementById("successMsg").innerHTML = "";

  let isValid = true;

  //Personal Info
  if (document.getElementById("fn").value.trim() === "") {
    document.getElementById("nameError").innerHTML =  "<span style='color:red;'>Full name is required</span>";
    isValid = false;
  }

  if (document.getElementById("bd").value === "") {
    document.getElementById("birthError").innerHTML = "<span style='color:red;'>Birthday is required</span>";
    isValid = false;
  }

  const sexRadios = document.getElementsByName("sex");
  let sexChecked = false;
  for (let i = 0; i < sexRadios.length; i++) {
    if (sexRadios[i].checked) {
      sexChecked = true;
    }
  }
  if (!sexChecked) {
    document.getElementById("sexError").innerHTML = "<span style='color:red;'>Please select your sex</span>";
    isValid = false;
  }

  //Account details
  const email = document.getElementById("em").value.trim();
  const username = document.getElementById("un").value.trim();
  const password = document.getElementById("pd").value;
  const confirmPassword = document.getElementById("Cpd").value;

  if (email === "") {
    document.getElementById("emailError").innerHTML = "<span style='color:red;'>Email is required</span>";
    isValid = false;
  }

  if (username === "") {
    document.getElementById("userError").innerHTML = "<span style='color:red;'>Username is required</span>";
  }

  if (password === "") {
    document.getElementById("passError").innerHTML = "<span style='color:red;'>Password is required</span>";
    isValid = false;
  }

  if (confirmPassword === "") {
    document.getElementById("confirmError").innerHTML = "<span style='color:red;'>Please confirm your password</span>";
    isValid = false;
  }

  if (password !== "" && confirmPassword !== "" && password !== confirmPassword) {
    document.getElementById("confirmError").innerHTML ="<span style='color:red;'>Password is incorrect</span>";
    isValid = false;
  }

  //Topic questions
  const topics = document.getElementsByName("topics");
  let topicChecked = false;
  for (let i = 0; i < topics.length; i++) {
    if (topics[i].checked) {
      topicChecked = true;
    }
  }
  if (!topicChecked) {
    document.getElementById("topicError").innerHTML = "<span style='color:red;'>Select at least one topic</span>";
    isValid = false;
  }

  //Success Message
  if (isValid) {
    document.getElementById("successMsg").innerHTML = "Form submitted successfully:D";
  }

  return isValid;
}