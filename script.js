const content = {
    1: { title: "O Sorriso", text: "Tal qual o sol guia o girassol à luz e à vida, seu sorriso guia almas e as ilumina em meio ao caos que se faz fora — e dentro — de cada um. Ah... e seus penetrantes olhos de jabuticaba? Eles transparecem seus sentimentos e sua sensível e bela essência.", poem: "Girassois de Van Gogh", music: "O seu olhar é um caminho sem saída; Somos livres como girassóis de Van Gogh", img: "img/sol.jpeg" },
    2: { title: "A Essência", text: "A fã: animada, divertida, de uma intensidade que não pede licença. É quem mergulha por inteiro no que ouve, assiste e lê, vivendo cada obra como se fosse extensão de si mesma. Mais do que admirar, ela habita esse entusiasmo; ignora os julgamentos externos porque está ocupada demais sentindo. É alguém que entendeu que amar o que ama é, antes de tudo, uma forma vibrante de existir.", poem: "Answer: Love Myself", music: "Talvez abrir os olhos para o amanhã seja o meu pesadelo Mas no meio disso, eu despertei para a luz Eu sou o único que eu deveria amar neste mundo O eu brilhante, a minha alma preciosa Eu finalmente percebi isso, então eu me amo Apesar de não ser perfeito, eu sou tão belo Você me mostrou que eu tenho motivos Eu deveria amar a mim mesmo Eu respondo com toda a minha respiração, com todo o caminho que percorri O eu de ontem, o eu de hoje, o eu de amanhã (Aprendendo a amar a mim mesmo) Sem exceções, todos eles são eu", img: "img/btssimbol.jpeg" },
    3: { title: "A Jornada", text: "Em meio ao dia a dia, entre trabalhos, metas e a pressa que o mundo impõe, o seu jeito de desbravar a rotina transforma o comum em algo especial. Você possui o raro talento de encontrar pausa na correria e beleza na simplicidade, fazendo de cada pequeno momento uma celebração. É nesse seu olhar atento aos detalhes da vida que se percebe o prazer que é desfrutar de sua alegre companhia; um lembrete constante de que saber viver é, acima de tudo, saber por quem e pelo que vale a pena parar.", poem: "Solitário Surfista", music: "Eu não preciso de muito pra ser feliz Um pouco de sol, um pouco de paz, é o que eu sempre quis Eu e meu pensamento, eu e o meu momento O tempo para quando eu sinto esse vento. É o solitário surfista, que não está sozinho Porque Deus e a natureza guiam o seu caminho O prazer de estar com você mesmo é o maior prazer É saber que você se basta pra poder viver. ", img: "img/canga.jpeg" },
    4: { title: "O Brilho", text: "Dona de um brilho inigualável, que não apenas ilumina, mas seleciona quem consegue sustentar o olhar. É amada por muitos — especialmente por aqueles que possuem a sensibilidade e a inteligência para decifrá-la. Respeitada por quem reconhece a raridade de sua doce fortaleza, ela se mantém como um porto seguro de convicções. Admirada por todos que cruzam seu caminho e verdadeiramente vivenciada apenas por aqueles a quem ela, em sua sabedoria e afeto, resolve também admirar e permitir entrar.", poem: "Dona Culpa", music: "Eu sou a santa, eu sou a gata, eu sou a caça Eu sou a fêmea, a dona da casa Eu sou a regra, eu sou a exceção Eu sou a vênus, eu sou a virgem, eu sou a brasa Eu sou a rede, eu sou a asa Eu sou o sim, eu sou o não, Eu sou o dia, eu sou a noite, eu sou o susto Eu sou o reto, eu sou o justo Eu sou a lei, a solução Eu sou a farsa, eu sou a força, eu sou o vício Eu sou o fim, o edifício Onde descansa o seu coração", img: "img/gravataauau.jpeg" },
    5: { title: "A Força", text: "Mulher de presença vasta, grande em alma e forma. Sua definição vai além dos músculos; é o traço de quem é decidida e esculpe em si mesma a vontade de vencer. No templo do movimento, cada esforço e cada gota de suor moldam não apenas o corpo, mas a têmpera de quem não mede sacrifícios. Supera os desafios da vida, do corpo e do coração com uma dedicação rara: entende que a força que levanta pesos é a mesma que sustenta o afeto, e que a disciplina de moldar a própria pele é o que mantém mente e espírito em perfeita e harmônica sintonia.", poem: "Vênus", music: "Eu sou a força da natureza E eu não tenho medo de nada Eu sou a dona da minha vida Eu sou a dona da minha estrada. Corpo de Vênus, shape de deusa Foco no topo, alma de guerreira Eu sou a cura, eu sou o veneno Eu sou a dona da minha carteira. Eu sou a luz que ilumina o caminho Eu sou o brilho que ofusca o olhar Eu sou o vento que sopra o destino Eu sou o mar que te faz mergulhar.", img: "img/braço.jpeg" },
    6: { title: "A Mente", text: "Dona de uma mente brilhante, elegante, sensível e empática. No português faltam adjetivos para descrever a magnitude da sua mente, que processa o mundo com um discernimento profundo. Conversas contigo são sempre excitantes e complexas, um terreno de vasto conteúdo e riqueza onde sua voz ecoa uma sabedoria autêntica. É uma cognição que não apenas armazena conhecimento, mas o articula com maestria, tornando cada diálogo um exercício de profundidade e um reflexo da potência da sua inteligência.", poem: "Mulher Feita", music: "Ela é uma letra do Caetano com flow do Racionais / Hoje o que ela mais quer é silêncio e paz / (...) Ela é a prova que a inteligência é o que atrai / Que a sabedoria é o que te faz mais", img: "img/agua.jpeg" },
    7: {title:"O Sentimento", text:"Sua leveza de ser é encantadora; uma parceria feita de infinidades, de momentos partilhados e sentimentos reais. Você é alguém que se mostra com louvor, sem filtros. Mais do que me apresentar a cidade, com suas belas vistas e vidas, você me ensinou a graça de aproveitá-la sob a sua ótica e a alegria de encontrar, em meio ao caminho, o privilégio de te chamar de amiga.", poem:"Pura Amizade", music:"Amiga, nos vários momentos da vida é bom estar contigo / Na luz do teu brilho, na tua sombra eu me abrigo / É bela e pura amizade... Você tem sempre um jeito novo de me encantar.", img:"img/s2nit.jpeg"},
    8: {title:"A Beleza", text:"Simplesmente bela, por dentro e por fora, da cabeça aos pés. Em outra vida, seria a inspiração de Botticelli ao pintar o Nascimento de Vênus. Dona de uma elegante sensualidade, um doce charme, uma sutil sedução e um complexo Eros — uma alquimia irresistível que emana de cada gesto seu, revelando-se por inteiro no brilho do seu sorriso e na voracidade do seu ébano olhar.", poem:"Garota de Ipanema/ <br/> Coisa Linda", music:"Olha que coisa mais linda, mais cheia de graça / É ela, menina, que vem e que passa / Num doce balanço a caminho do mar; <br/> Coisa linda / Vou pra onde você está / Não demoro / Quero te encontrar.", img:"img/venus.jpeg"}
};

const canvas = document.getElementById('effectsCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let fireworkTimer = null;

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.velocity = { 
            x: (Math.random() - 0.5) * 15, 
            y: (Math.random() - 0.5) * 15 
        };
        this.alpha = 1;
        this.friction = 0.97;
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
    }
    update() {
        this.velocity.x *= this.friction;
        this.velocity.y *= this.friction;
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.alpha -= 0.01;
    }
}

function createFirework() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.6;
    const colors = ['#d4af37', '#faf9f6', '#ffffff'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 150; i++) {
        particles.push(new Particle(x, y, color));
    }
}

function handleFireworks() {
    const scrollPos = window.scrollY;
    if (scrollPos < 200) {
        if (!fireworkTimer) {
            fireworkTimer = setInterval(createFirework, 600);
        }
    } else {
        clearInterval(fireworkTimer);
        fireworkTimer = null;
    }
}

window.addEventListener('scroll', handleFireworks);
handleFireworks();

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
        if (p.alpha > 0) {
            p.update();
            p.draw();
        } else {
            particles.splice(i, 1);
        }
    });
    requestAnimationFrame(animate);
}

function openPage(id) {
    const data = content[id];
    const overlay = document.getElementById('detail-overlay');
    const body = document.getElementById('overlay-body');

    body.innerHTML = `
        <h1 style="font-size: 7rem; color: var(--dourado); font-weight: 300;">${data.title}</h1>
        <img src="${data.img}" style="width: 100%; border: 1px solid var(--dourado); margin: 40px 0;">
        <p style="font-size: 1.2rem; line-height: 1.8;">${data.text}</p>
        <hr style="margin: 40px 0; border: 0.5px solid var(--dourado); opacity: 0.3;">
        <p style="font-style: italic; color: var(--dourado); font-size: 1.5rem;">${data.poem}</p>
        <p style="margin-top: 30px;"><strong>🎵 ${data.music}</strong></p>
        <button onclick="closePage()" style="margin-top: 50px; padding: 15px 40px; background: var(--dourado); color: var(--azul-royal); border: none; font-weight: bold; cursor: pointer;">VOLTAR</button>
    `;

    overlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closePage() {
    document.getElementById('detail-overlay').style.display = 'none';
    document.body.style.overflow = 'auto';
}

animate();

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    
    setTimeout(() => {
        loader.classList.add('loader-hidden');
        
        for(let i = 0; i < 3; i++) {
            setTimeout(createFirework, i * 300);
        }
    }, 1500);
});
