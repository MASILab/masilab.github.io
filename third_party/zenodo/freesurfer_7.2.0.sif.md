# FreeSurfer — MASI Lab adapted container (`freesurfer_7.2.0.sif`)

## Summary

FreeSurfer cortical reconstruction and NextBrain histology-informed segmentation, containerized with a standardized CLI for reproducible runs. This record covers the **`freesurfer` rules (recon-all)** image.

## Full description

This Zenodo record hosts the Singularity/Apptainer container image
`freesurfer_7.2.0.sif` as adapted, packaged, and validated by the Medical Analysis,
Sight and Imaging (MASI) Lab at Vanderbilt University for use inside
reproducible neuroimaging workflows
([MASI Snakemake](https://github.com/MASILab/masi_snakemake)).

The underlying software is third-party, Martinos Center for Biomedical Imaging, Harvard/MGH (B. Fischl et al.). MASI Lab contributes the
container packaging, the standardized command-line interface (inputs
mounted under `/INPUTS`, outputs under `/OUTPUTS`, scratch under `/tmp`),
dependency pinning, determinism and exit-code validation, QA output
generation, and the Snakemake rule integration. The method is not a MASI
Lab contribution; please cite the original work below.

## Usage

Bind inputs at /INPUTS and outputs at /OUTPUTS; see the tool page for recon-all and mri_histo_atlas_segment_fireants examples. A FreeSurfer license file must be bound (the 8.2.0 NextBrain image embeds one).

## Citation

Please cite the underlying work:

B. Fischl, "FreeSurfer" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2012.01.021), 2012.<br /><br />
B. Fischl, M. Sereno, A. Dale, "Cortical Surface-Based Analysis" [NeuroImage](https://doi.org/10.1006/nimg.1998.0396), 1999.<br /><br />
K. Puonti, M. Nolan, A. DiCamillo et al., "Fast segmentation with the NextBrain histological atlas" [Imaging Neuroscience](https://doi.org/10.1162/imag.a.1244), 2026.<br /><br />
M. Billot et al., "Robust machine learning segmentation for large-scale analysis of heterogeneous clinical brain MRI datasets" [PNAS](https://doi.org/10.1073/pnas.2216399120), 2023 (deep-learning segmentation family used across FreeSurfer-based tools).

and note the container adaptation by MASI Lab, Vanderbilt University.

## Provenance / adaptation note

Adapted, containerized, and tested by the MASI Lab, Vanderbilt University
(<https://my.vanderbilt.edu/masi/>). Workflow integration:
<https://github.com/MASILab/masi_snakemake>.
