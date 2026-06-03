async function buscarTime() {

    const nome = document.getElementById("nomeTime").value;

    const resposta = await fetch(
        `http://localhost:3000/times/${nome}`
    );

    const time = await resposta.json();

    document.getElementById("resultado").innerHTML = `
        <h3>${time.time}</h3>

        <p><strong>Jogos:</strong> ${time.j}</p>
        <p><strong>Vitórias:</strong> ${time.v}</p>
        <p><strong>Empates:</strong> ${time.e}</p>
        <p><strong>Derrotas:</strong> ${time.d}</p>
        <p><strong>Gols Pró:</strong> ${time.gp}</p>
        <p><strong>Gols Contra:</strong> ${time.gc}</p>
        <p><strong>Pontos:</strong> ${time.pts}</p>
        <p><strong>Saldo:</strong> ${time.sg}</p>
    `;
}

window.buscarTime = buscarTime;

async function carregarClassificacao() {

    const resposta = await fetch(
        "http://localhost:3000/classificacao"
    );

    const dados = await resposta.json();

    new Chart(
        document.getElementById("graficoClassificacao"),
        {
            type: "bar",
            data: {
                labels: dados.map(t => t.time),
                datasets: [{
                    label: "Pontos",
                    data: dados.map(t => t.pts)
                }]
            },
            options: {
                indexAxis: "y"
            }
        }
    );
}

async function carregarDesempenho() {

    const resposta = await fetch(
        "http://localhost:3000/desempenho"
    );

    const dados = await resposta.json();

    new Chart(
        document.getElementById("graficoDesempenho"),
        {
            type: "line",
            data: {
                labels: dados.map(t => t.time),
                datasets: [{
                    label: "Desempenho (%)",
                    data: dados.map(
                        t => Number(
                            t.desempenho.replace("%", "")
                        )
                    ),
                    tension: 0.3
                }]
            }
        }
    );
}

async function carregarSaldo() {

    const resposta = await fetch(
        "http://localhost:3000/saldo"
    );

    const dados = await resposta.json();

    new Chart(
        document.getElementById("graficoSaldo"),
        {
            type: "doughnut",
            data: {
                labels: dados.map(t => t.time),
                datasets: [{
                    data: dados.map(t => t.sg)
                }]
            }
        }
    );
}

async function carregarOrdenados() {

    const resposta = await fetch(
        "http://localhost:3000/ordenados"
    );

    const dados = await resposta.json();

    new Chart(
        document.getElementById("graficoOrdenados"),
        {
            type: "bar",
            data: {
                labels: dados.map(t => t.time),
                datasets: [{
                    label: "Pontos",
                    data: dados.map(t => t.pts)
                }]
            }
        }
    );
}

async function carregarClassificados() {

    const resposta = await fetch(
        "http://localhost:3000/classificados"
    );

    const dados = await resposta.json();

    const lista = document.getElementById("lista");

    dados.forEach(time => {

        lista.innerHTML += `
            <li>
                ${time.time} - ${time.pts} pts
            </li>
        `;

    });
}

carregarClassificacao();
carregarDesempenho();
carregarSaldo();
carregarOrdenados();
carregarClassificados();