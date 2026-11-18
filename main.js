let promptInput;
const promptContainer = document.getElementById("prompt-container");


const files = ["Document", "Secrets"];

const commande = ["ls", "cd"];

const terminalName = "tosbas@oclock.school:"

const createPrompt = () => {

    if (promptInput) {
        promptInput.remove();
    }
    const line = document.createElement("div");

    line.innerHTML += `
        <p>${terminalName}</p>
        <input type="text" id="prompt-input" />
    `

    promptContainer.appendChild(line);
    promptInput = document.getElementById("prompt-input");
    promptInput.focus();
}

createPrompt();
promptInput.focus();

const createElement = (datas) => {
    const line = document.createElement("div");

    line.classList.add("line");
    if (typeof datas === "string") {
        line.innerHTML += `${datas} `;
    }
    if (typeof datas === "object") {
        for (const data of datas) {
            line.innerHTML += `${data} `;
        }
    }


    promptContainer.appendChild(line);

    createPrompt();
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {

        const value = promptInput.value;

        if (value.trim().length === 0 || !commande.includes(value)) {
            createElement("Not found");
        }

        if (promptInput.value === "ls") {
            createElement(files);
        }
console.log(files.indexOf(value))
        if (promptInput.value === "cd" + files.indexOf(value) !== -1) {
            
            createElement(files);
        }
    }
})