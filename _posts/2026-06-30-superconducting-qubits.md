---
layout: distill
title: "Superconducting qubits and the problem of the third level"
description: "How a Josephson junction makes a transmon controllable, why fast pulses can cause leakage, and how that leakage affects error correction."
date: 2026-06-30
tags: quantum superconducting transmon
categories: physical-layer
giscus_comments: false
related_posts: true
bibliography: quantum_computing_101.bib
authors:
  - name: Xuchuang Wang
    url: "/"
version: "1.2"
last_updated: 2026-12-13
changelog:
  - version: "1.2"
    date: 2026-12-13
    note: "Revised the transmon derivation and added logical operations and time-correlated leakage studies on superconducting processors."
  - version: "1.1"
    date: 2026-07-01
    note: "Three-round editorial and fact-check revision: deeper mechanisms and figures, tightened prose, and primary-source verification of every quantitative claim."
  - version: "1.0"
    date: 2026-06-30
    note: "Initial publication."
toc:
  - name: "Why an oscillator needs a junction"
  - name: "Designing a transmon"
  - name: "Driving and measuring the circuit"
  - name: "Three different ways to lose information"
  - name: "What larger processors have demonstrated"
  - name: "Connecting two chips"
---

*Part of the [How to Build a Quantum Computer](/blog/2026/how-to-build-a-quantum-computer/) series.*

A microwave engineer trying to build a qubit faces an awkward requirement. A resonator should respond strongly at the frequency that moves it from its ground state to its first excited state. Once it gets there, the same pulse should leave the next transition alone.

An ordinary linear resonator fails this test. A **transmon** solves it by adding a Josephson junction. The resulting circuit behaves enough like an atom that we can address individual transitions. Its higher levels still matter, especially when we repeat a gate thousands of times. <d-cite key="koch2007transmon,blais2021circuit"></d-cite>

## Why an oscillator needs a junction

An inductance $$L$$ and a capacitance $$C$$ exchange energy between a magnetic field and an electric field. Quantizing this circuit gives the harmonic oscillator spectrum

$$
E_n=\hbar\omega(n+1/2),\qquad
\omega=1/\sqrt{LC}.
$$

The transition from level 0 to 1 has exactly the same frequency as the transition from 1 to 2. As a pulse moves amplitude into level 1, it can immediately drive some of it onward. A linear drive alone cannot isolate the first two levels by frequency. One can encode information in an oscillator in other ways, including by using superpositions of many levels and nonlinear control. Here we want a simpler two-level encoding. <d-cite key="blais2021circuit,putterman2025ocelot"></d-cite>

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:720px;">
  <svg viewBox="0 0 720 360" role="img" aria-label="Two energy-level ladders side by side. The LC oscillator on the left has four evenly spaced levels labelled 0 to 3, with both the 0-to-1 and 1-to-2 gaps marked as equal h-bar omega. The transmon on the right has levels whose spacing shrinks with energy; the lowest two levels are highlighted as the qubit, the 0-to-1 gap is h-bar omega-01 and the smaller 1-to-2 gap is h-bar omega-01 minus the magnitude of alpha." style="width:100%; height:auto; font-family:sans-serif;">
    <defs>
      <marker id="f1ah" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 Z" fill="currentColor"/></marker>
    </defs>
    <line x1="40" y1="322" x2="40" y2="118" stroke="currentColor" stroke-width="1.5" marker-end="url(#f1ah)"/>
    <text x="26" y="222" fill="currentColor" font-size="14" transform="rotate(-90 26 222)" text-anchor="middle">Energy</text>
    <polyline points="110,120 130,223 150,284 170,305 190,284 210,223 230,120" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.4"/>
    <line x1="127" y1="295" x2="213" y2="295" stroke="currentColor" stroke-width="2"/>
    <line x1="127" y1="248" x2="213" y2="248" stroke="currentColor" stroke-width="2"/>
    <line x1="127" y1="201" x2="213" y2="201" stroke="currentColor" stroke-width="2"/>
    <line x1="127" y1="154" x2="213" y2="154" stroke="currentColor" stroke-width="2"/>
    <text x="221" y="299" fill="currentColor" font-size="13">|0&#x27E9;</text>
    <text x="221" y="252" fill="currentColor" font-size="13">|1&#x27E9;</text>
    <text x="221" y="205" fill="currentColor" font-size="13">|2&#x27E9;</text>
    <text x="221" y="158" fill="currentColor" font-size="13">|3&#x27E9;</text>
    <line x1="105" y1="295" x2="105" y2="248" stroke="currentColor" stroke-width="1.3" marker-start="url(#f1ah)" marker-end="url(#f1ah)"/>
    <line x1="105" y1="248" x2="105" y2="201" stroke="currentColor" stroke-width="1.3" marker-start="url(#f1ah)" marker-end="url(#f1ah)"/>
    <text x="70" y="276" fill="currentColor" font-size="13">&#x210F;&#x03C9;</text>
    <text x="70" y="229" fill="currentColor" font-size="13">&#x210F;&#x03C9;</text>
    <text x="170" y="345" fill="currentColor" font-size="15" text-anchor="middle" font-weight="600">LC oscillator &#8212; harmonic</text>
    <polyline points="450,150 473,211 495,261 518,294 540,305 563,294 585,261 608,211 630,150" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.4"/>
    <line x1="497" y1="295" x2="583" y2="295" stroke="#14b8a6" stroke-width="2.6"/>
    <line x1="497" y1="248" x2="583" y2="248" stroke="#14b8a6" stroke-width="2.6"/>
    <line x1="497" y1="210" x2="583" y2="210" stroke="currentColor" stroke-width="2"/>
    <line x1="497" y1="182" x2="583" y2="182" stroke="currentColor" stroke-width="2"/>
    <text x="591" y="299" fill="#14b8a6" font-size="13">|0&#x27E9;</text>
    <text x="591" y="252" fill="#14b8a6" font-size="13">|1&#x27E9;</text>
    <text x="591" y="214" fill="currentColor" font-size="13">|2&#x27E9;</text>
    <text x="591" y="186" fill="currentColor" font-size="13">|3&#x27E9;</text>
    <path d="M621 247 h6 v50 h-6" fill="none" stroke="#14b8a6" stroke-width="1.5"/>
    <text x="634" y="276" fill="#14b8a6" font-size="12">qubit</text>
    <line x1="475" y1="295" x2="475" y2="248" stroke="currentColor" stroke-width="1.3" marker-start="url(#f1ah)" marker-end="url(#f1ah)"/>
    <text x="423" y="276" fill="currentColor" font-size="13">&#x210F;&#x03C9;&#8320;&#8321;</text>
    <line x1="475" y1="248" x2="475" y2="210" stroke="#e0a106" stroke-width="1.3" marker-start="url(#f1ah)" marker-end="url(#f1ah)"/>
    <text x="402" y="232" fill="#e0a106" font-size="12">&#x210F;&#x03C9;&#8320;&#8321;&#8722;|&#x03B1;|</text>
    <text x="540" y="345" fill="currentColor" font-size="15" text-anchor="middle" font-weight="600">Transmon &#8212; anharmonic</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 1.</b> The linear oscillator has equal transition frequencies. In a transmon the spacing decreases with excitation, so a pulse targeting the lowest transition can avoid the next one. The difference is exaggerated for clarity.</figcaption>
</figure>

A Josephson junction consists of two superconductors separated by a weak link. For an ideal tunnel junction, the supercurrent $$I$$ depends on the superconducting phase difference $$\phi$$ through $$I=I_c\sin\phi$$, where $$I_c$$ is the critical current. The corresponding potential energy is <d-cite key="josephson1962possible,blais2021circuit"></d-cite>

$$
U(\phi)=-E_J\cos\phi,\qquad E_J=\frac{\hbar I_c}{2e}.
$$

Near the bottom of the well, the quadratic term gives the familiar oscillator. The next term, $$-E_J\phi^4/24$$, lowers the energy of the higher oscillator levels more than the lower ones. This produces the unequal spacing in Figure 1.

## Designing a transmon

Place a large capacitance across the junction. Denote the total capacitance by $$C_\Sigma$$ and the charging energy by $$E_C=e^2/(2C_\Sigma)$$. In the simplest model, the Hamiltonian is <d-cite key="koch2007transmon"></d-cite>

$$
H=4E_C(\hat n-n_g)^2-E_J\cos\hat\phi.
$$

The operator $$\hat n$$ counts excess Cooper pairs on an island, $$n_g$$ is the offset charge in Cooper-pair units, and $$\hat\phi$$ is the phase difference conjugate to $$\hat n$$. The first term penalizes charge imbalance. The second favors a well-defined phase near a minimum of the cosine.

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:640px;">
  <svg viewBox="100 0 540 320" role="img" aria-label="Transmon circuit schematic: a closed loop with a large shunt capacitor on the left branch and a Josephson junction, drawn as a box with a diagonal cross, on the right branch. A dot on the top wire and a dot on the bottom wire mark the two superconducting islands. A microwave drive line, labelled about 5 gigahertz, couples capacitively to the circuit from the lower left. A label notes the transmon regime, E_J over E_C much greater than one." style="width:100%; height:auto; font-family:sans-serif;">
    <line x1="250" y1="80" x2="470" y2="80" stroke="currentColor" stroke-width="2"/>
    <line x1="250" y1="240" x2="470" y2="240" stroke="currentColor" stroke-width="2"/>
    <line x1="250" y1="80" x2="250" y2="146" stroke="currentColor" stroke-width="2"/>
    <line x1="250" y1="174" x2="250" y2="240" stroke="currentColor" stroke-width="2"/>
    <line x1="214" y1="146" x2="286" y2="146" stroke="currentColor" stroke-width="2.4"/>
    <line x1="214" y1="174" x2="286" y2="174" stroke="currentColor" stroke-width="2.4"/>
    <text x="150" y="166" fill="currentColor" font-size="15">C<tspan font-size="11" dy="4">&#x3A3;</tspan></text>
    <text x="120" y="186" fill="currentColor" font-size="11.5">shunt cap</text>
    <line x1="470" y1="80" x2="470" y2="132" stroke="currentColor" stroke-width="2"/>
    <line x1="470" y1="188" x2="470" y2="240" stroke="currentColor" stroke-width="2"/>
    <rect x="442" y="132" width="56" height="56" rx="4" fill="none" stroke="#14b8a6" stroke-width="2.2"/>
    <line x1="442" y1="132" x2="498" y2="188" stroke="#14b8a6" stroke-width="2.2"/>
    <line x1="498" y1="132" x2="442" y2="188" stroke="#14b8a6" stroke-width="2.2"/>
    <text x="512" y="153" fill="#14b8a6" font-size="15">Josephson</text>
    <text x="512" y="172" fill="#14b8a6" font-size="15">junction</text>
    <text x="512" y="191" fill="currentColor" font-size="12.5">E<tspan font-size="10" dy="3">J</tspan><tspan dy="-3">, C</tspan><tspan font-size="10" dy="3">J</tspan></text>
    <circle cx="360" cy="80" r="3.4" fill="currentColor"/>
    <circle cx="360" cy="240" r="3.4" fill="currentColor"/>
    <text x="360" y="70" fill="currentColor" font-size="11.5" text-anchor="middle">island</text>
    <text x="360" y="258" fill="currentColor" font-size="11.5" text-anchor="middle">island</text>
    <path d="M120 240 c4 -11 12 -11 16 0 c4 11 12 11 16 0 c4 -11 12 -11 16 0 c4 11 12 11 16 0" fill="none" stroke="#4f7cff" stroke-width="2"/>
    <line x1="184" y1="240" x2="192" y2="240" stroke="#4f7cff" stroke-width="2"/>
    <line x1="192" y1="228" x2="192" y2="252" stroke="#4f7cff" stroke-width="2.2"/>
    <line x1="200" y1="228" x2="200" y2="252" stroke="#4f7cff" stroke-width="2.2"/>
    <line x1="200" y1="240" x2="250" y2="240" stroke="#4f7cff" stroke-width="2"/>
    <text x="158" y="272" fill="#4f7cff" font-size="11.5" text-anchor="middle">~5 GHz drive</text>
    <text x="360" y="290" fill="currentColor" font-size="14" text-anchor="middle">transmon regime: &#160; E<tspan font-size="10.5" dy="3">J</tspan><tspan dy="-3"> / E</tspan><tspan font-size="10.5" dy="3">C</tspan><tspan dy="-3" font-size="14"> &#8811; 1</tspan></text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 2.</b> The junction and its shunt capacitance set the spectrum. A small coupling capacitor admits a microwave drive. The separate readout resonator is omitted.</figcaption>
</figure>

In the transmon regime, $$E_J/E_C\gg1$$. Write $$f_{ij}$$ for a transition frequency in cycles per second. To leading order, the oscillator and quartic terms give <d-cite key="koch2007transmon"></d-cite>

$$
f_{01}\simeq\frac{\sqrt{8E_JE_C}-E_C}{h},
\qquad f_{12}-f_{01}\simeq-\frac{E_C}{h}.
$$

The second quantity is the **anharmonicity** in frequency units. For an illustrative design with $$E_J/h=15$$ GHz and $$E_C/h=0.25$$ GHz, these formulas give $$f_{01}\approx5.23$$ GHz and $$f_{12}\approx4.98$$ GHz. The frequencies differ by about 250 MHz. A microwave pulse centered at the first frequency can still contain spectral weight at the second.

Why choose such a small separation? In the earlier Cooper-pair box, variations in offset charge could shift the transition frequency substantially. As $$E_J/E_C$$ grows, the dependence on offset charge falls exponentially in the square root of that ratio. Relative anharmonicity decreases much more slowly. This difference makes it possible to reduce charge sensitivity while retaining enough frequency selectivity for control. <d-cite key="nakamura1999coherent,koch2007transmon"></d-cite>

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:680px;">
  <svg viewBox="0 0 720 360" role="img" aria-label="Two schematic curves versus the ratio E_J over E_C on a logarithmic axis from 1 to 100. A red charge-sensitivity curve starts high at small ratio and decreases rapidly as the ratio increases. A teal anharmonicity curve starts high and declines only gently, polynomially, across the whole range. A shaded blue band near 50 to 100 marks the illustrative transmon range; the small-ratio end is labelled the Cooper-pair box, very anharmonic but charge-noisy." style="width:100%; height:auto; font-family:sans-serif;">
    <rect x="574" y="48" width="86" height="252" fill="#4f7cff" fill-opacity="0.18" stroke="#4f7cff" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="617" y="38" fill="#4f7cff" font-size="12" text-anchor="middle">transmon</text>
    <text x="617" y="52" fill="#4f7cff" font-size="12" text-anchor="middle">design range</text>
    <line x1="80" y1="300" x2="680" y2="300" stroke="currentColor" stroke-width="1.4"/>
    <line x1="80" y1="300" x2="80" y2="45" stroke="currentColor" stroke-width="1.4"/>
    <text x="60" y="175" fill="currentColor" font-size="12" transform="rotate(-90 60 175)" text-anchor="middle">relative magnitude</text>
    <line x1="90" y1="300" x2="90" y2="305" stroke="currentColor" stroke-width="1.2"/>
    <text x="90" y="318" fill="currentColor" font-size="11" text-anchor="middle">1</text>
    <line x1="226" y1="300" x2="226" y2="305" stroke="currentColor" stroke-width="1.2"/>
    <text x="226" y="318" fill="currentColor" font-size="11" text-anchor="middle">3</text>
    <line x1="375" y1="300" x2="375" y2="305" stroke="currentColor" stroke-width="1.2"/>
    <text x="375" y="318" fill="currentColor" font-size="11" text-anchor="middle">10</text>
    <line x1="511" y1="300" x2="511" y2="305" stroke="currentColor" stroke-width="1.2"/>
    <text x="511" y="318" fill="currentColor" font-size="11" text-anchor="middle">30</text>
    <line x1="660" y1="300" x2="660" y2="305" stroke="currentColor" stroke-width="1.2"/>
    <text x="660" y="318" fill="currentColor" font-size="11" text-anchor="middle">100</text>
    <text x="382" y="346" fill="currentColor" font-size="13" text-anchor="middle">E<tspan font-size="9.5" dy="3">J</tspan><tspan dy="-3"> / E</tspan><tspan font-size="9.5" dy="3">C</tspan><tspan dy="-3">&#160; (log scale)</tspan></text>
    <polyline points="90,70 118,104 140,162 176,222 226,266 289,291 375,299 480,300 660,300" fill="none" stroke="#ef4444" stroke-width="2.6"/>
    <polyline points="90,70 150,112 226,150 300,182 375,202 450,219 511,231 574,243 660,252" fill="none" stroke="#14b8a6" stroke-width="2.6"/>
    <line x1="220" y1="66" x2="248" y2="66" stroke="#ef4444" stroke-width="2.6"/>
    <text x="254" y="70" fill="currentColor" font-size="12.5">charge sensitivity &#8212; decreases exponentially</text>
    <line x1="220" y1="90" x2="248" y2="90" stroke="#14b8a6" stroke-width="2.6"/>
    <text x="254" y="94" fill="currentColor" font-size="12.5">anharmonicity &#124;&#x03B1;&#124;/&#x03C9;&#8320;&#8321; &#8212; decreases more slowly</text>
    <text x="175" y="290" fill="currentColor" font-size="11.5" text-anchor="middle">&#8592; Cooper-pair box (charge-noisy)</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 3.</b> Schematic dependence on the energy ratio. The two curves are normalized separately. The shaded region illustrates a design range, and the appropriate choice depends on the drive and noise environment.</figcaption>
</figure>

## Driving and measuring the circuit

**Prepare.** Cooling reduces thermal excitation. For a two-level system in equilibrium the excited-to-ground population ratio is $$\exp[-hf_{01}/(k_B T)]$$. A 5 GHz transition corresponds to $$hf_{01}/k_B\approx 0.24$$ K. Even in a cold refrigerator, stray radiation and residual excitations can leave a measurable population in level 1. Measurements and active reset can help prepare the next round. <d-cite key="kjaergaard2020superconducting,blais2021circuit"></d-cite>

**Rotate.** A microwave pulse near $$f_{01}$$ rotates the qubit. In the rotating frame its phase selects an axis in the equatorial plane, and the integrated drive strength sets the angle. Making the pulse shorter broadens its spectrum. Pulse shaping can suppress unwanted excitation while preserving the intended rotation. <d-cite key="blais2021circuit"></d-cite>

**Entangle.** Two coupled transmons have joint levels. In one controlled-Z implementation, a pulse brings the computational state $$\lvert11\rangle$$ near a noncomputational state such as $$\lvert02\rangle$$. Their coupling shifts the energy of $$\lvert11\rangle$$. After the pulse returns the population to the computational subspace, the desired extra phase is $$\pi$$, up to local rotations. Another approach, cross-resonance, drives one qubit near a neighbor’s transition so that the neighbor’s rotation depends on the first qubit. <d-cite key="kjaergaard2020superconducting,blais2021circuit"></d-cite>

**Read out.** In dispersive readout the qubit shifts the resonance of a nearby microwave resonator. A probe reflects or transmits differently for the two states. Integrating the signal longer can separate the distributions more clearly, but also gives an excited qubit longer to decay. A readout benchmark should specify the integration time and what state the qubit is left in. <d-cite key="blais2021circuit"></d-cite>

## Three different ways to lose information

Relaxation, dephasing, and leakage call for different remedies.

- **Relaxation** transfers population from level 1 to level 0. The time constant $$T_1$$ measures the decay of excess excited-state population.
- **Dephasing** randomizes the relative phase of the computational states. For independent exponential relaxation and pure dephasing, $$1/T_2=1/(2T_1)+1/T_\phi$$. Slow frequency fluctuations can make the measured coherence time depend strongly on whether the experiment uses an echo.
- **Leakage** puts population outside the computational pair of levels. A leaked qubit can remain there through subsequent gates and disturb several neighbors. Modeling every operation as an independent bit or phase flip can miss this effect. <d-cite key="blais2021circuit,google2026temporal"></d-cite>

Materials improvements address one part of this problem. Bland and colleagues studied tantalum transmons on high-resistivity silicon and reported a maximum $$T_1$$ of **1.68 ms** on their best qubit. Their time-averaged quality factors across 45 devices give a different view of reproducibility. Neither statistic measures how often a busy processor leaks during a two-qubit gate. <d-cite key="bland2025tantalum"></d-cite>

## What larger processors have demonstrated

### Running a benchmark circuit

One way to test a processor is to run circuits whose output distributions are difficult to reproduce on a classical computer. The Sycamore random-circuit sampling experiment was followed by improved classical approaches to sampling those circuits. A different 2025 experiment measured a correlation function by evolving a circuit forward and backward with an intervening perturbation. The first task asks for samples and the second for an observable. For either task a speed comparison depends on the accuracy target and the classical method chosen. <d-cite key="arute2019supremacy,pan2022solving,google2025echoes"></d-cite>

### Protecting a memory

A surface code repeatedly measures local checks on a two-dimensional array. Their outcomes reveal changes associated with errors. A decoder combines the history of those changes to infer a correction. If physical errors are sufficiently rare and favorably distributed, increasing the code distance can lower the logical error rate despite requiring more physical operations. <d-cite key="fowler2012surface,google2023surface"></d-cite>

The Willow experiment measured a suppression factor of $$2.14\pm0.02$$ for each increase of two in code distance. Its distance-seven memory used 101 physical qubits and reached **0.143% ± 0.003% logical error per cycle**. The separate real-time decoding demonstration used distance five. Quoting the larger code’s error rate together with the smaller code’s decoding performance as one operating point would conflate two experiments. <d-cite key="google2024willow"></d-cite>

### Operating on two protected qubits

In **lattice surgery**, adjacent patches of a code temporarily share checks. The resulting measurements can reveal a joint property, such as the parity of two logical qubits, without measuring their values separately. This is a building block for entangling and teleporting encoded states.

An October 2026 preprint by Harper and colleagues reports logical Bell-state fidelities above 93% on IBM’s 120-qubit Phoenix processor using lattice surgery. The authors selected working regions of the chip and incorporated noise information into decoding. Their three-logical-qubit teleportation experiments gave fidelities from 78% to 93%. These tasks require more than preserving a single patch, which is why the memory error per cycle cannot predict those figures on its own. <d-cite key="harper2026phoenix"></d-cite>

### Following an error through time

A November 2026 Willow preprint reports a test sensitive to faults that persist across correction cycles. The team linked a slowly decaying error contribution to heating of data qubits into level 3 and studied a modified circuit that changes how qubits participate in successive checks. This is a useful connection back to Figure 1. Levels omitted from the two-state description can determine how reliably a processor measures a long sequence of checks. The stability test probes a particular failure mode, so its error probability should be quoted separately from the memory benchmark. <d-cite key="google2026temporal"></d-cite>

## Connecting two chips

Local control and long-distance communication favor different frequencies. A transmon couples naturally to microwave fields. A long fiber link typically carries optical photons. A quantum frequency converter must transfer the state with high efficiency while adding little noise. Attenuation and added noise affect the chance of a successful transfer and the fidelity of the state that arrives. <d-cite key="lauk2020transduction,han2021microwaveoptical"></d-cite>

For a processor designer, one useful comparison is the cost of moving information across a chip through local gates versus waiting for a heralded connection between modules. The [trapped-ion article](/blog/2026/trapped-ion-qubits/) examines a platform where the memory itself has optical transitions, and where creating a remote pair has a measurable waiting time.

---

**[Series overview](/blog/2026/how-to-build-a-quantum-computer/)** · [Superconducting](/blog/2026/superconducting-qubits/) · [Trapped ion](/blog/2026/trapped-ion-qubits/) · [Neutral atom](/blog/2026/neutral-atom-qubits/) · [Photonic](/blog/2026/photonic-qubits/) · [Other platforms](/blog/2026/other-qubit-platforms/)
