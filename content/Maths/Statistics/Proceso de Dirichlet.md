---
modified: 2026-12-10T19:27:12Z
title: "Proceso de Dirichlet"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Dirichlet Process
 - DP
tags:
 - statistics
 - bayesian
cssclasses:
 - romana
---
La [[Medida de Probabilidad Aleatoria]] más usada es la que sale de romper un palo con fracciones $\operatorname{Beta}(1, \alpha)$. Tiene dos virtudes que ninguna otra tiene juntas: un solo parámetro que controla cuántos átomos importan, y una posterior que es otra vez un proceso de Dirichlet, con una fórmula. Ferguson (1973) la definió de otra forma, pidiendo que la medida de cualquier partición finita sea una Dirichlet; Sethuraman (1994) probó que el palo da lo mismo. Usada como medida de mezcla, da la mezcla con una infinidad de componentes que es el modelo base de `pyrichlet`.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup> <sup><a href="#user-content-fn-inline-3" id="user-content-fnref-inline-3" data-footnote-ref class="internal">3</a></sup>

> Una distribución al azar que se parece a $G$, más o menos según $\alpha$.

> [!theorem] **Definición.** (Proceso de Dirichlet)
>
> Sean $\alpha > 0$ y $G$ una distribución sin átomos en $S$. Sean $v_{1}, v_{2}, \dots \overset{\text{iid}}{\sim} \operatorname{Beta}(1, \alpha)$ y, indep., $\theta_{1}, \theta_{2}, \dots \overset{\text{iid}}{\sim} G$. La medida
> $$
> P = \sum_{j \geq 1} w_{j}\,\delta_{\theta_{j}}, \qquad w_{j} = v_{j}\prod_{l<j}(1 - v_{l})
> $$
> es un **proceso de Dirichlet** con **concentración** $\alpha$ y **medida base** $G$; se escribe $P \sim \operatorname{DP}(\alpha, G)$.

Por la Proposición de stick-breaking de [[Medida de Probabilidad Aleatoria]], los pesos suman $1$ con proba. $1$, y $\operatorname{E}(w_{j}) = \frac{1}{1+\alpha}\left( \frac{\alpha}{1+\alpha} \right)^{j-1}$.

> [!tip|idea]- **Idea Intuitiva.**
>
> $G$ dice dónde caen las barras y $\alpha$ cuántas importan. Con $\alpha$ chico, el primer palo se lleva casi todo: $P$ es casi una sola barra. Con $\alpha$ grande, la masa se reparte en muchísimas barras chicas, y $P$ se parece cada vez más a $G$ (aunque siga siendo discreta).
>
> %% Pendiente: figura SVG de realizaciones de DP(α, N(0,1)) con α = 1 y α = 10. %%

> [!theorem] **Teorema.** (Ferguson; Sethuraman)
>
> $P \sim \operatorname{DP}(\alpha, G)$ sii para toda partición finita $B_{1}, \dots, B_{k}$ de $S$,
> $$
> \big( P(B_{1}), \dots, P(B_{k}) \big) \sim \operatorname{Dir}\big( \alpha G(B_{1}), \dots, \alpha G(B_{k}) \big)
> $$
> (con la convención de que una entrada con parámetro $0$ vale $0$).

> [!proof]- **Proof.**
>
> La definición de Ferguson es la condición sobre particiones; que exista una medida aleatoria con esas leyes y que el palo la cumpla son resultados de Ferguson (1973) y Sethuraman (1994). No los probamos; ver Müller §2.1.1 y Orbanz §2.3. $\blacksquare$

> [!theorem] **Corolario.** (Media y varianza)
>
> Si $P \sim \operatorname{DP}(\alpha, G)$, para todo $B$,
> $$
> \operatorname{E}\big( P(B) \big) = G(B), \qquad \operatorname{Var}\big( P(B) \big) = \frac{G(B)\big( 1 - G(B) \big)}{1 + \alpha}
> $$

> [!proof]- **Proof.**
>
> Con la partición $\{ B, B^{c} \}$, el Teorema da $P(B) \sim \operatorname{Beta}(a, b)$ con $a = \alpha G(B)$ y $b = \alpha(1 - G(B))$, $a + b = \alpha$. Por la [[Distribucion Beta]],
> $$
> \begin{gather}
> \operatorname{E}\big( P(B) \big) = \frac{a}{a + b} = G(B) \\[0.5em]
> \operatorname{Var}\big( P(B) \big) = \frac{ab}{(a+b)^{2}(a+b+1)} = \frac{G(B)\big( 1 - G(B) \big)}{1 + \alpha}
> \end{gather}
> $$
> $\blacksquare$

> [!observation]+ **Observación.** (El papel de $\alpha$)
>
> 1. **$\alpha \to \infty$:** $\operatorname{Var}(P(B)) \to 0$, así que $P(B) \to G(B)$: el proceso se pega a la medida base. Por eso Müller llama a $\alpha$ la **precisión**.
> 2. **$\alpha \to 0$:** dos observaciones de $P$ coinciden con proba. $\frac{1}{1+\alpha} \to 1$ (ver [[Particiones Aleatorias Intercambiables]]): casi todo cae en un átomo.
> 3. La media $G$ no cambia con $\alpha$: $\alpha$ solo mueve qué tanto se aleja cada realización de su promedio. La primera Proposición de [[Medida de Probabilidad Aleatoria]] ya decía que $\operatorname{E}P = G$ para cualquier species sampling.

### La posterior

> [!theorem] **Teorema.** (Ferguson: el DP es conjugado)
>
> Si $P \sim \operatorname{DP}(\alpha, G)$ y, dado $P$, $\phi_{1}, \dots, \phi_{n} \overset{\text{iid}}{\sim} P$, ent.
> $$
> P \mid \phi_{1}, \dots, \phi_{n} \sim \operatorname{DP}\left( \alpha + n,\ \frac{\alpha}{\alpha + n}\,G + \frac{n}{\alpha + n}\,\widehat{P}_{n} \right)
> $$
> donde $\widehat{P}_{n} = \frac{1}{n}\sum_{i=1}^{n} \delta_{\phi_{i}}$ es la [[Distribucion Empirica|distribución empírica]] de las $\phi_{i}$. Aquí la medida base de la posterior tiene átomos; la definición por particiones del Teorema anterior sigue valiendo.

> [!proof]- **Proof.**
>
> **Borrador.** Para una partición $B_{1}, \dots, B_{k}$, el vector $(P(B_{1}), \dots, P(B_{k}))$ es Dirichlet, y saber en qué conjunto cayó cada $\phi_{i}$ es una muestra categórica de ese vector. Por la conjugación Dirichlet–categórica de [[Mezclas Gaussianas Bayesianas]], la posterior es $\operatorname{Dir}(\alpha G(B_{l}) + \#\{ i : \phi_{i} \in B_{l} \})$, que es la condición de Ferguson para la base $\alpha G + \sum_{i}\delta_{\phi_{i}}$. Lo que falta (que condicionar en las $\phi_{i}$ exactas y no solo en los conjuntos dé lo mismo) es el argumento de Ferguson; ver Orbanz, Teo. 2.3, y Müller, Result 1. $\blacksquare$

> [!theorem] **Corolario.** (Media posterior y predictiva)
>
> En la situación anterior, para todo $A$,
> $$
> \begin{align}
> P(\phi_{n+1} \in A \mid \phi_{1}, \dots, \phi_{n}) &= \operatorname{E}\big( P(A) \mid \phi_{1}, \dots, \phi_{n} \big) \\[0.5em]
> &= \frac{\alpha}{\alpha + n}\,G(A) + \frac{1}{\alpha + n}\sum_{i=1}^{n} \delta_{\phi_{i}}(A)
> \end{align}
> $$

> [!proof]- **Proof.**
>
> La segunda igualdad es el Corolario de media aplicado a la posterior. Para la primera, dado $P$ la nueva $\phi_{n+1}$ es indep. de las anteriores con ley $P$, así que $P(\phi_{n+1} \in A \mid P, \phi_{1}, \dots, \phi_{n}) = P(A)$; promediando sobre $P$ dada la muestra se obtiene la esperanza condicional. $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. La media posterior es un promedio entre la prior $G$ y la [[Distribucion Empirica]], con pesos $\alpha$ y $n$: $\alpha$ vale como "$\alpha$ datos previos". Es la misma forma que la media de la Beta–Bernoulli en [[Inferencia Bayesiana]].
> 2. La predictiva dice: con proba. $\frac{n}{\alpha + n}$ la siguiente repite un valor ya visto, y con proba. $\frac{\alpha}{\alpha + n}$ es nueva. Mirando solo quién repite con quién, esto es el [[Proceso del Restaurante Chino]].
> 3. Usado directo como modelo de los datos, el DP es discreto y no sirve para densidades (Orbanz, cap. 8). Por eso se usa como **medida de mezcla**: $f = \int \operatorname{N}(\cdot \mid \theta)\,P(d\theta)$ con $P \sim \operatorname{DP}(\alpha, G)$, la [[Mezclas de Procesos de Dirichlet|mezcla de proceso de Dirichlet]]. En ella los $\phi_{i}$ son los parámetros (no observados) de la componente de cada dato, y la posterior se simula con el [[Muestreo de Gibbs]].

> [!example]- **Ejemplo 1.** (Cuánto se aleja de la base)
>
> Sea $G = \operatorname{N}(0,1)$ y $B = (-\infty, 0]$, así que $G(B) = \frac{1}{2}$. Por el Corolario, $\operatorname{sd}(P(B)) = \sqrt{\frac{1/4}{1 + \alpha}}$:
> - $\alpha = 1$: $\operatorname{sd} \approx 0.35$; $P(B)$ puede ser casi cualquier número en $[0,1]$.
> - $\alpha = 100$: $\operatorname{sd} \approx 0.05$; $P(B)$ casi siempre está entre $0.4$ y $0.6$.

> [!Info]- **Nota!** (Otras notaciones)
>
> Müller escribe $\operatorname{DP}(M G_{0})$, juntando la concentración $M$ y la base $G_{0}$ en una sola medida $M G_{0}$ de masa total $M$; Gelman usa $\operatorname{DP}(\alpha P_{0})$; Orbanz $\operatorname{DP}(\alpha, G_{0})$ con $\Theta$ para la medida y $C_{k}$, $\Phi_{k}$ para pesos y átomos. A la ley de los pesos $(w_{j})$ en el orden del palo se le llama $\operatorname{GEM}(\alpha)$, y a la de los pesos ordenados de mayor a menor, Poisson–Dirichlet $\operatorname{PD}(\alpha)$ (Orbanz, Obs. 2.10).

---
Se usa en: [[Escuela AME]] (`DirichletProcessMixture(alpha=...)` de `pyrichlet`, el modelo con el que empieza el curso; $\alpha$ es el parámetro que mueve el número de grupos a priori).

Siguiente: [[Proceso del Restaurante Chino]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Peter Orbanz, *Lecture Notes on Bayesian Nonparametrics*, cap. 2, §2.3–2.4 (pp. 8–11). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Peter Müller et al., *Bayesian Nonparametric Data Analysis*, cap. 2, §2.1 (pp. 7–10). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-3">

Andrew Gelman et al., *Bayesian Data Analysis* (3a ed.), cap. 23, §23.2–23.3 (pp. 546–557). <a href="#user-content-fnref-inline-3" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
