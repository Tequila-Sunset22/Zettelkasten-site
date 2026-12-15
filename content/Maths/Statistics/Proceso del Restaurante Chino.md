---
modified: 2026-12-10T19:27:12Z
title: "Proceso del Restaurante Chino"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Chinese Restaurant Process
 - CRP
 - Urna de Blackwell-MacQueen
tags:
 - statistics
 - bayesian
cssclasses:
 - romana
---
La predictiva del [[Proceso de Dirichlet]] dice que cada valor nuevo repite uno anterior o es nuevo, con probabilidades que solo dependen de cuántas veces se ha visto cada valor. Si olvidamos los valores y nos quedamos con quién repite con quién, obtenemos una regla para formar grupos uno por uno, sin construir nunca la medida infinita. Esa regla es el restaurante chino: los datos son clientes, los grupos son mesas. Da de una vez la [[Particiones Aleatorias Intercambiables|EPPF]] del proceso de Dirichlet y cuántos grupos esperar con $n$ datos, que es lo que se calibra al escoger $\alpha$.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup> <sup><a href="#user-content-fn-inline-3" id="user-content-fnref-inline-3" data-footnote-ref class="internal">3</a></sup>

> Al que más tiene, más se le da; y siempre cabe alguien nuevo.

> [!theorem] **Definición.** (Restaurante chino)
>
> Sea $\alpha > 0$. El cliente $1$ se sienta en la mesa $1$. Si ya hay $n$ clientes sentados en $k$ mesas, con $n_{1}, \dots, n_{k}$ clientes cada una, el cliente $n+1$
> $$
> \begin{gather}
> \text{se sienta en la mesa } j \text{ con proba. } \frac{n_{j}}{\alpha + n} \\[0.5em]
> \text{abre una mesa nueva con proba. } \frac{\alpha}{\alpha + n}
> \end{gather}
> $$
> La partición de los clientes en mesas es el **proceso del restaurante chino** $\operatorname{CRP}(\alpha)$.

> [!tip|idea]- **Idea Intuitiva.**
>
> Una mesa con mucha gente atrae a más gente (proporcional a su tamaño), así que unas pocas mesas se vuelven grandes. Pero siempre queda una "silla" de peso $\alpha$ en una mesa vacía, así que con más clientes siguen apareciendo mesas nuevas, cada vez más despacio.
>
> %% Pendiente: animación del restaurante: clientes llegando y sentándose, con las probabilidades de cada mesa. %%

> [!theorem] **Proposición.** (El DP produce el restaurante)
>
> Si $P \sim \operatorname{DP}(\alpha, G)$ con $G$ sin átomos y, dado $P$, $\phi_{1}, \phi_{2}, \dots \overset{\text{iid}}{\sim} P$, ent. la partición "$i$ y $i'$ juntos sii $\phi_{i} = \phi_{i'}$" es $\operatorname{CRP}(\alpha)$.

> [!proof]- **Proof.**
>
> Por el Corolario de la predictiva del [[Proceso de Dirichlet]], $\phi_{n+1}$ dados $\phi_{1}, \dots, \phi_{n}$ es: igual a $\phi_{i}$ con proba. $\frac{1}{\alpha + n}$ por cada $i$, o un sorteo de $G$ con proba. $\frac{\alpha}{\alpha + n}$. Repetir alguno de los $n_{j}$ valores iguales de la mesa $j$ tiene proba. $\frac{n_{j}}{\alpha + n}$. Y como $G$ no tiene átomos, un sorteo de $G$ es distinto de los anteriores con proba. $1$: mesa nueva. $\blacksquare$

### La EPPF del proceso de Dirichlet

> [!theorem] **Teorema.** (EPPF)
>
> Con $(\alpha)^{(n)} := \alpha(\alpha + 1)\cdots(\alpha + n - 1)$, la proba. de que $\operatorname{CRP}(\alpha)$ con $n$ clientes forme una partición dada $\{ A_{1}, \dots, A_{k} \}$ con $\lvert A_{j} \rvert = n_{j}$ es
> $$
> p(n_{1}, \dots, n_{k}) = \frac{\alpha^{k}\prod_{j=1}^{k}(n_{j} - 1)!}{(\alpha)^{(n)}}
> $$
> En particular depende solo de los tamaños: la partición es **intercambiable**.

> [!proof]- **Proof.**
>
> **Borrador.** Multiplicamos las probas. de cada llegada. Los denominadores no dependen de las mesas; los numeradores dependen solo de cuántas mesas se abrieron y de cómo creció cada una, no del orden.
>
> **Proof.** El cliente $m + 1$ (para $m = 0, \dots, n-1$) contribuye un factor con denominador $\alpha + m$, así que el denominador total es $\prod_{m=0}^{n-1}(\alpha + m) = (\alpha)^{(n)}$ (el cliente $1$ también: $\frac{\alpha}{\alpha} = 1$). En el numerador, el primer cliente de cada mesa aporta $\alpha$ ($k$ mesas: $\alpha^{k}$), y en la mesa $j$, los clientes que llegan cuando ya hay $1, 2, \dots, n_{j} - 1$ sentados aportan $1 \cdot 2 \cdots (n_{j} - 1) = (n_{j} - 1)!$. $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. Es la fórmula del Ejemplo 3 de [[Particiones Aleatorias Intercambiables]]: dividiendo arriba y abajo entre $\alpha$, $p = \frac{\alpha^{k-1}\prod_{j}(n_{j} - 1)!}{(1 + \alpha)\cdots(n - 1 + \alpha)}$, que es como la escribe Müller (ec. 2.10).
> 2. Que sea intercambiable no es obvio en la definición, que trata a los clientes en orden. Gracias a esto, cualquier cliente puede tratarse como "el último en llegar": dado el resto, el dato $i$ se sienta en la mesa $j$ con proba. $\propto n_{j}^{-i}$ (tamaño sin contarlo) o en una nueva con proba. $\propto \alpha$. Así funcionan los muestreadores de Gibbs que integran $P$ (Müller ec. 2.12).

### Cuántas mesas

> [!theorem] **Proposición.** (Número de mesas)
>
> Sea $K_{n}$ el número de mesas con $n$ clientes. Ent. $K_{n} = \sum_{m=0}^{n-1} B_{m}$ con $B_{m} \sim \operatorname{Ber}\left( \frac{\alpha}{\alpha + m} \right)$ **indep.**, y
> $$
> \operatorname{E}(K_{n}) = \sum_{m=0}^{n-1}\frac{\alpha}{\alpha + m} = \alpha\big( \psi(\alpha + n) - \psi(\alpha) \big), \qquad \operatorname{Var}(K_{n}) = \sum_{m=0}^{n-1}\frac{\alpha\,m}{(\alpha + m)^{2}}
> $$
> donde $\psi$ es la función digamma.

> [!proof]- **Proof.**
>
> Sea $B_{m}$ la indicadora de que el cliente $m+1$ abre mesa. Su proba. condicional dada toda la historia es $\frac{\alpha}{\alpha + m}$, que **no depende** de la historia; ent. $B_{m}$ es indep. de $B_{0}, \dots, B_{m-1}$, y por inducción las $B_{m}$ son indep. La esperanza y la varianza son las de una suma de Bernoullis indep. (ver [[Distribucion de Bernoulli]]): $\operatorname{Var}(B_{m}) = \frac{\alpha}{\alpha + m}\cdot\frac{m}{\alpha + m}$. Para la digamma, $\psi(x + 1) = \psi(x) + \frac{1}{x}$, así que $\alpha\big( \psi(\alpha + n) - \psi(\alpha) \big) = \alpha\sum_{m=0}^{n-1}\frac{1}{\alpha + m}$. $\blacksquare$

> [!example]- **Ejemplo 1.** (Calibrar $\alpha$)
>
> $\operatorname{E}(K_{n})$ exacto contra la aproximación $\alpha\log\left( 1 + \frac{n}{\alpha} \right)$ de las diapositivas:
>
> | | $n = 100$ | $n = 1\,000$ | $n = 10\,000$ |
> |---|---|---|---|
> | $\alpha = 1$ | $5.19$ ($\approx 4.62$) | $7.49$ ($\approx 6.91$) | $9.79$ ($\approx 9.21$) |
> | $\alpha = 5$ | $15.7$ ($\approx 15.2$) | $27.0$ ($\approx 26.5$) | $38.5$ ($\approx 38.0$) |
>
> La aproximación se queda corta por casi una constante ($\approx 0.5$). Multiplicar los datos por $10$ agrega solo unas $2.3\alpha$ mesas: el crecimiento es **logarítmico**. Si con $n = 100$ datos esperamos unos $5$ grupos, $\alpha = 1$ es un punto de partida razonable. (Verificado con una simulación de $2\,000$ restaurantes: $5.21$.)

> [!observation]+ **Observación.**
>
> 1. De hecho $\frac{K_{n}}{\log n} \to \alpha$ con proba. $1$ (Pitman §3.3, enunciado sin prueba aquí): el número de grupos crece sin cota, como en todo modelo con una infinidad de componentes (ver [[Componentes de una Mezcla vs. Grupos Reales]]).
> 2. Si se quiere que crezcan más rápido (como potencia de $n$) y con muchos grupos chicos, se descuenta a cada mesa: el [[Proceso de Pitman-Yor]].

> [!Info]- **Nota!** (Otras notaciones)
>
> Orbanz escribe $\Psi$ para la partición y no le gusta la analogía culinaria (nota al pie de §2.7); Pitman usa $\theta$ para la concentración (nuestra $\alpha$) y $\Pi_{n}$ para la partición; Müller usa $M$ y $s_{i}$ para las asignaciones. Las diapositivas escriben "el cliente $i+1$ se sienta en la mesa $k$ con proba. $\frac{n_{k}}{i + \alpha}$", que es lo mismo con $i$ en lugar de $n$.

---
Se usa en: [[Escuela AME]] (interpretación del parámetro $\alpha$ de `DirichletProcessMixture` y la fórmula de $\operatorname{E}(K_{n})$ de las diapositivas).

Siguiente: [[Proceso de Pitman-Yor]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Peter Orbanz, *Lecture Notes on Bayesian Nonparametrics*, cap. 2, §2.7 (pp. 16–17). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Jim Pitman, *Combinatorial Stochastic Processes*, cap. 3, §3.1 y §3.3 (pp. 56–62, 68–70). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-3">

Peter Müller et al., *Bayesian Nonparametric Data Analysis*, cap. 2, §2.3 (pp. 15–16). <a href="#user-content-fnref-inline-3" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
