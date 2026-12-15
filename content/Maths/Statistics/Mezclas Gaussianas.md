---
modified: 2026-12-10T19:27:12Z
title: "Mezclas Gaussianas"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Mezcla de Normales
 - Modelo de Mezclas
 - Gaussian Mixture Model
tags:
 - statistics
cssclasses:
 - romana
---
Una sola [[Distribucion Normal|normal]] es demasiado rígida para datos reales: es simétrica, tiene una sola moda y su forma está fija. El [[Estimador de Densidad por Kernel|estimador por kernel]] es lo contrario: con kernel gaussiano es una suma de $n$ normales, una por dato, con pesos, centros y escala fijados de antemano. El punto medio es usar **pocas** normales y dejar que los datos decidan cuánto pesa cada una, dónde está y qué tan ancha es. Eso es una mezcla gaussiana, y es el modelo que `pyrichlet` ajusta.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup> <sup><a href="#user-content-fn-inline-3" id="user-content-fnref-inline-3" data-footnote-ref class="internal">3</a></sup>

> Una mezcla es escoger un grupo al azar y luego sacar un dato de ese grupo.

> [!tip|idea]- **Idea Intuitiva.**
>
> La densidad de una mezcla es un promedio ponderado de campanas: cada componente aporta su campana multiplicada por su peso. Donde las campanas están separadas aparecen varias modas; donde se enciman, se suman en una forma asimétrica o con colas pesadas.
>
> %% Pendiente: figura SVG de 0.3 N(0,1) + 0.7 N(4,1): las dos campanas ponderadas punteadas y la mezcla sólida. %%

> [!theorem] **Definición.** (Mezcla finita)
>
> Sean $K \in \mathbb{N}^{+}$, **pesos** $w = (w_{1}, \dots, w_{K})$ con $w_{j} \geq 0$ y $\sum_{j=1}^{K} w_{j} = 1$, y densidades $k(\cdot \mid \theta_{1}), \dots, k(\cdot \mid \theta_{K})$ de una familia paramétrica (las **componentes**, o **kernels**). La **mezcla** de las componentes con pesos $w$ es la densidad
> $$
> f(y) = \sum_{j=1}^{K} w_{j}\, k(y \mid \theta_{j})
> $$
> Si cada componente es normal, $k(y \mid \theta_{j}) = \varphi(y \mid \mu_{j}, \sigma_{j}^{2})$ con $\theta_{j} = (\mu_{j}, \sigma_{j}^{2})$, decimos que es una **mezcla gaussiana**. En $\mathbb{R}^{d}$ es igual con la normal multivariada $\operatorname{N}(\mu_{j}, \Sigma_{j})$.

> [!Info]- **Nota!** (Otras notaciones)
>
> Usamos la de las diapositivas del curso y de `pyrichlet`: pesos $w_{j}$, parámetros $\theta_{j} = (\mu_{j}, \Sigma_{j})$, asignaciones $d_{i}$. Bishop escribe $\pi_{k}$ para los pesos y una variable latente $\mathbf{z}$ en codificación "1-de-$K$" (un vector con un solo $1$); Gelman usa $\lambda_{h}$ o $\pi_{h}$, $H$ componentes e indicadoras $z_{i}$; Orbanz escribe $c_{k}$ para los pesos, $L_{i}$ para la asignación y $\phi_{k}$ para los parámetros.

> [!theorem] **Proposición.** (Propiedades)
>
> Sea $f = \sum_{j=1}^{K} w_{j}\,\varphi(\cdot \mid \mu_{j}, \sigma_{j}^{2})$ una mezcla gaussiana en $\mathbb{R}$ y $Y$ una v.a. con densidad $f$. Ent.
> 1. $f$ es una [[Funcion de Densidad de Probabilidad|función de densidad]].
> 2. $\displaystyle \operatorname{E}(Y) = \sum_{j=1}^{K} w_{j}\mu_{j} =: \bar{\mu}$.
> 3. $\displaystyle \operatorname{Var}(Y) = \sum_{j=1}^{K} w_{j}\sigma_{j}^{2} + \sum_{j=1}^{K} w_{j}(\mu_{j} - \bar{\mu})^{2}$, i.e. la varianza dentro de los grupos más la varianza entre los centros.

> [!proof]- **Proof.**
>
> 1. $f \geq 0$ y $\int f = \sum_{j} w_{j}\int \varphi(\cdot \mid \mu_{j}, \sigma_{j}^{2}) = \sum_{j} w_{j} = 1$. $\blacksquare$
> 2. Por linealidad de la integral, $\int y f(y)\,dy = \sum_{j} w_{j}\int y\,\varphi(y \mid \mu_{j}, \sigma_{j}^{2})\,dy = \sum_{j} w_{j}\mu_{j}$. $\blacksquare$
> 3. Igual que en 2, $\operatorname{E}(Y^{2}) = \sum_{j} w_{j}(\sigma_{j}^{2} + \mu_{j}^{2})$. Ent.
> $$
> \begin{align}
> \operatorname{Var}(Y) &= \sum_{j} w_{j}\sigma_{j}^{2} + \sum_{j} w_{j}\mu_{j}^{2} - \bar{\mu}^{2} \\[0.5em]
> &= \sum_{j} w_{j}\sigma_{j}^{2} + \sum_{j} w_{j}(\mu_{j} - \bar{\mu})^{2}
> \end{align}
> $$
> pues $\sum_{j} w_{j}(\mu_{j} - \bar{\mu})^{2} = \sum_{j} w_{j}\mu_{j}^{2} - 2\bar{\mu}\sum_{j} w_{j}\mu_{j} + \bar{\mu}^{2}\sum_{j} w_{j} = \sum_{j} w_{j}\mu_{j}^{2} - \bar{\mu}^{2}$. $\blacksquare$

> [!example]- **Ejemplo 1.** (Dos modas que una normal no ve)
>
> Sea $f = \frac{1}{2}\operatorname{N}(-2, 1) + \frac{1}{2}\operatorname{N}(2, 1)$. Por la Proposición, $\operatorname{E}(Y) = 0$ y $\operatorname{Var}(Y) = 1 + \frac{1}{2}(4) + \frac{1}{2}(4) = 5$. La normal con la misma media y varianza, $\operatorname{N}(0, 5)$, tiene su máximo en $0$, pero
> $$
> f(0) \approx 0.054, \qquad f(2) \approx 0.200, \qquad \text{contra} \qquad \varphi(0 \mid 0, 5) \approx 0.178
> $$
> La mezcla casi no tiene probabilidad donde la normal pone su moda: media y varianza no ven las dos jorobas.

> [!observation]+ **Observación.** (Mezcla no es suma)
>
> Si $X_{1} \sim \operatorname{N}(\mu_{1}, \sigma_{1}^{2})$ y $X_{2} \sim \operatorname{N}(\mu_{2}, \sigma_{2}^{2})$ son indep., ent. $w_{1}X_{1} + w_{2}X_{2}$ es **normal** (sumas de normales indep., ver [[Distribucion Normal]]): una sola joroba. La mezcla **no** suma las v.a.s; suma las **densidades**. La v.a. de la mezcla es "$X_{1}$ con proba. $w_{1}$, $X_{2}$ con proba. $w_{2}$", y por eso puede tener dos jorobas.

### Escoger el grupo y luego el dato

La frase del principio es literal: una mezcla se puede simular en dos pasos, y esa forma de verla es la que hace posible ajustar el modelo y hablar de grupos.

> [!theorem] **Proposición.** (Representación con asignaciones)
>
> Sea $d$ una v.a. con $P(d = j) = w_{j}$ para $j = 1, \dots, K$ (una **asignación**), y sea $Y$ tq. $Y \mid d = j$ tiene densidad $k(\cdot \mid \theta_{j})$. Ent. $Y$ tiene densidad $f = \sum_{j} w_{j}\,k(\cdot \mid \theta_{j})$.

> [!proof]- **Proof.**
>
> Los eventos $\{ d = j \}$ forman una partición, así que por [[Probablidad Total|proba. total]], para todo intervalo $A$,
> $$
> P(Y \in A) = \sum_{j=1}^{K} P(Y \in A \mid d = j)\,P(d = j) = \sum_{j=1}^{K} w_{j}\int_{A} k(y \mid \theta_{j})\,dy = \int_{A} f(y)\,dy
> $$
> $\blacksquare$

Con $n$ datos, cada $y_{i}$ tiene su propia asignación $d_{i}$, que **no** observamos: es una variable latente. Saber a qué grupo pertenece cada dato es el problema de agrupamiento (*clustering*). Lo que sí podemos calcular es qué tan probable es cada grupo, una vez visto el dato:

> [!theorem] **Proposición.** (Responsabilidades)
>
> En la situación anterior, para $y$ con $f(y) > 0$,
> $$
> r_{j}(y) := P(d = j \mid Y = y) = \frac{w_{j}\,k(y \mid \theta_{j})}{\sum_{l=1}^{K} w_{l}\,k(y \mid \theta_{l})}
> $$
> y $r_{1}(y) + \dots + r_{K}(y) = 1$. A $r_{j}(y)$ se le llama **responsabilidad** de la componente $j$ sobre $y$.

> [!proof]- **Proof.**
>
> Es el [[Teorema de Bayes]] con la partición $\{ d = j \}$: $w_{j}$ es la proba. a priori del grupo $j$ y $k(y \mid \theta_{j})$ hace el papel de $P(A \mid B_{j})$ (con densidades, igual que en la [[Inferencia Bayesiana]]). Las $r_{j}$ suman $1$ porque comparten denominador. $\blacksquare$

> [!example]- **Ejemplo 2.** (Responsabilidades)
>
> Sea $f = 0.3\,\operatorname{N}(0,1) + 0.7\,\operatorname{N}(4,1)$. Como las dos varianzas son iguales, $\frac{\varphi(y \mid 4, 1)}{\varphi(y \mid 0, 1)} = e^{(y^{2} - (y-4)^{2})/2} = e^{4y - 8}$, ent.
> $$
> r_{1}(y) = \frac{0.3}{0.3 + 0.7\,e^{4y - 8}}
> $$
> - En $y = 2$ (a la mitad), $r_{1}(2) = 0.3$: las campanas valen lo mismo y decide el peso.
> - En $y = 1$, $r_{1}(1) = \frac{0.3}{0.3 + 0.7e^{-4}} \approx 0.959$.
> - En $y = 3$, $r_{1}(3) = \frac{0.3}{0.3 + 0.7e^{4}} \approx 0.008$.
>
> La asignación es incierta solo en la zona donde las campanas se enciman.

> [!Info]- **Nota!** (Cómo se ajusta)
>
> Si conociéramos las asignaciones $d_{i}$, estimar cada componente sería fácil: la media y la varianza de los datos de cada grupo, y los pesos con las proporciones. Si conociéramos $w$ y los $\theta_{j}$, las responsabilidades salen de la Proposición. El **algoritmo EM** alterna esos dos pasos, con $K$ fijo, y da una sola respuesta. La versión bayesiana pone priors sobre $w$ y los $\theta_{j}$ y da una posterior; todo eso es la sección de Fundamentos del curso.

### La medida de mezcla

Toda la información de una mezcla (cuántas componentes, sus pesos y sus parámetros) cabe en un solo objeto: una distribución **discreta** sobre el espacio de parámetros.

> [!theorem] **Definición.** (Medida de mezcla)
>
> La **medida de mezcla** de $f = \sum_{j} w_{j}\,k(\cdot \mid \theta_{j})$ es la distribución discreta
> $$
> P = \sum_{j=1}^{K} w_{j}\,\delta_{\theta_{j}}
> $$
> sobre el espacio de parámetros, donde $\delta_{\theta}$ es la masa puntual en $\theta$ (ver [[Distribucion Empirica]]). Con ella,
> $$
> f(y) = \int k(y \mid \theta)\,P(d\theta)
> $$
> donde la integral contra una medida discreta es la suma ponderada: $\int h\,dP = \sum_{j} w_{j}\,h(\theta_{j})$.

> [!observation]+ **Observación.**
>
> 1. Los átomos de $P$ son los parámetros de las componentes y sus masas son los pesos. Escoger el grupo y luego el dato es escoger $\theta \sim P$ y luego $y \sim k(\cdot \mid \theta)$.
> 2. El estimador por kernel gaussiano es el caso $P = \widehat{P}_{n}$ (la empírica de los datos) con $\sigma^{2} = h^{2}$ fijo: átomos en los datos, pesos $\frac{1}{n}$.
> 3. Nada obliga a que $K$ sea finito: con pesos $(w_{j})_{j \geq 1}$ que suman $1$ se tiene una mezcla **infinita**. Para hacer el modelo bayesiano hay que poner una prior sobre $P$, i.e. una [[Medida de Probabilidad Aleatoria|medida de probabilidad aleatoria]] discreta. Ese es el paso a las mezclas no paramétricas del curso.

### Las mezclas gaussianas son densas

¿Por qué normales? Por lo mismo que en cálculo se aproxima con polinomios: el teorema de Weierstrass dice que los polinomios son **densos** en las funciones continuas de $[a,b]$, i.e. cualquier función continua se aproxima tanto como queramos con un polinomio. Con las mezclas gaussianas pasa lo mismo, pero con distribuciones.

> [!tip|idea]- **Idea Intuitiva.**
>
> Para cualquier $F$, tomamos muchos datos de $F$ y su estimador por kernel gaussiano con $h$ chico. Es una mezcla finita de normales, y es la empírica (que ya se parece a $F$) más un ruido de tamaño $h$ (que casi no la mueve).

> [!theorem] **Teorema.** (Densidad de las mezclas gaussianas)
>
> Sea $F$ una función de distribución en $\mathbb{R}$. Existe una sucesión $\{ G_{m} \}$ de funciones de distribución de mezclas gaussianas finitas tq. $G_{m}(x) \to F(x)$ en todo punto $x$ donde $F$ es continua.

> [!proof]- **Proof.**
>
> **Borrador.** Juntamos dos cosas que ya tenemos. Glivenko–Cantelli ([[Distribucion Empirica]]) da datos con $\widehat{F}_{n} \to F$ uniformemente, y la Prop. 3 del [[Estimador de Densidad por Kernel]] dice que el estimador gaussiano es la ley de $Y^{*} + hZ$, con $Y^{*} \sim \widehat{P}_{n}$ y $Z \sim \operatorname{N}(0,1)$ indep. Hay que acotar $P(Y^{*} + hZ \leq x)$ por arriba y por abajo con $\widehat{F}_{n}$ evaluada en $x \pm \delta$.
>
> **Proof.** Sean $Y_{1}, Y_{2}, \dots$ v.a.s indep. con distribución $F$ (existen, p. ej. por el [[Metodo de la Transformada Inversa]]). Por Glivenko–Cantelli, el evento $\{ \sup_{x}\lvert \widehat{F}_{n}(x) - F(x) \rvert \to 0 \}$ tiene proba. $1$; en particular no es vacío, así que hay valores $y_{1}, y_{2}, \dots$ con $\sup_{x}\lvert \widehat{F}_{n}(x) - F(x) \rvert \to 0$. Sea $h_{n} = \frac{1}{n}$ y sea $G_{n}$ la función de distribución de la mezcla $\frac{1}{n}\sum_{i=1}^{n} \operatorname{N}(y_{i}, h_{n}^{2})$. Por la Prop. 3 del estimador por kernel, $G_{n}(x) = P(Y^{*} + h_{n}Z \leq x)$.
>
> Sea $x$ un punto de continuidad de $F$ y sea $\delta > 0$.
> - Si $Y^{*} > x + \delta$ y $h_{n}Z > -\delta$, ent. $Y^{*} + h_{n}Z > x$. Así que $\{ Y^{*} + h_{n}Z \leq x \} \subseteq \{ Y^{*} \leq x + \delta \} \cup \{ h_{n}Z \leq -\delta \}$, y
> $$
> G_{n}(x) \leq \widehat{F}_{n}(x + \delta) + P\!\left(Z \leq -\tfrac{\delta}{h_{n}}\right)
> $$
> - Si $Y^{*} \leq x - \delta$ y $h_{n}Z \leq \delta$, ent. $Y^{*} + h_{n}Z \leq x$. Por indep.,
> $$
> G_{n}(x) \geq \widehat{F}_{n}(x - \delta)\,P\!\left(Z \leq \tfrac{\delta}{h_{n}}\right) \geq \widehat{F}_{n}(x - \delta) - P\!\left(Z > \tfrac{\delta}{h_{n}}\right)
> $$
>
> Cuando $n \to \infty$, $\widehat{F}_{n} \to F$ uniformemente y $P(Z > \frac{\delta}{h_{n}}) = P(Z < -\frac{\delta}{h_{n}}) \to 0$ porque $\frac{\delta}{h_{n}} = n\delta \to \infty$. Ent.
> $$
> F(x - \delta) \leq \liminf_{n \to \infty} G_{n}(x) \leq \limsup_{n \to \infty} G_{n}(x) \leq F(x + \delta)
> $$
> Haciendo $\delta \to 0$, $F(x + \delta) \to F(x)$ por continuidad por la derecha y $F(x - \delta) \to F(x)$ porque $x$ es punto de continuidad. $\therefore$ $G_{n}(x) \to F(x)$. $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. La prueba usa solo mezclas de **localización** (todas con la misma varianza $h_{n}^{2}$). Dejar que cada componente tenga su varianza, como en `pyrichlet`, solo da más flexibilidad, y en la práctica aproxima con muchas menos componentes.
> 2. Hay versiones más fuertes que no probamos: para densidades, la aproximación es en $L^{1}$ ($\int \lvert f - g \rvert \to 0$), y todo vale en $\mathbb{R}^{d}$. Bishop y Gelman lo mencionan sin prueba; Müller (§2.2.1, p. 11) lo atribuye a Lo (1984) para mezclas de localización y escala. En tus libros no hay una prueba completa.
> 3. Que la familia sea densa dice que la aproximación **existe**, no que pocas componentes basten. Para que el estimador bayesiano **converja** a la verdadera, además hace falta que la prior sobre $P$ tenga soporte completo; eso va en [[Medida de Probabilidad Aleatoria]].

### Las componentes no tienen nombre

> [!observation]+ **Observación.** (Cambio de etiquetas)
>
> Permutar los índices no cambia la mezcla: $0.2\,\operatorname{N}(0,1) + 0.8\,\operatorname{N}(-1,1)$ y $0.8\,\operatorname{N}(-1,1) + 0.2\,\operatorname{N}(0,1)$ son la misma densidad. La verosimilitud no distingue "la componente 1" de "la componente 2", y si la prior también es simétrica, la posterior de $\theta_{1}$ es igual a la de $\theta_{2}$. Por eso no tiene sentido reportar "la media del grupo 1" promediando simulaciones; lo que sí tiene sentido son cantidades que no dependen de las etiquetas, como la densidad o la proba. de que dos datos estén en el mismo grupo. Y una componente tampoco es necesariamente un grupo real: [[Componentes de una Mezcla vs. Grupos Reales]].

---
Se usa en: [[Escuela AME]] (`pyrichlet` ajusta mezclas gaussianas con pesos bayesianos no paramétricos; `gibbs_map_cluster` y `var_map_cluster` devuelven las asignaciones $d_{i}$).

Siguiente: [[Algoritmo EM]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Christopher M. Bishop, *Pattern Recognition and Machine Learning*, §2.3.9 (pp. 110–113) y §9.2 (pp. 430–432). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Peter Orbanz, *Lecture Notes on Bayesian Nonparametrics*, cap. 2, §2.1–2.2 (pp. 5–8). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-3">

Andrew Gelman et al., *Bayesian Data Analysis* (3a ed.), cap. 22, §22.1 y §22.3 (pp. 519–524, 533). <a href="#user-content-fnref-inline-3" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
