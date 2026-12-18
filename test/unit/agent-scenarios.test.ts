import { describe, expect, it } from 'vitest'
import { matchScenario, scenarios } from '../../app/data/agent-scenarios'

describe('agent scenarios', () => {
  it('has the same scripts in both languages, each ending in an answer', () => {
    expect(scenarios.es.map(s => s.id)).toEqual(scenarios.en.map(s => s.id))
    for (const s of [...scenarios.es, ...scenarios.en]) {
      expect(s.steps.at(-1)?.kind, s.id).toBe('answer')
      expect(s.steps.some(step => step.kind === 'tool'), s.id).toBe(true)
    }
  })

  it('picks a script from the words in a free-text task', () => {
    expect(matchScenario('Recupera los carritos de mi tienda', scenarios.es).id).toBe('cart')
    expect(matchScenario('Review my PR please', scenarios.en).id).toBe('review')
    expect(matchScenario('Write me a poem', scenarios.en).id).toBe('architecture')
  })

  it('does not mistake words that merely contain a short keyword', () => {
    // "propón" and "propose" contain "pr" but are not about pull requests
    expect(matchScenario('Propón una arquitectura', scenarios.es).id).toBe('architecture')
    expect(matchScenario('Propose a plan', scenarios.en).id).toBe('architecture')
  })
})
