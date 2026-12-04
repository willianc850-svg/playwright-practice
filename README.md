# Playwright Practice

Repositório de exercícios de automação com [Playwright](https://playwright.dev/). A suíte cobre o demo público do [OrangeHRM](https://opensource-demo.orangehrmlive.com/) usando o padrão **Page Object**: a interação com a tela fica em `pages/`, e cada caso de teste fica em `tests/` com as assertions no próprio spec.

O objetivo é praticar organização de testes de ponta a ponta: login, navegação, persistência de dados e inclusão de registro, com arquivos separados para ficar fácil de ler e de manter.

## O que é testado

| Área      | O que o teste verifica                                                                                      |
| --------- | ----------------------------------------------------------------------------------------------------------- |
| Login     | Entrada com sucesso e senha incorreta                                                                       |
| Dashboard | Carregamento da página e cada atalho que abre outra tela (Quick Launch, menu lateral, My Actions e Upgrade) |
| My Info   | Carregamento e persistência em Personal Details, Contact Details e Emergency Contacts                       |
| PIM       | Carregamento da lista de employees e inclusão de um employee que depois aparece na busca                    |

A aplicação alvo é o demo compartilhado da OrangeHRM. Os dados mudam com o uso de outras pessoas, e o site às vezes entra em manutenção. Nesse caso o login não completa e a suíte não avança.

Credenciais usadas nos testes, publicadas na própria tela de login do demo:

- Usuário: `Admin`
- Senha: `admin123`

## Como o projeto está organizado

```text
pages/                 objetos de página (locators e ações)
  loginPage.js
  dashboardPage.js
  myInfoPage.js
  pimPage.js
tests/
  auth.setup.js        autentica uma vez e grava a sessão
  login/               testes que começam deslogados
  dashboard/           um arquivo por clicável, mais o carregamento
  my-info/             carregamento e persistência por seção
  pim/                 carregamento da lista e inclusão de employee
playwright.config.js   projetos, baseURL e timeouts
```

Os specs usam JavaScript com `require` / `module.exports`.

### Projetos do Playwright

O `playwright.config.js` separa a execução em três projetos. Os três usam o Chrome. A diferença é quais arquivos entram e se a sessão já vem autenticada.

- **setup** executa só `tests/auth.setup.js`. Entra com o Admin e salva a sessão em `playwright/.auth/admin.json`.
- **login** executa só `tests/login`. Esses casos precisam ver a tela de login, então começam sem sessão.
- **chromium** executa dashboard, My Info e PIM. Depende do setup, então cada teste já abre o site autenticado.

## Como iniciar

Requisitos: [Node.js](https://nodejs.org/) 18 ou superior e npm.

Clone o repositório e entre na pasta:

```bash
git clone https://github.com/willianc850-svg/playwright-exercicios.git
cd playwright-exercicios
```

Instale as dependências e o navegador usado pela suíte:

```bash
npm install
npx playwright install chromium
```

`npm install` baixa o Playwright. `npx playwright install chromium` baixa o Chrome que os testes realmente abrem. Sem esse segundo comando, a execução para com um erro de browser não encontrado.

## Como rodar

Suíte inteira, em modo headless:

```bash
npx playwright test
```

Interface para escolher e acompanhar cada teste. Deixe o comando aberto enquanto usa a janela. No filtro **Projects**, marque `setup`, `login` e `chromium` para ver a suíte completa.

```bash
npx playwright test --ui
```

Ver o Chrome executando na sua máquina:

```bash
npx playwright test --headed
```

Rodar só uma pasta ou um arquivo:

```bash
npx playwright test tests/login
npx playwright test tests/dashboard/carregamento.spec.js
```

Abrir o relatório HTML da última execução:

```bash
npx playwright show-report
```

A sessão gerada pelo setup fica em `playwright/.auth/` e não entra no Git. Na primeira execução o projeto `setup` cria esse arquivo de novo.
