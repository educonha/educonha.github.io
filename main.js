// Monta a página a partir de links.js. Não precisa editar este arquivo.

const SVG = {
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.8 31 31 0 0 0-.4-4.8ZM9.7 15V9l5.8 3-5.8 3Z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.2-9.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM12 2.2c-2.7 0-3 0-4 .1-3.6.2-5.5 2.1-5.7 5.7-.1 1-.1 1.3-.1 4s0 3 .1 4c.2 3.6 2.1 5.5 5.7 5.7 1 .1 1.3.1 4 .1s3 0 4-.1c3.6-.2 5.5-2.1 5.7-5.7.1-1 .1-1.3.1-4s0-3-.1-4c-.2-3.6-2.1-5.5-5.7-5.7-1-.1-1.3-.1-4-.1Zm0 1.8c2.6 0 2.9 0 4 .1 2.6.1 3.8 1.4 3.9 3.9.1 1 .1 1.3.1 4s0 2.9-.1 4c-.1 2.5-1.3 3.8-3.9 3.9-1 .1-1.4.1-4 .1s-2.9 0-4-.1c-2.6-.1-3.8-1.4-3.9-3.9-.1-1-.1-1.4-.1-4s0-2.9.1-4C4.2 5.5 5.4 4.2 8 4.1c1-.1 1.4-.1 4-.1Z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.4v13.6a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.3a6.3 6.3 0 1 0 5.4 6.3V8.7a8 8 0 0 0 4.7 1.5V6.8a4.7 4.7 0 0 1-4.7-4.8Z"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M3 5.5h18v13H3zM3 6.5l9 7 9-7"/></svg>',
  livro: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2.5 5.5c3.4-.4 6.3.1 8.8 1.4v12.6c-2.5-1.3-5.4-1.8-8.8-1.4zm19 0c-3.4-.4-6.3.1-8.8 1.4v12.6c2.5-1.3 5.4-1.8 8.8-1.4z"/></svg>',
  estrela: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.5 2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>',
  sacola: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l1 13H4zM8.5 10.5V6.5a3.5 3.5 0 0 1 7 0v4"/></svg>',
};

function el(tag, classe, texto) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto) e.textContent = texto;
  return e;
}

function selo(icone) {
  const s = el("span", "selo s-" + icone);
  s.setAttribute("aria-hidden", "true");
  s.innerHTML = SVG[icone] || SVG.estrela;
  return s;
}

// Perfil
document.getElementById("frase").textContent = PERFIL.frase;
document.getElementById("chamada").textContent = PERFIL.chamada;
document.getElementById("logo").src = PERFIL.foto;

// Links
const lista = document.getElementById("links");
LINKS.forEach((link) => {
  const li = el("li");
  const a = el("a", "link" + (link.destaque ? " destaque" : ""));
  a.href = link.url;
  if (!link.url.startsWith("mailto:")) {
    a.target = "_blank";
    a.rel = "noopener";
  }
  const textos = el("span", "textos");
  textos.appendChild(el("span", "titulo", link.titulo));
  if (link.descricao) textos.appendChild(el("span", "descricao", link.descricao));
  a.append(selo(link.icone), textos);
  li.appendChild(a);
  lista.appendChild(li);
});

// Lojinha
const produtos = document.getElementById("produtos");
PRODUTOS.forEach((produto) => {
  const li = el("li");
  const a = el("a", "produto");
  a.href = produto.url;
  a.target = "_blank";
  a.rel = "sponsored noopener";
  const foto = el("span", "produto-foto");
  if (produto.foto) {
    const img = el("img");
    img.src = produto.foto;
    img.alt = "";
    foto.appendChild(img);
  } else {
    foto.innerHTML = SVG.sacola;
  }
  a.append(foto, el("span", "produto-nome", produto.nome), el("span", "produto-loja", "Ver na loja: " + produto.loja));
  li.appendChild(a);
  produtos.appendChild(li);
});
document.getElementById("loja").hidden = PRODUTOS.length === 0;
// Frase exigida pelo contrato da Amazon, só quando há produto dela
document.getElementById("aviso-amazon").hidden = !PRODUTOS.some((p) => /amazon/i.test(p.loja));
