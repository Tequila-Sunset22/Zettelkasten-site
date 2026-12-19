---
modified: 2026-12-18T16:24:18Z
title: "Operaciones entre Polinomios"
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
> [!theorem] **Definición.** (Suma y producto)
>
> Sean $\displaystyle f(x) = \sum_{j \in \mathbb{N}} a_{j}x^{j}, g(x) = \sum_{j\in \mathbb{N}} b_{j}x^{j} \in K[x]$.
> La **suma** de $f(x)$ con $g(x)$ es
> $$
> (f+g)(x) = f(x) + g(x) = \sum_{j \in \mathbb{N}} (a_{j} + b_{j})x^{j}
> $$
> El **producto** de $f(x)$ con $g(x)$ es
> $$
> (fg)(x) = f(x)g(x) = \sum_{j\in \mathbb{N}}d_{j}x^{j}
> $$
> donde $\displaystyle d_{j} = \sum_{k+t = j} a_{k}b_{t}$.

> [!example]- Ejemplo.
>
> $$
> \begin{align}
> & 1 + 2x^{2} - 5x^{4} + x^{5} + (2-x+x^{2})(x^{3}-x) = \dots \\[0.5em]
> \dots &= 1 + 2x^{2} - 5x^{4} + x^{5} + (-2x + x^{2} + x^{3} -x^{4} + x^{5}) \\[0.5em]
> &= 1 - 2x + 3x^{2} + x^{3} - 6x^{4} +2x^{5}
> \end{align}
> $$


> [!theorem] **Proposición.**
>
> Sean $f(x), g(x), h(x) \in K[x]$.
> 1. $\displaystyle [f(x) + g(x)] + h(x) = f(x) + [g(x) + h(x)]$
> 2. $f(x) + g(x) = g(x) + f(x)$
> 3. Existe $\theta(x) \in K[x]$ tal que
> $$
> f(x) + \theta(x) = \theta(x) + f(x) = f(x) \quad \forall f(x) \in  K[x]
> $$
> 4. Dado $f(x) \in K[x]$ existe $\tilde{f}(x) \in K[x]$ tal que
> $$
> f(x) + \tilde{f}(x) = \tilde{f}(x) + f(x) = \theta(x)
> $$
> 5. $[f(x)g(x)]h(x) = f(x)[g(x)h(x)]$
> 6. $f(x)g(x) = g(x)f(x)$
> 7. Existe $n(x) \in K[x]$ tal que
> $$
> n(x)f(x) = f(x)n(x) = f(x) \quad \forall f(x)\in K[x]
> $$
> 8. $f(x)[g(x)+h(x)] = f(x)g(x) + f(x)h(x)$
>
> Decimos entonces que $K[x]$ con esa suma y ese producto es un **anillo conmutativo con uno** (ver [[Anillo Conmutativo]]).


> [!proof]- **Proof.**
>
> Sean $\displaystyle f(x) = \sum_{j} a_{j}x^{j}$, $\displaystyle g(x) = \sum_{j} b_{j}x^{j}$, $\displaystyle h(x) = \sum_{j} c_{j}x^{j}$. Por la definición de igualdad, basta comparar coeficiente a coeficiente.
> 1. y 2. El coeficiente $j$ de cada lado es $(a_{j} + b_{j}) + c_{j} = a_{j} + (b_{j} + c_{j})$, y $a_{j} + b_{j} = b_{j} + a_{j}$, por asociatividad y conmutatividad en $K$.
> 3. $\theta(x) = \sum_{j} 0x^{j}$ (el polinomio nulo): $a_{j} + 0 = 0 + a_{j} = a_{j}$.
> 4. $\tilde{f}(x) = \sum_{j} (-a_{j})x^{j}$: $a_{j} + (-a_{j}) = 0$.
> 5. El coeficiente $j$ de $[f(x)g(x)]h(x)$ es
> $$
> \begin{align}
> \sum_{l+u = j} \left( \sum_{k+t = l} a_{k}b_{t} \right) c_{u} &= \sum_{k+t+u = j} a_{k}b_{t}c_{u} \tag{Dist. en $K$} \\[0.5em]
> &= \sum_{k+v = j} a_{k} \left( \sum_{t+u = v} b_{t}c_{u} \right)
> \end{align}
> $$
> que es el coeficiente $j$ de $f(x)[g(x)h(x)]$.
> 6. $\displaystyle \sum_{k+t=j} a_{k}b_{t} = \sum_{t+k=j} b_{t}a_{k}$, por conmutatividad en $K$.
> 7. $n(x) = 1$, i.e. $e_{0} = 1$ y $e_{t} = 0$ si $t \neq 0$: $\displaystyle \sum_{k+t=j} a_{k}e_{t} = a_{j}e_{0} = a_{j}$.
> 8. $\displaystyle \sum_{k+t=j} a_{k}(b_{t} + c_{t}) = \sum_{k+t=j} a_{k}b_{t} + \sum_{k+t=j}a_{k}c_{t}$, por distributividad en $K$.
> $$
> \tag*{$\blacksquare$}
> $$

> [!observation]+ **Observación.**
>
> 1. Los neutros aditivo y multiplicativo en $K[x]$ son únicos.
> 2. Dado $f(x) \in K[x]$ su inverso aditivo es único y se denota por $-f(x)$ (se obtiene multiplicando $f(x)$ por $-1$).
>
> > [!proof]- **Proof.**
> >
> > 1. Si $\theta(x)$ y $\theta'(x)$ son neutros aditivos, $\theta(x) = \theta(x) + \theta'(x) = \theta'(x)$. Igual con el neutro multiplicativo: $n(x) = n(x)n'(x) = n'(x)$.
> > 2. Si $\tilde{f}(x)$ y $\hat{f}(x)$ son inversos aditivos de $f(x)$,
> > $$
> > \tilde{f}(x) = \tilde{f}(x) + [f(x) + \hat{f}(x)] = [\tilde{f}(x) + f(x)] + \hat{f}(x) = \hat{f}(x)
> > $$
> > y $(-1)f(x) = \sum_{j}(-a_{j})x^{j}$ es un inverso aditivo de $f(x)$ (inciso 4).
> > $$
> > \tag*{$\blacksquare$}
> > $$

Siguiente: [[Polinomios como Dominio Entero]]
