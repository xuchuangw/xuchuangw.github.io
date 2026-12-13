---
layout: distill
title: "Neutral-atom qubits in movable arrays"
description: "How optical tweezers assemble a register, how Rydberg blockade produces a gate, and what lost atoms cost a running computation."
date: 2026-06-30
tags: quantum neutral-atom rydberg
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
    note: "Updated controlled-Z benchmarks and logical-circuit results, with explicit treatment of atom loss, reloading, and postselection."
  - version: "1.1"
    date: 2026-07-01
    note: "Three-round editorial and fact-check revision: deeper mechanisms and figures, tightened prose, and primary-source verification of every quantitative claim."
  - version: "1.0"
    date: 2026-06-30
    note: "Initial publication."
toc:
  - name: "Assembling the register"
  - name: "Switching on an interaction"
  - name: "Routing by moving atoms"
  - name: "What happens when an atom disappears?"
  - name: "From a register to a logical circuit"
  - name: "Extending the array into a network"
---

*Part of the [How to Build a Quantum Computer](/blog/2026/how-to-build-a-quantum-computer/) series.*

Suppose a camera shows 6,100 bright spots in a grid of optical traps. The image answers a useful question about where the atoms are. It leaves open three more. Can the experimenter preserve a superposition in each atom, entangle selected neighbors, and replace an atom that disappears halfway through a calculation?

Neutral-atom experiments can address these questions separately because they use different physical processes for storage, interaction, and transport. An atom can spend most of its time in a stable internal state, interact strongly with a neighbor for a short pulse, then move to another part of the array. <d-cite key="saffman2010rydberg,bluvstein2022transport,manetsch2025tweezer"></d-cite>

## Assembling the register

An **optical tweezer** is a tightly focused beam of light. Its electric field induces a dipole in a neutral atom. When the laser frequency lies below a strong atomic resonance, the resulting energy shift can attract the atom toward the intensity maximum. In a simple far-detuned two-level model the shift is approximately <d-cite key="grimm2000traps"></d-cite>

$$
U(\mathbf r)\simeq\frac{\hbar|\Omega(\mathbf r)|^2}{4\Delta},
\qquad \Delta=\omega_{\rm laser}-\omega_0.
$$

Here $$\Omega$$ is the local angular Rabi frequency on the optical transition. With this sign convention a red-detuned beam has $$\Delta<0$$, so the potential is lowest near the focus. The same light can also scatter photons. For fixed trap depth, increasing the detuning can reduce scattering at the expense of greater optical power.

An optical system can split the light into many focused spots. Loading atoms from a cold cloud leaves vacancies. For example, in one common regime a light-assisted collision ejects both members of a pair, leaving roughly half the traps occupied. Other loading methods deliberately change the collision dynamics to improve the filling fraction. <d-cite key="schlosser2001subpoissonian,brown2019graymolasses"></d-cite>

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:720px;">
  <svg viewBox="0 0 720 400" role="img" aria-label="Assembling a defect-free atom register, in two panels. At top, one laser passes through a spatial light modulator or acousto-optic deflectors and fans out into a grid of traps. The left panel shows a freshly loaded array in which only about half the trap sites hold an atom, at random. A large arrow labelled image and rearrange points to the right panel, where mobile tweezers have compressed the survivors into a smaller, fully filled block — a defect-free register." style="width:100%; height:auto; font-family:sans-serif;">
    <defs>
      <marker id="na1a" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="currentColor"/></marker>
    </defs>
    <!-- optics: one laser -> SLM/AOD -> fan of traps over the left panel -->
    <line x1="160" y1="14" x2="126" y2="40" stroke="#4f7cff" stroke-width="1.6" opacity="0.7"/>
    <line x1="160" y1="14" x2="194" y2="40" stroke="#4f7cff" stroke-width="1.6" opacity="0.7"/>
    <rect x="122" y="40" width="76" height="9" rx="2" fill="none" stroke="#4f7cff" stroke-width="1.6"/>
    <line x1="135" y1="49" x2="95" y2="136" stroke="#4f7cff" stroke-width="1" opacity="0.35"/>
    <line x1="160" y1="49" x2="160" y2="136" stroke="#4f7cff" stroke-width="1" opacity="0.35"/>
    <line x1="185" y1="49" x2="225" y2="136" stroke="#4f7cff" stroke-width="1" opacity="0.35"/>
    <text x="214" y="32" fill="#4f7cff" font-size="11.5" text-anchor="start">one laser, split into</text>
    <text x="214" y="47" fill="#4f7cff" font-size="11.5" text-anchor="start">thousands of traps</text>
    <!-- LEFT PANEL: raw load, ~half the sites empty -->
    <!-- row 1 y=150 -->
    <circle cx="95" cy="150" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
    <circle cx="95" cy="150" r="7" fill="#14b8a6" fill-opacity="0.25" stroke="#14b8a6" stroke-width="2"/>
    <circle cx="160" cy="150" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
    <circle cx="225" cy="150" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
    <!-- row 2 y=215 -->
    <circle cx="95" cy="215" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
    <circle cx="160" cy="215" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
    <circle cx="225" cy="215" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
    <circle cx="225" cy="215" r="7" fill="#14b8a6" fill-opacity="0.25" stroke="#14b8a6" stroke-width="2"/>
    <!-- row 3 y=280 -->
    <circle cx="95" cy="280" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
    <circle cx="160" cy="280" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
    <circle cx="160" cy="280" r="7" fill="#14b8a6" fill-opacity="0.25" stroke="#14b8a6" stroke-width="2"/>
    <circle cx="225" cy="280" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
    <circle cx="225" cy="280" r="7" fill="#14b8a6" fill-opacity="0.25" stroke="#14b8a6" stroke-width="2"/>
    <text x="160" y="320" fill="currentColor" font-size="12.5" text-anchor="middle">raw load: ~50% filled, at random</text>
    <!-- MIDDLE: image + rearrange arrow -->
    <text x="320" y="200" fill="currentColor" font-size="12.5" text-anchor="middle">image + rearrange</text>
    <line x1="268" y1="220" x2="372" y2="220" stroke="currentColor" stroke-width="2.2" marker-end="url(#na1a)"/>
    <!-- RIGHT PANEL: defect-free block, survivors compressed (4 atoms in, 4 atoms out) -->
    <circle cx="460" cy="183" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
    <circle cx="460" cy="183" r="7" fill="#14b8a6" fill-opacity="0.25" stroke="#14b8a6" stroke-width="2"/>
    <circle cx="525" cy="183" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
    <circle cx="525" cy="183" r="7" fill="#14b8a6" fill-opacity="0.25" stroke="#14b8a6" stroke-width="2"/>
    <circle cx="460" cy="248" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
    <circle cx="460" cy="248" r="7" fill="#14b8a6" fill-opacity="0.25" stroke="#14b8a6" stroke-width="2"/>
    <circle cx="525" cy="248" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>
    <circle cx="525" cy="248" r="7" fill="#14b8a6" fill-opacity="0.25" stroke="#14b8a6" stroke-width="2"/>
    <text x="492" y="300" fill="currentColor" font-size="12.5" text-anchor="middle">defect-free block</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 1.</b> After imaging the occupied traps, a controller plans moves that fill a smaller target register. The half-filled starting array illustrates one loading regime. <d-cite key="endres2016assembly,barredo2016assembler"></d-cite></figcaption>
</figure>

The rearrangement problem resembles matching on a graph. We have occupied sites and a list of required destinations. Minimizing total travel distance is sensible when a single tweezer moves one atom at a time. With many simultaneous moves, the longest trajectory in each group and the risk of crossing paths can matter more. Preparation ends when an image confirms the desired occupancy.

## Switching on an interaction

A common alkali-atom encoding uses two hyperfine ground states as $$\lvert0\rangle$$ and $$\lvert1\rangle$$. Microwaves or Raman laser pulses rotate the state of a single atom. To entangle two atoms, we briefly couple one computational level, say $$\lvert1\rangle$$, to a highly excited **Rydberg state** $$\lvert r\rangle$$. <d-cite key="saffman2010rydberg,evered2023highfidelity"></d-cite>

At suitable separations and away from pair resonances, two Rydberg atoms experience a van der Waals interaction with energy $$V(R)=C_6/R^6$$. This shifts the doubly excited state $$\lvert rr\rangle$$ relative to the energy expected for independent atoms. A convenient scale is the **blockade radius**

$$
R_b=\left(\frac{|C_6|}{\hbar|\Omega|}\right)^{1/6},
$$

where $$\Omega$$ now denotes the Rydberg drive. At $$R_b$$ the interaction shift and drive energy have the same magnitude. At half that distance the shift is 64 times larger. Double excitation is strongly suppressed deep inside the radius. There is no sharp boundary, and the sign of the shift depends on the states. <d-cite key="jaksch2000fastgates,lukin2001dipoleblockade,saffman2010rydberg"></d-cite>

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:680px;">
  <svg viewBox="0 0 720 360" role="img" aria-label="The Rydberg blockade. A left atom is driven to a giant Rydberg state, drawn amber and puffed up with a dashed halo, surrounded by a dashed blockade-radius circle that reaches past a second atom on the right. The second atom sits within the blockade radius. An energy-level inset on the right shows that the second atom's Rydberg level is pushed up by the interaction energy V, detuning it from the drive, so its excitation is blocked." style="width:100%; height:auto; font-family:sans-serif;">
    <defs>
      <marker id="na2a" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="currentColor"/></marker>
      <marker id="na2b" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#4f7cff"/></marker>
    </defs>
    <!-- blockade radius -->
    <circle cx="200" cy="190" r="168" fill="#e0a106" fill-opacity="0.05" stroke="#e0a106" stroke-width="1.4" stroke-dasharray="6 5"/>
    <text x="200" y="28" fill="#e0a106" font-size="12.5" text-anchor="middle">blockade radius R<tspan baseline-shift="sub" font-size="smaller">b</tspan></text>
    <!-- atom A: driven to Rydberg, puffed -->
    <circle cx="200" cy="190" r="30" fill="#e0a106" fill-opacity="0.12" stroke="#e0a106" stroke-width="1.2" stroke-dasharray="3 3"/>
    <circle cx="200" cy="190" r="15" fill="#e0a106" fill-opacity="0.30" stroke="#e0a106" stroke-width="2.4"/>
    <text x="200" y="246" fill="#e0a106" font-size="13" text-anchor="middle">atom A &#8594; |r&#x27E9; (excited)</text>
    <!-- drive on A -->
    <line x1="160" y1="150" x2="182" y2="174" stroke="#4f7cff" stroke-width="2" marker-end="url(#na2b)"/>
    <text x="150" y="146" fill="#4f7cff" font-size="12" text-anchor="end">&#x3A9;</text>
    <!-- separation (R, atom A to atom B) -->
    <line x1="232" y1="190" x2="322" y2="190" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.5"/>
    <text x="277" y="180" fill="currentColor" font-size="11.5" text-anchor="middle">R &lt; R<tspan baseline-shift="sub" font-size="smaller">b</tspan></text>
    <!-- atom B: stays ground, sits inside the blockade circle -->
    <circle cx="336" cy="190" r="11" fill="#14b8a6" fill-opacity="0.25" stroke="#14b8a6" stroke-width="2.4"/>
    <text x="336" y="246" fill="#14b8a6" font-size="13" text-anchor="middle">atom B: blocked</text>
    <!-- drive on B (crossed out) -->
    <line x1="336" y1="150" x2="336" y2="172" stroke="#4f7cff" stroke-width="2" marker-end="url(#na2b)"/>
    <line x1="328" y1="156" x2="344" y2="170" stroke="#ef4444" stroke-width="2.2"/>
    <!-- energy inset for atom B -->
    <line x1="560" y1="300" x2="560" y2="70" stroke="currentColor" stroke-width="1.2"/>
    <text x="548" y="60" fill="currentColor" font-size="11.5" text-anchor="middle">E</text>
    <line x1="540" y1="280" x2="660" y2="280" stroke="#14b8a6" stroke-width="2.4"/>
    <text x="668" y="284" fill="#14b8a6" font-size="12">|1&#x27E9;</text>
    <!-- bare Rydberg level (where drive points) -->
    <line x1="540" y1="150" x2="660" y2="150" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.6"/>
    <text x="668" y="154" fill="currentColor" font-size="11.5" opacity="0.7">|r&#x27E9; bare</text>
    <!-- shifted Rydberg level -->
    <line x1="540" y1="108" x2="660" y2="108" stroke="#ef4444" stroke-width="2.4"/>
    <text x="668" y="112" fill="#ef4444" font-size="12">|r&#x27E9; + V</text>
    <!-- drive arrow on inset -->
    <line x1="556" y1="280" x2="556" y2="152" stroke="#4f7cff" stroke-width="2" marker-end="url(#na2b)"/>
    <text x="528" y="216" fill="#4f7cff" font-size="12" text-anchor="middle">&#x3A9;</text>
    <!-- shift bracket -->
    <line x1="600" y1="150" x2="600" y2="108" stroke="#ef4444" stroke-width="1.2" marker-start="url(#na2a)" marker-end="url(#na2a)"/>
    <text x="612" y="132" fill="#ef4444" font-size="12">shift V</text>
    <text x="600" y="332" fill="currentColor" font-size="12.5" text-anchor="middle">V &#8811; &#x210F;&#x3A9; &#8594; excitation suppressed</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 2.</b> The inset shows a positive interaction shift for illustration. With atom A excited, the same laser is off resonance for exciting atom B. Finite blockade leaves a small probability of double excitation.</figcaption>
</figure>

### How the blockade produces a controlled phase

Consider driving both atoms with the same field. From $$\lvert01\rangle$$ only the second atom couples to the laser. From $$\lvert11\rangle$$ either atom can be excited. In the strong-blockade limit the latter state couples to the symmetric combination

$$
\lvert W\rangle=
\frac{\lvert r1\rangle+\lvert1r\rangle}{\sqrt{2}}
$$

with an enhanced coupling $$\sqrt{2}\Omega$$. The two inputs therefore follow different trajectories during the same pulse. The challenge is to return all population to the computational states while controlling their phases. <d-cite key="levine2019parallel,evered2023highfidelity"></d-cite>

Let $$\phi_{ij}$$ denote the phase acquired by input $$\lvert ij\rangle$$. Single-qubit phase shifts can remove phases associated with either atom alone. The part that remains is

$$
\phi_{\rm ent}=\phi_{11}-\phi_{10}-\phi_{01}+\phi_{00}.
$$

A controlled-Z gate requires $$\phi_{\rm ent}=\pi$$ modulo $$2\pi$$. This explains why observing blockade is only the beginning of a gate experiment. The pulse must also close the trajectories, suppress scattering, and leave the right phase.

## Routing by moving atoms

If two atoms are far apart, we can transport them to neighboring traps, perform an entangling operation, and separate them again. The operation preserves information only if the transport also preserves the relative phase of the two internal states. Acceleration can excite motion, and unequal light shifts along the paths can change that phase. <d-cite key="bluvstein2022transport"></d-cite>

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:720px;">
  <svg viewBox="0 0 720 300" role="img" aria-label="Atom shuttling for reconfigurable connectivity. Two qubits, A and B, sit far apart on a lattice line, well outside each other's blockade radius, so their interaction is weak. A curved arrow shows a mobile tweezer gliding qubit B across the array to sit beside qubit A, where an amber blockade circle now encloses both and a controlled-Z gate fires. A second, fainter curved arrow glides B back to its home site. A note marks that the schedule includes both transport and the gate." style="width:100%; height:auto; font-family:sans-serif;">
    <defs>
      <marker id="na3a" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="currentColor"/></marker>
    </defs>
    <!-- lattice sites -->
    <circle cx="80" cy="200" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.3"/>
    <circle cx="200" cy="200" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.3"/>
    <circle cx="320" cy="200" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.3"/>
    <circle cx="440" cy="200" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.3"/>
    <circle cx="560" cy="200" r="12" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.3"/>
    <!-- move-over arc -->
    <path d="M552 188 C 470 72 250 72 176 190" fill="none" stroke="currentColor" stroke-width="1.8" marker-end="url(#na3a)"/>
    <text x="364" y="58" fill="currentColor" font-size="12.5" text-anchor="middle">glide the partner over</text>
    <!-- return arc -->
    <path d="M168 212 C 280 270 450 270 552 212" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.5" marker-end="url(#na3a)"/>
    <text x="430" y="252" fill="currentColor" font-size="11.5" text-anchor="middle" opacity="0.65">then glide back</text>
    <!-- blockade -->
    <circle cx="120" cy="200" r="66" fill="#e0a106" fill-opacity="0.06" stroke="#e0a106" stroke-width="1.4" stroke-dasharray="6 5"/>
    <text x="120" y="116" fill="#e0a106" font-size="12.5" text-anchor="middle">blockade &#8594; CZ</text>
    <!-- control A -->
    <circle cx="80" cy="200" r="8" fill="#14b8a6" fill-opacity="0.30" stroke="#14b8a6" stroke-width="2.4"/>
    <text x="80" y="238" fill="currentColor" font-size="12.5" text-anchor="middle">A</text>
    <!-- moved B -->
    <circle cx="160" cy="200" r="8" fill="#14b8a6" fill-opacity="0.30" stroke="#14b8a6" stroke-width="2.4"/>
    <text x="160" y="238" fill="currentColor" font-size="12.5" text-anchor="middle">B</text>
    <!-- ghost B start -->
    <circle cx="560" cy="200" r="8" fill="#14b8a6" fill-opacity="0.12" stroke="#14b8a6" stroke-width="2" opacity="0.5"/>
    <text x="560" y="238" fill="currentColor" font-size="12.5" text-anchor="middle" opacity="0.6">B (start)</text>
    <text x="560" y="176" fill="currentColor" font-size="11.5" text-anchor="middle" opacity="0.7">far: R &#8811; R<tspan baseline-shift="sub" font-size="smaller">b</tspan></text>
    <!-- time tag -->
    <text x="360" y="290" fill="#e0a106" font-size="12.5" text-anchor="middle">Total time includes transport and the gate pulse.</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 3.</b> A mobile trap brings B close to A for a gate. A return trip is optional. Leaving B in the interaction region may be cheaper if its next partner is nearby.</figcaption>
</figure>

For example, suppose the next two gates both involve A, first with B and then with C. It may be faster to keep A at the gate site and move B out while C comes in. That decision depends on which other atoms share the control beams and which moves can happen together. A statement that any two qubits can interact leaves the scheduling problem open.

## What happens when an atom disappears?

A missing atom is different from an atom in the wrong internal state. If a measurement reveals which site lost its atom without exposing the other data qubits, the decoder can use that location. A fault with a known location is called an **erasure**. A lost atom whose absence goes unnoticed can instead disrupt later gates. <d-cite key="wu2022erasure,ma2023erasure,scholl2023erasure"></d-cite>

For a distance-$$d$$ quantum code under ideal syndrome extraction, up to $$d-1$$ known erasures can be corrected, compared with $$\lfloor(d-1)/2\rfloor$$ arbitrary unknown-location errors. The intuition is that the decoder already knows the erasure sites. The guarantee applies to the encoded block under those assumptions. Loss during a two-qubit gate may also disturb its partner, and the loss detector itself may make mistakes. <d-cite key="wu2022erasure"></d-cite>

Three experimental measurements tell us different things about this problem.

- **Storage.** Manetsch and colleagues trapped more than 6,100 atoms in about 12,000 sites and measured a coherence time of 12.6(1) seconds. The trapping lifetime was about 23 minutes. An atom can remain in its trap long after its stored phase is lost. <d-cite key="manetsch2025tweezer"></d-cite>
- **Replenishment.** Chiu and colleagues maintained an array of more than 3,000 atoms for over two hours by continuously supplying fresh atoms. A replacement atom restores an occupied site. Recovering an unknown logical state also requires redundancy in the surviving qubits. <d-cite key="chiu2025continuous"></d-cite>
- **Gate quality.** In *Science* in October 2026, Evered and colleagues reported a controlled-Z fidelity of 99.854(4)%, rising to 99.941(3)% after loss postselection. They also benchmarked circuits combining the gates with coherent rearrangement. The two fidelities let a reader see how much the choice of accepted trials matters. <d-cite key="evered2026nonlocal"></d-cite>

## From a register to a logical circuit

A logical qubit count is most useful alongside the code, the operations performed, and the treatment of detected errors. Three experiments illustrate the progression.

**Sampling with error detection.** Bluvstein and colleagues used up to 280 physical qubits in a reconfigurable processor. In one set of sampling circuits they encoded three logical qubits in each block of eight physical qubits, reaching 48 logical qubits. Detecting errors allowed them to select a more reliable subset of runs. The distance-two code in this example can detect an arbitrary single-qubit error but cannot generally correct it without location information. <d-cite key="bluvstein2024logical"></d-cite>

**Repeated correction.** In a subsequent study published online in 2025 and in the 2026 volume of *Nature*, the group measured a $$2.14\pm0.13$$ suppression factor in a four-round surface-code characterization experiment. The decoder used atom-loss information. The paper also studied operations between logical blocks. A useful next comparison is how the logical failure rate evolves as the same register undergoes more rounds of correction, transport, and reuse. <d-cite key="bluvstein2025faulttolerant"></d-cite>

**Transport and acceptance.** A December 2026 preprint by Cole and colleagues describes a sampling circuit with 30 logical qubits in 80 physical qubits and a single array reconfiguration stage. In-place gates reduced the need to move atoms. Filtering detected errors increased the fraction of accepted outputs in the ideal set, at a substantial cost in discarded runs. A reader comparing implementations needs the number of attempts per useful sample as well as circuit depth. <d-cite key="cole2026iqp"></d-cite>

## Extending the array into a network

The same optical access that lets us organize an array can connect atoms to separate fibers. Li and colleagues entangled ytterbium-171 nuclear spins with photons emitted directly in the telecom band. Imaging the atoms onto an array of fibers allowed several channels to operate in parallel. The demonstrated resource was atom–photon entanglement. Creating a remote atom pair introduces additional transmission and measurement steps. <d-cite key="covey2025telecom"></d-cite>

The useful comparison for a distributed machine is between two schedules. One moves atoms to a shared gate zone. The other prepares a remote link while local gates continue. For the second schedule, the [photonic qubit article](/blog/2026/photonic-qubits/) explains how to estimate the chance that all the required photons arrive.

---

**[Series overview](/blog/2026/how-to-build-a-quantum-computer/)** · [Superconducting](/blog/2026/superconducting-qubits/) · [Trapped ion](/blog/2026/trapped-ion-qubits/) · [Neutral atom](/blog/2026/neutral-atom-qubits/) · [Photonic](/blog/2026/photonic-qubits/) · [Other platforms](/blog/2026/other-qubit-platforms/)
