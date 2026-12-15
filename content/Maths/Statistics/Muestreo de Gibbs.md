---
modified: 2026-12-10T19:27:12Z
title: "Muestreo de Gibbs"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Gibbs Sampler
 - Muestreador de Gibbs
 - Slice Sampler
 - Muestreo por Rebanadas
tags:
 - statistics
 - bayesian
cssclasses:
 - romana
---
Cuando la posterior no tiene fórmula, el [[Metodo de Monte Carlo]] dice que basta con **simularla**: si $\theta^{(1)}, \dots, \theta^{(T)}$ salen de $p(\theta \mid y)$, cualquier resumen (media, cuantiles, probas.) se aproxima con promedios. El problema es sacar esas simulaciones de una distribución en muchas dimensiones. En una [[Mezclas Gaussianas Bayesianas|mezcla bayesiana]] no sabemos simular la posterior conjunta, pero sí cada **condicional completa**: pesos dado todo lo demás, componentes dado todo lo demás, asignaciones dado todo lo demás. El muestreo de Gibbs aprovecha justo eso: actualiza una pieza a la vez con su condicional, y la cadena que resulta termina distribuyéndose como la posterior. Con la variante de rebanadas (*slice*), funciona incluso con una infinidad de componentes, sin truncar.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup> <sup><a href="#user-content-fn-inline-3" id="user-content-fnref-inline-3" data-footnote-ref class="internal">3</a></sup> <sup><a href="#user-content-fn-inline-4" id="user-content-fnref-inline-4" data-footnote-ref class="internal">4</a></sup>

> Si no sabes sortear todo junto, sortea una pieza a la vez dado lo demás.

> [!theorem] **Definición.** (Muestreo de Gibbs)
>
> Sea $p(z) = p(z_{1}, \dots, z_{M})$ la distribución objetivo (en estadística bayesiana, la posterior). Dado un inicio $z^{(0)}$, para $t = 0, 1, 2, \dots$ y para $k = 1, \dots, M$ en orden, se sortea
> $$
> z_{k}^{(t+1)} \sim p\big( z_{k} \mid z_{1}^{(t+1)}, \dots, z_{k-1}^{(t+1)}, z_{k+1}^{(t)}, \dots, z_{M}^{(t)} \big)
> $$
> i.e. cada pieza se actualiza con su **condicional completa**, usando los valores más recientes de las demás.

> [!tip|idea]- **Idea Intuitiva.**
>
> Si ya estamos "en la posterior", cambiar una pieza por un sorteo de su condicional no nos saca de ella: lo que no se tocó sigue con su marginal correcta, y lo que se tocó tiene su condicional correcta. Y aunque empecemos lejos, cada paso nos acerca.
>
> %% Pendiente: figura SVG de una cadena de Gibbs en una normal bivariada correlacionada: pasos horizontales y verticales sobre las elipses. %%

> [!theorem] **Proposición.** (La objetivo es invariante)
>
> Si $z \sim p$ y se reemplaza $z_{k}$ por un sorteo $z_{k}' \sim p(\cdot \mid z_{-k})$, donde $z_{-k}$ son las demás piezas, ent. $(z_{k}', z_{-k}) \sim p$.

> [!proof]- **Proof.**
>
> $z_{-k}$ no cambia y tiene su marginal $p(z_{-k})$. Dado $z_{-k}$, $z_{k}'$ tiene densidad $p(z_{k}' \mid z_{-k})$ por construcción. Ent. la densidad conjunta del nuevo vector es
> $$
> p(z_{-k})\,p(z_{k}' \mid z_{-k}) = p(z_{k}', z_{-k})
> $$
> Como cada actualización deja $p$ invariante, la vuelta completa también. $\blacksquare$

> [!theorem] **Teorema.** (Convergencia)
>
> Si la cadena puede llegar de cualquier región con proba. positiva bajo $p$ a cualquier otra (p. ej. si todas las condicionales son positivas en todas partes), ent. para toda $h$ con $\operatorname{E}_{p}\lvert h \rvert < \infty$,
> $$
> \frac{1}{T}\sum_{t=1}^{T} h(z^{(t)}) \xrightarrow[T \to \infty]{} \operatorname{E}_{p}\big( h(z) \big) \quad \text{con proba. } 1
> $$
> sin importar el inicio.

> [!proof]- **Proof.**
>
> Es el teorema ergódico para cadenas de Markov con distribución invariante $p$ (la Proposición) e irreducibles. No lo probamos aquí; ver Bishop §11.2–11.3 y Gelman §11.1. $\blacksquare$

### Las simulaciones están correlacionadas

> [!example]- **Ejemplo 1.** (Normal bivariada correlacionada)
>
> Sea $p = \operatorname{N}_{2}\left( 0, \begin{pmatrix} 1 & \rho \\ \rho & 1 \end{pmatrix} \right)$. Las condicionales son $z_{1} \mid z_{2} \sim \operatorname{N}(\rho z_{2},\, 1 - \rho^{2})$ y $z_{2} \mid z_{1} \sim \operatorname{N}(\rho z_{1},\, 1 - \rho^{2})$. Escribiendo cada sorteo como media más ruido indep., $z_{2}^{(t)} = \rho z_{1}^{(t)} + \varepsilon$ y $z_{1}^{(t+1)} = \rho z_{2}^{(t)} + \varepsilon'$, ent.
> $$
> z_{1}^{(t+1)} = \rho^{2}z_{1}^{(t)} + \eta_{t}, \qquad \operatorname{Var}(\eta_{t}) = \rho^{2}(1 - \rho^{2}) + (1 - \rho^{2}) = 1 - \rho^{4}
> $$
> La cadena de $z_{1}$ es un proceso autorregresivo con coeficiente $\rho^{2}$: la correlación entre simulaciones a distancia $s$ es $\rho^{2s}$. Con $\rho = 0.9$, la correlación de un paso al siguiente es $0.81$, y $T$ simulaciones valen como $T\,\frac{1 - 0.81}{1 + 0.81} \approx 0.1\,T$ simulaciones indep. (Verificado con $200\,000$ pasos: varianza $1.00$, autocorrelación $0.81$.)

> [!observation]+ **Observación.** (En la práctica)
>
> 1. **Calentamiento.** Las primeras simulaciones dependen del inicio; se descartan (*burn-in*).
> 2. **Traza.** Graficar cada cantidad contra $t$: debe verse como ruido estable, sin tendencias ni saltos largos. "Revisar la traza" es lo que piden las diapositivas.
> 3. **Tamaño efectivo de muestra.** Con autocorrelación alta, $T$ simulaciones valen como muchas menos (Ejemplo 1). Gelman §11.5 da cómo estimarlo.
> 4. **Varias cadenas** desde inicios distintos: si no coinciden, la cadena no ha convergido (Gelman §11.4).
> 5. En una mezcla, el [[Mezclas Gaussianas|cambio de etiquetas]] puede hacer que las etiquetas se intercambien durante la cadena: las trazas de $\mu_{1}$ saltan, pero la densidad y la matriz de co-agrupamiento no se ven afectadas.

### Gibbs para una mezcla

> [!theorem] **Proposición.** (Un ciclo de Gibbs)
>
> Para la [[Mezclas Gaussianas Bayesianas|mezcla gaussiana bayesiana]] con $K$ componentes, un ciclo es:
> 1. Para cada $i$, sortear $d_{i}$ con $P(d_{i} = j) \propto w_{j}\,\varphi(y_{i} \mid \mu_{j}, \sigma_{j}^{2})$.
> 2. Sortear $w \sim \operatorname{Dir}(\alpha + n_{1}, \dots, \alpha + n_{K})$.
> 3. Para cada $j$, sortear $\theta_{j}$ de la Normal–gamma inversa actualizada con $\{ y_{i} : d_{i} = j \}$.
>
> En cada vuelta se guardan las asignaciones (para la matriz de co-agrupamiento) y la densidad $\sum_{j} w_{j}\,\varphi(\cdot \mid \mu_{j}, \sigma_{j}^{2})$ (para la densidad posterior y sus bandas).

> [!proof]- **Proof.**
>
> Son las condicionales completas de [[Mezclas Gaussianas Bayesianas]]; como las asignaciones son condicionalmente indep., sortearlas todas a la vez es lo mismo que una por una. $\blacksquare$

### Rebanadas

Con una infinidad de componentes, el paso 1 pide normalizar una suma infinita. La solución es agregar una variable auxiliar que vuelva finita la suma.

> [!theorem] **Proposición.** (Slice sampling)
>
> Sea $\widetilde{p} \geq 0$ con $\int \widetilde{p} = Z < \infty$ y sea $(z, u)$ uniforme en la región bajo la gráfica, $\{ (z, u) : 0 \leq u \leq \widetilde{p}(z) \}$. Ent. $z$ tiene densidad $\frac{\widetilde{p}}{Z}$. En consecuencia, Gibbs sobre $(z, u)$, i.e. alternar
> $$
> u \mid z \sim \operatorname{Unif}\big(0, \widetilde{p}(z)\big), \qquad z \mid u \sim \operatorname{Unif}\{ z : \widetilde{p}(z) > u \}
> $$
> simula de $p = \frac{\widetilde{p}}{Z}$, y no hace falta conocer $Z$.

> [!proof]- **Proof.**
>
> La densidad conjunta es $\frac{1}{Z}$ en la región. Integrando en $u$, $\int_{0}^{\widetilde{p}(z)} \frac{1}{Z}\,du = \frac{\widetilde{p}(z)}{Z}$. Las dos condicionales de una uniforme en una región son uniformes en los cortes. $\blacksquare$

> [!theorem] **Proposición.** (Slice para mezclas infinitas)
>
> Sea $f(y) = \sum_{j \geq 1} w_{j}\,k(y \mid \theta_{j})$ con $\sum_{j} w_{j} = 1$. Para cada dato agregamos $u_{i}$ con densidad conjunta
> $$
> p(y_{i}, u_{i}, d_{i} \mid w, \theta) = \mathbb{1}_{\{ u_{i} < w_{d_{i}} \}}\,k(y_{i} \mid \theta_{d_{i}})
> $$
> Ent.
> 1. Integrando $u_{i}$ se recupera el modelo original: $p(y_{i}, d_{i} \mid w, \theta) = w_{d_{i}}\,k(y_{i} \mid \theta_{d_{i}})$.
> 2. Dado $u_{i}$, solo hay **finitas** componentes posibles: $\#\{ j : w_{j} > u_{i} \} < \frac{1}{u_{i}}$, y
> $$
> P(d_{i} = j \mid u_{i}, w, \theta, y_{i}) \propto \mathbb{1}_{\{ w_{j} > u_{i} \}}\,k(y_{i} \mid \theta_{j})
> $$

> [!proof]- **Proof.**
>
> 1. $\int_{0}^{1} \mathbb{1}_{\{ u < w_{d} \}}\,du = w_{d}$.
> 2. Si hubiera $N \geq \frac{1}{u_{i}}$ índices con $w_{j} > u_{i}$, ent. $\sum_{j} w_{j} > N u_{i} \geq 1$, una contradicción! La condicional es la conjunta vista como función de $d_{i}$. $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. Las demás condicionales siguen siendo fáciles: $u_{i} \mid \cdots \sim \operatorname{Unif}(0, w_{d_{i}})$; los palos $v_{j}$ de los pesos stick-breaking tienen condicionales beta (Müller §2.4.5); los átomos, conjugadas. Solo hace falta generar componentes hasta que lo que sobra del palo sea menor que $\min_{i} u_{i}$.
> 2. Así se simula una mezcla con una infinidad de componentes **sin truncar**, a diferencia de la [[Inferencia Variacional]]. `pyrichlet` usa la versión eficiente de Kalli, Griffin y Walker (2011), que cambia $w_{j}$ por una sucesión fija decreciente en el indicador.
> 3. Errata: en Müller §2.4.5, la última condicional aparece como uniforme en $\{ h : u_{i} < w_{h} \}$; le falta el factor $k(y_{i} \mid \theta_{h})$ (inciso 2 de la Proposición).

> [!Info]- **Nota!** (Otras notaciones)
>
> Bishop escribe $\mathbf{z}_{\setminus i}$ para "todas menos la $i$" y $\widetilde{p}$ para la densidad sin normalizar; Hoff escribe $\phi^{(s)}$ para la $s$-ésima simulación; Müller escribe $r_{i}$ para la asignación, $m_{h}$ para los átomos y $M$ para la concentración del DP.

---
Se usa en: [[Escuela AME]] (`fit_gibbs` de `pyrichlet` es un slice sampler; `get_n_groups` da la traza del número de grupos y `gibbs_eap_density`, `gibbs_eap_affinity_matrix` promedian sobre las simulaciones).

Siguiente: [[Proceso de Dirichlet]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Peter D. Hoff, *A First Course in Bayesian Statistical Methods*, cap. 6 (pp. 89–104). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Andrew Gelman et al., *Bayesian Data Analysis* (3a ed.), cap. 11, §11.1 y §11.4–11.5 (pp. 276–278, 281–288). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-3">

Christopher M. Bishop, *Pattern Recognition and Machine Learning*, §11.3–11.4 (pp. 542–548). <a href="#user-content-fnref-inline-3" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-4">

Peter Müller et al., *Bayesian Nonparametric Data Analysis*, §2.4.5 (pp. 23–24). <a href="#user-content-fnref-inline-4" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
