---
layout: distill
title: "How to build a quantum computer"
description: "A guide to five hardware approaches, from the physics of a single qubit to the evidence that a larger machine can run a reliable computation."
date: 2026-06-30
tags: quantum overview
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
    note: "Replaced qualitative platform grades with experimental comparisons and worked examples of error correction, postselection, and network performance."
  - version: "1.1"
    date: 2026-07-01
    note: "Three-round editorial and fact-check revision: deeper mechanisms and figures, tightened prose, and primary-source verification of every quantitative claim."
  - version: "1.0"
    date: 2026-06-30
    note: "Initial publication."
toc:
  - name: "What makes a good qubit"
  - name: "Five routes through the hardware"
  - name: "What a benchmark measures"
  - name: "What did the experiment discard?"
  - name: "From memory to computation"
---

Which machine is larger, an array holding 6,100 atomic qubits, a processor using 101 physical qubits to protect one logical qubit, or an optical experiment with 8,176 modes? All three numbers come from experiments. They count different things. <d-cite key="manetsch2025tweezer,google2024willow,liu2026jiuzhang4"></d-cite>

A better starting point is to give the machines a job. Suppose we want to prepare an entangled pair, keep it while another part of a computation runs, then use it for a gate. We need to know **where the information lives, how the two qubits interact, and what happens when an operation fails**. Those questions organize this series.

## What makes a good qubit

A qubit is a two-dimensional quantum system. We choose two distinguishable states, label them $$\lvert 0\rangle$$ and $$\lvert 1\rangle$$, and prepare a superposition

$$
\lvert\psi\rangle=\alpha\lvert0\rangle+\beta\lvert1\rangle,
\qquad |\alpha|^2+|\beta|^2=1.
$$

Measuring in that basis returns 0 or 1 with the corresponding probabilities. The relative phase of the amplitudes also matters. The states with equal amplitudes and opposite relative signs give identical counts in this measurement, yet a suitable rotation before measuring distinguishes them perfectly. A useful device must preserve that phase until the algorithm has used it.

A **physical qubit** uses two states of a particular device. A **logical qubit** encodes the information in a larger space so that some errors can be detected or corrected. Many physical systems have more than two levels. A transmon designer tries to keep population out of a third level during a gate, while an ion experimenter may deliberately use extra levels to encode a protected state. <d-cite key="koch2007transmon,debry2026spincat"></d-cite>

David DiVincenzo organized the engineering requirements into five criteria for computation and two for communication. I find it helpful to turn them into questions one could ask during a lab visit. <d-cite key="divincenzo2000criteria"></d-cite>

1. **Register.** Can we add well-characterized qubits and address them separately?
2. **Initialization.** Can we prepare a known state and reset qubits for reuse?
3. **Coherence.** How long does the state survive compared with the operations we need?
4. **Control.** Can we implement a universal set of gates, including an entangling operation?
5. **Readout.** Can we measure a chosen qubit accurately without disturbing its neighbors too much?
6. **Conversion.** Can we transfer quantum information between a stationary memory and a traveling carrier?
7. **Transmission.** Can that carrier reach another location with sufficient fidelity?

The final two questions become especially important when a computation spans separate processors. They also reveal a difference between keeping a qubit safe and making it accessible. The coupling that permits a fast measurement can give energy a way to escape.

## Five routes through the hardware

Each article below follows an operation from its physical mechanism to the experimental evidence. The final article groups several distinct research programs. The grouping is a reading guide, and the underlying physics varies even within each family.

**[Superconducting circuits](/blog/2026/superconducting-qubits/)** use a Josephson junction to make the energy levels of an electrical oscillator unevenly spaced. A microwave pulse can then address the lowest transition selectively. The same circuit that permits rapid control can leak population to unwanted levels when driven too hard. <d-cite key="koch2007transmon,blais2021circuit"></d-cite>

**[Trapped ions](/blog/2026/trapped-ion-qubits/)** store information in internal atomic states. A force controlled by two ions’ spin states moves a shared vibrational mode around a closed path. Closing the path removes the information that the motion temporarily carried about the spins, leaving a useful phase. In larger processors, transporting ions to a gate zone becomes part of the computation. <d-cite key="sorensen2000thermal,ransford2026helios"></d-cite>

**[Neutral atoms](/blog/2026/neutral-atom-qubits/)** sit in tightly focused laser beams. Brief excitation to a Rydberg state changes how strongly two nearby atoms interact. By moving the traps, we can change which qubits are neighbors. Transport time, loss detection, and replacement of missing atoms all enter the schedule. <d-cite key="saffman2010rydberg,bluvstein2022transport,chiu2025continuous"></d-cite>

**[Photonic qubits](/blog/2026/photonic-qubits/)** can encode a state in two paths taken by a single photon. Mixing paths is straightforward. To entangle two such qubits with linear optics, a designer can use extra photons, interference, and a measurement whose outcome signals success. A complete performance estimate includes the probability of getting that outcome and the probability of detecting the required photons. <d-cite key="knill2001klm,bartolucci2023fusion"></d-cite>

**[Semiconductor spins, diamond defects, and Majorana devices](/blog/2026/other-qubit-platforms/)** approach three different problems. Spins in quantum dots interact through exchange. Defects in diamond can link local memories to light. A proposed Majorana encoding would distribute information across separated modes. The experimental tests for controlled exchange, remote entanglement, and protection against local noise differ substantially. <d-cite key="burkard2023spin,knaut2024telecom,kitaev2001unpaired"></d-cite>

## What a benchmark measures

The opening numbers become more informative when we attach a verb to each. A group **stored** atomic states, **protected** a logical memory, or **sampled** an optical distribution. Here are several results worth comparing on those terms.

| Experiment | What the researchers measured |
|:---|:---|
| Neutral-atom register | Manetsch and colleagues reported a coherence time of 12.6(1) seconds in an array of about 6,100 atomic qubits. The experiment characterized storage and control at scale. <d-cite key="manetsch2025tweezer"></d-cite> |
| Superconducting memory | On Willow, a distance-seven surface code using 101 physical qubits had a logical error probability of 0.143(3)% per correction cycle. <d-cite key="google2024willow"></d-cite> |
| Optical sampling | Liu and colleagues injected 1,024 squeezed states into an experiment with 8,176 optical modes. Modes are the channels in which photons can appear. <d-cite key="liu2026jiuzhang4"></d-cite> |
| Trapped-ion gates | The 98-qubit Helios processor had a reported mean two-qubit gate infidelity of 0.079(2)% across its operating zones. <d-cite key="ransford2026helios"></d-cite> |
| Mobile silicon spins | A two-spin experiment reported roughly 99% average two-qubit gate fidelity after moving the spins together. A separate teleportation test used postselection. <d-cite key="matsumoto2026mobile"></d-cite> |

Parentheses denote the reported uncertainty in the final digits. For example, 0.143(3)% means 0.143% with an uncertainty of 0.003 percentage points. The two percentages for Willow and Helios quantify different events. A logical memory cycle comprises many physical operations and a decoding step. A two-qubit gate benchmark characterizes one kind of operation.

### Why coherence divided by gate time is only a first check

Suppose a qubit has an energy-relaxation time of 100 microseconds and a gate lasts 50 nanoseconds. Their ratio is 2,000. Under a simple exponential decay model, an excited qubit left idle for the duration of 2,000 such gates retains just $$e^{-1}\approx 37\%$$ of its initial excited-state population. The ratio sets a timescale. It cannot tell us how many accurate gates we can execute.

During a computation the qubit changes state, neighbors are driven, and phase noise can matter even when the population stays fixed. A useful comparison specifies the actual circuit, how many instructions can run simultaneously, and how long measurement and reset take. <d-cite key="blais2021circuit,google2024willow"></d-cite>

## What did the experiment discard?

Some experiments flag a missing atom or photon. **Postselection** means keeping only trials that satisfy a stated condition. It can reveal how well an operation works when the carrier survives. To estimate the cost of obtaining a result, we also need to know what fraction of trials survive.

In a 2026 neutral-atom controlled-Z experiment, Evered and colleagues reported 99.854(4)% fidelity, increasing to 99.941(3)% after excluding atom loss. The difference looks small until we consider the corresponding infidelities, 0.146% and 0.059%. Both estimates are useful, provided we keep the selection rule attached. <d-cite key="evered2026nonlocal"></d-cite>

As a separate illustration, suppose a circuit contains 100 independent steps, each retaining 99% of trials, and any flagged loss requires a restart. Only $$0.99^{100}\approx 36.6\%$$ of attempts survive. A design that can correct a flagged loss instead of restarting changes the calculation. A useful paper reports what happens to the rejected trials, as well as the quality of the retained ones.

## From memory to computation

Error correction uses measurements of collective properties, called **checks**, to learn about errors without reading out the logical value. A decoder interprets the check outcomes. Increasing the code distance raises the minimum weight of an undetectable logical operation. Whether it helps in practice depends on the extra faults introduced by the larger circuit. <d-cite key="fowler2012surface"></d-cite>

There is a striking numerical coincidence in two experiments. Google reported a suppression factor of $$2.14\pm0.02$$ for an increase of two in surface-code distance in its memory study. Bluvstein and colleagues reported $$2.14\pm0.13$$ in a four-round neutral-atom characterization circuit using loss information and a learned decoder. The similar factors say how errors changed **within** each study. They do not imply equal error rates or equal running times. <d-cite key="google2024willow,bluvstein2025faulttolerant"></d-cite>

For an algorithm, the next questions are whether protected qubits can interact, whether measurement outcomes can influence subsequent operations in time, and how often the entire circuit succeeds. For a modular machine we also need to know how long one module waits for the other. A 2026 trapped-ion experiment showed remote entanglement surviving longer than its mean preparation time over 10 km of spooled fiber. That comparison puts two parts of a network on the same clock. <d-cite key="liu2026remote"></d-cite>

When I read a new hardware paper, I start by writing down the task, the unit of error, the acceptance condition, and the elapsed time. If one of them is missing, that is often the most useful question to ask the authors. For an example of how those questions change a routing decision, see [quantum networks and the cost of a usable pair](/blog/2026/quantum-networking/).
