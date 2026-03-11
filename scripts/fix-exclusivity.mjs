/**
 * Fix exclusivity flags in rse-pokemon.json
 *
 * Re-derives exclusivity for every Pokémon:
 *   1. Manual versionExclusives list takes priority
 *   2. If not in manual list and has encounters → derive from encounter versions
 *   3. If no encounters → inherit from parent (walk up evolution chain)
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { versionExclusives } from '../src/data/rse-manual.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const JSON_PATH = path.join(__dirname, '../src/data/rse-pokemon.json')

const raw = JSON.parse(fs.readFileSync(JSON_PATH, 'utf-8'))
const pokemon = raw.pokemon

const evoSrc = fs.readFileSync(
  path.join(__dirname, '../src/data/evolutions.js'), 'utf-8'
)
const evoMatch = evoSrc.match(/export const evolutionData\s*=\s*(\{[\s\S]*?\n\})/)
if (!evoMatch) { console.error('Could not parse evolutionData'); process.exit(1) }
// eslint-disable-next-line no-eval
const evolutionData = eval('(' + evoMatch[1] + ')')

const byId = Object.fromEntries(pokemon.map(p => [p.id, p]))

function fromEncounters(p) {
  if (p.encounters.length === 0) return null
  const versions = new Set(p.encounters.map(e => e.versions))
  if (versions.size === 1) {
    const v = [...versions][0]
    if (v === 'ruby' || v === 'sapphire' || v === 'emerald') return v
  }
  return 'both'
}

function inheritedExclusivity(id, visited = new Set()) {
  if (visited.has(id)) return 'both'
  visited.add(id)
  const evo = evolutionData[id]
  if (!evo) return null
  const parent = byId[evo.from]
  if (!parent) return null
  const fromEnc = fromEncounters(parent)
  if (fromEnc) return fromEnc
  return inheritedExclusivity(evo.from, visited)
}

let changed = 0

for (const p of pokemon) {
  const manualRuby    = versionExclusives.ruby.includes(p.id)
  const manualSapphire = versionExclusives.sapphire.includes(p.id)

  let correct
  if (manualRuby) {
    correct = 'ruby'
  } else if (manualSapphire) {
    correct = 'sapphire'
  } else {
    correct = fromEncounters(p)
    if (!correct) correct = inheritedExclusivity(p.id) ?? 'both'
  }

  if (p.exclusivity !== correct) {
    console.log(`  #${String(p.id).padStart(3,'0')} ${p.name}: '${p.exclusivity}' → '${correct}'`)
    p.exclusivity = correct
    changed++
  }
}

fs.writeFileSync(JSON_PATH, JSON.stringify(raw, null, 2))
console.log(`\nDone. Fixed ${changed} Pokémon.`)
