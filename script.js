const sourceText = document.getElementById("source-text");
const convertButton = document.getElementById("go");
const resultText = document.getElementById("result-text")
convertButton.addEventListener("click", () => {
    resultText.replaceChildren();
    let index = 0;
    for (const char of sourceText.value) {
        if (char === "\n") {
            resultText.append(document.createElement("br"));
            continue;
        }
        const delay = index * 60 + "ms";
        index += 1;
        const isUppercase = char >= "A" && char <= "Z";
        const isLowercase = char >= "a" && char <= "z";
        if (!isUppercase && !isLowercase) {
            const symbol = document.createElement("span");
            symbol.textContent = char.replace(" ", "\u00A0");
            symbol.style.setProperty("--anim-delay", delay);
            resultText.append(symbol);
            continue;
        }
        const letter = document.createElement("img");
        if (isLowercase) {
            letter.src = "images/small_" + char + ".png";
        } else {
            letter.src = "images/" + char + ".png";
        }        
        letter.style.setProperty("--anim-delay", delay);
        const shift = Math.floor(Math.random() * 11) - 5;
        letter.style.setProperty("--shift", shift + "px");
        resultText.append(letter);
    }
});
