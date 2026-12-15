---
modified: 2026-12-10T19:27:12Z
title: "Componentes de una Mezcla vs. Grupos Reales"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Componentes vs. Grupos
 - Co-agrupamiento
 - Matriz de Afinidad
tags:
 - statistics
 - bayesian
cssclasses:
 - romana
---
Una [[Mezclas Gaussianas|mezcla gaussiana]] trae una agrupación gratis: cada dato pertenece a una componente. Es tentador leer cada componente como un grupo real (una especie, un tipo de cliente, una enfermedad). Pero el modelo no sabe nada de grupos reales: solo busca normales que, sumadas, se parezcan a la densidad. Esta nota junta las formas en que componentes y grupos se separan, y cómo resumir la agrupación de la posterior sin engañarse.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup>

> Una componente es una pieza de la aproximación, no necesariamente un grupo.

### Un grupo, varias componentes

> [!observation]+ **Observación.** (Un grupo sesgado se parte)
>
> Si un grupo real no es normal (asimétrico, con colas pesadas, acotado), una sola normal no lo describe. Por el teorema de densidad de las [[Mezclas Gaussianas]], el modelo lo aproxima con **varias** normales, y cada una cuenta como un grupo distinto. Ejemplo: tiempos de espera con distribución [[Distribucion Gamma|gamma]]; un solo proceso, pero la mezcla puede usar dos o tres campanas para seguir su asimetría y su cola.

### Dos grupos, una componente

Lo contrario pasa cuando los grupos se enciman: la mezcla de dos campanas cercanas parece una sola.

> [!theorem] **Proposición.**
>
> Sea $f = \frac{1}{2}\operatorname{N}(-\delta, 1) + \frac{1}{2}\operatorname{N}(\delta, 1)$ con $\delta > 0$. Ent. $y = 0$ es un **máximo** local de $f$ si $\delta < 1$ y un **mínimo** local si $\delta > 1$.

> [!proof]- **Proof.**
>
> Sea $\varphi$ la densidad $\operatorname{N}(0,1)$. Derivando dos veces, $\varphi''(x) = (x^{2} - 1)\varphi(x)$. Como $f(y) = \frac{1}{2}\varphi(y + \delta) + \frac{1}{2}\varphi(y - \delta)$ y $\varphi$ es par,
> $$
> f'(0) = \tfrac{1}{2}\varphi'(\delta) + \tfrac{1}{2}\varphi'(-\delta) = 0, \qquad f''(0) = \tfrac{1}{2}\varphi''(\delta) + \tfrac{1}{2}\varphi''(-\delta) = (\delta^{2} - 1)\varphi(\delta)
> $$
> pues $\varphi'$ es impar y $\varphi''$ es par. Como $\varphi(\delta) > 0$, el signo de $f''(0)$ es el de $\delta^{2} - 1$, y se concluye con el criterio de la segunda derivada. $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. Con centros a menos de dos desviaciones estándar ($2\delta < 2$), la mezcla de dos grupos tiene **una sola joroba** (numéricamente, una sola moda para $\delta = 0.9$; dos para $\delta = 1.1$). Con pocos datos, el modelo puede describir los dos grupos con una componente.
> 2. Al revés, una joroba no prueba que haya un solo grupo, y dos jorobas no prueban que haya dos: ver la sección anterior.

### El número de grupos

> [!observation]+ **Observación.** (Lo que suponen las mezclas infinitas)
>
> Las mezclas con proceso de Dirichlet o Pitman–Yor tienen una infinidad de componentes con proba. $1$. Con $n$ datos solo se ven $K_{n} \leq n$ de ellas, pero el modelo supone que, al crecer $n$, siempre aparecerán grupos nuevos. Si en verdad hay $K$ grupos con $K$ finito, el modelo está mal especificado: Miller y Harrison (2014, citado en Orbanz §2.9) mostraron que, con datos de una mezcla finita, la posterior del número de grupos **no** se concentra en el $K$ verdadero. Esto no estorba para estimar la **densidad**; estorba para **contar** grupos.

Orbanz separa tres situaciones, y cada una pide un modelo distinto:

| Supuesto sobre $K$ | Modelo adecuado |
|---|---|
| finito y conocido | mezcla finita con $K$ componentes |
| finito y desconocido | mezcla finita con prior sobre $K$ (p. ej. $K = K' + 1$, $K' \sim \operatorname{Poi}(\lambda)$), o una Dirichlet finita con muchas componentes y pesos dispersos |
| crece con los datos | mezcla infinita (Dirichlet, Pitman–Yor, …) |

Ver [[Numero de Componentes de una Mezcla]].

### Resumir la agrupación de la posterior

La posterior no da **una** agrupación: da una distribución sobre todas las [[Particiones Aleatorias Intercambiables|particiones]] de los datos. No hay "partición promedio", y la más probable (la moda, o MAP) suele tener una proba. diminuta y parecerse poco a las que le siguen (Müller §8.1). Lo que sí se puede resumir bien son los pares.

> [!theorem] **Definición.** (Matriz de co-agrupamiento)
>
> La **matriz de co-agrupamiento** (o **de afinidad**) es la matriz $n \times n$ con entradas
> $$
> M_{i i'} = P(d_{i} = d_{i'} \mid y_{1}, \dots, y_{n})
> $$
> i.e. la proba. posterior de que los datos $i$ e $i'$ estén en el mismo grupo. Con simulaciones $d^{(1)}, \dots, d^{(T)}$ de la posterior (Gibbs), se estima con la fracción de simulaciones en que estuvieron juntos, $\frac{1}{T}\sum_{t} \mathbb{1}_{\{ d_{i}^{(t)} = d_{i'}^{(t)} \}}$.

> [!observation]+ **Observación.**
>
> 1. $M$ **no** depende de las etiquetas: el [[Mezclas Gaussianas|cambio de etiquetas]] no la afecta, a diferencia de "la media del grupo 1".
> 2. A partir de $M$ se escoge una partición representativa: la de mínimos cuadrados de Dahl (la partición cuya matriz de indicadoras $\mathbb{1}_{\{ d_{i} = d_{i'} \}}$ está más cerca de $M$), o el **consenso espectral** de `pyrichlet`, que agrupa la matriz en $k$ bloques y absorbe fragmentos inestables.
> 3. Grupos chicos (hasta de un solo dato) suelen ser fragmentos de la aproximación, no grupos reales.
> 4. La última palabra la tiene el problema: si se conocen grupos reales para algunos datos (p. ej. la especie de los pingüinos), se comparan con un índice como el de Rand ajustado (ARI); si no, se pregunta si los grupos tienen sentido en la aplicación.

---
Se usa en: [[Escuela AME]] (`gibbs_eap_spectral_consensus_cluster(k)` y `var_eap_spectral_consensus_cluster(k)` resumen la matriz de afinidad; el caso de los pingüinos valida contra la especie con el ARI).

Siguiente: [[Numero de Componentes de una Mezcla]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Peter Orbanz, *Lecture Notes on Bayesian Nonparametrics*, cap. 2, §2.9 (pp. 19–20). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Peter Müller et al., *Bayesian Nonparametric Data Analysis*, cap. 8, §8.1 (pp. 145–146). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
