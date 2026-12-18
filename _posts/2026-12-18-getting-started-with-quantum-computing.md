---
layout: distill
title: "Getting started with quantum computing"
description: "Ten ideas to study in order, from qubits to error correction, with selected readings from Quantum Country and Nielsen and Chuang."
date: 2026-12-18
tags: quantum overview
categories: research
giscus_comments: false
related_posts: true
bibliography: quantum_computing_101.bib
authors:
  - name: Xuchuang Wang
    url: "/"
version: "1.1"
last_updated: 2026-12-18
changelog:
  - version: "1.1"
    date: 2026-12-18
    note: "Added a free introductory reading for each topic and clarified how the examples connect."
  - version: "1.0"
    date: 2026-12-18
    note: "Initial publication."
toc:
  - name: "Ten topics at a glance"
  - name: "From qubits to circuits"
  - name: "What entanglement makes possible"
  - name: "How quantum algorithms work"
  - name: "When the hardware is imperfect"
---

Imagine two ways to prepare a qubit. Both give you 0 half the time and 1 half the time. Now apply the same operation to each before measuring. The first preparation always gives 0. The second always gives 1. What did that operation reveal?

The answer is a difference in _relative phase_. I'd start here because the same idea helps explain how quantum algorithms extract information and how noise can destroy it.

## Ten topics at a glance

I'd spend one to two hours on each topic. Each **Start here** link is free to read without an account. The textbook sections and lecture notes are optional if you want to follow the mathematics.

|     | Topic                                                       | Guiding question                                                             |
| --- | ----------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 1   | [Qubits and measurement](#1-qubits-and-measurement)         | What can we learn from one measurement?                                      |
| 2   | [Phase and interference](#2-phase-and-interference)         | How can a minus sign change an outcome?                                      |
| 3   | [Quantum circuits](#3-quantum-circuits)                     | How do gates act on a register of qubits?                                    |
| 4   | [Entanglement](#4-entanglement)                             | How can a pair have a definite state while each part looks random?           |
| 5   | [Quantum teleportation](#5-quantum-teleportation)           | What does it take to transfer an unknown state?                              |
| 6   | [Oracles and phase kickback](#6-oracles-and-phase-kickback) | How can one query reveal a property of a function?                           |
| 7   | [Grover's search algorithm](#7-grovers-search-algorithm)    | How do we amplify the chance of finding a marked item?                       |
| 8   | [Quantum phase estimation](#8-quantum-phase-estimation)     | How does a quantum circuit turn a phase into a number?                       |
| 9   | [Noise and mixed states](#9-noise-and-mixed-states)         | How can a qubit lose information without changing its 0 and 1 probabilities? |
| 10  | [Quantum error correction](#10-quantum-error-correction)    | How do we detect an error without reading the encoded information?           |

**For a quick introduction**, I'd start with Andy Matuschak and Michael Nielsen's [Quantum Country](https://quantum.country/). Read [Quantum computing for the very curious](https://quantum.country/qcvc) alongside topics 1–4, then follow the search example in topic 7. Basic matrix multiplication and complex numbers are enough to get started.

**For the details**, I'd keep Michael A. Nielsen and Isaac L. Chuang's _Quantum Computation and Quantum Information_ nearby. My short route through the book is §§1.2–1.3, selected parts of §2.2, §§4.2–4.4, and §6.1. The references below use the [10th anniversary edition](https://assets.cambridge.org/97811070/02173/toc/9781107002173_toc.pdf). Page numbers indicate where to start. The longer readings are there for a second pass.

Several readings come from [Introduction to Quantum Information Science](https://qubit.guide/), the free online book by Artur Ekert, Timothy Hosgood, Alastair Kay, and Chiara Macchiavello. I've linked directly to the relevant sections.

For a computer science perspective, I'd pair the book with [Ryan O'Donnell's 2018 quantum computing course at Carnegie Mellon](https://www.cs.cmu.edu/~odonnell/quantum18/). The course page includes videos. The CMU links below go straight to the PDF notes, with lecture numbers from the original course.

## From qubits to circuits

### 1. Qubits and measurement

A **qubit** is the basic unit of quantum information. Measuring it in the **computational basis** means asking which of two outcomes we get, 0 or 1. To describe a pure state, we assign each outcome a complex number called a **probability amplitude**. The Born rule says that the probability of each outcome is the squared magnitude of its amplitude. Repeating the measurement on identically prepared qubits lets us estimate those probabilities.

**Start here.** The Quantum Atlas uses a sphere to picture [a qubit](https://quantumatlas.umd.edu/entry/qubit/) and connects that picture to physical systems such as atoms and photons.

**Further reading.** Nielsen and Chuang §1.2 (p. 13) for the picture of a qubit, then §§2.2.1–2.2.3 (p. 80) for the rules connecting states, evolution, and measurement. [Quantum mechanics distilled](https://quantum.country/qm) gives a complementary account of those rules.

[CMU Lecture 3](https://www.cs.cmu.edu/~odonnell/quantum18/lecture03.pdf) covers measuring a single qubit.

### 2. Phase and interference

The **plus state** and **minus state** both give 0 and 1 with equal probability. In the plus state the two amplitudes are equal. In the minus state they have opposite signs. That sign difference is a **relative phase** of half a turn.

A **quantum gate** is a reversible operation on qubits. The Hadamard gate (H) combines the two amplitudes by taking their sum and difference, each divided by the square root of two. This is **interference**. For the plus state the difference vanishes, so we measure 0. For the minus state the sum vanishes, so we measure 1. That's the operation in the opening example.

**Start here.** [Single qubit interference](https://qubit.guide/2.4-single-qubit-interference.html) puts a phase shift between two Hadamard gates. Follow the circuit diagram to see how changing the phase changes the output probabilities.

**Further reading.** Nielsen and Chuang §1.3.1 (p. 17) on single-qubit gates and §1.3.3 (p. 22) on measurement bases. The short discussion in §2.2.7 (p. 93) explains why multiplying _both_ amplitudes by the same phase leaves every measurement probability unchanged.

[CMU Lecture 5.5](https://www.cs.cmu.edu/~odonnell/quantum18/lecture05.5.pdf) covers why global phase has no observable effect.

### 3. Quantum circuits

A **quantum circuit** is a sequence of operations, usually drawn from left to right with one wire per qubit. Two qubits have four possible computational-basis outcomes, 00, 01, 10, and 11. To describe two independently prepared qubits together, we multiply their amplitudes in all four combinations. This is the **tensor product**.

The controlled-NOT (CNOT) gate flips the target qubit when the control is 1. If the control is in a **superposition**, a combination of 0 and 1, the gate acts on both parts without measuring which one is present.

**Start here.** IBM's [Circuits](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/circuits) begins with familiar classical logic gates. Follow the wires from input to output before moving to the quantum diagrams.

**Further reading.** Nielsen and Chuang §2.1.7 (p. 71) on tensor products and §1.3.4 (p. 22) on circuit diagrams. For a second pass, §§4.2–4.4 cover single-qubit operations, controlled gates, and measurement. [Quirk](https://algassert.com/quirk) is a browser simulator for visualizing small circuits.

[CMU Lecture 10](https://www.cs.cmu.edu/~odonnell/quantum18/lecture10.pdf) covers the quantum circuit model.

## What entanglement makes possible

### 4. Entanglement

Two qubits are **entangled** when their joint state cannot be explained by preparing them separately, even with shared randomness. Start with 00, apply H to the first qubit, then use it as the control of a CNOT on the second. The result is a **Bell pair**. Each outcome looks random on its own, but the two outcomes always agree.

Two copies of a fair classical bit would also agree. The difference appears when both observers measure in the **plus/minus basis**, which they can do by applying H before the usual measurement. This Bell pair still gives matching results. The classical mixture of 00 and 11 now gives independent results.

**Start here.** [Bell states](https://qubit.guide/5.7-bell-states.html) follows the amplitudes through the two gates above. The first circuit is enough for a first pass.

**Further reading.** Nielsen and Chuang §1.3.6 (p. 25) for Bell states and §2.2.8 (p. 93) for composite systems. Return to §2.4.3 (p. 105) after topic 9 for the mathematical description of one half of the pair.

[CMU Lecture 6](https://www.cs.cmu.edu/~odonnell/quantum18/lecture06.pdf) covers partial measurement and entanglement.

### 5. Quantum teleportation

**Quantum teleportation** transfers an unknown quantum state from one qubit to another. Alice and Bob first share a Bell pair. Alice measures her half together with the qubit she wants to transfer. This **Bell measurement** gives two classical bits. Bob needs those bits to know which correction to apply to his qubit.

The protocol consumes the Bell pair and leaves Alice without a copy. This agrees with the **no-cloning theorem**, which rules out a device that can perfectly copy any unknown quantum state.

**Start here.** The illustrated [Quantum Atlas guide to teleportation](https://quantumatlas.umd.edu/entry/teleportation/) tracks what travels between the two locations and what Alice and Bob must share in advance.

**Further reading.** [How quantum teleportation works](https://quantum.country/teleportation), then Nielsen and Chuang §§1.3.5–1.3.7 (p. 24) for the connection between copying, Bell states, and teleportation. My post on [quantum networks](/blog/2026/quantum-networking/) looks at the cost of distributing that shared pair.

[CMU Lecture 8](https://www.cs.cmu.edu/~odonnell/quantum18/lecture08.pdf) covers the no-cloning theorem and teleportation.

## How quantum algorithms work

### 6. Oracles and phase kickback

An **oracle** is a circuit that lets an algorithm evaluate a function. One use of the oracle counts as one **query**. Consider an oracle that flips an output qubit whenever the function returns 1. If that qubit starts in the minus state, the flip multiplies the corresponding input amplitude by −1. This transfer of a phase to the input is called **phase kickback**.

Deutsch's algorithm uses the resulting interference to decide whether a function from one bit to one bit gives the same answer for both inputs. One quantum query suffices. A classical algorithm needs two queries to be certain.

**Start here.** [Phase kick-back](https://qubit.guide/5.12-phase-kick-back.html) compares two circuit diagrams. Look for the phase gate from topic 2 and see how a controlled operation takes its place.

**Further reading.** Nielsen and Chuang §§1.4.1–1.4.3 (p. 29), especially the circuit on p. 32 and the calculation that follows. For a broader account of what counts as a query, see IBM's [Fundamentals of quantum algorithms](https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms).

[CMU Lecture 11](https://www.cs.cmu.edu/~odonnell/quantum18/lecture11.pdf) continues with a discussion of finding XOR patterns with quantum queries.

### 7. Grover's search algorithm

Suppose one of N items is marked. We start with equal amplitudes for all items. A **phase oracle** changes the sign of the marked amplitude. The **diffusion operator** then reflects each amplitude about the mean, making the marked item more likely to appear when we measure.

This process is called **amplitude amplification**. After roughly the square root of N oracle calls, the probability of success can be close to one. More repetitions can lower it again. The speedup counts queries, so the time needed to run the oracle still matters.

**Start here.** The SciBits post [Grover’s Algorithm](https://www.scibits.blog/posts/grover/) explains why two reflections produce a rotation. I'd read through “Number of Iterations” and save the code for later.

**Further reading.** [How the quantum search algorithm works](https://quantum.country/search), then Nielsen and Chuang §§6.1.1–6.1.2 (p. 248) for the oracle and procedure. The geometric picture in §6.1.3 (p. 252) explains why too many repetitions can reduce the chance of success.

[CMU Lecture 18](https://www.cs.cmu.edu/~odonnell/quantum18/lecture18.pdf) covers Grover's algorithm.

### 8. Quantum phase estimation

An **eigenstate** of a gate is a state that the gate leaves unchanged apart from a phase. We can't measure that overall phase directly. A controlled gate lets us apply the operation in one part of a superposition and leave the other part alone. Phase kickback turns the difference into a relative phase on the control qubit.

**Quantum phase estimation** uses several control qubits and different powers of the gate to estimate the phase as a fraction of a full turn. The inverse quantum Fourier transform combines the information on the controls so that measuring them gives the estimate in binary.

**Start here.** [Phase estimation](https://qubit.guide/10.8-phase-estimation.html) starts with just two possible phases, zero and half a turn. That first example connects the longer algorithm to the plus and minus states in topic 2.

**Further reading.** Nielsen and Chuang §5.2 (p. 221) for the circuit, focusing first on phases with an exact, short binary expansion. Return to §5.1 (p. 217) for the Fourier transform. I'd leave the application to order-finding in §5.3.1 (p. 226) for a second pass.

[CMU Lecture 14](https://www.cs.cmu.edu/~odonnell/quantum18/lecture14.pdf) covers background on the Fourier transform used in phase estimation.

## When the hardware is imperfect

### 9. Noise and mixed states

Compare a qubit in the plus state with a qubit prepared by tossing a fair coin and choosing 0 or 1. Both give equally likely outcomes in the computational basis. After H, the plus state gives 0 with certainty, while the **mixed state** from the coin toss still gives a random bit.

Interaction with the environment can gradually turn the plus state into that mixture. This loss of a stable relative phase is called **dephasing**. A **density matrix** describes both pure and mixed states and lets us track the loss of interference.

**Start here.** [Instructive examples](https://qubit.guide/8.3-instructive-examples.html) puts the density matrices for a superposition and a statistical mixture side by side. Look at the entries off the main diagonal to see where the two cases differ.

**Further reading.** Nielsen and Chuang §2.4.1 (p. 99) for mixtures and §8.3.3 (p. 376) for random bit and phase flips. Compare §8.3.5 (p. 380) on amplitude damping, which can change the computational-basis probabilities as well.

[CMU Lecture 21](https://www.cs.cmu.edu/~odonnell/quantum18/lecture21.pdf) covers mixed states and density matrices.

### 10. Quantum error correction

The **three-qubit bit-flip code** stores one logical qubit in three physical qubits. It encodes 0 as 000 and 1 as 111, preserving the amplitudes of any superposition. Two **parity checks** tell us whether the first and second qubits agree and whether the second and third agree.

The pair of check results is the **error syndrome**. If both checks report a mismatch and at most one bit flipped, the middle qubit must have flipped. We can correct it without learning the encoded value. A phase flip leaves both checks unchanged, so protecting against phase errors requires additional checks.

**Start here.** Microsoft's [three-qubit code example](https://learn.microsoft.com/en-us/azure/quantum/concepts-error-correction) follows a qubit from encoding through error detection. The diagrams show how extra qubits record the parity checks.

**Further reading.** Nielsen and Chuang §§10.1.1–10.1.2 (p. 427) for the two three-qubit codes. Section 10.2 (p. 432) shows how the Shor code combines their ideas. IBM's [Foundations of quantum error correction](https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction) is a longer follow-up.

For lecture notes, I'd read [A. C. Quillen's introduction to quantum error correction](https://astro.pas.rochester.edu/~aquillen/phy265/lectures/QI_E.pdf#page=3), §2.1 (pp. 3–6). The example on p. 6 shows how the code preserves a superposition during correction.

The first question in this guide was how to make a relative phase visible. The last is how to keep that phase intact while a machine computes. For a look at what that requires in the lab, I've compared five hardware platforms in [How to build a quantum computer](/blog/2026/how-to-build-a-quantum-computer/).
