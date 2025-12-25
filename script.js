function calculateAge() {

    let dobValue = document.getElementById("dob").value;

    if (dobValue === "") {
        alert("Please select your date of birth");
        return;
    }

    let birthDate = new Date(dobValue);
    let today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        days += 30;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("result").innerHTML =
        "Your Age is " + years + " Years " + months + " Months " + days + " Days";
}
