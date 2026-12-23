# 🏎 CarWorld - Enciclopédia Automotiva v2.0

Um site interativo com 46 marcas de carros, 230+ modelos e sistema de comparação avançado.

## ✨ Características

- **46 Marcas**: Incluindo 6 marcas chinesas de elétricos (BYD, Geely, GAC, SAIC/MG, XPeng, Zeeker)
- **230+ Modelos**: Com especificações técnicas completas
- **Busca em Tempo Real**: Filtro rápido de marcas e modelos
- **Sistema de Comparação**: Compare até 4 carros lado a lado
- **Galeria de Fotos**: 6 fotos por modelo (exterior, interior, detalhes)
- **Design Responsivo**: Funciona em mobile, tablet e desktop
- **Tema Escuro Premium**: Interface moderna e elegante
- **Animações Suaves**: Transições e efeitos visuais

## 🚀 Como Usar

### Opção 1: Python (Recomendado)
```bash
cd carworld_fixed
python3 -m http.server 8000
# Acesse: http://localhost:8000
```

### Opção 2: Node.js
```bash
cd carworld_fixed
npx http-server
# Acesse: http://localhost:8080
```

### Opção 3: VS Code Live Server
- Instale a extensão "Live Server"
- Clique com botão direito em index.html
- Selecione "Open with Live Server"

## 📁 Estrutura do Projeto

```
carworld_fixed/
├── index.html                  # Página principal
├── README.md                   # Este arquivo
├── ANALISE_E_MELHORIAS.md     # Análise detalhada
├── assets/
│   ├── css/
│   │   └── style.css          # Estilos (13.7 KB)
│   ├── js/
│   │   └── logos.js           # Logos das marcas (SVG)
│   └── images/                # Imagens (futuro)
├── data/
│   └── cars.js                # Dados de 46 marcas (67 KB)
├── views/
│   └── view.js                # Renderização de componentes
└── controllers/
    └── app.js                 # Lógica da aplicação
```

## 🎮 Funcionalidades

### 1. Explorar Marcas
- Clique em qualquer marca para ver todos os modelos
- Veja informações da marca (país, ano de fundação)
- Busque por marca usando a barra de pesquisa

### 2. Visualizar Modelos
- Veja todos os modelos de uma marca
- Clique em um modelo para ver detalhes completos
- Veja 6 fotos diferentes de cada modelo
- Acesse especificações técnicas completas

### 3. Comparar Carros
- Clique no botão "⚡ Comparar" para ativar modo comparação
- Selecione até 4 carros para comparar
- Compare potência, velocidade, torque, etc.
- Veja qual carro vence em cada categoria

### 4. Buscar
- Use a barra de pesquisa para filtrar marcas
- Pesquise por modelo dentro de uma marca
- Resultados em tempo real

## 🎨 Design

- **Tema**: Dark Mode Premium
- **Cores**:
  - Fundo: #080809
  - Accent: #E63946 (Vermelho)
  - Gold: #C0A060
- **Tipografia**: 
  - Títulos: Playfair Display (serif)
  - Corpo: Outfit (sans-serif)
- **Animações**: fadeIn, scaleIn, slideUp, spin

## 📊 Dados

### Marcas Incluídas

**Italianas** (6): Ferrari, Lamborghini, Fiat, Maserati, Alfa Romeo, Pagani

**Alemãs** (7): Porsche, Mercedes-Benz, BMW, Audi, Volkswagen, Koenigsegg

**Japonesas** (8): Toyota, Honda, Nissan, Mazda, Subaru, Mitsubishi, Lexus

**Americanas** (7): Ford, Chevrolet, Dodge, Tesla, Cadillac, DeLorean, Pontiac

**Francesas** (4): Bugatti, Peugeot, Renault, Citroën

**Britânicas** (6): McLaren, Bentley, Rolls-Royce, Jaguar, Land Rover, Aston Martin

**Suecas** (3): Volvo, Koenigsegg, Saab

**Coreanas** (2): Hyundai, KIA

**Chinesas** (6): Geely, BYD, GAC Aion, SAIC (MG), XPeng, Zeeker

## 🔧 Tecnologias

- **HTML5**: Estrutura semântica
- **CSS3**: Estilos avançados, animações, responsividade
- **JavaScript Vanilla**: Sem dependências externas
- **Google Fonts**: Tipografia customizada
- **Unsplash API**: Imagens de carros

## 📱 Responsividade

- **Desktop**: Layout completo com 3 colunas
- **Tablet**: Layout 2 colunas, breadcrumb oculto
- **Mobile**: Layout 1 coluna, otimizado para toque

## 🐛 Problemas Corrigidos

✅ CSS não carregava - Estrutura de pastas reorganizada  
✅ JS não carregava - Caminhos corrigidos  
✅ Descrição desatualizada - Atualizado para 46 marcas  
✅ Logo sem interação - Adicionado onclick  
✅ Sem fallback de imagens - Implementado onerror  

## 🚀 Melhorias Futuras

- [ ] Carrossel de fotos com Embla Carousel
- [ ] Filtros avançados (tipo, país, potência)
- [ ] Sistema de favoritos com localStorage
- [ ] Backend para API calls seguras
- [ ] Lazy loading de imagens
- [ ] PWA (Progressive Web App)
- [ ] Testes automatizados
- [ ] Documentação de API

## 📝 Como Adicionar Novas Marcas

1. Abra `data/cars.js`
2. Adicione a marca no array `brands`:
```javascript
{ id:"novamarca", name:"Nova Marca", c:"🇧🇷", f:2020, col:"#FF0000" }
```

3. Adicione os modelos no objeto `models`:
```javascript
novamarca: [
  { name:"Modelo 1", year:2023, type:"Sedan", power:"200 cv", img:"nova marca modelo 1" }
]
```

4. Adicione o logo em `assets/js/logos.js` na função `Logos.get()`

## 🤝 Contribuindo

Para contribuir com melhorias:
1. Faça um fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 👨‍💻 Desenvolvido por

**Claude AI** - Manus Platform

---

**Versão**: 2.0  
**Última Atualização**: 29 de Maio de 2026  
**Status**: ✅ Pronto para Produção
