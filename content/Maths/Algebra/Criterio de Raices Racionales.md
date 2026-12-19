---
modified: 2026-12-18T16:39:04Z
title: "Criterio de Raíces Racionales"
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
Veamos algunos criterios para encontrar las raíces de un polinomio.

> [!theorem] **Teorema.** (Criterio de raíces racionales)
>
> Sea $f(x) = a_{n}x^{n} + \dots + a_{1}x + a_{0}$ un polinomio con coeficientes enteros. Si $\displaystyle \frac{r}{s}\in \mathbb{Q}$, con $r,s \in \mathbb{Z}$ y $(r,s) = 1$, es una raíz de $f(x)$, entonces $r$ divide a $a_{0}$ y $s$ divide a $a_{n}$.

> [!proof]- **Proof.**
>
> $f(x) = a_{n}x^{n} + \dots + a_{1}x + a_{0}$, $a_{n} ,\dots ,a_{0} \in \mathbb{Z}$, $\displaystyle \frac{r}{s} \in \mathbb{Q}, r,s \in \mathbb{Z}, (r,s) = 1$.
> Supongamos que $\displaystyle  \frac{r}{s}$ es una raíz de $f(x)$
> $$
> \begin{align}
> & 0 = f\left(\frac{r}{s}  \right) = a_{n}\left(\frac{r}{s}  \right)^{n} + \dots + a_{1}\left(\frac{r}{s}  \right) + a_{0} = \dots \\[0.5em]
> \dots &= a_{n} \frac{r^{n}}{s ^{n}} + \dots + a_{1} \frac{r}{s} + a_{0}
> \end{align}
> $$
> multiplicando por $s ^{n}$
> $$
> \begin{align}
>   0 &= a_{n}r ^{n} + a_{n-1}r^{n-1}s + \dots + a_{1}rs ^{n-1} + a_{0}s ^{n} \\[0.5em]
> \implies a_{n}r^{n} &= s(-a_{n-1}r^{n-1} - \dots - a_{1}rs ^{n-2} - a_{0} s ^{n-1})\\[0.5em]
> \implies  &s \text{ divide a } a_{n}r^{n}\\[0.5em]
> \implies &s \text{ divide a } a_{n} \tag{$(r,s)=1$}
> \end{align}
> $$
> En el último paso, como $(r,s) = 1$ también $(r^{n},s) = 1$, y se usa el Lema de Euclides (ver [[Comun Divisor]]).
> También,
> $$
> \begin{align}
> a_{0}s ^{n} &= r(-a_{n}r^{n-1} - a_{n-1}r^{n-2}s - \dots - a_{1} s ^{n-1})\\[0.5em]
> \implies  &r \text{ divide a } a_{0}s ^{n}\\[0.5em]
> \implies   &r \text{ divide a } a_{0} \tag{$(r,s)=1$}
> \end{align}
> $$
> $$
> \tag*{$\blacksquare$}
> $$


> [!theorem] **Corolario.**
>
> Toda raíz racional de un polinomio mónico (ver [[Grado de un Polinomio]]) con coeficientes enteros debe ser entera.

> [!proof]- **Proof.**
>
> $f(x) = x^{n} + a_{n-1}x^{n-1} + \dots + a_{1}x + a_{0}, a_{n-1},\dots,a_{0} \in \mathbb{Z}$.
> Si $\displaystyle  \frac{r}{s} \in \mathbb{Q}, r,s \in \mathbb{Z}, (r,s) = 1$, es una raíz de $f(x)$, por el teorema anterior $s$ divide a $1$, entonces $s= 1$ o $s=-1$ y así $\displaystyle  \frac{r}{s} = \pm r \in \mathbb{Z}$
> $$
> \tag*{$\blacksquare$}
> $$


> [!example]+ Ejemplos.
>
> 1. $f(x) = 3x^{3} - 4x^{2} - 5x + 2$
> Si $\displaystyle \frac{r}{s} \in \mathbb{Q}, r,s \in \mathbb{Z}, (r,s) = 1$ es raíz de $f(x)$, $\quad \displaystyle \begin{matrix} r= \pm 1 , \pm 2 \\ s = \pm 1 , \pm 3\end{matrix}$
> Las posibles raíces racionales son
> $$
> \pm  1 , \pm 2 ,\pm \frac{1}{3}, \pm \frac{2}{3}
> $$
> Probamos con [[Division Sintetica|división sintética]]. Con $1$ el residuo es $-4$, así que $1$ no es raíz; con $-1$:
> $$
> \begin{array}{c|cccc}
>  & 3 & -4 & -5 & 2 \\
> 1 & & 3 & -1 & -6 \\ \hline
>  & 3 & -1 & -6 & \boxed{-4}
> \end{array}
> \qquad
> \begin{array}{c|cccc}
>  & 3 & -4 & -5 & 2 \\
> -1 & & -3 & 7 & -2 \\ \hline
>  & 3 & -7 & 2 & \boxed{0}
> \end{array}
> $$
> Así $f(x) = (x+1)(3x^{2} - 7x + 2)$. Seguimos con el cociente y el candidato $2$:
> $$
> \begin{array}{c|ccc}
>  & 3 & -7 & 2 \\
> 2 & & 6 & -2 \\ \hline
>  & 3 & -1 & \boxed{0}
> \end{array}
> $$
> $$
> \begin{align}
> & f(x) = (x+1) (3x^{2} - 7x + 2) = \dots \\[0.5em]
> \dots &= (x+1) (3x-1) (x-2) = 3(x+1)\left(x-\frac{1}{3}\right)(x-2)
> \end{align}
> $$
> Así, las raíces de $f(x)$ son
> $$
> \alpha_{1} = -1, \quad \alpha_{2} = \frac{1}{3}, \quad \alpha_{3} = 2
> $$
> cada una es de multiplicidad uno. Las raíces corresponden a los cortes de la gráfica con el eje $x$:
> ![[raices-cortes-eje.svg|center|500]]
>
> 2. $f(x) = x^{4} + \frac{11}{10}x^{3} - \frac{5}{2}x^{2} - \frac{7}{5}x = \frac{1}{10}x (10x^{3} + 11x^{2} -25x -14)$
> Las raíces de $f(x)$ son cero y las raíces de $p(x) = 10x^{3} + 11x^{2} -25x -14$, que tiene coeficientes enteros. Si $\frac{r}{s}$ es raíz de $p(x)$, $r \in \{ \pm 1, \pm 2, \pm 7, \pm 14 \}$ y $s \in \{ \pm 1, \pm 2, \pm 5, \pm 10 \}$. Probando, $-2$ es raíz:
> $$
> \begin{array}{c|cccc}
>  & 10 & 11 & -25 & -14 \\
> -2 & & -20 & 18 & 14 \\ \hline
>  & 10 & -9 & -7 & \boxed{0}
> \end{array}
> \qquad
> \begin{array}{c|ccc}
>  & 10 & -9 & -7 \\
> -\frac{1}{2} & & -5 & 7 \\ \hline
>  & 10 & -14 & \boxed{0}
> \end{array}
> $$
> Así $p(x) = (x+2)\left(x + \frac{1}{2}\right)(10x - 14)$ y
> $$
> f(x) = x(x+2)\left(x+\frac{1}{2}\right)\left(x-\frac{7}{5}\right)
> $$
> con raíces $0, -2, -\frac{1}{2}, \frac{7}{5}$.
>
> 3. $f(x) = x^{7} -3x^{6} -2x^{5} + 14x^{4} - 9x^{3} - 13x^{2} +18x -6$
> Como los coeficientes son enteros y $f(x)$ es mónico, las posibles raíces racionales son $\pm 1, \pm 2, \pm 3, \pm 6$.
> Haciendo divisiones sintéticas con $1$, una y otra vez sobre el cociente:
> $$
> \begin{array}{c|cccccccc}
>  & 1 & -3 & -2 & 14 & -9 & -13 & 18 & -6 \\
> 1 & & 1 & -2 & -4 & 10 & 1 & -12 & 6 \\ \hline
>  & 1 & -2 & -4 & 10 & 1 & -12 & 6 & \boxed{0} \\
> 1 & & 1 & -1 & -5 & 5 & 6 & -6 & \\ \hline
>  & 1 & -1 & -5 & 5 & 6 & -6 & \boxed{0} & \\
> 1 & & 1 & 0 & -5 & 0 & 6 & & \\ \hline
>  & 1 & 0 & -5 & 0 & 6 & \boxed{0} & &
> \end{array}
> $$
> Una cuarta vez con $1$ sobre $1, 0, -5, 0, 6$ da residuo $2 \neq 0$, así $1$ es raíz de multiplicidad $3$ (ver [[Multiplicidad de una Raiz]]) y
> $$
> f(x) = (x-1)^{3}(x^{4} - 5x^{2} + 6) = (x-1)^{3}(x^{2}-2)(x^{2}-3)
> $$
> Los demás candidatos no son raíces del cociente ($q(\pm 2) = 2$, $q(\pm 3) = 42$, $q(\pm 6) = 1122$, $q(-1) = 2$), y las raíces que faltan, $\pm\sqrt{2}$ y $\pm\sqrt{3}$, son irracionales: el criterio sólo encuentra las racionales.

Siguiente: [[Raices Complejas de Polinomios Reales]]
