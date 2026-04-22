let currentUser = localStorage.getItem("currentUser");

let data = JSON.parse(localStorage.getItem("votingData")) || {
    candidates: ["Alice", "Bob", "Charlie"],
    votes: [],
    usersVoted: {}
};

function save() {
    localStorage.setItem("votingData", JSON.stringify(data));
}

function login() {
    const username = document.getElementById("username").value.trim();
    if (!username) return alert("Enter username");

    currentUser = username;
    localStorage.setItem("currentUser", username);

    showApp();
}

function showApp() {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("app").style.display = "block";
    document.getElementById("userDisplay").innerText = currentUser;
    render();
}

function vote(candidate) {
    const age = document.getElementById("age").value;
    const area = document.getElementById("area").value;

    if (!age || !area) return alert("Select age & area");

    if (data.usersVoted[currentUser]) {
        alert("You already voted!");
        return;
    }

    data.votes.push({ candidate, age, area });
    data.usersVoted[currentUser] = true;

    save();
    render();
}

function renderVoting() {
    const section = document.getElementById("voteSection");
    section.innerHTML = "";

    data.candidates.forEach(c => {
        const btn = document.createElement("button");
        btn.innerText = `Vote for ${c}`;

        if (data.usersVoted[currentUser]) {
            btn.disabled = true;
        }

        btn.onclick = () => vote(c);
        section.appendChild(btn);
    });
}

function renderResults() {
    const res = document.getElementById("results");
    res.innerHTML = "";

    const filterAge = document.getElementById("filterAge").value;
    const filterArea = document.getElementById("filterArea").value;

    const filtered = data.votes.filter(v =>
        (filterAge === "all" || v.age === filterAge) &&
        (filterArea === "all" || v.area === filterArea)
    );

    let counts = {};
    data.candidates.forEach(c => counts[c] = 0);

    filtered.forEach(v => counts[v.candidate]++);

    const total = filtered.length;

    data.candidates.forEach(c => {
        const percent = total ? ((counts[c] / total) * 100).toFixed(1) : 0;

        const div = document.createElement("div");
        div.innerHTML = `
            <strong>${c}</strong>: ${counts[c]} votes
            <div class="bar" style="width:${percent}%">${percent}%</div>
        `;
        res.appendChild(div);
    });
}

function render() {
    renderVoting();
    renderResults();
}

function addCandidate() {
    const name = document.getElementById("newCandidate").value.trim();
    if (!name) return;

    data.candidates.push(name);
    save();
    render();
}

function resetVotes() {
    if (!confirm("Reset all votes?")) return;

    data.votes = [];
    data.usersVoted = {};
    save();
    render();
}

// Auto login
if (currentUser) {
    showApp();
}