---
modified: 2026-12-10T19:27:12Z
title: "Distribución Empírica"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Función de Distribución Empírica
 - Medida Empírica
tags:
 - statistics
cssclasses:
 - romana
---
Tenemos datos $y_{1}, \dots, y_{n}$ que vienen de una distribución $F$ que no conocemos, y queremos estimarla **sin suponer nada** sobre su forma: ni que sea normal, ni que tenga densidad. Lo único que sabemos de $F$ es lo que vimos, así que el estimador más simple le da a cada observación la misma probabilidad, $\frac{1}{n}$. Es el punto de partida de toda la estimación no paramétrica, y entender **qué le falta** es lo que motiva los estimadores de densidad y las mezclas del curso.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup>

> Sin suponer nada, lo mejor que podemos hacer es repartir la probabilidad entre lo que ya vimos.

Para escribirla necesitamos la distribución más simple de todas: la que pone toda la probabilidad en un punto.

> [!theorem] **Definición.** (Masa puntual)
>
> Sea $y \in \mathbb{R}^{d}$. La **masa puntual** (o **delta de Dirac**) en $y$ es la [[Medida de Probabilidad|medida de probabilidad]] $\delta_{y}$ sobre los borelianos de $\mathbb{R}^{d}$ dada por
> $$
> \delta_{y}(A) = \mathbb{1}_{A}(y) = \begin{cases} 1 & \text{ si } y \in A \\ 0 & \text{ o.c. } \end{cases}
> $$
> Es la distribución de la v.a. constante $X = y$.

> [!theorem] **Definición.** (Distribución empírica)
>
> Sean $y_{1}, \dots, y_{n}$ observaciones. La **distribución empírica** es
> $$
> \widehat{P}_{n} = \frac{1}{n}\sum_{i=1}^{n} \delta_{y_{i}}, \qquad \text{i.e.} \qquad \widehat{P}_{n}(A) = \frac{\#\{ i \mid y_{i} \in A \}}{n}
> $$
> En $\mathbb{R}$, su [[Funcion de Distribucion Acumulada|función de distribución]] es la **función de distribución empírica**
> $$
> \widehat{F}_{n}(x) = \widehat{P}_{n}\big((-\infty, x]\big) = \frac{1}{n}\sum_{i=1}^{n} \mathbb{1}(y_{i} \leq x)
> $$

> [!tip|idea]- **Idea Intuitiva.**
>
> $\widehat{P}_{n}$ es la ley de "escoger uno de los datos al azar, todos con la misma proba.". Su función de distribución $\widehat{F}_{n}$ es una escalera que sube $\frac{1}{n}$ en cada dato (o $\frac{k}{n}$ si el dato se repite $k$ veces).
>
> %% Pendiente: figura SVG de la escalera F̂_n sobre la F verdadera, con los datos como rayitas en el eje. %%

> [!observation]+ **Observación.**
>
> 1. $\widehat{P}_{n}$ sí es una medida de probabilidad: es no negativa, $\widehat{P}_{n}(\mathbb{R}^{d}) = \frac{n}{n} = 1$, y es $\sigma$-aditiva porque cada $\delta_{y_{i}}$ lo es.
> 2. Antes de ver los datos, $\widehat{P}_{n}$ es **aleatoria**: es una función de las v.a.s $Y_{1}, \dots, Y_{n}$. Es nuestro primer ejemplo de una *medida de probabilidad aleatoria*, que será el objeto central del curso.
> 3. Ya es una **mezcla**: $n$ componentes (las $\delta_{y_{i}}$), con pesos iguales $\frac{1}{n}$, centradas en los datos.

> [!example]- **Ejemplo 1.**
>
> Con los datos $2, 5, 5, 9$ ($n = 4$):
> $$
> \widehat{F}_{4}(x) = \begin{cases} 0 & x < 2 \\ \frac{1}{4} & 2 \leq x < 5 \\ \frac{3}{4} & 5 \leq x < 9 \\ 1 & x \geq 9 \end{cases}
> $$
> El salto en $5$ es de $\frac{2}{4}$ porque el $5$ aparece dos veces, y $\widehat{P}_{4}(\{ 5 \}) = \frac{1}{2}$. En cambio $\widehat{P}_{4}\big((5, 9)\big) = 0$: el intervalo no tiene datos.

### Qué tan bien estima a $F$

Si los datos son una muestra $Y_{1}, \dots, Y_{n}$ indep. con distribución $F$, ¿se parece $\widehat{F}_{n}$ a $F$? En cada punto fijo $x$, $\widehat{F}_{n}(x)$ es solo la proporción de éxitos en $n$ ensayos, donde "éxito" es caer en $(-\infty, x]$.

> [!theorem] **Proposición.**
>
> Sean $Y_{1}, \dots, Y_{n}$ v.a.s indep. con función de distribución $F$, y sea $x \in \mathbb{R}$ fijo. Ent.
> 1. $n\widehat{F}_{n}(x) \sim \operatorname{Bin}\big(n, F(x)\big)$.
> 2. $\operatorname{E}\big(\widehat{F}_{n}(x)\big) = F(x)$ y $\displaystyle \operatorname{Var}\big(\widehat{F}_{n}(x)\big) = \frac{F(x)\big(1 - F(x)\big)}{n}$.
> 3. Para todo $\varepsilon > 0$, $\displaystyle P\Big(\big\lvert \widehat{F}_{n}(x) - F(x) \big\rvert \geq \varepsilon\Big) \leq \frac{1}{4n\varepsilon^{2}} \xrightarrow[n \to \infty]{} 0$.

> [!proof]- **Proof.**
>
> 1. Las indicadoras $\mathbb{1}(Y_{i} \leq x)$ son indep. (funciones de v.a.s indep.) y cada una es [[Distribucion de Bernoulli|Bernoulli]] con $P(Y_{i} \leq x) = F(x)$. Su suma $n\widehat{F}_{n}(x)$ es entonces [[Distribucion Binomial|binomial]]$(n, F(x))$. $\blacksquare$
> 2. Por 1, $\operatorname{E}\big(n\widehat{F}_{n}(x)\big) = nF(x)$ y $\operatorname{Var}\big(n\widehat{F}_{n}(x)\big) = nF(x)(1 - F(x))$. Dividiendo entre $n$ y $n^{2}$ (propiedades de [[Esperanza]] y [[Varianza]]) sale la afirmación. $\blacksquare$
> 3. Por la desigualdad de Chebyshev ($P(\lvert X - \operatorname{E}X \rvert \geq \varepsilon) \leq \frac{\operatorname{Var}X}{\varepsilon^{2}}$) y por 2,
> $$
> P\Big(\big\lvert \widehat{F}_{n}(x) - F(x) \big\rvert \geq \varepsilon\Big) \leq \frac{F(x)(1 - F(x))}{n\varepsilon^{2}} \leq \frac{1}{4n\varepsilon^{2}}
> $$
> pues $t(1 - t) \leq \frac{1}{4}$ para $t \in [0,1]$ (el máximo de la parábola es en $t = \frac{1}{2}$). $\blacksquare$

La Proposición es **punto a punto**: para cada $x$ por separado. El resultado fuerte dice que la escalera se pega a $F$ en todos los puntos a la vez.

> [!theorem] **Teorema.** (Glivenko–Cantelli)
>
> Sean $Y_{1}, Y_{2}, \dots$ v.a.s indep. con función de distribución $F$. Ent., con proba. $1$,
> $$
> \sup_{x \in \mathbb{R}} \big\lvert \widehat{F}_{n}(x) - F(x) \big\rvert \xrightarrow[n \to \infty]{} 0
> $$

> [!proof]- **Proof.**
>
> Usa la ley fuerte de los grandes números en cada punto y un argumento de monotonía para pasar a todos los $x$ a la vez. Está en Durrett.<sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup>
> %% Pendiente: escribir la prueba cuando esté la nota de la ley fuerte de los grandes números. %%

> [!observation]+ **Observación.** (Cuántos datos hacen falta)
>
> La desigualdad de Dvoretzky–Kiefer–Wolfowitz (Wasserman, Teo. 7.5, sin prueba) da una cota para todos los $x$ a la vez y para cualquier $F$:
> $$
> P\Big(\sup_{x} \big\lvert \widehat{F}_{n}(x) - F(x) \big\rvert > \varepsilon\Big) \leq 2e^{-2n\varepsilon^{2}}
> $$
> Igualando la cota a $\alpha$, la banda $\widehat{F}_{n}(x) \pm \varepsilon_{n}$ con $\varepsilon_{n} = \sqrt{\frac{1}{2n}\ln\frac{2}{\alpha}}$ contiene a **toda** la $F$ con proba. al menos $1 - \alpha$. Para una banda de ancho $\pm 0.05$ al $95\%$ hacen falta $n \geq \frac{\ln 40}{2(0.05)^{2}} \approx 738$ datos.

### Lo que no puede hacer

Para la función de distribución, $\widehat{F}_{n}$ es excelente. El problema es todo lo demás:

> [!theorem] **Proposición.**
>
> Sea $\widehat{P}_{n}$ la distribución empírica de $y_{1}, \dots, y_{n}$. Ent.
> 1. $\widehat{P}_{n}(A) = 0$ para todo $A$ que no contenga ningún dato. En particular, $\widehat{P}_{n}(\{ y \}) = 0$ para todo valor nuevo $y \notin \{ y_{1}, \dots, y_{n} \}$, y $\widehat{P}_{n}\big((\max_{i} y_{i}, \infty)\big) = 0$.
> 2. $\widehat{P}_{n}$ no tiene [[Funcion de Densidad de Probabilidad|función de densidad]].

> [!proof]- **Proof.**
>
> 1. Si $A$ no tiene datos, $\delta_{y_{i}}(A) = 0$ para todo $i$. $\blacksquare$
> 2. Sup. que existe $f$ con $\widehat{P}_{n}(A) = \int_{A} f$ para todo boreliano $A$. Con $A = \{ y_{1} \}$, $\int_{\{ y_{1} \}} f = 0$ (la integral sobre un punto es $0$), pero $\widehat{P}_{n}(\{ y_{1} \}) \geq \frac{1}{n} > 0$, una contradicción! $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. Usada para predecir, $\widehat{P}_{n}$ dice "el siguiente dato será uno de los que ya vimos". Para datos continuos (estaturas, temperaturas) eso pasa con proba. $0$.
> 2. Supone implícitamente que la distribución es **discreta**: toda la masa está en los valores observados.
> 3. No dice nada de **grupos**: trata a los $n$ datos como $n$ átomos sin relación entre sí.
> 4. Donde sí sirve es para cantidades que son promedios. La media de $\widehat{P}_{n}$ es $\int y \, \widehat{P}_{n}(dy) = \frac{1}{n}\sum_{i} y_{i} = \bar{y}$, y en general $\int g \, d\widehat{P}_{n} = \frac{1}{n}\sum_{i} g(y_{i})$: estimar $\operatorname{E}(g(Y))$ cambiando $F$ por $\widehat{F}_{n}$ (estimador *plug-in*) es exactamente el [[Metodo de Monte Carlo|método de Monte Carlo]] con los datos como simulaciones.

> [!Info]- **Nota!** (Dónde reaparece)
>
> En el proceso de Dirichlet (cuando los datos vienen directamente de la distribución desconocida, sin mezcla), la media de la posterior de esa distribución es un promedio entre la medida base $G$ que elegimos a priori y la empírica: $\frac{\alpha\, G + n\widehat{P}_{n}}{\alpha + n}$. Con muchos datos, gana $\widehat{P}_{n}$; con pocos, gana $G$. Es la misma idea de "promedio ponderado" que en la [[Inferencia Bayesiana]] de una moneda.

El arreglo natural para 1 y 2 es **suavizar**: cambiar cada masa puntual $\delta_{y_{i}}$ por un montoncito de probabilidad alrededor de $y_{i}$.

---
Se usa en: [[Estimador de Densidad por Kernel]], [[Mezclas Gaussianas]] (prueba de densidad), [[Escuela AME]] (motivación: por qué no basta para estimar densidades ni grupos).

Siguiente: [[Estimador de Densidad por Kernel]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Larry Wasserman, *All of Statistics*, cap. 7, §7.1 (pp. 97–99). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Rick Durrett, *Probability: Theory and Examples* (5a ed.), §2.4, Teo. 2.4.9 (p. 79). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
