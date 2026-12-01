---
title: DESIGNER-v2 / Standard Model
parent: Third Party
layout: gallery-item
snake: adapted
nav_order: 7
summary: "Diffusion preprocessing toolkit (DESIGNER-v2) used for standard-model microstructure fitting"
zenodo: pending
license: "NOASSERTION (see upstream repository terms)"
repo: https://github.com/NYU-DiffusionMRI/DESIGNER-v2
---

DESIGNER-v2 is a diffusion preprocessing toolkit ( Gibbs-tracking, Nyquist
ghost elimination, echo-planar sensitivity assist, B1/B0 corrections). Our
workflow uses the image for its bundled MRtrix3 `tmi` command to fit the
**standard model** of diffusion — an orientation-invariant decomposition
into restricted/anisotropic, hindered/isotropic, and free-water compartments.


## Container images

| Image | Used by | Notes |
|:------|:--------|:------|
| `nyudiffusionmri_designer2_main.sif` | `standard_model` rules (MRtrix `tmi`) | DESIGNER-v2 install bundling MRtrix3; we invoke the constrained spherical-deconvolution-free standard model fit |


## In the MASI workflow

The `standard_model` rules take PreQual-preprocessed DWI plus a noise map
and fit compartments IAS/EAS/FW, producing rotation-invariant maps
`f`, `fw`, `p2`, `rotinvs` and diffusivities `Da`, `DePar`, `DePerp`.

## Usage

```bash
mkdir -p OUTPUTS
singularity exec -e --contain \
    -B ${PWD}/INPUTS:/INPUTS \
    -B ${PWD}/OUTPUTS:/OUTPUTS \
    -B /tmp:/tmp \
/nfs2/harmonization/singularities/nyudiffusionmri_designer2_main.sif \
    tmi /INPUTS/dwmri.nii.gz /OUTPUTS/ -SMI -compartments IAS,EAS,FW \
        -mask /INPUTS/mask.nii.gz -sigma /INPUTS/noise.nii.gz \
        -fslbvec /INPUTS/dwmri.bvec -fslbval /INPUTS/dwmri.bval \
        -lmax 2 -echo_time 0.09 -n_cores 8 -force
```

## References

{: .citation}
B. Ades-Aron, J. Veraart, P. Kochunov et al., "Evaluation of the accuracy and precision of the diffusion parameter EStImation with Gibbs tracking, Nyquist ghost elimination, echo-planar sensitivity assist and T1-weighted image correction (DESIGNER) preprocessing workflow" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2018.07.066), 2018.<br /><br />
T.-Y. Chen, B. Ades-Aron, S.-C. Lee et al., "Optimization and validation of the DESIGNER preprocessing pipeline for clinical diffusion MRI" [Imaging Neuroscience](https://doi.org/10.1162/imag_a_00125), 2024.<br /><br />
D. S. Novikov, E. Fieremans, S. Jespersen, V. Kiselev, "Quantifying brain microstructure with diffusion MRI: Theory and parameter estimation" [NMR in Biomedicine](https://doi.org/10.1002/nbm.3998), 2019 (standard model theory).<br /><br />
J.-D. Tournier, R. Smith, D. Raffelt et al., "MRtrix3" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2019.116137), 2019 (`tmi` implementation).

Packaged, adapted, and validated for the [MASI Lab Snakemake
workflow](https://github.com/MASILab/masi_snakemake) by the MASI Lab,
Vanderbilt University. The tool itself is third-party; please cite the
original authors above.

Container image: **Zenodo record pending** — the image currently lives at
`/nfs2/harmonization/singularities/`.
