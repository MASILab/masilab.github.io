---
layout: gallery
title: Third Party
nav_order: 3
has_children: true
has_toc: false
---

Third-party neuroimaging tools that MASI Lab has containerized, standardized,
and wired into our [Snakemake workflow](https://github.com/MASILab/masi_snakemake).
These are **not** MASI Lab methods: the algorithms, papers, and licenses belong to
their original authors. What MASI contributes is the container packaging, the
common command-line convention (inputs at `/INPUTS`, outputs at `/OUTPUTS`,
scratch at `/tmp`), determinism and exit-code validation, and workflow
integration. Please cite the original work when you use these.

{: .note}
These containers were built and adapted by the MASI Lab for our workflow.
If a tool was built by your group, or you would like private access to a singularity
image, contact the MASI Lab group.
