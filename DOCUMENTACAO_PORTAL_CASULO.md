# DOCUMENTAÇÃO OFICIAL DO PORTAL WEB — CENTRO DE FORMAÇÃO CASULO (ZANGO)

> **Documento Estrutural & Visual para Exportação, Replicação e Treinamento de IA**  
> **Instituição:** Centro de Formação Casulo  
> **Localização:** Município de Viana, Luanda — Angola (Polos no Zango 0, Zango 1 e Zango IV)  
> **Homologação:** INEFOP / MAPTSS (Instituto Nacional de Emprego e Formação Profissional)  
> **Lema Oficial:** *"Ressignificando Vidas"*  
> **Canais de Contacto Oficial:** WhatsApp/Telefone: `(+244) 931 325 716` / `(+244) 923 942 544` | E-mail: `casulo-geral@outlook.com`

---

## 1. IDENTIDADE VISUAL, PALETA DE CORES E TIPOGRAFIA

### 1.1 Paleta de Cores (Design System inspirado no estilo Meridian Tech)
* **Azul Petróleo Escuro Principal (Hero & Backgrounds):** `#071828` / `#0b2239` / `#081c30`
* **Azul Meio-Tom (Cartões & Destaques):** `#0b243d` / `#0f2b48` / `#153a61`
* **Ciano Elétrico (Acentos Primários, Destaques & Hover):** `#00a3e0` / `#38bdf8` / `rgb(6 182 212)`
* **Amarelo Dourado (Valores, Badges & Acentos Secundários):** `#f59e0b` / `#fbbf24` / `#eab308`
* **Verde Esmeralda (WhatsApp, Inscrições & Ações de Conversão):** `#10b981` / `#059669`
* **Vermelho Coral / Rosa (Linhas de Destaque "De Relance" & "Missão"):** `#ef4444` / `#f43f5e`
* **Branco Suave / Cinza Claro (Secções Neutras "Em Números" e "Depoimentos"):** `#f8fafc` / `#f1f5f9`
* **Textos de Alto Contraste:** Branco puro `#ffffff` sobre fundos escuros; Azul Profundo `#0f2b48` e Ardósia `#334155` sobre fundos claros.

### 1.2 Tipografia & Elementos Gráficos
* **Títulos Display / Hero:** Sans-serif pesada, ultra-bold/black, caixa alta (uppercase), tracking apertado (`font-display font-black tracking-tight`).
* **Textos de Apoio / Parágrafos:** Sans-serif moderna (Inter/Montserrat/System), peso leve a médio (`font-light` a `font-normal`), line-height de 1.6 a 1.7.
* **Separadores Estilizados:** Barras horizontais de acento (ciano, amarelo ou vermelho) e separador de menu em código `//` característico do Meridian Technology Center.
* **Fundo Topográfico:** Padrão sutil vetorial SVG de curvas de nível (*topographic contour lines*) aplicado sobre o fundo escuro e fundo claro.

---

## 2. MAPEAMENTO COMPLETO DAS IMAGENS, LOCALIZAÇÕES E DESCRIÇÕES

Abaixo está o inventário de cada imagem utilizada no projeto, o seu caminho no código-fonte, a secção onde se localiza e a descrição detalhada do que é visto a olho nu (essencial para que qualquer IA entenda o contexto visual exato):

| ID / Nome do Recurso | Caminho no Código (`src/...`) | Secção na Página | Descrição Visual a Olho Nu (O que se vê na imagem) |
| :--- | :--- | :--- | :--- |
| **Logótipo Oficial Casulo** | Vetorial Dinâmico em `CasuloLogo.tsx` | Cabeçalho (Topo) e Rodapé (Base) | Logótipo moderno com símbolo estilizado de ondas em casulo circular em azul ciano e amarelo dourado, texto em letras maiúsculas "CASULO" acompanhado do subtítulo "CENTRO DE FORMAÇÃO" e o lema "RESSIGNIFICANDO VIDAS". |
| **Foto de Graduação Oficial INEFOP** | `src/assets/images/real_graduation_casulo.jpg` | 1. Hero Background (Fundo principal) <br>2. Galeria "Vida no Casulo" (Foto 1) | Jovens formandos angolanos em sala de formação moderna e iluminada, celebrando com sorrisos e segurando com orgulho os seus diplomas e certificados oficiais do INEFOP com a marca Casulo. |
| **Sala de Informática Climatizada** | `src/assets/images/real_computer_lab.jpg` | 1. Hero Card Lateral <br>2. Curso de Informática <br>3. Pilar 01 Carreira <br>4. Galeria de Fotos | Sala de informática moderna com ar condicionado, bancadas individuais com computadores de secretária (monitores, teclados e ratos), onde os alunos praticam digitação, Excel e softwares corporativos (1 computador por formando). |
| **Equipa Casulo & Inauguração** | `src/assets/images/real_team_inauguration.jpg` | Galeria "Vida no Casulo" (Foto 3) | Corpo docente e equipa de atendimento do Casulo vestindo polos azuis corporativos oficiais da instituição, posicionados na entrada das instalações celebrando a inauguração das novas turmas. |
| **Laboratório Administrativo & RH** | `src/assets/images/admin_training_casulo_1787068517525.jpg` | 1. Curso Assist. Administrativo <br>2. Pilar 04 Carreira <br>3. Galeria de Fotos | Jovem profissional angolana em ambiente de escritório executivo, organizando pastas documentais, correspondência empresarial e trabalhando no computador portátil com postura profissional. |
| **Foto Curso de Gestão de RH** | `src/assets/images/real_gestao_rh.jpg` | 1. Cartão Curso Gestão de RH <br>2. Galeria de Fotos | Foto real dos formandos nas instalações do Casulo praticando técnicas de Recursos Humanos e recrutamento. |
| **Foto Curso de Marketing Digital** | `src/assets/images/real_marketing_digital.jpg` | 1. Cartão Curso Marketing Digital <br>2. Galeria de Fotos | Foto real das aulas de Marketing Digital e gestão de redes sociais no Centro Casulo. |
| **Foto Curso de Atendimento ao Cliente** | `src/assets/images/real_atendimento_cliente.jpg` | 1. Cartão Atendimento ao Cliente <br>2. Galeria de Fotos | Foto real dos formandos em técnicas de atendimento presencial e etiqueta corporativa. |
| **Foto Curso de Contabilidade Prática** | `src/assets/images/real_contabilidade_pratica.jpg` | 1. Cartão Contabilidade Prática <br>2. Pilar 02 Carreira <br>3. Galeria | Foto real de exercícios práticos de contabilidade e lançamentos no PGC. |
| **Foto Curso de Gestão e Liderança** | `src/assets/images/real_gestao_lideranca.jpg` | 1. Cartão Gestão e Liderança <br>2. Pilar 03 Carreira <br>3. Galeria | Foto real dos módulos de liderança de equipas e tomada de decisão estratégica. |
| **Registos da Galeria Casulo (01 a 07)** | `src/assets/images/real_gallery_01.jpg` ... `07.jpg` | Galeria de Fotos Reais "Vida no Casulo" | 7 registos autênticos dos formandos em sessões práticas, mentoria e certificação nos polos do Zango. |

---

## 3. ESTRUTURA COMPLETA DAS SECÇÕES E CONTEÚDOS TEXTUAIS

### 3.1 Cabeçalho & Hero Section (Topo da Página)
* **Barra Superior de Utilidade:**
  * Logótipo Casulo (Link para o topo).
  * Botão de Idioma: `TRADUZIR` (PT / EN).
  * Botão de Polos: `POLOS NO ZANGO` (Abre o modal com as 3 moradas completas).
  * Atalhos: `4 PILARES`, `FOTOS REAIS`, `CURSOS`.
  * Botão de Ação Primária: `FALE CONNOSCO` (Redireciona para o WhatsApp `+244 931 325 716`).
  * Indicador de Menu: `// MENU`.
* **Hero Banner Principal:**
  * Tag de Identificação: `CENTRO DE FORMAÇÃO CASULO • ZANGO`
  * Título de Alto Impacto: **"NADA ENSINA COMO A EXPERIÊNCIA"**
  * Subtítulo / Slogan: *"Ressignificando Vidas" através de ensino profissional prático, salas climatizadas com 1 computador por formando e certificação oficial homologada pelo INEFOP.*
  * Botões de Ação:
    * `SOLICITAR INFORMAÇÕES` (WhatsApp com mensagem personalizada).
    * `Ver Cursos & Valores` (Rola até à secção de cursos).
    * `Polos: Zango 0 • Zango 1 • Zango IV` (Abre modal dos polos).
  * Fita de Selos Oficiais: Homologado pelo INEFOP / MAPTSS | Mentoria & Manuais Inclusos | Telefone (+244) 931 325 716.
  * Cartão Lateral Interativo: Destaque visual da sala de informática com contadores rápidos dos 3 polos e 100% aulas práticas.

---

### 3.2 Secção "Bem-Vindo ao Centro de Formação Casulo" (Sobre Nós)
Apresentação dos três pilares fundamentais da instituição:
1. **NOSSOS VALORES:**  
   *Palavras-chave:* Relações. Excelência. Inovação. Integridade. Empoderamento. Impacto.  
   *Descrição:* Princípios inegociáveis que moldam a conduta dos nossos formadores e a postura profissional dos nossos formandos.
2. **NOSSA MISSÃO:**  
   *Palavras-chave:* Educar. Enriquecer vidas. Garantir futuros económicos.  
   *Descrição:* Oferecer ensino prático com estrutura de excelência, impulsionando famílias, jovens e empresas no Zango e em Angola.
3. **NOSSA VISÃO:**  
   *Palavras-chave:* Uma experiência extraordinária de aprendizagem.  
   *Descrição:* Ser a principal referência em capacitação técnico-profissional e homologação pelo INEFOP, gerando empregabilidade sustentável.
* **Marca D'Água Visual:** "VÁ MAIS LONGE — CRESÇA MAIS • CASULO ZANGO" aliando a metodologia Kaizen de melhoria contínua.

---

### 3.3 Secção "De Relance em Números" (Estatísticas Institucionais)
Apresentada em 3 grandes cartões elevados sobre fundo claro com animação de contagem automática:
1. **`504+` Horas de Formação Prática**  
   *Descrição:* Aulas 100% práticas ministradas em salas climatizadas com acompanhamento individualizado.
2. **`100%` Certificado Reconhecido**  
   *Descrição:* Homologação oficial pelo INEFOP e MAPTSS com validação em todo o mercado nacional e internacional.
3. **`100+` Mais de 100 Alunos e Certificados**  
   *Descrição:* Profissionais e jovens diplomados e qualificados com certificação oficial aptos para o mercado de trabalho.

---

### 3.4 Secção "4 Formações que Alavancam Qualquer Carreira" (Carrossel Interativo)
Inspirado nas lâminas informativas e estratégicas da instituição:
* **Pilar 01 — Informática (A Ferramenta Essencial):**  
  *Badge:* 1 PC por Formando  
  *Conteúdo:* A informática automatiza rotinas, melhora a comunicação interna, permite análise de dados precisa e conecta equipas no mercado digital contemporâneo.  
  *Competências:* Pacote Microsoft Office (Word, Excel, PowerPoint), produtividade digital e internet corporativa.
* **Pilar 02 — Contabilidade (A Linguagem dos Negócios):**  
  *Badge:* Prática com Casos Reais  
  *Conteúdo:* O coração financeiro e estratégico das empresas. Quem domina lançamentos, balancetes e demonstrações de resultados tem a chave para orientar decisões da administração.  
  *Competências:* Plano Geral de Contabilidade (PGC), apuramento fiscal (IRT/IVA/INSS) e conciliações bancárias.
* **Pilar 03 — Gestão & Liderança (A Combinação Mais Poderosa):**  
  *Badge:* Para Chefias e Aspirantes  
  *Conteúdo:* Enquanto a gestão assegura ordem, processos e uso eficiente dos recursos, a liderança inspira as pessoas a superarem limites e baterem metas.  
  *Competências:* Gestão de conflitos, inteligência emocional, delegação de tarefas e controlo de KPIs.
* **Pilar 04 — Administração & Secretariado (A Espinha Dorsal Corporativa):**  
  *Badge:* Alta Empregabilidade  
  *Conteúdo:* As rotinas administrativas e o atendimento de excelência sustentam o funcionamento diário de qualquer instituição pública ou privada.  
  *Competências:* Redação de correspondência oficial, protocolo institucional e arquivo digital.

---

### 3.5 Secção de Cursos & Oferta Formativa (Catálogo Completo)
Apresentação em grelha sem filtros com preços oficiais em Kwanzas (KZ) e benefícios:

1. **Curso de Assistente Administrativo**
   * *Investimento:* `26.345 Kz` | *Duração:* `3 Semanas`
   * *Início:* Junho de 2026 / Turmas Contínuas
   * *Conteúdo:* Rotinas de secretariado, redação empresarial, protocolo e gestão documental.
   * *Benefícios:* Certificado INEFOP + Manual de Apoio Didático + Mentoria.
2. **Curso de Gestão de Recursos Humanos**
   * *Investimento:* `29.645 Kz` | *Duração:* `3 Semanas`
   * *Início:* Junho de 2026 / Turmas Contínuas
   * *Conteúdo:* Recrutamento e seleção, legislação laboral angolana e processamento de salários.
   * *Benefícios:* Certificado INEFOP + Manual de Apoio + Mentoria Prática de RH.
3. **Curso de Marketing Digital**
   * *Investimento:* `32.250 Kz` | *Duração:* `3 Semanas`
   * *Início:* Junho de 2026 / Turmas Contínuas
   * *Conteúdo:* Meta Ads (Facebook & Instagram), tráfego pago, criação de conteúdo e WhatsApp Business.
   * *Benefícios:* Certificado INEFOP + Manual de Apoio + Mentoria para Freelance e Negócios.
4. **Curso de Atendimento Qualificado ao Cliente (Promoção Especial)**
   * *Destaque:* `50% DE DESCONTO` | *Duração:* `3 Semanas (Aos Sábados)`
   * *Início:* Turmas Especiais de Sábado
   * *Conteúdo:* Comunicação assertiva, resolução de conflitos, fidelização e etiqueta de balcão e telefone.
   * *Benefícios:* Certificado INEFOP + Manual Digital + **Oferta de uma Camisola Oficial do Centro de Formação Casulo**.
5. **Informática na Óptica do Utilizador**
   * *Investimento:* Consulte Valor | *Duração:* `4 Semanas (Plano Regular & Férias 2026)`
   * *Metodologia:* 1 Computador por Aluno em salas climatizadas.
   * *Conteúdo:* Windows, Word, Excel corporativo com fórmulas, PowerPoint e digitação.
   * *Benefícios:* Certificado INEFOP + Apostila Prática + Suporte individual.
6. **Contabilidade Prática & Finanças Empresariais**
   * *Investimento:* Consulte Valor | *Duração:* `4 Semanas / 2 Meses`
   * *Conteúdo:* Plano Geral de Contabilidade (PGC), balancetes, conciliação e obrigações fiscais.
   * *Benefícios:* Certificado INEFOP + Casos Reais de Empresas Angolanas + Mentoria com Contabilistas.
7. **Gestão e Liderança Estratégica**
   * *Investimento:* Consulte Valor | *Duração:* `3 Semanas`
   * *Conteúdo:* Gestão de equipas, liderança executiva, motivação e tomada de decisão por KPIs.
   * *Benefícios:* Certificado INEFOP + Caderno de Liderança Executiva + Dinâmicas de Grupo.

* **Modal Interativo de Detalhes:** Ao clicar no botão "Detalhes" de qualquer curso, abre-se uma janela com a ementa detalhada, requisitos e botão direto para o WhatsApp já pré-preenchido com o nome do curso.

---

### 3.6 Secção "Vida no Casulo & Aulas Práticas" (Galeria Fotográfica)
Grelha interativa 2x2 com fotos reais e visualizador Lightbox ampliado:
1. **Entrega de Certificados Oficiais INEFOP** — Celebração de formaturas e conquista dos diplomas homologados.
2. **Salas de Informática Climatizadas** — Formandos em ambiente de 1 PC por aluno com aulas 100% práticas.
3. **Equipa & Inauguração Oficial Casulo** — Corpo docente e equipa em polos azuis na receção dos novos alunos.
4. **Laboratório Administrativo & Gestão de RH** — Simulação prática de rotinas executivas e processamento de escritório.

---

### 3.7 Secção de Diferenciais & Metodologia
Apresentação dos 4 pilares de qualidade:
* **Certificação Oficial INEFOP:** Reconhecimento nacional e internacional com registo oficial no sistema.
* **Filosofia Kaizen & 80% Prática:** Metodologia japonesa de melhoria contínua com foco em fazer acontecer desde o primeiro dia.
* **Mentoria & Apoio à Carreira:** Instrutores que atuam no mercado, com preparação para entrevistas de emprego.
* **3 Polos no Zango & Turmas Reduzidas:** Salas climatizadas com turmas limitadas de 15 a 20 formandos.

---

### 3.8 Secção de Depoimentos de Alunos Diplomados
Testemunhos focados em resultados profissionais (sem fotografias pessoais, com emblemas monogramados elegantes e classificação de 5 estrelas):
* **Teresa Lukamba (Contabilidade Prática & Finanças):** *Técnica de Contabilidade e Tesouraria em Viana (Graduada em 2025)* — Relata a promoção a responsável de tesouraria após apresentar o certificado do INEFOP.
* **Dr. Manuel António (Gestão e Liderança Estratégica):** *Supervisor de Operações no Grupo Empresarial Luanda (Graduado em 2025)* — Destaca a maturidade para liderar 18 colaboradores com base na metodologia de gestão e liderança do Casulo.
* **Marcela da Silva Cândido (Informática na Óptica do Utilizador & Assistente Administrativo):** *Assistente Administrativa em Escritório de Consultoria (Graduada em 2026)* — Relata a conquista de vaga imediata graças ao domínio prático de Excel e redação empresarial.
* **Edson de Oliveira (Marketing Digital & Gestão de Redes Sociais):** *Gestor de Tráfego e Social Media (Graduado em 2025)* — Relata como presta serviços a vários comércios em Luanda após aprender Meta Ads e WhatsApp Business.
* **Jureima André Francisco (Atendimento Qualificado ao Cliente):** *Recepcionista em Clínica e Centro de Diagnóstico (Graduada em 2026)* — Relata o impacto do curso de sábado com camisola oficial e manual na melhoria das suas avaliações de atendimento.

---

### 3.9 Moradas Oficiais dos Polos no Zango (Modal e Rodapé)

| Polo | Nome / Ponto de Referência | Endereço Completo no Zango | Horário de Funcionamento |
| :--- | :--- | :--- | :--- |
| **Polo Zango 0** | **Vida Pacífica (Sede)** | Centralidade Vida Pacífica, Prédio da Cuca, Bloco 10, Zona 2, Apartamento 201 — Luanda | Seg - Sáb: 07:30 - 18:30 |
| **Polo Zango 1** | **Hotel Pousada** | Zango 1, Estrada Principal do Zango, próximo ao Hotel Pousada, Viana — Luanda | Seg - Sáb: 08:00 - 18:00 |
| **Polo Zango IV** | **Paragem do SIAC** | Zango IV, Paragem do SIAC, Edifício Amarelo, Viana — Luanda | Seg - Sáb: 07:30 - 19:00 |

* **Contactos Telefónicos Gerais:** `(+244) 931 325 716` / `(+244) 923 942 544`  
* **E-mail Geral:** `casulo-geral@outlook.com`

---

## 4. INTEGRAÇÕES INTERATIVAS & COMPORTAMENTO DO SISTEMA
* **Botão Flutuante de WhatsApp:** Acesso permanente no canto inferior direito com botão de contacto direto.
* **Links de Conversão WhatsApp:** Cada botão de curso ou galeria abre automaticamente a conversa oficial com texto pré-configurado contendo o nome exato da formação e a solicitação de vaga.
* **Navegação Fluida:** Transições com scroll suave para as secções `#welcome`, `#carreiras`, `#cursos`, `#galeria`, `#diferenciais` e `#depoimentos`.
* **Responsividade:** Layout adaptável para telemóveis, tablets e computadores de alta resolução.
