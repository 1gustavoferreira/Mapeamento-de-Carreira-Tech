document.addEventListener('DOMContentLoaded', () => {
    let dadosGlobais = null;
    let skillsSelecionadas = new Set();

    // 1. Carregar o JSON
    fetch('data.json')
        .then(res => res.json())
        .then(data => {
            dadosGlobais = data;
            gerarBotoesSkills(data.skills_disponiveis);
        })
        .catch(err => console.error("Erro ao carregar JSON:", err));

    // 2. Gerar a Interface de Seleção
    function gerarBotoesSkills(lista) {
        const container = document.getElementById('skills-container');
        container.innerHTML = ''; // Limpa o "Carregando..."

        // Ordena as skills alfabeticamente para facilitar a busca visual
        lista.sort().forEach(skill => {
            const btn = document.createElement('div');
            btn.classList.add('skill-tag');
            btn.textContent = skill;
            
            btn.addEventListener('click', () => {
                // Toggle de seleção
                if (skillsSelecionadas.has(skill)) {
                    skillsSelecionadas.delete(skill);
                    btn.classList.remove('selected');
                } else {
                    skillsSelecionadas.add(skill);
                    btn.classList.add('selected');
                }
            });
            container.appendChild(btn);
        });
    }

    // 3. Botão de Análise
    document.getElementById('analisar-btn').addEventListener('click', () => {
        if (skillsSelecionadas.size === 0) {
            alert("⚠️ Por favor, selecione pelo menos uma habilidade para iniciarmos a análise.");
            return;
        }
        realizarAnalise();
    });

    // 4. Lógica de Negócio (O Algoritmo)
    function realizarAnalise() {
        const resultados = dadosGlobais.carreiras.map(carreira => {
            const necessarias = carreira.skills_necessarias;
            const usuarioTem = Array.from(skillsSelecionadas);
            
            // Cruzamento de Dados
            const matches = necessarias.filter(s => usuarioTem.includes(s));
            const gaps = necessarias.filter(s => !usuarioTem.includes(s));
            
            // Cálculo de peso
            const porcentagem = Math.round((matches.length / necessarias.length) * 100);

            return { ...carreira, porcentagem, gaps };
        });

        // Ordenar: Quem tem maior % primeiro
        resultados.sort((a, b) => b.porcentagem - a.porcentagem);

        exibirResultados(resultados);
    }

    // 5. Renderizar na Tela
    function exibirResultados(resultados) {
        const section = document.getElementById('result-section');
        const container = document.getElementById('results-container');
        
        section.classList.remove('hidden');
        container.innerHTML = '';

        // Exibir cards para todas as carreiras (ordenadas)
        resultados.forEach(res => {
            // Define classes baseadas no score
            let classeMatch = 'low-match';
            if (res.porcentagem >= 75) classeMatch = 'high-match';
            else if (res.porcentagem >= 40) classeMatch = 'med-match';

            // Cria o HTML do card
            const card = document.createElement('div');
            card.className = `result-card ${classeMatch}`;
            
            // Texto do Gap (O que falta estudar)
            let gapHtml = '';
            if (res.gaps.length > 0) {
                gapHtml = `<div class="gap-analysis">⚠️ <strong>GAP Detectado:</strong> Estude ${res.gaps.join(', ')}</div>`;
            } else {
                gapHtml = `<div class="gap-analysis" style="color: #2ed573; background: rgba(46, 213, 115, 0.1);">✅ <strong>Perfil 100% Compatível!</strong></div>`;
            }

            card.innerHTML = `
                <div class="result-info">
                    <h3>${res.titulo}</h3>
                    <p>${res.descricao}</p>
                    ${gapHtml}
                </div>
                <div class="match-score">
                    <span class="percentage">${res.porcentagem}%</span>
                    <span class="label">Match</span>
                </div>
            `;
            container.appendChild(card);
        });

        // Scroll suave até os resultados
        section.scrollIntoView({ behavior: 'smooth' });

        // Gerar Gráfico com o TOP 5
        atualizarGrafico(resultados.slice(0, 5));
    }

    // 6. Gráfico Chart.js
    let meuGrafico = null;

    function atualizarGrafico(top5) {
        const ctx = document.getElementById('salaryChart').getContext('2d');

        if (meuGrafico) meuGrafico.destroy(); // Destrói anterior se existir

        meuGrafico = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: top5.map(c => c.titulo),
                datasets: [{
                    label: 'Média Salarial (R$)',
                    data: top5.map(c => c.salario_medio),
                    backgroundColor: [
                        'rgba(0, 210, 255, 0.6)', // Azul Neon
                        'rgba(112, 161, 255, 0.6)',
                        'rgba(255, 165, 2, 0.6)',
                        'rgba(255, 71, 87, 0.6)',
                        'rgba(123, 237, 159, 0.6)'
                    ],
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }, // Esconde legenda pois o label já explica
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed.y !== null) {
                                    label += new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(context.parsed.y);
                                }
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { color: '#ccc' },
                        grid: { color: 'rgba(255,255,255,0.05)' }
                    },
                    x: {
                        ticks: { color: '#ccc' },
                        grid: { display: false }
                    }
                }
            }
        });
    }
});