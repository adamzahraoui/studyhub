const biologyFigures = {
  Bacterium: {
    body:'<rect x="63" y="62" width="353" height="152" rx="76" fill="#d1ece0" stroke="#79ab94" stroke-width="4"/>',
    points:[
      ['Capsule','<path d="M82 93 Q107 62 141 62 H340" fill="none" stroke="#74af9a" stroke-width="8"/>','Outer glycocalyx present in some bacteria.','Supports attachment and helps protect the cell surface.','A surface-associated bacterial community can be held together by extracellular material.'],
      ['Cell wall','<rect x="72" y="72" width="334" height="132" rx="66" fill="#a9dbbf" stroke="#358161" stroke-width="4"/>','Rigid envelope layer with peptidoglycan in typical bacteria.','Maintains shape and helps resist osmotic swelling.','A rod-shaped cell uses its wall to preserve its form.'],
      ['Plasma membrane','<rect x="84" y="84" width="310" height="108" rx="54" fill="#dff4e9" stroke="#276c62" stroke-width="4"/>','Selective lipid boundary inside the wall.','Separates cell contents and regulates exchange.','Ions move across it using appropriate proteins.'],
      ['Nucleoid','<path d="M141 138 C151 98 208 181 228 128 S273 104 263 152 S206 170 180 128 S136 153 164 170" fill="none" stroke="#6540a3" stroke-width="6"/>','Region containing the main bacterial chromosome.','Holds inherited information without a membrane-bound nucleus.','A typical bacterium has its main circular DNA molecule here.'],
      ['Plasmid','<ellipse cx="309" cy="126" rx="19" ry="12" fill="none" stroke="#8c4bc2" stroke-width="5"/>','Additional small DNA molecule, often circular in bacteria.','Can carry genes separate from the main chromosome.','A diagram may show a plasmid as a small ring beside the nucleoid.'],
      ['Ribosomes','<path d="M118 144h1m25-30h1m56 54h1m46-12h1m40 11h1m39-20h1m30-32h1" stroke="#194e59" stroke-width="8" stroke-linecap="round"/>','Particles that synthesize polypeptides.','Allow the cell to build its own proteins.','They translate mRNA instructions during protein synthesis.'],
      ['Flagellum','<path d="M407 147 Q443 110 467 150 T520 148" fill="none" stroke="#327980" stroke-width="6"/>','Long structure that can propel a bacterium.','Helps motile cells move.','A swimming bacterium can rotate a flagellum.']
    ]
  },
  'Animal cell': {
    body:'<ellipse cx="275" cy="140" rx="210" ry="110" fill="#e7f1ff" stroke="#44689e" stroke-width="5"/>',
    points:[
      ['Nucleus','<circle cx="235" cy="130" r="51" fill="#c6b5ed" stroke="#795aa7" stroke-width="3"/><circle cx="233" cy="125" r="15" fill="#896cb4"/>','Membrane-bound compartment holding most genetic material.','Separates genomic DNA from the cytoplasm and regulates access through nuclear pores.','The darker nucleolus helps assemble ribosomal subunits.'],
      ['Rough ER','<path d="M162 102 Q138 131 154 160 M144 96 Q117 132 134 170 M121 113 Q108 145 119 162" stroke="#3f77c1" stroke-width="8" fill="none"/><path d="M143 104h1m-14 22h1m-4 24h1m27 14h1" stroke="#173e80" stroke-width="6" stroke-linecap="round"/>','Membrane network with ribosomes on its cytosolic surface.','Synthesizes many proteins routed to membranes or secretion.','A secreted protein enters the ER before reaching the Golgi.'],
      ['Golgi apparatus','<path d="M315 119 Q347 101 382 120 M312 133 Q348 114 387 135 M321 148 Q349 130 380 149" stroke="#b46b36" stroke-width="7" fill="none" stroke-linecap="round"/>','Stacked membrane cisternae.','Modifies and sorts cellular cargo.','Proteins leave in vesicles destined for the plasma membrane or other locations.'],
      ['Mitochondrion','<ellipse cx="303" cy="199" rx="48" ry="25" fill="#ffcda7" stroke="#ac5f36" stroke-width="3"/><path d="M268 197q12-19 22 1t20 0t20 0" fill="none" stroke="#ac5f36" stroke-width="3"/>','Double-membrane organelle with folded inner membrane.','Supports respiration-linked ATP production.','Folds called cristae increase the inner membrane area.'],
      ['Lysosome','<circle cx="400" cy="181" r="16" fill="#f0bcda" stroke="#964e80" stroke-width="3"/>','Acidic, enzyme-filled compartment.','Degrades and recycles cellular materials.','An outdated cellular component can be delivered for breakdown.']
    ]
  },
  'Plant cell': {
    body:'<rect x="64" y="32" width="427" height="215" rx="25" fill="#c1dfac" stroke="#457047" stroke-width="8"/><rect x="77" y="44" width="401" height="190" rx="18" fill="#edfae9" stroke="#5b997a" stroke-width="3"/>',
    points:[
      ['Cell wall','<path d="M68 74V56q0-21 23-21h366" fill="none" stroke="#457047" stroke-width="10"/>','Cellulose-rich outer layer.','Supports the cell and limits expansion under turgor pressure.','Neighboring walls contribute to the stiffness of plant tissue.'],
      ['Central vacuole','<path d="M190 64Q219 53 290 62T344 88V182Q337 213 300 213H199Q163 208 161 179V95Q164 76 190 64Z" fill="#b9e4f5" stroke="#4892a9" stroke-width="3"/>','Large membrane-bound compartment storing water and solutes.','Helps maintain internal pressure and therefore tissue rigidity.','Water loss lowers turgor and can contribute to a leaf wilting.'],
      ['Nucleus','<circle cx="119" cy="156" r="32" fill="#ceb6ed" stroke="#815ba5" stroke-width="3"/><circle cx="116" cy="155" r="10" fill="#896cb4"/>','Membrane-bound compartment containing DNA.','Controls access to the genetic instructions used by the cell.','A large vacuole can push the nucleus closer to the edge.'],
      ['Chloroplast','<ellipse cx="405" cy="105" rx="46" ry="27" fill="#a8d983" stroke="#408a50" stroke-width="3"/><path d="M374 98h19m-19 7h19m-19 7h19m12-20h18m-18 7h18m-18 7h18m-18 7h18" stroke="#408a50" stroke-width="4"/>','Photosynthetic organelle with an envelope, thylakoids and stroma.','Captures light energy and helps produce carbohydrates.','Grana are stacks of thylakoids in a green leaf chloroplast.'],
      ['Mitochondrion','<ellipse cx="409" cy="181" rx="38" ry="21" fill="#ffd0a9" stroke="#ac5f36" stroke-width="3"/><path d="M383 178q10-12 18 3t18 0t13-1" fill="none" stroke="#ac5f36" stroke-width="3"/>','Organelle that supports ATP production during respiration.','Allows plant cells to extract usable energy from nutrients.','Plants use mitochondria alongside chloroplasts.']
    ]
  },
  'Cell membrane': {
    body:'<rect x="42" y="52" width="472" height="175" rx="13" fill="#e6f3ff"/><rect x="54" y="102" width="446" height="70" fill="#f1e8ba"/><text x="59" y="79" style="fill:#172c46">Outside cell</text><text x="59" y="212" style="fill:#172c46">Cytoplasm</text>',
    points:[
      ['Phospholipid heads','<g>'+Array.from({length:17},(_,i)=>'<circle cx="'+(62+i*26)+'" cy="103" r="8" fill="#76abc9" stroke="#276882"/><circle cx="'+(62+i*26)+'" cy="172" r="8" fill="#76abc9" stroke="#276882"/>').join('')+'</g>','Water-interacting ends of membrane phospholipids.','Orient toward the aqueous space on both sides.','The outer row faces extracellular fluid.'],
      ['Phospholipid tails','<g>'+Array.from({length:17},(_,i)=>'<path d="M'+(58+i*26)+' 113l2 18m6-18l2 18m-10 31l2-18m6 18l2-18" fill="none" stroke="#8a7340" stroke-width="2"/>').join('')+'</g>','Hydrophobic chains pointing toward the center of the bilayer.','Create a barrier to many charged and polar solutes.','A small nonpolar molecule can enter the core more readily than an ion.'],
      ['Channel protein','<path d="M236 99 Q255 121 235 175 H278 Q264 140 281 99Z" fill="#8879c9" stroke="#6552a4" stroke-width="3"/><path d="M259 104Q249 136 257 172" fill="none" stroke="#f5f6ff" stroke-width="6"/>','Protein spanning the membrane with a selective passage.','Supports facilitated diffusion along a suitable gradient.','An ion channel enables the passage of certain charged ions.'],
      ['Carbohydrate chain','<path d="M385 100V85l-15-10v-16m15 26 15-8V63" fill="none" stroke="#227553" stroke-width="5"/><circle cx="370" cy="56" r="7" fill="#66b68d"/><circle cx="402" cy="59" r="7" fill="#66b68d"/>','Sugar chain attached to an outward-facing membrane protein or lipid.','Supports cell recognition.','A glycoprotein can display a recognition feature at the cell exterior.']
    ]
  },
  'Biomolecules': {
    body:'<rect x="26" y="35" width="501" height="205" rx="16" fill="#f1f6f5"/><g style="fill:#203249"><text x="66" y="213" style="fill:#203249">Sugars</text><text x="169" y="213" style="fill:#203249">Lipids</text><text x="277" y="213" style="fill:#203249">Proteins</text><text x="401" y="213" style="fill:#203249">DNA / RNA</text></g>',
    points:[
      ['Carbohydrates','<path d="M51 125l14-23h28l14 23-14 23H65z M108 125l14-23h28l14 23-14 23h-28z M105 125h9" fill="#f5cf72" stroke="#996422" stroke-width="3"/>','Sugar units and compounds that yield sugar units on hydrolysis.','Can supply energy, store it, or build structures.','Two linked glucose units form maltose. Rings are shown schematically.'],
      ['Lipids','<circle cx="207" cy="104" r="15" fill="#5bb496" stroke="#257760" stroke-width="3"/><path d="M201 119v48m13-48v18l10 12v18" stroke="#257760" stroke-width="6" fill="none"/>','Class of molecules with generally low water solubility.','Provides storage and forms membranes.','A phospholipid has a polar head and hydrophobic tails.'],
      ['Proteins','<path d="M263 154c24-70 38 28 47-25s33-39 43 3" fill="none" stroke="#8264b7" stroke-width="10" stroke-linecap="round"/>','Polypeptide chains assembled from amino acid residues.','Folding creates structures involved in catalysis, transport and support.','Hemoglobin has four folded chains. The line represents a single chain schematically.'],
      ['Nucleic acids','<path d="M393 100c65 0 34 68 102 68m-102 0c65 0 34-68 102-68m-85 4v60m18-50v39m31-36v35m19-46v55" stroke="#386dc2" stroke-width="4" fill="none"/>','DNA and RNA are polymers made of nucleotide units.','DNA carries inherited information and RNA participates in using it.','The sketch shows paired DNA strands. The course also uses mRNA triplets to count amino acid residues.']
    ]
  }
};
function biologyVisual(){
  return '<section class="visual picture"><h3>Explore biological structures</h3><div class="controls diagram-controls"><label>Diagram<select id="diagram-kind">'+Object.keys(biologyFigures).map(n=>'<option>'+n+'</option>').join('')+'</select></label></div><div id="diagram-body"></div></section>';
}
function mountBiology(defaultKind){
  const select=document.querySelector('#diagram-kind');
  if(!select)return;
  if(defaultKind)select.value=defaultKind;
  const host=document.querySelector('#diagram-body');
  function update(index){
    const model=biologyFigures[select.value];
    const [name,,definition,importance,example]=model.points[index];
    host.innerHTML='<svg viewBox="0 0 555 278" role="group" aria-label="'+select.value+' schematic, not to scale">'+model.body+model.points.map(([label,shape],i)=>'<g class="structure" tabindex="0" role="button" aria-label="'+label+'" aria-pressed="'+(i===index)+'" data-structure="'+i+'">'+shape+'</g>').join('')+'</svg><div class="row" aria-label="Structures">'+model.points.map(([label],i)=>'<button class="btn '+(i===index?'primary':'')+'" aria-pressed="'+(i===index)+'" data-structure="'+i+'">'+label+'</button>').join('')+'</div><div class="feedback" role="status"><strong>'+name+'</strong><p>'+definition+'</p><p>'+importance+'</p><p><b>Example.</b> '+example+'</p></div>';
  }
  function activate(target){
    const targets=[...host.querySelectorAll('[data-structure="'+target.dataset.structure+'"]')];
    const siblingIndex=targets.indexOf(target);
    update(Number(target.dataset.structure));
    host.querySelectorAll('[data-structure="'+target.dataset.structure+'"]')[siblingIndex].focus();
  }
  host.onclick=e=>{const t=e.target.closest('[data-structure]');if(t)activate(t)};
  host.onkeydown=e=>{const t=e.target.closest('g[data-structure]');if(t&&['Enter',' '].includes(e.key)){e.preventDefault();activate(t)}};
  select.onchange=()=>update(0);
  update(0);
}
function range(id,label,min,max,value,step=1){
  return '<label for="'+id+'">'+label+' <input type="range" id="'+id+'" min="'+min+'" max="'+max+'" value="'+value+'" step="'+step+'"></label>';
}
function econVisual(kind){
  const budget=kind==='budget';
  return '<section class="visual"><h3>'+(budget?'Budget line simulator':'Market simulator')+'</h3><p class="muted">'+(budget?'Change income or either price. The dashed line is the starting budget.':'Change the shifts, then compare the legal limit or posted price with equilibrium.')+'</p><div class="controls diagram-controls">'+(budget?range('income','Income',25,150,50)+range('px','Price of x',3,20,10)+range('py','Price of y',3,20,5):'<label>Price rule<select id="rule"><option value="posted">Posted price</option><option value="ceiling">Price ceiling</option><option value="floor">Price floor</option></select></label>'+range('price','Price or legal limit',0,55,20)+range('ds','Demand shift',-20,20,0)+range('ss','Supply shift',-20,20,0))+'</div><div class="plot" id="plot"></div><p class="readout" id="readout" aria-live="polite"></p></section>';
}
function chart(xmax,ymax,xlabel,ylabel,draw){
  const X=x=>64+x*462/xmax, Y=y=>265-y*232/ymax;
  const line=(x1,y1,x2,y2,color,dash='')=>'<line x1="'+X(x1)+'" y1="'+Y(y1)+'" x2="'+X(x2)+'" y2="'+Y(y2)+'" stroke="'+color+'" stroke-width="2.5" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
  const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'">'+t+'</text>';
  let svg='<svg viewBox="0 0 552 305" role="img" aria-label="'+ylabel+' versus '+xlabel+' interactive graph"><defs><clipPath id="plot-area"><rect x="64" y="33" width="462" height="232"/></clipPath></defs>';
  for(let i=0;i<=5;i++){
    const x=i*xmax/5,y=i*ymax/5;
    svg+=line(x,0,x,ymax,'var(--line)')+line(0,y,xmax,y,'var(--line)')+label(X(x)-5,284,Number(x.toFixed(1)))+label(33,Y(y)+5,Number(y.toFixed(1)));
  }
  return svg+line(0,0,xmax,0,'var(--muted)')+line(0,0,0,ymax,'var(--muted)')+label(64,24,ylabel)+label(405,302,xlabel)+'<g clip-path="url(#plot-area)">'+draw(X,Y,line)+'</g></svg>';
}
function mountEcon(kind){
  const host=document.querySelector('#plot');if(!host)return;
  const readout=document.querySelector('#readout'), get=id=>document.getElementById(id), value=id=>Number(get(id).value);
  const f=n=>Number(n.toFixed(2));
  function update(){
    if(kind==='budget'){
      const r=value('income'),px=value('px'),py=value('py'),a=r/px,b=r/py;
      const maxX=Math.max(10,Math.ceil(a/5)*5+5),maxY=Math.max(15,Math.ceil(b/5)*5+5);
      host.innerHTML=chart(maxX,maxY,'Good x','Good y',(X,Y,line)=>'<polygon points="'+X(0)+','+Y(0)+' '+X(a)+','+Y(0)+' '+X(0)+','+Y(b)+'" fill="var(--blue-soft)"/>'+line(5,0,0,10,'var(--muted)','5 4')+line(a,0,0,b,'var(--blue)'));
      readout.textContent='Income '+r+' · Prices x: '+px+', y: '+py+' · x intercept '+f(a)+' · y intercept '+f(b)+' · Slope '+f(-px/py)+'. Shaded area: affordable bundles.';
      return;
    }
    const cap=value('price'),d=100+value('ds'),s=20+value('ss'),eq=(d-s)/4,q=d-2*eq;
    const rule=get('rule').value, p=rule==='ceiling'?Math.min(eq,cap):rule==='floor'?Math.max(eq,cap):cap;
    const qd=Math.max(0,d-2*p),qs=s+2*p,delta=qd-qs;
    host.innerHTML=chart(160,60,'Quantity','Price',(X,Y,line)=>line(d,0,0,d/2,'var(--blue)')+line(s,0,s+120,60,'var(--green)')+(rule!=='posted'?line(0,cap,160,cap,'var(--muted)','7 6'):'')+line(0,p,Math.max(qd,qs),p,'var(--danger)','4 4')+'<circle cx="'+X(q)+'" cy="'+Y(eq)+'" r="5" fill="var(--ink)"/><circle cx="'+X(qd)+'" cy="'+Y(p)+'" r="4" fill="var(--blue)"/><circle cx="'+X(qs)+'" cy="'+Y(p)+'" r="4" fill="var(--green)"/>');
    const effect=rule==='posted'?'Posted price':cap===eq?'Limit equals equilibrium':p===cap?'Binding limit':'Nonbinding limit';
    readout.textContent='Blue: demand. Green: supply. Equilibrium P* = '+f(eq)+', Q* = '+f(q)+'. '+effect+' '+cap+' · Effective P = '+f(p)+' · Qd = '+f(qd)+' · Qs = '+f(qs)+' · '+(delta>0?'Shortage of '+f(delta):delta<0?'Surplus of '+f(-delta):'Market clears')+'.';
  }
  document.querySelector('.visual').addEventListener('input',update);
  update();
}
