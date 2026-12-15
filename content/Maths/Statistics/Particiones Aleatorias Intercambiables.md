---
modified: 2026-12-10T19:27:12Z
title: "Particiones Aleatorias Intercambiables"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Exchangeable Random Partition
 - EPPF
 - Paintbox de Kingman
tags:
 - statistics
 - bayesian
cssclasses:
 - romana
---
Agrupar $n$ datos es partir el conjunto de índices $\{ 1, \dots, n \}$ en bloques: los datos de un bloque están juntos. Si las asignaciones $d_{i}$ de una [[Mezclas Gaussianas|mezcla]] son aleatorias, la agrupación también lo es: es una **partición aleatoria**. Y si los datos son [[Intercambiabilidad|intercambiables]], los nombres de los grupos no importan, solo quién está con quién. El teorema de Kingman hace para las particiones lo que el [[Teorema de de Finetti]] hace para las sucesiones: toda partición intercambiable sale de sortear unos pesos al azar y luego asignar cada dato a un grupo con esos pesos. Por eso la ley de los pesos de una [[Medida de Probabilidad Aleatoria]] es, al mismo tiempo, una prior sobre las agrupaciones.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup> <sup><a href="#user-content-fn-inline-3" id="user-content-fnref-inline-3" data-footnote-ref class="internal">3</a></sup>

> Una agrupación es quién está con quién; el nombre del grupo no importa.

> [!theorem] **Definición.** (Partición)
>
> Una **partición** de $[n] := \{ 1, \dots, n \}$ es una colección $\{ A_{1}, \dots, A_{k} \}$ de subconjuntos no vacíos (los **bloques**), disjuntos dos a dos, cuya unión es $[n]$. El orden de los bloques no importa.
>
> Dadas etiquetas $d_{1}, \dots, d_{n}$, la **partición inducida** tiene como bloques los conjuntos no vacíos $\{ i : d_{i} = j \}$.

> [!example]- **Ejemplo 1.** (Etiquetas distintas, misma partición)
>
> Con $n = 5$, las etiquetas $(d_{1}, \dots, d_{5}) = (1, 1, 2, 1, 2)$ y $(7, 7, 3, 7, 3)$ inducen la misma partición $\{ \{ 1, 2, 4 \}, \{ 3, 5 \} \}$. Esto es el [[Mezclas Gaussianas|cambio de etiquetas]] dicho con particiones: lo que se puede aprender de los datos es la partición, no los números de los grupos.

### Particiones intercambiables

> [!theorem] **Definición.** (Partición intercambiable; EPPF)
>
> Una partición aleatoria $\rho_{n}$ de $[n]$ es **intercambiable** si su ley no cambia al permutar los índices. Equivalentemente, existe una función simétrica $p$ tq. para toda partición $\{ A_{1}, \dots, A_{k} \}$,
> $$
> P\big(\rho_{n} = \{ A_{1}, \dots, A_{k} \}\big) = p\big(\lvert A_{1} \rvert, \dots, \lvert A_{k} \rvert\big)
> $$
> i.e. la proba. depende solo de los **tamaños** de los bloques. A $p$ se le llama **EPPF** (*exchangeable partition probability function*). Una partición aleatoria de $\mathbb{N}$ es intercambiable si su restricción a $[n]$ lo es para todo $n$.

> [!Info]- **Nota!** (Otras notaciones)
>
> Las diapositivas escriben $\Pi_{N}$ para la partición, pero ya usamos $\Pi$ para la ley de $Q$; aquí la partición es $\rho_{n}$, como en Müller. Orbanz escribe $\Psi$ para la partición y $L_{i}$ para las etiquetas; Pitman escribe $\Pi_{n}$ y $P_{i}^{\downarrow}$ para las frecuencias ordenadas de mayor a menor.

### La caja de pinturas

Hay una forma natural de producir particiones intercambiables: sortear pesos, y luego pintar cada dato con un color escogido con esos pesos, indep. de los demás.

> [!tip|idea]- **Idea Intuitiva.**
>
> Partimos $[0,1]$ en intervalos de largos $w_{1}, w_{2}, \dots$ (una caja con colores). Cada dato tira un punto uniforme en $[0,1]$ y se pinta del color del intervalo donde cayó. Dos datos están en el mismo bloque si quedaron del mismo color.
>
> %% Pendiente: figura SVG de la caja de pinturas: el intervalo [0,1] partido en w_1, w_2, w_3, ..., puntos U_i y la partición que resulta. %%

> [!theorem] **Proposición.** (Paintbox)
>
> Sean $w = (w_{1}, w_{2}, \dots)$ pesos aleatorios con $\sum_{j} w_{j} = 1$ y, dado $w$, $d_{1}, \dots, d_{n}$ indep. con $P(d_{i} = j \mid w) = w_{j}$. Ent. la partición inducida $\rho_{n}$ es intercambiable y
> $$
> P\big(\rho_{n} = \{ A_{1}, \dots, A_{k} \}\big) = \sum_{(j_{1}, \dots, j_{k})\ \text{distintos}} \operatorname{E}\Big( \prod_{l=1}^{k} w_{j_{l}}^{\lvert A_{l} \rvert} \Big)
> $$
> donde la suma recorre las $k$-adas ordenadas de enteros positivos distintos.

> [!proof]- **Proof.**
>
> **Borrador.** "$\rho_{n} = \{ A_{1}, \dots, A_{k} \}$" quiere decir que cada bloque tiene un color y bloques distintos tienen colores distintos. Partimos el evento según qué color le tocó a cada bloque, y dado $w$ cada pedazo es un producto por indep.
>
> **Proof.** El evento $\{ \rho_{n} = \{ A_{1}, \dots, A_{k} \} \}$ es la unión **disjunta**, sobre las $k$-adas $(j_{1}, \dots, j_{k})$ de colores distintos, de los eventos
> $$
> E_{j_{1}, \dots, j_{k}} = \{ d_{i} = j_{l} \ \text{ para todo } i \in A_{l},\ l = 1, \dots, k \}
> $$
> Son disjuntos porque la $k$-ada queda determinada por las $d_{i}$. Dado $w$, las $d_{i}$ son indep., ent.
> $$
> P(E_{j_{1}, \dots, j_{k}} \mid w) = \prod_{l=1}^{k}\prod_{i \in A_{l}} w_{j_{l}} = \prod_{l=1}^{k} w_{j_{l}}^{\lvert A_{l} \rvert}
> $$
> Sumando sobre las $k$-adas y tomando esperanza (la suma es de términos $\geq 0$, así que la esperanza entra por convergencia monótona) se obtiene la fórmula. El lado derecho depende solo de $\lvert A_{1} \rvert, \dots, \lvert A_{k} \rvert$, así que $\rho_{n}$ es intercambiable. $\blacksquare$

> [!theorem] **Corolario.** (Proba. de estar juntos)
>
> En la situación anterior, para $i \neq i'$,
> $$
> P(d_{i} = d_{i'}) = \operatorname{E}\Big( \sum_{j} w_{j}^{2} \Big)
> $$

> [!proof]- **Proof.**
>
> Con $n = 2$ y la partición de un solo bloque $\{ \{ 1, 2 \} \}$, la Proposición da $\sum_{j} \operatorname{E}(w_{j}^{2})$. Por intercambiabilidad, cualquier par $i \neq i'$ tiene la misma proba. que el par $(1, 2)$. $\blacksquare$

> [!example]- **Ejemplo 2.** (Proceso de Dirichlet)
>
> Con pesos stick-breaking $v_{j} \overset{\text{iid}}{\sim} \operatorname{Beta}(1, \alpha)$ (ver [[Medida de Probabilidad Aleatoria]]), $w_{j}^{2} = v_{j}^{2}\prod_{l<j}(1 - v_{l})^{2}$ y, por indep.,
> $$
> \operatorname{E}(w_{j}^{2}) = \operatorname{E}(v^{2})\,\big(\operatorname{E}(1-v)^{2}\big)^{j-1}
> $$
> donde, para $v \sim \operatorname{Beta}(1, \alpha)$,
> $$
> \operatorname{E}(v^{2}) = \frac{2}{(1+\alpha)(2+\alpha)}, \qquad \operatorname{E}(1-v)^{2} = \frac{\alpha}{2+\alpha}
> $$
> Sumando la serie geométrica,
> $$
> P(d_{1} = d_{2}) = \frac{2}{(1+\alpha)(2+\alpha)} \cdot \frac{1}{1 - \frac{\alpha}{2+\alpha}} = \frac{2}{(1+\alpha)(2+\alpha)} \cdot \frac{2+\alpha}{2} = \frac{1}{1+\alpha}
> $$
> Con $\alpha$ chico, dos datos casi seguro están juntos a priori; con $\alpha$ grande, casi seguro están separados. (Verificado con una simulación.)

> [!example]- **Ejemplo 3.** (Las cinco particiones de $\{1,2,3\}$ bajo el DP)
>
> Para el proceso de Dirichlet, la EPPF es (Müller, ec. 2.10; se deduce en [[Proceso del Restaurante Chino]])
> $$
> p(n_{1}, \dots, n_{k}) = \frac{\alpha^{k-1}\prod_{l=1}^{k}(n_{l} - 1)!}{(1+\alpha)(2+\alpha)\cdots(n-1+\alpha)}
> $$
> Con $n = 3$: $p(3) = \frac{2}{(1+\alpha)(2+\alpha)}$, $p(2,1) = \frac{\alpha}{(1+\alpha)(2+\alpha)}$ y $p(1,1,1) = \frac{\alpha^{2}}{(1+\alpha)(2+\alpha)}$. Hay una partición de tipo $(3)$, tres de tipo $(2,1)$ y una de tipo $(1,1,1)$, y en efecto
> $$
> \frac{2 + 3\alpha + \alpha^{2}}{(1+\alpha)(2+\alpha)} = 1
> $$

### El teorema de Kingman

La caja de pinturas no es solo un ejemplo: es **todas** las particiones intercambiables, igual que "dado $\theta$, iid" es todas las sucesiones intercambiables.

> [!theorem] **Teorema.** (Representación de Kingman)
>
> Sea $\rho$ una partición aleatoria intercambiable de $\mathbb{N}$. Ent.
> 1. Cada bloque tiene **frecuencia asintótica**: si $N_{n,j}$ es el tamaño del $j$-ésimo bloque más grande de $\rho$ restringida a $[n]$, ent. $\frac{N_{n,j}}{n} \to w_{j}$ con proba. $1$.
> 2. Dados esos límites $w = (w_{1}, w_{2}, \dots)$, la partición se distribuye como la caja de pinturas con pesos $w$. Si $\sum_{j} w_{j} < 1$, lo que sobra, $1 - \sum_{j} w_{j}$, produce bloques de un solo elemento (el **polvo**).

> [!proof]- **Proof.**
>
> **Esbozo** (Pitman, Teo. 2.2, siguiendo a Aldous). Le damos a cada bloque de $\rho$ una etiqueta uniforme en $[0,1]$, indep. de todo, y sea $X_{i}$ la etiqueta del bloque de $i$. La sucesión $X_{1}, X_{2}, \dots$ es intercambiable, así que por el [[Teorema de de Finetti]] es iid dada una distribución aleatoria $F$, y por Glivenko–Cantelli (ver [[Distribucion Empirica]]) $F$ es el límite uniforme de las empíricas. Los átomos de la empírica son los bloques, con masa $\frac{N_{n,j}}{n}$, así que convergen a los átomos de $F$: eso da 1. Y "iid de $F$" es exactamente la caja de pinturas con pesos los átomos de $F$ (la parte continua de $F$ da etiquetas que no se repiten: el polvo), lo que da 2. Los detalles están en Pitman y en Orbanz, Teo. 6.10. $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. La prior de una agrupación queda determinada por la **ley de los pesos**: los átomos $\theta_{j}$ no entran en la fórmula de la Proposición. Escoger el proceso de Dirichlet, Pitman–Yor u otro es escoger cómo se reparten los grupos a priori.
> 2. Con un proceso de species sampling **propio** no hay polvo: casi seguro todo dato cae en algún bloque grande a la larga.
> 3. En la posterior, lo que se reporta es la **proba. de co-agrupamiento** $P(d_{i} = d_{i'} \mid y_{1}, \dots, y_{n})$, la versión posterior del Corolario. Arregladas en una matriz $n \times n$, es la matriz de afinidad (ver [[Componentes de una Mezcla vs. Grupos Reales]]).

---
Se usa en: [[Escuela AME]] (`gibbs_map_cluster` y `var_map_cluster` dan una partición; la matriz de afinidad es la proba. posterior de co-agrupamiento; el parámetro $\alpha$ mueve la prior de los grupos).

Siguiente: [[Componentes de una Mezcla vs. Grupos Reales]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Peter Orbanz, *Lecture Notes on Bayesian Nonparametrics*, cap. 2, §2.6 (pp. 15–16), y cap. 6, §6.4 (pp. 48–50). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Jim Pitman, *Combinatorial Stochastic Processes*, cap. 2, §2.1–2.2 (pp. 38–45). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-3">

Peter Müller et al., *Bayesian Nonparametric Data Analysis*, cap. 2, §2.3 (pp. 15–16). <a href="#user-content-fnref-inline-3" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
