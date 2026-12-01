# TractoFlow / NODDI — MASI Lab adapted container (`tractoflow_2.2.1_b9a527_2021-04-13.sif`)

## Summary

TractoFlow 2.2.1 diffusion-pipeline image, used by MASI workflows for scilpy NODDI multi-shell modelling.

## Full description

This Zenodo record hosts the Singularity/Apptainer container image
`tractoflow_2.2.1_b9a527_2021-04-13.sif` as adapted, packaged, and validated by the Medical Analysis,
Sight and Imaging (MASI) Lab at Vanderbilt University for use inside
reproducible neuroimaging workflows
([MASI Snakemake](https://github.com/MASILab/masi_snakemake)).

The underlying software is third-party, Sherbrooke Connectivity Lab / SCIL (TractoFlow); H. Zhang et al. (NODDI model). MASI Lab contributes the
container packaging, the standardized command-line interface (inputs
mounted under `/INPUTS`, outputs under `/OUTPUTS`, scratch under `/tmp`),
dependency pinning, determinism and exit-code validation, QA output
generation, and the Snakemake rule integration. The method is not a MASI
Lab contribution; please cite the original work below.

## Usage

singularity exec with scil_compute_NODDI.py on multi-shell DWI + bval/bvec + mask; outputs at /OUTPUTS.

## Citation

Please cite the underlying work:

H. Zhang, T. Schneider, C. Wheeler-Kingshott, D. Alexander, "NODDI: Practical in vivo neurite orientation dispersion and density imaging of the human brain" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2012.03.072), 2012.<br /><br />
J. Theaud, M. Houde, A. Boré et al., "TractoFlow: A robust, efficient and reproducible diffusion MRI pipeline leveraging Nextflow & Singularity" [NeuroImage](https://doi.org/10.1016/j.neuroimage.2020.116889), 2020.<br /><br />
L. Renauld, A. Boré, S. Poirier et al., "Tractography analysis with the scilpy toolbox" [Aperture Neuro](https://doi.org/10.52294/001c.154022), 2026 (scil_compute_NODDI).

and note the container adaptation by MASI Lab, Vanderbilt University.

## Provenance / adaptation note

Adapted, containerized, and tested by the MASI Lab, Vanderbilt University
(<https://my.vanderbilt.edu/masi/>). Workflow integration:
<https://github.com/MASILab/masi_snakemake>.
