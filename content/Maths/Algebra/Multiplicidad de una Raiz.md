---
modified: 2026-12-18T16:25:30Z
title: "Multiplicidad de una Raíz"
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
> La multiplicidad cuenta cuántas veces aparece el factor $x - \alpha$. En $\mathbb{R}$ se nota en la gráfica: con multiplicidad impar la gráfica cruza el eje en $\alpha$, con multiplicidad par rebota, y entre mayor es, más plana pasa.
> ![[multiplicidad-raices.svg|center|600]]

> [!theorem] **Definición.** (Raíz de multiplicidad $m$)
>
> Sean $f(x) \in  K[x], \alpha \in K, m \in  \mathbb{N}^{+}$. Decimos que $\alpha$ es **raíz de multiplicidad** $m$ **de** $f(x)$ si
> $$
> (x-\alpha)^{m} \mid  f(x) \quad \text{ pero } \quad (x-\alpha)^{m+1}\nmid f(x)
> $$
> Si $m = 1$ decimos que $\alpha$ es una **raíz simple**.


> [!example]- Ejemplo.
>
> Sea $f(x) = 2(x+4)^{3} (x-1)(x+5)^{2} \in \mathbb{R}[x]$
> Tenemos que
> $$
> f(-4) = 2(-4+4)^{3}(-4-1)(-4+5)^{2} = 0
> $$
> Además, $(x+4)^{3} \mid f(x)$ ya que
> $$
> f(x) = (x+4)^{3}[2(x-1)(x+5)^{2}]
> $$
> Si $(x+4)^{4}\mid f(x)$ entonces
> $$
> \begin{align}
> f(x) &= (x+4)^{4}q(x) \quad \text{ con } q(x) \in \mathbb{R}[x] \\[0.5em]
> \implies (x+4)^{4}q(x) &= (x+4)^{3}[2(x-1)(x+5)^{2}] \\[0.5em]
> \implies (x+4)q(x) &= 2(x-1)(x+5)^{2} \tag{Cancelación}
> \end{align}
> $$
> Evaluando en $-4$
> $$
> 0 = (-4 + 4)q(-4) = 2(-4-1)(-4+5)^{2} = 2(-5) 1^{2} = -10 \quad ! \text{ Contradicción }
> $$
> Así, $(x+4)^{4}\nmid f(x)$ y $(x+4)^{3} \mid  f(x)$
> $$
> \therefore -4 \text{ es raíz de multiplicidad } 3 \text{ de } f(x)
> $$
> Análogamente, $-5$ es raíz de multiplicidad $2$ y $1$ es raíz simple. (La cancelación es la de [[Polinomios como Dominio Entero]].)

En la práctica, la multiplicidad se encuentra aplicando la [[Division Sintetica]] varias veces con la misma raíz: ver el ejemplo 3 de [[Criterio de Raices Racionales]].

Siguiente: [[Division Sintetica]]
