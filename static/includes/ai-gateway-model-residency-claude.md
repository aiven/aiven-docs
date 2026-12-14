import ModelResidencyNote from "@site/static/includes/ai-gateway-model-residency-note.md";

{props.optional ? 'Optional: ' : ''}To restrict processing to a specific region, set
`ANTHROPIC_CUSTOM_HEADERS` to the `X-Aiven-Model-Residency` header in the
`.claude/settings.local.json` or `~/.claude/settings.json` file. For example, to restrict
processing to the EU region:

```json
{
  "env": {
    "ANTHROPIC_CUSTOM_HEADERS": "X-Aiven-Model-Residency: eu"
  }
}
```

<ModelResidencyNote models={<><code>ANTHROPIC_MODEL</code> and every <code>ANTHROPIC_DEFAULT_*_MODEL</code> value</>}/>
