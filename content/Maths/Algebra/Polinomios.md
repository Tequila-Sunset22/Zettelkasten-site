---
modified: 2026-12-18T16:28:42Z
title: "Polinomios"
publish: true
---
Definimos el **conjunto de polinomios** $K[x]$ con coeficientes en un campo, sus términos y coeficientes, y el criterio para que dos polinomios sean iguales.<sup><a href="#user-content-fn-inline-1" id="user-content-fnref-inline-1" data-footnote-ref class="internal">1</a></sup> A cada polinomio no nulo le asociamos su grado y su coeficiente principal; el grado de un producto es la suma de los grados.<sup><a href="#user-content-fn-inline-2" id="user-content-fnref-inline-2" data-footnote-ref class="internal">2</a></sup> Con la suma y el producto, $K[x]$ es un anillo conmutativo con uno<sup><a href="#user-content-fn-inline-3" id="user-content-fnref-inline-3" data-footnote-ref class="internal">3</a></sup> y, como el producto de no nulos es no nulo, un dominio entero donde se vale cancelar.<sup><a href="#user-content-fn-inline-4" id="user-content-fnref-inline-4" data-footnote-ref class="internal">4</a></sup>

Igual que en los enteros, tenemos un algoritmo de la división<sup><a href="#user-content-fn-inline-5" id="user-content-fnref-inline-5" data-footnote-ref class="internal">5</a></sup> y la noción de divisibilidad, con los polinomios asociados haciendo el papel de $\pm a$.<sup><a href="#user-content-fn-inline-6" id="user-content-fnref-inline-6" data-footnote-ref class="internal">6</a></sup>

Evaluando, aparecen las raíces: el residuo de dividir entre $x - \alpha$ es $f(\alpha)$, y $\alpha$ es raíz si y sólo si $x-\alpha$ divide a $f(x)$.<sup><a href="#user-content-fn-inline-7" id="user-content-fnref-inline-7" data-footnote-ref class="internal">7</a></sup> Contamos cuántas veces aparece ese factor con la multiplicidad<sup><a href="#user-content-fn-inline-8" id="user-content-fnref-inline-8" data-footnote-ref class="internal">8</a></sup>, y dividimos entre $x - \alpha$ rápido con la división sintética.<sup><a href="#user-content-fn-inline-9" id="user-content-fnref-inline-9" data-footnote-ref class="internal">9</a></sup>

En $\mathbb{C}[x]$ todo polinomio no constante tiene raíz, así que se factoriza en factores lineales y tiene tantas raíces como su grado.<sup><a href="#user-content-fn-inline-10" id="user-content-fnref-inline-10" data-footnote-ref class="internal">10</a></sup> En consecuencia, $n+1$ valores determinan a un polinomio de grado a lo más $n$.<sup><a href="#user-content-fn-inline-11" id="user-content-fnref-inline-11" data-footnote-ref class="internal">11</a></sup> Para encontrar raíces concretas: las racionales de un polinomio con coeficientes enteros<sup><a href="#user-content-fn-inline-12" id="user-content-fnref-inline-12" data-footnote-ref class="internal">12</a></sup>, y las complejas de un polinomio real, que vienen en parejas conjugadas.<sup><a href="#user-content-fn-inline-13" id="user-content-fnref-inline-13" data-footnote-ref class="internal">13</a></sup>

Por último, la aritmética: máximo común divisor<sup><a href="#user-content-fn-inline-14" id="user-content-fnref-inline-14" data-footnote-ref class="internal">14</a></sup>, algoritmo de Euclides<sup><a href="#user-content-fn-inline-15" id="user-content-fnref-inline-15" data-footnote-ref class="internal">15</a></sup>, polinomios irreducibles (los "primos" de $K[x]$)<sup><a href="#user-content-fn-inline-16" id="user-content-fnref-inline-16" data-footnote-ref class="internal">16</a></sup> y la factorización única en irreducibles mónicos.<sup><a href="#user-content-fn-inline-17" id="user-content-fnref-inline-17" data-footnote-ref class="internal">17</a></sup>

Los números complejos que usamos aquí están en [[Complejos]].

<section data-footnotes class="footnotes"><h2 class="sr-only" id="footnote-label">Notas</h2>
<ol>
<li id="user-content-fn-inline-1">

[[Definicion de Polinomio]] <a href="#user-content-fnref-inline-1" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-2">

[[Grado de un Polinomio]] <a href="#user-content-fnref-inline-2" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-3">

[[Operaciones entre Polinomios]] <a href="#user-content-fnref-inline-3" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-4">

[[Polinomios como Dominio Entero]] <a href="#user-content-fnref-inline-4" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-5">

[[Algoritmo de la Division de Polinomios]] <a href="#user-content-fnref-inline-5" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-6">

[[Divisibilidad de Polinomios]] <a href="#user-content-fnref-inline-6" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-7">

[[Raices de un Polinomio]] <a href="#user-content-fnref-inline-7" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-8">

[[Multiplicidad de una Raiz]] <a href="#user-content-fnref-inline-8" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-9">

[[Division Sintetica]] <a href="#user-content-fnref-inline-9" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-10">

[[Teorema Fundamental del Algebra]] <a href="#user-content-fnref-inline-10" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-11">

[[Polinomios Determinados por sus Valores]] <a href="#user-content-fnref-inline-11" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-12">

[[Criterio de Raices Racionales]] <a href="#user-content-fnref-inline-12" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-13">

[[Raices Complejas de Polinomios Reales]] <a href="#user-content-fnref-inline-13" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-14">

[[Comun Divisor de Polinomios]] <a href="#user-content-fnref-inline-14" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-15">

[[Algoritmo de Euclides para Polinomios]] <a href="#user-content-fnref-inline-15" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-16">

[[Polinomios Irreducibles]] <a href="#user-content-fnref-inline-16" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
<li id="user-content-fn-inline-17">

[[Factorizacion Unica de Polinomios]] <a href="#user-content-fnref-inline-17" data-footnote-backref class="data-footnote-backref internal">↩</a>

</li>
</ol>
</section>
