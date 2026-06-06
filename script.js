function generatePassword(password) {

    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const digits = "0123456789";
    const special = "!@#$%^&*()-_=+[]{}|;:,.<>?/";

    let suggestion = password;

    if (![...password].some(c => uppercase.includes(c)))
        suggestion += uppercase[Math.floor(Math.random() * uppercase.length)];

    if (![...password].some(c => lowercase.includes(c)))
        suggestion += lowercase[Math.floor(Math.random() * lowercase.length)];

    if (![...password].some(c => digits.includes(c)))
        suggestion += digits[Math.floor(Math.random() * digits.length)];

    if (![...password].some(c => special.includes(c)))
        suggestion += special[Math.floor(Math.random() * special.length)];

    const allChars = uppercase + lowercase + digits + special;

    while (suggestion.length < 12) {
        suggestion += allChars[Math.floor(Math.random() * allChars.length)];
    }

    return suggestion
        .split('')
        .sort(() => Math.random() - 0.5)
        .join('');
}

function checkPassword() {

    const password = document.getElementById("password").value;

    const lengthOk = password.length >= 8;
    const upperOk = /[A-Z]/.test(password);
    const lowerOk = /[a-z]/.test(password);
    const digitOk = /[0-9]/.test(password);
    const specialOk = /[!@#$%^&*()\-_=+\[\]{}|;:,.<>?/]/.test(password);

    const score =
        lengthOk +
        upperOk +
        lowerOk +
        digitOk +
        specialOk;

    let strengthText = "";
    let strengthClass = "";

    if (score === 5) {
        strengthText = "✓ Strong Password";
        strengthClass = "strong";
    }
    else if (score >= 3) {
        strengthText = "✓ Moderate Password";
        strengthClass = "moderate";
    }
    else {
        strengthText = "✗ Weak Password";
        strengthClass = "weak";
    }

    document.getElementById("strength").innerHTML =
        `<span class="${strengthClass}">${strengthText}</span>`;

    document.getElementById("analysis").innerHTML = `
        <h3>Password Analysis</h3>
        <ul>
            <li>Length (8+ chars): ${lengthOk ? "✓" : "✗"}</li>
            <li>Uppercase Letters: ${upperOk ? "✓" : "✗"}</li>
            <li>Lowercase Letters: ${lowerOk ? "✓" : "✗"}</li>
            <li>Digits: ${digitOk ? "✓" : "✗"}</li>
            <li>Special Characters: ${specialOk ? "✓" : "✗"}</li>
        </ul>
    `;

    if (score < 5) {

        let suggestions = "";

        for (let i = 1; i <= 3; i++) {
            suggestions += `<li>${generatePassword(password)}</li>`;
        }

        document.getElementById("suggestions").innerHTML = `
            <h3>Suggested Strong Passwords</h3>
            <ul>${suggestions}</ul>
        `;
    }
    else {
        document.getElementById("suggestions").innerHTML = "";
    }
}