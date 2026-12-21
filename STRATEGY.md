# Strategy

Keep it tiny and deterministic: one original deadpan line in a grandpa
voice, built around a specific counted household detail so the joke
lands on precision rather than a generic setup. No dependencies, no
network, no randomness. The program only resolves the output folder
from the environment (falling back to the standard output path),
creates it if needed, validates the line length, and writes a single
UTF-8 line.

Validation: output verified byte-identical across two runs, 113 characters, single line.
