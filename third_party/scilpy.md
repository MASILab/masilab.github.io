---
title: scilpy / DIPY / MRtrix3
parent: Third Party
layout: gallery-item
snake: adapted
nav_order: 5
summary: "Diffusion post-processing toolbox: DTI/DKI metric fitting and tractometry utilities"
zenodo: pending
license: "MIT (scilpy), BSD-2 (DIPY), MPL-2.0 (MRtrix3)"
repo: https://github.com/scilus/scilpy
---

`scilus_1.5.0.sif` is a combined diffusion toolbox: scilpy's tractometry and
post-processing commands, DIPY's model fitting (tensor and kurtosis), and
MRtrix3 commands. It is the metric-fitting engine for our DKI pipeline and a
utility layer inside the tractseg pipelines.

## In the MASI workflow

The `dki` rules call `dipy_fit_dki` for tensors plus FA/MD/AD/RD/K/AK/RK/KC
maps. `tractseg` and `tractseg_probability` use the bundled MRtrix3 commands
(`dwi2mask`, `dwibiascorrect`, response estimation) as preprocessing utilities.

## Usage

```bash
singularity exec -e --contain \
    -B ${PWD}/INPUTS:/INPUTS \
    -B ${PWD}/OUTPUTS:/OUTPUTS \
    -B /tmp:/tmp \
/nfs2/harmonization/singularities/scilus_1.5.0.sif \
    dipy_fit_dki /INPUTS/dwi.nii.gz /INPUTS/dwi.bval /INPUTS/dwi.bvec \
        /INPUTS/mask.nii.gz --out_dir /OUTPUTS \
        --out_dt_tensor dt --out_fa fa --out_md md --out_ga ga
```

MRtrix3 utilities run the same way, e.g.
`singularity exec ... scilus_1.5.0.sif dwi2mask /INPUTS/dwi.nii.gz /OUTPUTS/mask.nii.gz`.

## References

{: .citation}
L. Renauld, A. Boré, S. Poirier et al., "Tractography analysis with the scilpy toolbox" [Aperture Neuro](https://doi.org/10.52294/001c.154022), 2026.<br /><br />
E. Garyfallidis, M. Brett et al., "Dipy, a library for the analysis of diffusion MRI data" [Frontiers in Neuroinformatics](https://doi.org/10.3389/fninf.2014.00008), 2014.<br /><br />
J.-D. Tournier, R. Smith, D. Raffelt et al., "MRtrix3: A fast, flexible and open software framework for medical image processing and visualisation" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2019.116137), 2019.

Packaged, adapted, and validated for the [MASI Lab Snakemake
workflow](https://github.com/MASILab/masi_snakemake) by the MASI Lab,
Vanderbilt University. The tool itself is third-party; please cite the
original authors above.

Container image: **Zenodo record pending** — the image currently lives at
`/nfs2/harmonization/singularities/`.
