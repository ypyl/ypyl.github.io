---
layout: post
title: "AlphaFold Kinome Ranks the Right Kinase in the Top 12, Against 33 for Peptide Screens"
date: 2026-12-12
categories: news
---

Google DeepMind published **AlphaFold Kinome** on **2026-12-10**, a model built on AlphaFold 3 that predicts which kinase switches a given protein on or off. For more than **95%** of known phosphate sites across species, nobody knows the kinase responsible, and finding out by hand needs a wet-lab assay. AlphaFold Kinome models the kinase, the full-length target protein and the required cofactors together in 3D, then ranks candidate kinases against each site.

On unseen human sites tested against all **372** active human serine and threonine kinases, a known kinase lands in the **top 12** predictions on average, against **top 33** for wet-lab peptide screening. In the highest trust tier the true kinase reaches a median rank of **5**, and the top four trust tiers cover roughly **80%** of catalogued human sites. Each prediction carries a pairwise interaction probability and a site trust score, and the lowest tier is flagged for abstention rather than a guess.

The model was trained only on human and mouse data, and still transferred: in fission yeast, which split from mammals more than a billion years ago, it placed the true kinase at a median rank of **4** across all **109** active yeast kinases with zero yeast training examples, recovering canonical pathways from scratch. A collaboration with Sir Paul Nurse's lab at the Francis Crick Institute then tested one prediction in living cells, switching off the kinase Ark1 and watching predicted targets lose their phosphate tags within minutes. More than **150 million** predictions across six species are in the AlphaFold Database for non-commercial research.

[AlphaFold Kinome: Mapping the internal wiring of the cell](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/) · [Channel](https://t.me/ai_machinelearning_big_data)
