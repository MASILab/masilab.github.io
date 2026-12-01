---
title: ENIGMA-DTI (TBSS protocol)
parent: Third Party
layout: gallery-item
snake: adapted
nav_order: 11
summary: "ENIGMA-DTI harmonized DTI tract-based spatial statistics protocol"
zenodo: pending
license: "See ENIGMA protocol terms"
repo: https://github.com/ENIGMA-git/ENIGMA-DTI-TBSS-Protocol
---

The ENIGMA-DTI TBSS protocol standardizes diffusion tensor analysis across
sites: tensors are computed in native space, registered to an FA template
via a between-scan study-specific template, and skeleton-based FA/MD/AD/RD
maps are output in template space for mega-analysis. The container ships
the protocol scripts plus FSL TBSS.

## In the MASI workflow

The `enigma_dti` rules run the container on PreQual-preprocessed DTI
(`singularity run` with `/INPUTS /OUTPUTS` positional args) and collect the
template-space skeletonized metrics plus the transform chain.

## Usage

```bash
mkdir -p OUTPUTS
singularity run -e --contain \
    -B ${PWD}/INPUTS:/INPUTS \
    -B ${PWD}/OUTPUTS:/OUTPUTS \
    -B /tmp:/tmp \
/nfs2/harmonization/singularities/enigma_dti_v0.1.sif /INPUTS /OUTPUTS
```

INPUTS expects the PreQual outputs (`dwmri.nii.gz`, bval, bvec, mask).
Outputs: template-space skeletonized `FA/MD/AD/RD` maps and transforms.

## References

{: .citation}
ENIGMA-DTI working group — N. Jahanshad, P. Kochunov, E. Sprooten et al., "ENIGMA-DTI TBSS Protocol" [GitHub repository](https://github.com/ENIGMA-git/ENIGMA-DTI-TBSS-Protocol) (protocol document + code).<br /><br />
S. Smith, M. Jenkinson et al., "Tract-based spatial statistics: Voxelwise analysis of multi-subject diffusion data" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2006.02.024), 2006 (TBSS methods used by the protocol).

Packaged, adapted, and validated for the [MASI Lab Snakemake
workflow](https://github.com/MASILab/masi_snakemake) by the MASI Lab,
Vanderbilt University. The tool itself is third-party; please cite the
original authors above.

Container image: **Zenodo record pending** — the image currently lives at
`/nfs2/harmonization/singularities/`.
