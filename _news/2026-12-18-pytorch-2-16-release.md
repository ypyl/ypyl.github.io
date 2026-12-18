---
layout: post
title: "PyTorch 2.16 Moves Attention to Native Metal and Adds Opt-In TLS to Distributed Training"
date: 2026-12-18
categories: news
---

PyTorch **2.16** shipped with **3,206 commits from 597 contributors** since 2.15, the release blog posted on **2026-12-17** says. Its largest practical changes touch distributed training and Apple Silicon. A new **Mooncake** backend in `torch.distributed._transport` lets one endpoint connect to many peers, and the transport package is now used by default in torchtitan and TitanRL. Separately, `TCPStore` plus NCCL TCP can opt into **TLS** encryption, with TLS 1.3 pre-shared keys or mutual certificates for the rendezvous store and an opt-in PSK for NCCL 2.32.3. The NCCL path does not encrypt RDMA or NVLink traffic, and PyTorch's own note says these are extra tools, not sufficient protection by themselves.

On Apple Silicon, **attention, LSTM, FFT and more operators moved to native Metal kernels**. Attention is **2.44x faster than MPSGraph on M5 Pro** and **2.07x on M3 Ultra** across 55 BF16 shapes, LSTM forward and backward run 1.34x and 1.70x faster, and MPS gains MXFP8 and NVFP4 matmuls plus `linalg.eig`. A C++ FakeTensor implementation is on average **22x faster per op** and cuts torch.compile time by up to **30%**, though it is opt-in via `torch._dynamo.config.use_cpp_fake_tensor`. AOT compile-to-serve paths gain Dynamo-traced precompile captures with Triton and C++ kernels frozen into the artifact and CUDA graph replay for AOTInductor models.

FSDP2 adds **mixture-of-experts** training support with uneven sharding; on one 64-GPU EP64 MoE recipe a new path removed a **6.17 GiB** contiguous allocation that previously ran the first step out of memory. The release adds CUDA 13.5 and ROCm 10.1/10.2 wheels, and drops a few old things: the legacy NCCL backend leaves open-source builds, NNPACK is removed after its FFT convolutions spread a single NaN across tiles, and Magma is deprecated for removal in 2.17.

**Related:** [TorchTitan Hits 4x Per-GPU Throughput on Vera Rubin NVL72](/news/2026/12/11/torchtitan-vera-rubin-4x-pretraining/)

[PyTorch 2.16 Release Blog](https://pytorch.org/blog/pytorch-2-16-release-blog/) · [Release notes](https://github.com/pytorch/pytorch/releases/tag/v2.16.0) · [Channel](https://t.me/ai_machinelearning_big_data)
