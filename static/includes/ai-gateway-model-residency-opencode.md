import ModelResidencyNote from "@site/static/includes/ai-gateway-model-residency-note.md";

{props.optional ? 'Optional: ' : ''}To restrict processing to a specific region, add the
`X-Aiven-Model-Residency` header to `headers` in the `options` of the `aiven`
provider in the `~/.config/opencode/opencode.json` file. For example, to restrict
processing to the EU region, add:

```json
{
  "provider": {
    "aiven": {
      "options": {
        "headers": {
          "X-Aiven-Model-Residency": "eu"
        }
      }
    }
  }
}
```

<ModelResidencyNote models={<>the <code>models</code> values</>}/>
