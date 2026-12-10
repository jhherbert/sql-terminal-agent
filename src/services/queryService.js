import {
  getErrorCount,
  getLogCount,
  getWarningCount,
  getErrorsByService,
  getLogsByService
} from "../database/logQueries.js";

function answerQuestion(question) {
  const text = question.toLowerCase();

  // Quantidade de erros
  if (
    text.includes("quantos erros") ||
    text.includes("total de erros") ||
    text.includes("quantidade de erros") ||
    text.includes("número de erros") ||
    text.includes("numero de erros") ||
    text.includes("total de falhas") ||
    text.includes("quantidade de falhas") ||
    text.includes("quantas falhas") ||
    text.includes("total de ocorrências")
  ) {
    const result = getErrorCount();
    return `Foram encontrados ${result.total} erros.`;
  }

  // Quantidade de logs
  if (
    text.includes("quantos logs") ||
    text.includes("total de logs") ||
    text.includes("quantidade de logs") ||
    text.includes("quantos registros") ||
    text.includes("total de registros")
  ) {
    const result = getLogCount();
    return `Existem ${result.total} registros no banco.`;
  }

  // Quantidade de WARNING
  if (
    text.includes("quantos warning") ||
    text.includes("total de warning") ||
    text.includes("quantidade de warning") ||
    text.includes("quantos avisos") ||
    text.includes("total de avisos")
  ) {
    const result = getWarningCount();
    return `Existem ${result.total} registros WARNING.`;
  }

  // Listar erros por serviço
  if (
    text.includes("listar erros por serviço") ||
    text.includes("listar erros por servico") ||
    text.includes("erros por serviço") ||
    text.includes("erros por servico") ||
    text.includes("lista de erros") ||
    text.includes("distribuição de erros") ||
    text.includes("distribuicao de erros")
  ) {
    const results = getErrorsByService();

    if (results.length === 0) {
      return "Nenhum erro encontrado nos serviços.";
    }

    const totalErros = results.reduce(
      (soma, item) => soma + item.total,
      0
    );

    const listaFormatada = results
      .map((item) => {
        const palavra = item.total === 1 ? "erro" : "erros";
        return `- ${item.service}: ${item.total} ${palavra}`;
      })
      .join("\n");

    return `Encontrei ${totalErros} erros distribuídos entre ${results.length} serviços:\n\n${listaFormatada}`;
  }

  // Serviço com mais erros
  if (
    text.includes("serviço com mais erros") ||
    text.includes("servico com mais erros") ||
    text.includes("serviço tem mais erros") ||
    text.includes("servico tem mais erros") ||
    text.includes("mais erros") ||
    text.includes("maior número de erros") ||
    text.includes("maior numero de erros")
  ) {
    const results = getErrorsByService();
    const result = results[0];

    if (!result) {
      return "Nenhum erro registrado para os serviços.";
    }

    return `O serviço ${result.service} possui o maior número de erros, com ${result.total} registros.`;
  }

  // Serviço com mais registros
  if (
    text.includes("qual serviço") ||
    text.includes("qual servico") ||
    text.includes("serviço com mais logs") ||
    text.includes("servico com mais logs") ||
    text.includes("serviço com mais registros") ||
    text.includes("servico com mais registros") ||
    text.includes("mais registros") ||
    text.includes("serviço mais utilizado") ||
    text.includes("servico mais utilizado")
  ) {
    const results = getLogsByService();
    const result = results[0];

    if (!result) {
      return "Nenhum registro encontrado.";
    }

    return `O serviço ${result.service} possui ${result.total} registros.`;
  }

  return "Ainda não sei responder essa pergunta.";
}

export { answerQuestion };