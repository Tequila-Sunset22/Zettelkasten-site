---
modified: 2026-11-17T19:44:06Z
title: "Trabajo"
publish: true
type: zettel
date: "2026-11-15"
status: seed
aliases:
 - Trabajo de una fuerza variable
tags:
 - calculus
cssclasses:
 - romana
---
En física, si una fuerza **constante** $F$ mueve un objeto una distancia $d$ en su misma dirección, el **trabajo** realizado es $W = F\cdot d$. Pero casi ninguna fuerza interesante es constante: la de un resorte crece mientras lo estiramos, la gravedad se debilita al alejarnos. La integral resuelve justo eso.

> Si la fuerza cambia, partimos el recorrido en tramos tan cortos que en cada uno la fuerza es "casi constante", y sumamos.

> [!tip|idea]- **Idea Intuitiva.**
>
> Es la misma receta de siempre ([[Sumas de Riemann]]): en cada tramo $[x_{k}, x_{k+1}]$ aproximamos la fuerza por su valor en un punto $z_{k}$, así que el trabajo del tramo es aproximadamente $F(z_{k})(x_{k+1}-x_{k})$ (fuerza constante por distancia). Sumando, obtenemos una suma de Riemann de $F$, y al refinar, una integral. Geométricamente, **el trabajo es el área bajo la gráfica de la fuerza**.

Sea $F:[a,b] \to \mathbb{R}$ la fuerza (en la dirección del movimiento) cuando el objeto está en la posición $x$. Tomando una partición $\mathcal{P} = \{ a = x_{0} < \dots < x_{n} = b \}$ y $z_{k} \in [x_{k}, x_{k+1}]$, el trabajo total es aproximadamente
$$
\sum_{k=0}^{n-1} F(z_{k})(x_{k+1}-x_{k}) = R(F, \mathcal{P}, z),
$$
una suma de Riemann de $F$. Si $F$ es continua, estas sumas convergen a $\int_{a}^{b} F(x)\,dx$ ([[Integral de Reimann|Integral de Riemann]]).

> [!theorem] **Definición.** (Trabajo de una fuerza variable)
>
> Sea $F:[a,b] \to \mathbb{R}$ continua. El **trabajo** realizado por la fuerza $F$ al mover un objeto desde $x = a$ hasta $x = b$ es
> $$
> W = \int_{a}^{b} F(x) \, dx
> $$

> [!observation]+ **Observación.**
>
> 1. Si $F$ es constante, $W = F(b-a)$: recuperamos "fuerza por distancia".
> 2. **Unidades:** fuerza por distancia. En el sistema internacional, newtons por metros = joules ($\mathrm{J} = \mathrm{N\cdot m}$); en el cegesimal, dinas por centímetros = ergios.
> 3. El signo importa: si la fuerza va en contra del movimiento ($F < 0$), el trabajo es negativo.

> [!example]- Ejemplo 1. (Ley de Hooke)
>
> Para estirar un resorte $x$ unidades más allá de su longitud natural se necesita una fuerza $F(x) = kx$, con $k > 0$ la constante del resorte. El trabajo para estirarlo de $0$ a $L$ es
> $$
> W = \int_{0}^{L} kx \, dx = \frac{kL^{2}}{2}
> $$
> Observa que estirarlo el doble cuesta **cuatro** veces más trabajo.

> [!example]- Ejemplo 2. (Gravitación de Newton)
>
> Dos cuerpos de masas $m_{1}$ y $m_{2}$ a distancia $x$ se atraen con fuerza $F(x) = \frac{Gm_{1}m_{2}}{x^{2}}$ ($G \approx 6.674 \times 10^{-11}\ \mathrm{N\,m^{2}/kg^{2}}$). Para separarlos de una distancia $a$ a una distancia $b > a$ (con uno fijo) hay que vencer esa fuerza:
> $$
> W = \int_{a}^{b} \frac{Gm_{1}m_{2}}{x^{2}} \, dx = Gm_{1}m_{2}\left[ -\frac{1}{x} \right]_{a}^{b} = Gm_{1}m_{2}\left( \frac{1}{a} - \frac{1}{b} \right)
> $$
> Cuando $b \to \infty$ el trabajo tiende a $\frac{Gm_{1}m_{2}}{a}$: separarlos "por completo" cuesta un trabajo **finito** (es una [[Integrales Impropias|integral impropia]] convergente). Esa es la idea detrás de la velocidad de escape.

---

Otras aplicaciones: [[Aplicaciones de la Integral]].
