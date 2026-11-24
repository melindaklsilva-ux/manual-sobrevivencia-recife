function enviarWhatsApp() {
    const formulario = document.getElementById("form-contribuicao");


    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;

    }

    const nome = document.getElementById("nome").value.trim();
    const contribuicao = document.getElementById("contribuicao").value.trim();
    const descricao = document.getElementById("descricao").value.trim();

    const telefoneProjeto = "55DDDNUMERO";

    const mensagem = `Olá! Quero contribuir com o Manual de Sobrevivência em Recife.

Nome: ${nome || "Não informado"}
Tipo de contribuição: ${contribuicao}
Descrição: ${descricao}`;
      
    const linkWhatsApp = `https://wa.me/${telefoneProjeto}?text=${encodeURIComponent(mensagem)}`;

    window.open(linkWhatsApp, "_blank");
    

}