---
title: TractoFlow / NODDI
parent: Third Party
layout: gallery-item
snake: adapted
nav_order: 6
summary: "Multi-step diffusion pipeline image (TractoFlow 2.2.1) and scilpy NODDI modelling"
zenodo: pending
license: "NOASSERTION (TractoFlow — check upstream terms); scilpy commands MIT"
repo: https://github.com/scilus/tractoflow
---

This image carries the TractoFlow 2.2.1 diffusion pipeline and the scilpy
toolbox. Our workflow uses it for one job today: NODDI neurite-density
modelling of multi-shell diffusion data via `scil_compute_NODDI.py`. The
TractoFlow pipeline itself is available inside the container but is not
wired into MASI rules.


## Container images

| Image | Used by | Notes |
|:------|:--------|:------|
| `tractoflow_2.2.1_b9a527_2021-04-13.sif` | `noddi` rules (scil_compute_NODDI.py) | full TractoFlow 2.2.1 install; we use the scilpy NODDI wrapper inside it |


## In the MASI workflow

The `noddi` rules feed PreQual-preprocessed multi-shell DWI (≥2 non-b0
shells) plus a brain mask into `scil_compute_NODDI.py`, producing
intra-cellular, orientation-dispersion, and free-water maps.

## Usage

```bash
mkdir -p OUTPUTS
singularity exec -e --contain \
    -B ${PWD}/INPUTS:/INPUTS \
    -B ${PWD}/OUTPUTS:/OUTPUTS \
    -B /tmp:/tmp \
/nfs2/harmonization/singularities/tractoflow_2.2.1_b9a527_2021-04-13.sif \
    scil_compute_NODDI.py /INPUTS/Diffusion.nii.gz \
        /INPUTS/Diffusion.bval /INPUTS/Diffusion.bvec \
        --out_dir /OUTPUTS --mask /INPUTS/mask.nii.gz -f
```

Outputs: `NODDI_ICVF.nii.gz`, `NODDI_ODV.nii.gz`, `NODDI_FWF.nii.gz`.

## References

{: .citation}
H. Zhang, T. Schneider, C. Wheeler-Kingshott, D. Alexander, "NODDI: Practical in vivo neurite orientation dispersion and density imaging of the human brain" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2012.03.072), 2012.<br /><br />
J. Theaud, M. Houde, A. Boré et al., "TractoFlow: A robust, efficient and reproducible diffusion MRI pipeline leveraging Nextflow & Singularity" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2020.116889), 2020.<br /><br />
L. Renauld, A. Boré, S. Poirier et al., "Tractography analysis with the scilpy toolbox" [Aperture Neuro](https://doi.org/10.52294/001c.154022), 2026 (scil_compute_NODDI).

Packaged, adapted, and validated for the [MASI Lab Snakemake
workflow](https://github.com/MASILab/masi_snakemake) by the MASI Lab,
Vanderbilt University. The tool itself is third-party; please cite the
original authors above.

Container image: **Zenodo record pending** — the image currently lives at
`/nfs2/harmonization/singularities/`.
