# SynthStrip — MASI Lab adapted container (`synthstrip.1.5.sif`)

## Summary

SynthStrip learned skull-stripping, containerized with the MASI standardized /INPUTS /OUTPUTS CLI.

## Full description

This Zenodo record hosts the Singularity/Apptainer container image
`synthstrip.1.5.sif` as adapted, packaged, and validated by the Medical Analysis,
Sight and Imaging (MASI) Lab at Vanderbilt University for use inside
reproducible neuroimaging workflows
([MASI Snakemake](https://github.com/MASILab/masi_snakemake)).

The underlying software is third-party, Nipreps / Mass General Brigham (T. Hoopes et al.). MASI Lab contributes the
container packaging, the standardized command-line interface (inputs
mounted under `/INPUTS`, outputs under `/OUTPUTS`, scratch under `/tmp`),
dependency pinning, determinism and exit-code validation, QA output
generation, and the Snakemake rule integration. The method is not a MASI
Lab contribution; please cite the original work below.

## Usage

singularity run with -i input, -o stripped output, -m binary mask; see MASI tool page.

## Citation

Please cite the underlying work:

T. Hoopes, J. Mora, A. V. Dalca, B. Fischl, M. Reuter et al., "SynthStrip: skull-stripping for any brain image" [ISMRM 2022 annual meeting](https://doi.org/10.58530/2022/2686), 2022.

and note the container adaptation by MASI Lab, Vanderbilt University.

## Provenance / adaptation note

Adapted, containerized, and tested by the MASI Lab, Vanderbilt University
(<https://my.vanderbilt.edu/masi/>). Workflow integration:
<https://github.com/MASILab/masi_snakemake>.
