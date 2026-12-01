# DESIGNER-v2 / Standard Model — MASI Lab adapted container (`nyudiffusionmri_designer2_main.sif`)

## Summary

DESIGNER-v2 preprocessing toolkit image (bundling MRtrix3 tmi), used by MASI workflows for standard-model diffusion fitting.

## Full description

This Zenodo record hosts the Singularity/Apptainer container image
`nyudiffusionmri_designer2_main.sif` as adapted, packaged, and validated by the Medical Analysis,
Sight and Imaging (MASI) Lab at Vanderbilt University for use inside
reproducible neuroimaging workflows
([MASI Snakemake](https://github.com/MASILab/masi_snakemake)).

The underlying software is third-party, NYU Diffusion MRI / Laboratoire de recherche en Imagerie et Hammer (B. Ades-Aron, P. Kochunov et al.). MASI Lab contributes the
container packaging, the standardized command-line interface (inputs
mounted under `/INPUTS`, outputs under `/OUTPUTS`, scratch under `/tmp`),
dependency pinning, determinism and exit-code validation, QA output
generation, and the Snakemake rule integration. The method is not a MASI
Lab contribution; please cite the original work below.

## Usage

singularity exec with tmi -SMI -compartments IAS,EAS,FW on PreQual DWI + bval/bvec + mask + noise map.

## Citation

Please cite the underlying work:

B. Ades-Aron, J. Veraart, P. Kochunov et al., "Evaluation of the accuracy and precision of the diffusion parameter EStImation with Gibbs tracking, Nyquist ghost elimination, echo-planar sensitivity assist and T1-weighted image correction (DESIGNER) preprocessing workflow" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2018.07.066), 2018.<br /><br />
T.-Y. Chen, B. Ades-Aron, S.-C. Lee et al., "Optimization and validation of the DESIGNER preprocessing pipeline for clinical diffusion MRI" [Imaging Neuroscience](https://doi.org/10.1162/imag_a_00125), 2024.<br /><br />
D. S. Novikov, E. Fieremans, S. Jespersen, V. Kiselev, "Quantifying brain microstructure with diffusion MRI: Theory and parameter estimation" [NMR in Biomedicine](https://doi.org/10.1002/nbm.3998), 2019 (standard model theory).<br /><br />
J.-D. Tournier, R. Smith, D. Raffelt et al., "MRtrix3" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2019.116137), 2019 (`tmi` implementation).

and note the container adaptation by MASI Lab, Vanderbilt University.

## Provenance / adaptation note

Adapted, containerized, and tested by the MASI Lab, Vanderbilt University
(<https://my.vanderbilt.edu/masi/>). Workflow integration:
<https://github.com/MASILab/masi_snakemake>.
