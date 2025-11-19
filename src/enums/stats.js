export const Stats = {
  HP: 'HP',
  ATTACK: 'ATTACK',
  DEFENSE: 'DEFENSE',
  SPECIAL_ATTACK: 'SPECIAL_ATTACK',
  SPECIAL_DEFENSE: 'SPECIAL_DEFENSE',
  SPEED: 'SPEED',
}

export function PokemonStatsBackend(stat) {
  return {
    ['hp']: Stats.HP,
    ['attack']: Stats.ATTACK,
    ['defense']: Stats.DEFENSE,
    ['special-attack']: Stats.SPECIAL_ATTACK,
    ['special-defense']: Stats.SPECIAL_DEFENSE,
    ['speed']: Stats.SPEED,
  }[stat]
}

export function PokemonStatsReadable(stat) {
  return {
    [Stats.HP]: 'stats.hp',
    [Stats.ATTACK]: 'stats.attack',
    [Stats.DEFENSE]: 'stats.defense',
    [Stats.SPECIAL_ATTACK]: 'stats.special_attack',
    [Stats.SPECIAL_DEFENSE]: 'stats.special_defense',
    [Stats.SPEED]: 'stats.speed',
  }[stat]
}
