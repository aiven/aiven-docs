import ModelResidencyNote from "@site/static/includes/ai-gateway-model-residency-note.md";

{props.optional ? 'Optional: ' : ''}To restrict processing to a specific region, add the
`X-Aiven-Model-Residency` header to the `[model_providers.aiven]` section of the
`~/.codex/config.toml` file. For example, to restrict processing to the EU region, add:

```toml
http_headers = { "X-Aiven-Model-Residency" = "eu" }
```

<ModelResidencyNote models={<>the <code>model</code> value in the <code>~/.codex/aiven.config.toml</code> file</>}/>
