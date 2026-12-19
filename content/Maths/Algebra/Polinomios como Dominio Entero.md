---
modified: 2026-12-18T16:24:18Z
title: "Polinomios como Dominio Entero"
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
> [!theorem] **Proposición.**
>
> Sean $f(x),g(x) \in K[x]$ no nulos. Entonces $f(x)g(x)$ es no nulo.

> [!proof]- **Proof.**
>
> $f(x), g(x) \in  K[x]$ no nulos.
> $f(x) = a_{0} + a_{1}x + \dots + a_{n}x^{n}$ con $n \in \mathbb{N}$, $a_{n} \neq 0$
> $g(x) = b_{0} + b_{1}x + \dots +b_{m}x^{m}$ con $m \in \mathbb{N}$, $b_{m} \neq 0$
> El coeficiente $n + m$ de $f(x)g(x)$ es $\displaystyle \sum_{k + t = n+m} a_{k}b_{t} = a_{n}b_{m}$ (los demás términos tienen $k > n$ o $t > m$; ver [[Grado de un Polinomio]]).
> Como $a_{n}\neq 0$ y $b_{m}\neq 0$, entonces $a_{n}b_{m} \neq 0$.
> Así $f(x)g(x)$ es no nulo.
> $$
> \tag*{$\blacksquare$}
> $$

Decimos que $K[x]$ es un **dominio entero** (ver [[Dominio Entero]]).


> [!theorem] **Proposición.** (Cancelación del producto)
>
> Sean $f(x),g(x),h(x) \in K[x]$ con $f(x)$ no nulo.
> Si $f(x)g(x) = f(x)h(x)$, entonces $g(x) = h(x)$.


> [!proof]- **Proof.**
>
> $f(x), g(x),h(x) \in K[x]$, $f(x)$ no nulo.
> Supongamos que $f(x)g(x) = f(x)h(x)$.
> Tenemos que
> $$
> \begin{align}
> f(x)g(x) + [-f(x)h(x)] &= f(x)h(x) + [-f(x)h(x)] \\[0.5em]
> \implies f(x)g(x) + [(-1)f(x)h(x)] &= \theta(x) \tag{Inv.} \\[0.5em]
> \implies f(x)[g(x) + (-1)h(x)]  &= \theta(x) \tag{Dist.}
> \end{align}
> $$
> Como $f(x)$ es no nulo, por la proposición anterior $g(x) + (-1)h(x)$ no puede ser no nulo, así
> $$
> \begin{align}
>     g(x) + (-1)h(x) &= \theta(x) \\[0.5em]
> \implies  g(x) + (-h(x)) &= \theta(x) \\[0.5em]
> \implies  [g(x) + (-h(x))] + h(x) &= \theta(x) + h(x) \\[0.5em]
> \implies  g(x) + [-h(x) + h(x)] &= \theta(x) + h(x) \tag{Asoc.} \\[0.5em]
> \implies  g(x) + \theta(x) &= h(x) \tag{Inv., Neutro} \\[0.5em]
> \therefore g(x) &= h(x) \tag*{$\blacksquare$}
> \end{align}
> $$

Siguiente: [[Algoritmo de la Division de Polinomios]]
