import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const palettes = {
  child: { skin: "#75442f", top: "#d18a37", trim: "#f0c36d", bottom: "#315c54", shoe: "#3c3028" },
  teen: { skin: "#8a5137", top: "#416b73", trim: "#d9b66d", bottom: "#493e58", shoe: "#332d29" },
  adult: { skin: "#633b2b", top: "#a94f3b", trim: "#e2bd78", bottom: "#343f35", shoe: "#292824" },
};
const hairColors = ["#171412", "#211713", "#302018"];

function Hair({ style = "short", color = "#171412" }) {
  if (style === "braids") return <group>
    <mesh position={[0, .18, -.015]} scale={[.52, .5, .48]}><sphereGeometry args={[1, 20, 16]} /><meshStandardMaterial color={color} roughness={.92} /></mesh>
    {Array.from({ length: 9 }, (_, i) => {
      const a = (i / 9) * Math.PI * 2;
      return <group key={i} position={[Math.cos(a) * .43, -.04, Math.sin(a) * .4]}>
        <mesh rotation={[0, 0, -.08]}><capsuleGeometry args={[.045, .48, 4, 8]} /><meshStandardMaterial color={color} roughness={.9} /></mesh>
        <mesh position={[0, -.25, 0]}><sphereGeometry args={[.052, 8, 6]} /><meshStandardMaterial color="#b47a4b" roughness={.7} /></mesh>
      </group>;
    })}
  </group>;
  if (style === "afro") return <mesh position={[0, .23, -.015]} scale={[.62, .55, .56]}><sphereGeometry args={[1, 22, 18]} /><meshStandardMaterial color={color} roughness={1} /></mesh>;
  if (style === "locs") return <group>
    <mesh position={[0, .2, 0]} scale={[.52, .45, .5]}><sphereGeometry args={[1, 18, 14]} /><meshStandardMaterial color={color} roughness={1} /></mesh>
    {Array.from({ length: 11 }, (_, i) => <mesh key={i} position={[(i - 5) * .085, -.12 - (i % 3) * .035, .18]} rotation={[0, 0, (i - 5) * .045]}><capsuleGeometry args={[.045, .3 + (i % 2) * .1, 4, 7]} /><meshStandardMaterial color={color} roughness={1} /></mesh>)}
  </group>;
  return <mesh position={[0, .19, -.015]} scale={[.52, .38, .5]}><sphereGeometry args={[1, 20, 14]} /><meshStandardMaterial color={color} roughness={.95} /></mesh>;
}

function CharacterBody({ age, gender, outfit, hairStyle, hairColor, playing, moving, running }) {
  const p = palettes[age] || palettes.adult;
  const child = age === "child";
  const teen = age === "teen";
  const headScale = child ? 1.06 : teen ? .96 : .9;
  const torsoScale = child ? .82 : teen ? .94 : 1;
  const dress = gender === "woman" && outfit === "festival";
  return <group>
    {/* legs and village-ready shoes */}
    {[-1, 1].map((side) => <group key={side} ref={legRefs[side === -1 ? 0 : 1]} position={[side * .2, .79, 0]}>
      <mesh position={[0, -.28, 0]} scale={[.15, .43, .17]} castShadow><capsuleGeometry args={[1, .55, 5, 10]} /><meshStandardMaterial color={p.bottom} roughness={.9} /></mesh>
      <mesh position={[0, -.7, .075]} scale={[1, .55, 1.2]} castShadow><boxGeometry args={[.3, .18, .43]} /><meshStandardMaterial color={p.shoe} roughness={.78} /></mesh>
      <mesh position={[0, -.58, .005]}><torusGeometry args={[.14, .018, 6, 14]} /><meshStandardMaterial color={p.trim} /></mesh>
    </group>)}
    {/* body */}
    <mesh position={[0, 1.25, 0]} scale={[.42 * torsoScale, .57 * torsoScale, .25]} castShadow>
      <capsuleGeometry args={[1, .48, 6, 12]} /><meshStandardMaterial color={p.top} roughness={.86} />
    </mesh>
    <mesh position={[0, 1.05, .01]} scale={[.43 * torsoScale, .11, .27]}><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color={p.trim} roughness={.8} /></mesh>
    {[-1, 1].map((side) => <group key={side} ref={armRefs[side === -1 ? 0 : 1]} position={[side * .43, 1.58, 0]}>
      <mesh position={[side * .02, -.25, 0]} rotation={[0, 0, side * -.12]} scale={[.14, .42, .15]} castShadow><capsuleGeometry args={[1, .45, 5, 9]} /><meshStandardMaterial color={p.top} roughness={.88} /></mesh>
      <mesh position={[side * .04, -.52, .015]} scale={[.12, .13, .13]}><sphereGeometry args={[1, 12, 10]} /><meshStandardMaterial color={p.skin} roughness={.85} /></mesh>
      <mesh position={[side * .02, -.03, .015]}><torusGeometry args={[.13, .025, 6, 14]} /><meshStandardMaterial color={p.trim} metalness={.25} roughness={.5} /></mesh>
    </group>)}
    {/* neck and expressive face */}
    <mesh position={[0, 1.78, 0]} scale={[.16, .2, .16]}><cylinderGeometry args={[.13, .15, .3, 12]} /><meshStandardMaterial color={p.skin} roughness={.9} /></mesh>
    <group position={[0, 2.08, .015]} scale={headScale}>
      <mesh castShadow scale={[.42, .49, .4]}><sphereGeometry args={[1, 28, 22]} /><meshStandardMaterial color={p.skin} roughness={.82} /></mesh>
      <mesh position={[0, -.2, .345]} scale={[.22, .12, .09]}><sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color="#6e302b" roughness={.9} /></mesh>
      <mesh position={[0, -.01, .39]} scale={[.075, .12, .08]}><sphereGeometry args={[1, 14, 12]} /><meshStandardMaterial color={p.skin} roughness={.8} /></mesh>
      {[-1, 1].map((side) => <group key={side}>
        <mesh position={[side * .16, .055, .355]} scale={[.075, .045, .035]}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#f0dfc8" roughness={.4} /></mesh>
        <mesh position={[side * .16, .055, .386]} scale={[.026, .03, .018]}><sphereGeometry args={[1, 12, 10]} /><meshStandardMaterial color="#211914" roughness={.3} /></mesh>
        <mesh position={[side * .16, .13, .35]} rotation={[0, 0, side * -.12]} scale={[.085, .025, .035]}><capsuleGeometry args={[1, .35, 3, 8]} /><meshStandardMaterial color={hairColor} roughness={1} /></mesh>
        <mesh position={[side * .42, -.02, -.005]} scale={[.11, .15, .07]}><sphereGeometry args={[1, 12, 10]} /><meshStandardMaterial color={p.skin} roughness={.85} /></mesh>
        <mesh position={[side * .42, -.02, .06]} scale={[.035, .05, .018]}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color={p.trim} metalness={.5} roughness={.3} /></mesh>
      </group>)}
      <Hair style={hairStyle} color={hairColor} />
      {age !== "child" && <mesh position={[0, -.27, .37]} scale={[.16, .055, .025]}><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color="#3b211b" roughness={1} /></mesh>}
      {gender === "woman" && <mesh position={[0, .31, -.03]} scale={[.53, .2, .52]}><sphereGeometry args={[1, 18, 12]} /><meshStandardMaterial color={p.trim} roughness={.8} /></mesh>}
    </group>
    {dress && <mesh position={[0, .88, 0]} scale={[.52, .4, .35]}><cylinderGeometry args={[.45, .68, .75, 16]} /><meshStandardMaterial color={p.bottom} roughness={.9} /></mesh>}
    {/* woven shoulder sash and small wrist beads */}
    <mesh position={[-.08, 1.43, .235]} rotation={[0, 0, -.48]}><boxGeometry args={[.12, .74, .025]} /><meshStandardMaterial color={p.trim} roughness={.85} /></mesh>
  </group>;
}

export default function KikoCharacter({ position = [0, 0, 0], player = false, gender = "man", age = "adult", style = "short", outfit = "everyday", onMove }) {
  const root = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();
  const body = useRef();
  const keys = useRef({});
  const wasMoving = useRef(false);
  const isPlaying = useRef(false);
  const velocity = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());
  const [unused] = [null];
  const hairStyle = style === "short" ? (age === "child" ? "afro" : gender === "woman" ? "braids" : "locs") : style;
  const hairColor = useMemo(() => hairColors[age === "child" ? 1 : 0], [age]);
  const scale = age === "child" ? .78 : age === "teen" ? .91 : 1;

  useFrame((state, delta) => {
    if (!root.current) return;
    const k = keys.current;
    let moving = false;
    let running = false;
    if (player) {
      direction.current.set(Number(k.KeyD || k.ArrowRight) - Number(k.KeyA || k.ArrowLeft), 0, Number(k.KeyS || k.ArrowDown) - Number(k.KeyW || k.ArrowUp));
      moving = direction.current.lengthSq() > 0 && !isPlaying.current;
      running = moving && Boolean(k.ShiftLeft || k.ShiftRight);
      if (moving) {
        direction.current.normalize();
        root.current.position.addScaledVector(direction.current, Math.min(delta, .04) * (running ? 6.6 : 3.9));
        root.current.position.x = THREE.MathUtils.clamp(root.current.position.x, -17, 17);
        root.current.position.z = THREE.MathUtils.clamp(root.current.position.z, -17, 17);
        root.current.rotation.y = Math.atan2(direction.current.x, direction.current.z);
      }
      if (moving !== wasMoving.current) { wasMoving.current = moving; onMove?.(moving); }
      const target = new THREE.Vector3(root.current.position.x, 3.1, root.current.position.z + 7.8);
      state.camera.position.lerp(target, 1 - Math.exp(-3.1 * delta));
      state.camera.lookAt(root.current.position.x, 1.05, root.current.position.z - 1.4);
    }
    const t = state.clock.elapsedTime;
    const stride = moving ? (running ? 10 : 7) : 2;
    const swing = moving ? Math.sin(t * stride) * (running ? .75 : .48) : Math.sin(t * 1.2) * .025;
    if (leftArm.current) leftArm.current.rotation.x = isPlaying.current ? -1.22 : swing;
    if (rightArm.current) rightArm.current.rotation.x = isPlaying.current ? -.35 : -swing;
    if (leftLeg.current) leftLeg.current.rotation.x = isPlaying.current ? .9 : -swing * .75;
    if (rightLeg.current) rightLeg.current.rotation.x = isPlaying.current ? -.8 : swing * .75;
    if (body.current) {
      body.current.position.y = isPlaying.current ? -.48 : moving ? Math.abs(Math.sin(t * stride * 2)) * .045 : Math.sin(t * 1.4) * .012;
      body.current.rotation.x = isPlaying.current ? .24 : 0;
    }
  });

  useMemo(() => {
    if (!player || typeof window === "undefined") return null;
    const down = (e) => {
      keys.current[e.code] = true;
      if (e.code === "KeyE" && !e.repeat) isPlaying.current = !isPlaying.current;
    };
    const up = (e) => { keys.current[e.code] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, [player]);

  return <group ref={root} position={position} scale={scale}>
    <group ref={body}>
      <group ref={leftArm} position={[-.43, 1.58, 0]}><group position={[.43, -1.58, 0]}><CharacterBody age={age} gender={gender} outfit={outfit} hairStyle={hairStyle} hairColor={hairColor} armRefs={[leftArm, rightArm]} legRefs={[leftLeg, rightLeg]} /></group></group>
      <group ref={rightArm} />
      <group ref={leftLeg} />
      <group ref={rightLeg} />
    </group>
  </group>;
}
