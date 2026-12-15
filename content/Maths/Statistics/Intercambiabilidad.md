---
modified: 2026-12-10T19:27:12Z
title: "Intercambiabilidad"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Exchangeability
 - Variables Intercambiables
tags:
 - statistics
 - bayesian
cssclasses:
 - romana
---
En la [[Inferencia Bayesiana]] supusimos que, dado el parámetro $\theta$, los datos son indep. e idénticamente distribuidos. Pero $\theta$ no lo vemos, así que esa suposición no se puede revisar directamente en los datos. Hace falta una propiedad que se pueda juzgar **sin** conocer $\theta$, mirando solo cómo se recolectaron los datos. La respuesta es una simetría: si el orden en que llegaron los datos no dice nada, los datos son intercambiables. El [[Teorema de de Finetti]] dirá después que esa simetría es exactamente lo que justifica el modelo bayesiano.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup> <sup><a href="#user-content-fn-inline-3" id="user-content-fnref-inline-3" data-footnote-ref class="internal">3</a></sup>

> El orden de los datos no trae información.

> [!tip|idea]- **Idea Intuitiva.**
>
> Si revolvemos los renglones de la tabla de datos y nadie podría saber si la revolvimos o no, los datos son intercambiables. Las etiquetas $1, 2, \dots, n$ son solo el orden de llegada.

> [!theorem] **Definición.** (Intercambiabilidad)
>
> 1. Las v.a.s $Y_{1}, \dots, Y_{n}$ son **intercambiables** si para toda permutación $\pi$ de $\{ 1, \dots, n \}$,
> $$
> (Y_{1}, \dots, Y_{n}) \overset{d}{=} (Y_{\pi(1)}, \dots, Y_{\pi(n)})
> $$
> i.e. el vector y el vector permutado tienen la misma distribución conjunta. Con densidad o función de masa conjunta $p$, esto es $p(y_{1}, \dots, y_{n}) = p(y_{\pi(1)}, \dots, y_{\pi(n)})$ para todos los valores $y_{1}, \dots, y_{n}$.
> 2. Una sucesión infinita $Y_{1}, Y_{2}, \dots$ es **intercambiable** si $Y_{1}, \dots, Y_{n}$ son intercambiables para todo $n$.

> [!observation]+ **Observación.**
>
> 1. Intercambiables implica **idénticamente distribuidas**: con la transposición que cambia $1$ y $i$, $(Y_{1}, \dots) \overset{d}{=} (Y_{i}, \dots)$, y viendo solo la primera entrada, $Y_{1} \overset{d}{=} Y_{i}$. Igual, todos los pares $(Y_{i}, Y_{j})$ con $i \neq j$ tienen la misma distribución.
> 2. Lo que **no** implica es independencia, y eso es lo interesante (ver abajo).

> [!theorem] **Proposición.**
>
> 1. Si $Y_{1}, \dots, Y_{n}$ son indep. e idénticamente distribuidas, son intercambiables.
> 2. Si $\theta \sim p(\theta)$ y, dado $\theta$, $Y_{1}, \dots, Y_{n}$ son indep. con densidad $p(y \mid \theta)$, ent. $Y_{1}, \dots, Y_{n}$ son intercambiables.

> [!proof]- **Proof.**
>
> 1. Por [[Independencia de Variables Aleatorias|independencia]], $p(y_{1}, \dots, y_{n}) = \prod_{i} p(y_{i})$, y un producto no depende del orden de sus factores. $\blacksquare$
> 2. Para cualquier permutación $\pi$,
> $$
> \begin{align}
> p(y_{1}, \dots, y_{n}) &= \int p(y_{1}, \dots, y_{n} \mid \theta)\,p(\theta)\,d\theta \tag{marginal} \\[0.5em]
> &= \int \prod_{i=1}^{n} p(y_{i} \mid \theta)\,p(\theta)\,d\theta \tag{indep. dado $\theta$} \\[0.5em]
> &= \int \prod_{i=1}^{n} p(y_{\pi(i)} \mid \theta)\,p(\theta)\,d\theta \tag{reordenar el producto} \\[0.5em]
> &= p(y_{\pi(1)}, \dots, y_{\pi(n)})
> \end{align}
> $$
> $$
> \tag*{$\blacksquare$}
> $$

> [!example]- **Ejemplo 1.** (Moneda con prior uniforme)
>
> Sea $\theta \sim \operatorname{Unif}(0,1)$ y, dado $\theta$, $Y_{1}, Y_{2}$ indep. $\operatorname{Ber}(\theta)$. Por la Proposición son intercambiables, y con la fórmula del inciso 2,
> $$
> \begin{gather}
> p(1,1) = \int_{0}^{1}\theta^{2}\,d\theta = \frac{1}{3}, \qquad p(0,0) = \int_{0}^{1}(1-\theta)^{2}\,d\theta = \frac{1}{3} \\[0.5em]
> p(1,0) = p(0,1) = \int_{0}^{1}\theta(1-\theta)\,d\theta = \frac{1}{6}
> \end{gather}
> $$
> En efecto $p(1,0) = p(0,1)$. Pero $P(Y_{2} = 1) = \frac{1}{2}$ mientras que $P(Y_{2} = 1 \mid Y_{1} = 1) = \frac{1/3}{1/2} = \frac{2}{3}$: ver un águila hace más probable la siguiente. **No** son indep.

### Intercambiable no es independiente

El Ejemplo 1 no es casualidad. Cuando el parámetro es desconocido, los datos están conectados a través de él: cada dato nos dice algo de $\theta$, y eso nos dice algo de los demás datos. En el caso binario la conexión siempre va en la misma dirección.

> [!theorem] **Proposición.**
>
> Sea $\theta \sim p(\theta)$ en $[0,1]$ y, dado $\theta$, $Y_{1}, Y_{2}, \dots$ indep. $\operatorname{Ber}(\theta)$. Ent. para $i \neq j$,
> $$
> \operatorname{Cov}(Y_{i}, Y_{j}) = \operatorname{Var}(\theta) \geq 0
> $$
> y es $0$ sii $\theta$ es constante con proba. $1$ (i.e. el parámetro es conocido).

> [!proof]- **Proof.**
>
> Igual que en la Proposición anterior, $P(Y_{i} = 1, Y_{j} = 1) = \int \theta^{2}p(\theta)\,d\theta = \operatorname{E}(\theta^{2})$ y $P(Y_{i} = 1) = \int \theta\, p(\theta)\,d\theta = \operatorname{E}(\theta)$. Como son indicadoras, $\operatorname{E}(Y_{i}Y_{j}) = P(Y_{i} = 1, Y_{j} = 1)$, ent.
> $$
> \operatorname{Cov}(Y_{i}, Y_{j}) = \operatorname{E}(\theta^{2}) - \operatorname{E}(\theta)^{2} = \operatorname{Var}(\theta) \geq 0
> $$
> Y una [[Varianza]] es $0$ sii la v.a. es constante con proba. $1$. $\blacksquare$

### Con finitos datos no basta

¿Todo vector intercambiable es de la forma "dado $\theta$, indep."? Con finitos datos, **no**.

> [!example]- **Ejemplo 2.** (Urna sin reemplazo)
>
> Una urna tiene una bola roja y una negra, y sacamos las dos sin reemplazo. Sea $Y_{i} = 1$ si la $i$-ésima es roja. Ent.
> $$
> p(1,0) = p(0,1) = \frac{1}{2}, \qquad p(1,1) = p(0,0) = 0
> $$
> así que $(Y_{1}, Y_{2})$ es intercambiable. Pero $\operatorname{Cov}(Y_{1}, Y_{2}) = 0 - \frac{1}{4} = -\frac{1}{4} < 0$, y por la Proposición anterior ningún modelo "dado $\theta$, indep. Bernoulli" puede dar covarianza negativa. $\therefore$ $(Y_{1}, Y_{2})$ es intercambiable pero **no** es una mezcla de sucesiones indep.

> [!observation]+ **Observación.**
>
> 1. El problema del Ejemplo 2 es que el vector no se puede **extender**: no hay una sucesión infinita intercambiable $Y_{1}, Y_{2}, Y_{3}, \dots$ cuyos dos primeros términos sean esos (si la hubiera, por de Finetti sería una mezcla y su covarianza sería $\geq 0$). Por eso el [[Teorema de de Finetti]] pide una sucesión **infinita**.
> 2. En la práctica, si muestreamos $n$ individuos sin reemplazo de una población de tamaño $N \gg n$, el vector es *casi* una mezcla de indep. (Diaconis y Freedman, citado en Hoff, sin prueba). Por eso el modelo bayesiano usual es razonable para encuestas y muestras de poblaciones grandes.

### Cuándo es razonable

> [!theorem] **Proposición.** (Una tendencia rompe la intercambiabilidad)
>
> Sean $Y_{t} = \mu + \beta t + \varepsilon_{t}$ para $t = 1, \dots, n$, con $\varepsilon_{1}, \dots, \varepsilon_{n}$ v.a.s con $\operatorname{E}(\varepsilon_{t}) = 0$ y $\beta \neq 0$. Ent. $Y_{1}, \dots, Y_{n}$ **no** son intercambiables.

> [!proof]- **Proof.**
>
> Sup. que lo son. Por la Observación, $Y_{1} \overset{d}{=} Y_{2}$, así que tienen la misma esperanza. Pero $\operatorname{E}(Y_{1}) = \mu + \beta$ y $\operatorname{E}(Y_{2}) = \mu + 2\beta$, que son distintas porque $\beta \neq 0$, una contradicción! $\blacksquare$

> [!example]- **Ejemplo 3.** (Pingüinos contra temperaturas)
>
> - **Sí:** medidas del pico, la aleta y el peso de pingüinos muestreados al azar de una colonia (el caso de estudio del curso). Revolver los renglones no pierde nada.
> - **No:** la temperatura diaria de un año. El día $t$ trae información (estación, tendencia), y días cercanos se parecen más entre sí que días lejanos.

> [!observation]+ **Observación.**
>
> 1. La intercambiabilidad es un juicio sobre lo que **sabemos** de las unidades: si no hay nada que distinga a una de otra, hay que tratarlas de forma simétrica. En cuanto sabemos algo que distingue a una unidad (en el ejemplo de Gelman, saber que la tasa de divorcio que falta es la de Nevada), deja de serlo.
> 2. Si cada dato trae información extra $x_{i}$ (una fecha, un sitio, una covariable), lo que puede ser intercambiable son las parejas $(x_{i}, y_{i})$, o los $y_{i}$ dados los $x_{i}$.
> 3. `pyrichlet` trata los datos como intercambiables: ignora el orden, la estación y la autocorrelación, y devuelve una densidad **marginal**. Con datos que dependen del tiempo, primero se modela la dependencia (tendencia, estacionalidad, covariables) y se supone intercambiabilidad para los residuos.

---
Se usa en: [[Escuela AME]] (supuesto de `pyrichlet`; el caso de estudio de los pingüinos lo cumple, una serie de tiempo no).

Siguiente: [[Teorema de de Finetti]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Peter D. Hoff, *A First Course in Bayesian Statistical Methods*, cap. 2, §2.7–2.8 (pp. 27–30). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Peter Orbanz, *Lecture Notes on Bayesian Nonparametrics*, cap. 6, §6.1–6.2 (pp. 43–46). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-3">

Andrew Gelman et al., *Bayesian Data Analysis* (3a ed.), cap. 5, §5.2 (pp. 104–108). <a href="#user-content-fnref-inline-3" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
