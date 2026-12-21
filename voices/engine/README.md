# AI voice engine files (Nebula Arcade)

"Most like the real voice" AI voices use ZipVoice (full model, int8), by k2-fsa / Xiaomi, Apache 2.0
(https://github.com/k2-fsa/ZipVoice), as exported to ONNX by the sherpa-onnx project
(https://github.com/k2-fsa/sherpa-onnx, release `tts-models`, `sherpa-onnx-zipvoice-zh-en-emilia`).

The launcher downloads these files only when that quality is on, joins the two parts of the decoder and checks
every file's SHA-256 before using it.

- `zipvoice-fm_decoder_int8.onnx.part0` + `.part1` → `fm_decoder_int8.onnx` (sha256 6892115f6c6d78032a9e4b2fb6ca56a08e9b44cf4b8ed32e28fb17daaa4e3e17)
- `zipvoice-text_encoder_int8.onnx` → `text_encoder_int8.onnx` (sha256 d1184e5e68005af4a48da274f894dae6ee6c38c9ea0cf5538518a1b7275ff999)
