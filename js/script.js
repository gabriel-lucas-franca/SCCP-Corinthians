
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. MENU HAMBÚRGUER
    // ==========================================

    const botaoMenu = document.querySelector("#botao-menu");
    const menu = document.querySelector("#menu");

    if (botaoMenu && menu) {

        botaoMenu.addEventListener("click", function () {

            const aberto = menu.classList.toggle("aberto");

            botaoMenu.setAttribute("aria-expanded", aberto);
            botaoMenu.setAttribute(
                "aria-label",
                aberto ? "Fechar menu" : "Abrir menu"
            );

            botaoMenu.innerHTML = aberto ? "&#10005;" : "&#9776;";
        });

        // Fecha o menu ao clicar em um link
        menu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                menu.classList.remove("aberto");

                botaoMenu.setAttribute("aria-expanded", "false");
                botaoMenu.setAttribute("aria-label", "Abrir menu");

                botaoMenu.innerHTML = "&#9776;";
            });
        });
    }


    // ==========================================
    // 2. MENU DROPDOWN
    // ==========================================

    const botoesDropdown = document.querySelectorAll(".dropdown-botao");

    botoesDropdown.forEach(function (botao) {

        botao.setAttribute("aria-expanded", "false");

        botao.addEventListener("click", function (event) {

            event.preventDefault();

            const dropdown = botao.closest(".dropdown");

            if (!dropdown) {
                return;
            }

            const estavaAberto = dropdown.classList.contains("aberto");

            // Fecha todos os dropdowns
            document.querySelectorAll(".dropdown").forEach(function (item) {

                item.classList.remove("aberto");

                const botaoInterno = item.querySelector(".dropdown-botao");

                if (botaoInterno) {
                    botaoInterno.setAttribute("aria-expanded", "false");
                }
            });

            // Abre somente o selecionado, caso estivesse fechado
            if (!estavaAberto) {

                dropdown.classList.add("aberto");

                botao.setAttribute("aria-expanded", "true");
            }
        });
    });


    // Fecha dropdown ao clicar fora dele
    document.addEventListener("click", function (event) {

        if (!event.target.closest(".dropdown")) {

            document.querySelectorAll(".dropdown").forEach(function (item) {

                item.classList.remove("aberto");

                const botao = item.querySelector(".dropdown-botao");

                if (botao) {
                    botao.setAttribute("aria-expanded", "false");
                }
            });
        }
    });


    // ==========================================
    // 3. CURIOSIDADES DO CORINTHIANS
    // ==========================================

    const textoCuriosidade = document.querySelector("#texto-curiosidade");
    const botaoCuriosidade = document.querySelector("#btn-curiosidade");

    const curiosidades = [
        "O Sport Club Corinthians Paulista foi fundado em 1º de setembro de 1910.",
        "O nome Corinthians foi inspirado no Corinthian Football Club, da Inglaterra.",
        "O primeiro título paulista do Corinthians foi conquistado em 1914.",
        "O Corinthians conquistou seu primeiro Mundial de Clubes da FIFA em 2000.",
        "Em 2012, o Corinthians conquistou a Libertadores de forma invicta.",
        "O Corinthians venceu o Chelsea na final do Mundial de Clubes de 2012.",
        "A torcida corintiana é conhecida como Fiel Torcida.",
        "A Neo Química Arena foi inaugurada em 2014.",
        "O Corinthians conquistou o Campeonato Brasileiro pela primeira vez em 1990."
    ];

    if (textoCuriosidade && botaoCuriosidade) {

        let ultimaCuriosidade = -1;

        botaoCuriosidade.addEventListener("click", function () {

            let numero;

            do {
                numero = Math.floor(Math.random() * curiosidades.length);

            } while (
                numero === ultimaCuriosidade &&
                curiosidades.length > 1
            );

            ultimaCuriosidade = numero;

            textoCuriosidade.textContent = curiosidades[numero];
        });
    }


    // ==========================================
    // 4. MODO ESCURO
    // ==========================================

    const botaoTema = document.querySelector("#btn-tema");

    if (botaoTema) {

        botaoTema.addEventListener("click", function () {

            document.body.classList.toggle("escuro");

            const escuro = document.body.classList.contains("escuro");

            botaoTema.setAttribute("aria-pressed", escuro);

            botaoTema.textContent = escuro
                ? "Modo claro"
                : "Modo escuro";
        });
    }


    // ==========================================
    // 5. AUMENTAR E DIMINUIR FONTE
    // ==========================================

    const botaoAumentar = document.querySelector("#btn-aumentar");
    const botaoDiminuir = document.querySelector("#btn-diminuir");

    let tamanhoFonte = 100;

    if (botaoAumentar) {

        botaoAumentar.addEventListener("click", function () {

            if (tamanhoFonte < 150) {

                tamanhoFonte += 10;

                document.documentElement.style.fontSize =
                    tamanhoFonte + "%";
            }
        });
    }

    if (botaoDiminuir) {

        botaoDiminuir.addEventListener("click", function () {

            if (tamanhoFonte > 70) {

                tamanhoFonte -= 10;

                document.documentElement.style.fontSize =
                    tamanhoFonte + "%";
            }
        });
    }


    // ==========================================
    // 6. MÁSCARA DE CPF
    // ==========================================

    const campoCPF =
        document.querySelector("#cpf") ||
        document.querySelector('[name="cpf"]');

    if (campoCPF) {

        campoCPF.addEventListener("input", function () {

            let valor = campoCPF.value
                .replace(/\D/g, "")
                .slice(0, 11);

            valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
            valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
            valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

            campoCPF.value = valor;
        });
    }


    // ==========================================
    // 7. MÁSCARA DE TELEFONE
    // ==========================================

    const campoTelefone =
        document.querySelector("#telefone") ||
        document.querySelector('[name="telefone"]');

    if (campoTelefone) {

        campoTelefone.addEventListener("input", function () {

            let valor = campoTelefone.value
                .replace(/\D/g, "")
                .slice(0, 11);

            if (valor.length <= 10) {

                valor = valor.replace(/^(\d{2})(\d)/, "($1) $2");
                valor = valor.replace(/(\d{4})(\d)/, "$1-$2");

            } else {

                valor = valor.replace(/^(\d{2})(\d)/, "($1) $2");
                valor = valor.replace(/(\d{5})(\d)/, "$1-$2");
            }

            campoTelefone.value = valor;
        });
    }


    // ==========================================
    // 8. VALIDAÇÃO DE CPF
    // ==========================================

    function validarCPF(cpf) {

        cpf = cpf.replace(/\D/g, "");

        if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
            return false;
        }

        let soma = 0;
        let resto;

        for (let i = 0; i < 9; i++) {

            soma += Number(cpf.charAt(i)) * (10 - i);
        }

        resto = (soma * 10) % 11;

        if (resto === 10) {
            resto = 0;
        }

        if (resto !== Number(cpf.charAt(9))) {
            return false;
        }

        soma = 0;

        for (let i = 0; i < 10; i++) {

            soma += Number(cpf.charAt(i)) * (11 - i);
        }

        resto = (soma * 10) % 11;

        if (resto === 10) {
            resto = 0;
        }

        return resto === Number(cpf.charAt(10));
    }


    // ==========================================
    // 9. VALIDAÇÃO DE TELEFONE
    // ==========================================

    function validarTelefone(telefone) {

        telefone = telefone.replace(/\D/g, "");

        const dddsValidos = [
            11, 12, 13, 14, 15, 16, 17, 18, 19,
            21, 22, 24, 27, 28,
            31, 32, 33, 34, 35, 37, 38,
            41, 42, 43, 44, 45, 46, 47, 48, 49,
            51, 53, 54, 55,
            61, 62, 63, 64, 65, 66, 67, 68, 69,
            71, 73, 74, 75, 77, 79,
            81, 82, 83, 84, 85, 86, 87, 88, 89,
            91, 92, 93, 94, 95, 96, 97, 98, 99
        ];

        if (telefone.length !== 10 && telefone.length !== 11) {
            return false;
        }

        const ddd = Number(telefone.substring(0, 2));

        if (!dddsValidos.includes(ddd)) {
            return false;
        }

        const numero = telefone.substring(2);

        if (numero.length === 9) {
            return numero.charAt(0) === "9";
        }

        if (numero.length === 8) {
            return /^[2-5]/.test(numero);
        }

        return false;
    }


    // ==========================================
    // 10. FORMULÁRIO DE SÓCIO-TORCEDOR
    // ==========================================

    const formulario = document.querySelector("#form-socio");

    if (formulario) {

        // Limpa mensagens de erro
        function limparErros() {

            formulario.querySelectorAll(".mensagem-erro").forEach(function (erro) {
                erro.remove();
            });

            formulario.querySelectorAll(".erro").forEach(function (erro) {
                erro.textContent = "";
                erro.hidden = true;
            });

            formulario.querySelectorAll("input, select, textarea").forEach(function (campo) {

                campo.style.border = "";
                campo.removeAttribute("aria-invalid");
            });
        }


        // Exibe mensagem de erro
        function mostrarErro(campo, mensagem) {

            if (!campo) {
                return;
            }

            campo.style.border = "2px solid red";
            campo.setAttribute("aria-invalid", "true");

            // Aproveita os espaços de erro existentes no HTML
            const areaErro = formulario.querySelector("#erro-" + campo.id);

            if (areaErro) {

                areaErro.textContent = mensagem;
                areaErro.hidden = false;

            } else {

                // Cria mensagem para os demais campos
                const erro = document.createElement("small");

                erro.className = "mensagem-erro";
                erro.style.color = "red";
                erro.style.display = "block";
                erro.style.marginTop = "5px";

                erro.textContent = mensagem;

                campo.insertAdjacentElement("afterend", erro);
            }
        }


        formulario.addEventListener("submit", function (event) {

            event.preventDefault();

            limparErros();

            let formularioValido = true;
            let primeiroCampoComErro = null;


            // Verifica os campos obrigatórios
            const camposObrigatorios =
                formulario.querySelectorAll("[required]");

            camposObrigatorios.forEach(function (campo) {

                if (!campo.value.trim()) {

                    mostrarErro(campo, "Este campo é obrigatório.");

                    formularioValido = false;

                    if (!primeiroCampoComErro) {
                        primeiroCampoComErro = campo;
                    }
                }
            });


            // Validação do CPF
            if (
                campoCPF &&
                campoCPF.value.trim() &&
                !validarCPF(campoCPF.value)
            ) {

                mostrarErro(campoCPF, "Digite um CPF válido.");

                formularioValido = false;

                if (!primeiroCampoComErro) {
                    primeiroCampoComErro = campoCPF;
                }
            }


            // Validação do telefone
            if (
                campoTelefone &&
                campoTelefone.value.trim() &&
                !validarTelefone(campoTelefone.value)
            ) {

                mostrarErro(
                    campoTelefone,
                    "Digite um telefone válido com DDD brasileiro."
                );

                formularioValido = false;

                if (!primeiroCampoComErro) {
                    primeiroCampoComErro = campoTelefone;
                }
            }


            // Impede o envio se houver erros
            if (!formularioValido) {

                if (primeiroCampoComErro) {
                    primeiroCampoComErro.focus();
                }

                return;
            }


            // Mensagem de sucesso
            alert("Cadastro realizado com sucesso! Vai Corinthians!");

            formulario.reset();

            limparErros();
        });
    }

});
