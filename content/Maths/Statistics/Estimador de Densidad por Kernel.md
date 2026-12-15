---
modified: 2026-12-10T19:27:12Z
title: "Estimador de Densidad por Kernel"
publish: true
type: zettel
date: "2026-12-10"
status: seed
aliases:
 - KDE
 - Kernel Density Estimation
 - Estimador de Parzen
tags:
 - statistics
cssclasses:
 - romana
---
La [[Distribucion Empirica|distribución empírica]] le da probabilidad $\frac{1}{n}$ a cada dato y $0$ a todo lo demás, así que no tiene densidad y no puede predecir un valor nuevo. Si creemos que los datos vienen de una distribución **con densidad** $f$, tiene sentido que cerca de cada dato también haya probabilidad. El arreglo es suavizar: cambiar cada masa puntual $\delta_{y_{i}}$ por un montoncito de área $\frac{1}{n}$ centrado en $y_{i}$. El ancho de ese montoncito es la decisión más importante del método.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> <sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup>

> Cada dato reparte su $\frac{1}{n}$ de probabilidad en un montoncito de ancho $h$ a su alrededor.

> [!tip|idea]- **Idea Intuitiva.**
>
> La densidad en $x$ es la proba. de una ventanita alrededor de $x$ entre su ancho. Con $n$ datos, la proba. de la ventana $[x - h, x + h]$ se estima con la fracción de datos que caen en ella, así que
> $$
> f(x) \approx \frac{P\big(Y \in [x-h, x+h]\big)}{2h} \approx \frac{\#\{ i \mid \lvert x - y_{i} \rvert \leq h \}}{2hn}
> $$
> Contar los datos a distancia $\leq h$ de $x$ es lo mismo que sumar, sobre cada dato, una cajita de ancho $2h$ y altura $\frac{1}{2hn}$ centrada en él. Cambiar la cajita por una curva suave (una campana) da el estimador.
>
> %% Pendiente: figura SVG con los datos como rayitas, una campana chica sobre cada dato y su suma. %%

> [!theorem] **Definición.** (Kernel)
>
> Un **kernel** es una función $K: \mathbb{R} \to [0, \infty)$ tq.
> $$
> \int K(u)\,du = 1, \qquad \int u\,K(u)\,du = 0, \qquad \sigma_{K}^{2} = \int u^{2} K(u)\,du \in (0, \infty)
> $$
> i.e. una densidad simétrica alrededor de $0$ (en media) con varianza finita. Para $h > 0$ escribimos $K_{h}(u) = \frac{1}{h}K\!\left(\frac{u}{h}\right)$, el mismo kernel estirado al ancho $h$.

> [!example]- **Ejemplo 1.** (Kernels usuales)
>
> | Kernel | $K(u)$ | $\sigma_{K}^{2}$ |
> |---|---|---|
> | Caja | $\frac{1}{2}\,\mathbb{1}_{[-1,1]}(u)$ | $\frac{1}{3}$ |
> | Epanechnikov | $\frac{3}{4}(1 - u^{2})\,\mathbb{1}_{[-1,1]}(u)$ | $\frac{1}{5}$ |
> | Gaussiano | $\frac{1}{\sqrt{2\pi}}\,e^{-u^{2}/2}$ | $1$ |
>
> La caja es la densidad [[Distribucion Uniforme Continua|uniforme]] en $[-1,1]$ y el gaussiano es la [[Distribucion Normal|normal]] estándar. $K_{h}$ con el kernel gaussiano es la densidad $\operatorname{N}(0, h^{2})$.

> [!theorem] **Definición.** (Estimador de densidad por kernel)
>
> Sean $y_{1}, \dots, y_{n} \in \mathbb{R}$ datos, $K$ un kernel y $h > 0$, llamado **ancho de banda**. El **estimador de densidad por kernel** es
> $$
> \widehat{f}_{h}(x) = \frac{1}{n}\sum_{i=1}^{n} K_{h}(x - y_{i}) = \frac{1}{nh}\sum_{i=1}^{n} K\!\left(\frac{x - y_{i}}{h}\right)
> $$

> [!Info]- **Nota!** (Otras notaciones)
>
> Bishop lo llama **ventana de Parzen** cuando $K$ es la caja, y escribe $N$ para el tamaño de muestra. Wasserman pide además que $K$ sea suave; aquí basta que sea una densidad, para que la caja también cuente.

> [!example]- **Ejemplo 2.** (Caja, a mano)
>
> Con los datos $2, 5, 5, 9$, kernel caja y $h = 2$ tenemos $K_{2}(u) = \frac{1}{4}\mathbb{1}(\lvert u \rvert \leq 2)$. Ent. $\widehat{f}_{2}(x) = \frac{1}{4}\cdot\frac{1}{4}\cdot\#\{ i \mid \lvert x - y_{i} \rvert \leq 2 \}$:
> - $\widehat{f}_{2}(5) = \frac{1}{16}\cdot 2 = \frac{1}{8}$ (cuentan los dos $5$),
> - $\widehat{f}_{2}(3.5) = \frac{1}{16}\cdot 3 = \frac{3}{16}$ (cuentan $2$, $5$, $5$),
> - $\widehat{f}_{2}(12) = 0$.
>
> Aunque $5$ es el dato repetido, la densidad estimada es más alta en $3.5$, porque ahí la ventana alcanza tres datos. El estimador es una escalera con saltos en $y_{i} \pm 2$, pues la caja no es continua.

> [!theorem] **Proposición.** (Propiedades)
>
> Sea $\widehat{f}_{h}$ el estimador con kernel $K$. Ent.
> 1. $\widehat{f}_{h}$ es una [[Funcion de Densidad de Probabilidad|función de densidad]].
> 2. Si $K$ es continua, $\widehat{f}_{h}$ es continua.
> 3. $\widehat{f}_{h}$ es la densidad de $Y^{*} + hE$, donde $Y^{*} \sim \widehat{P}_{n}$ (escoger un dato al azar) y $E \sim K$ son indep.
> 4. Con el kernel gaussiano, $\widehat{f}_{h}$ es una **mezcla de $n$ normales** con pesos iguales:
> $$
> \widehat{f}_{h}(x) = \sum_{i=1}^{n} \frac{1}{n}\,\varphi(x \mid y_{i}, h^{2})
> $$
> donde $\varphi(\cdot \mid \mu, \sigma^{2})$ es la densidad $\operatorname{N}(\mu, \sigma^{2})$.

> [!proof]- **Proof.**
>
> 1. $\widehat{f}_{h} \geq 0$ porque $K \geq 0$. Con el cambio $u = \frac{x - y_{i}}{h}$, $dx = h\,du$,
> $$
> \int \widehat{f}_{h}(x)\,dx = \frac{1}{nh}\sum_{i=1}^{n} \int K\!\left(\frac{x - y_{i}}{h}\right)dx = \frac{1}{nh}\sum_{i=1}^{n} h\int K(u)\,du = \frac{1}{nh}\cdot nh = 1
> $$
> $\blacksquare$
> 2. Es una suma finita de funciones continuas. $\blacksquare$
> 3. Condicionando en cuál dato salió ([[Probablidad Total|proba. total]] con la partición $\{ Y^{*} = y_{i} \}$; si hay datos repetidos se cuentan con su multiplicidad),
> $$
> \begin{align}
> P(Y^{*} + hE \leq x) &= \sum_{i=1}^{n} \frac{1}{n}\,P(y_{i} + hE \leq x) \tag{indep.} \\[0.5em]
> &= \frac{1}{n}\sum_{i=1}^{n} \int_{-\infty}^{(x - y_{i})/h} K(u)\,du
> \end{align}
> $$
> Con el cambio $t = y_{i} + hu$ en cada integral, $\int_{-\infty}^{(x - y_{i})/h} K(u)\,du = \int_{-\infty}^{x} K_{h}(t - y_{i})\,dt$, ent.
> $$
> P(Y^{*} + hE \leq x) = \int_{-\infty}^{x} \frac{1}{n}\sum_{i=1}^{n} K_{h}(t - y_{i})\,dt = \int_{-\infty}^{x} \widehat{f}_{h}(t)\,dt
> $$
> i.e. $\widehat{f}_{h}$ es la densidad de $Y^{*} + hE$. $\blacksquare$
> 4. Con el kernel gaussiano, $K_{h}(x - y_{i}) = \frac{1}{h\sqrt{2\pi}}e^{-(x - y_{i})^{2}/2h^{2}} = \varphi(x \mid y_{i}, h^{2})$. $\blacksquare$

> [!observation]+ **Observación.**
>
> El inciso 3 dice exactamente qué hace el estimador: toma la distribución empírica y le suma ruido de tamaño $h$. Y el inciso 4 dice que ya es una **mezcla**: $n$ componentes, pesos $\frac{1}{n}$, centradas en los datos, todas con la misma escala $h$. Nada de eso se aprendió de los datos salvo, si acaso, $h$. Las mezclas del curso van a aprender pesos, centros y escalas.

### El ancho de banda

En los dos extremos el estimador no sirve. Si $h \to 0$, cada montoncito se vuelve un pico infinitamente alto sobre su dato y regresamos a la distribución empírica. Si $h \to \infty$, los montoncitos se aplanan tanto que $\widehat{f}_{h}$ es casi constante y se borra toda la estructura (por ejemplo, dos modas se funden en una). El valor correcto está en medio, y se puede decir dónde.

> [!tip|idea]- **Idea Intuitiva.**
>
> $h$ grande promedia muchos datos (poca varianza) pero sobre una zona ancha donde $f$ cambia (mucho sesgo); $h$ chico usa la zona correcta pero con pocos datos (poco sesgo, mucha varianza). El mejor $h$ equilibra los dos errores.
>
> %% Pendiente: figura SVG con los mismos datos y tres anchos de banda: muy chico (picos), bueno, muy grande (una sola joroba). %%

> [!theorem] **Teorema.** (Sesgo y varianza)
>
> Sean $Y_{1}, \dots, Y_{n}$ indep. con densidad $f$ dos veces derivable, y $\widehat{f}_{h}$ el estimador con kernel $K$. Ent., para $h$ chico y $nh$ grande,
> $$
> \operatorname{E}\big(\widehat{f}_{h}(x)\big) - f(x) \approx \frac{1}{2}\sigma_{K}^{2}\,h^{2} f''(x), \qquad \operatorname{Var}\big(\widehat{f}_{h}(x)\big) \approx \frac{f(x)}{nh}\int K^{2}
> $$
> Sumando sesgo$^{2}$ más varianza e integrando en $x$, el error cuadrático medio integrado (MISE) es
> $$
> R(h) \approx \frac{1}{4}\sigma_{K}^{4}\,h^{4}\int (f'')^{2} + \frac{1}{nh}\int K^{2}
> $$

> [!proof]- **Proof.**
>
> **Borrador.** Los $K_{h}(x - Y_{i})$ son indep. e idénticamente distribuidos, así que $\operatorname{E}\big(\widehat{f}_{h}(x)\big) = \operatorname{E}\big(K_{h}(x - Y)\big)$ y $\operatorname{Var}\big(\widehat{f}_{h}(x)\big) = \frac{1}{n}\operatorname{Var}\big(K_{h}(x - Y)\big)$. Para cada uno, cambiar de variable para que aparezca $f(x - hu)$ y desarrollar en Taylor alrededor de $x$.
>
> **Proof.** (Sesgo.) Con $t = x - hu$,
> $$
> \begin{align}
> \operatorname{E}\big(K_{h}(x - Y)\big) &= \int \frac{1}{h}K\!\left(\frac{x - t}{h}\right) f(t)\,dt = \int K(u)\,f(x - hu)\,du \\[0.5em]
> &\approx \int K(u)\left[ f(x) - hu\,f'(x) + \frac{h^{2}u^{2}}{2}f''(x) \right] du \tag{Taylor} \\[0.5em]
> &= f(x) - h f'(x)\underbrace{\int uK}_{0} + \frac{h^{2}}{2}f''(x)\underbrace{\int u^{2}K}_{\sigma_{K}^{2}}
> \end{align}
> $$
> (Varianza.) $\operatorname{Var}\big(K_{h}(x - Y)\big) \leq \operatorname{E}\big(K_{h}(x - Y)^{2}\big)$, y con el mismo cambio,
> $$
> \operatorname{E}\big(K_{h}(x - Y)^{2}\big) = \frac{1}{h}\int K(u)^{2} f(x - hu)\,du \approx \frac{f(x)}{h}\int K^{2}
> $$
> El término que falta, $\big(\operatorname{E}K_{h}(x - Y)\big)^{2} \approx f(x)^{2}$, no tiene el $\frac{1}{h}$, así que es de orden menor. Dividiendo entre $n$ sale la varianza. El MISE es la integral en $x$ de sesgo$^{2}$ más varianza, y $\int f = 1$. $\blacksquare$

> [!Info]- **Nota!** (Errata en Wasserman)
>
> En la prueba del Teo. 20.14, el desarrollo de Taylor aparece como $f(x) - hf'(x) + \frac{1}{2}f''(x) + \cdots$; le faltan los factores $u$ y $h^{2}u^{2}$, que son los que producen $\int uK = 0$ y $\sigma_{K}^{2}$. Aquí van completos.

> [!theorem] **Corolario.** (Ancho de banda óptimo)
>
> El $h$ que minimiza la aproximación de $R(h)$ es
> $$
> h^{*} = \left( \frac{\int K^{2}}{\sigma_{K}^{4}\int (f'')^{2}} \right)^{1/5} n^{-1/5}, \qquad \text{y} \qquad R(h^{*}) = c\,n^{-4/5}
> $$
> para una constante $c > 0$ que depende de $K$ y $f$.

> [!proof]- **Proof.**
>
> Sean $A = \frac{1}{4}\sigma_{K}^{4}\int (f'')^{2}$ y $B = \int K^{2}$, ent. $R(h) = Ah^{4} + \frac{B}{nh}$. Derivando, $R'(h) = 4Ah^{3} - \frac{B}{nh^{2}} = 0$ sii $h^{5} = \frac{B}{4An}$, que da $h^{*}$. Como $R'' > 0$ en $(0, \infty)$, es mínimo. Sustituyendo, los dos términos son de orden $(h^{*})^{4} \propto n^{-4/5}$ y $\frac{1}{nh^{*}} \propto n^{-1}n^{1/5} = n^{-4/5}$. $\blacksquare$

> [!example]- **Ejemplo 3.** (Regla de Silverman)
>
> El $h^{*}$ depende de $f''$, que no conocemos. Si suponemos que $f$ es $\operatorname{N}(\mu, \sigma^{2})$ y usamos kernel gaussiano, $\sigma_{K}^{2} = 1$, $\int K^{2} = \frac{1}{2\sqrt{\pi}}$ y $\int (f'')^{2} = \frac{3}{8\sqrt{\pi}\,\sigma^{5}}$, ent.
> $$
> h^{*} = \left( \frac{1/(2\sqrt{\pi})}{3/(8\sqrt{\pi}\,\sigma^{5})} \right)^{1/5} n^{-1/5} = \left( \frac{4}{3} \right)^{1/5}\sigma\, n^{-1/5} \approx 1.06\,\sigma\, n^{-1/5}
> $$
> En la práctica se cambia $\sigma$ por la desviación estándar muestral. Si los datos tienen dos modas, esta regla **sobresuaviza** (supone una sola campana); la alternativa es escoger $h$ por validación cruzada (Wasserman, §20.3).

> [!observation]+ **Observación.**
>
> 1. La tasa $n^{-4/5}$ es más lenta que la $n^{-1}$ de un modelo paramétrico correcto: es el precio de no suponer la forma de $f$.
> 2. La forma del kernel importa poco; el ancho de banda importa muchísimo.

### Lo que todavía le falta

> [!observation]+ **Observación.**
>
> 1. **Un solo $h$ para todo $\mathbb{R}$:** la misma suavidad en todas partes. Una densidad con un pico angosto y una cola larga necesita $h$ chico en el pico y grande en la cola.
> 2. **Nada se aprende salvo $h$:** es una mezcla de $n$ componentes con centros (los datos), pesos ($\frac{1}{n}$) y escala ($h$) fijados de antemano.
> 3. **Sin incertidumbre:** da una curva, no una banda de credibilidad para la densidad.
> 4. **Sin grupos:** no dice qué datos van juntos ni cuántos grupos hay.
> 5. **Maldición de la dimensión:** en $\mathbb{R}^{d}$ hace falta una matriz de anchos de banda, y el MISE óptimo pasa a ser de orden $n^{-4/(4+d)}$. Según una tabla de Silverman (en Wasserman), para estimar una normal en $0$ con error relativo $< 0.1$ hacen falta $4$ datos en dimensión $1$ y $842{,}000$ en dimensión $10$.

Una mezcla de **pocas** normales cuyos pesos, centros y escalas se aprenden de los datos arregla 1, 2 y 4. Hacerla bayesiana arregla 3.

---
Se usa en: [[Mezclas Gaussianas]] (prueba de densidad), [[Escuela AME]] (motivación: la KDE es una mezcla de $n$ componentes fijas; las mezclas de `pyrichlet` aprenden pesos, centros y escalas).

Siguiente: [[Mezclas Gaussianas]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

Larry Wasserman, *All of Statistics*, cap. 20, §20.1 y §20.3 (pp. 303–319). <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

Christopher M. Bishop, *Pattern Recognition and Machine Learning*, §2.5–2.5.1 (pp. 120–124). <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
