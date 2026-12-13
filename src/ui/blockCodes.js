/**
 * Code couleur des cases bloquantes en vue dégagée (plateau : IsoBoard ; légende : BlockLegend) :
 * - both : bloque le passage et la vue (rochers, murs, colonnes…) ;
 * - pass : bloque le passage, pas la vue (décor bas, portails, bannières dressées) : on tire par-dessus ;
 * - void : le vide (gouffre, trémie) : on ne s'y tient pas, mais on voit et on tire au-dessus.
 * - water : l'eau (ruisseau du Bois des elfes) : on ne la traverse qu'aux gués, mais on voit et on tire par-dessus ;
 *   gris rayé, avec le quadrillage, pour qu'on lise d'un coup d'œil où l'on ne passe pas.
 * Aucun décor ne bloque la vue sans bloquer le passage ; les héros, eux, bloquent les deux.
 */
export const BLOCK_CODES = {
  both: { fill: 'rgba(205, 30, 30, 0.72)', hatch: 'rgba(255, 205, 195, 0.9)', edge: '#ff5a4a', veil: 'rgba(220, 40, 30, 0.3)', swatch: '#d42a1e', label: 'Passage et vue', detail: 'On ne passe pas, on ne voit pas à travers' },
  pass: { fill: 'rgba(240, 160, 0, 0.7)', hatch: 'rgba(255, 240, 170, 0.95)', edge: '#ffd23a', veil: 'rgba(255, 190, 20, 0.3)', swatch: '#f0a000', label: 'Passage seulement', detail: 'On ne passe pas, mais on voit et on tire par-dessus' },
  water: { fill: 'rgba(120, 124, 134, 0.62)', hatch: 'rgba(235, 238, 245, 0.85)', edge: null, grid: 'rgba(40, 42, 50, 0.75)', swatch: '#8a8e98', label: 'Eau', detail: 'On ne traverse qu\'aux gués, mais on voit et on tire par-dessus' },
  void: { fill: 'rgba(20, 20, 26, 0.6)', hatch: 'rgba(140, 140, 155, 0.6)', edge: null, swatch: '#3a3a44', label: 'Vide', detail: 'On ne s\'y arrête pas, mais on voit et on tire au-dessus' },
};
