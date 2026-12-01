# Free-Water Elimination — MASI Lab adapted container (`FreeWaterEliminationv3.sif`)

## Summary

Pasternak-lab free-water elimination (bi-tensor model) containerized with a flag-driven CLI for the MASI workflow.

## Full description

This Zenodo record hosts the Singularity/Apptainer container image
`FreeWaterEliminationv3.sif` as adapted, packaged, and validated by the Medical Analysis,
Sight and Imaging (MASI) Lab at Vanderbilt University for use inside
reproducible neuroimaging workflows
([MASI Snakemake](https://github.com/MASILab/masi_snakemake)).

The underlying software is third-party, Pasternak Lab (O. Pasternak, N. Sochen, Y. Assaf et al.). MASI Lab contributes the
container packaging, the standardized command-line interface (inputs
mounted under `/INPUTS`, outputs under `/OUTPUTS`, scratch under `/tmp`),
dependency pinning, determinism and exit-code validation, QA output
generation, and the Snakemake rule integration. The method is not a MASI
Lab contribution; please cite the original work below.

## Usage

singularity run with dwi/bval/bvec/mask paths and --low/--high shell thresholds; see MASI tool page.

## Citation

Please cite the underlying work:

O. Pasternak, N. Sochen, Y. Gur, N. Intrator, Y. Assaf, "Free water elimination and mapping from diffusion MRI" [Magnetic Resonance in Medicine](https://doi.org/10.1002/mrm.22055), 2009.

and note the container adaptation by MASI Lab, Vanderbilt University.

## Provenance / adaptation note

Adapted, containerized, and tested by the MASI Lab, Vanderbilt University
(<https://my.vanderbilt.edu/masi/>). Workflow integration:
<https://github.com/MASILab/masi_snakemake>.
