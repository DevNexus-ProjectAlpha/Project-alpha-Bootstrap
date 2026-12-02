// Área do aluno: mostra ao aluno o que o sistema desktop registra sobre ele
// (treinos, avaliações físicas, chamada e agenda dos profissionais).
// Protótipo sem backend: os dados ficam nos vetores abaixo, no mesmo formato das structs do desktop.

var aluno = {
    nome: 'Luiggi de Aguiar Bezerra',
    matricula: 'PA-2026-0482',
    plano: 'Performance',
    periodo: 'Anual',
    dataInicio: '2026-03-02',
    dataTermino: '2027-03-01',
    situacao: 1   // 1 = ativa, 2 = cancelada (igual ao desktop)
};

var vetProfissionais = [
    {codigo: 1, nome: 'Ana Silva',    funcao: 'Personal trainer'},
    {codigo: 2, nome: 'Diego Rocha',  funcao: 'Cardio e performance'},
    {codigo: 3, nome: 'Elaine Souza', funcao: 'Bem-estar e yoga'}
];

var vetAtividades = [
    {codigo: 1, nome: 'Yoga'},
    {codigo: 2, nome: 'Spinning'}
];

// struct Treino: nome, objetivo, até 10 exercícios, profissional e data de criação
var vetTreinos = [
    {codigo: 1, nome: 'Treino A', foco: 'Peito e tríceps', objetivo: 'Hipertrofia de membros superiores', codProfissional: 1, dataCriacao: '2026-11-03',
     exercicios: ['Supino reto – 4x10', 'Supino inclinado com halteres – 3x12', 'Crucifixo na máquina – 3x12', 'Crossover – 3x15', 'Tríceps na polia – 4x12', 'Tríceps francês – 3x10', 'Prancha – 3x40s']},
    {codigo: 2, nome: 'Treino B', foco: 'Costas e bíceps', objetivo: 'Hipertrofia de costas e braços', codProfissional: 1, dataCriacao: '2026-11-03',
     exercicios: ['Puxada frontal – 4x10', 'Remada curvada – 4x10', 'Remada baixa – 3x12', 'Pulldown – 3x12', 'Rosca direta – 3x12', 'Rosca martelo – 3x12', 'Abdominal infra – 3x15']},
    {codigo: 3, nome: 'Treino C', foco: 'Pernas', objetivo: 'Força e hipertrofia de membros inferiores', codProfissional: 1, dataCriacao: '2026-11-03',
     exercicios: ['Agachamento livre – 4x10', 'Leg press 45° – 4x12', 'Cadeira extensora – 3x15', 'Mesa flexora – 3x12', 'Stiff – 3x10', 'Panturrilha em pé – 4x15', 'Abdominal supra – 3x20']}
];

// qual treino fazer em cada dia (1 = segunda ... 7 = domingo, igual ao desktop); 0 = descanso
var TREINO_DO_DIA = {1: 1, 2: 2, 3: 3, 4: 1, 5: 2, 6: 3, 7: 0};

// struct Avaliacao: data, profissional, peso, altura, % de gordura e observações (o IMC é calculado)
var vetAvaliacoes = [
    {codigo: 1, data: '2026-03-10', codProfissional: 1, peso: 74.2, altura: 1.78, percGordura: 19.5, observacoes: 'Avaliação inicial. Objetivo: ganho de massa.'},
    {codigo: 2, data: '2026-06-08', codProfissional: 1, peso: 75.6, altura: 1.78, percGordura: 17.8, observacoes: 'Aumento de carga no treino de pernas.'},
    {codigo: 3, data: '2026-09-01', codProfissional: 1, peso: 77.1, altura: 1.78, percGordura: 16.4, observacoes: 'Boa evolução de massa magra.'}
];
var DIAS_REAVALIACAO = 90;   // pacotes Performance e Full

// mesmas faixas usadas no dashboard e na classificação da V3.5 do desktop
var FAIXAS_IMC = [
    {ate: 18.5,     texto: 'Abaixo do peso',     cor: '#3b82f6'},
    {ate: 25,       texto: 'Peso normal',        cor: '#16a34a'},
    {ate: 30,       texto: 'Sobrepeso',          cor: '#ca8a04'},
    {ate: 35,       texto: 'Obesidade grau I',   cor: '#ea580c'},
    {ate: 40,       texto: 'Obesidade grau II',  cor: '#dc2626'},
    {ate: Infinity, texto: 'Obesidade grau III', cor: '#991b1b'}
];

// struct Agenda: profissional, atividade, dia da semana e horário (aulas adicionais do aluno: Yoga e Spinning)
var vetAgenda = [
    {codigo: 1, codProfissional: 2, codAtividade: 2, diaSemana: 1, horaInicio: '18:00', horaFim: '18:50'},
    {codigo: 2, codProfissional: 3, codAtividade: 1, diaSemana: 2, horaInicio: '19:00', horaFim: '20:00'},
    {codigo: 3, codProfissional: 2, codAtividade: 2, diaSemana: 3, horaInicio: '18:00', horaFim: '18:50'},
    {codigo: 4, codProfissional: 3, codAtividade: 1, diaSemana: 4, horaInicio: '19:00', horaFim: '20:00'}
];

// struct Presenca: data, atividade e presente (1) ou falta (0), lançados na chamada do desktop
var vetPresencas = [
    {data: '2026-10-01', codAtividade: 1, presente: 1},
    {data: '2026-10-05', codAtividade: 2, presente: 1},
    {data: '2026-10-06', codAtividade: 1, presente: 1},
    {data: '2026-10-07', codAtividade: 2, presente: 1},
    {data: '2026-10-08', codAtividade: 1, presente: 0},
    {data: '2026-10-13', codAtividade: 1, presente: 1},
    {data: '2026-10-14', codAtividade: 2, presente: 1},
    {data: '2026-10-15', codAtividade: 1, presente: 1},
    {data: '2026-10-19', codAtividade: 2, presente: 1},
    {data: '2026-10-20', codAtividade: 1, presente: 1},
    {data: '2026-10-21', codAtividade: 2, presente: 0},
    {data: '2026-10-22', codAtividade: 1, presente: 1},
    {data: '2026-10-26', codAtividade: 2, presente: 1},
    {data: '2026-10-27', codAtividade: 1, presente: 1},
    {data: '2026-10-28', codAtividade: 2, presente: 1},
    {data: '2026-10-29', codAtividade: 1, presente: 1},
    {data: '2026-11-03', codAtividade: 1, presente: 1},
    {data: '2026-11-04', codAtividade: 2, presente: 1},
    {data: '2026-11-05', codAtividade: 1, presente: 1},
    {data: '2026-11-09', codAtividade: 2, presente: 1},
    {data: '2026-11-10', codAtividade: 1, presente: 1},
    {data: '2026-11-11', codAtividade: 2, presente: 1},
    {data: '2026-11-12', codAtividade: 1, presente: 0},
    {data: '2026-11-16', codAtividade: 2, presente: 1},
    {data: '2026-11-17', codAtividade: 1, presente: 1},
    {data: '2026-11-18', codAtividade: 2, presente: 1},
    {data: '2026-11-19', codAtividade: 1, presente: 1},
    {data: '2026-11-23', codAtividade: 2, presente: 0},
    {data: '2026-11-24', codAtividade: 1, presente: 1},
    {data: '2026-11-25', codAtividade: 2, presente: 1},
    {data: '2026-11-26', codAtividade: 1, presente: 1}
];

var DIAS_SEMANA = ['', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
var MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

var treinoSelecionado = 1;
var exerciciosFeitos = {};   // {codigoTreino: [true, false, ...]}


// '2026-09-01' -> '01/09/2026'
function formatarData(dataISO) {
    let partes = dataISO.split('-');
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

// cria a data sem fuso (evita o dia "voltar" um dia)
function criarData(dataISO) {
    let partes = dataISO.split('-');
    return new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2]));
}

// dia da semana no padrão do desktop: 1 = segunda ... 7 = domingo
function diaSemanaDesktop(data) {
    return data.getDay() == 0 ? 7 : data.getDay();
}

function formatarNumero(valor, casas) {
    return valor.toLocaleString('pt-BR', {minimumFractionDigits: casas, maximumFractionDigits: casas});
}

function buscarProfissional(codigo) {
    return vetProfissionais.find(p => p.codigo == codigo);
}

function buscarAtividade(codigo) {
    return vetAtividades.find(a => a.codigo == codigo);
}

function calcularIMC(av) {
    return av.peso / (av.altura * av.altura);
}

function classificarIMC(imc) {
    return FAIXAS_IMC.find(f => imc < f.ate);
}

function badgeIMC(imc) {
    let faixa = classificarIMC(imc);
    return `<span class="area-badge" style="background:${faixa.cor}">${faixa.texto}</span>`;
}

// diferença em relação à avaliação anterior (ex.: +1,5 kg)
function variacao(atual, anterior, casas, unidade) {
    if (anterior == null)
        return '';
    let dif = atual - anterior;
    if (Math.abs(dif) < 0.05)
        return '';
    let classe = dif < 0 ? 'desceu' : 'subiu';
    let sinal = dif > 0 ? '+' : '';
    return `<span class="area-variacao ${classe}">${sinal}${formatarNumero(dif, casas)}${unidade}</span>`;
}

// próxima aula a partir de agora, olhando os próximos 7 dias
function proximaAula() {
    let agora = new Date();
    for (let i = 0; i < 8; i++) {
        let dia = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + i);
        let aulasDoDia = vetAgenda
            .filter(a => a.diaSemana == diaSemanaDesktop(dia))
            .sort((a, b) => a.horaInicio.localeCompare(b.horaInicio));
        for (let aula of aulasDoDia) {
            let partes = aula.horaInicio.split(':');
            let inicio = new Date(dia.getFullYear(), dia.getMonth(), dia.getDate(), Number(partes[0]), Number(partes[1]));
            if (inicio > agora)
                return {aula: aula, data: dia, diasAte: i};
        }
    }
    return null;
}

function textoQuando(prox) {
    if (prox.diasAte == 0)
        return 'Hoje';
    if (prox.diasAte == 1)
        return 'Amanhã';
    return DIAS_SEMANA[diaSemanaDesktop(prox.data)];
}

function presencasDoMes(chaveMes) {
    return vetPresencas.filter(p => p.data.substring(0, 7) == chaveMes);
}

function percentualFrequencia(lista) {
    if (lista.length == 0)
        return 0;
    let presentes = lista.filter(p => p.presente == 1).length;
    return Math.round(presentes * 100 / lista.length);
}

// mês mais recente que tem chamada registrada ('2026-11')
function ultimoMesComPresenca() {
    return vetPresencas.map(p => p.data.substring(0, 7)).sort().pop();
}

function nomeMes(chaveMes) {
    let partes = chaveMes.split('-');
    return `${MESES[Number(partes[1]) - 1]} de ${partes[0]}`;
}


// ---------- topo e resumo ----------

function montarTopo() {
    document.querySelector('#nome-aluno').textContent = aluno.nome.split(' ')[0];
    let situacao = aluno.situacao == 1
        ? '<span class="area-chip ativa"><i class="fa-solid fa-circle-check"></i>Matrícula ativa</span>'
        : '<span class="area-chip">Matrícula cancelada</span>';
    document.querySelector('#chips-matricula').innerHTML = `
        <span class="area-chip"><i class="fa-solid fa-hashtag"></i>${aluno.matricula}</span>
        <span class="area-chip">Plano ${aluno.plano}</span>
        <span class="area-chip">${aluno.periodo}: ${formatarData(aluno.dataInicio)} a ${formatarData(aluno.dataTermino)}</span>
        ${situacao}`;
}

function montarResumo() {
    let hoje = diaSemanaDesktop(new Date());
    let codTreinoHoje = TREINO_DO_DIA[hoje];
    let treinoHoje = vetTreinos.find(t => t.codigo == codTreinoHoje);

    let ultima = vetAvaliacoes[vetAvaliacoes.length - 1];
    let imc = calcularIMC(ultima);

    let mes = ultimoMesComPresenca();
    let freq = percentualFrequencia(presencasDoMes(mes));

    let prox = proximaAula();
    let textoProx = '—';
    let detalheProx = 'Sem aulas na agenda';
    if (prox) {
        textoProx = `${textoQuando(prox)}, ${prox.aula.horaInicio}`;
        detalheProx = buscarAtividade(prox.aula.codAtividade).nome;
    }

    document.querySelector('#area-resumo').innerHTML = `
        <div class="area-resumo-item">
            <span><i class="fa-solid fa-dumbbell"></i>Treino de hoje</span>
            <strong>${treinoHoje ? treinoHoje.nome : 'Descanso'}</strong>
            <small>${treinoHoje ? treinoHoje.foco : 'Aproveite para recuperar'}</small>
        </div>
        <div class="area-resumo-item">
            <span><i class="fa-solid fa-weight-scale"></i>IMC atual</span>
            <strong>${formatarNumero(imc, 1)}</strong>
            <small>${classificarIMC(imc).texto}</small>
        </div>
        <div class="area-resumo-item">
            <span><i class="fa-solid fa-calendar-check"></i>Frequência</span>
            <strong>${freq}%</strong>
            <small>${nomeMes(mes)}</small>
        </div>
        <div class="area-resumo-item">
            <span><i class="fa-solid fa-clock"></i>Próxima aula</span>
            <strong>${textoProx}</strong>
            <small>${detalheProx}</small>
        </div>`;

    // já abre no treino do dia
    if (treinoHoje)
        treinoSelecionado = treinoHoje.codigo;
}


// ---------- meu treino ----------

function montarSeletorTreino() {
    let html = '';
    for (let t of vetTreinos) {
        let ativo = t.codigo == treinoSelecionado;
        html += `<button type="button" class="${ativo ? 'ativo' : ''}" data-id="${t.codigo}" aria-pressed="${ativo}">
                    ${t.nome}<small>${t.foco}</small>
                 </button>`;
    }
    document.querySelector('#seletor-treino').innerHTML = html;
}

function montarTreino() {
    let treino = vetTreinos.find(t => t.codigo == treinoSelecionado);
    let profissional = buscarProfissional(treino.codProfissional);
    if (!exerciciosFeitos[treino.codigo])
        exerciciosFeitos[treino.codigo] = treino.exercicios.map(() => false);
    let feitos = exerciciosFeitos[treino.codigo];

    let itens = '';
    treino.exercicios.forEach(function (ex, i) {
        itens += `<li>
                    <label class="${feitos[i] ? 'feito' : ''}">
                        <input type="checkbox" data-indice="${i}" ${feitos[i] ? 'checked' : ''}>
                        <span class="ordem">${i + 1}</span>
                        <span class="nome">${ex}</span>
                    </label>
                  </li>`;
    });

    document.querySelector('#card-treino').innerHTML = `
        <h2 class="area-card-titulo"><i class="fa-solid fa-dumbbell"></i>${treino.nome} – ${treino.foco}</h2>
        <div class="area-meta">
            <span><i class="fa-solid fa-bullseye"></i>${treino.objetivo}</span>
            <span><i class="fa-solid fa-user"></i>${profissional.nome}</span>
            <span><i class="fa-regular fa-calendar"></i>Montado em ${formatarData(treino.dataCriacao)}</span>
        </div>
        <ul class="area-exercicios">${itens}</ul>`;

    atualizarProgresso();
}

function atualizarProgresso() {
    let feitos = exerciciosFeitos[treinoSelecionado];
    let qtd = feitos.filter(f => f).length;
    let pct = Math.round(qtd * 100 / feitos.length);

    document.querySelector('#feitos').textContent = qtd;
    document.querySelector('#total-exercicios').textContent = feitos.length;
    document.querySelector('#barra-progresso-valor').style.width = `${pct}%`;
    document.querySelector('#barra-progresso').setAttribute('aria-valuenow', pct);

    let msg = 'Marque os exercícios conforme for fazendo.';
    if (qtd == feitos.length)
        msg = 'Treino concluído! Bom descanso.';
    else if (qtd > 0)
        msg = `Faltam ${feitos.length - qtd} exercício(s).`;
    document.querySelector('#msg-progresso').textContent = msg;
}

function trocarTreino(event) {
    let botao = event.target.closest('button[data-id]');
    if (!botao)
        return;
    treinoSelecionado = Number(botao.dataset.id);
    montarSeletorTreino();
    montarTreino();
}

function marcarExercicio(event) {
    if (event.target.type != 'checkbox')
        return;
    let i = Number(event.target.dataset.indice);
    exerciciosFeitos[treinoSelecionado][i] = event.target.checked;
    event.target.closest('label').classList.toggle('feito', event.target.checked);
    atualizarProgresso();
}

function recomecarTreino() {
    exerciciosFeitos[treinoSelecionado] = exerciciosFeitos[treinoSelecionado].map(() => false);
    montarTreino();
}


// ---------- avaliações físicas ----------

// posição (%) de um IMC na barra colorida, que vai de IMC 15 a 42
function posicaoNaEscala(imc) {
    return Math.min(100, Math.max(0, (imc - 15) * 100 / (42 - 15)));
}

// números das faixas posicionados no mesmo ponto em que a cor muda
function rotulosEscala() {
    let html = '';
    for (let f of FAIXAS_IMC) {
        if (f.ate == Infinity)
            continue;
        html += `<span style="left:${posicaoNaEscala(f.ate)}%">${formatarNumero(f.ate, f.ate % 1 == 0 ? 0 : 1)}</span>`;
    }
    return html;
}

function montarUltimaAvaliacao() {
    let ultima = vetAvaliacoes[vetAvaliacoes.length - 1];
    let anterior = vetAvaliacoes.length > 1 ? vetAvaliacoes[vetAvaliacoes.length - 2] : null;
    let imc = calcularIMC(ultima);

    let posicao = posicaoNaEscala(imc);

    let proxima = criarData(ultima.data);
    proxima.setDate(proxima.getDate() + DIAS_REAVALIACAO);
    let hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    let dias = Math.round((proxima - hoje) / 86400000);
    let textoDias = dias > 0 ? `faltam ${dias} dia(s)` : (dias == 0 ? 'é hoje' : 'agende com a recepção');
    let proximaISO = `${proxima.getFullYear()}-${String(proxima.getMonth() + 1).padStart(2, '0')}-${String(proxima.getDate()).padStart(2, '0')}`;

    document.querySelector('#card-ultima-avaliacao').innerHTML = `
        <h2 class="area-card-titulo"><i class="fa-solid fa-weight-scale"></i>Última avaliação</h2>
        <div class="area-meta">
            <span><i class="fa-regular fa-calendar"></i>${formatarData(ultima.data)}</span>
            <span><i class="fa-solid fa-user"></i>${buscarProfissional(ultima.codProfissional).nome}</span>
        </div>
        <div class="area-medidas">
            <div class="area-medida"><span>Peso</span><strong>${formatarNumero(ultima.peso, 1)} kg</strong>${variacao(ultima.peso, anterior ? anterior.peso : null, 1, ' kg')}</div>
            <div class="area-medida"><span>Altura</span><strong>${formatarNumero(ultima.altura, 2)} m</strong></div>
            <div class="area-medida"><span>IMC</span><strong>${formatarNumero(imc, 1)}</strong>${variacao(imc, anterior ? calcularIMC(anterior) : null, 1, '')}</div>
            <div class="area-medida"><span>% de gordura</span><strong>${formatarNumero(ultima.percGordura, 1)}%</strong>${variacao(ultima.percGordura, anterior ? anterior.percGordura : null, 1, '%')}</div>
        </div>
        ${badgeIMC(imc)}
        <div class="area-imc-escala" aria-hidden="true"><span class="area-imc-marcador" style="left:${posicao}%"></span></div>
        <div class="area-imc-rotulos" aria-hidden="true">${rotulosEscala()}</div>
        <p class="area-texto-suave mt-3 mb-0">${ultima.observacoes}</p>
        <div class="area-proxima-reavaliacao"><i class="fa-solid fa-rotate"></i>Próxima reavaliação: <strong>${formatarData(proximaISO)}</strong> (${textoDias})</div>`;
}

function montarHistoricoAvaliacoes() {
    let linhas = '';
    // mais recente primeiro
    for (let i = vetAvaliacoes.length - 1; i >= 0; i--) {
        let av = vetAvaliacoes[i];
        let anterior = i > 0 ? vetAvaliacoes[i - 1] : null;
        let imc = calcularIMC(av);
        linhas += `<tr>
                     <td>${formatarData(av.data)}</td>
                     <td>${formatarNumero(av.peso, 1)} kg${variacao(av.peso, anterior ? anterior.peso : null, 1, '')}</td>
                     <td>${formatarNumero(imc, 1)}</td>
                     <td>${badgeIMC(imc)}</td>
                     <td>${formatarNumero(av.percGordura, 1)}%${variacao(av.percGordura, anterior ? anterior.percGordura : null, 1, '')}</td>
                     <td>${buscarProfissional(av.codProfissional).nome}</td>
                   </tr>`;
    }
    document.querySelector('#tabela-avaliacoes').innerHTML = linhas;
}


// ---------- frequência ----------

function montarSelectMeses() {
    let meses = [...new Set(vetPresencas.map(p => p.data.substring(0, 7)))].sort().reverse();
    let html = '';
    for (let m of meses)
        html += `<option value="${m}">${nomeMes(m)}</option>`;
    document.querySelector('#mes-frequencia').innerHTML = html;
}

function montarFrequencia() {
    let mes = document.querySelector('#mes-frequencia').value;
    let lista = presencasDoMes(mes).sort((a, b) => b.data.localeCompare(a.data));
    let presentes = lista.filter(p => p.presente == 1).length;

    document.querySelector('#numeros-frequencia').innerHTML = `
        <div class="area-resumo-item"><span><i class="fa-solid fa-check"></i>Presenças</span><strong>${presentes}</strong></div>
        <div class="area-resumo-item"><span><i class="fa-solid fa-xmark"></i>Faltas</span><strong>${lista.length - presentes}</strong></div>
        <div class="area-resumo-item"><span><i class="fa-solid fa-percent"></i>Frequência</span><strong>${percentualFrequencia(lista)}%</strong></div>`;

    let linhas = '';
    for (let p of lista) {
        let situacao = p.presente == 1
            ? '<span class="area-badge area-presente">Presente</span>'
            : '<span class="area-badge area-falta">Falta</span>';
        linhas += `<tr>
                     <td>${formatarData(p.data)}</td>
                     <td>${DIAS_SEMANA[diaSemanaDesktop(criarData(p.data))]}</td>
                     <td>${buscarAtividade(p.codAtividade).nome}</td>
                     <td>${situacao}</td>
                   </tr>`;
    }
    if (lista.length == 0)
        linhas = '<tr><td colspan="4" class="text-center">Nenhuma chamada neste mês.</td></tr>';
    document.querySelector('#tabela-frequencia').innerHTML = linhas;
}


// ---------- agenda ----------

function montarAgenda() {
    let prox = proximaAula();
    if (prox) {
        let aula = prox.aula;
        document.querySelector('#card-proxima-aula').innerHTML = `
            <div class="icone"><i class="fa-solid fa-bell"></i></div>
            <div>
                <span class="area-texto-suave">Próxima aula</span>
                <strong>${buscarAtividade(aula.codAtividade).nome} – ${textoQuando(prox)}, ${aula.horaInicio}</strong>
                <span class="area-texto-suave">${formatarData(`${prox.data.getFullYear()}-${String(prox.data.getMonth() + 1).padStart(2, '0')}-${String(prox.data.getDate()).padStart(2, '0')}`)} · até ${aula.horaFim} · com ${buscarProfissional(aula.codProfissional).nome}</span>
            </div>`;
    }

    let hoje = diaSemanaDesktop(new Date());
    let html = '';
    for (let dia = 1; dia <= 7; dia++) {
        let aulas = vetAgenda
            .filter(a => a.diaSemana == dia)
            .sort((a, b) => a.horaInicio.localeCompare(b.horaInicio));
        let conteudo = '';
        for (let a of aulas)
            conteudo += `<div class="area-aula">
                            <b>${buscarAtividade(a.codAtividade).nome}</b>
                            ${a.horaInicio} – ${a.horaFim}<br>
                            <span>${buscarProfissional(a.codProfissional).nome}</span>
                         </div>`;
        if (conteudo == '')
            conteudo = '<span class="vazio">Sem aulas</span>';
        html += `<div class="area-dia ${dia == hoje ? 'hoje' : ''}">
                    <h3>${DIAS_SEMANA[dia]}${dia == hoje ? '<small>hoje</small>' : ''}</h3>
                    ${conteudo}
                 </div>`;
    }
    document.querySelector('#grade-semana').innerHTML = html;
}


document.addEventListener('DOMContentLoaded', function () {
    montarTopo();
    montarResumo();
    montarSeletorTreino();
    montarTreino();
    montarUltimaAvaliacao();
    montarHistoricoAvaliacoes();
    montarSelectMeses();
    montarFrequencia();
    montarAgenda();

    document.querySelector('#seletor-treino').addEventListener('click', trocarTreino, false);
    document.querySelector('#card-treino').addEventListener('change', marcarExercicio, false);
    document.querySelector('#btn-limpar-treino').addEventListener('click', recomecarTreino, false);
    document.querySelector('#mes-frequencia').addEventListener('change', montarFrequencia, false);
}, false);
