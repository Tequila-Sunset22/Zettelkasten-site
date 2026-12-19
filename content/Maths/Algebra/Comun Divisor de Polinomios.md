---
modified: 2026-12-18T16:27:44Z
title: "Común Divisor de Polinomios"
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
> [!theorem] **Definición.** (Máximo común divisor)
>
> Sean $f(x), g(x) \in K[x]$ no ambos nulos. Decimos que $d(x) \in K[x]$ es un **divisor común** de $f(x)$ y $g(x)$ si $d(x) \mid  f(x)$ y $d(x) \mid  g(x)$ (ver [[Divisibilidad de Polinomios]]). Diremos que $d(x)$ es un **máximo común divisor** de $f(x)$ y $g(x)$ si:
> 1. $d(x) \mid  f(x), d(x) \mid  g(x),$
> 2. Si $h(x) \in K[x]$ es tal que $h(x) \mid  f(x)$ y $h(x) \mid  g(x)$, entonces $h(x) \mid  d(x)$.

> [!observation]+ **Observación.**
>
> - Si $d(x)$ es un máximo común divisor de $f(x)$ y $g(x)$, $cd(x)$ también lo es para toda $c \in  K\setminus \{ 0 \}$.
> - Además si $d(x)$ y $q(x)$ son máximos comunes divisores, se dividen mutuamente y entonces son asociados.
>
> > [!proof]- **Proof.**
> >
> > - $cd(x) \mid d(x)$ pues $d(x) = cd(x)\cdot c^{-1}$, así $cd(x)$ divide a $f(x)$ y $g(x)$ (transitividad); y si $h(x)$ divide a ambos, $h(x) \mid d(x) \mid cd(x)$.
> > - Por la condición 2. aplicada a cada uno, $d(x) \mid q(x)$ y $q(x) \mid d(x)$; por la prop. 7 de [[Divisibilidad de Polinomios]], $d(x) = \lambda q(x)$ con $\lambda \in K \setminus \{ 0 \}$.

> [!Info]- **Notación.**
>
> El máximo común divisor mónico de $f(x)$ y $g(x)$ (el único asociado mónico) se denotará por $(f(x), g(x))$.

> [!example]- Ejemplo.
>
> $f(x) = (x+1)(x-2), \ g(x) = (x+1)(x+3) \in \mathbb{R}[x]$
> Tenemos que $d(x) = x+1$ es un divisor común de $f(x)$ y $g(x)$ ya que $x + 1 \mid (x+1)(x-2)$ y $x+1 \mid (x+1)(x+3)$.
> Ahora si $h(x) \in \mathbb{R}[x]$ es tal que $h(x) \mid f(x)$ y $h(x) \mid g(x)$ entonces $h(x)$ es de grado $0,1$ o $2$.
>
> **(Caso 1)** $\operatorname{gr}h(x) = 0$
> $h(x) = c$ con $c \in  \mathbb{R}\setminus \{ 0 \}$, entonces $h(x) \mid  d(x)$.
>
> **(Caso 2)** $\operatorname{gr}h(x) = 1$
> $h(x) = c(x-\alpha)$ con $c,\alpha \in  \mathbb{R}, c\neq 0$ y $\alpha$ raíz de $h(x)$.
> Como $h(x) \mid  f(x)$ y $h(x) \mid  g( x)$, ent. $\alpha$ también es raíz de $f(x)$ y $g(x)$, así $\alpha = -1$.
> Así $h(x) = c(x-(-1)) = c(x+1)$ con $c \in  \mathbb{R}\setminus \{ 0 \}$ y entonces $h(x) \mid  d(x)$.
>
> **(Caso 3)** $\operatorname{gr}h(x)=2$
> Como $h(x) \mid f(x)$ y tienen el mismo grado, $h(x) = c(x+1)(x-2)$ con $c \neq 0$ (prop. 6 de [[Divisibilidad de Polinomios]]); pero entonces $2$ sería raíz de $g(x)$, y las raíces de $g(x)$ son $-1$ y $-3$. Por lo tanto este caso no se da.
>
> Concluimos que $d(x) = x+1$ es un máximo común divisor de $f(x) = (x+1)(x-2)$ y $g(x) = (x+1)(x+3)$, y como es mónico, $(f(x),g(x)) = x+1$.

De forma análoga a los números enteros (ver [[Comun Divisor]]) se tiene:

> [!theorem] **Lema.**
>
> Sean $f(x), g(x), h(x) \in  K[x]$, $f(x)$ no nulo. Todo máximo común divisor de $f(x)$ y $g(x)$ es un máximo común divisor de $f(x)$ y $g(x)- h(x)f(x)$ y viceversa.

> [!proof]- **Proof.**
>
> Veamos que $f(x), g(x)$ y $f(x), g(x) - h(x)f(x)$ tienen los mismos divisores comunes. Si $c(x) \mid f(x)$ y $c(x) \mid g(x)$, por las props. 1 y 2 de [[Divisibilidad de Polinomios]] $c(x) \mid g(x) - h(x)f(x)$. Recíprocamente, si $c(x) \mid f(x)$ y $c(x) \mid g(x) - h(x)f(x)$, entonces $c(x) \mid [g(x) - h(x)f(x)] + h(x)f(x) = g(x)$.
> Como las dos condiciones de la definición de máximo común divisor sólo hablan de divisores comunes, un máximo común divisor de una pareja lo es de la otra.
> $$
> \tag*{$\blacksquare$}
> $$

Siguiente: [[Algoritmo de Euclides para Polinomios]]
