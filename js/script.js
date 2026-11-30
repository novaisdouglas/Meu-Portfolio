$(document).ready(function() {
    // 1. Animação suave de entrada dos cards de projeto
    $('.card-projeto').animate({ opacity: 1 }, 500);

    // Efeito de foco ao passar o mouse nos cards (apenas em telas maiores)
    $('.card-projeto').hover(
        function() {
            if ($(window).width() > 768) {
                $(this).siblings('.card-projeto').css('opacity', '0.65');
            }
        },
        function() {
            $('.card-projeto').css('opacity', '1');
        }
    );

    // 2. Destaque visual nos campos do formulário
    $('input, textarea').focus(function() {
        $(this).css('background-color', 'rgba(56, 189, 248, 0.14)');
    });

    $('input, textarea').blur(function() {
        $(this).css('background-color', 'rgba(15, 23, 42, 0.65)');
    });

    // 3. Validação do formulário de contato
    $('#formContato').submit(function(event) {
        event.preventDefault();

        let nome = $('#nome').val().trim();
        let email = $('#email').val().trim();
        let mensagem = $('#mensagem').val().trim();
        let filtroEmail = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

        if (nome === "") {
            alert("Por favor, preencha o seu nome.");
            $('#nome').focus();
            return false;
        }

        if (email === "") {
            alert("Por favor, preencha o seu e-mail.");
            $('#email').focus();
            return false;
        } else if (!filtroEmail.test(email)) {
            alert("Por favor, insira um endereço de e-mail válido.");
            $('#email').focus();
            return false;
        }

        if (mensagem === "") {
            alert("Por favor, digite sua mensagem.");
            $('#mensagem').focus();
            return false;
        }

        this.submit();
    });
});