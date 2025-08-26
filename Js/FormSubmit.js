/* =========================== [ FORMULÁRIO DE CONTATO - FormSubmit.js ]
* Gerenciamento do envio de formulário de contato via https://formsubmit.co/documentation com AJAX. Com endpoint específico para dariocsiqueira@gmail.com e Função auto-executável para impedir que variáveis e funções internas fiquem acessíveis fora do bloco da função
* =========================== */
(function () {


  /* ===================== [ Referências de Elementos ] ===================== */
  const form = document.getElementById('form-contato'); // Formulário de contato
  const btn = form.querySelector('button[type="submit"]'); // Botão de submit
  const statusMsg = document.getElementById('mensagem-status'); // Mensagem de status


  /* ==================== [ Função mostrarMensagem: Exibe mensagem de status ao usuário ] ========================= */
  function mostrarMensagem(texto, sucesso = true) {

    statusMsg.textContent = texto; // @param {string} texto - Texto da mensagem.
    statusMsg.style.color = sucesso ? "green" : "red"; // @param {boolean} sucesso - Define cor da mensagem (verde para sucesso, vermelho para erro).

  }


  /* ==================== [ Evento de Submit - Envia dados via AJAX para FormSubmit ] ============================= */
  form.addEventListener('submit', async function (e) {

    e.preventDefault(); // Impede envio padrão  - Intercepta envio do formulário
    btn.disabled = true; // Desabilita botão durante envio
    btn.setAttribute('aria-disabled', 'true'); // Acessibilidade - Controle de estado do botão via aria-disabled
    mostrarMensagem("Enviando sua mensagem..."); // Feedback ao usuário

    try {
      
      // Cria objeto FormData com os dados do formulário
      const fd = new FormData(form);
      fd.set('_replyto', fd.get('email')); // Define campo reply-to

      // Converte FormData para objeto simples
      const data = Object.fromEntries(fd.entries());

      // Envia requisição POST para FormSubmit
      const resp = await fetch('https://formsubmit.co/ajax/dariocsiqueira@gmail.com', {

        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)

      });

      // Aguarda resposta em JSON
      const json = await resp.json();

      // Sucesso: mostra mensagem positiva e reseta formulário
      if (resp.ok && json?.success === 'true') {

        mostrarMensagem("✅ Sua mensagem foi enviada com sucesso!");
        form.reset();

      } else {

        // Falha: mostra mensagem de erro
        mostrarMensagem("⚠️ Não foi possível enviar sua mensagem.", false);

      }

    } catch (err) {
      
      // Erro de conexão: mensagem de erro e log no console
      mostrarMensagem("❌ Erro de conexão. Tente novamente mais tarde.", false);
      console.error(err);

    } finally {
      
      // Reabilita botão de submit
      btn.disabled = false;
      btn.removeAttribute('aria-disabled');

    }

  });

})();