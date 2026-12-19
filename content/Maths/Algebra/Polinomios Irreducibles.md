---
modified: 2026-12-18T16:28:26Z
title: "Polinomios Irreducibles"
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
> [!theorem] **Definición.** (Polinomio reducible e irreducible)
>
> Sea $p(x) \in  K[x]$ no nulo, con $\operatorname{gr}p(x) > 0$. Decimos que $p(x)$ es **reducible sobre** $K$ o en $K[x]$ si existen $f(x),g(x) \in  K[x]$ tales que
> $$
> p(x) = f(x)g(x) \quad \text{ con } \quad \begin{matrix}
>  0 < \operatorname{gr}f(x) < \operatorname{gr}p(x) \\
> 0< \operatorname{gr}g(x) < \operatorname{gr}p(x)
> \end{matrix}
> $$
> En caso contrario decimos que $p(x)$ es **irreducible** sobre $K$: si $p(x) = f(x)g(x)$, entonces $\operatorname{gr}f(x) = 0$ o $\operatorname{gr}g(x) = 0$.


> [!example]- Ejemplos.
>
> 1. $p(x) = x^{2} + 4$ es reducible en $\mathbb{C}[x]$ ya que $p(x) = (x-2i)(x+2i)$, pero es irreducible en $\mathbb{R}[x]$ ya que si $p(x) = f(x)g(x)$ con $f(x),g(x) \in  \mathbb{R}[x]$ y $0< \operatorname{gr}f(x)< \operatorname{gr}p(x), 0 < \operatorname{gr} g(x)< \operatorname{gr}p(x)$, entonces $\operatorname{gr}f(x) = \operatorname{gr}g(x) = 1$. Así, $f(x) = ax + b, g(x )= cx+d$ con $a,b,c,d \in  \mathbb{R}, a\neq 0, c\neq 0$. Tenemos que $\displaystyle -\frac{b}{a}\in \mathbb{R}$ es raíz de $p(x)$ ya que
> $$
> p\left( -\frac{b}{a} \right) = f\left( - \frac{b}{a} \right) g\left( - \frac{b}{a} \right) = \left( a\left( -\frac{b}{a} \right) +b\right)g\left( -\frac{b}{a} \right) = 0
> $$
> Así, $0 = p\left( -\frac{b}{a} \right) = \left( -\frac{b}{a} \right)^{2} + 4$, ent. $\left(-\frac{b}{a}  \right)^{2} = -4$ con $-\frac{b}{a}\in \mathbb{R}$! Contradicción!
>
> 2. $p(x) = ax + b$ con $a,b\in K, \ a\neq 0$.
> $p(x)$ es irreducible en $K[x]$ ya que si $p(x) = f(x) g(x)$ con $f(x),g(x) \in K[x]$, tenemos que
> $$
> 1 = \operatorname{gr}p(x) = \operatorname{gr}f(x) + \operatorname{gr}g(x)
> $$
> y así $\operatorname{gr}f(x) = 0$ o $\operatorname{gr}g(x) = 0$.


> [!theorem] **Teorema.**
>
> Sean $p(x),a(x), b(x) \in K[x]$ con $p(x)$ irreducible en $K[x]$.
> $$
> p(x) \mid a(x)b(x)\implies p(x)\mid a(x) \lor p(x) \mid b(x)
> $$


> [!proof]- **Proof.**
>
> $p(x),a(x),b(x) \in  K[x], p(x)$ irreducible en $K[x]$.
> Supongamos que $p(x) \mid  a(x)b(x)$.
> Si $a(x)$ es nulo, $p(x) \mid a(x)$. Sup. $a(x)$ no nulo y sea $g(x) = (p(x),a(x))$ (existe por el [[Algoritmo de Euclides para Polinomios]]), entonces como $g(x) \mid  p(x)$ tenemos que $p(x) = g(x)f(x)$ para algún $f(x) \in  K[x]$. Dado que $p(x)$ es irreducible tenemos que $\operatorname{gr}g(x) = 0$ o $\operatorname{gr}f(x) = 0$.
>
> **(Caso 1)** $\operatorname{gr}f(x) = 0$.
> Tenemos que $f(x) = c$ con $c \in  K\setminus \{ 0 \}$. Así $p(x) = cg(x)$.
> Como $g(x) \mid  a(x)$ también $p(x) = cg(x) \mid  a(x)$ (prop. 5 de [[Divisibilidad de Polinomios]]).
>
> **(Caso 2)** $\operatorname{gr}g(x) = 0$.
> Tenemos que $g(x) = c$ con $c \in  K\setminus \{ 0 \}$. Por el algoritmo de Euclides,
> $c = s(x)p(x) + t(x)a(x)$ con $s(x),t(x) \in K[x]$. Así,
> $$
> cb(x) = s(x)p(x)b(x) + t(x)a(x)b(x)
> $$
> Como $p(x) \mid  a(x)b(x)$ entonces
> $$
> p(x) \mid  s(x)p(x)b(x) + t(x)a(x)b(x) = cb(x)
> $$
> Tenemos que $p(x) \mid cb(x)$ y por lo tanto $p(x)\mid  b(x) = c^{-1}[cb(x)]$.
> $$
> \tag*{$\blacksquare$}
> $$

> [!theorem] **Corolario.**
>
> Sean $p(x), a_{1}(x),\dots,a_{m}(x) \in K[x]$ con $p(x)$ irreducible. Si $p(x) \mid a_{1}(x)\cdots a_{m}(x)$, entonces $p(x) \mid a_{i}(x)$ para alguna $i \in \{ 1,\dots,m \}$.

> [!proof]- **Proof.**
>
> Por inducción sobre $m$. Si $m = 1$ es claro. Si vale para $m$ y $p(x) \mid [a_{1}(x)\cdots a_{m}(x)]\,a_{m+1}(x)$, por el teorema $p(x) \mid a_{1}(x)\cdots a_{m}(x)$ o $p(x) \mid a_{m+1}(x)$, y en el primer caso, por H.I., $p(x) \mid a_{i}(x)$ para alguna $i \leq m$.
> $$
> \tag*{$\blacksquare$}
> $$

> [!observation]+ **Observación.**
>
> 1. Si $c \in  K\setminus\{ 0 \}$ y $f(x) \in  K[x]$ es mónico, entonces $c$ es el coeficiente principal de $cf(x)$.
> 2. Sean $p(x),q(x) \in  K[x]$ irreducibles mónicos. Si $p(x) \mid q(x)$, ent. $p(x) = q(x)$.
>
> > [!proof]- **Proof.**
> >
> > 1. Si $f(x) = x^{n} + \dots + a_{0}$, entonces $cf(x) = cx^{n} + \dots + ca_{0}$ con $c \neq 0$.
> > 2. Sean $p(x),q(x) \in K[x]$ irreducibles mónicos. Supongamos que $p(x) \mid  q(x)$, entonces $q(x) = p(x)f(x)$ con $f(x) \in  K[x]$.
> > Como $q(x)$ es irreducible $\operatorname{gr}p(x) = 0$ o $\operatorname{gr}f(x) = 0$, pero $p(x)$ no es de grado cero por ser irreducible. Así $\operatorname{gr}f(x) = 0$, es decir, $f(x) = c$ con $c \in  K\setminus \{ 0 \}$.
> > Tenemos que $q(x) = cp(x)$. Por la Observación 1, el coeficiente principal de $cp(x)$, y por lo tanto de $q(x)$, es $c$, pero como $q(x)$ es mónico, $c=1$.
> > Así, $q(x) = p(x)$.
> > $$
> > \tag*{$\blacksquare$}
> > $$

Siguiente: [[Factorizacion Unica de Polinomios]]
