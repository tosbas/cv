const promptContainer = document.getElementById("prompt-container");

const files = {
    Documents: {
        "Mon_cv.txt": "Hello world",
        Doc: {
            test: "ceci est un test"
        },
        ".secret_doc": {
            test: "dgddgdgdg"
        }
    },
    ".secret": {
        "secret.txt": "voici mon secret"
    }
};

let currentPath = [];
let promptInput;

// === UTILITAIRES ===

const getCurrentDir = () => {
    return currentPath.reduce((dir, folder) => dir[folder], files);
};

const createElement = (content) => {
    const line = document.createElement("div");
    line.classList.add("line");
    line.style.whiteSpace = "pre";
    line.innerHTML = content;

    promptContainer.appendChild(line);
};

const createPrompt = () => {
    const line = document.createElement("div");
    line.classList.add("prompt-line");

    if (promptInput) {
        const previousInput = document.createElement("span");
        previousInput.textContent = promptInput.value;
        promptInput.replaceWith(previousInput);
    }

    const path = currentPath.length ? currentPath.join("/") : "~";

    const label = document.createElement("span");
    label.textContent = `tosbas@oclock.school:${path}$ `;

    promptInput = document.createElement("input");
    promptInput.type = "text";
    promptInput.id = "prompt-input";

    line.append(label, promptInput);
    promptContainer.appendChild(line);

    promptInput.focus();

    promptInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            executeCommand(promptInput.value);
            return;
        }
    });
};

// === COMMANDES ===

"-a split => [-a]"
const ls = (args) => {
    const arg = args.split(" ");

    if (arg[0] !== '-a') {
        arg[1] = arg[0];
        arg[0] = "";
    }

    const directory = arg[1] ? getCurrentDir()[arg[1]] : getCurrentDir();

    const entries = Object.keys(directory).filter(name =>
        arg[0] === "-a" || !name.startsWith(".")
    );

    createElement(entries.join("      "));
};

const cd = (arg) => {
    if (!arg) {
        currentPath = [];
        return;
    }

    if (arg === "..") {
        currentPath.pop();
        return;
    }

    const directory = getCurrentDir()[arg];

    if (!directory || typeof directory !== "object") {
        createElement("Chemin invalide !");
        return;
    }

    currentPath.push(arg);
};

const cat = (arg) => {
    const content = getCurrentDir()[arg];

    if (content === undefined) {
        createElement("Fichier introuvable !");
        return;
    }

    if (typeof content !== "string") {
        createElement("Impossible de lire un dossier !");
        return;
    }

    createElement(content);
};

const cls = () => {
    promptContainer.innerHTML = "";
};

// === EXECUTION ===

const commands = {
    ls,
    cd,
    cat,
    cls
};

const executeCommand = (input) => {
    const [command, ...args] = input.trim().split(/\s+/);
    const arg = args.join(" ");

    if (!command) {
        createPrompt();
        return;
    }

    if (!Object.hasOwn(commands, command)) {
        createElement("Command not found");
        createPrompt();
        return;
    }

    commands[command](arg);
    createPrompt();
};

// === INITIALISATION ===

createPrompt();