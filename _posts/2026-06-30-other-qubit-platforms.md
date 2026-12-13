---
layout: distill
title: "Silicon spins, Majorana devices, and diamond memories"
description: "Three experimental questions about solid-state qubits. Can we move a spin, protect an encoding, or entangle two memories over fiber?"
date: 2026-06-30
tags: quantum spin-qubits topological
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
    note: "Added 2026 spin transport and logical gate results, covered the exchange on topological evidence, and distinguished diamond networking protocols."
  - version: "1.1"
    date: 2026-07-01
    note: "Three-round editorial and fact-check revision: deeper mechanisms and figures, tightened prose, and primary-source verification of every quantitative claim."
  - version: "1.0"
    date: 2026-06-30
    note: "Initial publication."
toc:
  - name: "Controlling a spin in silicon"
  - name: "Moving spins between registers"
  - name: "What a Majorana device must demonstrate"
  - name: "Linking diamond memories with light"
  - name: "Choosing the next experiment"
---

*Part of the [How to Build a Quantum Computer](/blog/2026/how-to-build-a-quantum-computer/) series.*

How do you connect two qubits a micrometer apart? In a semiconductor, one answer is to move the electrons carrying the information. What if the separation is a city? A defect in diamond can couple a stationary memory to a traveling photon. A third approach deliberately separates parts of an encoding in the hope of making the information less sensitive to a local disturbance.

All three ideas involve distance, but they use it in different ways. The experiments to look for are a gate after transport, evidence of protection against local noise, and entanglement between remote memories. <d-cite key="matsumoto2026mobile,kitaev2001unpaired,knaut2024telecom"></d-cite>

## Controlling a spin in silicon

A quantum dot confines an electron in a region small enough that its orbital energies are discrete. A magnetic field separates two electron spin states. We can use those states as $$\lvert0\rangle$$ and $$\lvert1\rangle$$ while keeping the electron in the same orbital. In a gate-defined device, voltages set the dot’s location, occupancy, and coupling to nearby dots. <d-cite key="loss1998quantumdots,burkard2023spin"></d-cite>

The spin splitting is approximately $$hf_Z=\lvert g\rvert\mu_B B$$, where $$g$$ is the effective spin factor, $$\mu_B$$ the Bohr magneton, and $$B$$ the applied field. An oscillating magnetic field near $$f_Z$$ can rotate the spin. Another option is to move the electron electrically through a magnetic-field gradient. The moving electron experiences an oscillating field even though the magnet stays fixed. <d-cite key="burkard2023spin,noiri2022fast"></d-cite>

Silicon helps because its common isotope silicon-28 has zero nuclear spin. Isotopic enrichment reduces fluctuations from surrounding nuclear spins. Electrical noise can still shift the electron’s position and change the magnetic field it experiences. The control mechanism gives us a useful clue about which noise to measure. <d-cite key="burkard2023spin"></d-cite>

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:720px;">
  <svg viewBox="0 0 720 320" role="img" aria-label="A gate-defined silicon quantum-dot spin qubit. A layered Si/SiGe heterostructure is drawn in cross-section, with a buried isotopically purified silicon-28 quantum well. Two metal plunger gates and a barrier gate sit on top; the plunger voltages pinch out two adjacent single-electron dots, one with an up spin labelled the zero state and one with a down spin labelled the one state. Lowering the central barrier gate turns on a short-range Heisenberg exchange J between the two neighbouring dots, the two-qubit gate." style="width:100%; height:auto; font-family:sans-serif;">
    <defs>
      <marker id="sqSpin" markerUnits="userSpaceOnUse" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse"><path d="M0 0 L7 3.5 L0 7 Z" fill="#14b8a6"/></marker>
      <marker id="sqJ" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto-start-reverse"><path d="M0 0 L9 4.5 L0 9 Z" fill="#4f7cff"/></marker>
    </defs>
    <text x="360" y="32" fill="currentColor" font-size="12.5" text-anchor="middle">Plunger gates set dot occupancy. The central barrier tunes exchange J.</text>
    <!-- gate stack: plunger, barrier, plunger -->
    <rect x="312" y="60" width="36" height="22" rx="2" fill="#e0a106" fill-opacity="0.18" stroke="#e0a106" stroke-width="1.8"/>
    <rect x="352" y="60" width="36" height="22" rx="2" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.6"/>
    <rect x="392" y="60" width="36" height="22" rx="2" fill="#e0a106" fill-opacity="0.18" stroke="#e0a106" stroke-width="1.8"/>
    <text x="330" y="96" fill="#e0a106" font-size="10" text-anchor="middle">plunger</text>
    <text x="370" y="96" fill="currentColor" font-size="10" text-anchor="middle">barrier</text>
    <text x="410" y="96" fill="#e0a106" font-size="10" text-anchor="middle">plunger</text>
    <!-- barrier-gate-to-J connector -->
    <line x1="370" y1="82" x2="370" y2="156" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.45"/>
    <!-- heterostructure cross-section -->
    <rect x="150" y="120" width="440" height="22" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
    <rect x="150" y="142" width="440" height="42" fill="#14b8a6" fill-opacity="0.10" stroke="#14b8a6" stroke-width="1.4"/>
    <rect x="150" y="184" width="440" height="22" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.1"/>
    <text x="600" y="135" fill="currentColor" font-size="11" text-anchor="start">SiGe</text>
    <text x="600" y="167" fill="#14b8a6" font-size="11" text-anchor="start">&#178;&#8312;Si well</text>
    <text x="600" y="199" fill="currentColor" font-size="11" text-anchor="start">SiGe</text>
    <!-- dot 1 electron, spin up -->
    <circle cx="330" cy="163" r="14" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.4"/>
    <circle cx="330" cy="163" r="12" fill="#14b8a6" fill-opacity="0.5" stroke="#14b8a6" stroke-width="2.4"/>
    <line x1="330" y1="175" x2="330" y2="151" stroke="#14b8a6" stroke-width="1.6" marker-end="url(#sqSpin)"/>
    <!-- dot 2 electron, spin down -->
    <circle cx="410" cy="163" r="14" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.4"/>
    <circle cx="410" cy="163" r="12" fill="#14b8a6" fill-opacity="0.5" stroke="#14b8a6" stroke-width="2.4"/>
    <line x1="410" y1="151" x2="410" y2="175" stroke="#14b8a6" stroke-width="1.6" marker-end="url(#sqSpin)"/>
    <!-- short-range exchange J through the barrier -->
    <line x1="346" y1="163" x2="394" y2="163" stroke="#4f7cff" stroke-width="2" stroke-dasharray="4 3" marker-start="url(#sqJ)" marker-end="url(#sqJ)"/>
    <text x="360" y="232" fill="#4f7cff" font-size="12.5" text-anchor="middle">tunable exchange J  &#8594;  &#8730;SWAP (two-qubit gate)</text>
    <text x="330" y="258" fill="#14b8a6" font-size="12" text-anchor="middle">|&#8593;&#x27E9; = |0&#x27E9;</text>
    <text x="410" y="258" fill="#14b8a6" font-size="12" text-anchor="middle">|&#8595;&#x27E9; = |1&#x27E9;</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 1.</b> Two electrons occupy neighboring dots. The outer electrodes help set the electron number and the central electrode controls the barrier. Changing the overlap of the electronic wavefunctions changes the exchange interaction.</figcaption>
</figure>

### How exchange gives a two-qubit gate

When nearby electrons can tunnel between dots, their spin singlet and triplet states generally acquire different energies. In a simple isotropic model, ignoring other interactions and using dimensionless spin operators, <d-cite key="loss1998quantumdots,burkard2023spin"></d-cite>

$$
H_{\rm ex}=J(t)\,\mathbf S_1\cdot\mathbf S_2,
\qquad \mathbf S_i=\boldsymbol{\sigma}_i/2.
$$

The singlet and triplet energies are $$-3J/4$$ and $$J/4$$. An exchange pulse therefore accumulates a relative phase $$\theta=\int J(t)\,dt/\hbar$$. At $$\theta=\pi$$ the operation swaps the spins up to a global phase. Half that pulse area gives a square root of SWAP, which can entangle an initially separable pair. The useful quantity to calibrate is the area under the exchange pulse.

Noiri and colleagues reported a two-qubit gate fidelity of 99.5% using fast electrical control in silicon. A larger array raises a different question. Can a controller reproduce those pulse areas across many pairs, even when neighboring gates change the electrostatic landscape? <d-cite key="noiri2022fast,burkard2023spin"></d-cite>

## Moving spins between registers

One way to avoid a long sequence of SWAP gates is to translate the potential well that holds a carrier. Three results from 2026 distinguish mobility, interconnects, and logical control.

**A gate after transport.** Matsumoto and colleagues moved two electron spins by 120 nm each toward a common interaction region. They reported about 99% average two-qubit gate fidelity. In a separate experiment over 320 nm, they reported an average fidelity of 87% for conditional, postselected teleportation. The latter number describes accepted trials of a more complex protocol. <d-cite key="matsumoto2026mobile"></d-cite>

**A connection between registers.** In December, Ademi and colleagues reported shuttling hole spins in germanium between registers separated by more than a micrometer in about 100 ns. They compensated for spin rotations during motion and verified entanglement between registers by state tomography. This is evidence for a local on-chip link in a different semiconductor system. <d-cite key="ademi2026registers"></d-cite>

**Logical control in silicon.** Zhang and colleagues used a phosphorus donor cluster to encode two logical qubits in four physical qubits with a distance-two code. They demonstrated a logical gate set including a measurement-based T gate. The code can detect an arbitrary single-qubit error. Correcting any such error at an unknown location would require greater distance. <d-cite key="zhang2026silicon"></d-cite>

These experiments use different carriers and devices. Combining their best numbers into a specification for one processor would hide the integration challenge.

## What a Majorana device must demonstrate

A Majorana zero mode is a predicted low-energy excitation of certain superconducting systems. In an idealized wire, a mode at each end forms a single fermionic degree of freedom. If the two Majorana operators are $$\gamma_1$$ and $$\gamma_2$$, one may define <d-cite key="kitaev2001unpaired,hassler2014majorana"></d-cite>

$$
c=\frac{\gamma_1+i\gamma_2}{2},
\qquad i\gamma_1\gamma_2=2c^\dagger c-1.
$$

The pair distinguishes two occupation numbers with opposite fermion parity. If the device must stay in a fixed total parity sector, these two occupations alone cannot be the two states of the qubit. A common proposal uses **four modes**. With even total parity, for example, the two fermion occupations can be $$\lvert00\rangle$$ or $$\lvert11\rangle$$. A joint measurement of a pair can then reveal a logical observable. <d-cite key="hassler2014majorana"></d-cite>

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:720px;">
  <svg viewBox="0 0 720 320" role="img" aria-label="A topological-superconductor nanowire. A semiconductor nanowire lies under a superconducting shell. Two Majorana zero modes, drawn as two identical teal discs, sit at the two ends of the wire and are tied together as two halves of one shared fermion mode. A pair of modes defines one fermion occupation. The drawing illustrates suppressed overlap of distant modes in the ideal parity-conserving model." style="width:100%; height:auto; font-family:sans-serif;">
    <defs>
      <marker id="tpNoise" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 Z" fill="#ef4444"/></marker>
    </defs>
    <!-- superconductor shell -->
    <rect x="150" y="120" width="420" height="26" rx="4" fill="#4f7cff" fill-opacity="0.12" stroke="#4f7cff" stroke-width="1.6"/>
    <text x="360" y="112" fill="#4f7cff" font-size="12" text-anchor="middle">superconductor</text>
    <!-- semiconductor nanowire -->
    <rect x="150" y="146" width="420" height="30" rx="6" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.6"/>
    <text x="360" y="166" fill="currentColor" font-size="12.5" text-anchor="middle">semiconductor nanowire (length L)</text>
    <!-- parity tie: two halves of one fermion -->
    <path d="M150 178 Q 360 200 570 178" fill="none" stroke="#14b8a6" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.75"/>
    <text x="360" y="214" fill="#14b8a6" font-size="12" text-anchor="middle">one shared fermion mode  c = &#189;(&#947;&#8321; + i&#947;&#8322;)</text>
    <!-- both Majoranas identical teal -->
    <circle cx="150" cy="161" r="14" fill="#14b8a6" fill-opacity="0.35" stroke="#14b8a6" stroke-width="2.4"/>
    <text x="150" y="200" fill="#14b8a6" font-size="13" text-anchor="middle">&#947;&#8321;</text>
    <circle cx="570" cy="161" r="14" fill="#14b8a6" fill-opacity="0.35" stroke="#14b8a6" stroke-width="2.4"/>
    <text x="570" y="200" fill="#14b8a6" font-size="13" text-anchor="middle">&#947;&#8322;</text>
    <text x="360" y="236" fill="currentColor" font-size="12.5" text-anchor="middle">pair parity measures the occupation of this mode</text>
    <!-- local noise, blocked -->
    <text x="150" y="84" fill="#ef4444" font-size="11.5" text-anchor="middle">local noise</text>
    <path d="M126 92 q 8 -9 16 0 q 8 9 16 0" fill="none" stroke="#ef4444" stroke-width="2"/>
    <line x1="150" y1="100" x2="150" y2="128" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#tpNoise)"/>
    <line x1="143" y1="131" x2="157" y2="145" stroke="#ef4444" stroke-width="2.4"/>
    <line x1="157" y1="131" x2="143" y2="145" stroke="#ef4444" stroke-width="2.4"/>
    <!-- protection note -->
    <text x="360" y="270" fill="currentColor" font-size="12.5" text-anchor="middle">splitting &#8764; e<tspan dy="-5" font-size="9">&#8722;L/&#958;</tspan><tspan dy="5"> for a long, ideal wire</tspan></text>
    <text x="360" y="296" fill="#ef4444" font-size="11.5" text-anchor="middle" font-style="italic">A fixed-parity qubit uses two such pairs.</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 2.</b> One pair of end modes in an idealized topological wire. Their overlap can fall exponentially with wire length. A fixed-parity qubit requires an additional pair, and processes that change the parity can still cause errors.</figcaption>
</figure>

In the ideal model, a local disturbance near one end has little ability to distinguish the two encoded states. The energy splitting from overlapping end modes has an envelope proportional to $$e^{-L/\xi}$$, with wire length $$L$$ and localization length $$\xi$$. This argument assumes a suitable gapped phase and parity-preserving disturbances. An unwanted quasiparticle entering the device can change its parity, a process called poisoning. <d-cite key="kitaev2001unpaired,hassler2014majorana,aghaee2026tetron"></d-cite>

### Readout, topology, and protection

These words describe different claims, each with its own experimental test.

1. **Readout.** Can the apparatus distinguish parity in a single measurement? The 2025 InAs–Al paper reports interferometric single-shot parity measurements. This is an ingredient for a measurement-based device. <d-cite key="microsoft2025parity"></d-cite>
2. **Topology.** Does the measured system occupy the required topological phase? Legg questioned the robustness of the transport-based protocol used to infer a topological gap. The Microsoft Quantum authors published a reply in the same 2026 issue of *Nature*. The two papers address how to interpret the transport evidence. <d-cite key="aghaee2023topogap,legg2025comment,microsoft2026reply"></d-cite>
3. **Protection.** Does a controlled change, such as increasing mode separation, suppress logical errors in the predicted way while the device can still be initialized, operated, and measured? This would directly test the engineering benefit of the encoding.

A 2026 *Physical Review A* paper by Aghaee and colleagues reports parity-switching times of about 14.5 microseconds and 12.4 milliseconds in two interferometer loops designed for X and Z measurements. The authors attribute the difference to distinct switching mechanisms. These times describe how often measured parity changes in each loop. Neither is a measurement of the coherence time of an arbitrary protected superposition. <d-cite key="aghaee2026tetron"></d-cite>

## Linking diamond memories with light

A negatively charged nitrogen-vacancy (NV) center consists of a substitutional nitrogen atom next to a missing carbon atom in diamond, with an extra electron. Its electronic ground state has spin one. Two of the spin sublevels can serve as a qubit. Under green excitation the fluorescence depends on the spin state, so photon counts give a statistical readout. Nearby nuclear spins can act as additional memories. <d-cite key="doherty2013nv,bradley2019tenqubit"></d-cite>

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:720px;">
  <svg viewBox="0 0 720 360" role="img" aria-label="A nitrogen-vacancy centre in diamond and how it networks. Panel A, the qubit and optical readout: a nitrogen-vacancy defect in the diamond lattice is excited by a green 532 nanometre laser and emits red fluorescence; the spin state m sub s equals 0, the zero state, glows bright while m sub s equals minus 1, the one state, stays dim, so counting red photons reads the spin. Panel B, networking: a photon from either NV node reaches a beam splitter. In the single-excitation limit, one detection can herald spin entanglement." style="width:100%; height:auto; font-family:sans-serif;">
    <defs>
      <marker id="nvBlue" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 Z" fill="#4f7cff"/></marker>
      <marker id="nvRed" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 Z" fill="#ef4444"/></marker>
      <marker id="nvTeal" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto-start-reverse"><path d="M0 0 L9 4.5 L0 9 Z" fill="#14b8a6"/></marker>
    </defs>
    <line x1="360" y1="44" x2="360" y2="334" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5" opacity="0.25"/>
    <!-- PANEL A: qubit + optical readout -->
    <text x="180" y="30" fill="currentColor" font-size="13" font-weight="700" text-anchor="middle">A &#183; the qubit &amp; optical readout</text>
    <circle cx="60" cy="92" r="5" fill="currentColor" fill-opacity="0.45"/>
    <circle cx="60" cy="172" r="5" fill="currentColor" fill-opacity="0.45"/>
    <circle cx="150" cy="172" r="5" fill="currentColor" fill-opacity="0.45"/>
    <line x1="105" y1="132" x2="60" y2="92" stroke="currentColor" stroke-width="1.2" opacity="0.35"/>
    <line x1="105" y1="132" x2="60" y2="172" stroke="currentColor" stroke-width="1.2" opacity="0.35"/>
    <line x1="105" y1="132" x2="150" y2="172" stroke="currentColor" stroke-width="1.2" opacity="0.35"/>
    <line x1="105" y1="132" x2="150" y2="92" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.45"/>
    <circle cx="105" cy="132" r="10" fill="currentColor" fill-opacity="0.15" stroke="currentColor" stroke-width="2"/>
    <text x="105" y="136" fill="currentColor" font-size="10" text-anchor="middle">N</text>
    <circle cx="150" cy="92" r="9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 2.5"/>
    <text x="150" y="96" fill="currentColor" font-size="9.5" text-anchor="middle">V</text>
    <text x="100" y="200" fill="currentColor" font-size="11" text-anchor="middle">N&#8211;V center in diamond</text>
    <line x1="206" y1="172" x2="124" y2="138" stroke="#14b8a6" stroke-width="2" marker-end="url(#nvTeal)"/>
    <text x="214" y="182" fill="#14b8a6" font-size="10" text-anchor="start">green laser</text>
    <text x="214" y="194" fill="#14b8a6" font-size="9.5" text-anchor="start">(532 nm)</text>
    <path d="M122 124 q 14 -12 26 -4 q 12 8 24 -6 q 10 -10 22 -4" fill="none" stroke="#ef4444" stroke-width="2" marker-end="url(#nvRed)"/>
    <text x="222" y="96" fill="#ef4444" font-size="10" text-anchor="start">red fluorescence</text>
    <text x="180" y="240" fill="currentColor" font-size="11.5" font-weight="700" text-anchor="middle">spin-dependent fluorescence</text>
    <text x="48" y="273" fill="currentColor" font-size="11" text-anchor="start">m<tspan dy="3" font-size="8">s</tspan><tspan dy="-3">=0 = |0&#x27E9;</tspan></text>
    <circle cx="232" cy="268" r="9" fill="#ef4444" fill-opacity="0.85"/>
    <text x="248" y="272" fill="#ef4444" font-size="10.5" text-anchor="start">glows bright</text>
    <text x="48" y="313" fill="currentColor" font-size="11" text-anchor="start">m<tspan dy="3" font-size="8">s</tspan><tspan dy="-3">=&#8722;1 = |1&#x27E9;</tspan></text>
    <circle cx="232" cy="308" r="9" fill="#ef4444" fill-opacity="0.25" stroke="#ef4444" stroke-width="1" stroke-opacity="0.5"/>
    <text x="248" y="312" fill="#ef4444" font-size="10.5" text-anchor="start">stays dim</text>
    <text x="180" y="346" fill="currentColor" font-size="11" font-style="italic" text-anchor="middle">count the red photons &#8594; read the spin</text>
    <!-- PANEL B: networking -->
    <text x="540" y="30" fill="currentColor" font-size="13" font-weight="700" text-anchor="middle">B &#183; single-photon heralding</text>
    <path d="M427 126 Q 540 60 657 126" fill="none" stroke="#14b8a6" stroke-width="1.6" stroke-dasharray="6 4" opacity="0.9"/>
    <text x="540" y="52" fill="#14b8a6" font-size="11.5" text-anchor="middle">entangled &#8212; two spins that never met</text>
    <rect x="405" y="128" width="44" height="44" rx="6" fill="currentColor" fill-opacity="0.04" stroke="#14b8a6" stroke-width="1.6"/>
    <line x1="427" y1="164" x2="427" y2="138" stroke="#14b8a6" stroke-width="2.6" marker-end="url(#nvTeal)"/>
    <text x="427" y="190" fill="currentColor" font-size="10.5" text-anchor="middle">NV node A</text>
    <rect x="635" y="128" width="44" height="44" rx="6" fill="currentColor" fill-opacity="0.04" stroke="#14b8a6" stroke-width="1.6"/>
    <line x1="657" y1="138" x2="657" y2="164" stroke="#14b8a6" stroke-width="2.6" marker-end="url(#nvTeal)"/>
    <text x="657" y="190" fill="currentColor" font-size="10.5" text-anchor="middle">NV node B</text>
    <path d="M451 150 q 13 -9 26 0 q 13 9 26 0" fill="none" stroke="#4f7cff" stroke-width="1.8" marker-end="url(#nvBlue)"/>
    <path d="M633 150 q -13 -9 -26 0 q -13 9 -26 0" fill="none" stroke="#4f7cff" stroke-width="1.8" marker-end="url(#nvBlue)"/>
    <text x="488" y="142" fill="#4f7cff" font-size="9.5" text-anchor="middle">path</text>
    <text x="592" y="142" fill="#4f7cff" font-size="9.5" text-anchor="middle">path</text>
    <polygon points="540,136 556,150 540,164 524,150" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="1.4"/>
    <text x="540" y="120" fill="currentColor" font-size="9.5" text-anchor="middle">beam splitter</text>
    <line x1="540" y1="166" x2="540" y2="196" stroke="#4f7cff" stroke-width="1.8" marker-end="url(#nvBlue)"/>
    <rect x="515" y="197" width="50" height="26" rx="3" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.5"/>
    <text x="540" y="214" fill="currentColor" font-size="10.5" text-anchor="middle">detector</text>
    <text x="540" y="246" fill="#ef4444" font-size="12.5" font-weight="700" text-anchor="middle">click!</text>
    <text x="540" y="276" fill="currentColor" font-size="11" font-style="italic" text-anchor="middle">one click can herald entanglement</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 3.</b> Panel A shows spin-dependent fluorescence. Panel B illustrates a single-photon heralding protocol in which the optical paths erase information about the emitting node. The readout and networking experiments use different optical conditions. <d-cite key="doherty2013nv,pompili2021multinode"></d-cite></figcaption>
</figure>

In a single-photon protocol, both nodes have a small probability of emitting. A detected photon can have come from either node. When the alternatives are indistinguishable and the optical phase is stable, the click can herald a superposition of the two emission histories. Double emission followed by loss can give a misleading click. Lowering the excitation probability suppresses this error but also slows pair generation. <d-cite key="pompili2021multinode"></d-cite>

A network node must sometimes store its first pair while attempting a second. Pompili and colleagues used three diamond nodes to demonstrate entanglement swapping through an intermediate node. Hermans and colleagues subsequently teleported an input between non-neighboring nodes. That experiment required local memory, a joint measurement, and classical communication in addition to the optical links. <d-cite key="pompili2021multinode,hermans2022teleportation"></d-cite>

Silicon-vacancy centers in diamond offer another interface. Knaut and colleagues coupled memories to nanophotonic cavities, converted the optical signals to a telecom wavelength, and entangled nuclear spin memories through a 35 km fiber loop deployed around Boston. The number describes the fiber path. The endpoints need not be 35 km apart. <d-cite key="knaut2024telecom"></d-cite>

## Choosing the next experiment

For a **spin processor**, I would compare the error and duration of a routed gate with those of the best sequence of local swaps on the same device. For a **proposed protected encoding**, I would look for controlled scaling of logical error with mode separation and a measurement of parity-changing events. For a **diamond network**, I would measure the rate of pairs that still meet the fidelity requirement after a realistic wait.

Each comparison puts the proposed benefit and its cost into the same experiment. The [hardware overview](/blog/2026/how-to-build-a-quantum-computer/) applies that principle across platforms, and the [networking primer](/blog/2026/quantum-networking/) shows how the resulting measurements guide a routing decision.

---

**[Series overview](/blog/2026/how-to-build-a-quantum-computer/)** · [Superconducting](/blog/2026/superconducting-qubits/) · [Trapped ion](/blog/2026/trapped-ion-qubits/) · [Neutral atom](/blog/2026/neutral-atom-qubits/) · [Photonic](/blog/2026/photonic-qubits/) · [Other platforms](/blog/2026/other-qubit-platforms/)
