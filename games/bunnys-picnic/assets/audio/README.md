# Current audio: wordless

Only WAV music, effects, and character reactions are loaded by the game. The eight `bunny/duck/puppy/hedgehog-curious/happy.wav` clips are original synthesized animal-like reactions, authored in `scripts/make-reactions.py`; they contain no speech or TTS. Gestures and picture cues carry the meaning even when muted.

The WAV files are original synthesized music and effects authored for this game. `scripts/make-sounds.py` contains the melody, instrumentation, and effect generation, with a fixed random seed for reproducibility. No sampled recordings or third-party music are used. Phaser handles playback, muting, and lifecycle in the game.
