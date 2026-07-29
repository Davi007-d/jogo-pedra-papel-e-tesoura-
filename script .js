class JogoPedraPapelTesoura {
    constructor() {
        this.opcoes = ['pedra', 'papel', 'tesoura'];
        this.icones = {
            'pedra': '✊',
            'papel': '✋',
            'tesoura': '✌️'
        };
        
        this.pontuacaoJogador = 0;
        this.pontuacaoComputador = 0;
        
        this.inicializarElementos();
        this.adicionarEventListeners();
        this.atualizarInterface();
    }
    
    inicializarElementos() {
        this.botoesEscolha = document.querySelectorAll('.choice-btn');
        this.pontuacaoJogadorElemento = document.getElementById('player-score');
        this.pontuacaoComputadorElemento = document.getElementById('computer-score');
        this.escolhaJogadorElemento = document.getElementById('player-choice');
        this.escolhaComputadorElemento = document.getElementById('computer-choice');
        this.mensagemResultadoElemento = document.getElementById('result-message');
        this.botaoReset = document.getElementById('reset-btn');
    }
    
    adicionarEventListeners() {
        this.botoesEscolha.forEach(botao => {
            botao.addEventListener('click', (e) => {
                const escolhaJogador = e.currentTarget.dataset.choice;
                this.jogar(escolhaJogador);
            });
        });
        
        if (this.botaoReset) {
            this.botaoReset.addEventListener('click', () => this.resetarJogo());
        }
    }
    
    escolhaAleatoriaComputador() {
        const indiceAleatorio = Math.floor(Math.random() * this.opcoes.length);
        return this.opcoes[indiceAleatorio];
    }
    
    determinarVencedor(escolhaJogador, escolhaComputador) {
        if (escolhaJogador === escolhaComputador) {
            return 'empate';
        }
        
        if (
            (escolhaJogador === 'pedra' && escolhaComputador === 'tesoura') ||
            (escolhaJogador === 'papel' && escolhaComputador === 'pedra') ||
            (escolhaJogador === 'tesoura' && escolhaComputador === 'papel')
        ) {
            return 'jogador';
        }
        
        return 'computador';
    }
    
    obterMensagemVencedor(vencedor, escolhaJogador, escolhaComputador) {
        const iconeJogador = this.icones[escolhaJogador];
        const iconeComputador = this.icones[escolhaComputador];
        
        const mensagens = {
            'jogador': `🎉 Você venceu! ${iconeJogador} ${escolhaJogador} vence ${escolhaComputador} ${iconeComputador}`,
            'computador': `😢 Computador venceu! ${iconeComputador} ${escolhaComputador} vence ${escolhaJogador} ${iconeJogador}`,
            'empate': `🤝 Empate! Ambos escolheram ${escolhaJogador} ${iconeJogador}`
        };
        
        return mensagens[vencedor];
    }
    
    atualizarPontuacao(vencedor) {
        if (vencedor === 'jogador') {
            this.pontuacaoJogador++;
            this.pontuacaoJogadorElemento.textContent = this.pontuacaoJogador;
        } else if (vencedor === 'computador') {
            this.pontuacaoComputador++;
            this.pontuacaoComputadorElemento.textContent = this.pontuacaoComputador;
        }
    }
    
    atualizarInterface() {
        this.pontuacaoJogadorElemento.textContent = this.pontuacaoJogador;
        this.pontuacaoComputadorElemento.textContent = this.pontuacaoComputador;
    }
    
    jogar(escolhaJogador) {
        if (!this.opcoes.includes(escolhaJogador)) {
            console.error('Escolha inválida!');
            return;
        }
        
        const escolhaComputador = this.escolhaAleatoriaComputador();
        const vencedor = this.determinarVencedor(escolhaJogador, escolhaComputador);
        const mensagem = this.obterMensagemVencedor(vencedor, escolhaJogador, escolhaComputador);
        
        // Atualizar interface com as escolhas
        this.escolhaJogadorElemento.textContent = `${this.icones[escolhaJogador]} ${escolhaJogador}`;
        this.escolhaComputadorElemento.textContent = `${this.icones[escolhaComputador]} ${escolhaComputador}`;
        this.mensagemResultadoElemento.textContent = mensagem;
        
        // Atualizar pontuação
        this.atualizarPontuacao(vencedor);
        
        // Adicionar animação ao resultado
        this.mensagemResultadoElemento.style.animation = 'none';
        setTimeout(() => {
            this.mensagemResultadoElemento.style.animation = 'fadeIn 0.5s ease-in-out';
        }, 10);
        
        // Verificar se alguém venceu o jogo (opcional: até 5 pontos)
        this.verificarVencedorJogo();
    }
    
    verificarVencedorJogo() {
        if (this.pontuacaoJogador >= 5) {
            setTimeout(() => {
                alert('🎉 Parabéns! Você venceu o jogo! 🎉');
                this.resetarJogo();
            }, 100);
        } else if (this.pontuacaoComputador >= 5) {
            setTimeout(() => {
                alert('😢 O computador venceu o jogo! Tente novamente! 😢');
                this.resetarJogo();
            }, 100);
        }
    }
    
    resetarJogo() {
        this.pontuacaoJogador = 0;
        this.pontuacaoComputador = 0;
        this.escolhaJogadorElemento.textContent = '-';
        this.escolhaComputadorElemento.textContent = '-';
        this.mensagemResultadoElemento.textContent = 'Jogo reiniciado! Faça sua jogada!';
        this.atualizarInterface();
    }
}

// Adicionar animação CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Inicializar o jogo quando o DOM estiver completamente carregado
document.addEventListener('DOMContentLoaded', () => {
    const jogo = new JogoPedraPapelTesoura();
});