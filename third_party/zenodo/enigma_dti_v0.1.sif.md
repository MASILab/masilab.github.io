# ENIGMA-DTI (TBSS protocol) — MASI Lab adapted container (`enigma_dti_v0.1.sif`)

## Summary

ENIGMA-DTI harmonized TBSS protocol containerized for use in the MASI Snakemake workflow.

## Full description

This Zenodo record hosts the Singularity/Apptainer container image
`enigma_dti_v0.1.sif` as adapted, packaged, and validated by the Medical Analysis,
Sight and Imaging (MASI) Lab at Vanderbilt University for use inside
reproducible neuroimaging workflows
([MASI Snakemake](https://github.com/MASILab/masi_snakemake)).

The underlying software is third-party, ENIGMA DTI working group (N. Jahanshad, P. Kochunov, E. Sprooten et al.). MASI Lab contributes the
container packaging, the standardized command-line interface (inputs
mounted under `/INPUTS`, outputs under `/OUTPUTS`, scratch under `/tmp`),
dependency pinning, determinism and exit-code validation, QA output
generation, and the Snakemake rule integration. The method is not a MASI
Lab contribution; please cite the original work below.

## Usage

singularity run with /INPUTS /OUTPUTS on PreQual DTI outputs; emits template-space skeletonized FA/MD/AD/RD.

## Citation

Please cite the underlying work:

ENIGMA-DTI working group — N. Jahanshad, P. Kochunov, E. Sprooten et al., "ENIGMA-DTI TBSS Protocol" [GitHub repository](https://github.com/ENIGMA-git/ENIGMA-DTI-TBSS-Protocol) (protocol document + code).<br /><br />
S. Smith, M. Jenkinson et al., "Tract-based spatial statistics: Voxelwise analysis of multi-subject diffusion data" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2006.02.024), 2006 (TBSS methods used by the protocol).

and note the container adaptation by MASI Lab, Vanderbilt University.

## Provenance / adaptation note

Adapted, containerized, and tested by the MASI Lab, Vanderbilt University
(<https://my.vanderbilt.edu/masi/>). Workflow integration:
<https://github.com/MASILab/masi_snakemake>.
