function calculateAge() {
  const d = parseInt(document.getElementById("day").value);
  const m = parseInt(document.getElementById("month").value) - 1;
  const y = parseInt(document.getElementById("year").value);

  if (isNaN(d) || isNaN(m) || isNaN(y)) {
    document.getElementById("result").innerText = "❌ Please enter valid date!";
    return;
  }

  const birthDate = new Date(y, m, d);
  const today = new Date();

  if (birthDate > today) {
    document.getElementById("result").innerText =
      "❌ Birth date cannot be in the future!";
    return;
  }

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    ).getDate();
    days += prevMonth;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  document.getElementById(
    "result"
  ).innerText = `🎉 You are ${years} years, ${months} months, and ${days} days old.`;
}
