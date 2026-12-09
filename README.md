# 🏋️ Project Alpha - Website

[![Vercel Deployment](https://img.shields.io/badge/deployment-vercel-informational?style=flat-square&logo=vercel&logoColor=white)](https://www.projectalpha.com.br/)
[![HTML5](https://img.shields.io/badge/HTML5-E34C26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=flat-square&logo=bootstrap&logoColor=white)](https://getbootstrap.com)
[![Font Awesome](https://img.shields.io/badge/Font_Awesome-528DD7?style=flat-square&logo=fontawesome&logoColor=white)](https://fontawesome.com)

<p align="center">
  <a href="https://www.projectalpha.com.br/">
    <img src="Project%20Alpha%20-%20Website%20Source/assets/images/Logo-nav.png" alt="Project Alpha" width="271">
  </a>
</p>

> Uma plataforma digital moderna e responsiva para uma academia localizada em Presidente Prudente – SP, com matrícula online, gestão de avaliações físicas e recursos de acessibilidade.

**Acesse o site:** [https://www.projectalpha.com.br/](https://www.projectalpha.com.br/)

---

## 📋 Sobre a Project Alpha

### 🏢 A Empresa

A **Project Alpha** é uma academia de musculação localizada em **Presidente Prudente – SP**, criada com o propósito de promover saúde, qualidade de vida e bem-estar por meio da atividade física. Com uma estrutura moderna e uma loja especializada em suplementos e produtos naturais, a academia busca oferecer aos seus alunos uma experiência completa, integrando musculação, suplementação e tecnologia.

#### 🎯 Missão, Visão e Valores

| Aspecto | Descrição |
|--------|-----------|
| **Missão** | Transformar vidas por meio da saúde e do condicionamento físico |
| **Visão** | Ser referência regional em inovação, suplementação e performance |
| **Valores** | Comprometimento, Qualidade, Eficiência, Inovação e Ética |

### 🔍 Contexto de Desenvolvimento

O desenvolvimento deste projeto teve início com uma **pesquisa de campo**, incluindo:
- Visita técnica à academia Life Fit Pirapozinho
- Entrevista detalhada com o gestor do estabelecimento
- Análise das condições ergonômicas e da infraestrutura
- Identificação dos principais processos operacionais
- Relatório de ergonomia com recomendações de segurança e acessibilidade

### 📊 Análise de Mercado

O mercado de academias em Presidente Prudente e região apresenta:
- ✅ **Crescimento acelerado** — impulsionado pela maior conscientização sobre saúde
- ⚠️ **Alta concorrência** — necessidade contínua de inovação e diferenciação
- 🎯 **Desafios operacionais** — retenção de alunos e gestão eficiente de processos

### 💼 Soluções Desenvolvidas

A **DevNexus** (consultoria parceira) desenvolveu um conjunto de soluções:
- 🌐 **Website Institucional** (este projeto)
- 💻 **Sistema Desktop** — gestão interna da academia, em linguagem C com arquivos binários · [Repositório no GitHub](https://github.com/DevNexus-ProjectAlpha/Project-alpha-Sistema-Desktop)
- 🎨 **Identidade Visual** — branding completo
- ♿ **Diretrizes de Acessibilidade e Ergonomia**
- 📋 **Business Model Canvas** — estratégia de negócio
- 📄 **Especificação de Requisitos de Software (ERS)**

### 🎓 Propósito Acadêmico

Projeto desenvolvido na disciplina **Projeto Integrador de Disciplinas II**, do curso de **Análise e Desenvolvimento de Sistemas** da **Unoeste** (2026), contemplando:
- ✅ **Design Responsivo** — celular, tablet e computador
- ✅ **Ergonomia e Acessibilidade Web** — boas práticas da WCAG
- ✅ **Experiência do Usuário (UX)** — interface intuitiva
- ✅ **Formulários com validação em JavaScript e DOM** — máscaras e mensagens de erro do Bootstrap
- ✅ **HTML5 Semântico** — estrutura correta e acessível

> **Protótipo de alta fidelidade:** não há backend. Os dados ficam em vetores de objetos JavaScript e voltam ao estado inicial quando a página é recarregada. O pagamento é simulado.

## ✨ Funcionalidades Principais

### 🌐 Página Inicial
- Hero section, apresentação da academia, história, ergonomia e acessibilidade
- Modalidades e equipe de profissionais
- **Planos Start, Fit, Performance e Full** com benefícios, botão **Mensal / Anual** (mostra o valor anual com 15% de desconto), **aulas adicionais** com desconto por quantidade e **Alpha Pass**
- **Galeria de fotos** com "ver mais" e ampliação em modal
- Botão "Escolher plano" que leva ao cadastro com o pacote já selecionado

### 📝 Cadastro e Matrícula
- Formulário completo com **máscaras** (CPF, telefone, CEP, altura) e **validações** com o *Invalid Input* do Bootstrap, sem `alert()`
- Preenchimento automático do endereço pelo **ViaCEP**
- Escolha de pacote, aulas adicionais, Alpha Pass e período (mensal, trimestral, semestral ou anual), com resumo do valor total
- **Pagamento simulado** por Pix, cartão de crédito ou na recepção, e tela de matrícula concluída
- **Cartão de demonstração:** o campo já vem com o cartão de teste `4111 1111 1111 1111`; o site só aceita os cartões de teste (`4111 1111 1111 1111` e `5555 5555 5555 4444`), sem receber dados reais, e mantém a validação do dígito verificador (algoritmo de Luhn)

### 👤 Entrar, Área do Aluno e Dados do Aluno
- **Login** em painel dividido, com escolha do perfil (Aluno, Personal Trainer ou Administrador) e validação dos campos
- **Esqueci minha senha:** modal com validação do e-mail e confirmação de envio simulada
- Página com os dados de cadastro e da matrícula
- **Área do aluno** com os dados que o sistema desktop registra: treinos montados pelo instrutor (com progresso do dia), avaliações físicas com IMC e classificação, frequência por mês e agenda das aulas com a próxima aula

### 📊 Dashboard de Avaliações Físicas
- Tabela dinâmica com adicionar, excluir, excluir selecionados, busca, ordenação e paginação
- Contadores, histórico de alterações e tema claro/escuro
- Fluxo completo: **agendar → confirmar → realizar avaliação (IMC) → relatório para impressão**
- Reagendamento e validações de data, horário e conflito de agenda

### ❓ Dúvidas Frequentes e Mapa do Site
- Página de **dúvidas frequentes** com busca e filtro por assunto (planos, matrícula e pagamento, aulas, área do aluno e acessibilidade)
- **Mapa do site** com todas as páginas e seções e o caminho até cada uma

### ♿ Acessibilidade
- **Widget de acessibilidade** em todas as páginas ([sinanisler/accessibility-widget](https://github.com/sinanisler/accessibility-widget)): tamanho do texto, alto contraste, filtros para daltonismo, fonte para dislexia, cursor maior, leitura em voz alta e mais
- **Widget VLibras** — tradução para LIBRAS
- **Navegação por teclado** e atributos **ARIA** em botões e elementos interativos

### 📱 Design Responsivo
- Adaptação para todos os tamanhos de tela, sem rolagem lateral no celular
- Menu do celular com submenu "Sobre", fechamento pela tecla Esc e ao escolher um link
- Tabelas com rolagem lateral no tablet e layout em cards no celular

### 🔒 Segurança
- **Cabeçalhos HTTP** no `vercel.json`: Content-Security-Policy, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy e Cross-Origin-Opener-Policy
- **SRI** (`integrity`) nas bibliotecas carregadas por CDN (Bootstrap, jQuery e AdminLTE)
- Textos digitados pelo usuário exibidos com `textContent`, nunca como HTML
- Pagamento só com cartões de teste: o site não recebe dados de cartão reais

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Descrição |
|-----------|-----------|
| **HTML5** | Estrutura semântica |
| **CSS3** | Estilos e responsividade |
| **JavaScript** | Interatividade, validações e regras de negócio |
| **Bootstrap 5.3** | Layout, componentes e validação de formulários |
| **Template FitCore** | Base visual do site ([TemplateMonster](https://www.templatemonster.com/pt-br/templates-de-site/504542.html)) |
| **AdminLTE 4** | Tema da página de cadastro |
| **jQuery 3.7, Owl Carousel e VenoBox** | Interações da página inicial |
| **Font Awesome 6** | Ícones |
| **ViaCEP** | Busca de endereço pelo CEP |
| **VLibras** | Tradução para LIBRAS |
| **Vercel** | Hospedagem e deployment |

## 📁 Estrutura do Projeto

```
Project-alpha-Bootstrap/
│
├── README.md                         # Documentação do projeto
├── vercel.json                       # Cabeçalhos de segurança (cópia para Root Directory na raiz)
├── 📁 documentation/                 # Documentação do template
├── 📁 docs/atualizacoes/             # Imagens das atualizações (antes e depois)
│
└── 📁 Project Alpha - Website Source/
    ├── vercel.json                   # Cabeçalhos de segurança do site (CSP, HSTS...)
    ├── index.html                    # Página inicial
    ├── cadastro.html                 # Cadastro e matrícula
    ├── login.html                    # Login do aluno
    ├── area-aluno.html               # Área do aluno (treino, avaliações, frequência e agenda)
    ├── aluno.html                    # Dados do aluno
    ├── dashboard.html                # Dashboard de avaliações físicas
    ├── faq.html                      # Dúvidas frequentes e mapa do site
    │
    └── 📁 assets/
        ├── 📁 css/                   # custom-home.css = identidade visual; login.css = página de login
        ├── 📁 images/                # Logo, galeria, equipe e imagens do site
        └── 📁 js/
            ├── script.js             # Interações da página inicial
            ├── dashboard.js          # Lógica do dashboard
            ├── planos.js             # Botão Mensal / Anual dos planos
            ├── area-aluno.js         # Área do aluno
            ├── faq.js                # Dúvidas frequentes (busca e filtro)
            ├── matricula.js          # Planos, valores e pagamento
            ├── acessibilidade.js     # Carrega o widget de acessibilidade
            ├── 📁 accessibility-widget/  # Widget de acessibilidade (GPL-3.0)
            ├── 📁 mask/              # Máscaras dos campos
            └── 📁 validation/        # Validações do cadastro
```

## 🚀 Como Executar

### Opção 1: Abrir localmente
1. Clone ou baixe o repositório:
   ```bash
   git clone https://github.com/DevNexus-ProjectAlpha/Project-alpha-Bootstrap.git
   ```
2. Abra `Project Alpha - Website Source/index.html` no navegador

### Opção 2: Com um servidor local (recomendado)
```bash
# Dentro da pasta "Project Alpha - Website Source"

# Usando Python 3
python -m http.server 8000

# Ou usando Node.js
npx http-server

# Ou no VS Code: instale a extensão Live Server e clique em "Open with Live Server"
```

Acesse `http://localhost:8000` (ou o endereço indicado).

### Opção 3: Deployment no Vercel
1. Importe o repositório no [Vercel](https://vercel.com)
2. Em **Root Directory**, selecione a pasta `Project Alpha - Website Source`
3. Framework Preset: **Other** (site estático, sem build)
4. Cada push na branch `main` atualiza o site automaticamente

> Algumas partes precisam de internet: as bibliotecas carregadas por CDN, a busca de CEP e o VLibras.

## 📖 Páginas do Sistema

| Página | Arquivo | Descrição |
|--------|---------|-----------|
| Início | `index.html` | Apresentação da academia, planos, aulas, galeria e equipe |
| Cadastro | `cadastro.html` | Cadastro, escolha do plano e pagamento da matrícula |
| Entrar | `login.html` | Login do aluno |
| Área do aluno | `area-aluno.html` | Treino, avaliações físicas, frequência e agenda de aulas |
| Dados do aluno | `aluno.html` | Dados de cadastro e da matrícula do aluno |
| Dúvidas frequentes | `faq.html` | Dúvidas por assunto, com busca, e mapa do site |
| Dashboard | `dashboard.html` | Agendamento e acompanhamento das avaliações físicas |

## 🎯 Objetivos do Projeto

### Educacional
- Demonstrar a aplicação prática de conceitos de desenvolvimento web
- Integrar HTML5, CSS3, JavaScript e Bootstrap em um projeto real
- Aplicar design responsivo, acessibilidade e ergonomia web
- Implementar validações e máscaras de formulário com JavaScript e DOM

### Prático/Comercial
- Fortalecer a competitividade da Project Alpha no mercado
- Otimizar processos operacionais da academia
- Proporcionar uma melhor experiência aos alunos
- Integrar tecnologia aos serviços de fitness e suplementação

### Técnico
- Código organizado por página e responsabilidade
- Deploy contínuo no Vercel
- Boas práticas de código limpo e semântico
- Conformidade com padrões web

## 📚 Recursos e Referências

- [MDN Web Docs - HTML5](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
- [MDN Web Docs - CSS3](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
- [Documentação do Bootstrap 5](https://getbootstrap.com/docs/5.3/)
- [Guia de Acessibilidade Web (W3C)](https://www.w3.org/WAI/fundamentals/accessibility-intro/pt-BR)
- [VLibras](https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras)
- [ViaCEP](https://viacep.com.br/)
- [Documentação Vercel](https://vercel.com/docs)

## 📜 Padrão de Commits

Os commits do projeto seguem os **[Conventional Commits](https://www.conventionalcommits.org/pt-br)** com emoji, conforme o guia **[Padrões de commits](https://github.com/iuricode/padroes-de-commits)**.

```text
:emoji: tipo(escopo opcional): descrição
```

Exemplo: `✨ feat(login): recuperação de senha simulada`

- **Título curto** (de preferência até 4 palavras); os detalhes vão na descrição do commit.
- **Escopo** opcional, indicando a parte do site afetada: `login`, `dashboard`, `planos`, `pagamento`...
- Mensagens geradas pelo próprio Git, como `Merge pull request #N`, ficam como estão.

| Emoji | Tipo | Quando usar |
|---|---|---|
| ✨ `:sparkles:` | `feat` | Novo recurso |
| 💄 `:lipstick:` | `feat` | Estilização de interface |
| 🐛 `:bug:` | `fix` | Correção de erro |
| 📚 `:books:` | `docs` | Documentação (README) |
| 💡 `:bulb:` | `docs` | Comentários no código |
| 🔖 `:bookmark:` | `docs` | Nova versão |
| ⚡ `:zap:` | `perf` | Desempenho (ex.: otimizar imagens) |
| ♻️ `:recycle:` | `refactor` | Refatoração sem mudar o funcionamento |
| 🔒️ `:lock:` | `security` | Segurança |
| 🗃️ `:card_file_box:` | `raw` | Dados e conteúdo (textos, valores, cadastros de exemplo) |
| 🚚 `:truck:` | `chore` | Mover ou renomear arquivos |
| 🔧 `:wrench:` | `chore` | Configuração |
| 🗑️ `:wastebasket:` | `remove` | Remoção de arquivos |
| 🧹 `:broom:` | `cleanup` | Limpeza de código |
| 🎉 `:tada:` | `init` | Commit inicial |

## 📝 Histórico de Versões

### v3.2.0 - Segurança, login novo e cartão de demonstração
**Data:** 2026-12-05

#### 🚀 Adicionado
- **Cabeçalhos de segurança** no `vercel.json` (CSP, HSTS, X-Frame-Options e outros) e **SRI** nas bibliotecas de CDN
- **Esqueci minha senha** no login, com modal, validação do e-mail e confirmação simulada
- **Aviso de ambiente de demonstração** no pagamento, com o cartão de teste já preenchido; qualquer outro número recebe "Use o cartão de demonstração"

#### 🔧 Modificado
- **Login redesenhado:** painel com foto da marca, perfis em botões, campos com ícones e validação na própria tela
- **Menu do celular:** botão acessível, submenu "Sobre" que abre e fecha, tecla Esc, link "Galeria" em todas as páginas e "Sair" na página do aluno
- **Página inicial no celular** sem rolagem lateral; imagem de 3,8 MB convertida para WebP (171 KB)
- Títulos (`h1`/`h2`) e títulos das abas corrigidos em todas as páginas, `lang="pt-BR"` e descrição para buscadores
- Login e cadastro sem bibliotecas duplicadas (Bootstrap 5.3.3 em todo o site); Font Awesome 6.7.2 no dashboard
- Nome do aluno no pagamento e observação do relatório exibidos com `textContent`; campos do cartão com `autocomplete="off"`

#### 🖼️ Antes e depois
| Página inicial no celular | Menu do celular |
|---|---|
| ![Rolagem lateral no celular](docs/atualizacoes/v3.2.0/01-rolagem-lateral-celular.jpg) | ![Menu do celular](docs/atualizacoes/v3.2.0/02-menu-celular.jpg) |

| Login no computador |
|---|
| ![Login no computador](docs/atualizacoes/v3.2.0/03-login-desktop.jpg) |

| Login no celular |
|---|
| ![Login no celular](docs/atualizacoes/v3.2.0/04-login-celular.jpg) |

| Esqueci minha senha |
|---|
| ![Esqueci minha senha](docs/atualizacoes/v3.2.0/05-recuperar-senha.jpg) |

| Cabeçalhos de segurança |
|---|
| ![Cabeçalhos de segurança](docs/atualizacoes/v3.2.0/06-cabecalhos-seguranca.jpg) |

| Pagamento com cartão de demonstração |
|---|
| ![Pagamento com cartão de demonstração](docs/atualizacoes/v3.2.0/07-pagamento-cartao-demo.jpg) |

### v3.1.0 - Área do aluno, dúvidas frequentes e ajustes da avaliação
**Data:** 2026-12-01

#### 🚀 Adicionado
- **Área do aluno** (`area-aluno.html`): treino com progresso do dia, avaliações físicas com IMC e classificação, frequência por mês e agenda das aulas, com os dados no formato das structs do sistema desktop
- **Dúvidas frequentes** (`faq.html`) com busca, filtro por assunto e **mapa do site**

#### 🔧 Modificado
- Dashboard sem `alert()` e `confirm()`: mensagem na própria tela quando nada está selecionado e modal do Bootstrap para confirmar exclusões (ponto de melhoria da avaliação)
- Detalhes dos professores com painel mais largo e fonte maior, para facilitar a leitura
- Login do aluno leva para a Área do aluno; a página Dados do aluno passou a ser do aluno de exemplo Luiggi
- "Dúvidas frequentes" no menu Sobre de todas as páginas; corrigido o link "Especialistas" do cadastro e do login, que levava a uma seção inexistente (agora "Profissionais")

### v3.0.0 - Nova versão em Bootstrap
**Data:** 2026-11-21

#### 🚀 Adicionado
- **Dashboard de avaliações físicas** funcional: tabela dinâmica, contadores, histórico, cálculo de IMC, reagendamento e relatório para impressão
- **Plano e matrícula no cadastro:** pacotes, aulas adicionais, Alpha Pass, períodos com desconto e pagamento simulado
- **Planos e aulas adicionais** na página inicial, com botão Mensal / Anual
- **Widget de acessibilidade** e **VLibras** em todas as páginas
- **Galeria de fotos** e **página do aluno**

#### 🔧 Modificado
- Site reconstruído com **Bootstrap 5**
- Validações do cadastro sem `alert()` e com correções de usabilidade
- Removidas as páginas e imagens antigas do template

### v2.0.0 - Atualização Geral de Acessibilidade (site anterior)
**Data:** 2026-08-15
- Menu flutuante de acessibilidade, filtros de daltonismo, modo alto contraste e VLibras
- Correção da ordem de navegação por teclado, atributos ARIA e textos alternativos nas imagens

---

## 🤝 Parceria e Consultoria

Este projeto foi desenvolvido em parceria com a **DevNexus**, consultoria especializada em soluções digitais e estratégicas. A equipe DevNexus contribuiu com:

- Análise de requisitos e pesquisa de mercado
- Arquitetura da solução digital
- Design e prototipagem
- Implementação e testes
- Suporte e manutenção

### 📍 Project Alpha - Academia

**Localização:** Presidente Prudente – SP  
**Ramo:** Fitness, Musculação e Suplementação  
**Website:** [https://www.projectalpha.com.br/](https://www.projectalpha.com.br/)

---

## 👥 Equipe DevNexus

| Integrante | Função |
|---|---|
| **Gustavo Santos Ribeiro de Goes** | Líder do Projeto |
| Ana Clara Lima Amorim | Desenvolvedora |
| Igor Domingos Marques | Desenvolvedor |
| Igor dos Santos Pereira | Desenvolvedor |
| Ismael Renan Pirondi Gola | Desenvolvedor |
| Kauan Felipe Oliveira Gois | Desenvolvedor |
| Luiggi de Aguiar Bezerra | Desenvolvedor |
| William Eduardo di Martini Minorelli | Desenvolvedor |

### 🧩 Contribuições

| Área | Responsáveis |
|---|---|
| **Sistema Desktop** | Toda a equipe ([partes de cada integrante](https://github.com/DevNexus-ProjectAlpha/Project-alpha-Sistema-Desktop#-contribuições)) |
| **Website: Gustavo Santos** | Adaptação do template FitCore à marca Project Alpha; página inicial; planos com botão Mensal / Anual, aulas adicionais e Alpha Pass; escolha de plano, aulas e pagamento no cadastro, com atualizações nos formulários de Entrar e Cadastro; dashboard de avaliações físicas; acessibilidade (widget e VLibras); deploy na Vercel |
| **Website: William Minorelli** | Versão inicial dos formulários de Entrar e Cadastro, com máscaras e validação; página de Dados do aluno; cards dos professores com informações adicionais; galeria de fotos; remoção das imagens e páginas não usadas do template |
| **Modelo de planos e aulas adicionais** | Kauan Gois e Gustavo Santos |
| **Documentação (ERS) e organização** | Gustavo Santos, com revisão da equipe |
| **Gestão, alinhamento e integração da versão final** | Gustavo Santos |

Acadêmicos de **Análise e Desenvolvimento de Sistemas (ADS)** da **Unoeste**.

## 📞 Contato e Suporte

Para dúvidas ou sugestões sobre o projeto, entre em contato pelo repositório no GitHub.

## 🙏 Créditos

- **Template base:** [FitCore – Fitness & Gym HTML5 Template](https://www.templatemonster.com/pt-br/templates-de-site/504542.html), da TemplateMonster, gratuito para fins educacionais. O layout foi adaptado à identidade visual da Project Alpha, e as páginas de matrícula, área do aluno e dashboard foram criadas pela equipe.
- **Widget de acessibilidade:** [sinanisler/accessibility-widget](https://github.com/sinanisler/accessibility-widget) (GPL-3.0).
- **VLibras:** Governo Federal.

## 📄 Licença

Este projeto é fornecido como material educacional. Todos os direitos reservados aos autores.

O widget de acessibilidade em `assets/js/accessibility-widget/` é de terceiros e segue a própria licença (GPL-3.0), incluída na pasta.

---

<div align="center">

**Desenvolvido para fins acadêmicos · Presidente Prudente – SP · 2026**

</div>
