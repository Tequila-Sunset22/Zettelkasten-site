---
modified: 2026-12-18T16:24:48Z
title: "Algoritmo de la División de Polinomios"
publish: true
type: zettel
date: "2026-12-18"
status: seed
aliases:
tags:
  - algebra
cssclasses:
  - romana
---
Usaremos el segundo principio de inducción (inducción fuerte, ver [[Induccion Fuerte]]): si $A \subseteq \mathbb{N}$ cumple que para toda $n$, si $m \in A$ para toda $m<n$, entonces $n \in A$; entonces $A = \mathbb{N}$.

**Nota:** El segundo principio de inducción se puede probar con el principio de inducción.

> [!theorem] **Teorema.** (Algoritmo de la división)
>
> Sean $a(x), b(x) \in K[x]$ con $b(x)$ no nulo. Existen $q(x), r(x) \in  K[x]$ únicos tales que
> $$
> a(x) = b(x)q(x) + r(x) \quad \text{ con } r(x) \text{ nulo o } \operatorname{gr}(r(x)) < \operatorname{gr}(b(x))
> $$
> A $q(x)$ le llamamos el **cociente** y a $r(x)$ el **residuo** de dividir $a(x)$ entre $b(x)$.

> [!proof]- **Proof.**
>
> Sean $a(x), b(x) \in  K[x], b(x)$ no nulo.
> **Existencia:**
> Si $a(x)$ es nulo, $a(x) = \theta(x) = b(x)\theta(x) + \theta(x)$.
> Si $\operatorname{gr}(a(x)) < \operatorname{gr}(b(x))$,
> $$
> a(x) = b(x) \theta(x) + a(x) \text{ con } \operatorname{gr}a(x) < \operatorname{gr}b(x)
> $$
> Supongamos entonces que $a(x)$ es no nulo y que $\operatorname{gr}a(x) \geq  \operatorname{gr}b(x)$.
> Sean $a(x) = a_{n}x^{n} + \dots + a_{0}$ con $n = \operatorname{gr}a(x)$ y $b(x) = b_{m}x^{m} + \dots + b_{0}$ con $m = \operatorname{gr}b(x)$, $n \geq m$.
> Usemos el segundo principio de inducción sobre $n$.
> Sea $n \in \mathbb{N}$.
> **(H.I.)** Supongamos que si $p(x) \in  K[x]$ es un polinomio no nulo de grado $t$ con $t<n$, entonces existen $\tilde{q}(x), \tilde{r}(x) \in K[x]$ tales que
> $$
> p(x) = b(x) \tilde{q}(x) + \tilde{r}(x) \quad \text{ con } \tilde{r}(x) \text{ nulo o } \operatorname{gr}\tilde{r}(x) < \operatorname{gr}b(x)
> $$
> Sea $\displaystyle a_{1}(x) = a(x) - \frac{a_{n}}{b_{m}}x^{n-m}b(x) \in  K[x]$ (aquí usamos que $K$ es un campo: $b_{m} \neq 0$ tiene inverso).
> Por construcción, el término de grado $n$ de $\frac{a_{n}}{b_{m}}x^{n-m}b(x)$ es $a_{n}x^{n}$, así que se cancela, y $a_{1}(x)$ es nulo o $\operatorname{gr}a_{1}(x) < \operatorname{gr}a(x) = n$.
> Si $a_{1}(x) = \theta(x)$ tenemos que
> $$
> a(x) = \frac{a_{n}}{b_{m}}x^{n-m}b(x) + \theta(x)
> $$
> Si $\operatorname{gr}a_{1}(x) < \operatorname{gr}a(x) = n$, por H.I. existen $\tilde{q}(x), \tilde{r}(x) \in  K[x]$ tales que
> $$
> a_{1}(x) = b(x)\tilde{q}(x) + \tilde{r}(x) \quad \text{ con } \tilde{r}(x) \text{ nulo o } \operatorname{gr} \tilde{r}(x) < \operatorname{gr} b(x)
> $$
> Así,
> $$
> \begin{align}
> a(x) &= \frac{a_{n}}{b_{m}}x^{n-m} b(x) + a_{1}(x) \\[0.5em]
>  &= \frac{a_{n}}{b_{m}}x^{n-m}b(x) + [b(x) \tilde{q}(x) + \tilde{r}(x)] \\[0.5em]
>  &= b(x) \left[ \frac{a_{n}}{b_{m}}x^{n-m} + \tilde{q}(x)  \right] + \tilde{r}(x)
> \end{align}
> $$
> con $\tilde{r}(x)$ nulo o $\operatorname{gr} \tilde{r}(x) < \operatorname{gr} b(x)$.
> Considerando $q(x) = \frac{a_{n}}{b_{m}}x^{n-m} + \tilde{q}(x)$ y $r(x) = \tilde{r}(x)$, tenemos que
> $$
> a(x) = b(x)q(x) + r(x) \quad \text{ con } r(x) \text{ nulo o } \operatorname{gr}r(x) < \operatorname{gr}b(x)
> $$
>
> **Unicidad:**
> Supongamos que existen $q_{1}(x), q_{2}(x), r_{1}(x), r_{2}(x) \in  K[x]$ tales que
> $$
> \begin{align}
>   a(x) &= b(x)q_{1}(x) + r_{1}(x) \\[0.5em]
>   a(x) &= b(x)q_{2}(x) + r_{2}(x)
> \end{align}
> $$
> con $r_{1}(x)$ nulo o $\operatorname{gr}r_{1}(x) < \operatorname{gr}b(x)$, y $r_{2}(x)$ nulo o $\operatorname{gr}r_{2}(x) < \operatorname{gr}b(x)$.
> Entonces
> $$
> \begin{align}
> b(x)q_{1}(x) + r_{1}(x) &= b(x)q_{2}(x) + r_{2}(x) \\[0.5em]
> \implies b(x) [q_{1}(x) - q_{2}(x)] &= r_{2}(x) - r_{1}(x)
> \end{align}
> $$
> Sabemos que $b(x)$ es no nulo, así que si $q_{1}(x) - q_{2}(x)$ es también no nulo, por [[Grado de un Polinomio|el grado del producto]] se tiene que $r_{2}(x) - r_{1}(x)$ es no nulo y
> $$
> \begin{align}
> & \operatorname{gr}(r_{2}(x) - r_{1}(x)) = \operatorname{gr}b(x) + \operatorname{gr}(q_{1}(x) - q_{2}(x)) \geq  \operatorname{gr}b(x)
> \end{align}
> $$
> Pero por otro lado $r_{1}(x)$ y $r_{2}(x)$ son nulos o de grado menor que $\operatorname{gr}b(x)$, así (grado de la suma) $\operatorname{gr}(r_{2}(x)-r_{1}(x)) < \operatorname{gr}b(x)$! Contradicción!
> Concluimos que $q_{1}(x) - q_{2}(x)$ es nulo y por lo tanto $r_{2}(x) - r_{1}(x)$ también es nulo, de donde se deduce que $q_{2}(x) = q_{1}(x)$ y $r_{2}(x) = r_{1}(x)$.
> $$
> \tag*{$\blacksquare$}
> $$

> [!example]- Ejemplo.
>
> Dividimos $a(x) = 2x^{3} + 3x^{2} - x + 5$ entre $b(x) = x^{2} + 1$. Cada paso de la prueba es un paso de la "división larga": dividimos el término principal entre $x^{2}$ ($2x^{3} / x^{2} = 2x$, luego $3x^{2}/x^{2} = 3$), multiplicamos por $b(x)$ y restamos.
> $$
> \begin{array}[t]{rrrr}
> 2x^{3} & +3x^{2} & -x & +5 \\
> -2x^{3} & & -2x & \\ \hline
>  & 3x^{2} & -3x & +5 \\
>  & -3x^{2} & & -3 \\ \hline
>  & & -3x & +2
> \end{array}
> \left|\;\begin{array}[t]{l}
> x^{2} + 1 \\ \hline
> 2x + 3
> \end{array}\right.
> $$
> Como $-3x + 2$ tiene grado $1 < 2 = \operatorname{gr}b(x)$, paramos: $q(x) = 2x+3$, $r(x) = -3x+2$, y
> $$
> 2x^{3} + 3x^{2} - x + 5 = (x^{2}+1)(2x+3) + (-3x+2)
> $$

Cuando $b(x) = x - \alpha$ hay un atajo: la [[Division Sintetica]].

Siguiente: [[Divisibilidad de Polinomios]]
