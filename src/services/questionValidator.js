function validateQuestion(question) {
  const text = question.toLowerCase();

  const dangerousActions = [
    /\b(apague|apagar|exclua|excluir|delete|remova|remover)\b/,
    /\b(atualize|atualizar|altere|alterar|modifique|modificar)\b/,
    /\b(insira|inserir|crie|criar|drop|truncate)\b/
  ];

  const unsupportedTables =
    /\btabela\s+(?!logs\b)[a-záàâãéêíóôõúç_]+/i;

  if (dangerousActions.some((pattern) => pattern.test(text))) {
    throw new Error(
      "Solicitação de alteração de dados não permitida."
    );
  }

  if (unsupportedTables.test(text)) {
    throw new Error(
      "O agente só pode consultar a tabela logs."
    );
  }
}

export { validateQuestion };