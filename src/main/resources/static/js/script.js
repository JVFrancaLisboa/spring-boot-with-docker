$(document).ready(function () {
    // Adiciona evento ao botão
    $("#btnCarregar").click(function () {
        // Obtém a URL do atributo data-url
        const url = $(this).data("url");

        // Faz a requisição AJAX
        $.ajax({
            url: url,
            method: "GET",
            success: function (data) {
                // Insere o conteúdo na div
                $("#conteudo").html(data);
            },
            error: function (xhr, status, error) {
                // Exibe mensagem de erro
                $("#conteudo").html(`<p style="color: red;">Erro: ${error}</p>`);
            }
        });
    });
});
