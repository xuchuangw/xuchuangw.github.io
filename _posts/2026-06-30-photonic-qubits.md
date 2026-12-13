---
layout: distill
title: "Photonic qubits and the cost of a successful measurement"
description: "How interference and photon counting implement logic, why loss compounds, and what large optical sampling experiments tell us."
date: 2026-06-30
tags: quantum photonic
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
    note: "Separated optical modes from encoded qubits and added current results on integrated sources, loss, and photon distinguishability."
  - version: "1.1"
    date: 2026-07-01
    note: "Three-round editorial and fact-check revision: deeper mechanisms and figures, tightened prose, and primary-source verification of every quantitative claim."
  - version: "1.0"
    date: 2026-06-30
    note: "Initial publication."
toc:
  - name: "Where a photon stores a qubit"
  - name: "What a beam splitter can do"
  - name: "Turning a detection into a gate"
  - name: "Accounting for every photon"
  - name: "What large optical experiments demonstrate"
  - name: "When the qubit leaves the chip"
---

*Part of the [How to Build a Quantum Computer](/blog/2026/how-to-build-a-quantum-computer/) series.*

A photonic chip transmits a qubit to another chip with a reported fidelity of 99.72%. How often does the second chip receive a photon?

The fidelity alone cannot answer that question. In the experiment by the PsiQuantum team, the researchers evaluated the state **conditional on detection**. A link that delivers only a small fraction of the photons it receives can still preserve those photons’ states very well. To understand a photonic processor, we have to account for both the quality and the probability of each successful event. <d-cite key="psiquantum2025omega"></d-cite>

## Where a photon stores a qubit

One can encode a qubit in two polarizations, two arrival times, or two paths. For a **dual-rail qubit**, the paths are optical modes $$a$$ and $$b$$. The basis state $$\lvert10\rangle$$ means one photon in $$a$$ and none in $$b$$. The other basis state reverses the occupations. A general pure qubit is

$$
\lvert\psi\rangle=\alpha\lvert10\rangle+\beta\lvert01\rangle.
$$

An ideal measurement of which output contains the photon reveals the computational basis value. Sending the rails through an interferometer before detection lets us measure other bases. If the photon disappears, the state is the vacuum $$\lvert00\rangle$$, outside this encoding. Distinguishing loss from an intended outcome depends on the measurement and detector design. <d-cite key="knill2001klm,psiquantum2025omega"></d-cite>

There is another way to encode a qubit in light. A Gottesman–Kitaev–Preskill (GKP) qubit uses a grid-like structure in the position and momentum quadratures of one oscillator mode. Small shifts can then leave a detectable signature. Larsen and colleagues demonstrated integrated optical preparation of approximate GKP states using a photonic chip and photon-number-resolving detectors. The number of photons per qubit and the relevant noise model differ from dual rail. <d-cite key="larsen2025gkp"></d-cite>

## What a beam splitter can do

A phase shifter changes the relative phase between paths. A beam splitter mixes their amplitudes. Together they implement arbitrary single-qubit rotations on a dual-rail encoding. With two photons, the same optical elements produce a less intuitive effect.

Send one identical photon into each input of a balanced beam splitter. In one phase convention, the input creation operators transform as

$$
a^\dagger\to\frac{c^\dagger+d^\dagger}{\sqrt{2}},
\qquad
b^\dagger\to\frac{c^\dagger-d^\dagger}{\sqrt{2}}.
$$

Multiplying these expressions cancels the cross terms because the creation operators of distinct modes commute. Acting on vacuum gives the two-photon output

$$
\lvert1,1\rangle\to
\frac{\lvert2,0\rangle-\lvert0,2\rangle}{\sqrt{2}}.
$$

Ideally the two photons leave together. This is **Hong–Ou–Mandel interference**. If they arrive far enough apart to be distinguishable, the paths leading to one photon in each output no longer cancel. Scanning the delay and measuring the coincidence dip is a practical test of how well two sources match. <d-cite key="hong1987interference"></d-cite>

This calculation also shows why interference alone does not give a deterministic controlled-Z gate on two dual-rail qubits. Two photons can bunch into one rail, leaving the subspace with one photon per encoded qubit. A useful gate must act correctly on every superposition within that subspace.

## Turning a detection into a gate

In the Knill–Laflamme–Milburn scheme, auxiliary photons enter a linear optical network with the data. Detectors measure selected outputs. Each detection pattern induces a different transformation on the remaining modes. For an auxiliary input $$\lvert a\rangle$$, interferometer $$U$$, and detector outcome $$m$$, the conditional operator is <d-cite key="knill2001klm"></d-cite>

$$
K_m=\langle m\rvert U\lvert a\rangle,\qquad
p_m=\lVert K_m\lvert\psi\rangle\rVert^2.
$$

A pattern is useful if $$K_m$$ implements the desired operation up to normalization and a known correction. A classical controller can choose the correction using the recorded outcome. The computation must also specify what to do with every other pattern. Some failures consume the input, so simply trying the same unknown qubit again may be impossible.

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:720px;">
  <svg viewBox="0 0 720 340" role="img" aria-label="A measurement-induced two-qubit entangling gate on dual-rail photonic qubits. Two data qubits, each a single photon in superposition over its pair of rails, enter a linear-optics network together with two ancilla helper photons. Inside the network, beam splitters mix the rails, including a coupling between a data rail and an ancilla rail. The two ancilla modes leave the network into photon-number detectors; their clicks feed forward classically to a phase correction on the data rails. The two data qubits emerge entangled, but only when the detectors herald success, with probability less than one." style="width:100%; height:auto; font-family:sans-serif;">
    <defs>
      <marker id="p1a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="currentColor"/></marker>
    </defs>
    <!-- qubit 1 rails in -->
    <line x1="60" y1="68" x2="250" y2="68" stroke="currentColor" stroke-width="1.6"/>
    <line x1="60" y1="100" x2="250" y2="100" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="98" cy="68" r="7" fill="#14b8a6" fill-opacity="0.16" stroke="#14b8a6" stroke-width="1.7"/>
    <circle cx="98" cy="100" r="7" fill="#14b8a6" fill-opacity="0.16" stroke="#14b8a6" stroke-width="1.7"/>
    <path d="M84 68 Q76 84 84 100" fill="none" stroke="#14b8a6" stroke-width="1.2" opacity="0.75"/>
    <text x="60" y="54" fill="#14b8a6" font-size="12">qubit 1 &#160; &#x3B1;|10&#x27E9;+&#x3B2;|01&#x27E9;</text>
    <text x="52" y="72" fill="currentColor" font-size="10" text-anchor="end">a&#8321;</text>
    <text x="52" y="104" fill="currentColor" font-size="10" text-anchor="end">b&#8321;</text>
    <!-- qubit 2 rails in -->
    <line x1="60" y1="150" x2="250" y2="150" stroke="currentColor" stroke-width="1.6"/>
    <line x1="60" y1="182" x2="250" y2="182" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="98" cy="150" r="7" fill="#14b8a6" fill-opacity="0.16" stroke="#14b8a6" stroke-width="1.7"/>
    <circle cx="98" cy="182" r="7" fill="#14b8a6" fill-opacity="0.16" stroke="#14b8a6" stroke-width="1.7"/>
    <path d="M84 150 Q76 166 84 182" fill="none" stroke="#14b8a6" stroke-width="1.2" opacity="0.75"/>
    <text x="60" y="136" fill="#14b8a6" font-size="12">qubit 2 &#160; &#x3B3;|10&#x27E9;+&#x3B4;|01&#x27E9;</text>
    <text x="52" y="154" fill="currentColor" font-size="10" text-anchor="end">a&#8322;</text>
    <text x="52" y="186" fill="currentColor" font-size="10" text-anchor="end">b&#8322;</text>
    <!-- ancilla rails in -->
    <line x1="60" y1="235" x2="250" y2="235" stroke="currentColor" stroke-width="1.6"/>
    <line x1="60" y1="270" x2="250" y2="270" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="98" cy="235" r="7" fill="#e0a106" fill-opacity="0.32" stroke="#e0a106" stroke-width="2"/>
    <circle cx="98" cy="270" r="7" fill="#e0a106" fill-opacity="0.32" stroke="#e0a106" stroke-width="2"/>
    <text x="60" y="300" fill="#e0a106" font-size="12">ancilla photons (helpers)</text>
    <!-- network box -->
    <rect x="250" y="50" width="150" height="246" rx="6" fill="none" stroke="#4f7cff" stroke-width="1.8"/>
    <line x1="250" y1="68" x2="400" y2="68" stroke="currentColor" stroke-width="1.6" opacity="0.5"/>
    <line x1="250" y1="100" x2="400" y2="100" stroke="currentColor" stroke-width="1.6" opacity="0.5"/>
    <line x1="250" y1="150" x2="400" y2="150" stroke="currentColor" stroke-width="1.6" opacity="0.5"/>
    <line x1="250" y1="182" x2="400" y2="182" stroke="currentColor" stroke-width="1.6" opacity="0.5"/>
    <line x1="250" y1="235" x2="400" y2="235" stroke="currentColor" stroke-width="1.6" opacity="0.5"/>
    <line x1="250" y1="270" x2="400" y2="270" stroke="currentColor" stroke-width="1.6" opacity="0.5"/>
    <!-- beam-splitter glyphs inside the network -->
    <line x1="284" y1="76" x2="300" y2="92" stroke="currentColor" stroke-width="1.8"/>
    <line x1="318" y1="118" x2="334" y2="132" stroke="currentColor" stroke-width="1.8"/>
    <line x1="292" y1="158" x2="308" y2="174" stroke="currentColor" stroke-width="1.8"/>
    <line x1="306" y1="244" x2="322" y2="261" stroke="currentColor" stroke-width="1.8"/>
    <!-- the crucial data<->ancilla coupling: the gate's one real interaction -->
    <rect x="340" y="200" width="18" height="18" rx="3" fill="#4f7cff" fill-opacity="0.16" stroke="#4f7cff" stroke-width="2.2"/>
    <line x1="343" y1="203" x2="355" y2="215" stroke="currentColor" stroke-width="2"/>
    <line x1="349" y1="200" x2="349" y2="182" stroke="currentColor" stroke-width="1.6"/>
    <line x1="349" y1="218" x2="349" y2="300" stroke="#4f7cff" stroke-width="1.1" stroke-dasharray="4 3"/>
    <text x="349" y="318" fill="#4f7cff" font-size="11" text-anchor="middle">data&#8211;ancilla coupling</text>
    <text x="312" y="62" fill="#4f7cff" font-size="11" text-anchor="middle">linear-optics network</text>
    <!-- data outputs -->
    <line x1="400" y1="68" x2="638" y2="68" stroke="currentColor" stroke-width="1.6"/>
    <line x1="400" y1="100" x2="638" y2="100" stroke="currentColor" stroke-width="1.6"/>
    <line x1="400" y1="150" x2="638" y2="150" stroke="currentColor" stroke-width="1.6"/>
    <line x1="400" y1="182" x2="638" y2="182" stroke="currentColor" stroke-width="1.6"/>
    <!-- correction box across data rails -->
    <rect x="470" y="58" width="34" height="134" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <text x="487" y="130" fill="currentColor" font-size="15" text-anchor="middle">&#x3C6;</text>
    <text x="487" y="50" fill="currentColor" font-size="9.5" text-anchor="middle">correction</text>
    <!-- entanglement bracket on the right -->
    <path d="M636 68 Q652 68 652 125 Q652 182 636 182" fill="none" stroke="#14b8a6" stroke-width="1.8"/>
    <text x="658" y="121" fill="#14b8a6" font-size="11.5">entangled</text>
    <text x="658" y="136" fill="#14b8a6" font-size="11.5">pair</text>
    <!-- ancilla outputs to detectors -->
    <line x1="400" y1="235" x2="452" y2="235" stroke="currentColor" stroke-width="1.6"/>
    <line x1="400" y1="270" x2="452" y2="270" stroke="currentColor" stroke-width="1.6"/>
    <path d="M452 224 L452 246 L476 235 Z" fill="#e0a106" fill-opacity="0.25" stroke="#e0a106" stroke-width="1.8"/>
    <path d="M452 259 L452 281 L476 270 Z" fill="#e0a106" fill-opacity="0.25" stroke="#e0a106" stroke-width="1.8"/>
    <text x="461" y="239" fill="#e0a106" font-size="12" text-anchor="middle">D</text>
    <text x="461" y="274" fill="#e0a106" font-size="12" text-anchor="middle">D</text>
    <text x="452" y="302" fill="#e0a106" font-size="11">photon-number detection</text>
    <!-- feed-forward from both detectors up into the correction box -->
    <line x1="476" y1="235" x2="487" y2="235" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.9"/>
    <polyline points="476,270 487,270 487,193" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4" marker-end="url(#p1a)" opacity="0.9"/>
    <text x="497" y="214" fill="currentColor" font-size="11" text-anchor="start">feed-forward</text>
    <text x="656" y="206" fill="currentColor" font-size="11.5" text-anchor="start">heralded</text>
    <text x="656" y="222" fill="currentColor" font-size="11.5" text-anchor="start">p &lt; 1</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 1.</b> A schematic heralded gate. The detectors measure auxiliary modes, and their pattern selects a transformation on the data. The drawing shows the information flow through the gate. <d-cite key="knill2001klm"></d-cite></figcaption>
</figure>

### Building larger states by fusion

Measurement-based computation starts from an entangled resource. We measure individual qubits, using earlier outcomes to choose later measurement bases. A graph represents the resource, with vertices for qubits and edges for entangling operations used in its preparation. <d-cite key="raussendorf2001oneway"></d-cite>

**Fusion** combines smaller resources by making a joint measurement on selected photons. The measured photons are consumed, and the outcome determines correlations among the remaining qubits. A fusion-based architecture can incorporate some failed measurements into its decoding procedure. It still needs to know which measurements succeeded, which information was lost, and how often those events occur. <d-cite key="bartolucci2023fusion"></d-cite>

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:700px;">
  <svg viewBox="0 0 720 376" role="img" aria-label="Fusion of two small entangled resource states into a larger cluster state. On the left, resource state A is a small graph of teal nodes joined by edges; on the right, resource state B is a mirror-image small graph. The innermost qubit of each, drawn as a hollow node with an amber cross, is sent into a central fusion measurement, a dashed amber box labelled fusion, approximately a Bell measurement, which consumes both of those photons. A downward arrow leads to a single larger cluster state at the bottom. The two fused photons are gone; their former neighbours are now joined by one new amber edge, leaving six nodes." style="width:100%; height:auto; font-family:sans-serif;">
    <defs>
      <marker id="p2a" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="currentColor"/></marker>
    </defs>
    <!-- resource state A -->
    <text x="160" y="48" fill="#14b8a6" font-size="13" text-anchor="middle">resource state A</text>
    <line x1="120" y1="85" x2="195" y2="110" stroke="currentColor" stroke-width="1.6"/>
    <line x1="120" y1="135" x2="195" y2="110" stroke="currentColor" stroke-width="1.6"/>
    <line x1="195" y1="110" x2="300" y2="110" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="120" cy="85" r="8" fill="#14b8a6" fill-opacity="0.30" stroke="#14b8a6" stroke-width="2"/>
    <circle cx="120" cy="135" r="8" fill="#14b8a6" fill-opacity="0.30" stroke="#14b8a6" stroke-width="2"/>
    <circle cx="195" cy="110" r="8" fill="#14b8a6" fill-opacity="0.30" stroke="#14b8a6" stroke-width="2"/>
    <!-- A's fused qubit: consumed (hollow + amber cross) -->
    <circle cx="300" cy="110" r="9" fill="none" stroke="#14b8a6" stroke-width="1.6" opacity="0.7"/>
    <line x1="294" y1="104" x2="306" y2="116" stroke="#e0a106" stroke-width="1.8"/>
    <line x1="294" y1="116" x2="306" y2="104" stroke="#e0a106" stroke-width="1.8"/>
    <!-- resource state B (mirror) -->
    <text x="560" y="48" fill="#14b8a6" font-size="13" text-anchor="middle">resource state B</text>
    <line x1="600" y1="85" x2="525" y2="110" stroke="currentColor" stroke-width="1.6"/>
    <line x1="600" y1="135" x2="525" y2="110" stroke="currentColor" stroke-width="1.6"/>
    <line x1="525" y1="110" x2="420" y2="110" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="600" cy="85" r="8" fill="#14b8a6" fill-opacity="0.30" stroke="#14b8a6" stroke-width="2"/>
    <circle cx="600" cy="135" r="8" fill="#14b8a6" fill-opacity="0.30" stroke="#14b8a6" stroke-width="2"/>
    <circle cx="525" cy="110" r="8" fill="#14b8a6" fill-opacity="0.30" stroke="#14b8a6" stroke-width="2"/>
    <!-- B's fused qubit: consumed (hollow + amber cross) -->
    <circle cx="420" cy="110" r="9" fill="none" stroke="#14b8a6" stroke-width="1.6" opacity="0.7"/>
    <line x1="414" y1="104" x2="426" y2="116" stroke="#e0a106" stroke-width="1.8"/>
    <line x1="414" y1="116" x2="426" y2="104" stroke="#e0a106" stroke-width="1.8"/>
    <!-- fusion measurement box -->
    <line x1="309" y1="110" x2="330" y2="110" stroke="#e0a106" stroke-width="1.8" stroke-dasharray="4 3"/>
    <line x1="390" y1="110" x2="411" y2="110" stroke="#e0a106" stroke-width="1.8" stroke-dasharray="4 3"/>
    <rect x="330" y="86" width="60" height="48" rx="5" fill="#e0a106" fill-opacity="0.08" stroke="#e0a106" stroke-width="1.8" stroke-dasharray="5 4"/>
    <text x="360" y="108" fill="#e0a106" font-size="12.5" text-anchor="middle">fusion</text>
    <text x="360" y="124" fill="#e0a106" font-size="9.5" text-anchor="middle">&#8776; Bell meas.</text>
    <text x="360" y="156" fill="#e0a106" font-size="10.5" text-anchor="middle">both photons consumed</text>
    <!-- arrow down -->
    <line x1="360" y1="166" x2="360" y2="214" stroke="currentColor" stroke-width="1.6" marker-end="url(#p2a)"/>
    <text x="360" y="240" fill="currentColor" font-size="13" text-anchor="middle" font-weight="600">one larger cluster state</text>
    <!-- merged cluster bottom: 6 surviving nodes, neighbours welded -->
    <line x1="150" y1="290" x2="220" y2="310" stroke="currentColor" stroke-width="1.6"/>
    <line x1="150" y1="330" x2="220" y2="310" stroke="currentColor" stroke-width="1.6"/>
    <line x1="220" y1="310" x2="500" y2="310" stroke="#e0a106" stroke-width="2.8"/>
    <line x1="500" y1="310" x2="570" y2="290" stroke="currentColor" stroke-width="1.6"/>
    <line x1="500" y1="310" x2="570" y2="330" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="150" cy="290" r="8" fill="#14b8a6" fill-opacity="0.30" stroke="#14b8a6" stroke-width="2"/>
    <circle cx="150" cy="330" r="8" fill="#14b8a6" fill-opacity="0.30" stroke="#14b8a6" stroke-width="2"/>
    <circle cx="220" cy="310" r="8" fill="#14b8a6" fill-opacity="0.30" stroke="#14b8a6" stroke-width="2"/>
    <circle cx="500" cy="310" r="8" fill="#14b8a6" fill-opacity="0.30" stroke="#14b8a6" stroke-width="2"/>
    <circle cx="570" cy="290" r="8" fill="#14b8a6" fill-opacity="0.30" stroke="#14b8a6" stroke-width="2"/>
    <circle cx="570" cy="330" r="8" fill="#14b8a6" fill-opacity="0.30" stroke="#14b8a6" stroke-width="2"/>
    <text x="360" y="300" fill="#e0a106" font-size="10.5" text-anchor="middle">new link</text>
    <text x="360" y="360" fill="currentColor" font-size="12" text-anchor="middle">8 photons in &#183; 2 fused &#183; 6 remain</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 2.</b> In this successful example, two four-photon resources contribute one photon each to a joint measurement. Six photons remain. The new graph depends on the input states and fusion rule, up to known local corrections.</figcaption>
</figure>

An often-quoted 50% bound concerns unambiguous discrimination of four equally likely Bell states using a particular class of passive linear-optical analyzers with auxiliary modes in the vacuum. It is a bound on the probability of identifying the Bell state under those assumptions. Supplying additional non-vacuum resources changes the problem. A 50% success probability also says nothing about the fidelity of the successful outcomes. <d-cite key="calsamiglia2001bellanalyzer,bartolucci2023fusion"></d-cite>

## Accounting for every photon

Suppose the source delivers the requested photon with probability 0.80. Coupling, transmission, and detection then succeed with conditional probabilities 0.90, 0.95, and 0.98. For these illustrative inputs, the probability of detecting one photon is

$$
\eta=0.80\times0.90\times0.95\times0.98\approx0.670.
$$

If two independent arms have this efficiency and the chosen analyzer succeeds half the time when both photons arrive, the per-attempt probability of a useful pattern is $$\eta^2/2\approx0.225$$. If a larger experiment required ten independent detections with that same efficiency and no recovery, the probability of getting all ten would be only $$\eta^{10}\approx0.018$$.

This is a budgeting example. Real architectures can prepare resources in parallel, switch successful ones into the circuit, or tolerate missing measurements with a code. Those solutions add optical paths, delays, switches, or additional photons. The relevant quantity is the rate of accepted logical operations after those costs. <d-cite key="bartolucci2023fusion"></d-cite>

Three measurements from the same integrated photonics study help locate the bottleneck. <d-cite key="psiquantum2025omega"></d-cite>

- **Source matching.** The PsiQuantum team reported 99.50% ± 0.25% Hong–Ou–Mandel visibility between independent sources. Visibility quantifies interference contrast.
- **Fusion.** The same paper reported 99.22% ± 0.12% two-qubit fusion fidelity conditional on detection. This describes the accepted events.
- **Transmission.** The reported chip-to-chip qubit interconnect fidelity was 99.72% ± 0.04%, again conditional on detection. The paper explicitly excludes loss from these conditional benchmarks.

A November 2026 modeling preprint by Hakem and colleagues asks whether a code that improves loss tolerance will also tolerate imperfectly matched photons. In their simulated six-ring fusion network, the result depended on how the resource states were prepared. For the all-photonic construction they studied, the encoded scheme had a lower distinguishability threshold. The conclusion is specific to the construction and noise model, but the design lesson is general. Include state preparation when evaluating the code. <d-cite key="hakem2026fusion"></d-cite>

## What large optical experiments demonstrate

**Sampling.** In Gaussian boson sampling, squeezed optical states pass through an interferometer and the detectors record photon-number patterns. Liu and colleagues reported an experiment in *Nature* in 2026 with 1,024 squeezed inputs, 8,176 modes, and detection events involving up to 3,050 photons. These describe input states, available modes, and detections, respectively. None counts logical qubits running a universal algorithm. <d-cite key="liu2026jiuzhang4"></d-cite>

A computational advantage claim also depends on the classical comparison. Loss can make some experimental distributions easier to approximate. Oh and colleagues developed a classical method exploiting that effect, and the later experimental paper tested against such approaches. To compare estimates, check which distribution is targeted, what approximation error is allowed, and which validation statistics the samples must pass. <d-cite key="oh2024classicalgbs,liu2026jiuzhang4"></d-cite>

**Integration.** In December 2026, Thiel and colleagues reported a wafer-scale platform combining low-loss silicon nitride waveguides with III–V semiconductor layers that provide optical gain and nonlinearity. They measured less than 0.025 dB of loss at an interlayer transition. If ten identical transitions were the only losses in a path, their combined transmission would exceed $$10^{-0.25/10}\approx94.4\%$$. That is useful information for a circuit designer, even though the rest of the optical path remains to be counted. <d-cite key="thiel2026wafer"></d-cite>

## When the qubit leaves the chip

An optical qubit can travel directly through fiber if the wavelength and mode are compatible. Photons emitted by some memories need frequency conversion. Superconducting circuits face the additional task of bridging the microwave and optical domains. Each interface introduces its own efficiency and noise budget. <d-cite key="lauk2020transduction,knaut2024telecom,covey2025telecom"></d-cite>

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:700px;">
  <svg viewBox="0 0 720 360" role="img" aria-label="How each platform gets a qubit into an optical fiber. Top row: a superconducting qubit, carrying about 5 gigahertz microwave information, must pass through a microwave-to-optical transducer box, which can introduce loss and noise, before it can enter the telecom fiber drawn in blue. Middle row: a trapped ion or neutral atom must emit and collect a photon, possibly with frequency conversion, before the fiber. Bottom row: a photonic qubit, drawn in teal, runs straight into the telecom fiber with no intermediate box, assuming compatible optical modes." style="width:100%; height:auto; font-family:sans-serif;">
    <defs>
      <marker id="p3a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="currentColor"/></marker>
      <marker id="p3b" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#4f7cff"/></marker>
    </defs>
    <text x="360" y="26" fill="currentColor" font-size="14" text-anchor="middle" font-weight="600">Getting a qubit into an optical fiber</text>
    <!-- row 1: superconducting -->
    <rect x="24" y="58" width="150" height="48" rx="6" fill="none" stroke="currentColor" stroke-width="1.7"/>
    <text x="99" y="79" fill="currentColor" font-size="12" text-anchor="middle">Superconducting</text>
    <text x="99" y="95" fill="currentColor" font-size="10" text-anchor="middle">~5 GHz microwave</text>
    <line x1="174" y1="82" x2="214" y2="82" stroke="currentColor" stroke-width="1.6" marker-end="url(#p3a)"/>
    <rect x="220" y="56" width="168" height="52" rx="6" fill="#e0a106" fill-opacity="0.08" stroke="#e0a106" stroke-width="1.8"/>
    <text x="304" y="77" fill="#e0a106" font-size="11.5" text-anchor="middle">microwave&#8594;optical transducer</text>
    <text x="304" y="95" fill="#ef4444" font-size="10.5" text-anchor="middle">loss and added noise</text>
    <line x1="388" y1="82" x2="430" y2="82" stroke="currentColor" stroke-width="1.6" marker-end="url(#p3a)"/>
    <path d="M432 82 H684" fill="none" stroke="#4f7cff" stroke-width="2.4" marker-end="url(#p3b)"/>
    <text x="556" y="74" fill="#4f7cff" font-size="10.5" text-anchor="middle">telecom fiber</text>
    <!-- row 2: ion / atom -->
    <rect x="24" y="160" width="150" height="48" rx="6" fill="none" stroke="currentColor" stroke-width="1.7"/>
    <text x="99" y="181" fill="currentColor" font-size="12" text-anchor="middle">Trapped ion /</text>
    <text x="99" y="197" fill="currentColor" font-size="12" text-anchor="middle">neutral atom</text>
    <line x1="174" y1="184" x2="214" y2="184" stroke="currentColor" stroke-width="1.6" marker-end="url(#p3a)"/>
    <rect x="220" y="158" width="168" height="52" rx="6" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <text x="304" y="179" fill="currentColor" font-size="11.5" text-anchor="middle">emit + collect a photon</text>
    <text x="304" y="197" fill="currentColor" font-size="10" text-anchor="middle" opacity="0.8">may need conversion</text>
    <line x1="388" y1="184" x2="430" y2="184" stroke="currentColor" stroke-width="1.6" marker-end="url(#p3a)"/>
    <path d="M432 184 H684" fill="none" stroke="#4f7cff" stroke-width="2.4" marker-end="url(#p3b)"/>
    <!-- row 3: photonic -->
    <rect x="24" y="262" width="150" height="48" rx="6" fill="none" stroke="#14b8a6" stroke-width="2"/>
    <text x="99" y="283" fill="#14b8a6" font-size="12" text-anchor="middle">Photonic</text>
    <text x="99" y="299" fill="#14b8a6" font-size="10" text-anchor="middle">the qubit is the photon</text>
    <path d="M174 286 H684" fill="none" stroke="#4f7cff" stroke-width="2.4" marker-end="url(#p3b)"/>
    <text x="430" y="277" fill="#14b8a6" font-size="11.5" text-anchor="middle">direct coupling at a compatible wavelength</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 3.</b> Three possible routes to telecom fiber. The bottom row assumes a source that already emits in a suitable optical band. Fiber coupling, propagation, and detection still contribute loss.</figcaption>
</figure>

In a network, one node may have to hold a successful state while another repeats a failed attempt. A delay line buys a fixed amount of time at a cost in transmission. A matter memory can offer a variable wait at a cost in coherence. The [trapped-ion](/blog/2026/trapped-ion-qubits/) and [diamond memory](/blog/2026/other-qubit-platforms/) experiments illustrate how to measure that tradeoff.

---

**[Series overview](/blog/2026/how-to-build-a-quantum-computer/)** · [Superconducting](/blog/2026/superconducting-qubits/) · [Trapped ion](/blog/2026/trapped-ion-qubits/) · [Neutral atom](/blog/2026/neutral-atom-qubits/) · [Photonic](/blog/2026/photonic-qubits/) · [Other platforms](/blog/2026/other-qubit-platforms/)
