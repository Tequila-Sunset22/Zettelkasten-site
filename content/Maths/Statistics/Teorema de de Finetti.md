---
modified: 2026-12-10T19:27:12Z
title: "Teorema de de Finetti"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - de Finetti
 - Teorema de Representación de de Finetti
tags:
 - statistics
 - bayesian
cssclasses:
 - romana
---
En [[Intercambiabilidad]] vimos que si los datos son indep. **dado** un parámetro desconocido, ent. son intercambiables. El teorema de de Finetti es el regreso: si una sucesión **infinita** es intercambiable, ent. hay un parámetro desconocido dado el cual los datos son indep. e idénticamente distribuidos. Así que el modelo bayesiano no es un adorno que se le agrega a los datos: se sigue de una simetría que podemos juzgar a simple vista. Y en general ese "parámetro" no es un número sino una **distribución completa**, que es la razón por la que el curso necesita priors sobre distribuciones.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup>

> Datos intercambiables se comportan como si alguien hubiera escogido una distribución al azar y luego sacado datos indep. de ella.

### El caso de una moneda

> [!tip|idea]- **Idea Intuitiva.**
>
> $\theta$ es la proporción de unos a la larga, $\lim_{n} \frac{1}{n}\sum_{i} Y_{i}$. Si la conociéramos, los lanzamientos serían indep. con proba. $\theta$. No la conocemos, y por eso es aleatoria: su distribución $\mu$ es la prior.

> [!theorem] **Teorema.** (de Finetti, caso binario)
>
> Sea $Y_{1}, Y_{2}, \dots$ una sucesión infinita de v.a.s con valores en $\{ 0, 1 \}$. Son equivalentes:
> 1. La sucesión es intercambiable.
> 2. Existe una distribución $\mu$ en $[0,1]$ tq. para todo $n$ y todos $y_{1}, \dots, y_{n} \in \{ 0, 1 \}$, con $s = \sum_{i} y_{i}$,
> $$
> P(Y_{1} = y_{1}, \dots, Y_{n} = y_{n}) = \int_{[0,1]} \theta^{s}(1-\theta)^{n-s}\,\mu(d\theta)
> $$
> i.e. $\theta \sim \mu$ y, dado $\theta$, los $Y_{i}$ son indep. $\operatorname{Ber}(\theta)$. Además $\mu$ es única y es la distribución de $\displaystyle \lim_{n \to \infty} \frac{1}{n}\sum_{i=1}^{n} Y_{i}$ (que existe con proba. $1$).

> [!proof]- **Proof.**
>
> $(\impliedby)$ Es la Proposición de [[Intercambiabilidad]] (inciso 2).
>
> $(\implies)$ **Borrador.** Miramos los primeros $N \geq n$ datos y condicionamos en cuántos unos hay, $S_{N} = k$. Por intercambiabilidad, todos los acomodos de esos $k$ unos son igual de probables, así que los primeros $n$ se comportan como $n$ sacadas **sin reemplazo** de una urna con $k$ unos y $N - k$ ceros. Cuando $N \to \infty$, sacar sin reemplazo es casi sacar con reemplazo, y la fracción $\frac{S_{N}}{N}$ hace el papel de $\theta$. Lo único difícil es el último límite.
>
> **Proof.** (Esbozo.) Sean $N \geq n$ y $(a)_{m} = a(a-1)\cdots(a-m+1)$.
> 1. Por intercambiabilidad, $P(Y_{1} = x_{1}, \dots, Y_{N} = x_{N})$ depende solo del número de unos de $(x_{1}, \dots, x_{N})$. Ent., dado $S_{N} = k$, los $\binom{N}{k}$ acomodos son equiprobables, y la proba. de que los primeros $n$ sean exactamente $y_{1}, \dots, y_{n}$ es la de sacar esa sucesión sin reemplazo de una urna con $k$ unos y $N - k$ ceros:
> $$
> P(Y_{1} = y_{1}, \dots, Y_{n} = y_{n} \mid S_{N} = k) = \frac{(k)_{s}\,(N-k)_{n-s}}{(N)_{n}}
> $$
> 2. Por [[Probablidad Total|proba. total]],
> $$
> P(Y_{1} = y_{1}, \dots, Y_{n} = y_{n}) = \sum_{k=0}^{N} P(S_{N} = k)\,\frac{(k)_{s}\,(N-k)_{n-s}}{(N)_{n}}
> $$
> 3. Comparando factor por factor, $\left\lvert \frac{(k)_{s}(N-k)_{n-s}}{(N)_{n}} - \left( \frac{k}{N} \right)^{s}\left( 1 - \frac{k}{N} \right)^{n-s} \right\rvert \leq \frac{n^{2}}{N - n}$ para todo $k$ (la misma idea que la aproximación binomial de la [[Distribucion Hipergeometrica]]). Ent., con $\mu_{N}$ la distribución de $\frac{S_{N}}{N}$,
> $$
> P(Y_{1} = y_{1}, \dots, Y_{n} = y_{n}) = \lim_{N \to \infty} \int_{[0,1]} \theta^{s}(1-\theta)^{n-s}\,\mu_{N}(d\theta)
> $$
> 4. Las $\mu_{N}$ viven en $[0,1]$, que es compacto. Por el teorema de selección de Helly, una subsucesión $\mu_{N_{k}}$ converge en distribución a alguna $\mu$ en $[0,1]$, y como $\theta \mapsto \theta^{s}(1-\theta)^{n-s}$ es continua y acotada, la integral contra $\mu_{N_{k}}$ converge a la integral contra $\mu$. Esto da 2.
>
> La unicidad de $\mu$ y que sea la ley de $\lim \frac{1}{n}\sum Y_{i}$ salen de la ley fuerte de los grandes números aplicada dado $\theta$. La prueba con todos los detalles (y la del caso general, con martingalas hacia atrás) está en Durrett.<sup><a href="#user-content-fn-inline-3" id="user-content-fnref-inline-3" data-footnote-ref class="internal">3</a></sup> $\blacksquare$
>
> %% Pendiente: completar 4 y la unicidad cuando estén las notas de convergencia en distribución y de la ley fuerte. %%

> [!example]- **Ejemplo 1.** (Tres sucesiones intercambiables y su $\mu$)
>
> 1. **Indep.** $\operatorname{Ber}(p)$: $\mu = \delta_{p}$. El parámetro es conocido; la prior es un punto.
> 2. **Moneda con prior beta:** $\theta \sim \operatorname{Beta}(a,b)$ y, dado $\theta$, indep. $\operatorname{Ber}(\theta)$: $\mu = \operatorname{Beta}(a,b)$. Es el modelo de la [[Inferencia Bayesiana]].
> 3. **Todos iguales:** $Y_{1} \sim \operatorname{Ber}(\frac{1}{2})$ y $Y_{i} = Y_{1}$ para todo $i$. Es intercambiable (cualquier permutación deja la sucesión igual) y $\frac{1}{n}\sum Y_{i} = Y_{1}$, así que $\mu = \frac{1}{2}\delta_{0} + \frac{1}{2}\delta_{1}$: alguien escogió al azar una moneda de dos soles o una de dos águilas.

### El caso general

Para datos con valores en $\mathbb{R}$ (o $\mathbb{R}^{d}$), el "parámetro" que aparece ya no es una proba. de éxito: es toda la distribución de la que salen los datos.

> [!theorem] **Teorema.** (de Finetti; Hewitt–Savage)
>
> Sea $Y_{1}, Y_{2}, \dots$ una sucesión infinita de v.a.s con valores en $\mathbb{R}^{d}$. Ent. la sucesión es intercambiable sii existe una **distribución aleatoria** $Q$ en $\mathbb{R}^{d}$, con alguna ley $\Pi$, tq.
> $$
> Y_{1}, Y_{2}, \dots \mid Q \ \overset{\text{iid}}{\sim}\ Q, \qquad Q \sim \Pi
> $$
> Además $Q$ es el límite (en distribución, con proba. $1$) de las [[Distribucion Empirica|distribuciones empíricas]] $\widehat{P}_{n} = \frac{1}{n}\sum_{i=1}^{n} \delta_{Y_{i}}$.

> [!proof]- **Proof.**
>
> $(\impliedby)$ Es la misma cuenta que en [[Intercambiabilidad]], integrando contra $\Pi$ en lugar de $p(\theta)\,d\theta$.
> $(\implies)$ Necesita esperanza condicional y martingalas hacia atrás: Durrett, Teo. 4.7.9. Para $\mathbb{R}^{d}$ (y en general espacios polacos) es el teorema de Hewitt–Savage (1955).

> [!observation]+ **Observación.** (Quién es aleatorio)
>
> 1. $Q$ es la **distribución aleatoria**: el objeto desconocido del que salen los datos. Una "realización" de $Q$ es una distribución completa en $\mathbb{R}^{d}$.
> 2. $\Pi$ **no** es aleatoria: es la **ley** de $Q$, una distribución sobre el espacio de distribuciones. Es la prior.
> 3. $\Pi$ no se escoge por separado: queda determinada por la distribución conjunta de la sucesión. Escoger un modelo intercambiable para los datos y escoger una prior $\Pi$ son la misma decisión.

> [!Info]- **Nota!** (Otras notaciones)
>
> Usamos la de las diapositivas: $Q$ la distribución aleatoria, $\Pi$ su ley. Orbanz escribe $\Theta$ para la medida aleatoria y $\nu$ para su ley, pero en su cap. 1 llama $Q$ a la **prior**: ojo, es lo contrario de las diapositivas. Hoff escribe $p(\theta)$ para la prior y $p(y \mid \theta)$ para el modelo muestral. Durrett lo enuncia condicionando en la $\sigma$-álgebra intercambiable $\mathcal{E}$, sin nombrar a $Q$.

### Qué significa para el curso

> [!observation]+ **Observación.**
>
> 1. **Intercambiabilidad $\iff$ modelo bayesiano.** Suponer que el orden de los datos no importa es lo mismo que suponer que son indep. dada una distribución desconocida $Q$, con alguna prior $\Pi$.
> 2. **Estimar la densidad es aprender $Q$.** Lo que buscamos es la posterior $P(Q \mid y_{1}, \dots, y_{n})$, y la densidad estimada es su predictiva.
> 3. **La prior es una creencia sobre el futuro.** Como $Q = \lim \widehat{P}_{n}$, la prior $\Pi$ describe cómo creemos que se vería la distribución empírica con infinitos datos. En el caso binario, es la creencia sobre la proporción de unos a la larga.
> 4. **El parámetro tiene dimensión infinita.** Sin más supuestos, $Q$ puede ser cualquier distribución, así que $\Pi$ es una distribución sobre un espacio de dimensión infinita: eso es lo que hace al modelo **no paramétrico**. El curso escoge $Q$ dentro de una familia densa, las [[Mezclas Gaussianas]], y pone la prior sobre su medida de mezcla: una [[Medida de Probabilidad Aleatoria]] discreta.

---
Se usa en: [[Escuela AME]] (justifica poner una prior $\Pi$ sobre la distribución de los datos, que es lo que hacen todos los modelos de `pyrichlet`).

Siguiente: [[Priors Conjugadas]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Peter Orbanz, *Lecture Notes on Bayesian Nonparametrics*, cap. 6, §6.3 (pp. 46–48). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Peter D. Hoff, *A First Course in Bayesian Statistical Methods*, cap. 2, §2.8 (pp. 29–30). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-3">

Rick Durrett, *Probability: Theory and Examples* (5a ed.), §3.2, Teo. 3.2.12 (Helly, p. 121), y §4.7, Teos. 4.7.9–4.7.10 (de Finetti, pp. 253–255). <a href="#user-content-fnref-inline-3" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
