---
modified: 2026-12-18T16:28:29Z
title: "Algoritmo de Euclides para Polinomios"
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
> [!theorem] **Teorema.** (Algoritmo de Euclides)
>
> Sean $f(x), g(x) \in  K[x]$ con $g(x)$ no nulo. Aplicando repetidamente el [[Algoritmo de la Division de Polinomios|algoritmo de la división]] tenemos
> $$
> \begin{align}
> f(x) &= g(x)q_{1}(x) + r_{1}(x) && \operatorname{gr}r_{1}(x) < \operatorname{gr}g(x)\\[0.5em]
> g(x) &= r_{1}(x)q_{2}(x) + r_{2}(x) && \operatorname{gr}r_{2}(x) < \operatorname{gr}r_{1}(x) \\[0.5em]
> r_{1}(x) &= r_{2}(x)q_{3}(x) + r_{3}(x) && \operatorname{gr}r_{3}(x) < \operatorname{gr}r_{2}(x) \\[0.5em]
> &\vdots \\[0.5em]
> r_{k-2}(x) &= r_{k-1}(x)q_{k}(x) + r_{k}(x) && \operatorname{gr}r_{k}(x) < \operatorname{gr}r_{k-1}(x)\\[0.5em]
> r_{k-1}(x) &= r_{k}(x)q_{k+1}(x)
> \end{align}
> $$
> donde $r_{k}(x)$ es el último residuo no nulo. El polinomio $r_{k}(x)$ es un máximo común divisor de $f(x)$  y $g(x)$ y existen $s(x),t(x) \in K[x]$ tales que $r_{k}(x) = s(x)f(x) + t(x)g(x)$. (Si $r_{1}(x)$ ya es nulo, $g(x)$ es un máximo común divisor.)


> [!proof]- **Proof.**
>
> Escribamos $r_{-1}(x) = f(x)$ y $r_{0}(x) = g(x)$, así cada paso es $r_{i-2}(x) = r_{i-1}(x)q_{i}(x) + r_{i}(x)$, i.e. $r_{i}(x) = r_{i-2}(x) - q_{i}(x)r_{i-1}(x)$.
> **Máximo común divisor.** Por el Lema de [[Comun Divisor de Polinomios]] (con $h(x) = q_{i}(x)$), las parejas
> $$
> (f(x), g(x)), \ (g(x), r_{1}(x)), \ (r_{1}(x), r_{2}(x)), \ \dots, \ (r_{k-1}(x), r_{k}(x))
> $$
> tienen los mismos máximos comunes divisores. Como $r_{k}(x) \mid r_{k-1}(x)$ (último paso) y $r_{k}(x) \mid r_{k}(x)$, y todo divisor común de $r_{k-1}(x)$ y $r_{k}(x)$ divide a $r_{k}(x)$, $r_{k}(x)$ es un máximo común divisor de la última pareja, y así de $f(x)$ y $g(x)$.
> **Combinación.** Veamos por inducción que cada $r_{i}(x)$ es de la forma $s_{i}(x)f(x) + t_{i}(x)g(x)$. Para $r_{-1}(x) = f(x)$ y $r_{0}(x) = g(x)$ es claro ($s = 1, t = 0$ y $s = 0, t = 1$). Si vale para $r_{i-2}(x)$ y $r_{i-1}(x)$,
> $$
> \begin{align}
> & r_{i}(x) = r_{i-2}(x) - q_{i}(x)r_{i-1}(x) = \dots \\[0.5em]
> \dots &= [s_{i-2}(x) - q_{i}(x)s_{i-1}(x)]f(x) + [t_{i-2}(x) - q_{i}(x)t_{i-1}(x)]g(x)
> \end{align}
> $$
> En particular, $r_{k}(x) = s(x)f(x) + t(x)g(x)$.
> $$
> \tag*{$\blacksquare$}
> $$

> [!observation]+ **Observación.**
>
> El proceso anterior termina debido a que los grados de los residuos son números naturales que van decreciendo.

> [!example]- Ejemplo.
>
> $f(x) = x^{2} - x - 2 = (x+1)(x-2)$ y $g(x) = x^{2} + 4x + 3 = (x+1)(x+3)$ (el ejemplo de [[Comun Divisor de Polinomios]]).
> $$
> \begin{align}
> x^{2} - x - 2 &= (x^{2} + 4x + 3)(1) + (-5x - 5) \\[0.5em]
> x^{2} + 4x + 3 &= (-5x - 5)\left( -\frac{1}{5}x - \frac{3}{5} \right) + 0
> \end{align}
> $$
> El último residuo no nulo es $-5x-5$, así que es un máximo común divisor, y su asociado mónico es $(f(x),g(x)) = -\frac{1}{5}(-5x-5) = x+1$. Además, de la primera línea,
> $$
> x + 1 = -\frac{1}{5}(-5x-5) = -\frac{1}{5}f(x) + \frac{1}{5}g(x)
> $$

Siguiente: [[Polinomios Irreducibles]]
