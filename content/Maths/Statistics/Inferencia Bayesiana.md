---
modified: 2026-12-10T19:27:12Z
title: "Inferencia Bayesiana"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Estadística Bayesiana
 - Posterior
 - Prior
tags:
 - statistics
 - bayesian
cssclasses:
 - romana
---
En probabilidad conocemos la distribución y calculamos probabilidades de los datos. En estadística el problema va al revés: **vimos** los datos $y_{1}, \dots, y_{n}$ y lo que no conocemos es la distribución, o al menos un parámetro $\theta$ de ella (la proba. de éxito de una moneda, la media de una población). La estadística clásica (frecuentista) trata a $\theta$ como una constante fija y desconocida, y por eso no habla de "la probabilidad de que $\theta$ esté en tal intervalo". La estadística bayesiana toma otra decisión: nuestra **incertidumbre** sobre $\theta$ también se describe con probabilidad, así que $\theta$ se trata como una v.a. Con eso, aprender de los datos es solo condicionar, y la herramienta es el [[Teorema de Bayes]].<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup> <sup><a href="#user-content-fn-inline-3" id="user-content-fnref-inline-3" data-footnote-ref class="internal">3</a></sup>

> Lo que creíamos antes, corregido por lo que vimos: la posterior es proporcional a la verosimilitud por la prior.

### El modelo bayesiano

Un modelo bayesiano tiene dos ingredientes: qué tan creíble es cada valor de $\theta$ **antes** de ver datos, y cómo se generarían los datos **si** conociéramos $\theta$.

> [!theorem] **Definición.** (Modelo bayesiano)
>
> Sea $\Theta$ el conjunto de valores posibles del parámetro (**espacio parametral**). Un **modelo bayesiano** para los datos $y = (y_{1}, \dots, y_{n})$ consiste en:
> 1. Una **distribución a priori** (o **prior**) $p(\theta)$ sobre $\Theta$.
> 2. Un **modelo muestral** $p(y \mid \theta)$: la distribución de los datos dado el valor del parámetro.
>
> Juntos dan la distribución conjunta $p(\theta, y) = p(\theta)\,p(y \mid \theta)$. Lo más común es que, dado $\theta$, los datos sean indep. e idénticamente distribuidos:
> $$
> p(y_{1}, \dots, y_{n} \mid \theta) = \prod_{i=1}^{n} p(y_{i} \mid \theta)
> $$
> Vista como función de $\theta$ con los datos fijos, $\mathcal{L}(\theta) = p(y \mid \theta)$ se llama **verosimilitud**.

> [!Info]- **Nota!** (Otras notaciones)
>
> Aquí $p(\cdot)$ es una notación genérica, como en Hoff y en Gelman: $p(\theta)$, $p(y \mid \theta)$ y $p(\theta \mid y)$ son **tres funciones distintas**, y cuál es cuál lo dicen sus argumentos. Sirve igual para densidades y para funciones de masa. Wasserman escribe $f(\theta)$, $f(x \mid \theta)$ y $\mathcal{L}_{n}(\theta) = \prod_{i} f(x_{i} \mid \theta)$, y usa $\Theta$ mayúscula para el parámetro visto como v.a.

> [!observation]+ **Observación.**
>
> 1. La verosimilitud **no** es una densidad en $\theta$: no tiene por qué integrar $1$ sobre $\Theta$. Es la densidad de los datos, leída como función del parámetro.
> 2. "Dado $\theta$, los $y_{i}$ son indep." **no** dice que los $y_{i}$ sean indep. Sin conocer $\theta$, ver $y_{1}$ nos dice algo de $\theta$, y eso nos dice algo de $y_{2}$. Esta diferencia es el corazón de la [[Intercambiabilidad]].

### La posterior

Una vez que vemos los datos, lo que creemos sobre $\theta$ es la distribución condicional de $\theta$ dados los datos.

> [!theorem] **Teorema.** (Regla de Bayes para densidades)
>
> En un modelo bayesiano, la **distribución a posteriori** (o **posterior**) de $\theta$ dados los datos $y$ es
> $$
> p(\theta \mid y) = \frac{p(y \mid \theta)\,p(\theta)}{p(y)}, \qquad p(y) = \int_{\Theta} p(y \mid \tilde{\theta})\,p(\tilde{\theta})\,d\tilde{\theta}
> $$
> (con suma en lugar de integral si $\Theta$ es discreto). Como $p(y)$ no depende de $\theta$,
> $$
> \boxed{p(\theta \mid y) \propto p(y \mid \theta)\,p(\theta) = \mathcal{L}(\theta)\,p(\theta)}
> $$

> [!proof]- **Proof.**
>
> Si $\theta$ y $y$ son discretos, los eventos $\{ \theta = \theta_{j} \}$ forman una partición de $\Omega$ y la fórmula es exactamente el [[Teorema de Bayes]] con $A = \{ Y = y \}$ y $B_{j} = \{ \theta = \theta_{j} \}$:
> $$
> P(\theta = \theta_{j} \mid Y = y) = \frac{P(Y = y \mid \theta = \theta_{j})\,P(\theta = \theta_{j})}{\sum_{k} P(Y = y \mid \theta = \theta_{k})\,P(\theta = \theta_{k})}
> $$
> En el caso con densidades, la densidad condicional se define como $p(\theta \mid y) = \frac{p(\theta, y)}{p(y)}$ (cuando $p(y) > 0$), y la densidad marginal de $y$ es $p(y) = \int p(\theta, y)\,d\theta$. Sustituyendo $p(\theta, y) = p(\theta)\,p(y \mid \theta)$ en las dos queda la fórmula. $\blacksquare$
>
> %% Pendiente: enlazar a la nota de densidades condicionales cuando exista. %%

> [!observation]+ **Observación.** (El truco de la proporcionalidad)
>
> 1. $p(y)$ es solo la constante que hace que la posterior integre $1$. En la práctica casi nunca se calcula: se escribe $\mathcal{L}(\theta)\,p(\theta)$, se tiran todos los factores que no dependen de $\theta$ y se **reconoce** el núcleo de una distribución conocida. Si $p(\theta \mid y) \propto \theta^{a-1}(1-\theta)^{b-1}$ en $(0,1)$, ent. es una $\operatorname{Beta}(a,b)$, sin integrar nada.
> 2. A $p(y)$ se le llama **distribución predictiva a priori** (o marginal de los datos): cómo esperábamos que se vieran los datos antes de verlos.
> 3. La regla de Bayes no dice qué hay que creer; dice **cómo cambia** lo que creemos al ver datos. La prior sigue siendo una elección del modelo.

### Una moneda con proba. desconocida

El caso más simple, y el que vamos a usar como modelo mental en todo el curso: lanzamos una moneda cuya proba. de águila $\theta$ no conocemos.

> [!tip|idea]- **Idea Intuitiva.**
>
> Con prior $\operatorname{Beta}(a,b)$, $a$ y $b$ funcionan como éxitos y fracasos "imaginarios" vistos antes de empezar. Observar $s$ éxitos y $n - s$ fracasos solo los suma: $a \to a + s$, $b \to b + n - s$.

> [!theorem] **Proposición.** (Beta–Bernoulli)
>
> Sean $y_{1}, \dots, y_{n} \mid \theta$ indep. con $\sim \operatorname{Ber}(\theta)$ y $\theta \sim$ $\operatorname{Beta}(a,b)$. Sea $s = \sum_{i=1}^{n} y_{i}$ el número de éxitos. Ent.
> $$
> \theta \mid y_{1}, \dots, y_{n} \sim \operatorname{Beta}(a + s,\ b + n - s)
> $$

> [!proof]- **Proof.**
>
> Para $\theta \in (0,1)$, por el Teorema,
> $$
> \begin{align}
> p(\theta \mid y) &\propto \prod_{i=1}^{n} \theta^{y_{i}}(1-\theta)^{1-y_{i}} \cdot \frac{1}{B(a,b)}\theta^{a-1}(1-\theta)^{b-1} \\[0.5em]
> &\propto \theta^{s}(1-\theta)^{n-s} \cdot \theta^{a-1}(1-\theta)^{b-1} \tag{tiramos $\tfrac{1}{B(a,b)}$} \\[0.5em]
> &= \theta^{(a+s)-1}(1-\theta)^{(b+n-s)-1}
> \end{align}
> $$
> que es el núcleo de la densidad $\operatorname{Beta}(a+s, b+n-s)$. Como la posterior y esa densidad integran $1$ y son proporcionales, son iguales. $\blacksquare$

Que la posterior sea de la **misma familia** que la prior es una propiedad que tiene nombre:

> [!theorem] **Definición.** (Prior conjugada)
>
> Una familia $\mathcal{P}$ de distribuciones sobre $\Theta$ es **conjugada** para el modelo muestral $p(y \mid \theta)$ si
> $$
> p(\theta) \in \mathcal{P} \implies p(\theta \mid y) \in \mathcal{P}
> $$
> para cualesquiera datos $y$.

Así, la familia beta es conjugada para el modelo Bernoulli (y para el binomial, que da la misma verosimilitud salvo una constante). Las conjugadas hacen que la posterior se calcule a mano, pero no siempre representan bien lo que sabemos; en modelos grandes la posterior se aproxima por simulación (Gibbs, variacional), que es lo que hace `pyrichlet`.

> [!example]- **Ejemplo 1.** (Tasa de infección)
>
> Queremos la fracción $\theta$ de infectados en una ciudad. Estudios en ciudades parecidas dan tasas entre $0.05$ y $0.20$, con promedio cerca de $0.10$; tomamos $\theta \sim \operatorname{Beta}(2,20)$, que tiene
> $$
> \operatorname{E}(\theta) = \frac{2}{22} \approx 0.091, \qquad P(\theta < 0.10) \approx 0.64, \qquad P(0.05 < \theta < 0.20) \approx 0.66
> $$
> Revisamos a $n = 20$ personas y **ninguna** está infectada ($s = 0$). Por la Proposición, $\theta \mid y \sim \operatorname{Beta}(2, 40)$, y
> $$
> \operatorname{E}(\theta \mid y) = \frac{2}{42} \approx 0.048, \qquad P(\theta < 0.10 \mid y) \approx 0.93
> $$
> La posterior se movió a la izquierda (los datos apuntan a una tasa baja) y se concentró (sabemos más). Nótese que la estimación clásica $\frac{s}{n} = 0$ diría que no hay infección en la ciudad, que no es creíble con solo $20$ personas: la prior evita esa conclusión.

> [!example]- **Ejemplo 2.** (Regla de sucesión de Laplace)
>
> Con prior uniforme, $\operatorname{Beta}(1,1)$, la posterior es $\operatorname{Beta}(s+1, n-s+1)$ y su media es
> $$
> \operatorname{E}(\theta \mid y) = \frac{s+1}{n+2}
> $$
> Si en $10$ lanzamientos salieron $10$ águilas, la estimación clásica dice $\theta = 1$ (la moneda **nunca** cae sol), mientras que la media posterior es $\frac{11}{12} \approx 0.917$.

### Resumir la posterior

La posterior es la respuesta completa, pero a veces se pide un número o un intervalo. Los resúmenes usuales son:
- la **media posterior** $\operatorname{E}(\theta \mid y)$;
- la **moda posterior** (el estimador **MAP**, *maximum a posteriori*): el valor más creíble;
- un **intervalo de credibilidad** $(c, d)$ al $1 - \alpha$, con $P(c < \theta < d \mid y) = 1 - \alpha$; el usual deja $\frac{\alpha}{2}$ de proba. posterior en cada cola ([[Cuantiles]] de la posterior).

A diferencia de un intervalo de confianza clásico, aquí sí vale decir "dados los datos, $\theta$ está en $(c, d)$ con proba. $0.95$".

> [!theorem] **Proposición.** (La media posterior es un promedio ponderado)
>
> En el modelo Beta–Bernoulli, sea $\bar{y} = \frac{s}{n}$. Ent.
> $$
> \operatorname{E}(\theta \mid y) = \frac{a+s}{a+b+n} = \frac{a+b}{a+b+n}\cdot\underbrace{\frac{a}{a+b}}_{\text{media prior}} + \frac{n}{a+b+n}\cdot\underbrace{\bar{y}}_{\text{datos}}
> $$

> [!proof]- **Proof.**
>
> La primera igualdad es la media de una $\operatorname{Beta}(a+s, b+n-s)$ (Propiedades de la [[Distribucion Beta]]). Para la segunda, $\frac{a+b}{a+b+n}\cdot\frac{a}{a+b} = \frac{a}{a+b+n}$ y $\frac{n}{a+b+n}\cdot\frac{s}{n} = \frac{s}{a+b+n}$; sumando sale $\frac{a+s}{a+b+n}$. $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. Los pesos dicen cuánto pesa cada fuente: la prior vale como $a + b$ observaciones ("tamaño de muestra a priori") y los datos como $n$. Si $n \gg a + b$, ent. $\operatorname{E}(\theta \mid y) \approx \bar{y}$: con muchos datos, la prior casi no importa.
> 2. Esto pasa en general: bajo condiciones de regularidad, para $n$ grande la posterior es aproximadamente normal y está centrada en el estimador clásico (máxima verosimilitud), y los intervalos de credibilidad se parecen a los de confianza (Wasserman, Teo. 11.5, sin prueba).
> 3. Con $n$ chico la prior sí importa. Por eso se recomienda un **análisis de sensibilidad**: repetir el análisis con varias priors razonables y ver si la conclusión cambia. En `pyrichlet` esto será variar el parámetro $\alpha$.

### Predecir la siguiente observación

Lo que más nos va a importar en el curso no es $\theta$ sino los datos **futuros**: la densidad que estimamos es la distribución de una observación nueva.

> [!theorem] **Proposición.** (Distribución predictiva posterior)
>
> Sea $\tilde{y}$ una observación nueva tal que, dado $\theta$, $\tilde{y}$ es indep. de $y$ y tiene distribución $p(\tilde{y} \mid \theta)$. Ent.
> $$
> p(\tilde{y} \mid y) = \int_{\Theta} p(\tilde{y} \mid \theta)\,p(\theta \mid y)\,d\theta
> $$
> i.e. la predicción es el promedio de las predicciones de cada $\theta$, ponderadas por la posterior.

> [!proof]- **Proof.**
>
> $$
> \begin{align}
> p(\tilde{y} \mid y) &= \int_{\Theta} p(\tilde{y}, \theta \mid y)\,d\theta \tag{marginal} \\[0.5em]
> &= \int_{\Theta} p(\tilde{y} \mid \theta, y)\,p(\theta \mid y)\,d\theta \tag{regla de la mult.} \\[0.5em]
> &= \int_{\Theta} p(\tilde{y} \mid \theta)\,p(\theta \mid y)\,d\theta \tag{indep. dado $\theta$}
> \end{align}
> $$
> $$
> \tag*{$\blacksquare$}
> $$

> [!example]- **Ejemplo 3.** (La siguiente moneda)
>
> En el modelo Beta–Bernoulli,
> $$
> P(\tilde{y} = 1 \mid y) = \int_{0}^{1} \theta \, p(\theta \mid y)\,d\theta = \operatorname{E}(\theta \mid y) = \frac{a + s}{a + b + n}
> $$
> La proba. de que la siguiente sea águila es la proporción de águilas vistas, contando las $a$ y $b$ imaginarias de la prior.

> [!observation]+ **Observación.**
>
> 1. La predictiva no depende de nada desconocido (integramos $\theta$ fuera): se puede usar para predecir.
> 2. $\tilde{y}$ **no** es indep. de los datos: entre más águilas vemos, más probable es la siguiente. Eso es aprender. La regla "la siguiente se parece a lo que ya vimos" va a reaparecer como el proceso del restaurante chino, que es la predictiva de un proceso de Dirichlet.

> [!Info]- **Nota!** (Frecuentista vs. bayesiano)
>
> Para el frecuentista, la probabilidad es una frecuencia límite y los parámetros son constantes: no tiene sentido $P(\theta \in A)$. Para el bayesiano, la probabilidad describe un grado de creencia, así que se puede poner una distribución sobre $\theta$ y toda la inferencia sale de la posterior. La crítica usual es que la prior es subjetiva; la respuesta usual es la Observación de arriba (con muchos datos la prior importa poco) más el análisis de sensibilidad. En el curso, la razón práctica para ser bayesianos es otra: queremos **incertidumbre** sobre la densidad y sobre el número de grupos, no una sola respuesta.

---
Se usa en: [[Escuela AME]] (`pyrichlet` es inferencia bayesiana de principio a fin: la densidad estimada es una predictiva posterior, y variar $\alpha$ es un análisis de sensibilidad).

Siguiente: [[Intercambiabilidad]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Peter D. Hoff, *A First Course in Bayesian Statistical Methods*, cap. 1, §1.1–1.2 (pp. 1–5), y cap. 3, §3.1 (pp. 31–42). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Larry Wasserman, *All of Statistics*, cap. 11, §11.1–11.5 (pp. 175–181). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-3">

Andrew Gelman et al., *Bayesian Data Analysis* (3a ed.), cap. 1, §1.3 (pp. 6–8), y cap. 2, §2.1–2.4 (pp. 29–38). <a href="#user-content-fnref-inline-3" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
