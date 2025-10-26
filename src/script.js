document.addEventListener('DOMContentLoaded', () => {
    
    const patentes = [
        { minAcertos: 0, maxAcertos: 1, nome: "Semente do Saber", classe: "Semente" },
        { minAcertos: 2, maxAcertos: 3, nome: "Riacho de Ideias", classe: "Riacho" },
        { minAcertos: 4, maxAcertos: 4, nome: "Nascente da Mudança", classe: "Nascente" },
        { minAcertos: 5, maxAcertos: 5, nome: "Oceano de Sabedoria", classe: "Oceano" },
    ];

    const btnCalcular = document.getElementById('btnCalcular');
    const btnReset = document.getElementById('btnReset'); // NOVO: Botão de Reset
    const quizForm = document.getElementById('quizForm');
    const resultadoDiv = document.getElementById('resultadoQuiz');
    const totalPerguntas = 5;

    btnCalcular.addEventListener('click', calcularPatente);
    btnReset.addEventListener('click', resetQuiz); 

    function calcularPatente() {
        let acertos = 0;
        
        
        const labels = quizForm.querySelectorAll('label');
        labels.forEach(label => {
            label.classList.remove('resposta-correta', 'resposta-errada');
        });

        // 2. Processar e Contar Acertos
        for (let i = 1; i <= totalPerguntas; i++) {
            const nomePergunta = `p${i}`;
            const radios = quizForm.elements[nomePergunta];
            
            for (let radio of radios) {
                const label = radio.parentNode;
            
                if (radio.dataset.resposta === 'correta') {
                    label.classList.add('resposta-correta');
                }

                if (radio.checked) {
                    
                    if (radio.dataset.resposta === 'correta') {
                        acertos++;
                    } else {
                    
                        label.classList.add('resposta-errada');
                    }
                }
            }
        }
        
        let patenteAtual = patentes[0];
        
        for (let i = patentes.length - 1; i >= 0; i--) {
            if (acertos >= patentes[i].minAcertos) {
                patenteAtual = patentes[i];
                break;
            }
        }

        resultadoDiv.className = 'patente-resultado';
        resultadoDiv.classList.add(patenteAtual.classe);

        resultadoDiv.innerHTML = `
            <p>Parabéns! Você acertou **${acertos} de ${totalPerguntas}** perguntas.</p>
            <p>Sua Patente é: <strong>${patenteAtual.nome}</strong>!</p>
            <p>Continue aprendendo para se tornar um **Oceano de Sabedoria**!</p>
        `;

        btnCalcular.textContent = "Ver Resultado Novamente"; 
    }

    function resetQuiz() {
        quizForm.reset(); 
        

        const labels = quizForm.querySelectorAll('label');
        labels.forEach(label => {
            label.classList.remove('resposta-correta', 'resposta-errada');
        });
        
 
        resultadoDiv.className = 'patente-resultado Semente';
        resultadoDiv.innerHTML = `
            <p>Patente Atual: **Semente do Saber**</p>
            <p>Responda o quiz para descobrir sua patente!</p>
        `;
        
        btnCalcular.textContent = "Ver Minha Patente!"; 
        alert("O quiz foi resetado com sucesso!");
    }

    const formDica = document.getElementById('formDica');
    const muralDicas = document.getElementById('muralDicas');
    const feedbackEnvio = document.getElementById('feedbackEnvio');

    let dicas = []; 

    function renderizarDicas() {
        muralDicas.innerHTML = '';
        
        if (dicas.length === 0) {
            muralDicas.innerHTML = '<p style="text-align: center; color: #888; padding: 10px;">Seja o primeiro a contribuir com uma dica!</p>';
            return;
        }

        dicas.forEach(dica => {
            const item = document.createElement('div');
            item.classList.add('dica-item');
            item.innerHTML = `<strong>${dica.nome}:</strong> ${dica.mensagem}`;
            muralDicas.appendChild(item);
        });
        
        muralDicas.lastElementChild.scrollIntoView({ behavior: 'smooth' });
    }

    formDica.addEventListener('submit', function(e) {
        e.preventDefault(); 
        
        const nome = document.getElementById('dica-nome').value;
        const idade = document.getElementById('dica-idade').value;
        const perfil = document.getElementById('dica-perfil').value;
        const mensagem = document.getElementById('dica-mensagem').value;

        const nomeCompleto = `${nome} (${perfil}, ${idade} anos)`;

        const novaDica = {
            nome: nomeCompleto,
            mensagem: mensagem
        };
        
        dicas.push(novaDica);
        renderizarDicas();
        
        feedbackEnvio.style.display = 'block';
        formDica.reset();
        
        setTimeout(() => {
            feedbackEnvio.style.display = 'none';
        }, 4000); 
    });

    renderizarDicas();
});