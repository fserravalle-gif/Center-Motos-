export function buildCatalogQuery({category, displacement, term}, catalog) {
  const normalizedTerm = String(term || '').trim().toLocaleLowerCase('es');
  return {
    category: catalog.part_families.includes(category) ? category : null,
    displacement_cc: displacement ? Number(displacement) : null,
    term: normalizedTerm,
    fitments: catalog.fitments.filter(item => item.status === 'verified')
  };
}
export function getCompatibilityLabel(fitment) {
  return fitment?.status === 'verified' ? 'Compatibilidad verificada' : 'Pendiente de confirmar';
}
