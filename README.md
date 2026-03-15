# 🃏 Arcana — Leituras Lenormand

App completo de leituras com as 36 cartas do baralho Lenormand — feito com HTML, CSS e JavaScript puro.

## ✨ Funcionalidades

### Leitura
- **4 spreads disponíveis:**
  - Carta do Dia (1 carta)
  - Passado · Presente · Futuro (3 cartas)
  - Cruz de Cinco (5 cartas)
  - Quadrado de Nove (9 cartas)
- Animação de **flip 3D** ao revelar cada carta
- Painel de interpretação com significado geral, amor e trabalho
- Combinações entre cartas reveladas (quando há mais de uma)
- Botão para salvar a leitura no histórico

### Cartas
- Grade com as **36 cartas completas**
- Busca em tempo real por nome ou palavra-chave
- Modal com carta ampliada ao clicar — significado completo

### Histórico
- Leituras salvas com data, tipo de spread e cartas que saíram
- Deletar leituras individuais ou limpar tudo

### Visual
- Partículas animadas em **Canvas** no fundo (estrelas douradas)
- Efeito de brilho nas cartas ao hover e ao selecionar
- Layout responsivo para desktop e mobile

## 🛠️ Tecnologias

- **HTML5** — estrutura semântica, modal, múltiplas seções
- **CSS3** — animação flip 3D, variáveis CSS, `backdrop-filter`, tema místico
- **JavaScript** — Canvas API (partículas), localStorage, DOM dinâmico, lógica de spreads

## 📁 Estrutura

```
arcana/
├── index.html   # Estrutura, seções e modal
├── style.css    # Tema místico dourado/escuro
└── script.js    # 36 cartas, lógica de leitura e histórico
```

## 🚀 Como usar

1. Clone ou baixe os arquivos
2. Abra o `index.html` no navegador
3. Escolha um spread na tela de Leitura
4. Clique nas cartas para revelá-las e ver as interpretações
5. Salve a leitura para consultar depois no Histórico

> Não requer servidor. Funciona 100% offline.

## 🌙 As 36 Cartas

Todas com significado geral, no amor e no trabalho:

| # | Carta | Palavra-chave |
|---|-------|---------------|
| 1 | Cavaleiro | Novidades |
| 2 | Trevo | Sorte |
| 3 | Navio | Viagem |
| 4 | Casa | Lar |
| 5 | Árvore | Saúde |
| 6 | Nuvens | Confusão |
| ... | ... | ... |
| 36 | Cruz | Destino |

## 🎨 Design

Tema escuro com dourado envelhecido, tipografia serifada elegante. Tipografia: **Cinzel** (títulos) + **Crimson Pro** (texto corrido).

---

Feito com 🌙 — projeto de portfólio frontend
