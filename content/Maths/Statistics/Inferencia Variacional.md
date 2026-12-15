---
modified: 2026-12-10T19:27:12Z
title: "Inferencia Variacional"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Bayes Variacional
 - Variational Bayes
 - Variational Inference
 - Campo Medio
tags:
 - statistics
 - bayesian
cssclasses:
 - romana
---
En una [[Mezclas Gaussianas Bayesianas|mezcla bayesiana]] la posterior $p(\theta \mid y)$ existe, pero no tiene fórmula: el denominador del [[Teorema de Bayes]] suma sobre las $K^{n}$ asignaciones posibles. Hay dos salidas. El [[Muestreo de Gibbs]] la **simula**: es exacto a la larga, pero lento. La inferencia variacional la **aproxima**: escoge, dentro de una familia de distribuciones fáciles, la más cercana a la posterior, y convierte la integración en una optimización. La cota que se maximiza es la misma del [[Algoritmo EM]], y para mezclas los pasos se parecen tanto a EM que las diapositivas la llaman "una versión distribucional de EM".<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup>

> En lugar de calcular la posterior, busca la distribución fácil más parecida a ella.

### La ELBO

> [!theorem] **Proposición.** (Descomposición de la evidencia)
>
> Sean $y$ los datos, $z$ todas las cantidades desconocidas (parámetros y latentes) y $q$ cualquier densidad sobre $z$. Ent.
> $$
> \log p(y) = \mathcal{L}(q) + \operatorname{KL}\big(q \,\|\, p(\cdot \mid y)\big)
> $$
> donde
> $$
> \mathcal{L}(q) := \operatorname{E}_{q}\big( \log p(y, z) \big) - \operatorname{E}_{q}\big( \log q(z) \big)
> $$
> En particular $\mathcal{L}(q) \leq \log p(y)$. A $\log p(y)$ se le llama **evidencia** y a $\mathcal{L}(q)$ la **ELBO** (*evidence lower bound*).

> [!proof]- **Proof.**
>
> Como $p(y, z) = p(z \mid y)\,p(y)$,
> $$
> \begin{align}
> \mathcal{L}(q) &= \operatorname{E}_{q}\left( \log\frac{p(z \mid y)\,p(y)}{q(z)} \right) \\[0.5em]
> &= \log p(y) - \operatorname{E}_{q}\left( \log\frac{q(z)}{p(z \mid y)} \right) = \log p(y) - \operatorname{KL}\big(q \,\|\, p(\cdot \mid y)\big)
> \end{align}
> $$
> y $\operatorname{KL} \geq 0$ por el Lema de [[Algoritmo EM]] (con densidades, la misma prueba con Jensen). $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. $\log p(y)$ no depende de $q$. Ent. **maximizar la ELBO es lo mismo que minimizar** $\operatorname{KL}(q \,\|\, p(\cdot \mid y))$, y para lo primero no hace falta conocer $p(y)$: basta la conjunta $p(y, z)$, que sí tiene fórmula.
> 2. Si $q$ pudiera ser cualquier distribución, el óptimo sería la posterior misma (KL $= 0$). La aproximación está en **restringir** la familia de las $q$.
> 3. En EM, $\theta$ no es aleatorio y la $q$ va solo sobre las asignaciones; aquí $q$ va sobre todo lo desconocido.

### Campo medio

La familia más usada supone que los bloques de incógnitas son **indep.** bajo $q$: $q(z) = q_{1}(z_{1})\,q_{2}(z_{2})\cdots q_{M}(z_{M})$ (**campo medio**). No se escoge la forma de cada $q_{k}$: sale sola.

> [!tip|idea]- **Idea Intuitiva.**
>
> Si dejamos fijos todos los factores menos uno, el mejor factor es "la conjunta, promediando lo demás": se toma $\log p(y, z)$, se le saca el promedio en todas las variables que no son $z_{k}$, y se exponencia.

> [!theorem] **Teorema.** (Factor óptimo)
>
> Fijos $q_{l}$ para $l \neq k$, el factor $q_{k}$ que maximiza la ELBO es
> $$
> \log q_{k}^{*}(z_{k}) = \operatorname{E}_{-k}\big( \log p(y, z) \big) + \text{const}
> $$
> donde $\operatorname{E}_{-k}$ es la esperanza bajo $\prod_{l \neq k} q_{l}$ y la constante normaliza.

> [!proof]- **Proof.**
>
> **Borrador.** Separamos la ELBO en lo que depende de $q_{k}$ y lo que no, y reconocemos un KL negativo.
>
> **Proof.** Con $q = \prod_{l} q_{l}$, $\log q(z) = \sum_{l}\log q_{l}(z_{l})$, ent.
> $$
> \begin{align}
> \mathcal{L}(q) &= \int q_{k}(z_{k})\,\operatorname{E}_{-k}\big( \log p(y, z) \big)\,dz_{k} - \int q_{k}\log q_{k}\,dz_{k} + \text{const} \\[0.5em]
> &= \int q_{k}\log\frac{\widetilde{p}(z_{k})}{q_{k}(z_{k})}\,dz_{k} + \text{const} = -\operatorname{KL}(q_{k} \,\|\, \widetilde{p}) + \text{const}
> \end{align}
> $$
> donde $\widetilde{p}(z_{k}) \propto \exp\big( \operatorname{E}_{-k}\log p(y, z) \big)$ normalizada (la normalización entra en la constante), y "const" no depende de $q_{k}$. El KL es mínimo, $0$, sii $q_{k} = \widetilde{p}$. $\blacksquare$

> [!theorem] **Definición.** (CAVI)
>
> El algoritmo de **ascenso por coordenadas** (CAVI) empieza con factores $q_{1}, \dots, q_{M}$ y repite: para $k = 1, \dots, M$, reemplazar $q_{k}$ por $q_{k}^{*}$ del Teorema. Por el Teorema, cada actualización no baja la ELBO, así que la ELBO es monótona (y acotada por $\log p(y)$).

> [!example]- **Ejemplo 1.** (Campo medio subestima la varianza)
>
> Sea la "posterior" una normal bivariada $p(z_{1}, z_{2}) = \operatorname{N}(\mu, \Lambda^{-1})$ con matriz de precisión $\Lambda$. Como función de $z_{1}$, $\log p = -\frac{1}{2}\Lambda_{11}z_{1}^{2} - \Lambda_{12}z_{1}(z_{2} - \mu_{2}) + \Lambda_{11}\mu_{1}z_{1} + \text{const}$, y promediando en $z_{2}$,
> $$
> \log q_{1}^{*}(z_{1}) = -\frac{\Lambda_{11}}{2}z_{1}^{2} + z_{1}\big( \Lambda_{11}\mu_{1} - \Lambda_{12}(\operatorname{E}z_{2} - \mu_{2}) \big) + \text{const}
> $$
> i.e. $q_{1}^{*}$ es normal con varianza $\frac{1}{\Lambda_{11}}$, y en el punto fijo $\operatorname{E}z_{1} = \mu_{1}$. La varianza verdadera de $z_{1}$ es $(\Lambda^{-1})_{11} = \frac{\Lambda_{22}}{\Lambda_{11}\Lambda_{22} - \Lambda_{12}^{2}} \geq \frac{1}{\Lambda_{11}}$.
>
> Con varianzas $1$ y correlación $0.9$: $\Lambda_{11} = \frac{1}{1 - 0.81} \approx 5.26$, así que $q$ da varianza $\approx 0.19$ cuando la verdadera es $1$. Las medias salen bien; la incertidumbre sale **muy** chica.

> [!observation]+ **Observación.**
>
> 1. El Ejemplo es el caso general en miniatura: minimizar $\operatorname{KL}(q \,\|\, p)$ castiga poner masa de $q$ donde $p$ es chica, así que $q$ prefiere quedarse "adentro" de $p$. Bajo campo medio, la incertidumbre posterior sale subestimada.
> 2. La ELBO puede tener varios máximos locales (como EM); el resultado depende del inicio.

### Para mezclas

> [!theorem] **Proposición.** (Bayes variacional para una mezcla)
>
> En la [[Mezclas Gaussianas Bayesianas|mezcla gaussiana bayesiana]] con $w \sim \operatorname{Dir}(\alpha, \dots, \alpha)$, tómese $q(d, w, \theta) = q(d)\,q(w)\,q(\theta)$. Ent. los factores óptimos son:
> 1. $q^{*}(d) = \prod_{i} q(d_{i})$ con $q(d_{i} = j) = r_{ij} \propto \exp\big( \operatorname{E}_{q}\log w_{j} + \operatorname{E}_{q}\log\varphi(y_{i} \mid \mu_{j}, \sigma_{j}^{2}) \big)$.
> 2. $q^{*}(w) = \operatorname{Dir}(\alpha + n_{1}, \dots, \alpha + n_{K})$ con $n_{j} = \sum_{i} r_{ij}$.
> 3. $q^{*}(\theta) = \prod_{j} q(\theta_{j})$, cada una Normal–gamma inversa actualizada con los datos ponderados por $r_{ij}$.

> [!proof]- **Proof.**
>
> Por el Teorema, a partir de $\log p(y, d, w, \theta) = \log p(w) + \sum_{j}\log G(\theta_{j}) + \sum_{i}\sum_{j} \mathbb{1}_{\{ d_{i} = j \}}\big( \log w_{j} + \log\varphi(y_{i} \mid \theta_{j}) \big)$.
> 1. Promediando en $w$ y $\theta$, lo que depende de $d$ es $\sum_{i}\sum_{j} \mathbb{1}_{\{ d_{i} = j \}}\big( \operatorname{E}\log w_{j} + \operatorname{E}\log\varphi(y_{i} \mid \theta_{j}) \big)$: un término por cada $i$, ent. $q^{*}(d)$ se factoriza y cada $q(d_{i})$ es proporcional a la exponencial.
> 2. Promediando en $d$ (con $\operatorname{E}\mathbb{1}_{\{ d_{i} = j \}} = r_{ij}$) y en $\theta$, lo que depende de $w$ es $\sum_{j}(\alpha - 1)\log w_{j} + \sum_{j} n_{j}\log w_{j}$, el logaritmo del núcleo de $\operatorname{Dir}(\alpha + n_{1}, \dots)$.
> 3. Lo que depende de $\theta_{j}$ es $\log G(\theta_{j}) + \sum_{i} r_{ij}\log\varphi(y_{i} \mid \theta_{j})$: la misma cuenta que la conjugada Normal–gamma inversa, con cada dato contado en la fracción $r_{ij}$. $\blacksquare$

> [!observation]+ **Observación.** (Una versión distribucional de EM)
>
> 1. El paso 1 es el paso E de [[Algoritmo EM|EM]] con $\log w_{j}$ y $\log\varphi$ reemplazados por sus **promedios** bajo $q$; los pasos 2 y 3 son el paso M, pero en lugar de un punto devuelven una **distribución** conjugada, con los conteos efectivos $n_{j} = \sum_{i} r_{ij}$. Para la Dirichlet, $\operatorname{E}_{q}\log w_{j} = \psi(\alpha + n_{j}) - \psi(K\alpha + n)$ con $\psi$ la función digamma (Bishop, ec. 10.66).
> 2. Con pesos infinitos (procesos de Dirichlet, Pitman–Yor, …) el campo medio se hace **truncando** a $k$ componentes (`n_groups` en `pyrichlet`).
> 3. Comparado con el [[Muestreo de Gibbs]] (slice sampler en `pyrichlet`): el variacional es rápido y determinista, pero necesita la truncación, subestima la incertidumbre (Ejemplo 1) y puede fragmentar grupos; Gibbs es exacto a la larga, sin truncar, y da la posterior del número de grupos y de las particiones, a cambio de ser más lento y pedir revisar la convergencia.

> [!Info]- **Nota!** (Otras notaciones)
>
> Bishop escribe $\mathbf{Z}$ para todas las incógnitas, $\mathcal{L}(q)$ para la ELBO y $\ln$ para el logaritmo; sus responsabilidades variacionales son $r_{nk} \propto \rho_{nk}$ (ec. 10.46–10.49) y la Dirichlet variacional es $q^{*}(\boldsymbol{\pi}) = \operatorname{Dir}(\boldsymbol{\alpha})$ con $\alpha_{k} = \alpha_{0} + N_{k}$ (ec. 10.57–10.58). Las diapositivas escriben $g(d)$, $g(\theta)$, $g(w)$ para los factores.

---
Se usa en: [[Escuela AME]] (`fit_variational` y `var_map_cluster`/`var_eap_spectral_consensus_cluster` de `pyrichlet`; el campo medio con truncación `n_groups` es la alternativa rápida al slice sampler).

Siguiente: [[Metodo de Monte Carlo]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Christopher M. Bishop, *Pattern Recognition and Machine Learning*, cap. 10, §10.1 (pp. 462–474) y §10.2 (pp. 474–486). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
