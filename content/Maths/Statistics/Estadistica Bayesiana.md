---
modified: 2026-12-15T19:29:53Z
title: "Estadística Bayesiana"
publish: true
type: moc
date: "2026-12-10"
tags:
 - moc
 - statistics
 - bayesian
aliases:
 - Bayesian Statistics
---
> **¿Cómo se aprende de los datos cuando la incertidumbre también es probabilidad?**

Parte de [[Estadistica]]. Lo que se usa de probabilidad está en [[Probabilidad]] (sobre todo [[Teorema de Bayes]], [[Distribucion Beta]], [[Distribucion Normal]]).

## Fundamentos
- [[Inferencia Bayesiana]] (prior, verosimilitud, posterior, Beta–Bernoulli, conjugadas, media posterior, predictiva)
- [[Intercambiabilidad]] (condicionalmente iid ⇒ intercambiable, covarianza $\geq 0$, urna sin reemplazo, tendencias)
	- [[Teorema de de Finetti]] (caso binario con esbozo de prueba, Hewitt–Savage, $Q$ contra $\Pi$)

## Modelos de un parámetro
- [[Priors Conjugadas]]
	- [[Familia Exponencial]]
- [[Modelo Beta-Binomial]]
- [[Modelo Gamma-Poisson]]
- [[Modelo Normal con Varianza Conocida]]
- [[Priors No Informativas]] (Jeffreys, impropias)

## Resumir la posterior y decidir
- [[Estimadores de Bayes]] (funciones de pérdida, media, mediana y moda posterior)
- [[Intervalos de Credibilidad]] (centrales, HPD)
- [[Factor de Bayes]] (pruebas de hipótesis, comparación de modelos)

## Modelos multiparamétricos
- [[Modelo Normal con Media y Varianza Desconocidas]]
- [[Distribucion Normal Multivariada]]
	- [[Distribucion Normal-Wishart Inversa]]
- [[Distribucion Dirichlet]]

## Computación
- [[Metodo de Monte Carlo]]
- [[Cadenas de Markov Monte Carlo]]
	- [[Algoritmo de Metropolis-Hastings]]
	- [[Muestreo de Gibbs]] (invarianza, autocorrelación, ciclo para mezclas, slice sampling para mezclas infinitas)
	- [[Diagnosticos de Convergencia]]
- [[Inferencia Variacional]] (ELBO, factor óptimo de campo medio, CAVI, subestima la varianza, EM distribucional para mezclas)

## Modelos jerárquicos y regresión
- [[Modelos Jerarquicos]]
- [[Regresion Lineal Bayesiana]]

## Modelos de mezclas
- [[Mezclas Gaussianas]] (asignaciones, responsabilidades, medida de mezcla, densidad de las mezclas, cambio de etiquetas)
	- [[Algoritmo EM]] (datos completos, monotonía vía KL y ELBO, pasos para mezclas, verosimilitud no acotada)
	- [[Mezclas Gaussianas Bayesianas]] (Dirichlet–categórica, Normal–gamma inversa, condicionales completas, la prior evita el colapso)
- [[Numero de Componentes de una Mezcla]]
- [[Componentes de una Mezcla vs. Grupos Reales]] (grupos sesgados y encimados, Miller–Harrison, matriz de co-agrupamiento)

## Estadística bayesiana no paramétrica
- [[Medida de Probabilidad Aleatoria]] (medidas discretas, species sampling, stick-breaking, soporte completo)
- [[Proceso de Dirichlet]] (Ferguson y Sethuraman, media y varianza, posterior conjugada, predictiva)
	- [[Proceso del Restaurante Chino]] (EPPF, número de mesas, calibrar $\alpha$)
- [[Particiones Aleatorias Intercambiables]] (EPPF, caja de pinturas, teorema de Kingman, proba. de estar juntos)
- [[Mezclas de Procesos de Dirichlet]] (densidad aleatoria, densidad a priori, predictiva por grupos, un ajuste con `pyrichlet`)
- [[Proceso de Pitman-Yor]] (descuento, EPPF de Pitman, crecimiento $n^{\sigma}$, mesas de un cliente)
- [[Modelos de Pesos por Stick-Breaking]] (posterior de palos, geométrico, beta-en-beta, beta-en-Dirichlet, beta-binomial, grupos a priori por modelo)
- [[Consistencia Posterior]]

## Asintótica
- [[Teorema de Bernstein-von Mises]]
