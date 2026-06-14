async function fetchLivro(id) {

    const response =
        await fetch(`http://localhost:3000/livros/${id}`);

    if (!response.ok) {

        throw new Error("Livro não encontrado");
    }

    return await response.json();
}

async function init() {

    const params =
        new URLSearchParams(window.location.search);

    const id =
        params.get("id");

    const container =
        document.getElementById("detalhes-container");

    if (!id) {

        container.innerHTML =
            "<h2>ID não informado.</h2>";

        return;
    }

    try {

        const livro =
            await fetchLivro(id);

        container.innerHTML = `

            <div class="detalhes">

                <img src="${livro.imagem}">

                <h1>${livro.titulo}</h1>

                <p><strong>Autor:</strong>
                ${livro.autor}</p>

                <p><strong>Gênero:</strong>
                ${livro.genero}</p>

                <p><strong>Ano:</strong>
                ${livro.ano}</p>

                <p><strong>Páginas:</strong>
                ${livro.paginas}</p>

                <p>${livro.conteudo}</p>

                <p>
                    <strong>Tags:</strong>
                    ${livro.tags.join(", ")}
                </p>

            </div>

        `;

    } catch {

        container.innerHTML =
            "<h2>Livro não encontrado.</h2>";
    }
}

init();