# 🚀 Career AI - Sistema de Recomendação de Carreira & Análise de Gaps

![Project Status](https://img.shields.io/badge/Status-Finalizado-success)
![Technology](https://img.shields.io/badge/Tech-JavaScript%20%7C%20Chart.js-blue)
![Interface](https://img.shields.io/badge/UI-Glassmorphism-purple)

> **Projeto desenvolvido com foco em Lógica de Algoritmos e Visualização de Dados para análise de perfil profissional.**

## 🎯 O Objetivo

O **Career AI** não é apenas um dashboard estático. É uma **Single Page Application (SPA)** que simula uma inteligência de recrutamento. O sistema cruza as competências técnicas (Hard Skills) informadas pelo usuário com um banco de dados de carreiras em alta no mercado de tecnologia.

O diferencial do projeto é o algoritmo de **Gap Analysis** (Análise de Lacunas), que identifica não apenas a carreira ideal, mas **exatamente quais habilidades o usuário ainda precisa aprender** para atingir 100% de compatibilidade.

---

## ✨ Funcionalidades Principais

* **Mapeamento Interativo:** Seleção dinâmica de skills via interface intuitiva.
* **Algoritmo de Match:** Cálculo percentual de compatibilidade em tempo real baseada na intersecção de conjuntos de dados.
* **Gap Analysis Engine:** O sistema retorna feedback educativo, listando as tecnologias faltantes para cada cargo.
* **Projeção Salarial:** Visualização de dados financeiros usando **Chart.js** para as Top 5 carreiras compatíveis.
* **UI Glassmorphism:** Interface moderna utilizando conceitos de transparência, blur e gradientes (CSS3 avançado).

---

## 🧠 A Lógica (O "Cérebro" do Projeto)

O coração do projeto reside no `script.js`, onde ocorre o processamento dos dados brutos (`data.json`):

1.  **Input:** O usuário seleciona um conjunto de skills (ex: `Python`, `SQL`).
2.  **Processamento:** O algoritmo percorre o array de objetos de carreiras.
    * Calcula a **Intersecção** (O que o usuário tem e a vaga pede).
    * Calcula a **Diferença** (O "Gap" - o que a vaga pede e o usuário *não* tem).
    * Gera um **Score Ponderado** (%) baseado na cobertura de requisitos.
3.  **Ordenação:** Um `sort()` organiza as carreiras da maior para a menor compatibilidade.
4.  **Output:** Renderização dinâmica dos Cards e do Gráfico Financeiro.

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído utilizando a arquitetura **Vanilla Web** (sem frameworks pesados), focando em performance e domínio da linguagem base.

* **HTML5 Semântico:** Estruturação lógica do conteúdo.
* **CSS3 Moderno:** Uso de variáveis (`:root`), Flexbox, Grid e filtros `backdrop-filter` para o efeito de vidro.
* **JavaScript (ES6+):** Manipulação de DOM, `Fetch API` para consumo de JSON, `Arrow Functions` e manipulação de Arrays (`map`, `filter`, `sort`).
* **JSON:** Estrutura de dados simulando uma API REST.

---

## 🚀 Como Rodar o Projeto

Como o projeto utiliza `Fetch API` para ler o arquivo JSON, ele precisa rodar em um ambiente de servidor local (devido às políticas de CORS dos navegadores).

1. Abra a pasta do projeto no VS Code.
2. Instale a extensão **"Live Server"**.
3. Clique com o botão direito no `index.html` e escolha **"Open with Live Server"**.

