---
modified: 2026-11-17T19:50:03Z
title: "Volumen por Secciones Transversales"
publish: true
type: zettel
date: "2026-11-15"
status: seed
aliases:
 - Método de rebanadas
 - Principio de Cavalieri
tags:
 - calculus
cssclasses:
 - romana
---
En [[Solidos de Revolución]] calculamos volúmenes apilando discos. Pero no hace falta que el sólido sea de revolución: basta con conocer el **área de cada rebanada**. Si cortamos un pan de caja en rebanadas muy delgadas, el volumen del pan es (casi) la suma de área por grosor de cada rebanada.

> Volumen = suma de (área de la rebanada) × (grosor), y al refinar, una integral.

> [!tip|idea]+ **Idea Intuitiva.**
>
> Cortamos el sólido con planos perpendiculares al eje $x$. En cada tramo $[x_{k}, x_{k+1}]$ la rebanada es casi un "cilindro" (no necesariamente circular) de base $A(z_{k})$ y altura $x_{k+1}-x_{k}$, así que su volumen es aproximadamente $A(z_{k})(x_{k+1}-x_{k})$. Sumando sale una suma de Riemann de $A$.
>
> <img src="/videos/secciones-piramide.avif" alt="center" width="720" loading="lazy">
>
> *Sólido:* la pirámide del ejemplo de abajo con $s = h = 2$. Cada rebanada es un prisma cuadrado con el corte de su extremo derecho (por eso queda un poco por fuera y $V_{n}$ se acerca **desde arriba**): con $n = 2, 4, 8, 16$ rebanadas, $V_{n} = 5,\ 3.75,\ 3.19,\ 2.92 \to \frac{8}{3}$ (en rojo, lo que falta).

Sea $S$ un sólido que está entre los planos $x = a$ y $x = b$, y sea $A(x)$ el área de su corte con el plano perpendicular al eje $x$ que pasa por $x$. Con una partición $\mathcal{P}$ de $[a,b]$ y $z_{k} \in [x_{k}, x_{k+1}]$, el volumen es aproximadamente
$$
\sum_{k=0}^{n-1} A(z_{k})(x_{k+1}-x_{k}) = R(A, \mathcal{P}, z).
$$

> [!theorem] **Definición.** (Volumen por secciones transversales)
>
> Si $A:[a,b] \to \mathbb{R}$ es continua, el volumen del sólido es
> $$
> V = \int_{a}^{b} A(x) \, dx
> $$

> [!observation]+ **Observación.**
>
> 1. **Discos:** si el sólido se obtiene girando la gráfica de $f$ alrededor del eje $x$, cada corte es un círculo de radio $\left| f(x) \right|$, así que $A(x) = \pi f(x)^{2}$ y recuperamos $V = \pi\int_{a}^{b} f^{2}(x)\,dx$ ([[Solidos de Revolución]]).
> 2. **Arandelas:** si se gira la región entre $f \geq g \geq 0$, cada corte es un anillo: $A(x) = \pi\left( f(x)^{2} - g(x)^{2} \right)$.
> 3. **Principio de Cavalieri:** si dos sólidos tienen cortes de la **misma área** a cada altura, tienen el mismo volumen, aunque tengan formas distintas (una pila de monedas recta y una inclinada): $A(x)$ es la misma, así que $\int A(x)\,dx$ también.
>
> <img src="/videos/cavalieri.avif" alt="center" width="720" loading="lazy">
>
> *Animación:* dos pilas de 14 monedas iguales; la de la derecha se inclina y luego se tuerce, pero cada moneda conserva su área, así que el volumen sigue siendo $14\cdot\pi r^{2}t$.

> [!example]- Ejemplo. (Volumen de una pirámide)
>
> Una pirámide de base cuadrada de lado $s$ y altura $h$. Midiendo $x$ desde la punta hacia la base, el corte a distancia $x$ es un cuadrado semejante a la base, de lado $\frac{s}{h}x$ (semejanza de triángulos). Así $A(x) = \frac{s^{2}}{h^{2}}x^{2}$ y
> $$
> V = \int_{0}^{h} \frac{s^{2}}{h^{2}}x^{2} \, dx = \frac{s^{2}}{h^{2}}\cdot \frac{h^{3}}{3} = \frac{1}{3}s^{2}h
> $$
> el famoso "un tercio de base por altura".


---

Ver también: [[Solidos de Revolución]], [[Teorema de Pappus]].
