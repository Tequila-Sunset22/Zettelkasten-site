---
modified: 2026-12-16T19:59:55Z
title: "Producto y Cociente en Forma Polar"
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
> [!tip|idea]+ **Idea Intuitiva.**
>
> Multiplicar $z$ por $w$ gira a $z$ el ángulo $\beta$ de $w$ y multiplica su norma por $\rho = \left| w \right|$. Abajo, $z$ está fijo y $w$ se mueve; $zw$ (verde) lo sigue.
> <img src="/videos/producto-polar.avif" alt="center" width="720" loading="lazy">

> [!theorem] **Proposición.**
>
> Sean $z, w \in \mathbb{C}$ no nulos con $r,\rho \in \mathbb{R}^{+}$ y
> $$
> \begin{align}
>   z &= r(\cos(\alpha) + i \sin(\alpha)) \\[0.5em]
>   w &= \rho (\cos(\beta) + i \sin(\beta))
> \end{align}
> $$
> (ver [[Argumento y Forma Polar de un Complejo|forma polar]]). Entonces
> $$
> \begin{gather}
> zw = r\rho (\cos(\alpha + \beta) + i \sin(\alpha + \beta)) \\[0.5em]
> \frac{z}{w} = \frac{r}{\rho} (\cos(\alpha-\beta) + i \sin(\alpha - \beta))
> \end{gather}
> $$
> Es decir, al multiplicar se multiplican las normas y se suman los ángulos; al dividir se dividen las normas y se restan los ángulos.

> [!proof]- **Proof.**
>
> **Producto.**
> $$
> \begin{align}
> & zw = [r(\cos(\alpha) + i \sin(\alpha))][\rho (\cos(\beta) + i \sin( \beta))] = \dots \\[0.5em]
> \dots &= [r\cos(\alpha) + i r \sin(\alpha)] [ \rho \cos(\beta) + i\rho \sin(\beta)] \\[0.5em]
> &= (r\rho \cos(\alpha)\cos(\beta) - r\rho \sin(\alpha) \sin(\beta)) \\[0.5em]
> &\quad + i (r\rho \cos(\alpha)\sin(\beta) + r \rho \sin(\alpha)\cos(\beta))\\[0.5em]
> &= r\rho (\cos(\alpha)\cos(\beta) - \sin(\alpha)\sin(\beta)) \\[0.5em]
> &\quad + ir \rho (\cos(\alpha)\sin(\beta) + \sin(\alpha) \cos(\beta)) \\[0.5em]
> &= r\rho \cos(\alpha + \beta)  +i r \rho \sin(\alpha + \beta) \tag{trig.} \\[0.5em]
> &= r \rho (\cos(\alpha + \beta) + i \sin(\alpha + \beta))
> \end{align}
> $$
> Así, $zw$ tiene norma $r\rho$ y ángulo $\alpha + \beta$.
>
> **Cociente.** Veamos ahora cómo es $\bar{w}$. Como $\bar{w}$ es el reflejado de $w$ con respecto al eje real (ver [[Complejos]]),
> $$
> \bar{w} = \rho(\cos(-\beta) + i \sin(-\beta))
> $$
> Podemos saber ahora cómo es $w^{-1}$. Sabemos que $\displaystyle w^{-1} = \frac{\bar{w}}{\left| w \right|^{2}}$.
> Así, $\displaystyle w^{-1} = \frac{\rho (\cos(-\beta) + i \sin(-\beta))}{\rho^{2}} = \frac{1}{\rho} (\cos(-\beta) + i \sin(-\beta))$
> Entonces, por el producto,
> $$
> \begin{align}
>   & \frac{z}{w} = zw^{-1} = [r(\cos(\alpha) + i \sin(\alpha))]\left[\frac{1}{\rho} (\cos(-\beta) + i \sin(-\beta))\right] = \dots \\[0.5em]
>   \dots &= \frac{r}{\rho} (\cos(\alpha + (-\beta)) + i \sin(\alpha+(-\beta)))\\[0.5em]
>   &= \frac{r}{\rho} (\cos(\alpha-\beta) + i \sin(\alpha - \beta))
> \end{align}
> $$
> Así, $\displaystyle \frac{z}{w}$ tiene norma $\displaystyle  \frac{r}{\rho}$ y ángulo $\alpha - \beta$.
> $$
> \tag*{$\blacksquare$}
> $$


> [!example]- Ejemplos.
>
> 1. Multiplicamos:
> $$
> \begin{align}
> & \left[ \frac{1}{3}(\cos(15\degree) + i \sin(15\degree)) \right] \left[ 12 ( \cos(75\degree) + i \sin(75\degree))  \right] = \dots \\[0.5em]
> \dots &= \frac{12}{3} (\cos(15\degree + 75\degree) + i \sin(15\degree + 75\degree)) \\[0.5em]
> &= 4 (\cos(90\degree) + i \sin(90\degree)) = 4i
> \end{align}
> $$
> 2. Calcula $\displaystyle w = \frac{[2 (\cos(315\degree) + i \sin(315\degree))][- \sqrt{2} + \sqrt{2}i]}{6(\cos(25\degree) + i \sin(25\degree))}$
> Si $z = -\sqrt{2} + \sqrt{2}i, \ \left| z \right| = + \sqrt{(-\sqrt{2})^{2} + \sqrt{2}^{2}} = +\sqrt{4} = 2$
> $\displaystyle \arctan\left(\frac{\sqrt{2}}{-\sqrt{2}}\right) = \arctan(-1) = -45\degree$, pero $z$ está en el segundo cuadrante, así $\theta = -45\degree + 180\degree = 135\degree$.
> Así,
> $$
> \begin{align}
>   w & = \frac{[2(\cos(315\degree) + i \sin(315\degree))] [2(\cos(135\degree) + i\sin(135\degree))]}{6(\cos(25\degree) + i \sin(25\degree))} \\[0.5em]
>  &= \frac{4(\cos(90\degree) + i \sin(90\degree))}{6(\cos(25\degree) + i \sin(25\degree))} \tag{$450\degree \equiv 90\degree$} \\[0.5em]
>  &= \frac{2}{3}(\cos(65\degree) + i \sin(65\degree))
> \end{align}
> $$

Siguiente: [[Formula de Moivre]]
