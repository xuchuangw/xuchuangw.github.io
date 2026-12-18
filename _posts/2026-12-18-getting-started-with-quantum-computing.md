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
version: "1.2"
last_updated: 2026-12-18
changelog:
  - version: "1.2"
    date: 2026-12-18
    note: "Added one equation to each topic and explained how to read it."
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

I'd spend one to two hours on each topic. **Before moving on, I'd aim to explain the equation in my own words.** Each **Start here** link is free to read without an account. The lecture notes and textbook sections go into more detail.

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

A **qubit** is the basic unit of quantum information. Measuring it in the **computational basis** gives one of two outcomes, 0 or 1. For a qubit in a pure state, we assign a complex number called a **probability amplitude** to each outcome. Call these amplitudes $$\alpha$$ for 0 and $$\beta$$ for 1. The **Born rule** converts them into probabilities.

$$
\big(P(0),P(1)\big)=\big(\lvert\alpha\rvert^2,\lvert\beta\rvert^2\big)
$$

The vertical bars mean magnitude. Squaring each magnitude gives a probability, and the two probabilities add up to one. An amplitude of $$1/\sqrt{2}$$ gives a probability of one half. Changing its sign leaves that probability unchanged. Even with many identically prepared qubits, this measurement alone can't reveal the sign.

**Start here.** The Quantum Atlas uses a sphere to picture [a qubit](https://quantumatlas.umd.edu/entry/qubit/) and connects that picture to physical systems such as atoms and photons.

**Further reading.** Nielsen and Chuang §1.2 (p. 13) for the picture of a qubit, then §§2.2.1–2.2.3 (p. 80) for the rules connecting states, evolution, and measurement. [Quantum mechanics distilled](https://quantum.country/qm) gives a complementary account of those rules.

[CMU Lecture 3](https://www.cs.cmu.edu/~odonnell/quantum18/lecture03.pdf) covers measuring a single qubit.

### 2. Phase and interference

A **quantum gate** is a reversible operation on qubits. Write the amplitudes in a column, with $$\alpha$$ above $$\beta$$. The **Hadamard gate** (H) combines them by addition and subtraction.

$$
H\begin{pmatrix}\alpha\\ \beta\end{pmatrix}
=\frac{1}{\sqrt{2}}\begin{pmatrix}\alpha+\beta\\ \alpha-\beta\end{pmatrix}
$$

In the **plus state**, the amplitudes are equal, so the bottom entry cancels and we always measure 0. In the **minus state**, the amplitudes have equal magnitudes and opposite signs, so the top entry cancels and we always measure 1. That sign change is a **relative phase** of half a turn. The cancellation is **interference**, and it explains the opening example.

**Start here.** [Single qubit interference](https://qubit.guide/2.4-single-qubit-interference.html) puts a phase shift between two Hadamard gates. Follow the circuit diagram to see how changing the phase changes the output probabilities.

**Further reading.** Nielsen and Chuang §1.3.1 (p. 17) on single-qubit gates and §1.3.3 (p. 22) on measurement bases. The short discussion in §2.2.7 (p. 93) explains why multiplying _both_ amplitudes by the same phase leaves every measurement probability unchanged.

[CMU Lecture 5.5](https://www.cs.cmu.edu/~odonnell/quantum18/lecture05.5.pdf) covers why global phase has no observable effect.

### 3. Quantum circuits

A **quantum circuit** is a sequence of operations, usually drawn from left to right with one wire per qubit. Two qubits have four possible computational-basis outcomes, 00, 01, 10, and 11. To describe two independently prepared pure states together, we multiply their amplitudes in all four combinations. This is the **tensor product**.

The notation $$\lvert a,b\rangle$$, read “ket a, b,” labels a two-qubit basis state. We can omit the comma when both bits are digits. The controlled-NOT (CNOT) gate uses the first bit, $$a$$, as the control and the second, $$b$$, as the target.

$$
\mathrm{CNOT}\,\lvert a,b\rangle
=\lvert a,a\oplus b\rangle
$$

The symbol $$\oplus$$ means addition modulo two (XOR). The control stays the same. A control of 0 leaves the target alone, and a control of 1 flips it. For a **superposition**, a weighted sum of basis states, we apply this rule to each term without measuring the control.

**Start here.** IBM's [Circuits](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/circuits) begins with familiar classical logic gates. Follow the wires from input to output before moving to the quantum diagrams.

**Further reading.** Nielsen and Chuang §2.1.7 (p. 71) on tensor products and §1.3.4 (p. 22) on circuit diagrams. For a second pass, §§4.2–4.4 cover single-qubit operations, controlled gates, and measurement. [Quirk](https://algassert.com/quirk) is a browser simulator for visualizing small circuits.

[CMU Lecture 10](https://www.cs.cmu.edu/~odonnell/quantum18/lecture10.pdf) covers the quantum circuit model.

## What entanglement makes possible

### 4. Entanglement

Two qubits are **entangled** when their joint state cannot be explained by preparing them separately, even with shared randomness. Start with 00, apply H to the first qubit, then use it as the control of a CNOT on the second. The result is a **Bell pair**.

$$
\lvert\Phi^+\rangle
=\frac{\lvert00\rangle+\lvert11\rangle}{\sqrt{2}}
$$

Only 00 and 11 have nonzero amplitudes. Each occurs half the time, so either qubit looks random on its own, yet the two results always agree.

Two copies of a fair classical bit would also agree. The plus sign in the equation tells us something more. If both observers apply H before measuring, the amplitudes for 01 and 10 cancel. The Bell pair still gives matching results in this **plus/minus basis**, while the classical mixture gives independent results.

**Start here.** [Bell states](https://qubit.guide/5.7-bell-states.html) follows the amplitudes through the two gates above. The first circuit is enough for a first pass.

**Further reading.** Nielsen and Chuang §1.3.6 (p. 25) for Bell states and §2.2.8 (p. 93) for composite systems. Return to §2.4.3 (p. 105) after topic 9 for the mathematical description of one half of the pair.

[CMU Lecture 6](https://www.cs.cmu.edu/~odonnell/quantum18/lecture06.pdf) covers partial measurement and entanglement.

### 5. Quantum teleportation

**Quantum teleportation** transfers an unknown quantum state $$\lvert\psi\rangle$$ from one qubit to another. Alice and Bob share the Bell pair from topic 4. Alice measures her half together with the qubit she wants to transfer. This **Bell measurement** gives two classical bits, $$a$$ and $$b$$. They tell Bob how to recover the original state from his qubit, whose state just after the measurement is $$\lvert\psi_B\rangle$$.

$$
Z^a X^b\lvert\psi_B\rangle=\lvert\psi\rangle
$$

Read the gates from right to left. Bob applies the bit flip $$X$$ if the second bit is 1, then the phase flip $$Z$$ if the first bit is 1. The bit flip swaps the two amplitudes, and the phase flip changes the sign of the second. An exponent of 0 means skip that gate. The message 10 therefore calls for a phase flip alone.

The protocol consumes the Bell pair and leaves Alice without a copy. This agrees with the **no-cloning theorem**, which rules out a device that can perfectly copy any unknown quantum state.

**Start here.** The illustrated [Quantum Atlas guide to teleportation](https://quantumatlas.umd.edu/entry/teleportation/) tracks what travels between the two locations and what Alice and Bob must share in advance.

**Further reading.** [How quantum teleportation works](https://quantum.country/teleportation), then Nielsen and Chuang §§1.3.5–1.3.7 (p. 24) for the connection between copying, Bell states, and teleportation. My post on [quantum networks](/blog/2026/quantum-networking/) looks at the cost of distributing that shared pair.

[CMU Lecture 8](https://www.cs.cmu.edu/~odonnell/quantum18/lecture08.pdf) covers the no-cloning theorem and teleportation.

## How quantum algorithms work

### 6. Oracles and phase kickback

An **oracle** is a circuit that lets an algorithm evaluate a function. One use of the oracle counts as one **query**. Consider an oracle $$U_f$$ that flips an output qubit whenever the function $$f$$ returns 1. Prepare the output in the minus state $$\lvert-\rangle$$ from topic 2.

$$
U_f\lvert x\rangle\lvert-\rangle
=(-1)^{f(x)}\lvert x\rangle\lvert-\rangle
$$

Here $$x$$ labels an input. Flipping the minus state swaps its two amplitudes, which reverses both signs. The factor in front is therefore +1 for inputs where the function returns 0 and −1 where it returns 1. In a superposition of inputs, these signs can change the relative phase between terms. This is **phase kickback**.

Deutsch's algorithm uses the resulting interference to decide whether a function from one bit to one bit gives the same answer for both inputs. One quantum query suffices. A classical algorithm needs two queries to be certain.

**Start here.** [Phase kick-back](https://qubit.guide/5.12-phase-kick-back.html) compares two circuit diagrams. Look for the phase gate from topic 2 and see how a controlled operation takes its place.

**Further reading.** Nielsen and Chuang §§1.4.1–1.4.3 (p. 29), especially the circuit on p. 32 and the calculation that follows. For a broader account of what counts as a query, see IBM's [Fundamentals of quantum algorithms](https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms).

[CMU Lecture 11](https://www.cs.cmu.edu/~odonnell/quantum18/lecture11.pdf) continues with a discussion of finding XOR patterns with quantum queries.

### 7. Grover's search algorithm

Suppose one of $$N$$ items is marked. We start with equal amplitudes for all items. A **phase oracle** changes the sign of the marked amplitude. Let $$a_i$$ be the amplitude of item $$i$$ after this sign change, and let $$\bar a$$ be the mean of all the amplitudes at that point. The **diffusion operator** reflects each amplitude about the mean.

$$
a_i' = 2\bar a-a_i
$$

The prime denotes the new amplitude. With four items, the oracle leaves three amplitudes at ½ and changes the marked one to −½. Their mean is ¼. The reflection sends the marked amplitude to 1 and all the others to 0, so one query suffices in this case.

This process is called **amplitude amplification**. With one marked item among many, about $$\pi\sqrt{N}/4$$ queries give a success probability close to one. More repetitions can lower it again. The speedup counts queries, so the time needed to run the oracle still matters.

**Start here.** The SciBits post [Grover’s Algorithm](https://www.scibits.blog/posts/grover/) explains why two reflections produce a rotation. I'd read through “Number of Iterations” and save the code for later.

**Further reading.** [How the quantum search algorithm works](https://quantum.country/search), then Nielsen and Chuang §§6.1.1–6.1.2 (p. 248) for the oracle and procedure. The geometric picture in §6.1.3 (p. 252) explains why too many repetitions can reduce the chance of success.

[CMU Lecture 18](https://www.cs.cmu.edu/~odonnell/quantum18/lecture18.pdf) covers Grover's algorithm.

### 8. Quantum phase estimation

An **eigenstate** $$\lvert u\rangle$$ of a gate $$U$$ is a state that the gate leaves unchanged apart from a phase. **Quantum phase estimation** estimates the phase as a fraction of a full turn, denoted by $$\phi$$.

$$
U\lvert u\rangle=e^{2\pi i\phi}\lvert u\rangle
$$

The exponential is a complex number of magnitude one, with $$i$$ the imaginary unit. We count turns from zero up to, but excluding, one full turn. For half a turn it is −1. Multiplying the entire state by −1 has no observable effect, but applying $$U$$ only when a control qubit is 1 changes the relative phase on that control. In the half-turn case, a control prepared in the plus state becomes the minus state.

To distinguish finer fractions of a turn, the circuit uses several controls and different powers of $$U$$. The inverse quantum Fourier transform combines the information on the controls so that measuring them gives a binary estimate of $$\phi$$.

**Start here.** [Phase estimation](https://qubit.guide/10.8-phase-estimation.html) starts with just two possible phases, zero and half a turn. That first example connects the longer algorithm to the plus and minus states in topic 2.

**Further reading.** Nielsen and Chuang §5.2 (p. 221) for the circuit, focusing first on phases with an exact, short binary expansion. Return to §5.1 (p. 217) for the Fourier transform. I'd leave the application to order-finding in §5.3.1 (p. 226) for a second pass.

[CMU Lecture 14](https://www.cs.cmu.edu/~odonnell/quantum18/lecture14.pdf) covers background on the Fourier transform used in phase estimation.

## When the hardware is imperfect

### 9. Noise and mixed states

Compare a qubit in the plus state with one prepared by tossing a fair coin and choosing 0 or 1. Both give equally likely outcomes in the computational basis. After H, the plus state gives 0 with certainty, while the **mixed state** from the coin toss still gives a random bit.

Interaction with the environment can gradually turn the plus state into that mixture. This loss of a stable relative phase is called **dephasing**. A **density matrix** can describe every stage of this example.

$$
\rho(c)=\frac{1}{2}\begin{pmatrix}1&c\\ c&1\end{pmatrix}
$$

The diagonal entries are the probabilities of 0 and 1. They stay at one half. The off-diagonal entries track **coherence**, the ability of the two terms to interfere. As $$c$$ falls from 1 to 0, the certainty of measuring 0 after H gives way to a fair coin toss.

**Start here.** [Instructive examples](https://qubit.guide/8.3-instructive-examples.html) puts the density matrices for a superposition and a statistical mixture side by side. Look at the entries off the main diagonal to see where the two cases differ.

**Further reading.** Nielsen and Chuang §2.4.1 (p. 99) for mixtures and §8.3.3 (p. 376) for random bit and phase flips. Compare §8.3.5 (p. 380) on amplitude damping, which can change the computational-basis probabilities as well.

[CMU Lecture 21](https://www.cs.cmu.edu/~odonnell/quantum18/lecture21.pdf) covers mixed states and density matrices.

### 10. Quantum error correction

The **three-qubit bit-flip code** stores one logical qubit in three physical qubits. It encodes 0 as 000 and 1 as 111, preserving the amplitudes $$\alpha$$ and $$\beta$$ of the original qubit. Here is what happens when a bit flip $$X_2$$ hits the middle qubit.

$$
\begin{aligned}
&X_2\big(\alpha\lvert000\rangle+\beta\lvert111\rangle\big)\\
&\quad=\alpha\lvert010\rangle+\beta\lvert101\rangle
\end{aligned}
$$

In both terms on the second line, the middle bit differs from each neighbor. Two **parity checks** compare adjacent bits. Their results, called the **error syndrome**, are identical for 010 and 101. If at most one bit flipped, those two mismatches pinpoint the middle qubit. Flipping it back restores the encoded state without revealing the values of the amplitudes.

A phase flip leaves both checks unchanged, so protecting against phase errors requires additional checks.

**Start here.** Microsoft's [three-qubit code example](https://learn.microsoft.com/en-us/azure/quantum/concepts-error-correction) follows a qubit from encoding through error detection. The diagrams show how extra qubits record the parity checks.

**Further reading.** Nielsen and Chuang §§10.1.1–10.1.2 (p. 427) for the two three-qubit codes. Section 10.2 (p. 432) shows how the Shor code combines their ideas. IBM's [Foundations of quantum error correction](https://quantum.cloud.ibm.com/learning/en/courses/foundations-of-quantum-error-correction) is a longer follow-up.

For lecture notes, I'd read [A. C. Quillen's introduction to quantum error correction](https://astro.pas.rochester.edu/~aquillen/phy265/lectures/QI_E.pdf#page=3), §2.1 (pp. 3–6). The example on p. 6 shows how the code preserves a superposition during correction.

The first question in this guide was how to make a relative phase visible. The last is how to keep that phase intact while a machine computes. For a look at what that requires in the lab, I've compared five hardware platforms in [How to build a quantum computer](/blog/2026/how-to-build-a-quantum-computer/).
