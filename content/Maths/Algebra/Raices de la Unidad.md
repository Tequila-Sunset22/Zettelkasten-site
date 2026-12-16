---
modified: 2026-12-16T19:59:55Z
title: "Raíces de la Unidad"
publish: true
type: zettel
date: "2026-12-16"
status: seed
aliases:
tags:
  - algebra
cssclasses:
  - romana
---
Un caso particular importante de las [[Raices n-esimas de un Complejo]] es estudiar las raíces $n$-ésimas de la unidad. Por el teorema del número de raíces con $z = 1$ ($r = 1$, $\theta = 0\degree$), para $n \in \mathbb{N}^{+}$ las denotaremos por
$$
\varepsilon_{k} = \cos\left( \frac{360\degree}{n}k \right) + i \sin\left( \frac{360\degree}{n}k \right) \quad \quad  k= 0,1,\dots,n-1
$$


> [!theorem] **Teorema.** (Conjunto de las raíces $n$-ésimas)
>
> Sea $z \in  \mathbb{C}$ no nulo, $n \in  \mathbb{N}^{+}$. Si $w \in  \mathbb{C}$ es una raíz $n$-ésima de $z$, entonces
> $$
> w\varepsilon_{0} , w \varepsilon_{1}, \dots , w\varepsilon_{n-1}
> $$
> son las $n$ raíces $n$-ésimas de $z$.

> [!proof]- **Proof.**
>
> Sea $z \in  \mathbb{C}$ no nulo, $n \in  \mathbb{N}^{+}$, $w \in  \mathbb{C}$ tal que $w^{n} = z$.
> Veamos que $w\varepsilon_{k}$ es una raíz $n$-ésima de $z$.
> $$
> (w\varepsilon_{k})^{n} = w^{n}\varepsilon_{k}^{n} = z\cdot 1 = z
> $$
> Además si $w\varepsilon_{k} = w\varepsilon_{t}$ con $k,t \in  \{ 0,1,\dots,n-1 \}$ como $w\neq 0$ (ya que $z\neq 0$) tenemos que $\varepsilon_{k} = \varepsilon_{t}$ y por lo tanto $k = t$ (sus ángulos son distintos y están en $[0\degree, 360\degree)$).
> Así, son $n$ raíces $n$-ésimas distintas de $z$ y, como $z$ tiene exactamente $n$ (ver [[Raices n-esimas de un Complejo]]), $w\varepsilon_{0},\dots,w\varepsilon_{n-1}$ son las $n$ raíces $n$-ésimas de $z$.
> $$
> \tag*{$\blacksquare$}
> $$


> [!example]+ Ejemplo.
>
> Una raíz quinta de $-243$ es $-3$. Las raíces quintas de la unidad son:
> $$
> \begin{align}
> \varepsilon_{0} &= \cos(0\degree) + i \sin(0\degree) \\[0.5em]
> \varepsilon_{1} &= \cos(72\degree) + i \sin(72\degree) \\[0.5em]
> \varepsilon_{2} &= \cos(144\degree) + i \sin(144\degree) \\[0.5em]
> \varepsilon_{3} &= \cos(216\degree) + i \sin(216\degree) \\[0.5em]
> \varepsilon_{4} &= \cos(288\degree) + i \sin(288\degree)
> \end{align}
> $$
> Las raíces quintas de $-243$ son:
> $$
> -3\varepsilon_{0}, \ -3\varepsilon_{1}, \ -3\varepsilon_{2}, \ -3\varepsilon_{3}, \ -3\varepsilon_{4}
> $$
> ![[raices-quintas-menos-243.svg|center|500]]

> [!theorem] **Teorema.**
>
> Sea $z \in  \mathbb{C}$ no nulo, $n \in  \mathbb{N}^{+}$, $n > 1$. La suma de las raíces $n$-ésimas de $z$ es cero.

> [!proof]- **Proof.**
>
> Veamos primero que la suma de las raíces $n$-ésimas de la unidad es cero. Por la [[Formula de Moivre]],
> $$
> \begin{align}
> & \varepsilon_{k} = \cos\left( \frac{360\degree}{n}k \right) + i \sin\left( \frac{360\degree}{n}k \right) = \dots \\[0.5em]
> \dots &= \left(\cos\left( \frac{360\degree}{n} \right)    + i \sin\left( \frac{360\degree}{n} \right)  \right)^{k} = \varepsilon_{1}^{k}
> \end{align}
> $$
> Así, $\varepsilon_{1}^{0}, \varepsilon_{1}^{1}, \varepsilon_{1}^{2},\dots,\varepsilon_{1}^{n-1}$ son las raíces $n$-ésimas de uno.
> Sabemos que
> $$
> \varepsilon_{1}^{n} = 1
> $$
> Entonces,
> $$
> 0 = \varepsilon_{1}^{n} - 1 = (\varepsilon_{1} - 1) ( \varepsilon_{1}^{n-1} + \dots + \varepsilon_{1}^{2} + \varepsilon_{1}^{1} + \varepsilon_{1}^{0})
> $$
> Como $\varepsilon_{1} - 1 \neq 0$ (ya que $\varepsilon_{1} \neq 1$, pues $n > 1$) se tiene que
> $$
> \varepsilon_{1}^{n-1} + \dots + \varepsilon_{1}^{2} + \varepsilon_{1}^{1} + \varepsilon_{1}^{0} = 0
> $$
> Ahora sea $z \in  \mathbb{C}$ no nulo. Consideremos $w \in  \mathbb{C}$ una raíz $n$-ésima de $z$. Por el teorema anterior
> $$
> w\varepsilon_{1}^{0},w\varepsilon_{1}^{1}, w\varepsilon^{2}_{1},\dots,w\varepsilon^{n-1}_{1}
> $$
> son las $n$ raíces $n$-ésimas de $z$.
> Así,
> $$
> \begin{align}
> & w\varepsilon_{1}^{0}+w\varepsilon_{1}^{1} + \dots +w\varepsilon^{n-1}_{1} = \dots \\[0.5em]
> \dots &= w(\varepsilon_{1}^{0}+ \varepsilon_{1}^{1} + \dots + \varepsilon_{1}^{n-1}) = w \cdot  0 = 0 \tag*{$\blacksquare$}
> \end{align}
> $$
