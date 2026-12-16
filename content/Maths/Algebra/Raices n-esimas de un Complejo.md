---
modified: 2026-12-16T19:59:55Z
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
# Raíces $n$-ésimas de un Complejo

> [!theorem] **Definición.** (Raíz $n$-ésima)
>
> Sea $z \in \mathbb{C}, n \in \mathbb{N}^{+}$.
> Decimos que $w \in \mathbb{C}$ es una **raíz $n$-ésima de** $z$ si
> $$
> w^{n} = z
> $$
> Denotamos $\sqrt[n]{z}$ a cualquier raíz $n$-ésima de $z$.

> [!example]- Ejemplo.
>
> $z = 16(\cos(240\degree) + i \sin(240 \degree))$
> $\sqrt[4]{z} = ?$
> Buscamos $w = \rho (\cos(\alpha) + i \sin(\alpha))$ tal que $w^{4} = z$, es decir, por la [[Formula de Moivre]],
> $$
> \begin{align}
> & \left( \rho ( \cos(\alpha) + i \sin(\alpha))  \right)^{4} = 16(\cos(240 \degree) + i \sin(240 \degree)) \\[0.5em]
> & \implies  \rho ^{4}(\cos(4\alpha) + i \sin(4\alpha)) = 16 (\cos(240\degree) + i \sin(240 \degree))
> \end{align}
> $$
> $\displaystyle w = 2(\cos(60\degree) + i \sin(60\degree))$  es una raíz cuarta de $z$.
> $\displaystyle \tilde{w} = 2 (\cos(60\degree  + 90\degree) + i \sin(60\degree + 90\degree)) = 2(\cos(150\degree) + i \sin(150\degree))$ también lo es, pues $4(150\degree) = 600\degree = 240\degree + 360\degree$.
> En general, $\rho^{4} = 16$ da $\rho = 2$, y $4\alpha = 240\degree + 360\degree m$ da $\alpha = 60\degree + 90\degree m$. Por el teorema de abajo, las cuatro raíces cuartas de $z$ son
> $$
> \begin{gather}
> 2(\cos(60\degree) + i \sin(60\degree)), \quad 2(\cos(150\degree) + i \sin(150\degree)), \\[0.5em]
> 2(\cos(240\degree) + i \sin(240\degree)), \quad 2(\cos(330\degree) + i \sin(330\degree))
> \end{gather}
> $$


> [!theorem] **Teorema.** (Número de raíces $n$-ésimas)
>
> Sean $z \in \mathbb{C}$ no nulo, $n \in \mathbb{N}^{+}$, $z = r(\cos(\theta) + i \sin(\theta))$ donde $r = \left| z \right|$. Existen exactamente $n$ raíces $n$-ésimas de $z$ dadas por
> $$
> w_{k} = \sqrt[n]{r} \left( \cos\left( \frac{\theta}{n} + \frac{360\degree}{n}k \right) + i \sin\left( \frac{\theta}{n} + \frac{360\degree}{n}k \right) \right)
> $$
> con $k = 0,1,\dots,n-1$.


> [!proof]- **Proof.**
>
> Sea $z \in  \mathbb{C}$ no nulo, $z = r (\cos(\theta) + i \sin(\theta))$ con $r = \left| z \right|$.
> Veamos primero que cada $w_{k}$ es una raíz $n$-ésima de $z$. Por la [[Formula de Moivre]],
> $$
> \begin{align}
> & w_{k}^{n} = (\sqrt[n]{r})^{n} \left( \cos\left( \theta + 360\degree k \right) + i \sin\left( \theta + 360\degree k \right) \right) = \dots \\[0.5em]
> \dots &= r(\cos(\theta) + i \sin(\theta)) = z
> \end{align}
> $$
> donde la última igualdad es la Observación de igualdad en forma polar (ver [[Argumento y Forma Polar de un Complejo]]).
> Veamos que son distintas. Si $w_{k} = w_{j}$ con $k,j \in \{ 0,\dots,n-1 \}$, por la misma Observación
> $$
> \frac{\theta}{n} + \frac{360\degree}{n}k = \frac{\theta}{n} + \frac{360\degree}{n}j + 360\degree m \quad \text{ con } m \in \mathbb{Z}
> $$
> ent. $k - j = nm$, i.e. $n \mid k-j$. Como $0 \leq \left| k-j \right| < n$, $k = j$.
> Veamos que no hay más. Sea $w = \rho(\cos(\alpha) + i \sin(\alpha))$, $\rho > 0$, tal que $w^{n} = z$. Por Moivre, $\rho^{n}(\cos(n\alpha) + i \sin(n\alpha)) = r(\cos(\theta) + i \sin(\theta))$, y por la Observación, $\rho^{n} = r$ (así $\rho = \sqrt[n]{r}$, pues $\rho > 0$) y $n\alpha = \theta + 360\degree m$ con $m \in \mathbb{Z}$. Por el algoritmo de la división, $m = nq + k$ con $q,k \in \mathbb{Z}$, $0 \leq k < n$, y
> $$
> \alpha = \frac{\theta}{n} + \frac{360\degree}{n}k + 360\degree q
> $$
> Así, por la Observación, $w = w_{k}$.
> $$
> \tag*{$\blacksquare$}
> $$


> [!example]+ Ejemplo.
>
> 1. $\sqrt[3]{-8} = ?$
> Sea $z = -8$, $\left| z \right| = 8, \theta = 180\degree$ y
> $$
> \sqrt[3]{z} = \sqrt[3]{8(\cos(180\degree) + i \sin(180\degree))} = \begin{cases} w_{0} = 2 (\cos(60\degree) + i \sin(60\degree)) \\ w_{1} = 2 (\cos(180\degree) + i \sin(180\degree)) = -2 \\ w_{2} = 2 (\cos(300\degree) + i \sin(300\degree))\end{cases}
> $$
> ![[raices-cubicas-menos-8.svg|center|500]]


> [!observation]+ **Observación.**
>
> Las raíces $n$-ésimas de un número complejo son los vértices de un polígono regular de $n$ lados: todas tienen norma $\sqrt[n]{r}$ y sus ángulos están separados por $\frac{360\degree}{n}$.

Siguiente: [[Raices de la Unidad]]
