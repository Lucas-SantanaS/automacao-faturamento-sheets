
# 🧾 Automação de Preenchimento com Google Apps Script (JavaScript)

## 📌 Descrição

Este projeto consiste em uma automação desenvolvida com Google Apps Script para otimizar o preenchimento de valores em planilhas de uma clínica.

O sistema identifica automaticamente o convênio com base no nome da aba e preenche os valores das terapias de forma dinâmica, reduzindo erros manuais e aumentando a eficiência.

---

## ⚙️ Funcionalidades

* 🔍 Identificação automática do convênio pelo nome da aba
  (ex: "Sul America", "Bradesco", etc.)

* 💰 Preenchimento automático da coluna **VALOR** com base na **TERAPIA**

* ✍️ Tolerância a variações de escrita
  (ex: "psicoterapia", "PSICO TERAPIA", etc.)

* 🔄 Reprocessamento automático da coluna inteira a cada edição
  (corrige erros de colagem, exclusão e alterações manuais)

* 📊 Detecção dinâmica das colunas
  (não depende da posição, apenas do nome do cabeçalho)

---

## 🛠 Tecnologias

* Google Sheets
* Google Apps Script (JavaScript)

---

## 🧠 Lógica aplicada

* Normalização de texto (remoção de acentos e padronização)
* Comparação inteligente entre strings
* Priorização de correspondências mais específicas
* Estrutura de dados baseada em tabela de preços por convênio

---

## 🚀 Como usar

1. Abra sua planilha no Google Sheets
2. Vá em **Extensões → Apps Script**
3. Cole o código do projeto
4. Salve o script
5. Volte para a planilha

📌 Requisitos:

* A planilha deve conter as colunas **TERAPIA** e **VALOR**
* O nome da aba deve conter o nome do convênio (ex: "Sul America")

---

## 📈 Resultados

* Redução significativa de erros humanos
* Automação de um processo manual
* Melhoria na organização e padronização dos dados

---

## 👨‍💻 Autor

Lucas Santana
Estudante de Engenharia de Software
Foco em Backend (Java, SQL, PHP)

---

## 📬 Contato

LinkedIn: [https://www.linkedin.com/in/lucas-santana-b19bb13a8](https://www.linkedin.com/in/lucas-santana-b19bb13a8)

