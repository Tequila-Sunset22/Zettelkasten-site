---
modified: 2026-12-18T16:26:15Z
title: "Polinomios Determinados por sus Valores"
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
> [!theorem] **Teorema.**
>
> Sean $f(x),g(x) \in \mathbb{C}[x]$ nulos o de grado menor o igual que $n \in \mathbb{N}$. Si existen $\alpha_{1},\dots,\alpha_{n+1} \in \mathbb{C}$ distintos tales que $f(\alpha_{j}) = g(\alpha_{j}) \ \forall j \in \{ 1,\dots,n+1 \}$, entonces $f(x) = g(x)$.


> [!proof]- **Proof.**
>
> Sean $f(x), g(x) \in  \mathbb{C}[x]$ nulos o de grado menor o igual que $n \in  \mathbb{N}$.
> Supongamos que existen $\alpha_{1},\dots,\alpha_{n+1} \in \mathbb{C}$ distintos tales que $f(\alpha_{j}) = g(\alpha_{j}) \ \forall  j \in \{ 1,\dots,n+1 \}$.
> Consideremos el polinomio $f(x) - g(x)$ que es nulo o de grado menor o igual que $n$ (ver [[Grado de un Polinomio]]).
> Si $f(x) - g(x)$ es no nulo, como $f(\alpha_{j}) = g(\alpha_{j}) \ \forall j$ entonces $f(\alpha_{j})-g(\alpha_{j}) = 0 \ \forall j$ y así $\alpha_{1},\dots,\alpha_{n+1}$ serían $n+1$ raíces distintas del polinomio $f(x) - g(x)$, que tiene grado menor o igual que $n$ y por lo tanto a lo más $n$ raíces ([[Teorema Fundamental del Algebra]])! Contradicción!
> Así, $f(x)- g(x)$ es el polinomio nulo y entonces se tiene que $f(x) = g(x)$.
> $$
> \tag*{$\blacksquare$}
> $$


> [!theorem] **Corolario.**
>
> Todo $f(x) \in \mathbb{C}[x]$ no nulo de grado menor o igual que $n$ queda determinado por su evaluación en $n+1$ valores distintos.

> [!proof]- **Proof.**
>
> Sean $\alpha_{1},\dots,\alpha_{n+1} \in \mathbb{C}$ distintos. Si $g(x) \in \mathbb{C}[x]$ es nulo o de grado menor o igual que $n$ y toma los mismos valores que $f(x)$ en esos puntos, i.e. $g(\alpha_{j}) = f(\alpha_{j}) \ \forall j$, por el teorema $g(x) = f(x)$. Así, sólo hay un polinomio de grado a lo más $n$ con esos $n+1$ valores.
> $$
> \tag*{$\blacksquare$}
> $$

> [!example]- Ejemplo.
>
> Por dos puntos distintos pasa una sola recta: si $f(x), g(x)$ son de grado a lo más $1$ y coinciden en $\alpha_{1} \neq \alpha_{2}$, entonces $f(x) = g(x)$. Por ejemplo, el único polinomio de grado a lo más $2$ con $f(0) = 2$, $f(1) = 0$ y $f(2) = 0$ es $x^{2} - 3x + 2$.

Siguiente: [[Criterio de Raices Racionales]]
