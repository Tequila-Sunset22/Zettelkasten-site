---
modified: 2026-12-18T16:24:18Z
title: "Grado de un Polinomio"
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
> [!theorem] **Definición.** (Grado)
>
> Sea $f(x) = a_{0}+a_{1}x + \dots + a_{n}x^{n} \in K[x]$ (ver [[Definicion de Polinomio]]). Si $a_{n}\neq 0$ decimos que el **grado** de $f(x)$ es $n$ y lo denotamos por $\operatorname{gr} f(x)=  n$. Equivalentemente, si $f(x)$ es no nulo,
> $$
> \operatorname{gr}f(x) = \max \left\{ j \in \mathbb{N} \mid a_{j} \neq 0 \right\}
> $$
> Al polinomio nulo no le asignamos grado.

> [!theorem] **Definición.** (Coeficiente principal)
>
> Sea $f(x) = a_{n}x^{n} + \dots + a_{0} \in  K[x]$ con $a_{n} \neq 0$. Decimos que $a_{n}$ es el **coeficiente principal de** $f(x)$. Además si $a_{n}=1$ decimos que $f(x)$ es un **polinomio mónico**.

> [!example]- Ejemplo.
>
> 1. $f(x) = \pi + \frac{1}{4}x - 3x^{3} + x^{4} - 8x^{5}$ tiene grado $5$ y coeficiente principal $-8$.
> 2. $g(x) = x^{3} - 2x + 7$ tiene grado $3$ y es mónico.
> 3. Los polinomios constantes no nulos tienen grado $0$.

> [!theorem] **Proposición.** (Grado de la suma y del producto)
>
> Sean $f(x), g(x) \in K[x]$ no nulos.
> 1. $f(x)g(x)$ es no nulo y $\operatorname{gr}(f(x)g(x)) = \operatorname{gr}f(x) + \operatorname{gr}g(x)$.
> 2. $f(x) + g(x)$ es nulo o $\operatorname{gr}(f(x)+g(x)) \leq \max \{ \operatorname{gr}f(x), \operatorname{gr}g(x) \}$.
> 3. El coeficiente principal de $f(x)g(x)$ es el producto de los coeficientes principales de $f(x)$ y $g(x)$.

> [!proof]- **Proof.**
>
> Sean $f(x) = a_{0} + a_{1}x + \dots + a_{n}x^{n}$ con $a_{n} \neq 0$ y $g(x) = b_{0} + b_{1}x + \dots +b_{m}x^{m}$ con $b_{m} \neq 0$; así $a_{k} = 0$ si $k > n$ y $b_{t} = 0$ si $t > m$.
> 1. y 3. Por la definición del producto (ver [[Operaciones entre Polinomios]]), el coeficiente $j$ de $f(x)g(x)$ es $\displaystyle d_{j} = \sum_{k+t = j}a_{k}b_{t}$. Si $k + t = j > n+m$, entonces $k>n$ o $t>m$, y el término $a_{k}b_{t}$ es $0$; así $d_{j} = 0$ para $j > n+m$. Si $k+t = n+m$ y $(k,t) \neq (n,m)$, también $k > n$ o $t > m$, y entonces
> $$
> d_{n+m} = \sum_{k + t = n+m} a_{k}b_{t} = a_{n}b_{m}
> $$
> Como $a_{n}\neq 0$ y $b_{m}\neq 0$ y $K$ es un campo, $a_{n}b_{m} \neq 0$. Así $f(x)g(x)$ es no nulo, de grado $n+m$ y con coeficiente principal $a_{n}b_{m}$.
> 2. El coeficiente $j$ de $f(x) + g(x)$ es $a_{j} + b_{j}$, que es $0$ si $j > \max\{ n,m \}$. Así $f(x) + g(x)$ es nulo o su grado es a lo más $\max \{ n,m \}$.
> $$
> \tag*{$\blacksquare$}
> $$

> [!observation]+ **Observación.**
>
> En 2. puede haber desigualdad estricta: $(x^{2} + x) + (-x^{2} + 1) = x + 1$ tiene grado $1 < 2$.

Siguiente: [[Operaciones entre Polinomios]]
