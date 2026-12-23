import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const palette = {
  child: { skin: "#75442f", shirt: "#d18a37", trim: "#f0c36d", trousers: "#315c54", shoes: "#3c3028" },
  teen: { skin: "#8a5137", shirt: "#416b73", trim: "#d9b66d", trousers: "#493e58", shoes: "#332d29" },
  adult: { skin: "#633b2b", shirt: "#a94f3b", trim: "#e2bd78", trousers: "#343f35", shoes: "#292824" },
};

function Hair({ style, color }) {
  if (style === "afro") return <mesh position={[0, .23, -.015]} scale={[.62, .55, .56]}><sphereGeometry args={[1, 22, 18]} /><meshStandardMaterial color={color} roughness={1} /></mesh>;
  if (style === "braids" || style === "locs") return <group>
    <mesh position={[0, .18, -.015]} scale={[.52, .48, .5]}><sphereGeometry args={[1, 20, 16]} /><meshStandardMaterial color={color} roughness={.95} /></mesh>
    {Array.from({ length: style === "braids" ? 10 : 8 }, (_, i) => {
      const a = (i / (style === "braids" ? 10 : 8)) * Math.PI * 2;
      return <mesh key={i} position={[Math.cos(a) * .43, -.08, Math.sin(a) * .4]} rotation={[0, 0, Math.cos(a) * .16]}>
        <capsuleGeometry args={[style === "braids" ? .035 : .055, style === "braids" ? .38 : .28, 4, 8]} />
        <meshStandardMaterial color={color} roughness={.92} />
      </mesh>;
    })}
  </group>;
  return <mesh position={[0, .19, -.015]} scale={[.52, .38, .5]}><sphereGeometry args={[1, 20, 14]} /><meshStandardMaterial color={color} roughness={.95} /></mesh>;
}

function KikoBody({ age, gender, outfit, hair, arms, legs }) {
  const p = palette[age] || palette.adult;
  const child = age === "child";
  const headScale = child ? 1.08 : age === "teen" ? .98 : .92;
  const torsoScale = child ? .84 : age === "teen" ? .94 : 1;
  const festival = outfit === "festival";
  return <group>
    {[-1, 1].map((side, i) => <group key={side} ref={legs[i]} position={[side * .2, .8, 0]}>
      <mesh position={[0, -.28, 0]} scale={[.15, .43, .17]} castShadow><capsuleGeometry args={[1, .55, 5, 10]} /><meshStandardMaterial color={p.trousers} roughness={.9} /></mesh>
      <mesh position={[0, -.7, .075]} scale={[1, .55, 1.2]} castShadow><boxGeometry args={[.3, .18, .43]} /><meshStandardMaterial color={p.shoes} roughness={.78} /></mesh>
      <mesh position={[0, -.58, .005]}><torusGeometry args={[.14, .018, 6, 14]} /><meshStandardMaterial color={p.trim} /></mesh>
    </group>)}
    <mesh position={[0, 1.25, 0]} scale={[.42 * torsoScale, .57 * torsoScale, .25]} castShadow><capsuleGeometry args={[1, .48, 6, 12]} /><meshStandardMaterial color={p.shirt} roughness={.86} /></mesh>
    <mesh position={[0, 1.05, .01]} scale={[.43 * torsoScale, .11, .27]}><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color={p.trim} roughness={.8} /></mesh>
    {[-1, 1].map((side, i) => <group key={side} ref={arms[i]} position={[side * .43, 1.58, 0]}>
      <mesh position={[side * .02, -.25, 0]} rotation={[0, 0, side * -.12]} scale={[.14, .42, .15]} castShadow><capsuleGeometry args={[1, .45, 5, 9]} /><meshStandardMaterial color={p.shirt} roughness={.88} /></mesh>
      <mesh position={[side * .04, -.52, .015]} scale={[.12, .13, .13]}><sphereGeometry args={[1, 12, 10]} /><meshStandardMaterial color={p.skin} roughness={.85} /></mesh>
      <mesh position={[side * .02, -.03, .015]}><torusGeometry args={[.13, .025, 6, 14]} /><meshStandardMaterial color={p.trim} metalness={.25} roughness={.5} /></mesh>
    </group>)}
    <mesh position={[0, 1.78, 0]} scale={[.16, .2, .16]}><cylinderGeometry args={[.13, .15, .3, 12]} /><meshStandardMaterial color={p.skin} roughness={.9} /></mesh>
    <group position={[0, 2.08, .015]} scale={headScale}>
      <mesh castShadow scale={[.42, .49, .4]}><sphereGeometry args={[1, 28, 22]} /><meshStandardMaterial color={p.skin} roughness={.82} /></mesh>
      <mesh position={[0, -.2, .345]} scale={[.22, .12, .09]}><sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color="#6e302b" roughness={.9} /></mesh>
      <mesh position={[0, -.01, .39]} scale={[.075, .12, .08]}><sphereGeometry args={[1, 14, 12]} /><meshStandardMaterial color={p.skin} roughness={.8} /></mesh>
      {[-1, 1].map((side) => <group key={side}>
        <mesh position={[side * .16, .055, .355]} scale={[.075, .045, .035]}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#f0dfc8" roughness={.4} /></mesh>
        <mesh position={[side * .16, .055, .386]} scale={[.026, .03, .018]}><sphereGeometry args={[1, 12, 10]} /><meshStandardMaterial color="#211914" roughness={.3} /></mesh>
        <mesh position={[side * .16, .13, .35]} rotation={[0, 0, side * -.12]} scale={[.085, .025, .035]}><capsuleGeometry args={[1, .35, 3, 8]} /><meshStandardMaterial color="#211713" roughness={1} /></mesh>
        <mesh position={[side * .42, -.02, -.005]} scale={[.11, .15, .07]}><sphereGeometry args={[1, 12, 10]} /><meshStandardMaterial color={p.skin} roughness={.85} /></mesh>
        <mesh position={[side * .42, -.02, .06]} scale={[.035, .05, .018]}><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color={p.trim} metalness={.5} roughness={.3} /></mesh>
      </group>)}
      <Hair style={hair} color="#171412" />
      {age !== "child" && <mesh position={[0, -.27, .37]} scale={[.16, .055, .025]}><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial color="#3b211b" roughness={1} /></mesh>}
      {gender === "woman" && <mesh position={[0, .31, -.03]} scale={[.53, .2, .52]}><sphereGeometry args={[1, 18, 12]} /><meshStandardMaterial color={p.trim} roughness={.8} /></mesh>}
    </group>
    {festival && <mesh position={[0, .88, 0]} scale={[.52, .4, .35]}><cylinderGeometry args={[.45, .68, .75, 16]} /><meshStandardMaterial color={p.trousers} roughness={.9} /></mesh>}
    <mesh position={[-.08, 1.43, .235]} rotation={[0, 0, -.48]}><boxGeometry args={[.12, .74, .025]} /><meshStandardMaterial color={p.trim} roughness={.85} /></mesh>
  </group>;
}

export default function KikoCharacter({ position = [0, 0, 0], player = false, gender = "man", age = "adult", style = "short", outfit = "everyday", onMove }) {
  const root = useRef();
  const body = useRef();
  const arms = [useRef(), useRef()];
  const legs = [useRef(), useRef()];
  const keys = useRef({});
  const wasMoving = useRef(false);
  const playing = useRef(false);
  const direction = useRef(new THREE.Vector3());
  const hair = style === "short" ? (age === "child" ? "afro" : gender === "woman" ? "braids" : "locs") : style;
  const scale = age === "child" ? .78 : age === "teen" ? .91 : 1;
  const hairTone = useMemo(() => age === "child" ? "#211713" : "#171412", [age]);

  useEffect(() => {
    if (!player) return undefined;
    const down = (event) => {
      keys.current[event.code] = true;
      if (event.code === "KeyE" && !event.repeat) playing.current = !playing.current;
    };
    const up = (event) => { keys.current[event.code] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [player]);

  useFrame((state, delta) => {
    if (!root.current) return;
    const k = keys.current;
    let moving = false;
    let running = false;
    if (player) {
      direction.current.set(Number(k.KeyD || k.ArrowRight) - Number(k.KeyA || k.ArrowLeft), 0, Number(k.KeyS || k.ArrowDown) - Number(k.KeyW || k.ArrowUp));
      moving = direction.current.lengthSq() > 0 && !playing.current;
      running = moving && Boolean(k.ShiftLeft || k.ShiftRight);
      if (moving) {
        direction.current.normalize();
        root.current.position.addScaledVector(direction.current, Math.min(delta, .04) * (running ? 6.6 : 3.9));
        root.current.position.x = THREE.MathUtils.clamp(root.current.position.x, -17, 17);
        root.current.position.z = THREE.MathUtils.clamp(root.current.position.z, -17, 17);
        root.current.rotation.y = Math.atan2(direction.current.x, direction.current.z);
      }
      if (moving !== wasMoving.current) {
        wasMoving.current = moving;
        onMove?.(moving);
      }
      const target = new THREE.Vector3(root.current.position.x, 3.1, root.current.position.z + 7.8);
      state.camera.position.lerp(target, 1 - Math.exp(-3.1 * delta));
      state.camera.lookAt(root.current.position.x, 1.05, root.current.position.z - 1.4);
    }
    const t = state.clock.elapsedTime;
    const stride = running ? 10 : 7;
    const swing = moving ? Math.sin(t * stride) * (running ? .75 : .48) : Math.sin(t * 1.2) * .025;
    if (arms[0].current) {
      arms[0].current.rotation.x = playing.current ? -1.42 : swing;
      arms[0].current.rotation.z = playing.current ? .16 : 0;
    }
    if (arms[1].current) {
      arms[1].current.rotation.x = playing.current ? -.62 : -swing;
      arms[1].current.rotation.z = playing.current ? -.12 : 0;
    }
    if (legs[0].current) legs[0].current.rotation.x = playing.current ? .9 : -swing * .75;
    if (legs[1].current) legs[1].current.rotation.x = playing.current ? -.8 : swing * .75;
    if (body.current) {
      body.current.position.y = playing.current ? -.48 : moving ? Math.abs(Math.sin(t * stride * 2)) * .045 : Math.sin(t * 1.4) * .012;
      body.current.rotation.x = playing.current ? .24 : 0;
    }
  });

  return <group ref={root} position={position} scale={scale}>
    <group ref={body}>
      <KikoBody age={age} gender={gender} outfit={outfit} hair={hair} arms={arms} legs={legs} />
    </group>
  </group>;
}
