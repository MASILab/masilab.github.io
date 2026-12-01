# ECLARE — MASI Lab adapted container (`eclare_v1.0.0.sif`)

## Summary

JHU ECLARE self-supervised anisotropic super-resolution, containerized with a flag-driven CLI for the MASI workflow.

## Full description

This Zenodo record hosts the Singularity/Apptainer container image
`eclare_v1.0.0.sif` as adapted, packaged, and validated by the Medical Analysis,
Sight and Imaging (MASI) Lab at Vanderbilt University for use inside
reproducible neuroimaging workflows
([MASI Snakemake](https://github.com/MASILab/masi_snakemake)).

The underlying software is third-party, Johns Hopkins University (R. Remedios, B. Landman, J. L. Prince). MASI Lab contributes the
container packaging, the standardized command-line interface (inputs
mounted under `/INPUTS`, outputs under `/OUTPUTS`, scratch under `/tmp`),
dependency pinning, determinism and exit-code validation, QA output
generation, and the Snakemake rule integration. The method is not a MASI
Lab contribution; please cite the original work below.

## Usage

singularity exec run-eclare --in-fpath --out-dir + slice thickness + blur kernel; GPU optional.

## Citation

Please cite the underlying work:

R. Remedios, H. Wei, Y. B. Han, J. L. Prince, B. Landman, "ECLARE: efficient cross-planar learning for anisotropic resolution enhancement" [Journal of Medical Imaging](https://doi.org/10.1117/1.JMI.13.2.024001), 2026.

and note the container adaptation by MASI Lab, Vanderbilt University.

## Provenance / adaptation note

Adapted, containerized, and tested by the MASI Lab, Vanderbilt University
(<https://my.vanderbilt.edu/masi/>). Workflow integration:
<https://github.com/MASILab/masi_snakemake>.
