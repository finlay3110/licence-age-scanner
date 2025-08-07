function scanImage() {
    const imageInput = document.getElementById('imageInput');
    const resultDiv = document.getElementById('result');

    if (imageInput.files.length === 0) {
        resultDiv.innerText = "Please upload an image.";
        return;
    }

    const file = imageInput.files[0];

    Tesseract.recognize(
        file,
        'eng',
        { logger: m => console.log(m) }
    ).then(({ data: { text } }) => {
        resultDiv.innerText = "Extracted Text:\n" + text;

        const dobMatch = text.match(/\b(\d{2}[\/\-]\d{2}[\/\-]\d{4})\b/);
        if (dobMatch) {
            const dobStr = dobMatch[1].replace(/\//g, '-');
            const dob = new Date(dobStr);
            const today = new Date();
            let age = today.getFullYear() - dob.getFullYear();
            const m = today.getMonth() - dob.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
                age--;
            }

            resultDiv.innerText += `\n\nDate of Birth: ${dobStr}\nAge: ${age}`;
            if (age < 18) {
                resultDiv.innerText += "\n\n⚠️ Under 18!";
            }
        } else {
            resultDiv.innerText += "\n\nDate of Birth not found.";
        }
    });
}
