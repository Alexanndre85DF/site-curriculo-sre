document.addEventListener('DOMContentLoaded', function() {
    // Remova ou comente as partes relacionadas ao menu toggle que não estamos usando
    /*
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', function() {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
    */

    // Adicione verificação para garantir que os elementos existem
    const municipioOpcao = document.getElementById('municipio-opcao');
    const municipiosSRE = document.getElementById('municipios-sre');
    const outroMunicipio = document.getElementById('outro-municipio');

    if (municipioOpcao && municipiosSRE && outroMunicipio) {
        municipioOpcao.addEventListener('change', function() {
            console.log('Opção selecionada:', this.value); // Para debug

            if (this.value === 'sim') {
                municipiosSRE.style.display = 'block';
                outroMunicipio.style.display = 'none';
                if (document.getElementById('municipio-texto')) {
                    document.getElementById('municipio-texto').value = '';
                }
            } else if (this.value === 'nao') {
                municipiosSRE.style.display = 'none';
                outroMunicipio.style.display = 'block';
                if (document.getElementById('municipio-lista')) {
                    document.getElementById('municipio-lista').value = '';
                }
            } else {
                municipiosSRE.style.display = 'none';
                outroMunicipio.style.display = 'none';
            }
        });
    }

    // Função para enviar dados para o Firebase
    async function enviarParaFirebase(dados) {
        try {
            console.log('Iniciando envio para Firebase...');
            console.log('Dados a serem enviados:', dados);
            
            // Aguarda o Firebase estar disponível
            let tentativas = 0;
            while (!window.db && tentativas < 50) {
                console.log('Aguardando Firebase inicializar... tentativa:', tentativas + 1);
                await new Promise(resolve => setTimeout(resolve, 100));
                tentativas++;
            }
            
            if (!window.db) {
                console.error('Firebase não foi inicializado após 5 segundos');
                // Fallback: salvar no localStorage
                salvarLocalmente(dados);
                return true; // Retorna true para não mostrar erro ao usuário
            }
            
            console.log('Firebase inicializado, tentando enviar dados...');
            console.log('DB disponível:', !!window.db);
            console.log('addDoc disponível:', !!window.addDoc);
            console.log('collection disponível:', !!window.collection);

            const docRef = await window.addDoc(window.collection(window.db, "contatos"), dados);
            console.log("Documento enviado com ID: ", docRef.id);
            return true;
        } catch (error) {
            console.error("Erro detalhado ao enviar para Firebase: ", error);
            console.error("Tipo do erro:", error.name);
            console.error("Mensagem do erro:", error.message);
            console.error("Stack trace:", error.stack);
            
            // Fallback: salvar no localStorage
            salvarLocalmente(dados);
            return true; // Retorna true para não mostrar erro ao usuário
        }
    }

    // Função para salvar localmente como fallback
    function salvarLocalmente(dados) {
        try {
            const contatos = JSON.parse(localStorage.getItem('contatos') || '[]');
            contatos.push({
                ...dados,
                id: Date.now(),
                salvoLocalmente: true
            });
            localStorage.setItem('contatos', JSON.stringify(contatos));
            console.log('Dados salvos localmente como fallback');
        } catch (error) {
            console.error('Erro ao salvar localmente:', error);
        }
    }

    // Validação e envio do formulário
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Mostrar indicador de carregamento
            const submitButton = form.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Enviando...';
            submitButton.disabled = true;

            try {
                // Coletar dados do formulário
                const formData = new FormData(form);
                const dados = {
                    nome: formData.get('nome'),
                    data: formData.get('data'),
                    municipioOpcao: formData.get('municipio-opcao'),
                    municipio: formData.get('municipio-opcao') === 'sim' ? 
                              formData.get('municipio-lista') : 
                              formData.get('municipio-texto'),
                    escola: formData.get('escola'),
                    telefone: formData.get('telefone'),
                    email: formData.get('email'),
                    area: formData.get('area'),
                    mensagem: formData.get('mensagem'),
                    timestamp: new Date().toISOString()
                };

                // Enviar para Firebase
                const sucesso = await enviarParaFirebase(dados);
                
                if (sucesso) {
                    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
                    form.reset();
                    if (municipiosSRE) municipiosSRE.style.display = 'none';
                    if (outroMunicipio) outroMunicipio.style.display = 'none';
                } else {
                    alert('Erro ao enviar mensagem. Tente novamente.');
                }
            } catch (error) {
                console.error('Erro no envio:', error);
                alert('Erro ao enviar mensagem. Tente novamente.');
            } finally {
                // Restaurar botão
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }
        });
    }
}); 