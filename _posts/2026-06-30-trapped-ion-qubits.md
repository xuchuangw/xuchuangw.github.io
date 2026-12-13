---
layout: distill
title: "Trapped-ion qubits from shared motion to remote entanglement"
description: "How two ions acquire an entangling phase, how a processor moves ions between gate zones, and how long a network memory needs to last."
date: 2026-06-30
tags: quantum trapped-ion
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
    note: "Explained motional closure, separated gate benchmarks from memory tests, and added 2026 processor and remote-link experiments."
  - version: "1.1"
    date: 2026-07-01
    note: "Three-round editorial and fact-check revision: deeper mechanisms and figures, tightened prose, and primary-source verification of every quantitative claim."
  - version: "1.0"
    date: 2026-06-30
    note: "Initial publication."
toc:
  - name: "Choosing two atomic levels"
  - name: "Holding ions and sharing motion"
  - name: "How a vibration entangles two spins"
  - name: "What scales beyond one chain?"
  - name: "Entangling remote memories"
---

*Part of the [How to Build a Quantum Computer](/blog/2026/how-to-build-a-quantum-computer/) series.*

Two ions sit a few micrometers apart in a trap. They can interact through a vibration they share. Move the ions into separate laboratories and that vibration is gone. To entangle them now, we can collect light from each ion and arrange a measurement that reveals a joint property of the pair.

The contrast between these two experiments explains much of trapped-ion computing. Locally, we want the motion to finish a gate carrying no information about the spins. Remotely, we want the optical detectors to tell us when entanglement is ready. Both operations depend on controlling what the environment can learn. <d-cite key="sorensen2000thermal,moehring2007entanglement"></d-cite>

## Choosing two atomic levels

A trapped-ion qubit stores information in two internal states of a charged atom. The choice of states determines which fields can drive a rotation and which disturbances change its phase.

A **hyperfine qubit** uses the interaction between the electronic and nuclear angular momenta. In ytterbium-171, two ground-state sublevels separated by about 12.6 GHz form a common choice. Near a suitable operating point their frequency difference is insensitive to first order to magnetic-field noise. Microwaves or two laser beams with the appropriate frequency difference can drive the transition. The ground-state encoding avoids decay from an optically excited qubit level, although fluctuating fields and imperfect controls still affect the phase. <d-cite key="baldwin2020subspace,wang2017tenminute"></d-cite>

An **optical qubit** can use the ground state and a metastable excited state. In calcium-40 an optical transition near 729 nm connects the two. The upper state has a natural lifetime of about 1.16 seconds. Its decay and the phase stability of the control laser both matter for coherence. <d-cite key="haffner2008ions,kreuter2004lifetime"></d-cite>

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:720px;">
  <svg viewBox="0 0 720 300" role="img" aria-label="Two ways to pick the qubit's two levels. Left: a hyperfine clock qubit in ytterbium-171, two ground-state sublevels split by 12.6 gigahertz and driven with microwaves, with phase coherence sensitive to residual field noise. Right: an optical qubit in calcium-40, a ground state and a metastable state about one second long joined by a narrow 729-nanometre transition that caps its coherence." style="width:100%; height:auto; font-family:sans-serif;">
    <defs>
      <marker id="f1mw" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#4f7cff"/></marker>
      <marker id="f1op" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#ef4444"/></marker>
    </defs>
    <line x1="360" y1="44" x2="360" y2="272" stroke="currentColor" stroke-width="1" stroke-dasharray="3 6" opacity="0.35"/>
    <!-- LEFT: hyperfine clock qubit -->
    <text x="180" y="30" fill="currentColor" font-size="15" text-anchor="middle" font-weight="600">hyperfine &#8220;clock&#8221; qubit</text>
    <text x="180" y="50" fill="#4f7cff" font-size="12.5" text-anchor="middle"><tspan baseline-shift="super" font-size="9">171</tspan>Yb<tspan baseline-shift="super" font-size="9">+</tspan> &#183; microwave</text>
    <line x1="96" y1="150" x2="264" y2="150" stroke="#14b8a6" stroke-width="3"/>
    <line x1="96" y1="214" x2="264" y2="214" stroke="#14b8a6" stroke-width="3"/>
    <text x="88" y="146" fill="#14b8a6" font-size="13" text-anchor="end">&#124;1&#10217;</text>
    <text x="88" y="218" fill="#14b8a6" font-size="13" text-anchor="end">&#124;0&#10217;</text>
    <text x="272" y="146" fill="currentColor" font-size="11.5" text-anchor="start">F=1, m=0</text>
    <text x="272" y="218" fill="currentColor" font-size="11.5" text-anchor="start">F=0, m=0</text>
    <line x1="180" y1="150" x2="180" y2="214" stroke="#4f7cff" stroke-width="1.8" marker-start="url(#f1mw)" marker-end="url(#f1mw)"/>
    <text x="172" y="186" fill="#4f7cff" font-size="11.5" text-anchor="end">12.6 GHz</text>
    <text x="180" y="252" fill="currentColor" font-size="11" text-anchor="middle" opacity="0.85">two long-lived ground sublevels</text>
    <!-- RIGHT: optical qubit -->
    <text x="540" y="30" fill="currentColor" font-size="15" text-anchor="middle" font-weight="600">optical qubit</text>
    <text x="540" y="50" fill="#ef4444" font-size="12.5" text-anchor="middle"><tspan baseline-shift="super" font-size="9">40</tspan>Ca<tspan baseline-shift="super" font-size="9">+</tspan> &#183; 729 nm laser</text>
    <line x1="456" y1="214" x2="624" y2="214" stroke="#14b8a6" stroke-width="3"/>
    <line x1="456" y1="96" x2="624" y2="96" stroke="#14b8a6" stroke-width="3"/>
    <text x="448" y="218" fill="#14b8a6" font-size="13" text-anchor="end">&#124;0&#10217;</text>
    <text x="448" y="100" fill="#14b8a6" font-size="13" text-anchor="end">&#124;1&#10217;</text>
    <text x="632" y="218" fill="currentColor" font-size="11.5" text-anchor="start">S<tspan baseline-shift="sub" font-size="8">1/2</tspan></text>
    <text x="632" y="100" fill="currentColor" font-size="11.5" text-anchor="start">D<tspan baseline-shift="sub" font-size="8">5/2</tspan> &#183; ~1 s</text>
    <line x1="540" y1="96" x2="540" y2="214" stroke="#ef4444" stroke-width="1.8" marker-start="url(#f1op)" marker-end="url(#f1op)"/>
    <text x="532" y="158" fill="#ef4444" font-size="11.5" text-anchor="end">729 nm</text>
    <text x="540" y="252" fill="currentColor" font-size="11" text-anchor="middle" opacity="0.85">metastable upper state, lifetime ~1 s</text>
    <text x="360" y="288" fill="currentColor" font-size="9.5" text-anchor="middle" opacity="0.55">energy gaps not to scale</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 1.</b> Two encodings in different ion species. The hyperfine pair belongs to one electronic ground-state manifold. The optical pair spans two electronic levels. Their energy scales are drawn separately.</figcaption>
</figure>

For readout, a laser drives a transition that scatters many photons from one qubit state while leaving the other relatively dark. The detector counts separate the two possibilities statistically. Waiting longer gathers more light, but also gives the ion more time to change state. State preparation, rotations, and readout therefore need separate error estimates. <d-cite key="haffner2008ions,harty2014highfidelity"></d-cite>

## Holding ions and sharing motion

A static electrostatic potential cannot have the three-dimensional minimum needed to confine a charge in free space. A linear Paul trap uses a rapidly alternating quadrupole field to confine the ions radially and static electrodes to confine them axially. In the regime where the driven motion is fast compared with the slower oscillation of the ion, the radio-frequency field gives an effective potential <d-cite key="haffner2008ions"></d-cite>

$$
U_{\rm eff}(\mathbf r)\simeq
\frac{q^2|\mathbf E_0(\mathbf r)|^2}{4m\Omega_{\rm RF}^2}.
$$

Here $$q$$ and $$m$$ are the charge and mass, $$\mathbf E_0$$ is the peak field amplitude, and $$\Omega_{\rm RF}$$ is the angular drive frequency. A field amplitude that grows linearly away from the trap axis gives a nearly harmonic radial well.

The ions repel one another. With strong enough radial confinement they form a chain. If one ion moves, the electric force on its neighbors changes. Their small oscillations decompose into collective normal modes. In the center-of-mass mode of identical ions, every ion moves the same distance in the same direction. Other modes assign different amplitudes and signs to different ions. <d-cite key="haffner2008ions"></d-cite>

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:720px;">
  <svg viewBox="0 0 720 360" role="img" aria-label="A linear Paul trap holding a chain of five ions. Two horizontal radio-frequency electrode rails run above and below the chain; amber DC endcap electrodes cap the left and right ends. Five teal ions sit along the central axis, slightly crowded toward the middle. Beneath them, equal arrows under every ion show the chain's center-of-mass vibration, the shared phonon bus, with faint ghost positions marking the uniform displacement." style="width:100%; height:auto; font-family:sans-serif;">
    <defs>
      <marker id="t1a" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="currentColor"/></marker>
    </defs>
    <!-- RF rails -->
    <rect x="150" y="58" width="430" height="16" rx="8" fill="none" stroke="#4f7cff" stroke-width="2"/>
    <rect x="150" y="286" width="430" height="16" rx="8" fill="none" stroke="#4f7cff" stroke-width="2"/>
    <text x="365" y="48" fill="#4f7cff" font-size="13" text-anchor="middle">RF electrode</text>
    <text x="365" y="324" fill="#4f7cff" font-size="13" text-anchor="middle">RF electrode (alternating quadrupole field, f<tspan baseline-shift="sub" font-size="9">RF</tspan> &#8776; tens of MHz)</text>
    <!-- DC endcaps -->
    <rect x="120" y="150" width="16" height="60" rx="5" fill="none" stroke="#e0a106" stroke-width="2"/>
    <rect x="594" y="150" width="16" height="60" rx="5" fill="none" stroke="#e0a106" stroke-width="2"/>
    <text x="128" y="232" fill="#e0a106" font-size="12" text-anchor="middle">DC</text>
    <text x="602" y="232" fill="#e0a106" font-size="12" text-anchor="middle">DC</text>
    <!-- ion chain -->
    <line x1="186" y1="180" x2="544" y2="180" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5" opacity="0.45"/>
    <g opacity="0.3">
      <circle cx="224" cy="180" r="11" fill="none" stroke="#14b8a6" stroke-width="1.6" stroke-dasharray="3 3"/>
      <circle cx="300" cy="180" r="11" fill="none" stroke="#14b8a6" stroke-width="1.6" stroke-dasharray="3 3"/>
      <circle cx="364" cy="180" r="11" fill="none" stroke="#14b8a6" stroke-width="1.6" stroke-dasharray="3 3"/>
      <circle cx="428" cy="180" r="11" fill="none" stroke="#14b8a6" stroke-width="1.6" stroke-dasharray="3 3"/>
      <circle cx="504" cy="180" r="11" fill="none" stroke="#14b8a6" stroke-width="1.6" stroke-dasharray="3 3"/>
    </g>
    <g>
      <circle cx="210" cy="180" r="11" fill="#14b8a6" fill-opacity="0.22" stroke="#14b8a6" stroke-width="2.4"/>
      <circle cx="286" cy="180" r="11" fill="#14b8a6" fill-opacity="0.22" stroke="#14b8a6" stroke-width="2.4"/>
      <circle cx="350" cy="180" r="11" fill="#14b8a6" fill-opacity="0.22" stroke="#14b8a6" stroke-width="2.4"/>
      <circle cx="414" cy="180" r="11" fill="#14b8a6" fill-opacity="0.22" stroke="#14b8a6" stroke-width="2.4"/>
      <circle cx="490" cy="180" r="11" fill="#14b8a6" fill-opacity="0.22" stroke="#14b8a6" stroke-width="2.4"/>
    </g>
    <text x="350" y="135" fill="#14b8a6" font-size="13" text-anchor="middle">linear ion chain &#8212; each a single atom, charge +e</text>
    <!-- shared motional (center-of-mass) mode: uniform displacement -->
    <g opacity="0.85">
      <line x1="197" y1="234" x2="223" y2="234" stroke="currentColor" stroke-width="1.7" marker-end="url(#t1a)"/>
      <line x1="273" y1="234" x2="299" y2="234" stroke="currentColor" stroke-width="1.7" marker-end="url(#t1a)"/>
      <line x1="337" y1="234" x2="363" y2="234" stroke="currentColor" stroke-width="1.7" marker-end="url(#t1a)"/>
      <line x1="401" y1="234" x2="427" y2="234" stroke="currentColor" stroke-width="1.7" marker-end="url(#t1a)"/>
      <line x1="477" y1="234" x2="503" y2="234" stroke="currentColor" stroke-width="1.7" marker-end="url(#t1a)"/>
    </g>
    <text x="350" y="262" fill="currentColor" font-size="13" text-anchor="middle">center-of-mass mode &#8212; the whole chain sways in lockstep: the quantum bus</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 2.</b> The arrows show the axial center-of-mass mode. The displaced outlines mark a second instant of the same oscillation. A quantum of vibrational energy in one mode is called a phonon.</figcaption>
</figure>

## How a vibration entangles two spins

Imagine measuring the position and momentum of one vibrational mode. A force that depends on the spin configuration moves the mode along different trajectories for different spin states. If those trajectories end at distinguishable points, the motion retains information about the spins. Ignoring it then reduces spin coherence.

The Mølmer–Sørensen gate uses a spin-dependent force to draw **closed trajectories**. A common implementation drives near the red and blue motional sidebands. These are transitions that change the spin while removing or adding a vibrational quantum. The combined drive displaces the mode in a direction that depends on the collective spin. <d-cite key="molmer1999multiparticle,sorensen2000thermal"></d-cite>

For two equally coupled ions, write $$S_x=(X_1+X_2)/2$$, where $$X_i$$ flips qubit $$i$$. In an ideal single-mode model with constant amplitude and sideband detuning $$\delta$$ in angular-frequency units, the displacement is proportional to $$1-e^{i\delta t}$$. After $$t_g=2\pi/\lvert\delta\rvert$$ it vanishes. The enclosed area leaves a spin-dependent geometric phase. With one choice of drive convention the spin evolution is

$$
U(t_g)=\exp[-i\Phi S_x^2],\qquad
S_x^2=\frac{I+X_1X_2}{2}.
$$

This is where the two-qubit interaction enters. The identity contributes only a global phase. Setting $$\Phi=\pi/2$$ leaves a rotation generated by $$X_1X_2$$ that takes $$\lvert00\rangle$$ to $$(\lvert00\rangle-i\lvert11\rangle)/\sqrt{2}$$ up to that global phase. Closing the loop and setting its area are two independent calibration tasks.

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:720px;">
  <svg viewBox="0 0 720 420" role="img" aria-label="A Mølmer–Sørensen gate in three steps. First, a frequency axis shows two laser tones placed next to the red and blue motional sidebands, each a small detuning from its sideband and far from the carrier. Second, the resulting bichromatic field washes over both trapped ions and pushes their one shared motional mode. Third, the mode traces a closed loop in phase space that starts and ends at the origin. The area sets the geometric phase on the ions and the final displacement is zero." style="width:100%; height:auto; font-family:sans-serif;">
    <defs>
      <marker id="f3ax" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="currentColor"/></marker>
      <marker id="f3sp" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 Z" fill="#14b8a6"/></marker>
      <marker id="f3dir" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="#e0a106"/></marker>
    </defs>
    <!-- ============ (a) FREQUENCY INSET ============ -->
    <text x="20" y="34" fill="currentColor" font-size="13" text-anchor="start" font-weight="600">(a)</text>
    <text x="360" y="34" fill="currentColor" font-size="13" text-anchor="middle">two tones hug the sidebands, not the carrier</text>
    <line x1="128" y1="84" x2="598" y2="84" stroke="currentColor" stroke-width="1.4" marker-end="url(#f3ax)"/>
    <text x="606" y="88" fill="currentColor" font-size="10" text-anchor="start" opacity="0.7">frequency</text>
    <!-- carrier -->
    <line x1="360" y1="76" x2="360" y2="92" stroke="currentColor" stroke-width="1.2"/>
    <text x="360" y="70" fill="currentColor" font-size="12" text-anchor="middle">&#x3C9;&#8320;</text>
    <!-- red sideband + tone -->
    <line x1="228" y1="76" x2="228" y2="92" stroke="currentColor" stroke-width="1.2"/>
    <text x="228" y="70" fill="currentColor" font-size="11.5" text-anchor="middle">&#x3C9;&#8320;&#8722;&#x3BD;</text>
    <line x1="246" y1="84" x2="246" y2="104" stroke="#ef4444" stroke-width="2"/>
    <circle cx="246" cy="107" r="3" fill="#ef4444"/>
    <text x="237" y="100" fill="#ef4444" font-size="10" text-anchor="middle">&#x3B4;</text>
    <text x="246" y="122" fill="#ef4444" font-size="10" text-anchor="middle">red tone</text>
    <!-- blue sideband + tone -->
    <line x1="492" y1="76" x2="492" y2="92" stroke="currentColor" stroke-width="1.2"/>
    <text x="492" y="70" fill="currentColor" font-size="11.5" text-anchor="middle">&#x3C9;&#8320;+&#x3BD;</text>
    <line x1="474" y1="84" x2="474" y2="104" stroke="#4f7cff" stroke-width="2"/>
    <circle cx="474" cy="107" r="3" fill="#4f7cff"/>
    <text x="483" y="100" fill="#4f7cff" font-size="10" text-anchor="middle">&#x3B4;</text>
    <text x="474" y="122" fill="#4f7cff" font-size="10" text-anchor="middle">blue tone</text>
    <!-- ============ (b) ION SCENE ============ -->
    <text x="20" y="162" fill="currentColor" font-size="13" text-anchor="start" font-weight="600">(b)</text>
    <text x="360" y="162" fill="currentColor" font-size="12.5" text-anchor="middle">one bichromatic field drives the shared mode</text>
    <rect x="110" y="178" width="500" height="18" rx="9" fill="#ef4444" fill-opacity="0.16"/>
    <rect x="110" y="200" width="500" height="18" rx="9" fill="#4f7cff" fill-opacity="0.16"/>
    <!-- ions with spin states -->
    <circle cx="170" cy="198" r="20" fill="#14b8a6" fill-opacity="0.22" stroke="#14b8a6" stroke-width="2.6"/>
    <circle cx="550" cy="198" r="20" fill="#14b8a6" fill-opacity="0.22" stroke="#14b8a6" stroke-width="2.6"/>
    <line x1="170" y1="189" x2="170" y2="207" stroke="#14b8a6" stroke-width="1.6" marker-start="url(#f3sp)" marker-end="url(#f3sp)"/>
    <line x1="550" y1="189" x2="550" y2="207" stroke="#14b8a6" stroke-width="1.6" marker-start="url(#f3sp)" marker-end="url(#f3sp)"/>
    <!-- shared motional mode (the bus) -->
    <path d="M194 198 q 12 -9 24 0 q 12 9 24 0 q 12 -9 24 0 q 12 9 24 0 q 12 -9 24 0 q 12 9 24 0 q 12 -9 24 0 q 12 9 24 0 q 12 -9 24 0 q 12 9 24 0 q 12 -9 24 0 q 12 9 24 0 q 12 -9 24 0 q 12 9 24 0" fill="none" stroke="currentColor" stroke-width="1.8" opacity="0.55"/>
    <text x="170" y="240" fill="#14b8a6" font-size="12.5" text-anchor="middle">ion 1</text>
    <text x="550" y="240" fill="#14b8a6" font-size="12.5" text-anchor="middle">ion 2</text>
    <text x="360" y="240" fill="currentColor" font-size="12" text-anchor="middle">shared mode = the bus</text>
    <!-- entanglement arc -->
    <path d="M192 216 Q 360 262 528 216" fill="none" stroke="#14b8a6" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="360" y="282" fill="#14b8a6" font-size="12.5" text-anchor="middle">ions end up entangled (Bell state)</text>
    <!-- ============ (c) PHASE-SPACE LOOP ============ -->
    <text x="20" y="318" fill="currentColor" font-size="13" text-anchor="start" font-weight="600">(c)</text>
    <text x="360" y="318" fill="currentColor" font-size="12" text-anchor="middle">the gate is a closed loop in phase space</text>
    <line x1="290" y1="372" x2="406" y2="372" stroke="currentColor" stroke-width="1.4" marker-end="url(#f3ax)"/>
    <text x="414" y="376" fill="currentColor" font-size="11" text-anchor="start">X</text>
    <line x1="360" y1="406" x2="360" y2="342" stroke="currentColor" stroke-width="1.4" marker-end="url(#f3ax)"/>
    <text x="360" y="336" fill="currentColor" font-size="11" text-anchor="middle">P</text>
    <ellipse cx="333" cy="356" rx="38" ry="22" fill="#e0a106" fill-opacity="0.12" stroke="#e0a106" stroke-width="2"/>
    <path d="M320 335 A 38 22 0 0 1 346 335" fill="none" stroke="#e0a106" stroke-width="2" marker-end="url(#f3dir)"/>
    <text x="333" y="360" fill="#e0a106" font-size="9.5" text-anchor="middle">area = phase</text>
    <circle cx="360" cy="372" r="3.5" fill="currentColor"/>
    <text x="368" y="389" fill="currentColor" font-size="10" text-anchor="start">zero net displacement</text>
    <text x="360" y="416" fill="currentColor" font-size="11.5" text-anchor="middle">loop closes &#8594; spins decouple from motion</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 3.</b> The two drive tones produce a spin-dependent displacement. The loop is drawn in the mode’s rotating frame. Returning the displacement to zero removes residual spin–motion entanglement in the ideal model.</figcaption>
</figure>

An ideal closed loop can work for an initially thermal mode. In practice, heating during a gate, drift of the mode frequency, and imperfect closure of other modes all reduce fidelity. A 2025 preprint by Hughes and colleagues reports an estimated two-qubit error of $$8.4(7)\times10^{-5}$$ without ground-state cooling, using a smooth change in detuning to suppress residual spin–motion coupling. The cooling requirement depends on the pulse and motional regime. <d-cite key="sorensen2000thermal,ionq2025twoqubit"></d-cite>

## What scales beyond one chain?

Any two ions with suitable participation in a shared mode can in principle interact. A long chain also brings closely spaced modes and more ways for a pulse to affect spectators. An alternative is to move ions between storage and interaction zones. A compiler can request many different pairings, but a schedule must still reserve transport paths and gate zones. <d-cite key="haffner2008ions,ransford2026helios"></d-cite>

The distinction matters when reading performance numbers.

- **A single carefully controlled ion.** Smith and colleagues measured a minimum error per single-qubit Clifford gate of $$1.5(4)\times10^{-7}$$ on a calcium-43 hyperfine qubit. This test isolates microwave control. <d-cite key="smith2025singlequbit"></d-cite>
- **A processor.** Ransford and colleagues reported the 98-qubit Helios system in *Nature* in 2026. A storage ring and two operating regions let barium ions be brought together for gates. Averaged over operating zones, the reported infidelities were $$2.5(1)\times10^{-5}$$ for single-qubit gates and $$7.9(2)\times10^{-4}$$ for two-qubit gates. All-to-all connectivity describes the available pairings. Simultaneous execution has its own constraints. <d-cite key="ransford2026helios"></d-cite>
- **An encoding inside each ion.** A November 2026 preprint by DeBry and colleagues uses multiple internal levels to encode a logical qubit in one ion. For an entangling gate between two such qubits, they report an infidelity of $$1.9(1.3)\times10^{-5}$$ **conditional on no flagged erasure**. The frequency and cost of handling flags are essential to a comparison with ordinary gates. <d-cite key="debry2026spincat"></d-cite>

## Entangling remote memories

In one two-photon protocol, each ion emits a photon entangled with its internal state. The photons meet at a beam splitter. For suitably matched photons, a particular coincidence pattern projects the ions into an entangled state, up to a known correction. If either photon is lost, the required coincidence is usually absent and the nodes must try again. <d-cite key="moehring2007entanglement,krutyanskiy2023entanglement"></d-cite>

<figure class="l-body" style="text-align:center; margin:1.5rem auto; max-width:720px;">
  <svg viewBox="0 0 720 300" role="img" aria-label="Why an ion is a natural network node. Two ions, each in its own trap in a separate lab, each emit an optical photon entangled with their internal state. The two photons travel down optical fibers to a central beam-splitter and detectors that perform a Bell-state measurement. A coincidence click heralds entanglement between the two distant ions, which never interacted, shown as a dashed link arcing over the top. Annotations note 520 metres of fiber, ions 230 metres apart, and about 88 percent fidelity from Innsbruck in 2023." style="width:100%; height:auto; font-family:sans-serif;">
    <defs>
      <marker id="f4ph" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#e0a106"/></marker>
    </defs>
    <!-- heralded-entanglement arc over the top -->
    <path d="M110 150 Q 360 96 610 150" fill="none" stroke="#14b8a6" stroke-width="2" stroke-dasharray="6 4"/>
    <text x="360" y="92" fill="#14b8a6" font-size="12.5" text-anchor="middle">a coincidence heralds entanglement between ions A and B</text>
    <!-- node A -->
    <line x1="92" y1="162" x2="92" y2="198" stroke="currentColor" stroke-width="2.4"/>
    <line x1="128" y1="162" x2="128" y2="198" stroke="currentColor" stroke-width="2.4"/>
    <circle cx="110" cy="180" r="15" fill="#14b8a6" fill-opacity="0.22" stroke="#14b8a6" stroke-width="2.4"/>
    <text x="110" y="226" fill="#14b8a6" font-size="12" text-anchor="middle">node A</text>
    <text x="110" y="242" fill="currentColor" font-size="10.5" text-anchor="middle" opacity="0.8">(ion in a trap, lab A)</text>
    <!-- node B -->
    <line x1="592" y1="162" x2="592" y2="198" stroke="currentColor" stroke-width="2.4"/>
    <line x1="628" y1="162" x2="628" y2="198" stroke="currentColor" stroke-width="2.4"/>
    <circle cx="610" cy="180" r="15" fill="#14b8a6" fill-opacity="0.22" stroke="#14b8a6" stroke-width="2.4"/>
    <text x="610" y="226" fill="#14b8a6" font-size="12" text-anchor="middle">node B</text>
    <text x="610" y="242" fill="currentColor" font-size="10.5" text-anchor="middle" opacity="0.8">(ion in a trap, lab B)</text>
    <!-- fibers -->
    <line x1="128" y1="180" x2="338" y2="180" stroke="currentColor" stroke-width="3" opacity="0.25"/>
    <line x1="592" y1="180" x2="382" y2="180" stroke="currentColor" stroke-width="3" opacity="0.25"/>
    <!-- photons (wavy, travelling inward) -->
    <path d="M150 180 q 11 -7 22 0 q 11 7 22 0 q 11 -7 22 0 q 11 7 22 0 q 11 -7 22 0 q 11 7 22 0 q 11 -7 22 0" fill="none" stroke="#e0a106" stroke-width="2" marker-end="url(#f4ph)"/>
    <path d="M570 180 q -11 -7 -22 0 q -11 7 -22 0 q -11 -7 -22 0 q -11 7 -22 0 q -11 -7 -22 0 q -11 7 -22 0 q -11 -7 -22 0" fill="none" stroke="#e0a106" stroke-width="2" marker-end="url(#f4ph)"/>
    <text x="232" y="162" fill="#e0a106" font-size="10.5" text-anchor="middle">photon entangled with A</text>
    <text x="488" y="162" fill="#e0a106" font-size="10.5" text-anchor="middle">photon entangled with B</text>
    <!-- central beam-splitter + detectors -->
    <polygon points="360,166 374,180 360,194 346,180" fill="none" stroke="currentColor" stroke-width="2"/>
    <text x="360" y="214" fill="currentColor" font-size="11" text-anchor="middle">Bell-state measurement</text>
    <!-- bottom annotations -->
    <text x="360" y="266" fill="currentColor" font-size="12" text-anchor="middle">Innsbruck 2023: ions 230 m apart, 520 m of fiber, ~88% fidelity</text>
    <text x="360" y="285" fill="currentColor" font-size="11" text-anchor="middle" opacity="0.85">Pair fidelity and heralding rate characterize different aspects of the link.</text>
  </svg>
  <figcaption style="margin-top:.5rem;"><b>Figure 4.</b> A two-photon heralding experiment. In the Innsbruck demonstration the ions were 230 m apart and the fiber path was about 520 m. A successful coincidence identified the accepted trials. <d-cite key="krutyanskiy2023entanglement"></d-cite></figcaption>
</figure>

Krutyanskiy and colleagues obtained Bell-state fidelities up to about 88% with a success probability of $$4\times10^{-5}$$ at that operating point. At independent, fixed success probability, that is an average of **25,000 attempts per successful pair**. To turn that into seconds, we need the attempt rate, including reset and classical signaling. <d-cite key="krutyanskiy2023entanglement"></d-cite>

This is why I compare two times on a network link. How long does the entangled state remain useful, and how long does it take to prepare the next pair? A dynamically protected single ion can preserve coherence for minutes in a dedicated memory experiment. Remote entanglement must survive noise at both ends while the network is operating. <d-cite key="wang2017tenminute,wang2021onehour"></d-cite>

Two 2026 results test different stages of a repeater.

**Memory to memory.** Liu and colleagues used a single-photon protocol and telecom interfaces to entangle ions over 10 km of spooled fiber. They showed that the entanglement survived longer than the mean establishment time. The single-photon protocol has different loss and phase-stability requirements from the coincidence scheme in Figure 4. <d-cite key="liu2026remote"></d-cite>

**Photon to photon through a node.** In an October preprint, Fabitha and colleagues report a two-ion cavity node connected to 17 km of metropolitan fiber. The final entangled systems were a local photon and a remote photon, with a reported Bell-state fidelity of about 82%. This tests a different function of the node from storing a remote ion pair. <d-cite key="fabitha2026repeater"></d-cite>

For two links in series, the first pair may wait much longer than the mean on some trials. A routing algorithm therefore needs the distribution of waiting times and how fidelity changes with age. The [quantum networking primer](/blog/2026/quantum-networking/) works through a two-link example.

---

**[Series overview](/blog/2026/how-to-build-a-quantum-computer/)** · [Superconducting](/blog/2026/superconducting-qubits/) · [Trapped ion](/blog/2026/trapped-ion-qubits/) · [Neutral atom](/blog/2026/neutral-atom-qubits/) · [Photonic](/blog/2026/photonic-qubits/) · [Other platforms](/blog/2026/other-qubit-platforms/)
