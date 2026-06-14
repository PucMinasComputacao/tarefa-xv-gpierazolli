async function realizarLogin(usuario, senha) {

    try {

        const response = await fetch("/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                usuario,
                senha
            })
        });

        const dados = await response.json();

        if (response.ok) {

            sessionStorage.setItem("token", dados.token);
            window.location.href = "dashboard.html";

        } else {
            exibirMensagem(dados.mensagem, "erro");
        }

    } catch (erro) {
        exibirMensagem("Erro ao conectar com o servidor.", "erro");
    }
}
function getUsuarioLogado() {

    return JSON.parse(
        sessionStorage.getItem("usuarioCorrente")
    );
}

function renderLoginArea() {

    const area =
        document.getElementById("login-area");

    const usuario =
        getUsuarioLogado();

    if (!usuario) {

        area.innerHTML = `
            <a href="login.html">
                Entrar
            </a>
        `;

        return;
    }

    area.innerHTML = `
        Olá, ${usuario.nome}

        |

        <a href="#"
           onclick="logout()">

           Sair

        </a>

        |

        <a href="favoritos.html">
            Favoritos
        </a>
    `;
}

function logout() {

    sessionStorage.removeItem(
        "usuarioCorrente"
    );

    window.location.href =
        "login.html";
}


async function fetchItems() {

    const response =
        await fetch("http://localhost:3000/livros");

    return await response.json();
}

function createCard(livro) {

    const favoritos =
        getFavoritos();

    const favoritado =
        favoritos.includes(livro.id);

    return `
        <div class="card">

            <img src="${livro.imagem}"
                 alt="${livro.titulo}">

            <h3>${livro.titulo}</h3>

            <p>
                <strong>Autor:</strong>
                ${livro.autor}
            </p>

            <p>${livro.descricao}</p>

            <button
                onclick="toggleFavorito(${livro.id})">

                ${favoritado ? "❤️" : "🤍"}

            </button>

            <a href="details.html?id=${livro.id}">
                Ver detalhes
            </a>

        </div>
    `;
}

function renderCards(livros) {

    const container =
        document.getElementById("cards-container");

    container.innerHTML = "";

    livros.forEach(livro => {

        container.innerHTML +=
            createCard(livro);

    });
}

async function init() {

    const livros =
        await fetchItems();

    renderCards(livros);
}
async function init() {

    renderLoginArea();

    const livros =
        await fetchItems();

    renderCards(livros);
}

init();

function getFavoritos() {

    const usuario =
        getUsuarioLogado();

    if (!usuario) {

        return [];
    }

    return JSON.parse(
        localStorage.getItem(
            `favoritos_${usuario.id}`
        )
    ) || [];
}

function toggleFavorito(idLivro) {

    const usuario =
        getUsuarioLogado();

    if (!usuario) {

        alert(
            "Faça login para favoritar."
        );

        return;
    }

    let favoritos =
        getFavoritos();

    if (favoritos.includes(idLivro)) {

        favoritos =
            favoritos.filter(
                id => id !== idLivro
            );

    } else {

        favoritos.push(idLivro);
    }

    localStorage.setItem(
        `favoritos_${usuario.id}`,
        JSON.stringify(favoritos)
    );

    init();
}

function getUsuarioLogado() {

    return JSON.parse(
        sessionStorage.getItem(
            "usuarioCorrente"
        )
    );
}

async function carregarFavoritos() {

    const usuario =
        getUsuarioLogado();

    if (!usuario) {

        window.location.href =
            "login.html";

        return;
    }

    const favoritos =
        JSON.parse(
            localStorage.getItem(
                `favoritos_${usuario.id}`
            )
        ) || [];

    const response =
        await fetch(
            "http://localhost:3000/livros"
        );

    const livros =
        await response.json();

    const livrosFavoritos =
        livros.filter(livro =>
            favoritos.includes(livro.id)
        );

    const container =
        document.getElementById(
            "cards-container"
        );

    livrosFavoritos.forEach(livro => {

        container.innerHTML += `
            <div class="card">

                <img src="${livro.imagem}">

                <h3>${livro.titulo}</h3>

                <p>${livro.autor}</p>

            </div>
        `;
    });
}

carregarFavoritos();