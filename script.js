async function buscarPais() {
  const nomePais = document.getElementById("paisInput").value;
  const resposta = document.getElementById("resultado");

  if (!nomePais) {
    resposta.innerHTML = "<p>Digite um país!</p>";
    return;
  }

  try {
    const dadosPais = await fetch(` https://restcountries.com/v3.1/name/${nomePais}?fullText=true`);

    if (!dadosPais.ok) {
      throw new Error("País não encontrado");
    }

    const data = await dadosPais.json();
    const pais = data[0];

    const nome = pais.name?.common
    const bandeira = pais.flags?.png 
    const capital = pais.capital?.[0] 
    const regiao = pais.region 
    const populacao = pais.population?.toLocaleString()

    resposta.innerHTML = `
      <h2>${nome}</h2>
      <img src="${bandeira}" width="220">
      <p><strong>Capital:</strong> ${capital}</p>
      <p><strong>Região:</strong> ${regiao}</p>
      <p><strong>População:</strong> ${populacao}</p>
    `;

  } catch (erro) {
    resultado.innerHTML = "<p>Erro ao encontrar país</p>";
  }
}