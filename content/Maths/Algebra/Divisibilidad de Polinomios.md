---
modified: 2026-12-18T16:25:30Z
title: "Divisibilidad de Polinomios"
publish: true
---
> [!theorem] **Definición.** (Divisibilidad)
>
> Sean $a(x), b(x) \in K[x]$. Decimos que $b(x)$ **divide a** $a(x)$ si
> $$
> a(x) = b(x)q(x), \quad q(x) \in  K[x]
> $$
> En dicho caso lo denotamos $b(x) \mid  a(x)$, en caso contrario $b(x) \nmid a(x)$.


> [!observation]+ **Observación.**
>
> Si $b(x)\mid a(x)$ y $a(x)$ es no nulo, entonces $b(x)$ también es no nulo y $\operatorname{gr}b(x) \leq  \operatorname{gr}a(x)$.
>
> > [!proof]- **Proof.**
> >
> > Si $b(x) \mid  a(x)$, entonces $a(x) = b(x)q(x), q(x) \in  K[x]$.
> > Si $b(x)$ fuera nulo $a(x)$ también, así que si $a(x)$ es no nulo, $b(x)$ también es no nulo, y $q(x)$ también. Además, por [[Grado de un Polinomio|el grado del producto]], $\operatorname{gr}a(x) = \operatorname{gr}b(x) + \operatorname{gr}q(x) \geq  \operatorname{gr}b(x)$.

**NOTA.** Puede ocurrir que en algún campo el polinomio tenga divisores que en otro no tenga, por ejemplo:
$$
x-i \mid  x^{2} + 1 \in \mathbb{C}[x]
$$
pues $x^{2}+1 = (x-i)(x+i)$, pero en $\mathbb{R}[x]$, $x^{2}+1$ no tiene divisores de grado uno (ver [[Polinomios Irreducibles]]).


> [!theorem] **Proposición.** (Propiedades de la divisibilidad)
>
> Sean $a(x),b(x),c(x) \in K[x]$ no nulos, $\lambda,\mu \in K\setminus \{ 0 \}$.
> 1. $b(x) \mid a(x) \implies  b(x) \mid a(x)c(x)$
> 2. $b(x) \mid a(x) \land  b(x) \mid c(x) \implies b(x) \mid a(x) +c(x)$
> 3. $c(x) \mid  b(x) \land  b(x) \mid  a(x) \implies  c(x) \mid  a(x)$
> 4. $\lambda \mid a(x) \quad \forall a(x) \in K[x]$
> 5. $b(x) \mid  a(x) \implies  \lambda b(x) \mid \mu a(x)$
> 6. $b(x) \mid  a(x) \land  \operatorname{gr}b(x) = \operatorname{gr}a(x) \implies  a(x) = \lambda b(x)$ para alguna $\lambda \in K\setminus \{ 0 \}$.
> 7. $b(x) \mid  a(x) \land  a(x) \mid  b(x) \implies  a(x) = \lambda b(x)$ para alguna $\lambda \in  K\setminus \{ 0 \}$.

> [!proof]- **Proof.**
>
> Sean $a(x),b(x),c(x) \in K[x]$ no nulos, $\lambda,\mu \in K\setminus \{ 0 \}$.
> 1. Si $a(x) = b(x)q(x)$, ent. $a(x)c(x) = b(x)[q(x)c(x)]$ con $q(x)c(x) \in K[x]$.
> 2. Si $a(x) = b(x)q_{1}(x)$ y $c(x) = b(x)q_{2}(x)$, ent. $a(x) + c(x) = b(x)[q_{1}(x) + q_{2}(x)]$.
> 3. Si $b(x) = c(x)q_{1}(x)$ y $a(x) = b(x)q_{2}(x)$, ent. $a(x) = c(x)[q_{1}(x)q_{2}(x)]$.
> 4. Como $K$ es un campo y $\lambda \neq 0$, existe $\lambda^{-1} \in K$ y $a(x) = \lambda[\lambda^{-1}a(x)]$ con $\lambda^{-1}a(x) \in K[x]$.
> 5. Si $a(x) = b(x)q(x)$, ent. $\mu a(x) = \lambda b(x) [\lambda^{-1}\mu q(x)]$.
> 6. Si $a(x) = b(x)q(x)$, $q(x)$ es no nulo (pues $a(x)$ no lo es) y por el grado del producto
> $$
> \operatorname{gr}a(x) = \operatorname{gr}b(x) + \operatorname{gr}q(x) = \operatorname{gr}a(x) + \operatorname{gr}q(x)
> $$
> así $\operatorname{gr}q(x) = 0$, i.e. $q(x) = \lambda$ con $\lambda \in K \setminus \{ 0 \}$, y $a(x) = \lambda b(x)$.
> 7. Por la Observación, $\operatorname{gr}b(x) \leq \operatorname{gr}a(x)$ y $\operatorname{gr}a(x) \leq \operatorname{gr}b(x)$, así $\operatorname{gr}a(x) = \operatorname{gr}b(x)$ y por 6. $a(x) = \lambda b(x)$.
> $$
> \tag*{$\blacksquare$}
> $$

> [!theorem] **Definición.** (Polinomios asociados)
>
> Sean $a(x), b(x) \in K[x]$. Decimos que $a(x)$ y $b(x)$ son **asociados** si $a(x) = \lambda b(x)$ para alguna $\lambda \in K \setminus \{ 0 \}$. Por 7., dos polinomios no nulos que se dividen mutuamente son asociados.

> [!example]- Ejemplo.
>
> $2x + 4$ y $x + 2$ son asociados en $\mathbb{R}[x]$, pues $2x + 4 = 2(x+2)$. Cada uno divide al otro: $x + 2 = \frac{1}{2}(2x+4)$.

Siguiente: [[Raices de un Polinomio]]
