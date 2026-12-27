# 18777 GPT-6.3 Astra clean-room trial

- Model: `gpt-6.3-astra`
- Local small model: not used
- External API: not used
- Inputs: TASK.md, requirements.md, starter workspace, public rubric, public assets only
- Output trail: `codex-events.jsonl`, `model_output.txt`, `model.patch`, `model-trial-metadata.json`
- Token usage: `{'input_tokens': 493221, 'cached_input_tokens': 466675, 'cache_write_input_tokens': 0, 'output_tokens': 9491, 'reasoning_output_tokens': 2807}`

## Local replay

- starter: 100.0 / passed=True
- reference created by trial: 100.0 / passed=True
- alternate created by trial: 100.0 / passed=True
- mutation suite: all_rejected=False

## Boundary

The clean-room model trial is genuine, but the local mutation suite did not reject all generated mutants, so this is evidence of a model run and functional replay only. It is not a full Harbor acceptance claim.
