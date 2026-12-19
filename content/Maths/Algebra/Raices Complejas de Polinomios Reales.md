---
modified: 2026-12-18T16:27:44Z
title: "Raíces Complejas de Polinomios Reales"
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
> [!tip|idea]+ **Idea Intuitiva.**
>
> Conjugar no cambia a los coeficientes reales, así que si $\alpha$ es raíz también lo es su reflejo $\bar{\alpha}$ respecto al eje real: las raíces no reales vienen en parejas. Con las cinco raíces del ejemplo de abajo:
> ![[raices-conjugadas.svg|center|500]]

> [!theorem] **Teorema.**
>
> Sea $f(x) \in \mathbb{R}[x]$. Si $\alpha \in \mathbb{C}$ es raíz de $f(x)$, también $\bar{\alpha}$ es raíz de $f(x)$.

> [!proof]- **Proof.**
>
> $f(x) = a_{n}x^{n} + \dots + a_{0}, a_{n} , \dots, a_{0} \in \mathbb{R}$
> Supongamos que $\alpha \in \mathbb{C}$ es raíz de $f(x)$. Entonces
> $$
> 0 = f(\alpha) = a_{n}\alpha^{n} + \dots + a_{1}\alpha + a_{0}
> $$
> Conjugando (propiedades del conjugado, ver [[Complejos]])
> $$
> \begin{align}
> 0 = \bar{0} &= \overline{a_{n}\alpha^{n} + \dots + a_{1}\alpha + a_{0}}\\[0.5em]
>  &= \bar{a}_{n}(\bar{\alpha})^{n} + \dots + \bar{a}_{1} \bar{\alpha} + \bar{a}_{0} \tag{Prop. conj.} \\[0.5em]
>   &= a_{n}(\bar{\alpha})^{n} + \dots + a_{1} \bar{\alpha} + a_{0} \tag{$a_{j} \in \mathbb{R}$} \\[0.5em]
>   &= f(\bar{\alpha})
> \end{align}
> $$
> $$
> \therefore \bar{\alpha} \text{  es raíz de } f(x) \tag*{$\blacksquare$}
> $$


> [!tip|idea]+ **Idea Intuitiva.**
>
> Como las raíces no reales vienen en parejas $\alpha, \bar{\alpha}$, en grado impar sobra al menos una que debe ser real. En la gráfica: un polinomio real de grado impar va de $-\infty$ a $+\infty$ (o al revés), así que tiene que cruzar el eje $x$. Por ejemplo $x^{3} + x + 1$ tiene una raíz real y dos complejas conjugadas:
> ![[grado-impar-raiz-real.svg|center|500]]

> [!theorem] **Corolario.**
>
> Todo polinomio $f(x) \in  \mathbb{R}[x]$ no nulo de grado impar tiene al menos una raíz real.

> [!proof]- **Proof.**
>
> $f(x) \in \mathbb{R}[x]$ no nulo con $\operatorname{gr}f(x) = 2m + 1, m \in \mathbb{N}$
> Inducción sobre $m$.
> $(m= 0)$
> $$
> \begin{gather}
> \operatorname{gr}f(x) = 1 \implies  f(x) = a_{1}x + a_{0} , \quad a_{1},a_{0} \in \mathbb{R}, a_{1} \neq 0 \\[0.5em]
> \therefore -\frac{a_{0}}{a_{1}} \in  \mathbb{R} \text{ es raíz de } f(x)
> \end{gather}
> $$
> Sea $m \in \mathbb{N}$.
> Supongamos que todo $p(x) \in \mathbb{R}[x]$ no nulo de grado $2m + 1$ tiene al menos una raíz real. **(H.I.)**
> Sea $f(x) \in  \mathbb{R}[x]$ con $\operatorname{gr}f(x) = 2(m+1) + 1$.
> Por el [[Teorema Fundamental del Algebra|teorema fundamental]] existe $\alpha \in \mathbb{C}$ raíz de $f(x)$.
> Si $\alpha \in  \mathbb{R}$, entonces hemos hallado una raíz real de $f(x)$.
> Si $\alpha \not\in \mathbb{R}$ entonces $\bar{\alpha} \neq  \alpha$ y por el teorema anterior $\bar{\alpha}$ también es raíz de $f(x)$.
> Por el Teorema del Factor (dos veces, ver [[Raices de un Polinomio]]: $f(x) = (x-\alpha)g(x)$ y $0 = f(\bar\alpha) = (\bar\alpha - \alpha)g(\bar\alpha)$ con $\bar\alpha - \alpha \neq 0$, así $x - \bar\alpha \mid g(x)$)
> $$
> f(x) = (x-\alpha)(x-\bar{\alpha})p(x)
> $$
> y como $(x-\alpha)(x-\bar{\alpha}) = x^{2} - 2 \operatorname{Re} (\alpha) x + \left| \alpha \right|^{2} \in \mathbb{R}[x]$, entonces $p(x) \in  \mathbb{R}[x]$ (es el cociente de dividir $f(x)$ entre un polinomio real, que se calcula en $\mathbb{R}[x]$ y es único). Además
> $$
> 2(m+1)+1 = \operatorname{gr}f(x) = 2 + \operatorname{gr}p(x)
> $$
> entonces $\operatorname{gr}p(x) = 2m + 1$.
> Por H.I. existe $\beta \in \mathbb{R}$ tal que $p(\beta) = 0$. Así $f(\beta) = (\beta - \alpha)(\beta-\bar{\alpha})p(\beta) = 0$ y $\beta$ es una raíz real de $f(x)$.
> $$
> \tag*{$\blacksquare$}
> $$


> [!example]- Ejemplo.
>
> Sea $f(x) = \frac{3}{2}x^{5} - 5x^{4} +9x^{3} - 4x^{2} - \frac{29}{2}x + 5$.
> Verifica que $1 + 2i$ es una raíz y encuentra las demás.
>
> Si $\alpha = 1 + 2i$ es raíz, como $f(x) \in  \mathbb{R}[x]$, entonces $\bar{\alpha} = 1-2i$ también es raíz y $(x -(1 + 2i))(x - (1 - 2i))$ divide a $f(x)$.
> $$
> \begin{align}
> & (x-(1+2i))(x-(1-2i)) = ((x-1)-2i)((x-1)+2i) = \dots \\[0.5em]
> \dots &= (x-1)^{2} -4i^{2} = x^{2} - 2x + 1 + 4 = x^{2} -2x +5
> \end{align}
> $$
> Dividimos $f(x)$ entre $x^{2} - 2x + 5$ (ver [[Algoritmo de la Division de Polinomios]]):
> $$
> \begin{array}[t]{rrrrrr}
> \frac{3}{2}x^{5} & -5x^{4} & +9x^{3} & -4x^{2} & -\frac{29}{2}x & +5 \\
> -\frac{3}{2}x^{5} & +3x^{4} & -\frac{15}{2}x^{3} & & & \\ \hline
>  & -2x^{4} & +\frac{3}{2}x^{3} & -4x^{2} & & \\
>  & +2x^{4} & -4x^{3} & +10x^{2} & & \\ \hline
>  & & -\frac{5}{2}x^{3} & +6x^{2} & -\frac{29}{2}x & \\
>  & & +\frac{5}{2}x^{3} & -5x^{2} & +\frac{25}{2}x & \\ \hline
>  & & & x^{2} & -2x & +5 \\
>  & & & -x^{2} & +2x & -5 \\ \hline
>  & & & & & 0
> \end{array}
> \left|\;\begin{array}[t]{l}
> x^{2} - 2x + 5 \\ \hline
> \frac{3}{2}x^{3} - 2x^{2} - \frac{5}{2}x + 1
> \end{array}\right.
> $$
> El residuo es $0$, lo que verifica que $1 + 2i$ (y $1 - 2i$) son raíces. Así
> $$
> \begin{align}
> f(x) &= (x-\alpha)(x-\bar{\alpha})\left( \frac{3}{2}x^{3}-2x^{2} - \frac{5}{2}x + 1 \right)\\[0.5em]
> &= \frac{1}{2}(x-\alpha)(x-\bar{\alpha}) (3x^{3} - 4x^{2} -5x +2)
> \end{align}
> $$
> Consideremos $p(x) = 3x^{3} - 4x^{2} - 5x + 2$ y busquemos sus raíces.
> Si $\frac{r}{s}\in \mathbb{Q}, r,s \in \mathbb{Z}, (r,s) = 1$, es raíz de $p(x)$,
> entonces $\quad\displaystyle \begin{matrix} r = \pm 1 , \pm 2 \\ s = \pm 1 ,\pm 3 \end{matrix}$.
> Las posibles raíces racionales de $p(x)$ son
> $$
> \pm 1, \pm 2, \pm \frac{1}{3}, \pm \frac{2}{3}
> $$
> Es el ejemplo 1 de [[Criterio de Raices Racionales]]: mediante división sintética, $p(x) = 3(x+1)\left(x - \frac{1}{3}\right)(x-2)$. Por lo tanto
> $$
> f(x) = \frac{3}{2}(x+1)\left(x-\frac{1}{3}\right)(x-2)(x-(1+2i))(x-(1-2i))
> $$
> y las raíces de $f(x)$ son $-1, \frac{1}{3}, 2, 1+2i, 1-2i$, todas simples.

Siguiente: [[Comun Divisor de Polinomios]]
