---
modified: 2026-12-10T19:27:12Z
title: "Mezclas de Procesos de Dirichlet"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Mezcla de Proceso de Dirichlet
 - DPM
 - Dirichlet Process Mixture
 - Mezclas Bayesianas No Paramétricas
tags:
 - statistics
 - bayesian
cssclasses:
 - romana
---
Aquí se juntan todas las piezas de la motivación del curso. Los datos son [[Intercambiabilidad|intercambiables]], así que por el [[Teorema de de Finetti]] vienen de una distribución desconocida $Q$ con una prior $\Pi$. Las [[Mezclas Gaussianas]] son densas, así que $Q$ se busca entre ellas. El [[Proceso de Dirichlet]] da una prior sobre su medida de mezcla, con una infinidad de componentes y soporte completo. El resultado es una **densidad aleatoria** que no fija el número de componentes, cuya posterior da a la vez una estimación de la densidad con bandas, una distribución del número de grupos y las probas. de co-agrupamiento. Cambiando el proceso de Dirichlet por cualquier otro [[Modelos de Pesos por Stick-Breaking|modelo de pesos]] se obtienen los demás modelos de `pyrichlet`.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup> <sup><a href="#user-content-fn-inline-3" id="user-content-fnref-inline-3" data-footnote-ref class="internal">3</a></sup>

> Una mezcla gaussiana con una infinidad de componentes y un proceso de Dirichlet como medida de mezcla.

> [!theorem] **Definición.** (Mezcla de proceso de Dirichlet)
>
> Sean $\alpha > 0$, $G$ una distribución en el espacio de parámetros y $k(\cdot \mid \theta)$ un kernel (p. ej. $\operatorname{N}(\mu, \Sigma)$ con $\theta = (\mu, \Sigma)$). El modelo
> $$
> \begin{align}
> P &\sim \operatorname{DP}(\alpha, G) \\[0.5em]
> \phi_{1}, \dots, \phi_{n} \mid P &\overset{\text{iid}}{\sim} P \\[0.5em]
> y_{i} \mid \phi_{i} &\sim k(\cdot \mid \phi_{i}) \quad \text{indep.}
> \end{align}
> $$
> es una **mezcla de proceso de Dirichlet** (DPM). Equivalentemente, con la construcción del palo, los $y_{i}$ son iid dada la **densidad aleatoria**
> $$
> f(y) = \int k(y \mid \theta)\,P(d\theta) = \sum_{j \geq 1} w_{j}\,k(y \mid \theta_{j})
> $$

> [!observation]+ **Observación.**
>
> 1. $\phi_{i}$ es el parámetro de la componente del dato $i$: $\phi_{i} = \theta_{d_{i}}$. Como $P$ es discreta, varios $\phi_{i}$ coinciden, y los que coinciden forman un grupo. Las $\phi_{i}$ no se observan.
> 2. Con $k$ normal y $G$ la Normal–Wishart inversa, es la [[Mezclas Gaussianas Bayesianas|mezcla gaussiana bayesiana]] con $K = \infty$ y pesos del proceso de Dirichlet.
> 3. La $Q$ de de Finetti es la ley con densidad $f$. Que la familia sea densa (Lo, 1984, citado en Müller §2.2.1, para mezclas de localización y escala en $L^{1}$) y que el DP tenga soporte completo es lo que, según las diapositivas, permite que la posterior se concentre alrededor de la densidad verdadera ([[Consistencia Posterior]]).

### La densidad a priori

> [!theorem] **Proposición.** (Densidad promedio a priori)
>
> Para todo $y$,
> $$
> \operatorname{E}\big( f(y) \big) = \int k(y \mid \theta)\,G(d\theta)
> $$
> i.e. la densidad promedio a priori es la del primer dato: un parámetro sacado de la base y luego un dato de su componente.

> [!proof]- **Proof.**
>
> Con $f(y) = \sum_{j} w_{j}\,k(y \mid \theta_{j})$, términos $\geq 0$, la esperanza entra en la suma. Como los pesos son indep. de los átomos y $\theta_{j} \sim G$,
> $$
> \operatorname{E}\big( f(y) \big) = \sum_{j} \operatorname{E}(w_{j})\int k(y \mid \theta)\,G(d\theta) = \int k(y \mid \theta)\,G(d\theta)
> $$
> pues $\sum_{j} \operatorname{E}(w_{j}) = 1$. Vale igual para cualquier modelo de pesos de species sampling. $\blacksquare$

> [!observation]+ **Observación.**
>
> La base $G$ no es un detalle: fija dónde y con qué escala espera el modelo las componentes. Si $G$ pone las medias lejos de los datos o las varianzas demasiado grandes, la posterior necesita muchos datos para corregirlo. Por eso `pyrichlet` centra la base con los datos por defecto (media y covarianza muestrales).

### El modelo como restaurante

Como el DP es homogéneo (átomos indep. de los pesos), la agrupación se puede sortear primero y los parámetros después (Orbanz §2.7):
1. Sentar a los $n$ datos con el [[Proceso del Restaurante Chino|restaurante chino]] $\operatorname{CRP}(\alpha)$.
2. Para cada mesa $k$, sortear $\theta_{k}^{*} \sim G$.
3. Para cada dato $i$ en la mesa $k$, sortear $y_{i} \sim k(\cdot \mid \theta_{k}^{*})$.

> [!theorem] **Proposición.** (Predictiva dados los grupos)
>
> Dados la partición de $y_{1}, \dots, y_{n}$ en $K_{n}$ mesas con $n_{1}, \dots, n_{K_{n}}$ datos y sus parámetros $\theta_{1}^{*}, \dots, \theta_{K_{n}}^{*}$, el siguiente dato tiene densidad
> $$
> p(y_{n+1} \mid \cdots) = \sum_{k=1}^{K_{n}} \frac{n_{k}}{\alpha + n}\,k(y_{n+1} \mid \theta_{k}^{*}) + \frac{\alpha}{\alpha + n}\int k(y_{n+1} \mid \theta)\,G(d\theta)
> $$

> [!proof]- **Proof.**
>
> Por el restaurante, el cliente $n+1$ se sienta en la mesa $k$ con proba. $\frac{n_{k}}{\alpha + n}$, y entonces su dato tiene densidad $k(\cdot \mid \theta_{k}^{*})$; o abre mesa con proba. $\frac{\alpha}{\alpha + n}$, y entonces su parámetro es nuevo, $\theta \sim G$, y su densidad es el promedio $\int k(\cdot \mid \theta)\,G(d\theta)$. Se concluye por [[Probablidad Total|proba. total]]. $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. Es la versión "bayesiana" de la predictiva del [[Estimador de Densidad por Kernel]]: allá cada dato aporta su campana con peso $\frac{1}{n}$; aquí cada **grupo** aporta su campana con peso proporcional a su tamaño, y queda un peso $\frac{\alpha}{\alpha + n}$ para algo nuevo.
> 2. La densidad estimada es el promedio de esta predictiva sobre la posterior de las particiones y los parámetros, que se aproxima promediando sobre las simulaciones del [[Muestreo de Gibbs]]. Los cuantiles puntuales de $f(y)$ en las simulaciones dan las bandas de credibilidad.
> 3. Se le puede poner prior a $\alpha$ (p. ej. una gamma) y actualizarla dentro del Gibbs (Escobar y West, en Müller §2.4.2).

### Un ajuste de verdad

> [!example]- **Ejemplo 1.** (Dos grupos, más componentes)
>
> Con $200$ datos de $0.3\,\operatorname{N}(0,1) + 0.7\,\operatorname{N}(4,1)$ y `DirichletProcessMixture(alpha=1).fit_gibbs(y, init_groups=3)` (unos $3$ segundos), la densidad posterior promedio (`gibbs_eap_density`) contra la verdadera:
>
> | $y$ | $-1$ | $1$ | $3$ | $5$ |
> |---|---|---|---|---|
> | DPM | $0.061$ | $0.072$ | $0.167$ | $0.181$ |
> | verdadera | $0.073$ | $0.076$ | $0.171$ | $0.169$ |
>
> En la segunda mitad de la cadena, el número de grupos ocupados (`get_n_groups`) fue $3$ con proba. $0.25$, $4$ con $0.32$ y $5$ con $0.27$; $2$ solo con $0.01$. La **densidad** se recupera bien, pero el modelo usa grupos de más: pequeños fragmentos que se abren y cierran. Es exactamente lo que advierte [[Componentes de una Mezcla vs. Grupos Reales]]: para contar grupos se resume con la matriz de co-agrupamiento y el consenso espectral, no con $K_{n}$.

> [!Info]- **Nota!** (Otras notaciones)
>
> Müller escribe $f_{G}(y) = \int f_{\theta}(y)\,dG(\theta)$ con $G \sim \operatorname{DP}(M G_{0})$ y $\theta_{j}^{*}$ para los valores distintos; Orbanz $\Theta \sim \operatorname{DP}(\alpha, G_{0})$, $\Phi_{i}$ y $p(x \mid \phi)$; Gelman $\operatorname{DP}(\alpha P_{0})$. El término general para cualquier modelo de pesos es **mezcla de species sampling** (*species sampling mixture*).

---
Se usa en: [[Escuela AME]] (es el modelo central del curso: `DirichletProcessMixture` y, cambiando los pesos, todas las demás clases; `gibbs_eap_density` da la densidad y `get_n_groups` la traza de $K_{n}$).

Siguiente: [[Consistencia Posterior]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Peter Müller et al., *Bayesian Nonparametric Data Analysis*, cap. 2, §2.2–2.3 y §2.4.2 (pp. 11–16, 19–20). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Peter Orbanz, *Lecture Notes on Bayesian Nonparametrics*, cap. 2, §2.3, §2.5 y §2.7–2.8 (pp. 8–17). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-3">

Andrew Gelman et al., *Bayesian Data Analysis* (3a ed.), cap. 23, §23.3 (pp. 549–557). <a href="#user-content-fnref-inline-3" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
