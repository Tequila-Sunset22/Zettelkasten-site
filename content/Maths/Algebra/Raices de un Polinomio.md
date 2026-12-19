---
modified: 2026-12-18T16:25:30Z
title: "Raíces de un Polinomio"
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
> [!theorem] **Definición.** (Evaluación, raíz y función polinomial)
>
> Sea $K$ un campo. Dado $f(x) = a_{0} + \dots + a_{n}x^{n} \in K[x]$ y $\alpha \in  K$, la **evaluación de** $f(x)$ en $\alpha$ es
> $$
> f(\alpha) = a_{0} + a_{1}\alpha + \dots + a_{n}\alpha^{n}
> $$
> Decimos que $\alpha$ es una **raíz** de $f(x)$ si $f(\alpha) = 0$.
>
> La **función polinomial asociada a** $f(x)$ es
> $$
> \begin{align}
> K &\to K \\[0.5em]
> \alpha &\mapsto f(\alpha)
> \end{align}
> $$

> [!example]- Ejemplo.
>
> $f(x) = x^{2} - 3x + 2 \in \mathbb{R}[x]$. Tenemos $f(0) = 2$, $f(1) = 1 - 3 + 2 = 0$ y $f(2) = 4 - 6 + 2 = 0$, así $1$ y $2$ son raíces de $f(x)$, y $0$ no lo es.

> [!observation]+ **Observación.**
>
> Evaluar respeta la suma y el producto: si $f(x), g(x) \in K[x]$ y $\alpha \in K$,
> $$
> (f+g)(\alpha) = f(\alpha) + g(\alpha) \qquad (fg)(\alpha) = f(\alpha)g(\alpha)
> $$
>
> > [!proof]- **Proof.**
> >
> > Con $f(x) = \sum_{k} a_{k}x^{k}$ y $g(x) = \sum_{t} b_{t}x^{t}$, la suma es inmediata. Para el producto, distribuyendo en $K$,
> > $$
> > f(\alpha)g(\alpha) = \left( \sum_{k} a_{k}\alpha^{k} \right)\left( \sum_{t}b_{t}\alpha^{t} \right) = \sum_{j} \left( \sum_{k+t=j} a_{k}b_{t} \right)\alpha^{j} = (fg)(\alpha)
> > $$

> [!theorem] **Teorema.** (Teorema del Residuo)
>
> Sea $f(x) \in  K[x], \alpha \in K$. El residuo de dividir $f(x)$ entre $x-\alpha$ es $f(\alpha)$.

> [!proof]- **Proof.**
>
> Sea $f(x) \in K[x], \alpha \in K$.
> Por el [[Algoritmo de la Division de Polinomios|algoritmo de la división]], $f(x) = (x-\alpha)q(x) + r(x)$ con $r(x)$ nulo o $\operatorname{gr}r(x) < \operatorname{gr}(x - \alpha) = 1$; en ambos casos $r(x) = r \in K$ es constante. Evaluando en $\alpha$ (Observación),
> $$
> f(\alpha) = (\alpha - \alpha)q(\alpha) + r = 0 \cdot q(\alpha) + r = r \tag*{$\blacksquare$}
> $$


> [!theorem] **Teorema.** (Teorema del Factor)
>
> Sean $f(x) \in  K[x], \alpha \in  K$.
> $$
> \alpha \text{ es raíz de } f(x) \iff  x-\alpha \mid  f(x)
> $$


> [!proof]- **Proof.**
>
> Sean $f(x) \in  K[x], \alpha \in K$. Sabemos que $f(x) = (x-\alpha)q(x) + r$ con $q(x) \in  K[x], r\in K$.
> Tenemos que
> $$
> \begin{align}
> \alpha \text{ es raíz de } f(x) &\iff f(\alpha) = 0 \tag{Def.} \\[0.5em]
> &\iff r= 0 \tag{Teo. residuo} \\[0.5em]
> &\iff x - \alpha \mid f(x) \tag{Def. y unicidad}
> \end{align}
> $$
> En el último paso, si $x - \alpha \mid f(x)$, ent. $f(x) = (x-\alpha)\tilde{q}(x) + 0$ y por la unicidad del cociente y el residuo, $r = 0$.
> $$
> \tag*{$\blacksquare$}
> $$


> [!example]- Ejemplo.
>
> $f(x) = x^{3} - 2x + 7 \in \mathbb{R}[x]$. Como $f(2) = 8 - 4 + 7 = 11$, el residuo de dividir $f(x)$ entre $x-2$ es $11$ y $2$ no es raíz. En cambio $f(x) = x^{2} - 3x + 2$ tiene la raíz $1$, y en efecto $x^{2} - 3x + 2 = (x-1)(x-2)$.

Para encontrar el cociente $q(x)$ rápido se usa la [[Division Sintetica]]; para saber cuántas veces aparece $x - \alpha$, la [[Multiplicidad de una Raiz]].

Siguiente: [[Multiplicidad de una Raiz]]
