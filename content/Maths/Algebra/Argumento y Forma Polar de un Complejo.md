---
modified: 2026-12-16T19:59:55Z
title: "Argumento y Forma Polar de un Complejo"
publish: true
---
> [!theorem] **Definición.** (Argumento)
>
> Sea $z = a+bi, \ a,b \in \mathbb{R}, \ z \neq 0$.
> Decimos que $z = a + bi$ está escrito en **forma binómica**.
> El ángulo $\theta$ que forma $z$ con la parte positiva del eje real se llama un **argumento** de $z$. Si $0 \leq \theta < 360\degree$ (trabajando con grados), o $0\leq \theta <2\pi$ (trabajando con radianes), decimos que $\theta$ es el **argumento principal** de $z$.
> Dado que $a = \left| z \right| \cos(\theta)$ y $b = \left| z \right|\sin(\theta)$ podemos escribir a $z$ como
> $$
> z = \left| z \right| (\cos(\theta) + i \sin(\theta))
> $$
> Decimos en este caso que $z$ está escrito en **forma polar**.


> [!example]+ Ejemplo.
>
> $z = -\sqrt{3} + i \implies  \left| z \right| = +\sqrt{(-\sqrt{3})^{2} + 1^{2}} = +\sqrt{3+1} = +\sqrt{4}= 2$
> $\displaystyle \arctan\left( \frac{1}{-\sqrt{3}} \right) = -30\degree$, pero $z$ está en el segundo cuadrante, así $\theta = -30\degree + 180\degree = 150 \degree$.
> Así, $z = 2 (\cos(150\degree) + i \sin(150 \degree))$
> ![[forma-polar.svg|center|500]]


> [!observation]+ **Observación.**
>
> Sean $z_{1},z_{2} \in \mathbb{C}$ no nulos
> $$
> \begin{align}
>   z_{1} &= r_{1}(\cos(\theta_{1}) + i \sin(\theta_{1}))\\[0.5em]
>   z_{2} &= r_{2}(\cos(\theta_{2}) + i \sin(\theta_{2})) \quad \text{ con } \ r_{1},r_{2} \in  \mathbb{R}^{+}
> \end{align}
> $$
> $z_{1} = z_{2}$ si y sólo si $r_{1} = r_{2}, \theta_{1} = \theta_{2} + 360\degree m, m \in \mathbb{Z}$.
>
> > [!proof]- **Proof.**
> >
> > $(\impliedby)$ Supongamos que $r_{1}= r_{2}, \theta_{1}=\theta_{2}+360\degree m, m \in \mathbb{Z}$
> > Entonces $\cos(\theta_{1}) = \cos(\theta_{2} + 360\degree m) = \cos(\theta_{2})$ y $\sin(\theta_{1}) = \sin(\theta_{2} + 360\degree m) = \sin(\theta_{2})$. Así, $z_{1} = r_{1} (\cos(\theta_{1}) + i \sin(\theta_{1})) = r_{2} (\cos(\theta_{2}) + i \sin(\theta_{2})) = z_{2}$
> >
> > $(\implies )$ Supongamos que $z_{1} = z_{2}$. Entonces coincide su parte real y su parte imaginaria:
> > $$
> > r_{1} \cos(\theta_{1}) = r_{2}\cos(\theta_{2}), \quad r_{1}\sin(\theta_{1}) = r_{2}\sin(\theta_{2})
> > $$
> > Así,
> > $$
> > \begin{align}
> > & r_{1} = +\sqrt{(r_{1}\cos(\theta_{1}))^{2} + (r_{1}\sin(\theta_{1}))^{2}} = \dots \\[0.5em]
> > \dots &= +\sqrt{(r_{2}\cos(\theta_{2}))^{2} + (r_{2}\sin(\theta_{2}))^{2}} = r_{2}
> > \end{align}
> > $$
> > Así,
> > $$
> >  \begin{matrix}
> >   r_{1}\cos(\theta_{1}) = r_{2}\cos(\theta_{2})\\
> >   r_{1}\sin(\theta_{1}) = r_{2}\sin(\theta_{2})
> > \end{matrix} \underset{r_{1}=r_{2}}{\implies} \begin{matrix}
> > \cos(\theta_{1}) = \cos(\theta_{2}) \\
> > \sin(\theta_{1}) = \sin(\theta_{2})
> > \end{matrix}
> > $$
> > y como el seno y el coseno determinan el ángulo salvo vueltas completas,
> > $$
> > \theta_{1} = \theta_{2} + 360\degree m \quad \text{ con } m \in \mathbb{Z} \tag*{$\blacksquare$}
> > $$


> [!Info]- **Notación.**
>
> Sea $z \in  \mathbb{C}$ no nulo con norma $r$ y argumento $\theta$ en radianes,
> $$
> z = re^{\theta i}
> $$
> Decimos que $z$ está en forma exponencial.


Con la forma polar, las operaciones se vuelven sencillas: [[Producto y Cociente en Forma Polar]], potencias con la [[Formula de Moivre]], y las [[Raices n-esimas de un Complejo]], en particular las [[Raices de la Unidad]].

Siguiente: [[Producto y Cociente en Forma Polar]]
