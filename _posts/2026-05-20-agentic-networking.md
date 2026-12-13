---
layout: distill
title: "Agentic networks and the value of sharing information"
description: "When should agents exchange observations? A routing example connects cooperative bandits, communication costs, and the evaluation of language-model teams."
date: 2026-05-20
tags: agentic
categories: research
giscus_comments: false
related_posts: true
bibliography: quantum_computing_101.bib
authors:
  - name: Xuchuang Wang
    url: "/"
version: "1.1"
last_updated: 2026-12-13
changelog:
  - version: "1.1"
    date: 2026-12-13
    note: "Added a worked example of biased pooling, clarified communication guarantees, and reviewed recent evidence on agent teams."
  - version: "1.0"
    date: 2026-05-20
    note: "Initial publication."
toc:
  - name: "What is an agentic network?"
  - name: "When pooling data helps"
  - name: "What does cooperation cost?"
  - name: "How to design the messages"
  - name: "What changes for language models?"
  - name: "How I would test a new protocol"
---

Two regional controllers send requests to the same pair of servers. A controller observes the latency of the server it chose. It can send that observation to its peer, saving the peer a trial. But if the regions have different network paths, the fastest server for one may be the slowest for the other.

This is the question I use to think about **agentic networking**. When does a message improve another agent’s next decision enough to justify sending it?

## What is an agentic network?

I use the term for a collection of decision makers that observe part of a system, act on it, and exchange information. An agent might be a controller, a recommendation service, or a language model with access to tools. A communication link specifies who can send information to whom. A decision rule specifies how a recipient uses that information.

Two distinctions matter. Agents may share a goal while seeing different data. They may also communicate without updating their model parameters. A language model that revises a plan after reading a tool result and a learner that estimates a server’s success probability both use feedback, but the guarantees we can prove for them differ. <d-cite key="wang2025async,dai2026maco"></d-cite>

<figure class="l-body">
  <img src="/assets/img/agentic_network_what.svg" alt="A planner, language model, tool user, sensor, and actuator exchange goals, observations, and results." class="img-fluid rounded" />
</figure>

## When pooling data helps

Suppose a successful request is one that finishes before a deadline. Each controller chooses one server per request and observes success or failure for that server alone. This is **bandit feedback**. The unchosen server’s outcome remains unknown. <d-cite key="lattimore2020bandits"></d-cite>

If both controllers see the same success probability for a given server and trials are independent, each observation helps both controllers. Suppose one reports 9 successes in 10 trials and the other 60 in 100. At a fixed sample size, the pooled estimate is $$69/110$$, or about 63%. Giving the two percentages equal weight would give 75%. The sample counts carry information that the averages alone lose.

Now change one assumption. Let success rates depend on region. The following numbers are illustrative.

| Region | Server A | Server B | Better choice |
|:---|---:|---:|:---|
| East | 90% | 70% | A |
| West | 50% | 80% | B |
| Equal traffic mix | 70% | 75% | B |

If the service must choose one default, B maximizes expected success for this traffic mix. If it can choose by region, routing East to A and West to B raises the expected success rate to 85%. With enough observations, a learner estimating the global averages will confidently choose B. More data cannot repair the mismatch between a global objective and a local decision.

In our work on stochastic block models, agents in a cluster share reward distributions, while different clusters can disagree. Cluster membership also influences who communicates. The algorithm combines evidence using that structure and estimates the clusters when they are unknown. <d-cite key="xu2026clusters"></d-cite>

<figure class="l-body">
  <img src="/assets/img/agentic_network_why.svg" alt="Three reasons to coordinate agents include pooling observations, combining different capabilities, and choosing responses for a user." class="img-fluid rounded" />
</figure>

## What does cooperation cost?

To formalize the tradeoff, let $$\mu_{i,a}$$ be the expected reward of action $$a$$ for agent $$i$$. Let $$A_{i,t}$$ be the action chosen on its $$t$$-th decision. With stationary rewards and no resource conflicts, one measure of the agent’s expected loss from learning is its **pseudo-regret** over $$T_i$$ decisions. <d-cite key="lattimore2020bandits"></d-cite>

$$
R_i(T_i)=\sum_{t=1}^{T_i}
\mathbb{E}\!\left[\max_a\mu_{i,a}-\mu_{i,A_{i,t}}\right].
$$

The benchmark knows the means and always picks the locally best action. Summing over agents gives group regret. A low group total can hide a poor outcome for one participant, especially if that agent does most of the exploration. Our work on cooperative bandits studies both individual and group guarantees. <d-cite key="yang2026cooperation"></d-cite>

The benchmark also changes when actions compete. If ten agents choose a server that can handle only three requests, the sum of their unconstrained best rewards may be unattainable. Our model of shareable arms caps the reward-producing load at an unknown capacity. The learner must discover both how productive each resource is and how many assignments it can support. <d-cite key="wang2022shareable"></d-cite>

## How to design the messages

A protocol has to say what information travels, when it travels, and how it is counted. Here is one possible design for the two controllers.

1. **Send sufficient statistics.** For stationary Bernoulli rewards in one region, a server identifier, trial count, and success count summarize the observations. Tag each batch by sender and sequence number so that a retry cannot count twice.
2. **Send on a trigger.** One simple rule sends an update when the local sample count reaches 1, 2, 4, 8, and so on. After $$n\geq 1$$ observations this produces $$1+\lfloor\log_2 n\rfloor$$ updates for that sender and server. Between updates the peer works with stale information.
3. **Count the actual traffic.** A round of directed messages between every pair of $$m$$ agents costs $$m(m-1)$$ transmissions. A coordinator collecting and returning one message per peer costs $$2(m-1)$$, but may carry much larger payloads. A message count alone cannot determine bandwidth or waiting time.

<figure class="l-body">
  <img src="/assets/img/agentic_network_how.svg" alt="Agents decide when to send local evidence, pool compatible estimates, and track the learning and communication costs separately." class="img-fluid rounded" />
</figure>

The doubling rule gives a bound on update counts. It says nothing by itself about regret. In asynchronous systems, a fast agent might finish most of its decisions before a slower peer has enough observations to trigger an update. My collaborators and I have studied on-demand exchanges and compared fully distributed protocols with leader-coordinated ones under asynchronous play. <d-cite key="chen2023demand,wang2025async"></d-cite>

Two recent results illustrate why the accounting convention matters.

- **Counting bits.** Our NeurIPS 2025 work separates early decisions about eliminating weak actions from later refinements of reward estimates. Agents buffer and quantize the statistics they send and communicate changes to previous estimates. The analysis charges for the bits in these messages. <d-cite key="zhang2025bits"></d-cite>
- **Counting communication events.** In our 2026 *IEEE Transactions on Networking* paper, agents play the same stochastic bandit. Controlling how far their local information falls behind full sharing lets us obtain optimal orders of group and individual regret with a communication bound independent of the time horizon under the paper’s model. The bound can still depend on the problem instance. A message carrying a growing count can also require more bits. <d-cite key="yang2026cooperation"></d-cite>

## What changes for language models?

Consider two ways of using three language models. In one, each proposes an answer and a selector decides which answer to show. In the other, the models exchange critiques before writing a joint response. The first setting lets us study **selection** using feedback about candidate responses. The second raises a separate question about the effect of communication on the responses themselves.

In our AAAI 2026 paper, MACO uses local agents to eliminate less promising responses and a server to adapt selection from aggregated preferences. The agents can solicit further preference information. The learning objective concerns which answer to serve under the model of user feedback. It does not establish that adding a debating agent improves reasoning or that selecting preferred answers guarantees factual accuracy. <d-cite key="dai2026maco"></d-cite>

Does the task divide into independent parts? In a study of 180 configurations with standardized tools and token budgets, Kim and colleagues found that central coordination helped on a parallelizable financial reasoning benchmark. The multi-agent variants they tested performed worse on sequential reasoning tasks. A natural experiment is to give agents separate documents to analyze, then compare that with a problem in which each step depends on the previous answer. <d-cite key="kim2025scaling"></d-cite>

User interaction adds another dependency. In an October 2026 preprint, Yang and Shi studied teams that had to follow a policy while conversing with a user. They compared a single agent with a centrally coordinated team using the same underlying model in simulated customer-service conversations. With their fixed user simulator the team did worse in 12 of 13 valid comparisons and tied in one. A different simulator changed one conclusion, and the planner lacked access to tool schemas. Those details limit what we can infer about other teams. <d-cite key="yang2026dualcontrol"></d-cite>

## How I would test a new protocol

For the regional controllers, I would compare independent learning, periodic sharing, and the proposed protocol on the same traffic traces. I would report each region’s deadline misses, total transmitted bits, and the time between observing a change and acting on it. Then I would change the traffic mix to see whether the method still chooses the right server for each region.

For a language-model team, I would record where failures originate. Cemri and colleagues distinguish faults in system design, disagreements between agents, and failures to verify an answer. If a team proposes a correct solution but approves an incorrect one, the verifier is a good place to start. <d-cite key="cemri2025failures"></d-cite>

I would include a single model with the same tools and a second baseline that draws independent answers and selects among them without debate. I would match the token budget, count tool calls, and record both task success and harmful side effects. This separates the benefit of exchanging messages from the benefit of simply getting more attempts.

The same question arises in [quantum networking](/blog/2026/quantum-networking/), where collecting one more observation can consume an entangled pair. In both settings, I want to know which decision a new observation could change before paying for it.

[Research opportunities at HKBU](/openings/)
