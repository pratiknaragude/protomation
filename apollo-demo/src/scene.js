import * as THREE from 'three';

export function startScene(model) {
  const host = model.querySelector('.canvas-host');
  const section = model.closest('.model-section');
  const motion = section.querySelector('.motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const dental = model.dataset.model === 'dental';
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  } catch {
    model.classList.add('no-webgl');
    return;
  }
  const scene = new THREE.Scene();
  const group = new THREE.Group();
  scene.add(group);
  const camera = new THREE.PerspectiveCamera(35, 1, .1, 30);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  host.append(renderer.domElement);

  const material = (color, roughness, metalness = 0) =>
    new THREE.MeshPhysicalMaterial({color, roughness, metalness, clearcoat:.55});
  const object = (geometry, surface) => {
    const mesh = new THREE.Mesh(geometry, surface);
    group.add(mesh);
    return mesh;
  };
  const enamel = material(dental?'#e2f3fd':'#d9e7ba', .24);
  const accent = material(dental?'#99caff':'#a2cf89', .34, .15);
  if (dental) {
    const outline = new THREE.Shape();
    outline.moveTo(0, .95);
    outline.bezierCurveTo(-.38,1.28,-1.03,1.19,-1.04,.63);
    outline.bezierCurveTo(-1.05,.2,-.8,-.1,-.68,-.7);
    outline.bezierCurveTo(-.55,-1.34,-.38,-1.49,-.2,-.92);
    outline.bezierCurveTo(-.09,-.43,.09,-.43,.2,-.92);
    outline.bezierCurveTo(.38,-1.49,.55,-1.34,.68,-.7);
    outline.bezierCurveTo(.8,-.1,1.05,.2,1.04,.63);
    outline.bezierCurveTo(1.03,1.19,.38,1.28,0,.95);
    const shape = new THREE.ExtrudeGeometry(outline,{
      depth:.45, bevelEnabled:true, bevelSegments:10, bevelSize:.16,
      bevelThickness:.19, curveSegments:30, steps:1
    });
    shape.center();
    shape.computeVertexNormals();
    object(shape,enamel).rotation.z = -.12;
    const ring = object(new THREE.TorusGeometry(1.65,.015,10,150),accent);
    ring.rotation.set(.92,.2,.4);
  } else {
    const membrane = object(new THREE.SphereGeometry(1.08,64,40),enamel);
    membrane.scale.set(1.04,.92,1);
    const wire = new THREE.MeshBasicMaterial({color:'#bcdeb3',wireframe:true,transparent:true,opacity:.20});
    object(new THREE.IcosahedronGeometry(1.26,4),wire);
    for (let index=0;index<3;index++) {
      const orbit = object(new THREE.TorusGeometry(1.57+index*.09,.026,10,150),accent);
      orbit.rotation.set(.7+index*.58,.3+index*.9,index*.55);
    }
    const satellite = object(new THREE.SphereGeometry(.19,32,20),enamel);
    satellite.position.set(1.14,.98,.55);
  }
  scene.add(new THREE.HemisphereLight(dental?'#bedcff':'#f7ffe3','#344355',2.2));
  for (const [color,intensity,x,y,z] of [
    [dental?'#fff8eb':'#ffeec8',4,-3,4,5],
    [dental?'#7bb6ff':'#a4dfb8',3,4,1,-2]
  ]) {
    const light = new THREE.DirectionalLight(color,intensity);
    light.position.set(x,y,z);
    scene.add(light);
  }
  let stopped = reduced.matches, visible = false, frame = 0;
  const scrollPosition = () => {
    const rect = section.getBoundingClientRect();
    const length = Math.max(1, rect.height - window.innerHeight * .55);
    return Math.max(0, Math.min(1, (window.innerHeight*.43-rect.top)/length));
  };
  function paint() {
    frame = 0;
    const progress = stopped ? .25 : scrollPosition();
    group.rotation.set(-.15 + progress*.25, -.55 + progress*1.88, -.14 + progress*.36);
    camera.position.set(0,.12,7.65-progress*1.65);
    renderer.render(scene,camera);
  }
  function requestPaint() {
    if (!frame && visible && !stopped) frame = requestAnimationFrame(paint);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) requestPaint();
  },{rootMargin:'80px'});
  observer.observe(section);
  const resize = new ResizeObserver(() => {
    const {clientWidth: width, clientHeight: height} = host;
    if (!width || !height) return;
    camera.aspect = width/height;
    camera.updateProjectionMatrix();
    renderer.setSize(width,height);
    paint();
  });
  resize.observe(host);
  window.addEventListener('scroll',requestPaint,{passive:true});
  function syncMotion() {
    motion.textContent = stopped?'Play animation':'Pause animation';
    motion.setAttribute('aria-pressed',String(stopped));
    paint();
  }
  motion.addEventListener('click',()=>{
    stopped = !stopped;
    syncMotion();
  });
  reduced.addEventListener('change',event=>{
    stopped = event.matches;
    syncMotion();
  });
  motion.hidden = false;
  model.classList.add('has-canvas');
  syncMotion();
}
