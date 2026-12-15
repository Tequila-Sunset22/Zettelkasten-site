---
modified: 2026-12-15T19:29:24Z
title: "Estadística"
publish: true
type: moc
date: "2026-12-10"
tags:
 - moc
 - statistics
aliases:
 - Statistics
 - Estadística Matemática
---
> **Vimos los datos; ¿qué podemos decir de la distribución que los generó?**

En [[Probabilidad]] conocemos la distribución y calculamos probabilidades de los datos. La estadística va al revés: de los datos a la distribución.

## Análisis exploratorio de datos
- [[Tipos de Variables y Escalas de Medicion]]
- [[Medidas de Tendencia Central]] (media, mediana, moda)
- [[Medidas de Dispersion]] (varianza, desviación estándar, rango, coeficiente de variación)
- [[Cuantiles]]
- [[Asimetria y Curtosis]]
- [[Graficas Descriptivas]] (barras, tallo y hojas, caja y brazos, ojiva)

## Muestras y distribuciones muestrales
- [[Muestra Aleatoria]]
- [[Estadisticos y Distribuciones Muestrales]]
	- [[Media y Varianza Muestrales]] (insesgamiento de $S^{2}$, indep. bajo normalidad)
	- [[Distribucion ji-cuadrada]], [[Distribucion t]], [[Distribucion F]]
	- [[Estadisticos de Orden]]
- [[Generacion de Muestras Aleatorias]] (método directo, [[Metodo de la Transformada Inversa|transformada inversa]], aceptación–rechazo)
- [[Metodo de Monte Carlo]]

## Convergencia y asintótica
- [[Modos de Convergencia]] (casi segura, en probabilidad, en $L^{p}$, en distribución)
- [[Ley de los Grandes Numeros]]
- [[Teorema del Limite Central]]
- [[Teorema de Slutsky]]
- [[Metodo Delta]]

## Reducción de datos
- [[Suficiencia]]
	- [[Teorema de Factorizacion]]
	- [[Suficiencia Minimal]]
- [[Completitud]]
	- [[Estadisticos Auxiliares]] (teorema de Basu)
- [[Familia Exponencial]]
- [[Principio de Verosimilitud]]
- [[Principio de Equivariancia]]

## Estimación puntual
#### Cómo encontrar estimadores
- [[Metodo de Momentos]]
- [[Estimador de Maxima Verosimilitud]] (invariancia)
	- [[Algoritmo EM]] (datos completos, monotonía vía KL y ELBO, pasos para mezclas, verosimilitud no acotada)

#### Cómo evaluarlos
- [[Sesgo, Varianza y Error Cuadratico Medio]] (insesgamiento, insesgamiento asintótico)
- [[Informacion de Fisher]]
	- [[Cota de Cramer-Rao]]
- [[Esperanza Condicional]]
- [[Teorema de Rao-Blackwell]]
	- [[Teorema de Lehmann-Scheffe]] (UMVUE)

#### Asintótica de los estimadores
- [[Consistencia]]
- [[Normalidad Asintotica del Estimador de Maxima Verosimilitud]] (eficiencia asintótica)
- [[Errores Estandar por Bootstrap]]

#### Robustez
- [[Media contra Mediana]]
- [[M-Estimadores]]

## Pruebas de hipótesis
- [[Pruebas de Hipotesis]] (errores tipo I y II, función potencia, valor $p$)
- [[Lema de Neyman-Pearson]]
	- [[Pruebas Uniformemente Mas Potentes]] (razón de verosimilitud monótona)
- [[Prueba de Razon de Verosimilitudes]]
	- [[Teorema de Wilks]]
- [[Pruebas de Wald y Score]]
- [[Pruebas Multiples]] (Bonferroni, tasa de descubrimientos falsos)

## Estimación por intervalos
- [[Intervalos de Confianza]] (cobertura)
	- [[Cantidades Pivotales]]
	- [[Inversion de Pruebas]]
	- [[Intervalos Asintoticos]]

## Teoría de decisión
- [[Funciones de Perdida y Riesgo]]
- [[Admisibilidad]]
- [[Estimadores Minimax]]
- [[Estimadores de Bayes]] (puente con [[Estadistica Bayesiana]])
- [[Estimador de James-Stein]] (modelo de medias normales, contracción)

## Modelos lineales
- [[Regresion Lineal Simple]]
- [[Regresion Lineal Multiple]] (mínimos cuadrados, teorema de Gauss–Markov)
- [[Analisis de Varianza]]
- [[Modelos Lineales Generalizados]] (regresión logística, Poisson)
- [[Regresion con Errores en las Variables]]
- [[Regresion Robusta]]

## Estadística no paramétrica
#### Estimar la distribución
- [[Funcionales Estadisticos]] (estimador *plug-in*, función de influencia)
- [[Distribucion Empirica]] (masa puntual, $\widehat{F}_{n}$ binomial, Glivenko–Cantelli, DKW, por qué no tiene densidad)
- [[Histograma]]
- [[Estimador de Densidad por Kernel]] (kernels, mezcla de $n$ componentes, sesgo y varianza, $h^{*} \propto n^{-1/5}$, Silverman, dimensión)

#### Suavizamiento
- [[Compromiso Sesgo-Varianza]]
- [[Validacion Cruzada]] (escoger el parámetro de suavizamiento)
- [[Regresion No Parametrica]] (Nadaraya–Watson, regresión local, splines)
- [[Maldicion de la Dimension]]
- [[Series Ortogonales y Ondeletas]]

#### Remuestreo
- [[Jackknife]]
- [[Bootstrap]] (intervalos bootstrap, bootstrap paramétrico)
- [[Pruebas de Permutacion]]

#### Pruebas sin supuestos de forma
- [[Prueba de Kolmogorov-Smirnov]]
- [[Pruebas de Rangos]] (signo, Wilcoxon, Mann–Whitney)

## [[Estadistica Bayesiana]]
Todo el enfoque bayesiano está en su propio mapa: fundamentos, modelos, computación, mezclas y no paramétrica.
