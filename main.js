const promptContainer = document.getElementById("prompt-container");

const encodedFiles = "eyJEb2N1bWVudHMiOnsiTW9uX2dpdGh1Yi50eHQiOiJodHRwczovL2dpdGh1Yi5jb20vdG9zYmFzIiwiRG9jIjp7InJlYWRtZS50eHQiOiJCaWVudmVudWUgZGFucyBtb24gZXNwYWNlIGRlIGRvY3VtZW50cy4iLCJ0b2RvLnR4dCI6IlBlbnNlciDDoCB2w6lyaWZpZXIgbGVzIGZpY2hpZXJzIGNhY2jDqXMuLi4ifSwiLnNlY3JldF9kb2MiOnsiaW5kaWNlLnR4dCI6IlJlZ2FyZGUgw6AgbGEgcmFjaW5lLi4uIiwibm90ZS50eHQiOiJMZSBzZWNyZXQgZXN0IHBsdXMgcHJvY2hlIHF1ZSB0dSBuZSBsZSBwZW5zZXMuIn19LCJEb3dubG9hZHMiOnsiaW1hZ2UucG5nIjoiW0ZpY2hpZXIgaW1hZ2VdIiwiYXJjaGl2ZS56aXAiOiJDb250aWVudCBwZXV0LcOqdHJlIHF1ZWxxdWUgY2hvc2UgZCdpbnTDqXJlc3NhbnQuLi4iLCJub3Rlcy50eHQiOiJKJ2FpIGTDqXBsYcOpIGxlIGZpY2hpZXIgaW1wb3J0YW50LiJ9LCJEZXNrdG9wIjp7ImJpZW52ZW51ZS50eHQiOiJCaWVudmVudWUgZGFucyBjZXR0ZSBlbnF1w6p0ZSAhIiwiaW5kaWNlXzEudHh0IjoiVG91cyBsZXMgZmljaGllcnMgbmUgc29udCBwYXMg dmlzaWJsZXMuIn0sIi5zZWNyZXQiOnsic2VjcmV0LnR4dCI6IlZvaWNpIG1vbiBzZWNyZXQ6IEonYWltZSBsZSBkZXYgZXQgbGVzIHJhY2xldHRlcyIsIi5oaWRkZW4iOnsiaW5kaWNlX2ZpbmFsLnR4dCI6IlR1IGVzIHByb2NoZSBkdSBidXQuIENoZXJjaGUgw6AgbGEgcmFjaW5lLiJ9fSwiUHJvamVjdHMiOnsiR2FtZSI6eyJtYWluLmpzIjoiY29uc29sZS5sb2coJ05vdGhpbmcgdG8gc2VlIGhlcmUnKTsiLCJjb25maWcuanNvbiI6eyJkZWJ1ZyI6ZmFsc2UsInZlcnNpb24iOiIxLjAuMCJ9fX0sIi5mbGFnLnR4dCI6IkZMQUd7WU9VX0ZPVU5EX1RIRV9TRUNSRVR9In0=";

const files = JSON.parse(
    new TextDecoder().decode(
        Uint8Array.from(atob(encodedFiles), c => c.charCodeAt(0))
    )
);

let currentPath = [];
let promptInput;

// === UTILITAIRES ===

const getCurrentDir = () => {
    return currentPath.reduce((dir, folder) => dir[folder], files);
};

const createElement = (content) => {
    const line = document.createElement("div");
    line.classList.add("line");
    const span = document.createElement("span");
    span.style.whiteSpace = "pre";
    span.innerHTML = content;
    line.appendChild(span);
    promptContainer.appendChild(line);
};

const createPrompt = () => {
    const line = document.createElement("div");
    line.classList.add("line");

    if (promptInput) {
        const previousInput = document.createElement("span");
        previousInput.textContent = promptInput.value;
        promptInput.replaceWith(previousInput);

        removeEventListener("keydown", promptInput);
        removeEventListener("blur", promptInput);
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

    promptInput.addEventListener("blur", () => {
        promptInput.focus();
    });

};

// === COMMANDES ===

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
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
        createPrompt();
    }, 5500);
});

