const portfolioIndex = [
  {
    title: "Quem é a Clara",
    section: "Início · Apresentação",
    text: "Clara Strabelli interior de São Paulo arte criatividade Estados Unidos audiovisual cinema imagens histórias",
    href: "index.html#quem-sou"
  },
  {
    title: "Habilidades e áreas de interesse",
    section: "Início · Habilidades",
    text: "atendimento ao público clientes operação caixa organização pedidos resolução mediação conflitos atividades recreativas comunicação cooperação trabalho grupo Adobe Premiere Pro edição de vídeo direção direção de arte fotografia som montagem linguagem cinematográfica audiovisual",
    href: "index.html#habilidades"
  },
  {
    title: "Trajetória",
    section: "Início · Trajetória",
    text: "Estados Unidos 2022 2026 Eisenhower High School Macomb Community College São Paulo 2026 2030 ESPM graduação Film Cinema Video Studies Cinema Audiovisual",
    href: "index.html#trajetoria"
  },
  {
    title: "Sobre · Biografia",
    section: "Menu Sobre",
    text: "raízes artísticas interior São Paulo vivências Estados Unidos audiovisual cinema direção fotografia som montagem curiosidade arte",
    href: "experiencia.html#about-menu"
  },
  {
    title: "Atendimento ao cliente",
    section: "Experiência · Jarzyna Farms Fine Meats-deli",
    text: "atendimento público organização agilidade pedidos resolução conflitos satisfação clientes operação caixa tempo integral Estados Unidos",
    href: "experiencia.html#jarzyna"
  },
  {
    title: "Professora de jardim de infância",
    section: "Experiência · Oakbrook Elementary School",
    text: "atividades recreativas criatividade aprendizado crianças participação habilidades sociais cognitivas brincadeiras coletivas socialização cooperação mediação conflitos comunicação",
    href: "experiencia.html#oakbrook"
  },
  {
    title: "Cinema e audiovisual",
    section: "Formação · ESPM",
    text: "ESPM bacharelado Film Cinema Video Studies cinema audiovisual graduação direção direção de arte fotografia som montagem 2026 2030",
    href: "experiencia.html#espm"
  },
  {
    title: "General Studies",
    section: "Formação · Macomb Community College",
    text: "Macomb Community College bacharelado General Studies Estados Unidos graduação",
    href: "experiencia.html#macomb"
  },
  {
    title: "Linguagem Cinematográfica e Audiovisual",
    section: "Projeto",
    text: "linguagem cinematográfica audiovisual projeto disciplina cinema",
    href: "projetos.html#projeto-linguagem"
  },
  {
    title: "Projeto particular",
    section: "Projeto · Audiovisual",
    text: "projeto particular vídeo audiovisual cinema",
    href: "projetos.html#projeto-particular"
  },
  {
    title: "História da Arte Audiovisual",
    section: "Projeto",
    text: "história arte audiovisual projeto disciplina vídeo cinema",
    href: "projetos.html#projeto-historia"
  },
  {
    title: "Ciclos de Produção I",
    section: "Projeto",
    text: "ciclos produção projeto disciplina audiovisual cinema",
    href: "projetos.html#projeto-ciclos"
  },
  {
    title: "Começando minha trajetória no cinema",
    section: "Post · Graduação na ESPM",
    text: "graduação Cinema Audiovisual ESPM arte imagens linguagem cinematográfica produção história direção direção de arte fotografia som montagem repertório processo criativo projetos pessoais",
    href: "posts.html#post-cinema"
  }
];

const normalizeSearchText = (value) => value
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .toLocaleLowerCase("pt-BR");

document.querySelectorAll(".site-search").forEach((form) => {
  const input = form.querySelector("input[type='search']");
  const results = form.querySelector(".search-results");

  const renderResults = () => {
    const query = normalizeSearchText(input.value.trim());
    results.replaceChildren();

    if (!query) {
      results.hidden = true;
      return;
    }

    const terms = query.split(/\s+/);
    const matches = portfolioIndex.filter((item) => {
      const searchable = normalizeSearchText(`${item.title} ${item.section} ${item.text}`);
      return terms.every((term) => searchable.includes(term));
    }).slice(0, 8);

    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "search-empty";
      empty.textContent = "Nenhum resultado encontrado. Tente outra palavra-chave.";
      results.append(empty);
      results.hidden = false;
      return;
    }

    matches.forEach((item) => {
      const link = document.createElement("a");
      link.className = "search-result";
      link.href = item.href;
      const title = document.createElement("strong");
      title.textContent = item.title;
      const section = document.createElement("span");
      section.textContent = item.section;
      link.append(title, section);
      results.append(link);
    });

    results.hidden = false;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    renderResults();
  });
  input.addEventListener("input", renderResults);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") results.hidden = true;
  });
  document.addEventListener("click", (event) => {
    if (!form.contains(event.target)) results.hidden = true;
  });
});

if (window.location.hash === "#about-menu") {
  const aboutMenu = document.querySelector(".nav-about");
  if (aboutMenu) aboutMenu.open = true;
}
