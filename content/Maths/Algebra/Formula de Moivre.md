---
modified: 2026-12-16T19:52:18Z
title: "Fórmula de Moivre"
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
> [!theorem] **Definición.** (Potencia)
>
> Sea $z \in \mathbb{C}$ no nulo,
> $$
> \begin{align}
>   z^{0} &= 1 \\[0.5em]
>   z^{n+1} &= zz^{n} \quad \forall n \in \mathbb{N}
> \end{align}
> $$


> [!theorem] **Teorema.** (Fórmula de Moivre)
>
> Sea $z \in \mathbb{C}$ no nulo, $z = r(\cos(\theta) + i \sin(\theta))$, con $r>0, \ n \in \mathbb{N}$.
> Tenemos que
> $$
> z^{n} = r^{n}(\cos(n\theta) + i \sin(n\theta))
> $$


> [!proof]- **Proof.**
>
> Sea $z \in \mathbb{C}$ no nulo, $z = r(\cos(\theta) + i \sin(\theta)), r>0$.
> Por inducción sobre $n$,
> $( n = 0 )$
> $$
> r^{0}(\cos(0\cdot \theta) + i \sin(0\cdot \theta)) = 1 (\cos(0\degree) + i \sin(0\degree)) = 1 = z^{0}
> $$
> Sea $n \in \mathbb{N}$.
> Supongamos que $z^{n} = r^{n}(\cos(n\theta) + i \sin(n\theta))$ (H.I.). Por el [[Producto y Cociente en Forma Polar|producto en forma polar]],
> $$
> \begin{align}
>   & z^{n+1} = zz^{n} = [r(\cos(\theta) + i \sin(\theta))] [r^{n}(\cos(n\theta) + i \sin(n\theta))] = \dots \\[0.5em]
>   \dots &= rr^{n} (\cos(\theta + n\theta) +  i \sin(\theta + n\theta)) \\[0.5em]
>   &= r^{n+1} (\cos((n+1)\theta) + i \sin((n+1)\theta)) \tag*{$\blacksquare$}
> \end{align}
> $$


> [!example]- Ejemplo.
>
> $(1+i)^{8} = ?$
> $\left| 1+i \right| = +\sqrt{1^{2}+1^{2}} = \sqrt{2}$ y $\theta = \arctan(1) = 45\degree$ (primer cuadrante), así $1+i = \sqrt{2}(\cos(45\degree) + i \sin(45\degree))$. Por Moivre,
> $$
> \begin{align}
> (1+i)^{8} &= (\sqrt{2})^{8}(\cos(8\cdot 45\degree) + i \sin(8 \cdot 45\degree)) \\[0.5em]
> &= 16(\cos(360\degree) + i \sin(360\degree)) = 16
> \end{align}
> $$

Siguiente: [[Raices n-esimas de un Complejo]]
