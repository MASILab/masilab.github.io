---
title: Free-Water Elimination
parent: Third Party
layout: gallery-item
snake: adapted
nav_order: 8
summary: "Bi-tensor free-water elimination for diffusion MRI (Pasternak model)"
zenodo: pending
license: "Proprietary — see upstream repository"
repo: https://github.com/PasternakLab/Free-Water-Elimination
---

Free-water elimination (FWE) fits a bi-tensor model to diffusion MRI to
separate a free-water compartment from tissue diffusion, yielding
tissue-specific FA/MD and a free-water fraction map. Widely used in
neuroinflammation and schizophrenia research.

## In the MASI workflow

The `freewater` rules run the container's `dwfit`-style CLI on PreQual
outputs (`dwmri`, bval, bvec, mask) with configurable b-value window
(`--low`/`--high` shell thresholds), producing FWE-corrected scalar maps
and the free-water fraction.

## Usage

```bash
mkdir -p OUTPUTS
singularity run -e --contain \
    -B ${PWD}/INPUTS:/INPUTS \
    -B ${PWD}/OUTPUTS:/OUTPUTS \
    -B /tmp:/tmp \
/nfs2/harmonization/singularities/FreeWaterEliminationv3.sif \
    /INPUTS/dwmri.nii.gz /INPUTS/dwmri.bval /INPUTS/dwmri.bvec \
    /INPUTS/mask.nii.gz --low 0.0008 --high 0.0015
```

Outputs land in the working directory: free-water map, corrected FA/MD,
and tensor fit diagnostics.

## References

{: .citation}
O. Pasternak, N. Sochen, Y. Gur, N. Intrator, Y. Assaf, "Free water elimination and mapping from diffusion MRI" [Magnetic Resonance in Medicine](https://doi.org/10.1002/mrm.22055), 2009.

Packaged, adapted, and validated for the [MASI Lab Snakemake
workflow](https://github.com/MASILab/masi_snakemake) by the MASI Lab,
Vanderbilt University. The tool itself is third-party; please cite the
original authors above.

Container image: **Zenodo record pending** — the image currently lives at
`/nfs2/harmonization/singularities/`.
