---
modified: 2026-12-10T19:27:12Z
title: "Mezclas Gaussianas Bayesianas"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - Mezcla Gaussiana Bayesiana
 - Bayesian Gaussian Mixture
tags:
 - statistics
 - bayesian
cssclasses:
 - romana
---
El [[Algoritmo EM]] deja tres huecos: la verosimilitud de una mezcla no es acotada (una componente puede colapsar sobre un dato), $K$ queda fijo, y al final hay **un** conjunto de parámetros y **una** partición sin ninguna medida de incertidumbre. La versión bayesiana pone priors sobre los pesos y sobre los parámetros de cada componente, y la respuesta deja de ser un punto: es una posterior. De ella salen la densidad con bandas de credibilidad, la proba. de cada número de grupos y las probas. de co-agrupamiento. Esta nota arma el modelo con $K$ finito; los modelos de `pyrichlet` solo cambian la prior de los pesos.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup> <sup><a href="#user-content-fn-inline-3" id="user-content-fnref-inline-3" data-footnote-ref class="internal">3</a></sup>

> Los pesos y las campanas también son desconocidos: también llevan prior.

> [!theorem] **Definición.** (Mezcla gaussiana bayesiana)
>
> Sea $K \in \mathbb{N}^{+}$. El modelo es
> $$
> \begin{align}
> w &\sim \operatorname{Dir}(\alpha, \dots, \alpha) \\[0.5em]
> \theta_{1}, \dots, \theta_{K} &\overset{\text{iid}}{\sim} G, \qquad \theta_{j} = (\mu_{j}, \sigma_{j}^{2}) \\[0.5em]
> d_{1}, \dots, d_{n} \mid w &\overset{\text{iid}}{\sim} \operatorname{Cat}(w), \qquad P(d_{i} = j \mid w) = w_{j} \\[0.5em]
> y_{i} \mid d_{i}, \theta &\sim \operatorname{N}(\mu_{d_{i}}, \sigma_{d_{i}}^{2}) \quad \text{indep.}
> \end{align}
> $$
> con $w$ indep. de $\theta$. A $G$ se le llama **medida base**; lo usual es la Normal–gamma inversa de abajo (en $\mathbb{R}^{d}$, la Normal–Wishart inversa).

> [!observation]+ **Observación.**
>
> 1. Dados $w$ y $\theta$, es la mezcla de siempre: por la representación con asignaciones de [[Mezclas Gaussianas]], $y_{i} \mid w, \theta$ tiene densidad $\sum_{j} w_{j}\,\varphi(\cdot \mid \mu_{j}, \sigma_{j}^{2})$.
> 2. La medida de mezcla $P = \sum_{j} w_{j}\,\delta_{\theta_{j}}$ es ahora una [[Medida de Probabilidad Aleatoria]] discreta con $K$ átomos. Cambiar $\operatorname{Dir}(\alpha, \dots, \alpha)$ por pesos stick-breaking da las mezclas infinitas ([[Proceso de Dirichlet]] y compañía).

### Las dos priors conjugadas

Cada pieza del modelo tiene una prior conjugada: si conociéramos las asignaciones, la posterior de los pesos y la de cada componente se calcularían con una fórmula.

> [!theorem] **Definición.** (Distribución de Dirichlet)
>
> Un vector $w = (w_{1}, \dots, w_{K})$ tiene **distribución de Dirichlet** $\operatorname{Dir}(\alpha_{1}, \dots, \alpha_{K})$, con $\alpha_{j} > 0$, si vive en el simplejo $\{ w_{j} \geq 0,\ \sum_{j} w_{j} = 1 \}$ con densidad (respecto a $w_{1}, \dots, w_{K-1}$)
> $$
> p(w) = \frac{\Gamma(\alpha_{1} + \dots + \alpha_{K})}{\Gamma(\alpha_{1})\cdots\Gamma(\alpha_{K})}\prod_{j=1}^{K} w_{j}^{\alpha_{j} - 1}
> $$
> Con $K = 2$ es la [[Distribucion Beta]]: $w_{1} \sim \operatorname{Beta}(\alpha_{1}, \alpha_{2})$. Su media es $\operatorname{E}(w_{j}) = \frac{\alpha_{j}}{\alpha_{1} + \dots + \alpha_{K}}$ (ver [[Distribucion Dirichlet]]).

> [!theorem] **Proposición.** (Dirichlet–categórica)
>
> Si $w \sim \operatorname{Dir}(\alpha_{1}, \dots, \alpha_{K})$ y, dado $w$, $d_{1}, \dots, d_{n}$ son indep. $\operatorname{Cat}(w)$, ent. con $n_{j} = \#\{ i : d_{i} = j \}$,
> $$
> w \mid d_{1}, \dots, d_{n} \sim \operatorname{Dir}(\alpha_{1} + n_{1}, \dots, \alpha_{K} + n_{K})
> $$

> [!proof]- **Proof.**
>
> Por indep., $P(d_{1}, \dots, d_{n} \mid w) = \prod_{i} w_{d_{i}} = \prod_{j} w_{j}^{n_{j}}$. Por la regla de Bayes (ver [[Inferencia Bayesiana]]),
> $$
> p(w \mid d) \propto \prod_{j} w_{j}^{n_{j}} \cdot \prod_{j} w_{j}^{\alpha_{j} - 1} = \prod_{j} w_{j}^{\alpha_{j} + n_{j} - 1}
> $$
> que es el núcleo de $\operatorname{Dir}(\alpha_{1} + n_{1}, \dots, \alpha_{K} + n_{K})$. Como las dos son densidades, la constante es la misma. $\blacksquare$

Es la [[Inferencia Bayesiana|Beta–Bernoulli]] con $K$ categorías en lugar de dos: los $\alpha_{j}$ son conteos previos.

> [!theorem] **Definición.** (Normal–gamma inversa)
>
> El par $(\mu, \sigma^{2})$ tiene distribución **Normal–gamma inversa** $\operatorname{NGI}(m, \kappa, a, b)$ si
> $$
> \sigma^{2} \sim \operatorname{GamInv}(a, b), \qquad \mu \mid \sigma^{2} \sim \operatorname{N}\Big( m, \frac{\sigma^{2}}{\kappa} \Big)
> $$
> donde $\sigma^{2} \sim \operatorname{GamInv}(a, b)$ quiere decir $\frac{1}{\sigma^{2}} \sim \operatorname{Gamma}(a, b)$ (forma $a$, tasa $b$), i.e. $p(\sigma^{2}) \propto (\sigma^{2})^{-(a+1)}e^{-b/\sigma^{2}}$ (ver [[Distribucion Gamma]]).
>
> $m$ es la media a priori de $\mu$, $\kappa$ cuántos datos "vale" esa creencia, y $a$, $b$ controlan la escala típica de $\sigma^{2}$.

> [!theorem] **Proposición.** (Normal–gamma inversa es conjugada)
>
> Si $(\mu, \sigma^{2}) \sim \operatorname{NGI}(m, \kappa, a, b)$ y, dado $(\mu, \sigma^{2})$, $y_{1}, \dots, y_{n}$ son indep. $\operatorname{N}(\mu, \sigma^{2})$, ent. con $\bar{y}$ la media y $s^{2} = \frac{1}{n-1}\sum_{i}(y_{i} - \bar{y})^{2}$,
> $$
> (\mu, \sigma^{2}) \mid y_{1}, \dots, y_{n} \sim \operatorname{NGI}(m_{n}, \kappa_{n}, a_{n}, b_{n})
> $$
> donde
> $$
> \begin{gather}
> \kappa_{n} = \kappa + n, \qquad m_{n} = \frac{\kappa\,m + n\,\bar{y}}{\kappa + n}, \qquad a_{n} = a + \frac{n}{2} \\[0.5em]
> b_{n} = b + \frac{1}{2}\left( (n-1)s^{2} + \frac{\kappa\,n}{\kappa + n}(\bar{y} - m)^{2} \right)
> \end{gather}
> $$

> [!proof]- **Proof.**
>
> **Borrador.** Multiplicamos prior por verosimilitud y juntamos los dos cuadrados en $\mu$ en uno solo; lo que sobra va a $b_{n}$.
>
> **Proof.** Como $\sum_{i}(y_{i} - \mu)^{2} = (n-1)s^{2} + n(\bar{y} - \mu)^{2}$, la verosimilitud es $\propto (\sigma^{2})^{-n/2}\exp\left( -\frac{(n-1)s^{2} + n(\bar{y} - \mu)^{2}}{2\sigma^{2}} \right)$, y la prior es
> $$
> p(\mu, \sigma^{2}) \propto (\sigma^{2})^{-1/2}\exp\left( -\frac{\kappa(\mu - m)^{2}}{2\sigma^{2}} \right) \cdot (\sigma^{2})^{-(a+1)}e^{-b/\sigma^{2}}
> $$
> Desarrollando y completando el cuadrado en $\mu$ (fácil de verificar expandiendo los dos lados),
> $$
> \kappa(\mu - m)^{2} + n(\bar{y} - \mu)^{2} = \kappa_{n}(\mu - m_{n})^{2} + \frac{\kappa\,n}{\kappa + n}(\bar{y} - m)^{2}
> $$
> Ent. la posterior es
> $$
> p(\mu, \sigma^{2} \mid y) \propto \underbrace{(\sigma^{2})^{-1/2}\exp\left( -\frac{\kappa_{n}(\mu - m_{n})^{2}}{2\sigma^{2}} \right)}_{\mu \mid \sigma^{2} \sim \operatorname{N}(m_{n},\, \sigma^{2}/\kappa_{n})} \cdot \underbrace{(\sigma^{2})^{-(a + n/2 + 1)}e^{-b_{n}/\sigma^{2}}}_{\sigma^{2} \sim \operatorname{GamInv}(a_{n},\, b_{n})}
> $$
> $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. $m_{n}$ es un promedio ponderado de la media a priori y la media de los datos, con pesos $\kappa$ y $n$: igual que la media posterior de la Beta–Bernoulli.
> 2. En $\mathbb{R}^{d}$, la **Normal–Wishart inversa** hace lo mismo con una matriz: $\Sigma \sim \operatorname{WishInv}_{\nu}(\Lambda)$ y $\mu \mid \Sigma \sim \operatorname{N}(m, \Sigma/\kappa)$ (Gelman §3.6, Hoff §7.3). Es la $G$ de las diapositivas y de `pyrichlet`. Bishop usa la Normal–Wishart sobre la matriz de **precisión** $\Lambda = \Sigma^{-1}$, que es lo mismo escrito al revés.
> 3. (Verifiqué la Proposición numéricamente: la log-posterior y la log-densidad $\operatorname{NGI}$ actualizada difieren en una constante.)

### La posterior por pedazos

Con asignaciones desconocidas la posterior completa ya no es conjugada, pero sus **condicionales** sí lo son. Eso es todo lo que necesita el [[Muestreo de Gibbs]].

> [!theorem] **Proposición.** (Condicionales completas)
>
> En el modelo de la Definición, con $G = \operatorname{NGI}(m, \kappa, a, b)$:
> 1. $w \mid d, \theta, y \sim \operatorname{Dir}(\alpha + n_{1}, \dots, \alpha + n_{K})$, con $n_{j} = \#\{ i : d_{i} = j \}$.
> 2. $\theta_{j} \mid d, w, y \sim \operatorname{NGI}$ actualizada con los datos $\{ y_{i} : d_{i} = j \}$ (y $= G$ si el grupo está vacío), indep. entre $j$.
> 3. $d_{1}, \dots, d_{n} \mid w, \theta, y$ son indep. con
> $$
> P(d_{i} = j \mid w, \theta, y) = \frac{w_{j}\,\varphi(y_{i} \mid \mu_{j}, \sigma_{j}^{2})}{\sum_{l} w_{l}\,\varphi(y_{i} \mid \mu_{l}, \sigma_{l}^{2})}
> $$
> i.e. las [[Mezclas Gaussianas|responsabilidades]].

> [!proof]- **Proof.**
>
> La densidad conjunta del modelo es
> $$
> p(w, \theta, d, y) = p(w)\prod_{j} G(\theta_{j}) \cdot \prod_{i} w_{d_{i}}\,\varphi(y_{i} \mid \mu_{d_{i}}, \sigma_{d_{i}}^{2})
> $$
> Cada condicional es proporcional a esta conjunta vista como función de la variable que se condiciona.
> 1. Como función de $w$ quedan $p(w)\prod_{i} w_{d_{i}}$: es la Proposición Dirichlet–categórica.
> 2. Como función de $\theta_{j}$ quedan $G(\theta_{j})\prod_{i:\, d_{i} = j}\varphi(y_{i} \mid \mu_{j}, \sigma_{j}^{2})$: es la Proposición NGI con los datos del grupo $j$. Los factores de distintos $j$ no se mezclan, de ahí la indep.
> 3. Como función de $d$ queda $\prod_{i} w_{d_{i}}\,\varphi(y_{i} \mid \mu_{d_{i}}, \sigma_{d_{i}}^{2})$, un producto de un factor por cada $i$: indep., y normalizando cada factor sobre $j$ salen las responsabilidades. $\blacksquare$

> [!observation]+ **Observación.** (EM con distribuciones)
>
> Compárese con el [[Algoritmo EM]]: allá el paso E calcula responsabilidades y el paso M **maximiza**; aquí se **sortean** las asignaciones con las responsabilidades y luego se sortean pesos y componentes de sus posteriores conjugadas. La [[Inferencia Variacional]] es el punto medio: en lugar de sortear, actualiza **distribuciones** con fórmulas parecidas.

### Lo que arregla la prior

> [!theorem] **Proposición.** (La prior evita el colapso)
>
> Con $\sigma_{1}^{2} \sim \operatorname{GamInv}(a, b)$, $b > 0$, la densidad posterior no explota cuando una componente colapsa sobre un dato: si $\mu_{1} = y_{1}$ y $\sigma_{1} \to 0$ con lo demás fijo, la densidad posterior tiende a $0$.

> [!proof]- **Proof.**
>
> En [[Algoritmo EM]] vimos que la verosimilitud crece a lo más como $\frac{C}{\sigma_{1}}$ por cada dato que coincide con $\mu_{1}$; con $n$ datos, a lo más como $\frac{C}{\sigma_{1}^{n}}$ (cada factor es $\leq \frac{w_{1}}{\sqrt{2\pi}\sigma_{1}} + c$). La prior de $\sigma_{1}^{2}$ aporta $(\sigma_{1}^{2})^{-(a+1)}e^{-b/\sigma_{1}^{2}}$, y la de $\mu_{1}$ un factor $\sigma_{1}^{-1}$ por su varianza $\sigma_{1}^{2}/\kappa$. Con $t = \frac{1}{\sigma_{1}^{2}} \to \infty$, todo junto es $\leq C\,t^{\,n/2 + a + 3/2}\,e^{-bt} \to 0$, porque la exponencial le gana a cualquier potencia. $\blacksquare$

> [!observation]+ **Observación.**
>
> 1. **Etiquetas.** Si la prior es simétrica en las componentes (como aquí), la posterior también lo es, y la posterior marginal de $\mu_{1}$ es la misma que la de $\mu_{2}$: hay que resumir con cantidades que no dependan de las etiquetas (ver [[Componentes de una Mezcla vs. Grupos Reales]]).
> 2. **Componentes vacías.** Con $K$ grande y $\alpha$ chico, la prior $\operatorname{Dir}(\alpha, \dots, \alpha)$ empuja casi toda la masa a pocas componentes y deja las demás vacías. Así se usa una mezcla finita cuando $K$ es desconocido pero acotado (`DirichletDistributionMixture` en `pyrichlet`).
> 3. **El número de grupos** se vuelve aleatorio: $K_{n} = \#\{ j : n_{j} > 0 \}$, y la posterior da su distribución.

> [!Info]- **Nota!** (Otras notaciones)
>
> Gelman parametriza la prior de $\sigma^{2}$ como $\operatorname{Inv-}\chi^{2}(\nu_{0}, \sigma_{0}^{2})$; es la $\operatorname{GamInv}(a, b)$ de aquí con $a = \frac{\nu_{0}}{2}$ y $b = \frac{\nu_{0}\sigma_{0}^{2}}{2}$, y escribe $\mu_{0}, \kappa_{0}$ para $m, \kappa$. Bishop escribe $\boldsymbol{\pi}$ para los pesos, $\alpha_{0}$ para el parámetro de la Dirichlet y usa la precisión $\boldsymbol{\Lambda}$; Hoff escribe $\Sigma \sim \text{inverse-Wishart}(\nu_{0}, S_{0}^{-1})$.

---
Se usa en: [[Escuela AME]] (el modelo de todas las mezclas de `pyrichlet`: la medida base es la Normal–Wishart inversa y lo único que cambia entre modelos es la prior de $w$).

Siguiente: [[Inferencia Variacional]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Andrew Gelman et al., *Bayesian Data Analysis* (3a ed.), cap. 3, §3.3 y §3.6 (pp. 67–69, 72–73), y cap. 22, §22.1 (pp. 519–524). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Peter D. Hoff, *A First Course in Bayesian Statistical Methods*, cap. 5, §5.3 (pp. 73–77), y cap. 7, §7.3 (pp. 109–112). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-3">

Christopher M. Bishop, *Pattern Recognition and Machine Learning*, §2.2.1 (pp. 76–78) y §10.2 (pp. 474–486). <a href="#user-content-fnref-inline-3" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
