---
modified: 2026-12-16T19:59:55Z
title: "Números Complejos"
publish: true
type: zettel
date: 2026-08-31
status: seed
aliases:
tags:
  - algebra
cssclasses:
  - romana
---
> [!theorem] **Definición.** ($\mathbb{C}$)
>
> El cjto. de **números complejos** es la colección de pares ordenados de reales y se denota por $\mathbb{C}$.
> $$
> \mathbb{C} = \{ (a,b) \mid  a,b \in \mathbb{R} \}
> $$
> La **suma** en $\mathbb{C}$ se define por
> $$
> (a,b) + (c,d) = (a+c, b+d) \quad \forall (a,b),(c,d) \in \mathbb{C}
> $$
> El **producto** en $\mathbb{C}$ se define por
> $$
> (a,b) \cdot (c,d) = (ac-bd,ad+bc) \quad \forall (a,b),(c,d) \in \mathbb{C}
> $$

**Notación**. Dado $(a,0) \in \mathbb{C}$ lo escribiremos como $a$. Y a $(0,1) \in \mathbb{C}$ se denota por $i$.
Con esta notación,
$$
(a,b) = a + bi
$$
Y es claro que, $a + bi = c +  di \iff  a = c, b = d$

Nuestras operaciones nos quedan:
$$
\begin{align}
  (a+bi) + (c+di) &= (a+c) + (b+d)i\\[0.5em]
  (a+bi)\cdot (c+di) &= (ac-bd) + (ad+bc)i
\end{align}
$$

> [!example]- Ejemplos.
>
> 1. $(7-3i) + (\frac{1}{2}+4i) = \left( 7+\frac{1}{2} \right) + (-3 + 4)i = \frac{15}{2} + i$
> 2. $(2-8i)(-5+i) = (-10+8)+(2+40)i = -2 + 42i$



> [!theorem] **Teorema.** (Propiedades básicas)
>
> Sean $z_{1},z_{2},z_{3} \in \mathbb{C}$.
> 1. $z_{1}+(z_{2}+z_{3}) = (z_{1}+z_{2})+z_{3}$
> 2. $z_{1}+z_{2} = z_{2}+z_{1}$
> 3. $\exists \theta = 0 + 0i \in \mathbb{C}$ tal que $z + \theta = z \quad \forall z \in \mathbb{C}$
> 4. $\forall z \in \mathbb{C} \ \exists \hat{z} \in \mathbb{C}$ tal que $z + \hat{z} = \hat{z} + z = \theta$
> 5. $z_{1}(z_{2}z_{3}) = (z_{1}z_{2})z_{3}$
> 6. $z_{1}z_{2} = z_{2}z_{1}$
> 7. $\exists \alpha = 1 + 0i \in \mathbb{C}$ tal que $z\alpha = \alpha z = z \quad \forall z \in \mathbb{C}$
> 8. Dado $z \in \mathbb{C}, z \neq 0, \exists z^{-1}\in \mathbb{C}$ tal que $zz^{-1}=z^{-1}z = 1$
> 9. $z_{1}(z_{2}+z_{3}) = z_{1}z_{2}+z_{1}z_{3}$

> [!proof]- **Proof.**
>
> Trivial, derivada de las propiedades de los reales (componente a componente, con las definiciones de suma y producto).
> Excepto el 8, para el que necesitamos las propiedades del conjugado y la norma: se prueba en la Observación del inverso $z^{-1}$, más abajo.


> [!theorem] **Definición.** (Partes de un complejo)
>
> Sea $z = a+bi \in \mathbb{C}$, $a,b \in \mathbb{R}$.
> La **parte real** de $z$ es: $\quad \operatorname{Re} z = a$
> La **parte imaginaria** de $z$ es: $\quad \operatorname{Im} z = b$

Se observa por definición que $\operatorname{Re} z, \operatorname{Im} z \in \mathbb{R}$.

> [!example]- Ejemplos.
>
> 1. $\operatorname{Re} (-7+\frac{1}{5}i) = -7$
> 2. $\operatorname{Im} (-7 + \frac{1}{5}i) = \frac{1}{5}$


> [!theorem] **Definición.** (Conjugado)
>
> Sea $z=a+bi \in \mathbb{C}$, $a,b \in \mathbb{R}$. El **conjugado** de $z$ es
> $$
> \bar{z} = a-bi
> $$

> [!example]- Ejemplos.
>
> 1. $z = -\frac{1}{4} + \pi i$
> $\bar{z} = - \frac{1}{4} - \pi i$
> 2. $w = -3 - 8i$
> $\bar{w} = -3 + 8i$
> 3. $5 = 5 + 0i$
> $\bar{5} = \overline{(5+0i)} = 5-0i = 5$


> [!theorem] **Teorema.** (Propiedades del conjugado)
>
> Sean $z,w \in \mathbb{C}, z = a+bi$ con $a,b \in \mathbb{R}$.
> 1. $\bar{\bar{z}} = z$
> 2. $z = \bar{z} \iff  z \in \mathbb{R}$
> 3. $z + \bar{z} = 2\operatorname{Re} z$
> 4. $z \bar{z} = a^{2} + b^{2} \in \mathbb{R}^{+}\cup \{ 0 \}$
> 5. $(\overline{z+w}) = \bar{z} + \bar{w}$
> 6. $\overline{zw} = \bar{z} \bar{w}$

> [!proof]- **Proof.**
>
> Sean $z = a+bi$, $w = c+di$ con $a,b,c,d \in \mathbb{R}$.
> 1. $\bar{\bar{z}} = \overline{a-bi} = a-(-b)i = a+bi = z$.
> 2. $z = \bar{z} \iff a+bi = a-bi \iff b = -b \iff b = 0 \iff z = a \in \mathbb{R}$.
> 3. $z + \bar{z} = (a+bi) + (a-bi) = 2a = 2\operatorname{Re} z$.
> 4. $z\bar{z} = (a+bi)(a-bi) = (a^{2}+b^{2}) + (-ab+ab)i = a^{2}+b^{2}$, y $a^{2}+b^{2} \geq 0$ por ser suma de cuadrados de reales.
> 5. $\overline{z+w} = \overline{(a+c)+(b+d)i} = (a+c)-(b+d)i = (a-bi)+(c-di) = \bar{z} + \bar{w}$.
> 6. Por un lado $\overline{zw} = \overline{(ac-bd)+(ad+bc)i} = (ac-bd)-(ad+bc)i$, y por otro
> $$
> \begin{align}
> \bar{z}\bar{w} &= (a-bi)(c-di) = (ac-(-b)(-d)) + (a(-d)+(-b)c)i \\[0.5em]
> &= (ac-bd)-(ad+bc)i
> \end{align}
> $$
> $$
> \tag*{$\blacksquare$}
> $$

> [!observation]+ **Observación.**
>
> Geométricamente $\bar{z}$ es el reflejado de $z$ con respecto al eje horizontal o eje real.
>
> ![[conjugado-reflejo.svg|center|400]]


> [!theorem] **Definición.** (Norma)
>
> Sea $z = a+bi \in \mathbb{C}, a,b \in \mathbb{R}$. La **norma** o **módulo** de $z$ es
> $$
> \left| z \right| = +\sqrt{a^{2}+b^{2}}
> $$

> [!example]- Ejemplo.
>
> 1. $z = \frac{1}{3} - 2i$
> $\left| z \right| = +\sqrt{\left(\frac{1}{3}  \right)^{2} + (-2)^{2}}  = +\sqrt{\frac{1}{9} + 4} = +\frac{\sqrt{37}}{3}$


> [!theorem] **Proposición.** (Propiedades de la norma)
>
> Sean $z,w \in \mathbb{C}$
> 1. $z \bar{z} = \left| z \right|^{2}$
> 2. $\left| z \right| = \left| \bar{z} \right|$
> 3. $-\left| z \right| \leq  \operatorname{Re} z \leq \left| z \right|, \quad - \left| z \right| \leq  \operatorname{Im} z \leq \left| z \right|$
> 4. $\left| zw \right| = \left| z \right| \left| w \right|$
> 5. $\left| z + w \right| \leq  \left| z \right| + \left| w \right|$ *(desigualdad triangular)*


> [!proof]- **Proof.**
>
> Sean $z = a+bi$, $w \in \mathbb{C}$ con $a,b \in \mathbb{R}$.
> 1. Por la prop. 4 del conjugado, $z\bar{z} = a^{2}+b^{2} = \left| z \right|^{2}$.
> 2. $\bar{z} = a+(-b)i$, así $\left| \bar{z} \right| = +\sqrt{a^{2}+(-b)^{2}} = +\sqrt{a^{2}+b^{2}} = \left| z \right|$.
> 3. $\left| a \right| = +\sqrt{a^{2}} \leq +\sqrt{a^{2}+b^{2}} = \left| z \right|$, ent. $-\left| z \right| \leq -\left| a \right| \leq a \leq \left| a \right| \leq \left| z \right|$. Análogamente con $b = \operatorname{Im} z$.
> 4. Por 1. y las props. 6 del conjugado y conmutatividad,
> $$
> \left| zw \right|^{2} = (zw)\overline{(zw)} = (z\bar{z})(w\bar{w}) = \left| z \right|^{2}\left| w \right|^{2}
> $$
> y como $\left| zw \right|, \left| z \right|\left| w \right| \geq 0$, sacando raíz $\left| zw \right| = \left| z \right| \left| w \right|$.
> 5. Como $\bar{z}w = \overline{z\bar{w}}$ (props. 6 y 1 del conjugado), por la prop. 3 del conjugado $z\bar{w} + \bar{z}w = 2\operatorname{Re}(z\bar{w})$. Así,
> $$
> \begin{align}
> \left| z+w \right|^{2} &= (z+w)\overline{(z+w)} \tag{1.} \\[0.5em]
> &= (z+w)(\bar{z}+\bar{w}) \tag{Conj. 5} \\[0.5em]
> &= z\bar{z} + z\bar{w} + \bar{z}w + w\bar{w} \tag{Dist.} \\[0.5em]
> &= \left| z \right|^{2} + 2\operatorname{Re}(z\bar{w}) + \left| w \right|^{2} \\[0.5em]
> &\leq \left| z \right|^{2} + 2\left| z\bar{w} \right| + \left| w \right|^{2} \tag{3.} \\[0.5em]
> &= \left| z \right|^{2} + 2\left| z \right|\left| w \right| + \left| w \right|^{2} \tag{4. y 2.} \\[0.5em]
> &= (\left| z \right| + \left| w \right|)^{2}
> \end{align}
> $$
> y como ambos lados son $\geq 0$, $\left| z+w \right| \leq \left| z \right| + \left| w \right|$.
> $$
> \tag*{$\blacksquare$}
> $$


> [!observation]+ **Observación.**
>
> Sea $z = a+bi \in \mathbb{C}$, $z \neq 0$, con $a,b \in \mathbb{R}$. Entonces
> $$
> z^{-1} = \frac{a}{a^{2}+b^{2}} - \frac{b}{a^{2}+b^{2}}i
> $$
> > [!proof]- **Proof.**
> >
> > Como $z \neq 0$, $\left| z \right| \neq 0$, y por la prop. 1 de la norma $z \cdot \dfrac{\bar{z}}{\left| z \right|^{2}} = \dfrac{\left| z \right|^{2}}{\left| z \right|^{2}} = 1$. Así,
> > $\displaystyle z^{-1} = \frac{\bar{z}}{\left| z \right|^{2}} = \frac{a-bi}{a^{2}+b^{2}} = \frac{a}{a^{2}+b^{2}} - \frac{b}{a^{2}+b^{2}}i$.
>
> > [!example]- Ejemplos.
> >
> > 1. $\displaystyle (7 - 2i)^{-1} = \frac{1}{7-2i} \frac{7+2i}{7+2i} = \frac{7+2i}{7^{2}+2^{2}} = \frac{7+2i}{53} = \frac{7}{53} + \frac{2}{53} i$.



