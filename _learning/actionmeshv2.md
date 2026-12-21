---
name: ActionMeshV2
link: https://arxiv.org/abs/2612.29558
category: Research Paper
date: 2026-12-21
tags: [2026-12-21, 4d-generation, 3d-reconstruction, gaussian-splatting, diffusion-model, computer-vision]
description: "A video-to-4D method that animates a given 3D asset by the motion of a reference video without regenerating its shape: it factors the VecSet latent of a pretrained 3D generator into a fixed identity and a compact pose of 128 explicit deformation nodes, and a motion diffusion model conditioned on the video and the identity generates pose sequences. Because the representation is compact and identity-agnostic, one motion model drives both meshes and 3D Gaussians, and the shape cannot drift over long sequences. On ActionBench it beats prior work for both representations, runs 11x faster end to end than ActionMesh, and gains up to 23% on long sequences; project page with code and videos at actionmeshv2.rsabathier.com."
---
