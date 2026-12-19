---
modified: 2026-12-18T16:24:18Z
title: "Definición de Polinomio"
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
> [!theorem] **Definición.** (Polinomio)
>
> Un **polinomio** en la indeterminada $x$ con coeficientes en $\mathbb{R}$ es una expresión de la forma
> $$
> f(x) = a_{0} + a_{1}x + \dots + a_{n}x^{n}
> $$
> con $n \in \mathbb{N}$, $a_{0},\dots,a_{n}\in \mathbb{R}$. Los números $a_{0},\dots,a_{n}$ son llamados **coeficientes** de $f(x)$.
>
> Al conjunto de todos los polinomios en la indeterminada $x$ con coeficientes en $\mathbb{R}$ lo denotamos por $\mathbb{R}[x]$.

> [!Info]- **Notación.**
>
> Los términos de la forma $0x^{j}$ pueden omitirse, y $1x^{j}$ se puede escribir como $x^{j}$.
>
> **NOTA.** Se puede trabajar de forma más general con polinomios en $x$ con coeficientes en algún campo $K$ (por ejemplo $K = \mathbb{Q}$ o $K = \mathbb{C}$); el conjunto se denota $K[x]$. Como es habitual, denotaremos $K$ o $\mathbb{F}$ a un campo. En clase empezamos con $\mathbb{R}$, pero todo lo que sigue vale igual en $K[x]$, y a partir del [[Algoritmo de la Division de Polinomios]] trabajamos en $K[x]$.

> [!theorem] **Definiciones.**
>
> Sea $\mathbb{F}$ un campo y $f(x) \in  \mathbb{F}[x]$, con $f(x) = a_{0} + a_{1}x + a_{2}x^{2} + \dots + a_{n}x^{n}$.
> - Al símbolo $x$ se le llama la **incógnita** o **indeterminada**.
> - A las expresiones $a_{0},a_{1}x^{1},a_{2}x^{2},\dots,a_{n}x^{n}$ se les conoce como **términos** del polinomio.
> - Los $a_{i}$ son **coeficientes** del polinomio.
> - Al término $a_{i}x^{i}$ se le llama **el término de grado** $i$ y a $a_{0}$, **término independiente**.
> - A los polinomios de la forma $a_{0}$ se les llama **polinomios constantes**.
> - El polinomio con todos sus coeficientes iguales a $0$ es el **polinomio nulo**, que denotamos $\theta(x)$ (o simplemente $0$).

> [!example]- Ejemplo.
>
> 1. $f(x) = \pi + \frac{1}{4}x + 0x^{2} - 3x^{3} + 1x^{4} - 8x^{5} = \pi + \frac{1}{4}x - 3x^{3} + x^{4} - 8x^{5}$ es un polinomio en $x$ con coeficientes reales de grado $5$ (ver [[Grado de un Polinomio]]).
> 2. $g(x) = 7 + 0x + 0x^{2} + 0x^{3} = 7$ es un polinomio constante, de grado cero.
> 3. $h(x) = 0 + 0x + 0x^{2} = 0$ es el **polinomio nulo** (no definiremos su grado).

> [!Info]- **Notación.**
>
> Sea $f(x) \in  \mathbb{R}[x]$,
> $$
> \begin{align}
> & f(x) = a_{0} + a_{1}x + \dots + a_{n}x^{n} = \dots \\[0.5em]
> \dots &= \sum_{j=0}^{n} a_{j}x^{j} = \sum_{j=0}^{\infty} a_{j}x^{j} = \sum_{j\in \mathbb{N}} a_{j}x^{j}
> \end{align}
> $$
> en este caso $a_{j} = 0$ para toda $j > n$. La forma $\displaystyle \sum_{j=0}^{\infty} a_{j}x^{j}$ es útil cuando no importa a partir de qué punto comienza la cola de ceros, por ejemplo para escribir las [[Operaciones entre Polinomios]].

> [!theorem] **Definición.** (Igualdad)
>
> Sean $\displaystyle f(x) = \sum_{j \in \mathbb{N}} a_{j}x^{j}, g(x) = \sum_{j \in \mathbb{N}} b_{j}x^{j} \in \mathbb{R}[x]$. Decimos que $f(x)$ es **igual** a $g(x)$ si
> $$
> a_{j} = b_{j} \quad \forall j \in \mathbb{N}
> $$

> [!observation]+ **Observación.**
>
> Si $f(x) = g(x)$ entonces, o ambos son el polinomio nulo, o bien ambos son no nulos y $\operatorname{gr}(f(x)) = \operatorname{gr}(g(x))$.
>
> > [!proof]- **Proof.**
> >
> > Supongamos que $f(x) = g(x)$. Si $a_{j} = 0 \ \forall  j \in \mathbb{N}$, como $a_{j} = b_{j} \ \forall j \in \mathbb{N}$, entonces $b_{j} = 0 \ \forall j \in \mathbb{N}$, y así $f(x)$ y $g(x)$ son el polinomio nulo. Si $a_{j} \neq 0$ para alguna $j \in \mathbb{N}$ tenemos que
> > $$
> > \begin{align}
> > & \operatorname{gr}(f(x)) = \max \left\{j \in  \mathbb{N} \mid a_{j} \neq 0\right\} = \dots \\[0.5em]
> > \dots &= \max \left\{j\in \mathbb{N} \mid  b_{j} \neq 0\right\} \tag{$f(x)=g(x)$} \\[0.5em]
> > &= \operatorname{gr}(g(x)) \tag*{$\blacksquare$}
> > \end{align}
> > $$

%% Pendiente: comparar con la definición de polinomio como sucesión con cola de ceros (Avella–Campero) y con la de [[Espacio Vectorial de Polinomios con Coeficientes en un Campo]] %%

Siguiente: [[Grado de un Polinomio]]
