function formatResponse(result) {
  if (!result || result.length === 0) {
    return "Nenhum registro encontrado.";
  }

  // Resultado com uma única coluna e uma única linha
  if (result.length === 1 && Object.keys(result[0]).length === 1) {
    const [key, value] = Object.entries(result[0])[0];

    const column = key.toLowerCase();

    if (column.includes("total") || column.includes("count")) {
      return `Foram encontrados ${value} registros.`;
    }
  }

  // Resultado com vários registros
  return result;
}

export { formatResponse };