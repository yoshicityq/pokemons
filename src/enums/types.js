export const Types = {
  WATER: 'WATER',
  GRASS: 'GRASS',
  POISON: 'POISON',
  FIRE: 'FIRE',
  FLYING: 'FLYING',
  BUG: 'BUG',
  NORMAL: 'NORMAL',
}

export function PokemonTypesBackend(type) {
  return {
    ['water']: Types.WATER,
    ['grass']: Types.GRASS,
    ['poison']: Types.POISON,
    ['fire']: Types.FIRE,
    ['flying']: Types.FLYING,
    ['bug']: Types.BUG,
    ['normal']: Types.NORMAL,
  }[type]
}

export function PokemonTypesReadable(type) {
  return {
    [Types.WATER]: 'types.water',
    [Types.GRASS]: 'types.grass',
    [Types.POISON]: 'types.poison',
    [Types.FIRE]: 'types.fire',
    [Types.FLYING]: 'types.flying',
    [Types.BUG]: 'types.bug',
    [Types.NORMAL]: 'types.normal',
  }[type]
}
