document.addEventListener('DOMContentLoaded', function() {
    // Elementos do DOM
    const questionElement = document.getElementById('question');
    const optionElements = document.querySelectorAll('.option');
    const optionTextElements = document.querySelectorAll('.option-text');
    const questionCounter = document.querySelector('.question-counter');
    const scoreElement = document.querySelector('.score');
    const progressElement = document.querySelector('.progress');
    const previousButton = document.getElementById('previous');
    const nextButton = document.getElementById('next');
    const finishButton = document.getElementById('finish');
    const quizContainer = document.querySelector('.quiz-container');
    const resultContainer = document.querySelector('.result-container');
    const finalScoreElement = document.getElementById('score-value');
    const resultMessageElement = document.getElementById('result-message');
    const restartButton = document.getElementById('restart');
    
    // Variáveis do quiz
    let currentQuestionIndex = 0;
    let score = 0;
    let userAnswers = [];
    let selectedQuestions = [];
    let correctAnswers = []; // Armazena as respostas corretas para verificação no final
    
    // Banco completo de perguntas (30 perguntas)
    const questionBank = [ 
        {
            question: "Qual jogador detém o recorde de mais gols em uma única edição da Champions League?",
            options: {
                A: "Lionel Messi",
                B: "Cristiano Ronaldo",
                C: "Robert Lewandowski",
                D: "Karim Benzema",
                E: "Luiz Adriano"
            },
            correctAnswer: "B",
            fact: "Cristiano Ronaldo marcou 17 gols na edição 2013-14 da Champions League."
        },
        {
            question: "Qual país venceu a primeira Copa do Mundo de futebol em 1930?",
            options: {
                A: "Brasil",
                B: "Itália",
                C: "Uruguai",
                D: "Argentina",
                E: "Alemanha"
            },
            correctAnswer: "C",
            fact: "O Uruguai venceu a primeira Copa do Mundo em 1930, derrotando a Argentina por 4-2 na final."
        },
        {
            question: "Qual clube é conhecido como 'La Vecchia Signora'?",
            options: {
                A: "AC Milan",
                B: "Inter de Milão",
                C: "Juventus",
                D: "Roma",
                E: "Napoli"
            },
            correctAnswer: "C",
            fact: "A Juventus é conhecida como 'La Vecchia Signora' (A Velha Senhora) na Itália."
        },
        {
            question: "Quem é o maior artilheiro da história da Seleção Brasileira?",
            options: {
                A: "Pelé",
                B: "Ronaldo",
                C: "Romário",
                D: "Zico",
                E: "Neymar"
            },
            correctAnswer: "E",
            fact: "Neymar superou Pelé como maior artilheiro da Seleção Brasileira em 2022."
        },
        {
            question: "Qual jogador ganhou mais Bolas de Ouro na história?",
            options: {
                A: "Lionel Messi",
                B: "Cristiano Ronaldo",
                C: "Michel Platini",
                D: "Johan Cruyff",
                E: "Marco van Basten"
            },
            correctAnswer: "A",
            fact: "Lionel Messi detém o recorde com 8 Bolas de Ouro (até 2023)."
        },
        {
            question: "Qual time inglês foi invicto na temporada 2003-04 da Premier League?",
            options: {
                A: "Manchester United",
                B: "Chelsea",
                C: "Arsenal",
                D: "Liverpool",
                E: "Manchester City"
            },
            correctAnswer: "C",
            fact: "O Arsenal de 'The Invincibles' terminou a temporada 2003-04 sem derrotas."
        },
        {
            question: "Qual estádio é conhecido como 'O Teatro dos Sonhos'?",
            options: {
                A: "Camp Nou",
                B: "Santiago Bernabéu",
                C: "Old Trafford",
                D: "San Siro",
                E: "Allianz Arena"
            },
            correctAnswer: "C",
            fact: "Old Trafford, casa do Manchester United, é apelidado de 'The Theatre of Dreams'."
        },
        {
            question: "Qual jogador marcou o 'Gol do Século' na Copa de 1986?",
            options: {
                A: "Diego Maradona",
                B: "Pelé",
                C: "Zico",
                D: "Johan Cruyff",
                E: "Franz Beckenbauer"
            },
            correctAnswer: "A",
            fact: "Diego Maradona marcou o lendário gol contra a Inglaterra após driblar meio time."
        },
        {
            question: "Qual país sediou a Copa do Mundo de 2014?",
            options: {
                A: "África do Sul",
                B: "Alemanha",
                C: "Brasil",
                D: "Rússia",
                E: "França"
            },
            correctAnswer: "C",
            fact: "O Brasil sediou a Copa de 2014, com a Alemanha sagrando-se campeã."
        },
        {
            question: "Qual clube brasileiro é conhecido como 'O Time da Virada'?",
            options: {
                A: "Flamengo",
                B: "Corinthians",
                C: "São Paulo",
                D: "Palmeiras",
                E: "Santos"
            },
            correctAnswer: "B",
            fact: "O Corinthians ganhou o apelido de 'Time da Virada' por suas recuperações espetaculares."
        },
        {
            question: "Quem foi o artilheiro da Copa do Mundo de 2002?",
            options: {
                A: "Ronaldo",
                B: "Miroslav Klose",
                C: "Rivaldo",
                D: "David Beckham",
                E: "Thierry Henry"
            },
            correctAnswer: "A",
            fact: "Ronaldo Fenômeno marcou 8 gols e foi artilheiro da Copa de 2002."
        },
        {
            question: "Qual destes jogadores nunca ganhou a Champions League?",
            options: {
                A: "Zlatan Ibrahimović",
                B: "Francesco Totti",
                C: "Gianluigi Buffon",
                D: "Roberto Baggio",
                E: "Todos acima"
            },
            correctAnswer: "E",
            fact: "Todos esses grandes jogadores nunca conquistaram a Champions League."
        },
        {
            question: "Qual seleção possui mais títulos da Copa América?",
            options: {
                A: "Brasil",
                B: "Argentina",
                C: "Uruguai",
                D: "Chile",
                E: "Colômbia"
            },
            correctAnswer: "C",
            fact: "O Uruguai tem 15 títulos da Copa América, seguido pela Argentina com 14."
        },
        {
            question: "Qual clube detém o recorde de mais títulos da Liga dos Campeões?",
            options: {
                A: "Barcelona",
                B: "Bayern de Munique",
                C: "Liverpool",
                D: "Real Madrid",
                E: "AC Milan"
            },
            correctAnswer: "D",
            fact: "O Real Madrid tem 14 títulos da Champions League (até 2023)."
        },
        {
            question: "Qual jogador brasileiro é o maior artilheiro da história da Champions League?",
            options: {
                A: "Ronaldo",
                B: "Rivaldo",
                C: "Kaká",
                D: "Neymar",
                E: "Roberto Carlos"
            },
            correctAnswer: "D",
            fact: "Neymar está entre os maiores artilheiros brasileiros na Champions, com mais de 40 gols."
        },
        // Novas perguntas adicionadas
        {
            question: "Em que ano o Brasil conquistou seu primeiro título da Copa do Mundo?",
            options: {
                A: "1950",
                B: "1958",
                C: "1962",
                D: "1970",
                E: "1994"
            },
            correctAnswer: "B",
            fact: "O Brasil conquistou seu primeiro título mundial em 1958 na Suécia, com um time liderado por Pelé."
        },
        {
            question: "Qual jogador é conhecido como 'O Fenômeno'?",
            options: {
                A: "Ronaldinho Gaúcho",
                B: "Ronaldo",
                C: "Romário",
                D: "Robinho",
                E: "Ricardo Kaká"
            },
            correctAnswer: "B",
            fact: "Ronaldo Nazário é conhecido como 'O Fenômeno' por seu futebol extraordinário nos anos 90 e 2000."
        },
        {
            question: "Qual destes clubes nunca foi rebaixado no Campeonato Brasileiro?",
            options: {
                A: "Flamengo",
                B: "Corinthians",
                C: "São Paulo",
                D: "Santos",
                E: "Palmeiras"
            },
            correctAnswer: "C",
            fact: "O São Paulo é o único grande clube brasileiro que nunca foi rebaixado para a Série B."
        },
        {
            question: "Qual treinador conquistou mais títulos da Champions League?",
            options: {
                A: "Pep Guardiola",
                B: "José Mourinho",
                C: "Carlo Ancelotti",
                D: "Alex Ferguson",
                E: "Zinedine Zidane"
            },
            correctAnswer: "C",
            fact: "Carlo Ancelotti detém o recorde com 4 títulos da Champions League como técnico."
        },
        {
            question: "Qual jogador marcou o gol mais rápido da história das Copas do Mundo?",
            options: {
                A: "Hakan Şükür",
                B: "Clint Dempsey",
                C: "Bryan Robson",
                D: "Emerson Sheik",
                E: "Václav Mašek"
            },
            correctAnswer: "A",
            fact: "Hakan Şükür marcou aos 11 segundos no jogo Turquia x Coreia do Sul em 2002."
        },
        {
            question: "Qual país sediará a Copa do Mundo de 2026?",
            options: {
                A: "Alemanha",
                B: "Inglaterra",
                C: "EUA, Canadá e México",
                D: "Argentina",
                E: "Japão e Coreia do Sul"
            },
            correctAnswer: "C",
            fact: "A Copa de 2026 será sediada conjuntamente por EUA, Canadá e México."
        },
        {
            question: "Qual destes jogadores nunca atuou pelo Barcelona?",
            options: {
                A: "Lionel Messi",
                B: "Ronaldinho Gaúcho",
                C: "Ronaldo Fenômeno",
                D: "Romário",
                E: "Zinedine Zidane"
            },
            correctAnswer: "E",
            fact: "Zinedine Zidane jogou na Juventus e no Real Madrid, mas nunca no Barcelona."
        },
        {
            question: "Qual clube brasileiro tem o maior número de títulos nacionais?",
            options: {
                A: "Flamengo",
                B: "Palmeiras",
                C: "Santos",
                D: "São Paulo",
                E: "Corinthians"
            },
            correctAnswer: "B",
            fact: "O Palmeiras é o clube com mais títulos nacionais no Brasil, incluindo Brasileirões e Copas do Brasil."
        },
        {
            question: "Qual jogador tem mais partidas pela Seleção Brasileira?",
            options: {
                A: "Cafu",
                B: "Roberto Carlos",
                C: "Dani Alves",
                D: "Pelé",
                E: "Neymar"
            },
            correctAnswer: "C",
            fact: "Dani Alves é o jogador com mais jogos pelo Brasil (até 2023), seguido por Cafu."
        },
        {
            question: "Qual foi o placar da final da Copa do Mundo de 1970 entre Brasil e Itália?",
            options: {
                A: "1-0",
                B: "2-1",
                C: "3-2",
                D: "4-1",
                E: "5-2"
            },
            correctAnswer: "D",
            fact: "Brasil 4 x 1 Itália em 1970, com gols de Pelé, Gérson, Jairzinho e Carlos Alberto."
        },
        {
            question: "Qual destes técnicos nunca treinou a Seleção Brasileira?",
            options: {
                A: "Luiz Felipe Scolari",
                B: "Carlos Alberto Parreira",
                C: "Vanderlei Luxemburgo",
                D: "José Mourinho",
                E: "Tite"
            },
            correctAnswer: "D",
            fact: "José Mourinho, apesar de seu sucesso na Europa, nunca comandou a Seleção Brasileira."
        }
    ];
    
    // Função para selecionar 15 perguntas aleatórias
    function selectRandomQuestions() {
        const shuffled = [...questionBank];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled.slice(0, 15);
    }
    
    // Função para reiniciar o quiz
    function restartQuiz() {
        selectedQuestions = selectRandomQuestions();
        currentQuestionIndex = 0;
        score = 0;
        userAnswers = Array(selectedQuestions.length).fill(null);
        correctAnswers = selectedQuestions.map(q => q.correctAnswer); // Armazena respostas corretas
        
        // Esconde a pontuação durante o quiz
        scoreElement.style.display = 'none';
        
        quizContainer.style.display = 'block';
        resultContainer.style.display = 'none';
        loadQuestion();
    }
    
    // Função para carregar a pergunta atual
    function loadQuestion() {
        const currentQuestion = selectedQuestions[currentQuestionIndex];
        questionElement.textContent = currentQuestion.question;
        
        for (let i = 0; i < optionElements.length; i++) {
            const optionKey = String.fromCharCode(65 + i);
            optionTextElements[i].textContent = currentQuestion.options[optionKey];
            optionElements[i].className = 'option';
            
            if (userAnswers[currentQuestionIndex] === optionKey) {
                optionElements[i].classList.add('selected');
            }
        }
        
        questionCounter.textContent = `Pergunta ${currentQuestionIndex + 1}/${selectedQuestions.length}`;
        progressElement.style.width = `${((currentQuestionIndex + 1) / selectedQuestions.length) * 100}%`;
        
        previousButton.disabled = currentQuestionIndex === 0;
        nextButton.disabled = false;
        
        if (currentQuestionIndex === selectedQuestions.length - 1) {
            nextButton.style.display = 'none';
            finishButton.style.display = 'block';
        } else {
            nextButton.style.display = 'block';
            finishButton.style.display = 'none';
        }
    }
    
    // Função para selecionar uma opção
    function selectOption(selectedOption) {
        optionElements.forEach(option => {
            option.classList.remove('selected');
        });
        
        const selectedElement = document.querySelector(`.option[data-option="${selectedOption}"]`);
        selectedElement.classList.add('selected');
        userAnswers[currentQuestionIndex] = selectedOption;
        
        // Não atualiza a pontuação aqui (só no final)
    }
    
    // Função para calcular a pontuação final
    function calculateFinalScore() {
        score = 0;
        for (let i = 0; i < userAnswers.length; i++) {
            if (userAnswers[i] === correctAnswers[i]) {
                score += 1;
            }
        }
        return score;
    }
    
    // Função para determinar o nível de conhecimento
    function getKnowledgeLevel(score) {
        const totalQuestions = selectedQuestions.length;
        const percentage = (score / totalQuestions) * 100;
        
        if (percentage >= 90) return { level: "Craque 🏆", description: "Você é um verdadeiro especialista em futebol! Seu conhecimento impressiona até os comentaristas esportivos." };
        if (percentage >= 75) return { level: "Profissional ⭐", description: "Seu conhecimento sobre futebol é excelente! Quase um especialista no esporte." };
        if (percentage >= 60) return { level: "Normal 👍", description: "Você conhece bem o futebol, mas ainda pode aprender mais sobre o esporte." };
        if (percentage >= 40) return { level: "Amador ⚽", description: "Você acompanha futebol, mas ainda tem bastante para aprender sobre o esporte." };
        return { level: "Iniciante 📚", description: "Continue acompanhando o esporte mais bonito do mundo! Você vai melhorar." };
    }
    
    // Função para mostrar o resultado
    function showResult() {
    calculateFinalScore();
    quizContainer.style.display = 'none';
    resultContainer.style.display = 'block';
    
    finalScoreElement.textContent = `${score}`;
    
    const { level, description, levelClass } = getKnowledgeLevel(score);
    
    // Adiciona a classe do nível ao container de resultados
    resultContainer.className = `result-container ${levelClass}`;
    
    resultMessageElement.innerHTML = `
        <h3>Seu nível: ${level}</h3>
        <p>${description}</p>
        <div class="knowledge-meter">
            <div class="meter-bar" style="width: ${(score / selectedQuestions.length) * 100}%"></div>
        </div>
    `;
    }
    
    // Event listeners
    optionElements.forEach(option => {
        option.addEventListener('click', () => {
            const selectedOption = option.getAttribute('data-option');
            selectOption(selectedOption);
        });
    });
    
    previousButton.addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            loadQuestion();
        }
    });
    
    nextButton.addEventListener('click', () => {
        if (currentQuestionIndex < selectedQuestions.length - 1) {
            currentQuestionIndex++;
            loadQuestion();
        }
    });
    
    finishButton.addEventListener('click', showResult);
    restartButton.addEventListener('click', restartQuiz);
    
    // Inicia o quiz
    restartQuiz();
});