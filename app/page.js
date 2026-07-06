import Image from "next/image";

const Stat = ({ n, l, green }) => (
  <div className="stat">
    <div className={green ? "n green" : "n"}>{n}</div>
    <div className="l">{l}</div>
  </div>
);

const Alert = ({ t, children }) => (
  <div className="alert">
    <div className="t">{t}</div>
    <p>{children}</p>
  </div>
);

const Card = ({ title, red, tag, tagClass, children }) => (
  <div className={red ? "card card-red" : "card"}>
    {tag && <span className={`verdict-tag ${tagClass}`}>{tag}</span>}
    <h4>{title}</h4>
    <p>{children}</p>
  </div>
);

const PlanItem = ({ n, dark, title, children }) => (
  <div className="plan-item">
    <div className={dark ? "plan-n dark" : "plan-n"}>{n}</div>
    <div>
      <h5>{title}</h5>
      <p>{children}</p>
    </div>
  </div>
);

const BarRow = ({ label, width, val, green, dim, valClass }) => (
  <div className="bar-row">
    <div className="bar-label">{label}</div>
    <div className="bar-track">
      <div
        className={green ? "bar-fill green" : "bar-fill"}
        style={{ width, opacity: dim ? 0.65 : 1 }}
      />
    </div>
    <div className={`bar-val ${valClass || ""}`}>{val}</div>
  </div>
);

const Week = ({ w, title, desc, kpi }) => (
  <div className="week">
    <div className="w">{w}</div>
    <h5>{title}</h5>
    <p>{desc}</p>
    <div className="kpi">
      <b>KPI de validação</b>
      {kpi}
    </div>
  </div>
);

const SectionHead = ({ kicker, title, children }) => (
  <div className="section-head">
    <div className="kicker">{kicker}</div>
    <h2 className="title">{title}</h2>
    <p className="lead">{children}</p>
  </div>
);

export default function Home() {
  return (
    <>
      <nav>
        <div className="container nav-inner">
          <div className="logo">
            <Image src="/logo-completa.webp" alt="V4 Company" width={140} height={40} priority />
          </div>
          <div className="nav-links">
            <a href="#friccao">Fricção</a>
            <a href="#atribuicao">Atribuição</a>
            <a href="#trafego">Tráfego</a>
            <a href="#plano">Plano de Ação</a>
            <a href="#design">Design</a>
          </div>
          <a href="#plano" className="btn btn-primary" style={{ padding: "10px 20px", fontSize: 12 }}>
            Ver o plano
          </a>
        </div>
      </nav>

      <header className="hero">
        <div className="container">
          <span className="badge badge-red">Diagnóstico Unificado · Cross-Analysis</span>
          <h1>
            META ADS × E-COMMERCE
            <br />
            <span className="red">CARLOS KIISTER STORE</span>
          </h1>
          <p className="sub">
            O cruzamento profundo entre a performance de campanhas do Meta Ads e os dados internos da
            plataforma revela onde o dinheiro está vazando — e como recuperá-lo em 30 dias.
          </p>
          <div className="hero-meta">
            <span className="badge">Dados 2020–2025</span>
            <span className="badge">Meta Ads: jun/2023–dez/2025</span>
            <span className="badge">Relatório: 03/07/2026</span>
          </div>
          <a href="#tese" className="btn btn-primary">Ver o diagnóstico</a>
          <a href="#plano" className="btn btn-outline" style={{ marginLeft: 12 }}>Ir direto ao plano</a>

          <div className="stat-grid">
            <Stat green n="R$ 195 mil" l="Faturamento 2025 · recorde histórico" />
            <Stat green n="10,08x" l="ROAS · Catálogo Dinâmico (benchmark: 3–5x)" />
            <Stat n="76,4%" l="Taxa de rejeição 2025 (saudável: 40–55%)" />
            <Stat green n="202" l="Compras rastreadas pelo Meta Ads · jun/2023–jul/2026" />
          </div>
        </div>
      </header>

      <section id="tese">
        <div className="container">
          <SectionHead kicker="Sumário Executivo" title="A tese central">
            Vistas isoladamente, as duas análises sugerem um problema comportamental — carrinho como
            wishlist, frete, oferta fraca. <strong>Vistas juntas, apontam para outra coisa:</strong> uma
            ruptura técnica no funil em setembro/2023, que quebrou o checkout rastreado no e-commerce e
            enfraqueceu — sem zerar — o sinal de otimização do Meta, que segue capturando parte das
            compras mesmo sem CAPI — somada a uma camada de fricção de UX mobile que cresce junto com o
            tráfego pago.
          </SectionHead>

          <Alert t="⚠ O dado que muda tudo">
            A conversão carrinho→compra <strong>REAL</strong> é de <strong>11,7% (2024) e 14,6% (2025)</strong>{" "}
            — mais que o dobro dos 6,2% que o Meta reporta. O Meta não está errando o público;{" "}
            <strong>ele enxerga só uma fração das vendas reais</strong>, e a loja está subestimando o
            próprio funil.
          </Alert>

          <div className="grid-3 mt">
            <Card title="735 pedidos reais">
              R$ 299 mil faturados em 2024+2025, mas o Meta rastreou apenas{" "}
              <strong>202 compras (R$ 112 mil) em todo o período</strong> jun/2023–jul/2026 — pouco mais
              de um quarto do volume real. O pixel não está morto: está subcapturando, sem CAPI.
            </Card>
            <Card title="O algoritmo aprende com sinal incompleto">
              Com o Purchase incompleto (sem CAPI), o Meta otimiza demais para carrinhos baratos (R$ 8,35)
              — não só para compradores. Campanhas &quot;ruins&quot; são parcialmente vítimas do sinal
              fraco.
            </Card>
            <Card title="Caixa real ≫ atribuído">
              O que o Meta rastreia cobre apenas <strong>~32% do caixa real</strong> do período (R$ 112
              mil de R$ 352 mil). O impacto verdadeiro das campanhas é maior do que o gerenciador mostra.
            </Card>
          </div>
        </div>
      </section>

      <section id="friccao" className="section-alt">
        <div className="container">
          <SectionHead kicker="Parte 1" title="Diagnóstico de fricção — o grande vazamento">
            Wishlist, frete ou usabilidade? As três hipóteses são testáveis contra a série mensal do
            e-commerce. O dado decisivo é <strong>temporal</strong>.
          </SectionHead>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Período</th>
                  <th className="center">Carrinho → Checkout</th>
                  <th>Leitura</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2022 (ano cheio)</td>
                  <td className="center num-big">60,2%</td>
                  <td>Funil saudável</td>
                </tr>
                <tr>
                  <td>jun–ago/2023</td>
                  <td className="center num-big green-t">85,5%</td>
                  <td>Funil excelente</td>
                </tr>
                <tr>
                  <td><strong>set/2023 em diante</strong></td>
                  <td className="center num-big red-t">3,6%</td>
                  <td><strong>Colapso abrupto — evento técnico</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <Alert t="Em ago/2023: 94 checkouts. Em set/2023: 12. Depois: 0 a 8 por mês.">
            Comportamento de consumidor não muda 87% em 30 dias — <strong>configuração de site, sim</strong>.
            Wishlist e frete são fenômenos graduais; o que os dados mostram é um degrau.
          </Alert>

          <h3 className="sub-bebas">Veredito sobre cada hipótese</h3>
          <div className="grid-3">
            <Card title="Carrinho como wishlist" tag="Fator secundário" tagClass="vt-mid">
              Existe: add-to-cart de 2,69% (benchmark 3–5%) e devolução de 16,4% indicam indecisão real de
              tamanho/caimento. Mas a taxa carrinho→checkout do Meta (23,9%) bate com a histórica do
              Shopify (22,1%) — guardar produto é normal em moda, não explica o vazamento.
            </Card>
            <Card title="Frete assustando" tag="Fator marginal" tagClass="vt-low">
              Frete médio de R$ 21 sobre ticket de R$ 454 = <strong>4,6% do pedido</strong>. Não é barreira
              econômica. O problema é a revelação tardia: o custo só aparece no carrinho, gerando abandono
              por surpresa. Vale corrigir — mas não é o vazamento principal.
            </Card>
            <Card red title="Usabilidade / técnico" tag="Fator dominante" tagClass="vt-high">
              Dois eventos: <strong>(a)</strong> quebra abrupta do checkout em set/2023 (tema, app ou
              migração de checkout); <strong>(b)</strong> rejeição subindo de 57,9% para 76,4% exatamente
              conforme o tráfego mobile pago escalou. O site recebe o clique e o perde.
            </Card>
          </div>

          <div className="mt">
            <Alert t="Conclusão">
              A &quot;queda brutal de 76,1% carrinho→checkout&quot; vista no Meta é a soma de um funil
              normal de moda (~70% de abandono é esperado){" "}
              <strong>+ uma quebra técnica que engole quase todo o resto</strong>. Corrigir a técnica vem
              antes de qualquer otimização de oferta.
            </Alert>
          </div>
        </div>
      </section>

      <section id="atribuicao">
        <div className="container">
          <SectionHead kicker="Parte 2" title="Atribuição × realidade de caixa">
            Comparação entre o &quot;piso conservador&quot; atribuído pelo Meta e a receita real registrada
            no e-commerce no período coberto pelas campanhas (jun/2023–dez/2025).
          </SectionHead>

          <div className="card" style={{ padding: 36 }}>
            <BarRow label="Receita REAL da loja no período" width="100%" val="~R$ 352 mil" green valClass="green-t" />
            <BarRow label="Receita rastreada pelo Meta (Purchase no pixel)" width="32%" val="R$ 112 mil" valClass="red-t" />
            <BarRow label="Google Search (Shopify)" width="16%" val="R$ 57,3 mil" dim />
            <BarRow label="Instagram Social (Shopify)" width="7%" val="R$ 24,2 mil" dim />
            <BarRow label="E-mail carrinho abandonado" width="1.5%" val="R$ 3,6 mil" dim />
            <p className="note">
              Receita rastreada pelo pixel do Meta: 202 compras confirmadas, R$ 112.022 em valor de
              conversão (export de campanhas jun/2023–jul/2026, investimento R$ 30,8 mil, ROAS próprio ≈
              3,6x). Ainda assim, o Meta enxerga, na melhor hipótese,{" "}
              <strong style={{ color: "#fff" }}>menos de um terço do caixa que ajuda a gerar</strong>.
            </p>
          </div>

          <h3 className="sub-bebas">Três evidências de alavancagem não atribuída</h3>
          <div className="grid-3">
            <Card title="01 · Tráfego pago × vendas reais">
              Sessões saltaram de 76 mil (2023) para 128,7 mil (2025) puxadas pelo Meta — e os pedidos
              reais quase dobraram (302→489). Os picos de jul–set/2025 (17,5–20,8 mil sessões/mês)
              coincidem com o melhor trimestre de vendas da história da loja.
            </Card>
            <Card title="02 · Canais &quot;orgânicos&quot; contaminados">
              Parte relevante dos R$ 57,3 mil do Google e R$ 24,2 mil do Instagram é{" "}
              <strong>efeito halo</strong>: o usuário vê o anúncio, não clica, e depois busca a marca no
              Google ou entra pelo perfil. Sem CAPI, o Meta perde essa cadeia inteira.
            </Card>
            <Card title="03 · O próprio 6,2% é subestimado">
              Sem CAPI, o Purchase via pixel de navegador perde eventos (ad blockers, Safari ITP, app
              nativo). A conversão real carrinho→compra foi 11,7% (2024) e 14,6% (2025) contra 6,2% do
              Meta. <strong>O ROAS verdadeiro é provavelmente 1,5–2× o reportado.</strong>
            </Card>
          </div>

          <div className="mt">
            <Alert t="Recomendação metodológica">
              Até o Purchase rodar 100% via CAPI, a métrica mais confiável é o{" "}
              <strong>ROAS blended = receita total Shopify ÷ investimento total Meta</strong>, medido
              mensalmente — hoje o próprio Meta já reporta 202 compras / R$ 112 mil atribuídos sobre R$
              30,8 mil investidos (ROAS ≈ 3,6x), mas isso ainda é uma fração do caixa real da loja.
            </Alert>
          </div>
        </div>
      </section>

      <section id="trafego" className="section-alt">
        <div className="container">
          <SectionHead kicker="Parte 3" title="Qualidade do tráfego × oferta">
            Connect Rate de 76% e campanhas com ROAS abaixo de 1: público errado ou página sem apelo?{" "}
            <strong>O tráfego é bom — três provas.</strong>
          </SectionHead>

          <div className="grid-3">
            <Card title="ROAS 10,08x no Catálogo">
              Quando o usuário certo encontra o produto certo, compra a 2–3× o benchmark de moda (3–5x).{" "}
              <strong>Público errado não gera ROAS 10x em nenhuma hipótese.</strong>
            </Card>
            <Card title="A quebra é igual em todos os canais">
              Google Search, Instagram orgânico e e-mail têm o mesmo colapso pós-set/2023. Se fosse clique
              acidental ou público frio do Meta, os canais de alta intenção performariam melhor. Não
              performam.
            </Card>
            <Card title="23,9% ≈ 22,1%">
              O carrinho→checkout do usuário vindo do Meta (23,9%) é igual ao histórico saudável do site
              (22,1%). <strong>O usuário do Meta se comporta como o usuário médio da loja.</strong>
            </Card>
          </div>

          <h3 className="sub-bebas">Onde o problema realmente está</h3>
          <div className="grid-3">
            <Card red title="Connect Rate 76% = imposto de 24%">
              Um em cada quatro cliques pagos não vira página carregada. Com rejeição de 76% em tráfego
              majoritariamente mobile, a causa primária é <strong>velocidade/peso da página</strong> —
              agravada por placements de baixa qualidade (Audience Network) que inflam clique acidental.
            </Card>
            <Card red title="ROAS < 1: dado ruim, não público ruim">
              Com Purchase incompleto (sem CAPI), o algoritmo otimiza demais para AddToCart/LPV — aprende
              a comprar carrinhos baratos, não compradores. E o ROAS medido está subatribuído. Pausar sim,
              mas o motivo é <strong>sinal fraco + página lenta</strong>, não segmentação.
            </Card>
            <Card red title="A oferta tem problema real, porém localizado">
              Add-to-cart de 2,69% e catálogo hiperconcentrado — top 15 SKUs = 24% do faturamento; o
              Scarpin Schutz sozinho fatura 5× o 2º colocado. Páginas de cauda longa não sustentam o
              apelo; devolução de 16,4% denuncia descrição, fotos e medidas fracas.
            </Card>
          </div>

          <div className="mt">
            <Alert t="Síntese">
              <strong>~60% do problema é o site</strong> (velocidade + página de produto),{" "}
              <strong>~40% é o sinal de otimização incompleto (Purchase sem CAPI)</strong>. Público e
              segmentação não são a
              causa.
            </Alert>
          </div>
        </div>
      </section>

      <section id="plano">
        <div className="container">
          <SectionHead kicker="Parte 4" title="Plano de ação integrado — Mídia + CRO">
            <strong style={{ color: "#ff6b72" }}>
              Regra de ouro: nenhuma escala de verba antes da semana 2.
            </strong>{" "}
            Escalar com pixel incompleto e página lenta é comprar mais vazamento.
          </SectionHead>

          <div className="grid-2">
            <div className="plan-col">
              <h3><span style={{ color: "var(--primary)" }}>▸</span> Frente Meta Ads</h3>
              <div className="sub">Onde alocar, o que pausar, como qualificar o clique</div>
              <PlanItem n="1" title="Implementar a Conversions API (CAPI) — 48h">
                Pré-requisito de tudo. Integração nativa Shopify↔Meta, Purchase server-side, validação no
                Events Manager. Impacto: +20–40% de eficiência sem R$ 1 a mais.
              </PlanItem>
              <PlanItem n="2" title="Pausar ROAS < 1 e realocar para o Catálogo">
                100% da verba das campanhas otimizadas para AddToCart vai para o Catálogo Dinâmico
                (10,08x). Após CAPI validada: +20% a cada 3–4 dias, sem resetar o aprendizado.
              </PlanItem>
              <PlanItem n="3" title="Trocar o evento de otimização">
                Meta imediata: Purchase via CAPI. Ponte: InitiateCheckout — nunca AddToCart, que ensina o
                algoritmo a buscar o clique barato, não o comprador.
              </PlanItem>
              <PlanItem n="4" title="Qualificar o clique na origem">
                Remover Audience Network e placements de connect rate baixo; manter Feed/Stories/Reels.
                Preço no criativo filtra curiosos. Meta: Connect Rate &gt; 85%.
              </PlanItem>
              <PlanItem n="5" title="Retargeting de carrinho (semana 3–4)">
                Audiência AddToCart 14d sem Purchase, anúncio dinâmico com o produto exato + urgência.
                15–20% da verba. Custo por compra 30–50% menor que prospecção.
              </PlanItem>
              <PlanItem n="6" title="Advantage+ com os Top 15 SKUs">
                O catálogo concentrado é vantagem: alimentar a campanha com produtos provados — começando
                pelo Scarpin Schutz (39 unidades, zero devolução).
              </PlanItem>
            </div>

            <div className="plan-col">
              <h3><span style={{ color: "var(--primary)" }}>▸</span> Frente E-commerce (CRO)</h3>
              <div className="sub">Reter os usuários que o Meta Ads está trazendo</div>
              <PlanItem dark n="1" title="Corrigir a quebra de set/2023 — 72h">
                Auditar tema e apps de ago–set/2023; testar checkout completo em iOS Safari e Android
                Chrome (erro JS, redirect, tela branca); verificar Checkout Extensibility.
              </PlanItem>
              <PlanItem dark n="2" title="PDP: frete + medidas above the fold">
                Calculadora de frete na página do produto, tabela de medidas com instruções, fotos
                multi-ângulo e vídeo nos Top 15. Ataca add-to-cart (2,69%→4%) e devolução (16,4%→&lt;10% =
                ~R$ 32 mil/ano).
              </PlanItem>
              <PlanItem dark n="3" title="Checkout sem atrito">
                Guest checkout, Shop Pay em destaque, one-page checkout, botão de finalizar visível sem
                scroll no mobile.
              </PlanItem>
              <PlanItem dark n="4" title="Performance mobile — PageSpeed > 60">
                Devolve parte dos 24% de cliques perdidos no connect rate e comprime a rejeição de 76%
                para 60–65% — o que sozinho quase dobra o volume de carrinhos.
              </PlanItem>
              <PlanItem dark n="5" title="E-mail de carrinho abandonado (3 etapas)">
                Canal já validado (R$ 3,6 mil com fluxo mínimo). 1h: lembrete com foto · 24h: prova social
                + estoque · 72h: cupom 5–8%. Cada 1% recuperado ≈ R$ 39 mil/ano.
              </PlanItem>
              <PlanItem dark n="6" title="Frete grátis acima de R$ 500">
                Apenas 10% acima do ticket médio (R$ 454): transforma o frete de fricção em alavanca de
                ticket.
              </PlanItem>
            </div>
          </div>

          <h3 className="sub-bebas" style={{ margin: "52px 0 20px" }}>
            Sequência de 30 dias · KPIs de controle
          </h3>
          <div className="timeline">
            <Week w="SEMANA 01" title="Fundação técnica"
              desc="CAPI + diagnóstico da quebra do checkout + guest checkout."
              kpi="Purchase disparando no Events Manager; checkout testado em mobile." />
            <Week w="SEMANA 02" title="Estancar o vazamento"
              desc="Frete na PDP + PageSpeed + pausar ROAS<1 e realocar para Catálogo."
              kpi="Connect Rate > 85%; rejeição em queda." />
            <Week w="SEMANA 03" title="Escala controlada"
              desc="Catálogo +20%/3–4 dias + retargeting AddToCart."
              kpi="ROAS blended (Shopify ÷ Meta) estável ou subindo." />
            <Week w="SEMANA 04" title="Expansão"
              desc="Advantage+ Top 15 + fluxo de e-mail 3 etapas + LPs Top 5."
              kpi="Carrinho→checkout > 20% rastreado; recuperação > 5%." />
          </div>
        </div>
      </section>

      <section id="design" className="section-alt">
        <div className="container">
          <SectionHead kicker="Parte 5 · A cereja do bolo" title="Design & UX — auditoria do site atual">
            Auditoria feita sobre o <strong>carloskiister.com</strong> (home + página de produto). O tema é
            de 2020 e cada achado abaixo está conectado a uma métrica do diagnóstico —{" "}
            <strong>design aqui não é estética, é conversão</strong>.
          </SectionHead>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>O que encontramos no site</th>
                  <th>Métrica que ele machuca</th>
                  <th className="center">Severidade</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Hero = 3 banners PNG pesados empilhados — 2 deles sem link (clique morto), nenhum com CTA ou proposta de valor", "Rejeição 76,4% · Connect Rate 76%", "Alta"],
                  ["Zoom bloqueado no mobile (user-scalable=0) — cliente de moda não consegue ampliar o produto", "Rejeição mobile · Add-to-cart 2,69%", "Alta"],
                  ["Tabela de medidas é uma foto na galeria; descrição sem medidas nem informação de caimento", "Devolução 16,4% (R$ 99,7 mil perdidos)", "Alta"],
                  ["Contador falso — “283 pessoas visualizando esse produto” — em loja de ticket R$ 454", "Confiança · Checkout→compra", "Alta"],
                  ["Sem parcelamento junto ao preço, sem frete na PDP, sem avaliações/prova social em lugar nenhum", "Abandono de carrinho 77,9%", "Alta"],
                  ["Menu com 38 marcas — 8 apontando para “#” (beco sem saída); slug com erro (“shutz”)", "Rejeição · Navegação", "Média"],
                  ["Home sem hierarquia: 12 vestidos genéricos; o best-seller absoluto (Scarpin Schutz) não aparece", "Add-to-cart 2,69%", "Média"],
                  ["Selos de confiança (“Primeira Troca Grátis”, “6x”) como links vazios, escondidos abaixo da dobra", "Confiança · Conversão", "Média"],
                ].map(([achado, metrica, sev]) => (
                  <tr key={achado}>
                    <td>{achado}</td>
                    <td>{metrica}</td>
                    <td className="center">
                      <span className={`verdict-tag m0 ${sev === "Alta" ? "vt-high" : "vt-mid"}`}>{sev}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt">
            <Alert t="Por que design é a cereja do bolo — e não o bolo">
              A sequência importa: <strong>pixel e checkout primeiro</strong> (sem isso nada é mensurável),{" "}
              <strong>depois o redesign</strong>. Mas os números mostram que o teto de conversão do site
              atual é baixo: um tema de 2020, pesado e sem prova social, sustenta no máximo os 2,69% de
              add-to-cart atuais. O redesign é o que transforma a correção técnica em crescimento composto.
            </Alert>
          </div>

          <h3 className="sub-bebas">Plano de ação de design — 3 sprints</h3>
          <div className="grid-3">
            <div className="plan-col tight">
              <span className="badge badge-red" style={{ marginBottom: 14 }}>Sprint 1 · Semanas 1–2</span>
              <h3 className="smaller">Fundação &amp; performance</h3>
              <div className="sub">Ataca: Connect Rate 76% e rejeição 76%</div>
              <PlanItem dark n="a" title="Migrar para tema Online Store 2.0">
                Tema atual (Dawn/Horizon ou premium de moda), leve e nativo do Checkout Extensibility —
                resolve na raiz o legado de 2020.
              </PlanItem>
              <PlanItem dark n="b" title="Hero único com CTA">
                Substituir os 3 banners PNG empilhados por 1 hero em WebP com proposta de valor
                (&quot;Marcas premium · 6x · 1ª troca grátis&quot;) e CTA para best-sellers. Lazy-load no
                restante.
              </PlanItem>
              <PlanItem dark n="c" title="Liberar zoom + higiene técnica">
                Remover <code>user-scalable=0</code>, eliminar os 8 links mortos do menu, corrigir slugs.
                Meta: PageSpeed mobile &gt; 60.
              </PlanItem>
            </div>

            <div className="plan-col tight">
              <span className="badge badge-red" style={{ marginBottom: 14 }}>Sprint 2 · Semanas 2–3</span>
              <h3 className="smaller">PDP que vende</h3>
              <div className="sub">Ataca: add-to-cart 2,69% e devolução 16,4%</div>
              <PlanItem dark n="a" title="Bloco de compra completo">
                Preço + &quot;6x de R$ XX sem juros&quot; + calculadora de frete por CEP + botão sticky no
                mobile. O custo de entrega deixa de ser surpresa no carrinho.
              </PlanItem>
              <PlanItem dark n="b" title="Guia de medidas interativo">
                Tabela HTML por tamanho + &quot;como medir&quot; + info de caimento na descrição. Tirar a
                tabela da galeria de fotos. Alvo direto nos R$ 99,7 mil de devoluções.
              </PlanItem>
              <PlanItem dark n="c" title="Prova social real, urgência real">
                Remover o contador falso de &quot;283 visualizando&quot;. No lugar: avaliações com foto
                (Judge.me/Loox) e estoque real (&quot;Últimas 2 no tamanho M&quot;).
              </PlanItem>
            </div>

            <div className="plan-col tight">
              <span className="badge badge-red" style={{ marginBottom: 14 }}>Sprint 3 · Semanas 3–4</span>
              <h3 className="smaller">Arquitetura &amp; identidade</h3>
              <div className="sub">Ataca: navegação, recorrência e ticket</div>
              <PlanItem dark n="a" title="Home hierarquizada por dados">
                Ordem: best-sellers (Scarpin + Top 15) → novidades → Sale → marcas. Vitrine &quot;Mais
                vendidos&quot; acima da dobra, com prova social.
              </PlanItem>
              <PlanItem dark n="b" title="Menu enxuto + busca destacada">
                Só marcas com coleção ativa (de 38 para ~26), agrupadas por categoria. Busca com
                autocomplete visível no mobile.
              </PlanItem>
              <PlanItem dark n="c" title="Mini design system">
                Tipografia, botões, cards e selos de confiança padronizados — os selos (&quot;1ª troca
                grátis&quot;) sobem para o header e para a PDP, onde geram conversão.
              </PlanItem>
            </div>
          </div>

          <div className="stat-grid" style={{ marginTop: 36 }}>
            <Stat green n=">60" l="PageSpeed mobile (KPI Sprint 1)" />
            <Stat green n="<65%" l="Taxa de rejeição (KPI Sprint 1–2)" />
            <Stat green n=">4%" l="Add-to-cart (KPI Sprint 2–3)" />
            <Stat green n="<10%" l="Taxa de devolução (KPI Sprint 2)" />
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <span className="badge badge-green" style={{ marginBottom: 22 }}>Projeção conservadora</span>
          <h2>
            DE R$ 195 MIL PARA
            <br />
            R$ 260–290 MIL/ANO
          </h2>
          <p>
            Corrigindo rastreamento + UX mobile + recuperação de carrinho, projeta-se{" "}
            <strong style={{ color: "#fff" }}>+35–50% de faturamento em 12 meses sem aumento de verba</strong>.
            Com a escala do Catálogo 10x após a CAPI, o teto é substancialmente maior.
          </p>
          <a href="#friccao" className="btn btn-primary">Revisar o diagnóstico</a>
        </div>
      </section>

      <footer>
        <div className="container foot-inner">
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Image src="/logo-completa.webp" alt="V4 Company" width={90} height={26} />
            · Diagnóstico Carlos Kiister Store
          </div>
          <div>
            Fontes: Shopify Admin Analytics 2020–2025 + Meta Ads (jun/2023–dez/2025). Estimativas
            sinalizadas no texto.
          </div>
        </div>
      </footer>
    </>
  );
}
