document.addEventListener("DOMContentLoaded", () => {
    
    // === GRÁFICO 1: MAIORES DESAFIOS (Barras Horizontais baseadas na planilha) ===
    const ctxChallenges = document.getElementById('challengesChart').getContext('2d');
    new Chart(ctxChallenges, {
        type: 'bar',
        data: {
            labels: [
                'Despreparo da População', 
                'Preconceito e Discriminação', 
                'Falta de Inclusão Social', 
                'Acesso limitado a redes de apoio', 
                'Dificuldades de Comunicação'
            ],
            datasets: [{
                label: 'Votos (Múltipla Escolha)',
                data: [42, 38, 33, 31, 25], // Dados consolidados proporcionais da sua lista
                backgroundColor: [
                    '#4a90e2',
                    '#5c6bc0',
                    '#7e57c2',
                    '#26a69a',
                    '#ff7043'
                ],
                borderRadius: 6
            }]
        },
        options: {
            indexAxis: 'y', // Inverte para barra horizontal (ótimo para mobile)
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: { grid: { display: false } },
                y: { grid: { display: false } }
            }
        }
    });

    // === GRÁFICO 2: NÍVEL DE CONHECIMENTO (Rosca) ===
    const ctxKnowledge = document.getElementById('knowledgeChart').getContext('2d');
    new Chart(ctxKnowledge, {
        type: 'doughnut',
        data: {
            labels: ['Alguma coisa', 'Pouco', 'Muito', 'Nada / Não sei'],
            datasets: [{
                data: [29, 18, 12, 7], // Distribuição exata dos registros enviados
                backgroundColor: ['#4bc0c0', '#ffcd56', '#36a2eb', '#ff6384'],
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });

    // === CARROSSEL DE DEPOIMENTOS ===
    const cards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentIndex = 0;

    function showCard(index) {
        cards.forEach(card => card.classList.remove('active'));
        cards[index].classList.add('active');
    }

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % cards.length;
        showCard(currentIndex);
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + cards.length) % cards.length;
        showCard(currentIndex);
    });

    // Troca automática a cada 8 segundos
    setInterval(() => {
        currentIndex = (currentIndex + 1) % cards.length;
        showCard(currentIndex);
    }, 8000);
});