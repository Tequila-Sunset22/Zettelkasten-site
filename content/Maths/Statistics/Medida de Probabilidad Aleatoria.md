---
modified: 2026-12-10T19:27:12Z
title: "Medida de Probabilidad Aleatoria"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Random Probability Measure
 - Medida Aleatoria Discreta
 - Species Sampling
tags:
 - statistics
 - bayesian
cssclasses:
 - romana
---
El [[Teorema de de Finetti]] dice que datos intercambiables salen de una distribución $Q$ **desconocida**, y que la prior es una ley $\Pi$ sobre $Q$. En [[Mezclas Gaussianas]] vimos que, si $Q$ es una mezcla, toda su información está en la medida de mezcla $P = \sum_{j} w_{j}\,\delta_{\theta_{j}}$. Juntando las dos cosas: para hacer bayesiana una mezcla hay que volver aleatorios los pesos y los átomos de $P$, i.e. hay que construir una **distribución escogida al azar**. Eso es una medida de probabilidad aleatoria, y escoger su ley es escoger el modelo: cada clase de `pyrichlet` es una forma distinta de sortear los pesos.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup>

> Una medida aleatoria es una distribución que sale de un experimento.

> [!tip|idea]- **Idea Intuitiva.**
>
> Una v.a. es un número que depende del azar; una medida aleatoria es una **distribución completa** que depende del azar. Cada vez que corremos el experimento sale otra distribución: otros pesos y otros lugares para las barras.
>
> %% Pendiente: figura SVG con tres realizaciones de una medida discreta aleatoria (barras de alturas w_j en lugares θ_j). %%

> [!theorem] **Definición.** (Medida de probabilidad aleatoria)
>
> Sea $(\Omega, \mathscr{F}, P)$ un espacio de proba. y $S$ un espacio (p. ej. $\mathbb{R}^{d}$). Una **medida de probabilidad aleatoria** en $S$ es una función $\omega \mapsto Q_{\omega}$ tq.
> 1. para cada $\omega$, $Q_{\omega}$ es una medida de proba. en $S$, y
> 2. para cada conjunto $A \subseteq S$ (de Borel), $Q(A) : \omega \mapsto Q_{\omega}(A)$ es una v.a.
>
> Su **ley** $\Pi$ es la distribución de $Q$, i.e. una distribución sobre el espacio de distribuciones de $S$. En estadística bayesiana, $\Pi$ es una **prior**.

> [!observation]+ **Observación.**
>
> 1. Un modelo **paramétrico** es un caso muy pobre: si $\theta \sim p(\theta)$ y $Q = \operatorname{N}(\theta, 1)$, ent. $Q$ es aleatoria, pero solo se mueve en una familia de dimensión $1$.
> 2. Un modelo es **no paramétrico** cuando la ley $\Pi$ vive en un espacio de dimensión infinita (Orbanz, §1.3). Eso no quiere decir que no haya parámetros: quiere decir que hay una infinidad.

### Medidas discretas aleatorias

La forma más simple de construir una medida aleatoria es sortear una medida **discreta**: los lugares de las barras y sus alturas.

> [!theorem] **Definición.** (Medida discreta aleatoria; species sampling)
>
> Sean $w_{1}, w_{2}, \dots$ v.a.s con $w_{j} \geq 0$ y $\sum_{j} w_{j} = 1$ (los **pesos**) y $\theta_{1}, \theta_{2}, \dots$ v.a.s en $S$ (los **átomos**). La medida
> $$
> P = \sum_{j \geq 1} w_{j}\,\delta_{\theta_{j}}
> $$
> es una **medida discreta aleatoria**. Si además los átomos son indep. con distribución común $G$ sin átomos (p. ej. con densidad) y los pesos son indep. de los átomos, se dice que $P$ es un proceso de **species sampling propio** con **medida base** $G$. Si solo se pide $\sum_{j} w_{j} \leq 1$, el proceso es **impropio**.

> [!Info]- **Nota!** (El nombre y otras notaciones)
>
> El nombre viene de ecología: $w_{j}$ es la frecuencia de la especie $j$ en una población y $\theta_{j}$ es su etiqueta; sacar datos de $P$ es atrapar animales y anotar su especie (Pitman, 1996, citado en Müller §2.5.2). Orbanz escribe $\Theta = \sum_{k} C_{k}\,\delta_{\Phi_{k}}$, llama **homogénea** a la medida con átomos iid indep. de los pesos, y usa $Q$ para la **prior** (al revés que las diapositivas). Müller escribe $G = \sum_{h} w_{h}\,\delta_{m_{h}}$ con medida base $G_{0}$ y prior $\pi(G)$.

> [!theorem] **Proposición.** (La medida base es el promedio)
>
> Si $P = \sum_{j} w_{j}\,\delta_{\theta_{j}}$ es de species sampling propio con medida base $G$, ent. para todo $A$
> $$
> \operatorname{E}\big(P(A)\big) = G(A)
> $$

> [!proof]- **Proof.**
>
> $P(A) = \sum_{j} w_{j}\,\mathbb{1}_{\{\theta_{j} \in A\}}$ es una suma de términos $\geq 0$, así que la esperanza entra en la suma (convergencia monótona). Por indep. de pesos y átomos,
> $$
> \operatorname{E}\big(P(A)\big) = \sum_{j} \operatorname{E}(w_{j})\,P(\theta_{j} \in A) = G(A)\sum_{j} \operatorname{E}(w_{j}) = G(A)\,\operatorname{E}\Big( \sum_{j} w_{j} \Big) = G(A)
> $$
> $\blacksquare$

La medida base dice **dónde** caen los átomos en promedio; la ley de los pesos dice **cuántos** átomos importan. En una mezcla, $G$ es la prior sobre los parámetros $(\mu_{j}, \Sigma_{j})$ de cada componente, y los pesos deciden cuántas componentes usa el modelo.

### Romper un palo

Con finitos pesos basta una [[Distribucion Dirichlet|Dirichlet]]. Con una infinidad no se pueden sortear indep. (una suma infinita de v.a.s iid positivas no da $1$), pero se pueden sortear **por turnos**: el primer peso toma una fracción del palo de largo $1$, el segundo una fracción de lo que sobra, y así.

> [!theorem] **Definición.** (Stick-breaking)
>
> Sean $v_{1}, v_{2}, \dots$ v.a.s indep. en $[0,1]$. Los pesos **stick-breaking** son
> $$
> w_{1} = v_{1}, \qquad w_{j} = v_{j}\prod_{l=1}^{j-1}(1 - v_{l}) \quad (j \geq 2)
> $$

> [!theorem] **Proposición.**
>
> 1. Para todo $J$, $\displaystyle 1 - \sum_{j=1}^{J} w_{j} = \prod_{j=1}^{J}(1 - v_{j})$, i.e. lo que sobra del palo.
> 2. Si $\sum_{j} \operatorname{E}(v_{j}) = \infty$, ent. $\sum_{j} w_{j} = 1$ con proba. $1$. En particular, si las $v_{j}$ son iid con $\operatorname{E}(v_{1}) > 0$.

> [!proof]- **Proof.**
>
> 1. Por inducción. Para $J = 1$, $1 - w_{1} = 1 - v_{1}$. Si vale para $J$,
> $$
> 1 - \sum_{j=1}^{J+1} w_{j} = \prod_{j=1}^{J}(1 - v_{j}) - v_{J+1}\prod_{j=1}^{J}(1 - v_{j}) = \prod_{j=1}^{J+1}(1 - v_{j})
> $$
> $\blacksquare$
> 2. Sea $R_{J} = \prod_{j \leq J}(1 - v_{j})$. Es decreciente y $\geq 0$, así que tiene límite $R_{\infty}$. Por indep., $\operatorname{E}(R_{J}) = \prod_{j \leq J}(1 - \operatorname{E}v_{j}) \leq e^{-\sum_{j \leq J} \operatorname{E}v_{j}} \to 0$ (usando $1 - x \leq e^{-x}$). Como $0 \leq R_{\infty} \leq R_{J}$, $\operatorname{E}(R_{\infty}) = 0$, y una v.a. $\geq 0$ con esperanza $0$ es $0$ con proba. $1$. Por 1, $\sum_{j} w_{j} = 1 - R_{\infty} = 1$. $\blacksquare$

> [!example]- **Ejemplo 1.** (El proceso de Dirichlet)
>
> Con $v_{j} \overset{\text{iid}}{\sim} \operatorname{Beta}(1, \alpha)$, $\operatorname{E}(v_{j}) = \frac{1}{1+\alpha}$ y, por indep.,
> $$
> \operatorname{E}(w_{j}) = \frac{1}{1+\alpha}\left( \frac{\alpha}{1+\alpha} \right)^{j-1}
> $$
> Los pesos decaen en promedio como una geométrica.
> - Con $\alpha = 0.5$: $\operatorname{E}(w_{1}, w_{2}, w_{3}) \approx (0.67,\ 0.22,\ 0.07)$, pocos pesos grandes.
> - Con $\alpha = 5$: $\operatorname{E}(w_{1}, w_{2}, w_{3}) \approx (0.17,\ 0.14,\ 0.12)$, muchos pesos parecidos.
>
> Con átomos iid $G$, esta $P$ es el [[Proceso de Dirichlet]] $\operatorname{DP}(\alpha, G)$. (Verificado contra una simulación de $200\,000$ palos.)

> [!Info]- **Nota!** (Errata en Orbanz)
>
> En las ecs. (2.14), (2.15) y (2.17), Orbanz escribe $C_{k} := V_{k}\prod_{j=1}^{k-1}(1 - V_{k})$. El índice dentro del producto debe ser $j$: $\prod_{j=1}^{k-1}(1 - V_{j})$.

> [!observation]+ **Observación.** (Un modelo por cada ley de los palos)
>
> Cambiar la ley de los $v_{j}$ cambia qué tan rápido decaen los pesos, y con eso cuántos grupos favorece el modelo. El [[Proceso de Dirichlet]] usa $\operatorname{Beta}(1, \alpha)$, el [[Proceso de Pitman-Yor]] usa $\operatorname{Beta}(1 - \sigma, \alpha + j\sigma)$ (ya no idénticamente distribuidas), y hay otras construcciones en [[Modelos de Pesos por Stick-Breaking]].

### Soporte completo

Una prior no puede aprender lo que de entrada declara imposible. Para que la posterior pueda acercarse a cualquier distribución verdadera, la prior tiene que darle proba. positiva a cualquier vecindad de cualquier distribución.

> [!theorem] **Definición.** (Soporte completo)
>
> La ley $\Pi$ de una medida aleatoria $P$ en $S$ tiene **soporte (débil) completo** si para toda distribución $Q_{0}$ en $S$ (con el mismo soporte que la medida base), todos los conjuntos $B_{1}, \dots, B_{m} \subseteq S$ y todo $\varepsilon > 0$,
> $$
> \Pi\Big( \lvert P(B_{i}) - Q_{0}(B_{i}) \rvert < \varepsilon \ \text{ para } i = 1, \dots, m \Big) > 0
> $$

> [!theorem] **Proposición.** (Lo que la prior descarta, la posterior también)
>
> Sea $\mathcal{U}$ un conjunto de distribuciones con $\Pi(\mathcal{U}) = 0$ y sea $L(P) = \prod_{i} p(y_{i} \mid P)$ la verosimilitud. Ent. $\Pi(\mathcal{U} \mid y_{1}, \dots, y_{n}) = 0$ para cualesquiera datos.

> [!proof]- **Proof.**
>
> Por el [[Teorema de Bayes]] con densidades (ver [[Inferencia Bayesiana]]), la posterior de $\mathcal{U}$ es
> $$
> \Pi(\mathcal{U} \mid y_{1}, \dots, y_{n}) = \frac{\int_{\mathcal{U}} L(P)\,\Pi(dP)}{\int L(P)\,\Pi(dP)}
> $$
> y el numerador es una integral sobre un conjunto de medida $\Pi$ cero, ent. vale $0$. $\blacksquare$

> [!example]- **Ejemplo 2.** (Una prior paramétrica no tiene soporte completo)
>
> Sea $P = \delta_{\theta}$ con $\theta \sim \operatorname{N}(0,1)$ (todos los datos iguales a un número desconocido), sea $Q_{0} = \operatorname{N}(0,1)$ y $B = (-\infty, 0]$. Como $P(B) \in \{ 0, 1 \}$ y $Q_{0}(B) = \frac{1}{2}$, siempre $\lvert P(B) - Q_{0}(B) \rvert = \frac{1}{2}$, ent. con $\varepsilon = \frac{1}{4}$ la proba. de la definición es $0$. Por la Proposición, ninguna cantidad de datos de $\operatorname{N}(0,1)$ lleva la posterior cerca de la verdad.

> [!observation]+ **Observación.**
>
> 1. El proceso de Dirichlet tiene soporte débil completo (Müller §2.1.1, enunciado sin prueba).
> 2. Según las diapositivas del curso, un proceso de species sampling **propio** tiene soporte completo si hay proba. positiva de que todos sus pesos sean arbitrariamente chicos (Bissiri y Ongaro, 2014). Una Dirichlet con $K$ fijo no cumple esto: siempre algún $w_{j} \geq \frac{1}{K}$.
> 3. Soporte completo es necesario para la [[Consistencia Posterior]] (la posterior se concentra alrededor de la distribución verdadera), pero no suficiente.
> 4. Usar $P$ directamente como modelo de los datos no sirve para densidades: es discreta, igual que la [[Distribucion Empirica]]. Por eso se usa como **medida de mezcla**, $Q = \int \operatorname{N}(\cdot \mid \theta)\,P(d\theta)$, que suaviza cada barra con una campana.

---
Se usa en: [[Escuela AME]] (cada mezcla de `pyrichlet` es una ley distinta para los pesos de $P$; los átomos salen de la medida base Normal–Wishart inversa).

Siguiente: [[Proceso de Dirichlet]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Peter Orbanz, *Lecture Notes on Bayesian Nonparametrics*, cap. 1, §1.3 (p. 3), cap. 2, §2.2–2.3 (pp. 7–10), y cap. 8, intro y §8.1–8.2 (pp. 71–73). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Peter Müller et al., *Bayesian Nonparametric Data Analysis*, cap. 2, §2.1.1 (pp. 7–8) y §2.5.2 (pp. 27–28). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
