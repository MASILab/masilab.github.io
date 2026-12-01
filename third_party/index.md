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

Each page's container is pending a Zenodo DOI — links marked **(pending)** will
point at the published record once uploads complete.

{: .warning}
**Draft.** Zenodo records for these images have not been created yet; usage
paths below reference the lab's NFS copies. Some license terms (FreeSurfer)
require you to bind your own license file.
