---
modified: 2026-12-10T19:27:12Z
title: "Modelos de Pesos por Stick-Breaking"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Modelos de Pesos
 - Weight Models
 - Proceso Geométrico
 - Beta-en-Beta
 - Beta-en-Dirichlet
 - Proceso Beta-Binomial
tags:
 - statistics
 - bayesian
cssclasses:
 - romana
---
En una mezcla $f = \sum_{j} w_{j}\,k(\cdot \mid \theta_{j})$ con átomos $\theta_{j} \overset{\text{iid}}{\sim} G$, todo lo que distingue a un modelo de otro es la **prior de los pesos**: cómo decaen, cuántos importan y, con eso, cuántos grupos favorece el modelo (ver [[Particiones Aleatorias Intercambiables]]). Casi todos los modelos de `pyrichlet` construyen los pesos rompiendo un palo, $w_{j} = v_{j}\prod_{l<j}(1 - v_{l})$, y solo cambian la **ley de las fracciones** $v_{j}$. El [[Proceso de Dirichlet]] usa fracciones indep. e idénticas; en el otro extremo, el proceso geométrico usa la misma fracción para todas. Los demás modelos viven entre esos dos.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup> <sup><a href="#user-content-fn-inline-3" id="user-content-fnref-inline-3" data-footnote-ref class="internal">3</a></sup>

> El modelo de pesos es la ley de los palos.

> [!tip|idea]- **Idea Intuitiva.**
>
> Fracciones grandes al principio dejan poco palo para después: pocos pesos grandes y pocos grupos. Fracciones chicas reparten el palo en muchos pedazos: muchos grupos. Si las fracciones dependen unas de otras, los pesos vecinos se parecen.
>
> %% Pendiente: figura SVG con una realización de los pesos de cada modelo (DP, geométrico, beta-binomial), lado a lado. %%

### Lo que todos comparten

> [!theorem] **Proposición.** (Posterior de palos indep.)
>
> Sean $v_{j} \sim \operatorname{Beta}(a_{j}, b_{j})$ indep. y, dados los pesos, asignaciones $d_{1}, \dots, d_{n}$ indep. con $P(d_{i} = j) = w_{j}$. Con $n_{j} = \#\{ i : d_{i} = j \}$ y $m_{j} = \#\{ i : d_{i} > j \}$,
> $$
> v_{j} \mid d_{1}, \dots, d_{n} \sim \operatorname{Beta}(a_{j} + n_{j},\ b_{j} + m_{j}) \quad \text{indep.}
> $$

> [!proof]- **Proof.**
>
> Como $w_{j} = v_{j}\prod_{l<j}(1 - v_{l})$, cada dato con $d_{i} = j$ aporta un factor $v_{j}$ y un factor $(1 - v_{l})$ por cada $l < j$. Juntando por palo,
> $$
> \prod_{i} w_{d_{i}} = \prod_{j} v_{j}^{\,n_{j}}(1 - v_{j})^{m_{j}}
> $$
> porque $1 - v_{j}$ aparece una vez por cada dato que "pasó" el palo $j$. Multiplicando por la prior, que también se factoriza en $j$, cada $v_{j}$ queda con el núcleo de $\operatorname{Beta}(a_{j} + n_{j}, b_{j} + m_{j})$, sin mezclarse con los demás. $\blacksquare$

Es la Beta–Bernoulli de [[Inferencia Bayesiana]] palo por palo: el palo $j$ es un "éxito" para los datos que se quedan en $j$ y un "fracaso" para los que siguen. Con $a_{j} = 1$, $b_{j} = \alpha$ es el paso de los pesos del [[Muestreo de Gibbs]] para el proceso de Dirichlet (en el código, `a_c` y `b_c` son $n_{j}$ y $m_{j}$).

### El proceso geométrico

> [!theorem] **Definición.** (Proceso geométrico)
>
> Sea $p \sim \operatorname{Beta}(a, b)$ y $v_{j} = p$ para todo $j$. Ent.
> $$
> w_{j} = p\,(1 - p)^{j-1}
> $$
> i.e. los pesos son la función de masa de una [[Distribucion Geometrica|geométrica]] con parámetro aleatorio $p$.

> [!theorem] **Proposición.**
>
> 1. Los pesos son estrictamente decrecientes: $w_{1} > w_{2} > \cdots$ (si $0 < p < 1$).
> 2. Dadas las asignaciones, $p \mid d_{1}, \dots, d_{n} \sim \operatorname{Beta}\Big( a + n,\ b + \sum_{i=1}^{n}(d_{i} - 1) \Big)$.

> [!proof]- **Proof.**
>
> 1. $\frac{w_{j+1}}{w_{j}} = 1 - p < 1$.
> 2. $\prod_{i} w_{d_{i}} = p^{n}(1 - p)^{\sum_{i}(d_{i} - 1)}$; por la prior $p^{a-1}(1-p)^{b-1}$, la posterior tiene el núcleo de la Beta del enunciado. $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. Hay **una sola** cantidad aleatoria en los pesos, así que la posterior es simple y el ajuste rápido. Es la fórmula de las diapositivas, que indexan las componentes desde $0$ (por eso escriben $j_{i} - 1$).
> 2. Como los pesos están ordenados, no hay cambio de etiquetas en los pesos: la componente $1$ siempre es la más pesada.
> 3. Si $p$ es chico, **todos** los pesos son $\leq p$: hay proba. positiva de que todos sean arbitrariamente chicos, que es la condición de soporte completo de las diapositivas (ver [[Medida de Probabilidad Aleatoria]]). Las diapositivas lo recomiendan para estimar densidades rápido y lo marcan como más débil para agrupar.

### Entre el Dirichlet y el geométrico

Los tres modelos siguientes tienen un parámetro que interpola: en un extremo las fracciones son indep. $\operatorname{Beta}(1, \alpha)$ (el proceso de Dirichlet) y en el otro son todas iguales (un proceso geométrico).

> [!theorem] **Definición.** (Beta-en-Beta)
>
> Sean $x \in [0, 1)$, $\kappa = \frac{x}{1 - x}$ y $p \sim \operatorname{Beta}(a, b)$. Dado $p$, las fracciones son indep. con
> $$
> v_{j} \mid p \sim \operatorname{Beta}\big( 1 + \kappa p,\ \alpha + \kappa(1 - p) \big)
> $$
> Con $x = 0$ es $\operatorname{Beta}(1, \alpha)$: el proceso de Dirichlet. Con $x = 1$, `pyrichlet` toma $v_{j} = p$: el geométrico.

> [!theorem] **Proposición.** (Palos intercambiables)
>
> En Beta-en-Beta, las fracciones $v_{1}, v_{2}, \dots$ son [[Intercambiabilidad|intercambiables]] y, para $i \neq j$, $\operatorname{Cov}(v_{i}, v_{j}) = \operatorname{Var}\big( \operatorname{E}(v_{1} \mid p) \big) \geq 0$.

> [!proof]- **Proof.**
>
> Son indep. e idénticamente distribuidas dado $p$, así que son intercambiables por la Proposición de [[Intercambiabilidad]]. Con $m(p) = \operatorname{E}(v_{1} \mid p)$, por la indep. condicional $\operatorname{E}(v_{i}v_{j}) = \operatorname{E}\big( m(p)^{2} \big)$ y $\operatorname{E}(v_{i}) = \operatorname{E}\big( m(p) \big)$, ent. $\operatorname{Cov}(v_{i}, v_{j}) = \operatorname{Var}\big( m(p) \big)$. Es la misma cuenta que $\operatorname{Cov}(Y_{i}, Y_{j}) = \operatorname{Var}(\theta)$ de la moneda. $\blacksquare$

> [!theorem] **Definición.** (Beta-en-Dirichlet)
>
> Sean $\alpha > 0$ y $a \geq 0$. Sea $Q \sim \operatorname{DP}\big( a, \operatorname{Beta}(1, \alpha) \big)$ y, dado $Q$, $v_{1}, v_{2}, \dots \overset{\text{iid}}{\sim} Q$. En la práctica se sortean con el [[Proceso del Restaurante Chino|restaurante chino]] de concentración $a$: cada palo nuevo repite el valor de uno anterior o saca uno nuevo de $\operatorname{Beta}(1, \alpha)$.

> [!observation]+ **Observación.**
>
> 1. Como $Q$ es discreta, los valores de los palos **se repiten**: dos palos coinciden con proba. $\frac{1}{1 + a}$ (ver [[Particiones Aleatorias Intercambiables]]). También son intercambiables, por la misma razón que en Beta-en-Beta.
> 2. Con $a = 0$ todos los palos son iguales a $v_{1} \sim \operatorname{Beta}(1, \alpha)$: un geométrico con $p \sim \operatorname{Beta}(1, \alpha)$. Con $a \to \infty$, $Q \to \operatorname{Beta}(1, \alpha)$ y los palos se vuelven indep.: el proceso de Dirichlet.

> [!theorem] **Definición.** (Beta-binomial)
>
> Sean $\alpha > 0$ y $N \in \mathbb{N}$. Con $v_{0} \sim \operatorname{Beta}(1, \alpha)$, para $j = 1, 2, \dots$
> $$
> B_{j} \mid v_{j-1} \sim \operatorname{Bin}(N, v_{j-1}), \qquad v_{j} \mid B_{j} \sim \operatorname{Beta}(1 + B_{j},\ \alpha + N - B_{j})
> $$
> Las fracciones forman una cadena de Markov: cada una depende solo de la anterior.

> [!theorem] **Proposición.** (Cada palo es $\operatorname{Beta}(1, \alpha)$)
>
> En el modelo beta-binomial, $v_{j} \sim \operatorname{Beta}(1, \alpha)$ para todo $j$.

> [!proof]- **Proof.**
>
> Por inducción; vale para $v_{0}$. Si $v_{j-1} \sim \operatorname{Beta}(1, \alpha)$, el par $(v_{j-1}, B_{j})$ es el modelo Beta–Binomial de [[Inferencia Bayesiana]] con prior $\operatorname{Beta}(1, \alpha)$, y $\operatorname{Beta}(1 + B_{j}, \alpha + N - B_{j})$ es **exactamente** la posterior de $v_{j-1}$ dado $B_{j}$. Así que $v_{j}$ tiene la ley de "sortear el dato $B_{j}$ de su marginal y luego el parámetro de su posterior", y eso da la prior: para todo $A$,
> $$
> P(v_{j} \in A) = \sum_{b} P(B_{j} = b)\,P(v_{j-1} \in A \mid B_{j} = b) = P(v_{j-1} \in A)
> $$
> $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. Cada palo tiene la ley del proceso de Dirichlet, pero ya no son indep.: palos vecinos se parecen, así que los pesos pueden decaer despacio o de forma irregular. (Verificado: tras $5$ pasos con $N = 10$, media $0.500$ y varianza $0.0833$, las de $\operatorname{Beta}(1,1)$.)
> 2. Con $N = 0$, $B_{j} = 0$ y los palos son indep. $\operatorname{Beta}(1, \alpha)$: el proceso de Dirichlet. Con $N$ grande, $v_{j} \approx v_{j-1}$: casi un geométrico.
> 3. `pyrichlet` tiene además un modelo **beta-Bernoulli**: con proba. $p$ el palo siguiente es nuevo ($\operatorname{Beta}(1, \alpha)$) y si no repite el anterior; $p = 1$ es el proceso de Dirichlet y $p = 0$ un geométrico.

### Modelos finitos

> [!observation]+ **Observación.** (Sin romper palos)
>
> Si el número de componentes $K$ es conocido o es una cota:
> 1. **Dirichlet:** $w \sim \operatorname{Dir}(\alpha, \dots, \alpha)$ (ver [[Mezclas Gaussianas Bayesianas]]). Con $\alpha$ chico vacía las componentes que sobran.
> 2. **Pesos iguales:** $w_{j} = \frac{1}{K}$, la mezcla finita clásica con proporciones fijas.
> 3. **Pesos por frecuencia:** $w_{j}$ fijos, tomados de las frecuencias observadas de los grupos.

### Cuántos grupos favorece cada modelo

> [!example]- **Ejemplo 1.** (Número de grupos a priori con $n = 100$)
>
> Simulando $1\,500$ veces los pesos con las clases de `pyrichlet` (truncando en $3\,000$ palos) y luego $100$ asignaciones, el número de grupos distintos $K_{100}$:
>
> | Modelo (parámetros de `pyrichlet`) | media | desv. est. |
> |---|---|---|
> | Dirichlet, `alpha=1` | $5.1$ | $1.9$ |
> | beta-Bernoulli, `p=0.5, alpha=1` | $5.9$ | $2.6$ |
> | beta-en-Dirichlet, `a=1, alpha=1` | $7.1$ | $5.0$ |
> | beta-binomial, `n=10, alpha=1` | $7.3$ | $4.1$ |
> | beta-en-beta, `x=0.5, alpha=1` | $8.4$ | $2.4$ |
> | geométrico, `a=1, b=1` | $12.0$ | $14.7$ |
> | Pitman–Yor, `alpha=1, pyd=0.5` | $16.9$ | $8.5$ |
>
> El geométrico tiene una dispersión enorme: con $p \sim \operatorname{Unif}(0,1)$, un $p$ chico da muchísimos grupos y uno grande, casi uno solo. Para Pitman–Yor, ver la Observación siguiente.

> [!observation]+ **Observación.** (Pitman–Yor en `pyrichlet`)
>
> El código de `pyrichlet` sortea el palo $j$ de Pitman–Yor como $\operatorname{Beta}\big( 1 - \sigma,\ \alpha + (j-1)\sigma \big)$, con $j$ desde $1$, mientras que la definición estándar (Pitman, Orbanz y las diapositivas) usa $\alpha + j\sigma$. Ent. `PitmanYorMixture(alpha=a, pyd=s)` es el $\operatorname{PY}(\sigma, \alpha)$ estándar con concentración $\alpha = a - s$: con `alpha=1, pyd=0.5`, $\operatorname{E}(K_{100}) \approx 16.8$ en lugar de $20.7$ (ver [[Proceso de Pitman-Yor]]).

---
Se usa en: [[Escuela AME]] (las clases de mezclas de `pyrichlet` son estos modelos; las diapositivas hablan de nueve documentadas, y el paquete trae diez: `DirichletProcessMixture`, `PitmanYorMixture`, `GeometricProcessMixture`, `BetaInBetaMixture`, `BetaInDirichletMixture`, `BetaBinomialMixture`, `BetaBernoulliMixture`, `DirichletDistributionMixture`, `EqualWeightedMixture`, `FrequencyWeightedMixture`).

Siguiente: [[Mezclas de Procesos de Dirichlet]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Diapositivas del curso (sección *Weight models*) y código de `pyrichlet` 0.0.9, módulo `weight_models`. <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Peter Müller et al., *Bayesian Nonparametric Data Analysis*, cap. 2, §2.5.2 (pp. 27–28). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-3">

Peter Orbanz, *Lecture Notes on Bayesian Nonparametrics*, cap. 2, §2.3 (pp. 8–10). <a href="#user-content-fnref-inline-3" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
