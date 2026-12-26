const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../public/index.html'), 'utf8');
const code = html.slice(html.indexOf('function geometry('), html.indexOf('function pathData('));
const {geometry, wiring} = Function('sName',code+';return {geometry,wiring}')(i=>'S'+String(i+1).padStart(2,'0'));

for (let rows=1;rows<=6;rows++) for(let cols=1;cols<=4;cols++) {
  test(rows+' tiers by '+cols+' columns',()=>{
    const layout={rows,cols,columnGap:3,tierGap:4.7,rowGap:1.35};
    const grid=geometry(layout);
    const mapping=wiring(layout);
    const seen=new Set();
    assert.equal(grid.points.length,rows*cols*60);
    assert.equal(mapping.shelves.length,rows*cols);
    for(const [i,p] of grid.points.entries()){
      const shelf=mapping.shelves[p.s];
      const chain=Math.floor(shelf.x/30);
      const addr=p.row?shelf.bottomStart+p.col*shelf.bottomStep:shelf.topStart+p.col*shelf.topStep;
      assert.equal(i,(shelf.y+p.row)*cols*30+shelf.x+p.col);
      assert.equal(addr,Math.floor(p.s/cols)*60+(p.row?59-p.col:p.col));
      assert.equal(shelf.pin,['D13','D14'][chain]??null);
      seen.add(chain+'-'+addr);
    }
    assert.equal(seen.size,grid.points.length);
  });
}
