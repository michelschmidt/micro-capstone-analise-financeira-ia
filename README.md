# Micro-capstone — Assistente Inteligente de Análise Financeira e Validação Empresarial

Protótipo acadêmico desenvolvido como micro-capstone da pós-graduação em Engenharia de IA Aplicada.

## Objetivo
Apoiar a análise cadastral e financeira de empresas por meio da organização de documentos, identificação de pendências e preparação de validações externas. O sistema não aprova nem reprova crédito: a decisão permanece sob responsabilidade de um analista humano.

## Stack
- **Backend:** Node.js, Express e TypeScript.
- **Frontend:** React, Vite e TypeScript.
- **Validação de entrada:** Zod.
- **Testes:** Vitest.

## Estrutura
```text
apps/
  api/
    src/
      rules.ts
      server.ts
    tests/
      rules.test.ts
  web/
    src/
      App.tsx
      main.tsx
      style.css
    index.html
    vite.config.ts
.gitignore
.env.example
package.json
```

## Requisitos
- Node.js 20 ou superior.
- npm 10 ou superior.

## Instalação e execução
Na raiz do repositório:

```bash
npm install
npm run dev
```

Frontend: http://localhost:5173  
API: http://localhost:3001/health

Para executar os testes:

```bash
npm test
```

## Regras implementadas nesta versão
- Validação básica do payload da solicitação no backend.
- Identificação de documentos obrigatórios ausentes.
- Regra condicional do Serasa: consulta prevista somente quando o crédito solicitado for **maior que R$ 50.000,00**. Uma solicitação de exatamente R$ 50.000,00 não aciona a regra.
- Indicação de que a análise depende de revisão humana.

## Escopo previsto e situação atual
| Componente | Situação |
|---|---|
| Estrutura inicial Node.js + TypeScript | Implementada |
| Interface inicial React + TypeScript | Implementada |
| Regra de corte do Serasa | Implementada |
| Identificação de documentos pendentes | Implementada |
| Integração efetiva entre interface e API | Próxima etapa |
| Upload e leitura de documentos | Não implementado |
| Interpretação documental com OpenAI | Não implementado |
| Consulta de notas fiscais na SEFAZ | Não implementado |
| Evidências de endereço via Google Maps/Places | Não implementado |
| Integração com DEPS | Não implementado; depende da definição do serviço e da API |
| Consulta efetiva ao Serasa | Não implementado |

**Importante:** os conectores externos são apenas pontos previstos no escopo. Esta versão não realiza consultas reais à SEFAZ, Google, DEPS, Serasa ou OpenAI. A interface é um esqueleto inicial, ainda sem fluxo completo de análise.

## Arquitetura e uso responsável de IA
A proposta adota uma arquitetura híbrida:
- Código determinístico para cálculos financeiros, validações formais e regras de negócio.
- IA generativa para apoiar extração, interpretação, sumarização e identificação contextual de inconsistências em documentos.
- Evidências externas devem ser apresentadas com origem, data e nível de confiança; imagens de endereço são indícios auxiliares e não comprovam a existência ou legitimidade de uma empresa.
- Toda conclusão relevante deve ser revisada por uma pessoa responsável.

## Privacidade, segurança e dados
- Utilizar somente dados fictícios ou devidamente anonimizados neste protótipo.
- Não inserir chaves de API, senhas, tokens ou documentos financeiros reais no repositório.
- Antes de qualquer integração real, definir base legal, finalidade, minimização, controles de acesso, retenção e contratos aplicáveis à LGPD.
- O arquivo `.env.example` contém somente nomes de variáveis. Crie seu próprio `.env` local e nunca o versione.

## Regra Serasa
A condição de negócio está centralizada em `apps/api/src/rules.ts`:

```ts
requestedCreditBrl > 50_000
```

## Próximas evoluções
1. Conectar o formulário React ao endpoint `POST /analyses`.
2. Implementar upload seguro e armazenamento temporário dos documentos.
3. Adicionar persistência de análises e histórico.
4. Implementar extração estruturada e interpretação assistida por OpenAI.
5. Integrar fontes externas mediante APIs oficiais e contratos adequados.
6. Criar relatório rastreável com achados, evidências, pendências e revisão humana.

---
**Natureza do projeto:** protótipo acadêmico em evolução. Não utilizar para decisões reais de concessão de crédito.
