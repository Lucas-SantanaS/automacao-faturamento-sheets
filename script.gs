function onEdit(e) {
  // Guardrail de segurança
  if (!e || !e.range) return;

  const sheet = e.source.getActiveSheet();

  const colunaTerapia = encontrarColuna(sheet, "TERAPIA");
  const colunaValor = encontrarColuna(sheet, "VALOR");
  if (!colunaTerapia || !colunaValor) return;

  const nomeAba = normalizarTexto(sheet.getName());
  const ultimaLinha = sheet.getLastRow();

  // Nada além do cabeçalho? Não há o que processar.
  if (ultimaLinha < 2) return;

  const linhaInicial = 2; // sempre pula o cabeçalho (linha 1)
  const numLinhas = ultimaLinha - 1;

  // Pega a coluna TERAPIA inteira (sem cabeçalho)
  const terapiasColuna = sheet
    .getRange(linhaInicial, colunaTerapia, numLinhas, 1)
    .getValues();

  const tabela = {
    "SUL AMERICA": {
      "PSICOTERAPIA": 85.00,
      "FONOTERAPIA": 85.00,
      "TERAPIA OCUPACIONAL": 85.00,
      "MUSICOTERAPIA": 57.41
    },
    "BRADESCO": {
      "PSICOTERAPIA": 100.00,
      "FONOTERAPIA": 100.00,
      "TERAPIA OCUPACIONAL": 100.00,
      "FISIOTERAPIA": 100.00,
      "PSICOMOTRICIDADE": 100.00
    },
    "PORTO SEGURO": {
      "PSICOTERAPIA": 125.50,
      "PSICOPEDAGOGIA": 125.50,
      "FONOTERAPIA": 125.50,
      "TERAPIA OCUPACIONAL": 125.50,
      "PSICOMOTRICIDADE": 125.50,
      "FISIOTERAPIA": 125.50,
      "MUSICOTERAPIA": 92.15
    },
    "MEDSERVICE": {
      "PSICOTERAPIA": 100.00,
      "FONOTERAPIA": 100.00,
      "TERAPIA OCUPACIONAL": 100.00,
      "FISIOTERAPIA": 100.00,
      "PSICOMOTRICIDADE": 100.00
    }
  };

  // Busca o convênio uma única vez (não muda linha a linha)
  const chaveConvenio = encontrarConvenio(nomeAba, tabela);

  const resultados = [];

  for (let i = 0; i < numLinhas; i++) {
    const terapiaOriginal = terapiasColuna[i][0];

    // Se estiver vazio → apaga o valor correspondente
    if (!terapiaOriginal || terapiaOriginal.toString().trim() === "") {
      resultados.push([""]);
      continue;
    }

    const terapiaDigitada = normalizarTexto(terapiaOriginal);
    let valor = "";

    if (chaveConvenio) {
      const terapias = tabela[chaveConvenio];
      
      const nomesTerapias = Object.keys(terapias).sort((a, b) => b.length - a.length);

      for (const nomeTerapia of nomesTerapias) {
        if (similar(terapiaDigitada, nomeTerapia)) {
          valor = terapias[nomeTerapia];
          break;
        }
      }
    }

    resultados.push([valor]);
  }

  // escreve tudo de uma vez apenas na coluna VALOR (nunca na linha 1)
  sheet.getRange(linhaInicial, colunaValor, resultados.length, 1).setValues(resultados);
}

// encontra coluna pelo nome
function encontrarColuna(sheet, nomeColuna) {
  const cabecalho = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const nomeNormalizado = normalizarTexto(nomeColuna);

  for (let i = 0; i < cabecalho.length; i++) {
    if (normalizarTexto(cabecalho[i]) === nomeNormalizado) {
      return i + 1;
    }
  }
  return null;
}

// encontra qual convênio da tabela está contido no nome da aba
// (ex: aba "Copia Sul America" → encontra a chave "SUL AMERICA")
function encontrarConvenio(nomeAbaNormalizado, tabela) {
  // Ordena as chaves da mais longa pra mais curta, priorizando o match
  // mais específico caso um nome de convênio esteja contido em outro.
  const convenios = Object.keys(tabela).sort((a, b) => b.length - a.length);

  for (const convenio of convenios) {
    if (nomeAbaNormalizado.includes(convenio)) {
      return convenio;
    }
  }
  return null;
}

// normaliza texto
function normalizarTexto(texto) {
  if (!texto) return "";
  return texto
    .toString()
    .toUpperCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

// comparação tolerante (por palavras inteiras, evita falso positivo por substring solta)
function similar(texto1, texto2) {
  if (texto1 === texto2) return true;

  const palavras1 = texto1.split(" ").filter(Boolean);
  const palavras2 = texto2.split(" ").filter(Boolean);

  const todasEm1 = palavras2.every(p => palavras1.includes(p));
  const todasEm2 = palavras1.every(p => palavras2.includes(p));

  return todasEm1 || todasEm2;
}
