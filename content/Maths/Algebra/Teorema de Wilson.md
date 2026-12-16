---
modified: 2026-12-16T19:59:55Z
title: "Teorema de Wilson"
publish: true
type: zettel
date: "2026-09-01"
status: seed
aliases:
tags:
 - algebra
cssclasses:
 - romana
---
> [!theorem] **Lema.**
>
> Sea $p \in \mathbb{Z}^{+}$ un número primo, $a \in  \mathbb{Z}$. Tenemos que $a^{2} \equiv 1 \pmod{p}$ si y sólo si 
> $a \equiv 1 \pmod{p}$ o $a \equiv -1 \pmod{p}$.

> [!proof]- **Proof.**
>
> Sea $p \in \mathbb{Z}^{+}$ primo, $a \in \mathbb{Z}$.
> $(\impliedby )$ Supongamos que $a \equiv 1 \pmod{p}$ o $a \equiv -1 \pmod{p}$. Ent. $a^{2} \equiv 1^{2} \pmod{p}$ o $a^{2} \equiv (-1)^{2} \pmod{p}$.
> $(\implies )$ Supongamos que $a^{2} \equiv 1 \pmod{p}$. Entonces $p \mid  a^{2} -1 = (a-1)(a+1)$. Como $p$ es primo se tiene que $p \mid a - 1$ o $p\mid a + 1 = a-(-1)$. Así, $a \equiv 1 \pmod{p}$ o $a \equiv -1 \pmod{p}$.


Una caracterización importante de los números primos:

> [!tip|idea]+ **Idea Intuitiva.**
>
> Módulo $p$, cada número de $2$ a $p-2$ se empareja con su inverso y cada pareja multiplica $\equiv 1$; sólo $1$ y $p-1$ son su propio inverso. Así, en $(p-1)!$ sobrevive $1\cdot(p-1) \equiv -1$. Con $p = 11$:
> ![[wilson-parejas.svg|center|500]]

> [!theorem] **Teorema.** (Teorema de Wilson)
>
> Sea $p \in \mathbb{Z}^{+}$ un número primo. Tenemos que,
> $$
> (p-1)! \equiv -1 \pmod{p}
> $$

> [!proof]- **Proof.**
>
> Sea $p \in \mathbb{Z}^{+}$ primo.
> Si $p = 2$, $(p-1)! = 1! = 1 \equiv -1 \pmod{2}$. Sup. ahora $p > 2$, así $1 \not\equiv p-1 \pmod{p}$.
> Como $p$ es primo, $1,2,\dots,p-1$ son primos relativos con $p$ y entonces tienen un inverso módulo $p$ (ver [[Inverso Multiplicativo Modular]]), que es único módulo $p$ (Obs. 2 de esa nota). Así, cada uno tiene exactamente un inverso en la lista $1,2,\dots,p-1$.
> Además, $a$ es su propio inverso si y sólo si $a^{2} \equiv 1 \pmod{p}$, y por el lema anterior sólo $1$ y $-1$ (o $1$ y $p-1$) son su propio inverso.
> Así, cada $a \in \{ 2,3,\dots,p-2 \}$ tiene como inverso otro número de esta misma lista (no es $1$ ni $p-1$, pues esos son inversos de sí mismos y, por unicidad, no pueden serlo de $a$). Asociando cada uno con su inverso obtenemos productos que son $1$ módulo $p$, y entonces
> $$
> 2\cdot 3 \cdots (p-2) \equiv 1 \pmod{p}
> $$
> Así, el producto de todos se simplifica módulo $p$ a
> $$
> 1\cdot 2\cdots (p-2)(p-1) \equiv 1(p-1) \pmod{p}
> $$
> pero $1(p-1)\equiv -1 \pmod{p}$ y por transitividad
> $$
> (p-1)! = 1\cdot 2 \cdots (p-2)(p-1) \equiv -1 \pmod{p} \tag*{$\blacksquare$}
> $$


> [!theorem] **Teorema.**
>
> Sea $m \in \mathbb{Z}^{+}$, $m > 1$. Tenemos que $(m-1)! \equiv -1 \pmod{m}$ si y sólo si $m$ es primo.


> [!proof]- **Proof.**
>
> $(\impliedby )$ Por Teo. de Wilson
> $(\implies )$ Sup. $(m-1)! \equiv -1 \pmod{m}$, ent. $m \mid (m-1)! - (-1) = (m-1)! +1$
> Ent. $(m-1)! + 1 = mq$ con $q \in \mathbb{Z}$, y así
> $$
> (m-1)! - mq = 1
> $$
> esto es una comb. lineal de enteros igual a uno, ent. $((m-1)!, m) = 1$, es decir,
> $$
> 1\cdot 2 \cdots (m-1) \text{ y } m \text{ son primos relativos }
> $$
> Ent. $2,\dots,m-1$ no dividen a $m$: si $d \mid m$ con $1 < d < m$, ent. $d \mid (m-1)!$ y $d \mid m$, así $d \mid ((m-1)!,m) = 1$! Contradicción! Como $m > 1$,
> $$
> \therefore m \text{ es primo } \tag*{$\blacksquare$}
> $$
