---
modified: 2026-12-18T16:26:15Z
title: "Teorema Fundamental del Álgebra"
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
> [!theorem] **Teorema.** (Teorema Fundamental del Álgebra)
>
> Sea $f(x) \in  \mathbb{C}[x]$ no nulo con $\operatorname{gr}f(x) \geq 1$. Existe $\alpha \in  \mathbb{C}$ tal que $\alpha$ es raíz de $f(x)$.

**NOTA.** Existen diferentes pruebas pero ninguna que podamos realizar con lo que tenemos hasta ahora.


> [!theorem] **Corolario.**
>
> Sea $f(x) \in  \mathbb{C}[x]$ no nulo de grado $n\geq 1$. El polinomio se puede descomponer como el producto de $n$ factores lineales, es decir, existen $\alpha_{1},\dots,\alpha_{n}, c \in  \mathbb{C}$, $c\neq 0$ tales que
> $$
> f(x) = c(x-\alpha_{1})\cdots(x-\alpha_{n})
> $$
> donde $\alpha_{1},\dots,\alpha_{n}$ son todas las raíces de $f(x)$.

> [!proof]- **Proof.**
>
> Sea $f(x) \in  \mathbb{C}[x]$ no nulo, $n = \operatorname{gr}f(x) \geq  1$.
> Veamos que $f(x)$ se descompone en $n$ factores lineales usando inducción sobre $n$.
> Sea $n=1$,
> $f(x) = a_{1} x +a_{0}$ con $a_{1} \neq 0$
> Como $a_{1} \neq 0$ tenemos que $\displaystyle f(x) = a_{1}\left(x+\frac{a_{0}}{a_{1}}\right) = a_{1}\left(x - \left(-\frac{a_{0}}{a_{1}}\right)\right)$.
>
> Sea $n\geq 1$.
> Supongamos que todo $p(x) \in \mathbb{C}[x]$ no nulo con $n = \operatorname{gr}p(x) \geq 1$ se descompone como el producto de $n$ factores lineales. **(H.I.)**
> Sea $f(x) \in  \mathbb{C}[x]$ no nulo con $n+1 = \operatorname{gr}f(x)$. Como $n \geq 1, n+1 \geq 2$ y por el teorema fundamental existe $\beta \in  \mathbb{C}$ tal que $\beta$ es raíz de $f(x)$. Por el Teorema del Factor (ver [[Raices de un Polinomio]]) $x- \beta$ divide a $f(x)$ y así
> $$
> f(x) = (x-\beta)p(x) \quad \text{ con } p(x) \in  \mathbb{C}[x]
> $$
> Como $f(x)$ es no nulo, $p(x)$ también es no nulo y además, por [[Grado de un Polinomio|el grado del producto]],
> $$
> n+1 = \operatorname{gr}f(x) = \operatorname{gr}(x-\beta) + \operatorname{gr}p(x) = 1 + \operatorname{gr}p(x)
> $$
> entonces $\operatorname{gr}p(x) = n$. Por la H.I. existen $\alpha_{1},\dots,\alpha_{n} \in  \mathbb{C}$, $c \in  \mathbb{C}\setminus \{ 0 \}$ tales que
> $$
> p(x) = c(x-\alpha_{1})\cdots (x-\alpha_{n})
> $$
> Así,
> $$
> \begin{align}
> f(x) &= (x-\beta)[c(x-\alpha_{1})\cdots(x-\alpha_{n})] \\[0.5em]
>  &= c(x-\alpha_{1})\cdots (x-\alpha_{n})(x-\beta)
> \end{align}
> $$
> con $\alpha_{1},\dots,\alpha_{n}, \beta \in \mathbb{C}, c \in  \mathbb{C}\setminus \{ 0 \}$.
>
> Probemos ahora que si $f(x) \in  \mathbb{C}[x]$ es no nulo de grado $n\geq 1$ con
> $$
> f(x) = c(x-\alpha_{1})\cdots (x-\alpha_{n}), \quad \alpha_{1},\dots,\alpha_{n}, c \in  \mathbb{C}, c\neq 0
> $$
> $\alpha_{1},\dots,\alpha_{n}$ son todas las raíces de $f(x)$.
> Dada $j \in  \{ 1,\dots,n \}$
> $$
> f(\alpha_{j}) = c(\alpha_{j}-\alpha_{1})\cdots(\alpha_{j}-\alpha_{j})\cdots (\alpha_{j}-\alpha_{n}) = 0
> $$
> entonces $\alpha_{j}$ es raíz de $f(x)$.
> Ahora, si $\beta \in  \mathbb{C}$ es una raíz de $f(x)$
> $$
> 0 = f(\beta) = c(\beta - \alpha_{1}) \cdots (\beta - \alpha_{n})
> $$
> Dado que este producto es cero, $c\neq 0$ y $\mathbb{C}$ es un campo, tenemos que $\beta-\alpha_{j} = 0$ para alguna $j \in  \{ 1,\dots,n \}$ y así $\beta = \alpha_{j}$.
> $$
> \tag*{$\blacksquare$}
> $$


> [!theorem] **Corolario.**
>
> Sea $f(x) \in  \mathbb{C}[x]$ no nulo de grado $n\geq 0$. El polinomio $f(x)$ tiene $n$ raíces contando cada raíz tantas veces como su multiplicidad.


> [!proof]- **Proof.**
>
> $f(x) \in \mathbb{C}[x]$ no nulo de grado $n\geq 0$.
> Si $n=0$, $f(x) = a_{0}$ con $a_{0} \in \mathbb{C}\setminus \{ 0 \}$, entonces $f(x)$ no tiene raíces.
> Si $n\geq 1$, por el corolario anterior $f(x) = c(x-\alpha_{1})\cdots (x-\alpha_{n})$ con $c \in  \mathbb{C}\setminus \{ 0 \}$, y $\alpha_{1},\dots,\alpha_{n}\in \mathbb{C}$ son las raíces de $f(x)$. Agrupando las iguales,
> $$
> f(x) = c(x-\beta_{1})^{m_{1}}\cdots (x-\beta_{s})^{m_{s}}, \quad \beta_{i} \text{ distintas}, \quad m_{1} + \dots + m_{s} = n
> $$
> Veamos que $\beta_{i}$ tiene multiplicidad exactamente $m_{i}$ (ver [[Multiplicidad de una Raiz]]). Es claro que $(x-\beta_{i})^{m_{i}} \mid f(x)$. Si $(x-\beta_{i})^{m_{i}+1} \mid f(x)$, cancelando $(x-\beta_{i})^{m_{i}}$ (ver [[Polinomios como Dominio Entero]]) tendríamos que $x - \beta_{i}$ divide a $\displaystyle c\prod_{j \neq i}(x-\beta_{j})^{m_{j}}$, y $\beta_{i}$ sería raíz de ese producto, i.e. $\beta_{i} = \beta_{j}$ para alguna $j \neq i$! Contradicción!
> Así, contando cada raíz $\beta_{i}$ con su multiplicidad $m_{i}$, $f(x)$ tiene $m_{1} + \dots + m_{s} = n$ raíces.
> $$
> \tag*{$\blacksquare$}
> $$

> [!example]- Ejemplo.
>
> $f(x) = x^{7} -3x^{6} -2x^{5} + 14x^{4} - 9x^{3} - 13x^{2} +18x -6 = (x-1)^{3}(x^{2}-2)(x^{2}-3)$ (ejemplo 3 de [[Criterio de Raices Racionales]]) tiene grado $7$ y sus raíces son $1$ (multiplicidad $3$), $\pm\sqrt{2}$ y $\pm\sqrt{3}$: $3 + 1 + 1 + 1 + 1 = 7$.

Siguiente: [[Polinomios Determinados por sus Valores]]
