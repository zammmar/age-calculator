function calculateAge() {
    let dob = document.getElementById("dob").value;

    if (!dob) {
        document.getElementById("ageResult").innerText = "Please select a valid date!";
        document.getElementById("birthdayCountdown").innerText = "--";
        return;
    }

    let dobDate = new Date(dob);
    let today = new Date();

    // AGE CALCULATION
    let years = today.getFullYear() - dobDate.getFullYear();
    let months = today.getMonth() - dobDate.getMonth();
    let days = today.getDate() - dobDate.getDate();

    if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("ageResult").innerText = 
        `${years} Years, ${months} Months, ${days} Days`;

    // NEXT BIRTHDAY COUNTDOWN
    let nextBirthday = new Date(today.getFullYear(), dobDate.getMonth(), dobDate.getDate());

    // If birthday already passed this year → next year
    if (today > nextBirthday) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    let diff = nextBirthday - today;

    let d = Math.floor(diff / (1000 * 60 * 60 * 24));
    let h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    let m = Math.floor((diff / (1000 * 60)) % 60);
    let s = Math.floor((diff / 1000) % 60);

    document.getElementById("birthdayCountdown").innerText =
        `${d} Days, ${h} Hours, ${m} Minutes, ${s} Seconds left 🎉`;

    // LIVE UPDATE EVERY SECOND
    setInterval(() => calculateAge(), 1000);
}
