import type { Poet, Poem } from './types'

export const samplePoets: Poet[] = [
  { id: 'p1', name: 'Beer', slug: 'beer', bio: 'Ons nou. Gedigte met graffiti‑lyne en hartklop.'},
  { id: 'p2', name: 'Skapie', slug: 'skapie', bio: 'Sag, skerp, soms weg – altyd naby in vers.'}
]

export const samplePoems: Poem[] = [
  { id: 'g1', title:'Nimmereindig Nou', slug:'nimmereindig-nou',
    body:'ons het nie te veel van mekaar nie – net genoeg\n\nNOU.',
    year: 2025, tags:['liefde','mantra'], language:'Afrikaans',
    poet:{ id:'p1', name:'Beer', slug:'beer' }, license:'original' },
  { id:'g2', title:'Kruisvuur', slug:'kruisvuur',
    body:'woorde skiet skeef – ek buk vir stilte\nwant jy kom terug as ek sag praat',
    year:2025, tags:['verhouding','introspeksie'], language:'Afrikaans',
    poet:{ id:'p2', name:'Skapie', slug:'skapie' }, license:'original' },
  { id:'g3', title:'Stadsnag', slug:'stadsnag',
    body:'neonspoele, teer warm\nek kies jou hand bo die geraas',
    year:2024, tags:['stad','romanse'], language:'Afrikaans',
    poet:{ id:'p1', name:'Beer', slug:'beer' }, license:'original' }
]
