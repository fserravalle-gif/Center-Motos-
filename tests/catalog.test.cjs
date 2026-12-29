const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/catalogo-inicial-ar.json'),'utf8'));
test('catálogo inicial contiene marcas, cilindradas y familias',()=>{
 assert.ok(catalog.brands.length>=20);
 assert.ok(catalog.displacements_cc.includes(110));
 assert.ok(catalog.part_families.includes('Motor'));
});
test('no se declaran compatibilidades sin verificar',()=>{
 assert.equal(catalog.fitments.length,0);
 assert.match(catalog.compatibility_policy,/No afirmar compatibilidad/);
});

test('la base no inventa aplicaciones y permite ampliación local',()=>{
 const source=fs.readFileSync(path.join(__dirname,'../src/main.js'),'utf8');
 assert.match(source,/center-motos\.brands\.v1/);
 assert.match(source,/center-motos\.models\.v1/);
 assert.match(source,/center-motos\.fitments\.v1/);
 assert.match(source,/Verificada con evidencia/);
 assert.match(source,/Pendiente de confirmar/);
});

test('el respaldo contempla inventario, marcas, modelos y compatibilidades',()=>{
 const source=fs.readFileSync(path.join(__dirname,'../src/main.js'),'utf8');
 assert.match(source,/exportedAt:new Date\(\)\.toISOString\(\),parts,brands,models,fitments/);
 assert.match(source,/Array\.isArray\(parsed\.fitments\)/);
 assert.match(source,/apps\.map\(f=>/);
});
