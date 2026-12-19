---
modified: 2026-12-18T16:44:03Z
title: "Factorización Única de Polinomios"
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
Es el análogo para polinomios del Teorema Fundamental de la Aritmética (ver [[Teorema Fundamental de la Aritmetica]]): los irreducibles mónicos hacen el papel de los primos.

> [!theorem] **Teorema.** (Factorización única)
>
> Sea $a(x) \in  K[x]$ no nulo con $\operatorname{gr}a(x) \geq 1$. El polinomio $a(x)$ puede expresarse como el producto de polinomios mónicos irreducibles por una constante no nula, de modo único salvo por el orden de los factores, es decir, existen $c\in  K\setminus \{ 0 \}, \ r \in  \mathbb{N}\setminus \{ 0 \}, \ p_{1}(x ),\dots,p_{r}(x) \in  K[x]$ irreducibles mónicos tales que
> $$
> a(x) = cp_{1}(x) \cdots p_{r}(x)
> $$
> y éstos son únicos salvo por el orden de los factores.


> [!proof]- **Proof.**
>
> **Existencia.**
> Por inducción (fuerte) sobre $\operatorname{gr}a(x)$.
> Si $\operatorname{gr}a(x) = 1$,
> tenemos que $a(x) = a_{1}x + a_{0}$ con $a_{1},a_{0} \in K, a_{1} \neq 0$.
> Así, $a(x) = a_{1}\left( x+ \frac{a_{0}}{a_{1}} \right)$ con $a_{1} \in  K\setminus \{ 0 \}$ y $x + \frac{a_{0}}{a_{1}} \in  K[x]$ irreducible mónico (ver [[Polinomios Irreducibles]]).
>
> Consideremos que $\operatorname{gr}a(x) >1$.
> Supongamos que todo polinomio no constante de grado menor que $\operatorname{gr}a(x)$ tiene una descomposición como la descrita en el teorema. **(H.I.)**
>
> Si $a(x) = a_{n}x^{n} + \dots + a_{0}$ con $a_{n} \neq 0$ es irreducible,
> entonces $a(x) = a_{n}\left(x^{n}+\dots+\frac{a_{0}}{a_{n}}\right)$ con $a_{n} \in  K\setminus \{ 0 \}$ y $x^{n} + \dots + \frac{a_{0}}{a_{n}} = a_{n}^{-1}a(x)$ irreducible mónico.
>
> Si $a(x)$ es reducible, entonces existen $f(x), g(x) \in  K[x]$ tales que
> $$
> a(x) = f(x) g(x) \quad \text{ con } \quad \begin{matrix}
>   0<\operatorname{gr}f(x) < \operatorname{gr}a(x) \\
>   0<\operatorname{gr}g(x) < \operatorname{gr}a(x)
> \end{matrix}
> $$
> Por la H.I.
> $$
> \begin{align}
>   f(x) &= cp_{1}(x) \cdots p_{r}(x)\\[0.5em]
>   g(x) &= \tilde{c}q_{1}(x) \cdots q_{m}(x)
> \end{align}
> $$
> con $c,\tilde{c}\in K\setminus \{ 0 \}$, $r,m \in  \mathbb{N}\setminus \{ 0 \}, \ p_{1}(x),\dots,p_{r}(x),q_{1}(x), \dots , q_{m}(x)$ irreducibles mónicos en $K[x]$.
> Así,
> $$
> a(x) = f(x) g(x) = c \tilde{c} p_{1}(x) \cdots p_{r}(x)q_{1}(x)\cdots q_{m}(x)
> $$
> con $c \tilde{c} \in  K\setminus \{ 0 \}, p_{1}(x), \dots, p_{r}(x),q_{1}(x), \dots ,q_{m}(x)$ irreducibles mónicos en $K[x]$.
>
> **Unicidad.**
> Supongamos ahora que
> $$
> a(x) = cp_{1}(x) \cdots p_{r}(x) = \tilde{c} \tilde{p}_{1}(x) \cdots \tilde{p}_{m}(x)
> $$
> con $c, \tilde{c} \in  K\setminus \{ 0 \}, r,m \in  \mathbb{N}\setminus \{ 0 \}, p_{1}(x),\dots,p_{r}(x),\tilde{p}_{1}(x),\dots, \tilde{p}_{m}(x) \in  K[x]$ irreducibles mónicos.
> Dado que los $p_{i}(x)$ y los $\tilde{p}_{j}(x)$ son mónicos, el coeficiente principal de $a(x)$ coincide tanto con $c$ como con $\tilde{c}$ (ver [[Grado de un Polinomio]]), así $c = \tilde{c}$ y cancelando (ver [[Polinomios como Dominio Entero]])
> $$
> p_{1}(x)\cdots p_{r}(x) = \tilde{p}_{1}(x) \cdots \tilde{p}_{m} (x) \tag{1}
> $$
> Además $p_{1}(x) \mid  \tilde{p}_{1}(x) \cdots \tilde{p}_{m}(x)$ y como $p_{1}(x)$ es irreducible, por el Corolario de [[Polinomios Irreducibles]], $p_{1}(x) \mid \tilde{p}_{i}(x)$ para alguna $i \in  \{ 1,\dots,m \}$. Sin pérdida de generalidad $p_{1}(x) \mid  \tilde{p}_{1}(x)$. Por la Obs. 2 de esa nota tenemos que $p_{1}(x) = \tilde{p}_{1}(x)$ y cancelando en $(1)$
> $$
> p_{2}(x) \cdots p_{r}(x) = \tilde{p}_{2}(x) \cdots \tilde{p}_{m}(x)
> $$
> Supongamos que $r \neq m$, s.p.g. supongamos que $r>m$. Siguiendo con este proceso
> $$
> p_{m+1}(x) \cdots p_{r}(x) = 1
> $$
> Así, $\operatorname{gr}p_{m+1}(x) = \dots = \operatorname{gr}p_{r}(x) = 0$! Contradicción! ($p_{m+1}(x),\dots,p_{r}(x)$ son irreducibles, de grado positivo.)
>
> Concluimos que $r=m$ y cada $p_{i}(x)$ coincide con algún $\tilde{p}_{j}(x)$. Salvo por el orden que se utilice, $p_{i}(x) = \tilde{p}_{i}(x)$ para toda $i \in \{ 1,\dots,r \}$.
> $$
> \tag*{$\blacksquare$}
> $$

> [!example]- Ejemplo.
>
> $a(x) = 2x^{4} - 2 \in \mathbb{R}[x]$. Como $x^{4} - 1 = (x^{2}-1)(x^{2}+1) = (x-1)(x+1)(x^{2}+1)$,
> $$
> a(x) = 2(x-1)(x+1)(x^{2}+1)
> $$
> con $x-1$, $x+1$ irreducibles (grado $1$) y $x^{2}+1$ irreducible en $\mathbb{R}[x]$ (no tiene raíces reales). En $\mathbb{C}[x]$, en cambio, $x^{2}+1 = (x-i)(x+i)$ y $a(x) = 2(x-1)(x+1)(x-i)(x+i)$: la factorización depende del campo.
