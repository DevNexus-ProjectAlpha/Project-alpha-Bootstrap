// Perguntas frequentes: monta o acordeão a partir do vetor e filtra por assunto e pela busca.
// As respostas seguem as regras do site e do ERS (planos, descontos, cancelamento etc.).

var vetCategorias = [
    {id: 'planos',      nome: 'Planos e valores',     icone: 'fa-tags'},
    {id: 'matricula',   nome: 'Matrícula e pagamento', icone: 'fa-file-signature'},
    {id: 'aulas',       nome: 'Aulas e avaliações',   icone: 'fa-dumbbell'},
    {id: 'aluno',       nome: 'Área do aluno',        icone: 'fa-user'},
    {id: 'acesso',      nome: 'Acessibilidade',       icone: 'fa-universal-access'}
];

var vetPerguntas = [
    {categoria: 'planos', pergunta: 'Quais planos a academia oferece?',
     resposta: `São quatro pacotes, todos com <strong>musculação livre</strong> e acompanhamento do instrutor:
                <ul>
                    <li><strong>Start</strong> – R$ 129,90/mês: avaliação física.</li>
                    <li><strong>Fit</strong> – R$ 159,80/mês: inclui treino personalizado.</li>
                    <li><strong>Performance</strong> – R$ 189,80/mês: avaliação e reavaliação, desconto na loja e Alpha Pass.</li>
                    <li><strong>Full</strong> – R$ 219,80/mês: tudo do Performance mais nutricionista e fisioterapeuta.</li>
                </ul>
                Veja a comparação completa em <a href="index.html#planos">Planos</a>.`},
    {categoria: 'planos', pergunta: 'Tem desconto para pagar por mais tempo?',
     resposta: `Sim. O desconto vem do período escolhido: <strong>trimestral 5%</strong>, <strong>semestral 10%</strong> e
                <strong>anual 15%</strong>. O mensal não tem desconto. Nos planos da página inicial, o botão
                <strong>Mensal / Anual</strong> mostra o valor anual já com o desconto.`},
    {categoria: 'planos', pergunta: 'O que é o Alpha Pass?',
     resposta: `É o acesso a outras unidades e academias parceiras. Já vem <strong>incluso</strong> nos pacotes Performance e Full
                e pode ser contratado nos pacotes Start e Fit por <strong>+ R$ 39,90/mês</strong>.`},
    {categoria: 'planos', pergunta: 'Como funcionam as aulas adicionais?',
     resposta: `São aulas com professor contratadas à parte, em qualquer pacote: Treinamento Funcional, Spinning e Ritmos e Dança
                (R$ 49,90), Yoga (R$ 59,90), CrossFit (R$ 79,90) e Pilates (R$ 89,90). Quanto mais aulas, maior o desconto:
                <strong>2 aulas, 10%</strong>; <strong>3 aulas, 15%</strong>; <strong>4 ou mais, 20%</strong>.`},

    {categoria: 'matricula', pergunta: 'Como faço minha matrícula?',
     resposta: `Pelo botão <a href="cadastro.html">Matricule-se</a>: preencha seus dados, escolha o pacote, as aulas adicionais,
                o Alpha Pass (se quiser) e o período. O valor total aparece na hora, antes do pagamento.
                Se você clicar em <strong>Escolher plano</strong> na página inicial, o pacote já vem selecionado.`},
    {categoria: 'matricula', pergunta: 'Quais as formas de pagamento?',
     resposta: `<strong>Pix</strong>, <strong>cartão de crédito</strong> ou <strong>pagamento na recepção</strong>.
                Neste site de demonstração do Projeto Integrador, o pagamento é simulado: nenhum valor é cobrado.`},
    {categoria: 'matricula', pergunta: 'Posso escolher quando começar?',
     resposta: `Sim. A data de início pode ser hoje ou qualquer dia nos próximos <strong>30 dias</strong>.
                A data de término é calculada a partir do início e da quantidade de meses do período.`},
    {categoria: 'matricula', pergunta: 'Como funciona o cancelamento?',
     resposta: `O cancelamento é feito na recepção.
                <ul>
                    <li><strong>Mensal:</strong> deixa de ser cobrada a mensalidade do mês seguinte.</li>
                    <li><strong>Trimestral, semestral e anual:</strong> a academia retém 30% do valor pago e devolve 70%.</li>
                </ul>
                As cobranças pendentes são canceladas e a matrícula passa para a situação cancelada.`},
    {categoria: 'matricula', pergunta: 'Como recebo a próxima cobrança?',
     resposta: `A matrícula já nasce com a primeira cobrança. Quando uma mensalidade é paga, a do mês seguinte é gerada
                automaticamente, até a data de término da matrícula.`},

    {categoria: 'aulas', pergunta: 'Como agendo a avaliação física?',
     resposta: `Na recepção ou com a equipe de instrutores. As avaliações acontecem entre <strong>06h00 e 21h00</strong>
                e podem ser reagendadas se você não puder comparecer.`},
    {categoria: 'aulas', pergunta: 'O que é medido na avaliação física?',
     resposta: `Peso, altura, <strong>IMC</strong> com a classificação (de abaixo do peso a obesidade grau III) e o percentual de gordura.
                Nos pacotes Performance e Full a reavaliação é feita a cada <strong>90 dias</strong> para acompanhar a evolução.`},
    {categoria: 'aulas', pergunta: 'Quem monta o meu treino?',
     resposta: `Os instrutores da academia, a partir do seu objetivo e da avaliação física. Conheça a
                <a href="index.html#profissionais">equipe de profissionais</a>.`},

    {categoria: 'aluno', pergunta: 'Como acesso a área do aluno?',
     resposta: `Em <a href="login.html">Entrar</a>, faça o login com o perfil <strong>Aluno</strong>. Você vai para a
                <a href="area-aluno.html">Área do aluno</a>.`},
    {categoria: 'aluno', pergunta: 'O que encontro na área do aluno?',
     resposta: `Seu <strong>treino</strong> com os exercícios (dá para marcar o que já fez), o histórico de
                <strong>avaliações físicas</strong>, a sua <strong>frequência</strong> por mês e a <strong>agenda das aulas</strong>,
                com a próxima aula em destaque. Em <strong>Meus dados</strong> ficam o cadastro e a matrícula.`},

    {categoria: 'acesso', pergunta: 'O site tem recursos de acessibilidade?',
     resposta: `Sim. O botão vermelho no canto da tela abre o <strong>widget de acessibilidade</strong>: tamanho do texto, alto contraste,
                filtros para daltonismo, fonte para dislexia e leitura em voz alta. O botão azul abre o <strong>VLibras</strong>,
                que traduz o conteúdo para Libras.`},
    {categoria: 'acesso', pergunta: 'Dá para navegar só pelo teclado?',
     resposta: `Dá. Use <kbd>Tab</kbd> para passar pelos links e botões e <kbd>Enter</kbd> para abrir. Nas perguntas desta página,
                <kbd>Enter</kbd> abre e fecha a resposta.`}
];

var categoriaAtiva = 'todas';

// tira acentos e deixa minúsculo, para a busca achar "saude" em "Saúde"
function normalizar(texto) {
    return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

// texto puro da resposta (sem as tags), usado na busca
function textoSemTags(html) {
    return html.replace(/<[^>]+>/g, ' ');
}

function montarCategorias() {
    let html = `<button type="button" class="ativo" data-cat="todas" aria-pressed="true">Todas</button>`;
    for (let c of vetCategorias)
        html += `<button type="button" data-cat="${c.id}" aria-pressed="false"><i class="fa-solid ${c.icone}"></i>${c.nome}</button>`;
    document.querySelector('#faq-categorias').innerHTML = html;
}

function montarFaq() {
    let html = '';
    for (let c of vetCategorias) {
        let perguntas = vetPerguntas.filter(p => p.categoria == c.id);
        let itens = '';
        perguntas.forEach(function (p, i) {
            let id = `${c.id}-${i}`;
            itens += `<div class="accordion-item faq-item" data-cat="${c.id}">
                        <h3 class="accordion-header">
                            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                                    data-bs-target="#resp-${id}" aria-expanded="false" aria-controls="resp-${id}">
                                ${p.pergunta}
                            </button>
                        </h3>
                        <div id="resp-${id}" class="accordion-collapse collapse">
                            <div class="accordion-body">${p.resposta}</div>
                        </div>
                      </div>`;
        });
        html += `<section class="faq-grupo" data-cat="${c.id}" aria-labelledby="grupo-${c.id}">
                    <h2 class="faq-grupo-titulo" id="grupo-${c.id}"><i class="fa-solid ${c.icone}"></i>${c.nome}</h2>
                    <div class="accordion">${itens}</div>
                 </section>`;
    }
    document.querySelector('#faq-lista').innerHTML = html;
}

// aplica o assunto escolhido e o texto da busca ao mesmo tempo
function filtrarPerguntas() {
    let busca = normalizar(document.querySelector('#busca-faq').value.trim());
    let total = 0;

    for (let grupo of document.querySelectorAll('.faq-grupo')) {
        let visiveisNoGrupo = 0;
        let itens = grupo.querySelectorAll('.faq-item');
        itens.forEach(function (item, i) {
            let p = vetPerguntas.filter(x => x.categoria == grupo.dataset.cat)[i];
            let texto = normalizar(p.pergunta + ' ' + textoSemTags(p.resposta));
            let mostra = (categoriaAtiva == 'todas' || categoriaAtiva == grupo.dataset.cat) && texto.includes(busca);
            item.classList.toggle('d-none', !mostra);
            if (mostra) visiveisNoGrupo++;
        });
        grupo.classList.toggle('d-none', visiveisNoGrupo == 0);
        total += visiveisNoGrupo;
    }
    document.querySelector('#faq-vazio').classList.toggle('d-none', total > 0);
}

function trocarCategoria(event) {
    let botao = event.target.closest('button[data-cat]');
    if (!botao) return;
    categoriaAtiva = botao.dataset.cat;
    for (let b of document.querySelectorAll('#faq-categorias button')) {
        let ativo = b == botao;
        b.classList.toggle('ativo', ativo);
        b.setAttribute('aria-pressed', ativo);
    }
    filtrarPerguntas();
}

document.addEventListener('DOMContentLoaded', function () {
    montarCategorias();
    montarFaq();
    document.querySelector('#busca-faq').addEventListener('input', filtrarPerguntas, false);
    document.querySelector('#faq-categorias').addEventListener('click', trocarCategoria, false);
}, false);
