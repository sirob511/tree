(function () {
  'use strict';
  const svgNamespace = 'http://www.w3.org/2000/svg';
  const artwork = document.getElementById('personal-garden');
  const elementsGroup = document.getElementById('garden-elements');
  const selectedInput = document.getElementById('garden-selected');
  const nameInput = document.getElementById('garden-name');
  const colorInput = document.getElementById('garden-color');
  const horizontal = document.getElementById('garden-x');
  const vertical = document.getElementById('garden-y');
  const status = document.getElementById('garden-status');
  const exportButton = document.getElementById('garden-export');
  const resetButton = document.getElementById('garden-reset');
  const addButton = document.getElementById('garden-add');
  const exampleButton = document.getElementById('garden-example');
  const shapes = {rose:'Open rose',leaf:'Leaf',bud:'Sheltered bud'};
  let elements = [];
  let selected = null;
  let nextIdentifier = 1;
  let drag = null;
  function svgElement(tag, attributes, text) {
    const node = document.createElementNS(svgNamespace, tag);
    Object.entries(attributes || {}).forEach(function (entry) { node.setAttribute(entry[0], String(entry[1])); });
    if (text) node.textContent = text;
    return node;
  }
  function mixColor(color, target, amount) {
    return '#' + [1,3,5].map(function (start) {
      const channel = parseInt(color.slice(start,start + 2),16);
      const destination = parseInt(target.slice(start,start + 2),16);
      return Math.round(channel * (1 - amount) + destination * amount).toString(16).padStart(2,'0');
    }).join('');
  }
  function botanicalGradient(identifier, color, folded) {
    const gradient = svgElement('linearGradient',{id:identifier,x1:folded ? '80%' : '15%',y1:'5%',x2:folded ? '10%' : '85%',y2:'100%'});
    gradient.append(svgElement('stop',{offset:0,'stop-color':mixColor(color,'#fff8eb',.58)}));
    gradient.append(svgElement('stop',{offset:.48,'stop-color':color}));
    gradient.append(svgElement('stop',{offset:1,'stop-color':mixColor(color,'#615a50',.26)}));
    return gradient;
  }
  function drawElement(item) {
    const group = svgElement('g', {transform:'translate(' + item.x + ' ' + item.y + ')',class:'garden-element',role:'button',tabindex:0,'aria-label':(item.name || shapes[item.shape]) + ', select to edit','aria-pressed':String(selected === item.id),'data-id':item.id});
    const prefix = 'garden-' + item.id;
    const definitions = svgElement('defs');
    definitions.append(botanicalGradient(prefix + '-petal',item.color,false));
    definitions.append(botanicalGradient(prefix + '-fold',item.color,true));
    definitions.append(botanicalGradient(prefix + '-leaf','#a6b39b',false));
    group.append(definitions);
    const petalPaint = 'url(#' + prefix + '-petal)';
    const foldPaint = 'url(#' + prefix + '-fold)';
    const leafPaint = 'url(#' + prefix + '-leaf)';
    group.append(svgElement('ellipse',{cx:0,cy:5,rx:66,ry:83,class:'selection-ring'}));
    group.append(svgElement('path',{d:'M0 58Q-7 17 0-5',fill:'none',stroke:'#687c5e','stroke-width':1.8}));
    group.append(svgElement('path',{d:'M-2 35C-39 39-46 16-44 5C-19 8-7 19-2 35M-1 45C30 44 40 27 39 15C17 15 4 28-1 45',fill:leafPaint,stroke:'#74896a','stroke-width':.8}));
    group.append(svgElement('path',{d:'M-3 34Q-23 20-40 9M0 44Q20 30 35 19M-14 27Q-28 29-32 24M-21 21Q-24 13-30 11M13 35Q23 36 29 30M21 28Q23 22 29 20',fill:'none',stroke:'#63765a','stroke-width':.55,opacity:.6,'pointer-events':'none'}));
    if (item.shape === 'rose') {
      for (let petal = 0; petal < 8; petal += 1) {
        const transform = 'translate(0 -15) rotate(' + petal * 45 + ')';
        group.append(svgElement('path',{d:'M0 0C-15-10-30-22-24-39C-19-52-3-52 0-44C16-49 29-35 22-21C16-9 6-5 0 0',transform:transform,fill:petal % 2 ? foldPaint : petalPaint,stroke:'#876a6b','stroke-width':.8}));
        group.append(svgElement('path',{d:'M-18-35Q-20-24-8-14M-11-41Q-13-31-6-23',transform:transform,fill:'none',stroke:'#fff4e6','stroke-width':.7,opacity:.48,'pointer-events':'none'}));
      }
      for (let petal = 0; petal < 5; petal += 1) group.append(svgElement('path',{d:'M0 0C-15-10-30-22-24-39C-19-52-3-52 0-44C16-49 29-35 22-21C16-9 6-5 0 0',transform:'translate(0 -15) rotate(' + (petal * 72 + 18) + ') scale(.62)',fill:petal % 2 ? petalPaint : foldPaint,stroke:'#876a6b','stroke-width':.8,'pointer-events':'none'}));
      group.append(svgElement('path',{d:'M-13-18C-8-36 15-32 17-16C15-1-6 2-13-10C-18-21 1-29 7-18C11-7-4-7-4-16',fill:foldPaint,stroke:'#876a6b','stroke-width':1.2}));
    } else if (item.shape === 'bud') {
      group.append(svgElement('path',{d:'M0 4C-33-16-28-50-4-62C25-51 32-19 0 4Z',fill:petalPaint,stroke:'#876a6b'}));
      group.append(svgElement('path',{d:'M-11-43C-21-27-15-12-6-5M9-42Q20-27 9-10',fill:'none',stroke:mixColor(item.color,'#615a50',.35),'stroke-width':.65,opacity:.55,'pointer-events':'none'}));
      group.append(svgElement('path',{d:'M-14-41Q-18-29-13-19',fill:'none',stroke:'#fff4e6','stroke-width':1,opacity:.6,'pointer-events':'none'}));
      group.append(svgElement('path',{d:'M0 4Q-9-31-4-62M0 8Q-24-4-27-22Q-7-17 0-3Q11-13 26-27Q26-6 0 8',fill:leafPaint,stroke:'#697c60','stroke-width':.8}));
      group.append(svgElement('path',{d:'M-19-12Q-13-3-4 2M18-16Q14-4 4 3',fill:'none',stroke:'#63765a','stroke-width':.55,opacity:.6,'pointer-events':'none'}));
    } else {
      group.append(svgElement('path',{d:'M0 9C-45-5-52-52-45-66C-4-65 27-31 0 9Z',fill:petalPaint,stroke:'#63765a'}));
      group.append(svgElement('path',{d:'M0 9Q-21-25-45-66M-11-7L-36-16M-21-25L-41-35M-30-41L-29-55',fill:'none',stroke:'#63765a','stroke-width':.9}));
      group.append(svgElement('path',{d:'M-6 0Q-22-5-29-10M-17-17Q-19-33-15-37M-26-33Q-38-39-41-46M-35-49Q-34-56-37-60',fill:'none',stroke:'#63765a','stroke-width':.45,opacity:.55,'pointer-events':'none'}));
      group.append(svgElement('path',{d:'M-38-55C-35-36-16-15-6-6',fill:'none',stroke:'#fff4e6','stroke-width':.9,opacity:.5,'pointer-events':'none'}));
    }
    if (item.name) group.append(svgElement('text',{x:0,y:78,'text-anchor':'middle'},item.name));
    group.addEventListener('click', function () { selectElement(item.id); });
    group.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); selectElement(item.id); selectedInput.focus(); }
      const directions = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
      if (directions[event.key]) {
        event.preventDefault();
        const step = event.shiftKey ? 20 : 5;
        item.x = Math.max(80, Math.min(600, item.x + directions[event.key][0] * step));
        item.y = Math.max(100, Math.min(340, item.y + directions[event.key][1] * step));
        selected = item.id;
        render();
        elementsGroup.querySelector('[data-id="' + item.id + '"]').focus();
        status.textContent = (item.name || shapes[item.shape]) + ' moved.';
      }
    });
    return group;
  }
  function render() {
    elementsGroup.replaceChildren(...elements.map(drawElement));
    document.getElementById('garden-empty').style.display = elements.length ? 'none' : '';
    selectedInput.replaceChildren();
    if (!elements.length) selectedInput.add(new Option('No plants yet', ''));
    elements.forEach(function (item,index) { selectedInput.add(new Option((index + 1) + '. ' + (item.name || shapes[item.shape]),String(item.id))); });
    selectedInput.value = selected === null ? '' : String(selected);
    const current = elements.find(function (item) { return item.id === selected; });
    document.getElementById('garden-edit').disabled = !current;
    if (current) { nameInput.value = current.name; colorInput.value = current.color; horizontal.value = current.x; vertical.value = current.y; }
    exportButton.disabled = !elements.length;
    resetButton.disabled = !elements.length;
    addButton.disabled = elements.length >= 8;
    exampleButton.disabled = elements.length > 0;
    selectedInput.disabled = !elements.length;
  }
  function selectElement(identifier) {
    selected = identifier;
    render();
    const current = elements.find(function (item) { return item.id === identifier; });
    status.textContent = (current.name || shapes[current.shape]) + ' selected. Use the controls to edit it.';
  }
  document.querySelectorAll('[data-arranger]').forEach(function (section) { section.hidden = false; });
  exampleButton.addEventListener('click', function () {
    if (elements.length) return;
    elements = [
      {id:nextIdentifier++,shape:'leaf',name:'Keep going',color:'#9baa95',x:175,y:205},
      {id:nextIdentifier++,shape:'bud',name:'Get it right',color:'#cbb695',x:320,y:220},
      {id:nextIdentifier++,shape:'rose',name:'Need a rest',color:'#c69a9f',x:510,y:285}
    ];
    selected = elements[0].id;
    render();
    status.textContent = 'Fictional example: wanting to keep going, get it right and rest. Move the plants or rename them. Their positions have no fixed meaning.';
    elementsGroup.querySelector('[data-id="' + selected + '"]').focus({preventScroll:true});
  });
  addButton.addEventListener('click', function () {
    if (elements.length >= 8) return;
    const item = {id:nextIdentifier++,shape:document.getElementById('garden-shape').value,name:'',color:'#c69a9f',x:130 + (elements.length % 4) * 135,y:elements.length < 4 ? 200 : 330};
    elements.push(item);
    selected = item.id;
    render();
    status.textContent = shapes[item.shape] + ' added. ' + elements.length + ' of 8 plants. Name this perspective, then place it in your garden.';
  });
  selectedInput.addEventListener('change', function () { selectElement(Number(selectedInput.value)); });
  [nameInput,colorInput,horizontal,vertical].forEach(function (input) {
    input.addEventListener('input', function () {
      const current = elements.find(function (item) { return item.id === selected; });
      if (!current) return;
      current.name = nameInput.value;
      current.color = colorInput.value;
      current.x = Number(horizontal.value);
      current.y = Number(vertical.value);
      render();
    });
  });
  document.getElementById('garden-remove').addEventListener('click', function () {
    elements = elements.filter(function (item) { return item.id !== selected; });
    selected = elements.length ? elements[elements.length - 1].id : null;
    render();
    status.textContent = 'Plant removed. ' + elements.length + ' remain.';
    if (!elements.length) addButton.focus();
  });
  resetButton.addEventListener('click', function () { elements = []; selected = null; render(); status.textContent = 'Your arrangement has been cleared.'; addButton.focus(); });
  function gardenPoint(event) {
    const matrix = artwork.getScreenCTM();
    if (!matrix) return null;
    const point = artwork.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    return point.matrixTransform(matrix.inverse());
  }
  artwork.addEventListener('pointerdown', function (event) {
    if (event.button !== 0) return;
    const target = event.target.closest('.garden-element');
    const point = gardenPoint(event);
    if (!target || !point) return;
    const current = elements.find(function (item) { return item.id === Number(target.dataset.id); });
    if (!current) return;
    event.preventDefault();
    selectElement(current.id);
    drag = {id:current.id,pointerId:event.pointerId,offsetX:point.x - current.x,offsetY:point.y - current.y};
    elementsGroup.querySelector('[data-id="' + current.id + '"]').classList.add('is-dragging');
    artwork.setPointerCapture(event.pointerId);
  });
  artwork.addEventListener('pointermove', function (event) {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const point = gardenPoint(event);
    const current = elements.find(function (item) { return item.id === drag.id; });
    if (!point || !current) return;
    current.x = Math.max(80, Math.min(600, Math.round((point.x - drag.offsetX) / 5) * 5));
    current.y = Math.max(100, Math.min(340, Math.round((point.y - drag.offsetY) / 5) * 5));
    elementsGroup.querySelector('[data-id="' + current.id + '"]').setAttribute('transform', 'translate(' + current.x + ' ' + current.y + ')');
    horizontal.value = current.x;
    vertical.value = current.y;
  });
  function finishDrag(event) {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const target = elementsGroup.querySelector('[data-id="' + drag.id + '"]');
    if (target) target.classList.remove('is-dragging');
    if (artwork.hasPointerCapture(event.pointerId)) artwork.releasePointerCapture(event.pointerId);
    drag = null;
    status.textContent = 'Plant placed. Notice how the perspectives sit together, without needing to interpret the distances.';
  }
  artwork.addEventListener('pointerup', finishDrag);
  artwork.addEventListener('pointercancel', finishDrag);
  artwork.addEventListener('lostpointercapture', finishDrag);
  exportButton.addEventListener('click', function () {
    const exported = artwork.cloneNode(true);
    exported.setAttribute('xmlns',svgNamespace);
    exported.setAttribute('width','1360');
    exported.setAttribute('height','960');
    exported.removeAttribute('role');
    exported.querySelectorAll('.selection-ring,#garden-empty').forEach(function (node) { node.remove(); });
    exported.querySelectorAll('[tabindex]').forEach(function (node) { node.removeAttribute('tabindex'); node.removeAttribute('role'); node.removeAttribute('aria-pressed'); });
    exported.querySelectorAll('text').forEach(function (node) { node.setAttribute('font-family','Georgia, serif'); node.setAttribute('font-size','15'); node.setAttribute('fill','#34483d'); });
    const blob = new Blob([new XMLSerializer().serializeToString(exported)],{type:'image/svg+xml;charset=utf-8'});
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = 'my-inner-garden.svg';
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(objectUrl); },10000);
    status.textContent = 'Your garden image is ready to save. It includes any names you added.';
  });
  render();
}());
