---
modified: 2026-12-10T19:27:12Z
title: "Algoritmo EM"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - EM
 - Expectation-Maximization
 - Esperanza-Maximización
tags:
 - statistics
cssclasses:
 - romana
---
Para ajustar una [[Mezclas Gaussianas|mezcla gaussiana]] por [[Estimador de Maxima Verosimilitud|máxima verosimilitud]] hay que maximizar $\sum_{i} \log \sum_{j} w_{j}\,\varphi(y_{i} \mid \mu_{j}, \sigma_{j}^{2})$, y el logaritmo de una suma no tiene derivadas que se puedan despejar. Pero si supiéramos a qué componente pertenece cada dato, el problema sería trivial: la media y la varianza de cada grupo, y las proporciones como pesos. El algoritmo EM aprovecha eso: como no conocemos las asignaciones, las **adivina en promedio** con los parámetros actuales (paso E), resuelve el problema fácil (paso M) y repite. Cada vuelta sube la verosimilitud, y la prueba de eso es la idea que luego se vuelve la [[Inferencia Variacional|inferencia variacional]].<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup>

> Si faltan datos, rellénalos en promedio y resuelve el problema completo.

### Datos completos e incompletos

> [!theorem] **Definición.** (Datos completos)
>
> Sean $y$ los datos observados y $d$ datos **latentes** (no observados), con densidad conjunta $f(y, d \mid \theta)$. Ent.
> 1. $L(\theta \mid y) = g(y \mid \theta) = \sum_{d} f(y, d \mid \theta)$ es la **verosimilitud de los datos incompletos** (la que queremos maximizar),
> 2. $L(\theta \mid y, d) = f(y, d \mid \theta)$ es la **verosimilitud de los datos completos** (la fácil), y
> 3. $k(d \mid y, \theta) = \frac{f(y, d \mid \theta)}{g(y \mid \theta)}$ es la distribución de lo que falta dado lo observado.
>
> (Si $d$ es continua, las sumas son integrales.)

En una mezcla, $y = (y_{1}, \dots, y_{n})$ son los datos, $d = (d_{1}, \dots, d_{n})$ las asignaciones y $\theta = (w, \mu, \sigma^{2})$. Por la representación con asignaciones de [[Mezclas Gaussianas]], $k(d \mid y, \theta)$ es el producto de las responsabilidades.

> [!theorem] **Definición.** (Algoritmo EM)
>
> Dado $\theta^{(0)}$, para $r = 0, 1, 2, \dots$
> 1. **Paso E.** Calcular
> $$
> Q(\theta \mid \theta^{(r)}) = \operatorname{E}\big( \log f(y, D \mid \theta) \;\big|\; y, \theta^{(r)} \big) = \sum_{d} k(d \mid y, \theta^{(r)})\,\log f(y, d \mid \theta)
> $$
> 2. **Paso M.** Tomar $\theta^{(r+1)}$ que maximiza $Q(\cdot \mid \theta^{(r)})$.

### Cada paso sube la verosimilitud

> [!tip|idea]- **Idea Intuitiva.**
>
> Para cualquier distribución $q$ sobre lo que falta, el promedio $\sum_{d} q(d)\log\frac{f(y,d \mid \theta)}{q(d)}$ es una **cota inferior** de $\log L(\theta \mid y)$, y la cota toca a la curva cuando $q$ es la distribución correcta de lo que falta. El paso E pega la cota a la curva en $\theta^{(r)}$; el paso M sube la cota. Como la curva está arriba de la cota, la curva sube también.
>
> %% Pendiente: figura SVG de la log-verosimilitud y la cota inferior tocándola en θ^(r), con su máximo en θ^(r+1). %%

> [!theorem] **Lema.** (Divergencia de Kullback–Leibler)
>
> Sean $q$ y $p$ funciones de masa en el mismo conjunto, con $p > 0$ donde $q > 0$. Ent.
> $$
> \operatorname{KL}(q \,\|\, p) := \sum_{d} q(d)\log\frac{q(d)}{p(d)} \geq 0
> $$
> con igualdad sii $q = p$.

> [!proof]- **Proof.**
>
> Como $\log$ es cóncava, por la [[Desigualdad de Jensen]] (sumando solo donde $q(d) > 0$)
> $$
> -\operatorname{KL}(q \,\|\, p) = \sum_{d} q(d)\log\frac{p(d)}{q(d)} \leq \log\sum_{d} q(d)\frac{p(d)}{q(d)} = \log\sum_{d:\, q(d) > 0} p(d) \leq \log 1 = 0
> $$
> La igualdad en Jensen con $\log$ estrictamente cóncava pide que $\frac{p}{q}$ sea constante donde $q > 0$, y la última, que esa constante sea $1$. $\blacksquare$

> [!theorem] **Teorema.** (EM es monótono)
>
> La sucesión del algoritmo EM cumple
> $$
> L(\theta^{(r+1)} \mid y) \geq L(\theta^{(r)} \mid y)
> $$

> [!proof]- **Proof.**
>
> **Borrador.** Escribimos $\log L$ como una cota inferior que depende de una $q$ más un KL. El KL es $\geq 0$ y es $0$ con la $q$ del paso E; la cota, salvo una constante, es la $Q$ del paso M.
>
> **Proof.** Para cualquier función de masa $q$ sobre $d$, sea
> $$
> F(q, \theta) = \sum_{d} q(d)\log\frac{f(y, d \mid \theta)}{q(d)}
> $$
> Como $f(y, d \mid \theta) = k(d \mid y, \theta)\,g(y \mid \theta)$ y $\sum_{d} q(d) = 1$,
> $$
> \begin{align}
> F(q, \theta) &= \sum_{d} q(d)\log g(y \mid \theta) + \sum_{d} q(d)\log\frac{k(d \mid y, \theta)}{q(d)} \\[0.5em]
> &= \log L(\theta \mid y) - \operatorname{KL}\big(q \,\|\, k(\cdot \mid y, \theta)\big)
> \end{align}
> $$
> Sea $q_{r} = k(\cdot \mid y, \theta^{(r)})$. Ent. $F(q_{r}, \theta) = Q(\theta \mid \theta^{(r)}) - \sum_{d} q_{r}(d)\log q_{r}(d)$, y el segundo término no depende de $\theta$, así que $\theta^{(r+1)}$ también maximiza $F(q_{r}, \cdot)$. Por lo tanto
> $$
> \begin{align}
> \log L(\theta^{(r+1)} \mid y) &\geq F(q_{r}, \theta^{(r+1)}) \tag{KL $\geq 0$} \\[0.5em]
> &\geq F(q_{r}, \theta^{(r)}) \tag{paso M} \\[0.5em]
> &= \log L(\theta^{(r)} \mid y) \tag{KL $= 0$}
> \end{align}
> $$
> $$
> \tag*{$\blacksquare$}
> $$

> [!observation]+ **Observación.**
>
> 1. Monótono no es convergente al máximo: la sucesión puede quedarse en un máximo **local** o en un punto silla. Por eso se corre desde varios $\theta^{(0)}$ (o se inicia con $K$-medias) y se queda la mejor.
> 2. $F(q, \theta)$ es la **ELBO** (*evidence lower bound*). La [[Inferencia Variacional]] es la misma cota, pero con $\theta$ aleatorio y $q$ restringida a una familia manejable.
> 3. Casella y Berger enuncian el Teorema (Teo. 7.2.20) y dejan la prueba como ejercicio (Ej. 7.31); Bishop la hace con la misma descomposición (§9.4).

### EM para mezclas gaussianas

> [!theorem] **Proposición.** (Los dos pasos para una mezcla)
>
> Sea $f = \sum_{j=1}^{K} w_{j}\,\operatorname{N}(\mu_{j}, \sigma_{j}^{2})$ y $y_{1}, \dots, y_{n}$ indep. con densidad $f$.
> 1. **Paso E.** Calcular las [[Mezclas Gaussianas|responsabilidades]] con los parámetros actuales,
> $$
> r_{ij} = \frac{w_{j}\,\varphi(y_{i} \mid \mu_{j}, \sigma_{j}^{2})}{\sum_{l} w_{l}\,\varphi(y_{i} \mid \mu_{l}, \sigma_{l}^{2})}, \qquad n_{j} = \sum_{i=1}^{n} r_{ij}
> $$
> 2. **Paso M.** Actualizar
> $$
> w_{j} = \frac{n_{j}}{n}, \qquad \mu_{j} = \frac{1}{n_{j}}\sum_{i=1}^{n} r_{ij}\,y_{i}, \qquad \sigma_{j}^{2} = \frac{1}{n_{j}}\sum_{i=1}^{n} r_{ij}\,(y_{i} - \mu_{j})^{2}
> $$
>
> i.e. proporciones, medias y varianzas de cada grupo, pero con cada dato contado en la fracción $r_{ij}$. En $\mathbb{R}^{d}$ es igual, con $\Sigma_{j} = \frac{1}{n_{j}}\sum_{i} r_{ij}(y_{i} - \mu_{j})(y_{i} - \mu_{j})^{\mathsf{T}}$.

> [!proof]- **Proof.**
>
> **Paso E.** Con datos completos, $\log f(y, d \mid \theta) = \sum_{i}\sum_{j} \mathbb{1}_{\{ d_{i} = j \}}\big( \log w_{j} + \log\varphi(y_{i} \mid \mu_{j}, \sigma_{j}^{2}) \big)$. La esperanza de $\mathbb{1}_{\{ d_{i} = j \}}$ dados $y$ y $\theta^{(r)}$ es $P(d_{i} = j \mid y_{i}, \theta^{(r)}) = r_{ij}$, ent.
> $$
> Q(\theta \mid \theta^{(r)}) = \underbrace{\sum_{j} n_{j}\log w_{j}}_{\text{solo pesos}} + \sum_{j}\underbrace{\sum_{i} r_{ij}\log\varphi(y_{i} \mid \mu_{j}, \sigma_{j}^{2})}_{\text{solo la componente } j}
> $$
> y cada pedazo se maximiza por separado.
>
> **Pesos.** Como $\sum_{j} n_{j} = n$, $\frac{n_{j}}{n}$ es una función de masa, y por el Lema,
> $$
> \sum_{j} n_{j}\log w_{j} = n\sum_{j} \frac{n_{j}}{n}\log w_{j} \leq n\sum_{j} \frac{n_{j}}{n}\log\frac{n_{j}}{n}
> $$
> con igualdad sii $w_{j} = \frac{n_{j}}{n}$.
>
> **Componente $j$.** Como $\log\varphi(y \mid \mu, \sigma^{2}) = -\frac{1}{2}\log(2\pi\sigma^{2}) - \frac{(y - \mu)^{2}}{2\sigma^{2}}$, derivando e igualando a $0$,
> $$
> \frac{\partial}{\partial\mu_{j}} = \sum_{i} r_{ij}\frac{y_{i} - \mu_{j}}{\sigma_{j}^{2}} = 0, \qquad \frac{\partial}{\partial\sigma_{j}^{2}} = \sum_{i} r_{ij}\left( -\frac{1}{2\sigma_{j}^{2}} + \frac{(y_{i} - \mu_{j})^{2}}{2\sigma_{j}^{4}} \right) = 0
> $$
> y despejando salen las fórmulas. Es el mismo cálculo que el estimador de máxima verosimilitud de una normal, con pesos $r_{ij}$ (y que sea máximo también es igual). $\blacksquare$

> [!example]- **Ejemplo 1.** (Una vuelta a mano)
>
> Datos $y = (0, 1, 4, 5)$, $K = 2$, y empezamos con $w = (\frac{1}{2}, \frac{1}{2})$, $\mu = (1, 3)$, $\sigma^{2} = (1, 1)$.
>
> **Paso E.** Como las varianzas y los pesos son iguales, $\frac{\varphi(y \mid 3, 1)}{\varphi(y \mid 1, 1)} = e^{((y-1)^{2} - (y-3)^{2})/2} = e^{2y - 4}$, ent. $r_{i1} = \frac{1}{1 + e^{2y_{i} - 4}}$:
> $$
> r_{\cdot 1} \approx (0.982,\ 0.881,\ 0.018,\ 0.002), \qquad n_{1} \approx 1.883, \qquad n_{2} \approx 2.117
> $$
> **Paso M.** $w \approx (0.471, 0.529)$, $\mu \approx (0.512, 4.268)$ y $\sigma^{2} \approx (0.391, 1.042)$.
>
> La log-verosimilitud pasa de $-9.28$ a $-6.48$. Siguiendo, EM converge a $w = (\frac{1}{2}, \frac{1}{2})$, $\mu = (0.5, 4.5)$, $\sigma^{2} = (0.25, 0.25)$: media y varianza de $\{ 0, 1 \}$ y de $\{ 4, 5 \}$, con log-verosimilitud $-5.68$. (Verificado numéricamente.)

### Lo que EM no resuelve

> [!theorem] **Proposición.** (La verosimilitud de una mezcla no es acotada)
>
> Sean $K \geq 2$ y $y_{1}, \dots, y_{n}$ datos. Si $\mu_{1} = y_{1}$ y $\sigma_{1} \to 0$, con lo demás fijo y $w_{1} \in (0,1)$, ent. $L(\theta \mid y) \to \infty$.

> [!proof]- **Proof.**
>
> Cada factor de la verosimilitud es $\geq$ lo que aporta la componente $2$: $f(y_{i}) \geq w_{2}\,\varphi(y_{i} \mid \mu_{2}, \sigma_{2}^{2}) =: c_{i} > 0$, que no depende de $\sigma_{1}$. Y el factor de $y_{1}$ es $\geq w_{1}\,\varphi(y_{1} \mid y_{1}, \sigma_{1}^{2}) = \frac{w_{1}}{\sqrt{2\pi}\,\sigma_{1}}$. Ent.
> $$
> L(\theta \mid y) \geq \frac{w_{1}}{\sqrt{2\pi}\,\sigma_{1}}\prod_{i=2}^{n} c_{i} \xrightarrow[\sigma_{1} \to 0]{} \infty
> $$
> $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. Así que el "estimador de máxima verosimilitud" de una mezcla **no existe** en sentido estricto: una componente puede colapsar sobre un dato. Lo que EM encuentra es un máximo local razonable; en la práctica se evita el colapso con una cota inferior para las varianzas o con una prior (el enfoque bayesiano).
> 2. Hay $K!$ soluciones equivalentes (el [[Mezclas Gaussianas|cambio de etiquetas]]).
> 3. $K$ está fijo. Para escogerlo se ajusta con $K = 1, 2, \dots$ y se compara un criterio como BIC o AIC. Al final queda **un** $K$, **una** partición y ninguna medida de incertidumbre: ese es el hueco que llena el enfoque bayesiano ([[Mezclas Gaussianas Bayesianas]]).

> [!Info]- **Nota!** (Otras notaciones)
>
> Bishop escribe $\gamma(z_{nk})$ para las responsabilidades, $\pi_{k}$ para los pesos y $N_{k}$ para $n_{j}$, y llama $\mathcal{L}(q, \theta)$ a la cota $F$. Casella y Berger escriben $\mathbf{X}$ para los datos faltantes, $L(\theta \mid \mathbf{y}, \mathbf{x})$ y $L(\theta \mid \mathbf{y})$ para las verosimilitudes completa e incompleta, y $k(\mathbf{x} \mid \theta, \mathbf{y})$ para la condicional de lo que falta.

---
Se usa en: [[Escuela AME]] (punto de partida de la sección de Fundamentos: EM da estimaciones puntuales con $K$ fijo; el bayes variacional de `pyrichlet` es su versión con distribuciones).

Siguiente: [[Mezclas Gaussianas Bayesianas]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

George Casella y Roger L. Berger, *Statistical Inference* (2a ed.), cap. 7, §7.2.4 (pp. 326–330). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Christopher M. Bishop, *Pattern Recognition and Machine Learning*, cap. 9, §9.2.1–9.2.2 (pp. 432–439) y §9.4 (pp. 450–455). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
