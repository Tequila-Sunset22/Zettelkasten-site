---
modified: 2026-12-10T19:27:12Z
title: "Proceso de Pitman-Yor"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Pitman-Yor Process
 - Proceso de Dirichlet de Dos Parámetros
 - Poisson-Dirichlet de Dos Parámetros
tags:
 - statistics
 - bayesian
cssclasses:
 - romana
---
En el [[Proceso de Dirichlet]] el número de grupos crece como $\alpha\log n$: muy despacio, y con pocas mesas chicas. Muchos datos reales no son así: frecuencias de palabras, especies raras, tamaños de ciudades. Ahí aparecen grupos nuevos sin parar, con una cola larga de grupos de uno o dos elementos (una **ley de potencias**). El proceso de Pitman–Yor agrega un **descuento** $\sigma$: cada mesa ocupada le cede $\sigma$ a la mesa nueva. Con eso los grupos crecen como $n^{\sigma}$ y una fracción $\sigma$ de ellos son de un solo elemento. Con $\sigma = 0$ es el proceso de Dirichlet.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup>

> Cada mesa ocupada le presta un poco a la mesa vacía.

> [!theorem] **Definición.** (Proceso de Pitman–Yor)
>
> Sean $0 \leq \sigma < 1$, $\alpha > -\sigma$ y $G$ sin átomos. Con $v_{j} \sim \operatorname{Beta}(1 - \sigma,\ \alpha + j\sigma)$ indep. y $\theta_{j} \overset{\text{iid}}{\sim} G$ indep. de los $v_{j}$,
> $$
> P = \sum_{j \geq 1} w_{j}\,\delta_{\theta_{j}}, \qquad w_{j} = v_{j}\prod_{l<j}(1 - v_{l})
> $$
> es un **proceso de Pitman–Yor** $\operatorname{PY}(\sigma, \alpha, G)$, con **descuento** $\sigma$ y **concentración** $\alpha$. Con $\sigma = 0$ es $\operatorname{DP}(\alpha, G)$.

> [!observation]+ **Observación.**
>
> 1. Los pesos suman $1$: $\operatorname{E}(v_{j}) = \frac{1 - \sigma}{1 + \alpha + (j-1)\sigma}$ y la serie de esos términos diverge (se comporta como $\sum \frac{1}{j}$), así que aplica la Proposición de stick-breaking de [[Medida de Probabilidad Aleatoria]].
> 2. Con $\sigma > 0$, el segundo parámetro de los palos crece con $j$: los palos tardíos son cada vez más chicos, pero decaen más **lento** que en el DP (como potencia, no geométricamente), y por eso quedan muchos pesos chicos que importan.

### El restaurante con descuento

> [!theorem] **Definición.** (Restaurante de dos parámetros)
>
> Si hay $n$ clientes en $k$ mesas con $n_{1}, \dots, n_{k}$ clientes, el cliente $n+1$
> $$
> \begin{gather}
> \text{se sienta en la mesa } j \text{ con proba. } \frac{n_{j} - \sigma}{\alpha + n} \\[0.5em]
> \text{abre mesa nueva con proba. } \frac{\alpha + k\sigma}{\alpha + n}
> \end{gather}
> $$
> (suman $1$: $\sum_{j}(n_{j} - \sigma) + \alpha + k\sigma = n + \alpha$). Es la partición que induce $\operatorname{PY}(\sigma, \alpha, G)$ (Pitman, Teo. 3.2; Orbanz §2.8).

> [!tip|idea]- **Idea Intuitiva.**
>
> A cada mesa se le quita $\sigma$ de su atractivo y todo lo quitado se suma a la mesa nueva. Una mesa con un solo cliente pierde mucho en proporción ($1 - \sigma$ contra $1$), así que le cuesta crecer; una mesa grande casi no lo nota. Resultado: unas pocas mesas grandes y muchísimas de uno.

> [!theorem] **Teorema.** (EPPF de Pitman)
>
> Con $(x)^{(m)} := x(x+1)\cdots(x+m-1)$ y $(x)^{(0)} = 1$, la partición de $n$ clientes tiene
> $$
> p(n_{1}, \dots, n_{k}) = \frac{\prod_{i=1}^{k-1}(\alpha + i\sigma)\ \prod_{j=1}^{k}(1 - \sigma)^{(n_{j} - 1)}}{(\alpha + 1)^{(n-1)}}
> $$
> En particular es intercambiable.

> [!proof]- **Proof.**
>
> Igual que en el [[Proceso del Restaurante Chino]]: multiplicamos las probas. de cada llegada. El cliente $1$ aporta $1$, y el cliente $m+1$ (para $m = 1, \dots, n-1$) tiene denominador $\alpha + m$: en total $(\alpha + 1)^{(n-1)}$. En el numerador, la mesa número $i+1$ se abre cuando hay $i$ mesas, y aporta $\alpha + i\sigma$ ($i = 1, \dots, k-1$; la primera mesa ya contó). En la mesa $j$, el cliente que llega cuando hay $m$ sentados aporta $m - \sigma$, para $m = 1, \dots, n_{j} - 1$: en total $(1 - \sigma)(2 - \sigma)\cdots(n_{j} - 1 - \sigma) = (1 - \sigma)^{(n_{j} - 1)}$. Nada de esto depende del orden de llegada, solo de los tamaños. $\blacksquare$

> [!observation]+ **Observación.**
>
> Con $\sigma = 0$: $\prod_{i=1}^{k-1}\alpha = \alpha^{k-1}$ y $(1)^{(n_{j}-1)} = (n_{j} - 1)!$, que es la EPPF del proceso de Dirichlet en la forma de Müller.

### Cuántas mesas

> [!theorem] **Proposición.** (Recurrencia para el número de mesas)
>
> Con $K_{n}$ el número de mesas,
> $$
> \operatorname{E}(K_{n+1}) = \operatorname{E}(K_{n}) + \frac{\alpha + \sigma\,\operatorname{E}(K_{n})}{\alpha + n}, \qquad K_{1} = 1
> $$

> [!proof]- **Proof.**
>
> $K_{n+1} = K_{n} + B_{n}$ con $B_{n}$ la indicadora de mesa nueva, y $\operatorname{E}(B_{n} \mid \text{historia}) = \frac{\alpha + \sigma K_{n}}{\alpha + n}$, que es **lineal** en $K_{n}$. Tomando esperanza (propiedad de torre) sale la recurrencia. $\blacksquare$

A diferencia del DP, aquí las $B_{n}$ ya no son indep.: abrir mesas hace más probable abrir más.

> [!theorem] **Teorema.** (Crecimiento como potencia; Pitman)
>
> Si $0 < \sigma < 1$, ent. $\frac{K_{n}}{n^{\sigma}} \to S_{\sigma}$ con proba. $1$, para una v.a. $S_{\sigma} > 0$, y
> $$
> \operatorname{E}(K_{n}) \sim \frac{\Gamma(\alpha + 1)}{\sigma\,\Gamma(\alpha + \sigma)}\,n^{\sigma}
> $$
> Además, la fracción de mesas con exactamente un cliente tiende a $\sigma$.

> [!proof]- **Proof.**
>
> Pitman, Teo. 3.8 (con martingalas) y Lema 3.11; no lo probamos aquí. $\blacksquare$

> [!example]- **Ejemplo 1.** (Dirichlet contra Pitman–Yor)
>
> Con $\alpha = 1$, $\operatorname{E}(K_{n})$ por la recurrencia (entre paréntesis la asíntota del Teorema):
>
> | | $n = 100$ | $n = 1\,000$ | $n = 10\,000$ |
> |---|---|---|---|
> | DP ($\sigma = 0$) | $5.2$ | $7.5$ | $9.8$ |
> | $\sigma = 0.25$ | $10.0$ ($14.0$) | $20.8$ ($24.8$) | $40.1$ ($44.1$) |
> | $\sigma = 0.5$ | $20.7$ ($22.6$) | $69.4$ ($71.4$) | $223.7$ ($225.7$) |
>
> Multiplicar los datos por $10$ multiplica las mesas por $10^{\sigma}$ (por $\approx 3.2$ con $\sigma = 0.5$), en lugar de sumar una constante. Simulando $20$ restaurantes con $n = 5\,000$, la fracción de mesas de un cliente fue $0.255$ con $\sigma = 0.25$ y $0.502$ con $\sigma = 0.5$.

> [!observation]+ **Observación.** (Cuándo usarlo)
>
> 1. Pitman–Yor es mejor cuando se esperan **muchos grupos chicos** o cuando el número de grupos debe crecer rápido con los datos. Para pocos grupos grandes y bien separados, el DP suele bastar.
> 2. Igual que el DP, supone una infinidad de grupos: no recupera un $K$ finito verdadero (Miller y Harrison; ver [[Componentes de una Mezcla vs. Grupos Reales]]).
> 3. Pitman también permite $\sigma < 0$ con $\alpha = K\lvert\sigma\rvert$: el número de mesas queda acotado por $K$ y se recupera una Dirichlet simétrica finita (Pitman §3.2).

> [!Info]- **Nota!** (Otras notaciones)
>
> Las diapositivas llaman $d$ al descuento, pero aquí $d_{i}$ ya son las asignaciones, por eso usamos $\sigma$; en `pyrichlet` es el argumento `pyd`. Orbanz escribe $d$ y lo llama "diversity parameter". Pitman (y la literatura de probabilidad) escribe $(\alpha, \theta)$ con $\alpha$ el **descuento** y $\theta$ la concentración: al revés que aquí (Orbanz lo advierte en §2.8). A la ley de los pesos se le llama $\operatorname{GEM}(\alpha, \sigma)$ y a la de los pesos ordenados, Poisson–Dirichlet de dos parámetros.

> [!observation]+ **Observación.** (La parametrización de `pyrichlet`)
>
> El código de `pyrichlet` 0.0.9 sortea el palo $j$ como $\operatorname{Beta}\big( 1 - \sigma,\ \alpha + (j-1)\sigma \big)$, con $j$ desde $1$: un índice corrido respecto a la Definición (y a las diapositivas). Ent. `PitmanYorMixture(alpha=a, pyd=s)` es el $\operatorname{PY}(\sigma, \alpha)$ de esta nota con $\sigma = s$ y $\alpha = a - s$. Con `alpha=1, pyd=0.5`, $\operatorname{E}(K_{100}) \approx 16.8$ (la recurrencia con $\alpha = 0.5$), no $20.7$; una simulación con las clases del paquete dio $16.9$. Su validación pide $a > -s$, pero en su parametrización lo necesario es $a > 0$.

---
Se usa en: [[Escuela AME]] (`PitmanYorMixture(alpha=..., pyd=...)` de `pyrichlet`: "muchos grupos chicos; el número de grupos crece más rápido").

Siguiente: [[Modelos de Pesos por Stick-Breaking]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Peter Orbanz, *Lecture Notes on Bayesian Nonparametrics*, cap. 2, §2.8 (pp. 17–19). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Jim Pitman, *Combinatorial Stochastic Processes*, cap. 3, §3.2–3.3 (pp. 62–73). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
