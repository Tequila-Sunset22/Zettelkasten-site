---
modified: 2026-12-18T16:26:15Z
title: "División Sintética"
publish: true
type: zettel
date: "2026-12-18"
status: seed
aliases:
  - Division de Ruffini
tags:
  - algebra
cssclasses:
  - romana
---
Sea $a(x) = a_{n}x^{n} + \dots + a_{0} \in K[x], \alpha \in  K$.
Consideremos $q(x), r(x) \in  K[x]$ el cociente y el residuo de dividir $a(x)$ entre $x-\alpha$ (ver [[Algoritmo de la Division de Polinomios]]). Sabemos que
$$
q(x) = b_{n-1}x^{n-1} + \dots + b_{0} \in  K[x] \quad \text{ y } \quad r(x) = r \in  K
$$
Como $a(x) = (x-\alpha) q(x) + r(x)$,
$$
\begin{align}
& a_{n}x^{n} + \dots + a_{0} = (x-\alpha)(b_{n-1}x^{n-1} + \dots + b_{0})  + r = \dots \\[0.5em]
\dots &= b_{n-1}x^{n} + b_{n-2}x^{n-1} + \dots + b_{1}x^{2} + b_{0}x \\[0.5em]
&\quad - \alpha b_{n-1} x^{n-1} - \dots - \alpha b_{2}x^{2} -\alpha b_{1}x - \alpha b_{0} + r \\[0.5em]
&= b_{n-1}x^{n} + (b_{n-2}-\alpha b_{n-1}) x^{n-1} + \dots \\[0.5em]
&\quad + (b_{1}-\alpha b_{2})x^{2} + (b_{0} -\alpha b_{1})x + (r-\alpha b_{0})
\end{align}
$$
Igualando los coeficientes tenemos:
$$
\begin{matrix}
  a_{n} = b_{n-1}\\
  a_{n-1} = b_{n-2}-\alpha b_{n-1} \\
  \vdots \\
  a_{2} = b_{1} - \alpha b_{2} \\
  a_{1} = b_{0} -\alpha b_{1} \\
  a_{0} = r - \alpha b_{0}
\end{matrix} \implies  \begin{matrix}
  b_{n-1} = a_{n} \\
  b_{n-2} = a_{n-1} + \alpha b_{n-1} \\
  \vdots \\
  b_{1} = a_{2} + \alpha b_{2} \\
  b_{0} = a_{1} + \alpha b_{1} \\
  r = a_{0} + \alpha b_{0}
\end{matrix}
$$
Es decir, cada coeficiente del cociente es el coeficiente de arriba más $\alpha$ por el coeficiente del cociente anterior. Colocamos estos datos en un arreglo:
$$
\begin{array}{c|ccccc}
 & a_{n} & a_{n-1} & \cdots & a_{1} & a_{0} \\
\alpha & & \alpha b_{n-1} & \cdots & \alpha b_{1} & \alpha b_{0} \\ \hline
 & b_{n-1} & b_{n-2} & \cdots & b_{0} & \boxed{r}
\end{array}
$$
En el primer renglón van los coeficientes de $a(x)$ (con ceros en los grados que falten); se baja $a_{n}$, se multiplica por $\alpha$, se escribe abajo del siguiente coeficiente y se suma, y así sucesivamente. El último número es el residuo $r = a(\alpha)$ (ver el Teorema del Residuo en [[Raices de un Polinomio]]).

A este método se le conoce como la **división sintética** o **de Ruffini**.

> [!example]- Ejemplos.
>
> 1. $(x^{3} - 2x + 7) \div (x - 2)$. Los coeficientes son $1, 0, -2, 7$ (falta el término $x^{2}$) y $\alpha = 2$:
> $$
> \begin{array}{c|cccc}
>  & 1 & 0 & -2 & 7 \\
> 2 & & 2 & 4 & 4 \\ \hline
>  & 1 & 2 & 2 & \boxed{11}
> \end{array}
> $$
> Así $q(x) = x^{2} + 2x + 2$ y $r = 11$: $x^{3} - 2x + 7 = (x-2)(x^{2}+2x+2) + 11$. Comprobamos con el Teorema del Residuo: $f(2) = 8 - 4 + 7 = 11$.
> 2. $(3x^{3} - 4x^{2} - 5x + 2) \div (x+1)$, es decir, $\alpha = -1$:
> $$
> \begin{array}{c|cccc}
>  & 3 & -4 & -5 & 2 \\
> -1 & & -3 & 7 & -2 \\ \hline
>  & 3 & -7 & 2 & \boxed{0}
> \end{array}
> $$
> El residuo es $0$, así $-1$ es raíz y $3x^{3} - 4x^{2} - 5x + 2 = (x+1)(3x^{2} - 7x + 2)$ (Teorema del Factor).

Se usa para probar candidatos a raíz en el [[Criterio de Raices Racionales]].

Siguiente: [[Teorema Fundamental del Algebra]]
