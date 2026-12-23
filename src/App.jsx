import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Sky, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { Compass, Gem, Map, Footprints, CircleHelp, RotateCcw, Target } from "lucide-react";

function House({ position, color = "#b66e43", scale = 1, shop = false }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 2.1, 2.8]} />
        <meshStandardMaterial color={color} roughness={0.96} />
      </mesh>
      <mesh position={[0, 2.45, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2.45, 1.35, 4]} />
        <meshStandardMaterial color="#554333" roughness={1} />
      </mesh>
      <mesh position={[0, .65, 1.405]} castShadow>
        <boxGeometry args={[.75, 1.3, .06]} />
        <meshStandardMaterial color="#38271e" roughness={1} />
      </mesh>
      <mesh position={[-.95, 1.25, 1.43]}>
        <boxGeometry args={[.55, .55, .07]} />
        <meshStandardMaterial color="#d5b67b" roughness={.8} />
      </mesh>
      <mesh position={[.95, 1.25, 1.43]}>
        <boxGeometry args={[.55, .55, .07]} />
        <meshStandardMaterial color="#d5b67b" roughness={.8} />
      </mesh>
      <mesh position={[0, .08, 1.85]} receiveShadow>
        <boxGeometry args={[2.1, .16, .9]} />
        <meshStandardMaterial color="#8b6746" roughness={1} />
      </mesh>
      {shop && <>
        <mesh position={[0, 2.1, 1.65]} castShadow>
          <boxGeometry args={[3.8, .12, 1.25]} />
          <meshStandardMaterial color="#a64f35" roughness={1} />
        </mesh>
        {[-1.55, 1.55].map((x) => <mesh key={x} position={[x, 1.05, 2.08]}>
          <cylinderGeometry args={[.055, .055, 2.1, 8]} />
          <meshStandardMaterial color="#5b3e2a" />
        </mesh>)}
      </>}
    </group>
  );
}

function Tree({ position, size = 1 }) {
  return (
    <group position={position} scale={size}>
      <mesh position={[0, 1.15, 0]} castShadow>
        <cylinderGeometry args={[.16, .24, 2.3, 7]} />
        <meshStandardMaterial color="#65452d" roughness={1} />
      </mesh>
      <mesh position={[0, 2.65, 0]} castShadow>
        <sphereGeometry args={[1.15, 12, 10]} />
        <meshStandardMaterial color="#526b3c" roughness={1} />
      </mesh>
      <mesh position={[.55, 2.45, .15]} castShadow>
        <sphereGeometry args={[.72, 10, 8]} />
        <meshStandardMaterial color="#647b45" roughness={1} />
      </mesh>
      <mesh position={[-.52, 2.38, -.12]} castShadow>
        <sphereGeometry args={[.68, 10, 8]} />
        <meshStandardMaterial color="#435c37" roughness={1} />
      </mesh>
    </group>
  );
}

function Bush({ position, scale = 1 }) {
  return <group position={position} scale={scale}>
    <mesh position={[0, .35, 0]} castShadow><sphereGeometry args={[.55, 9, 7]} /><meshStandardMaterial color="#53683b" roughness={1} /></mesh>
    <mesh position={[.35, .28, .08]} castShadow><sphereGeometry args={[.38, 8, 7]} /><meshStandardMaterial color="#71804a" roughness={1} /></mesh>
  </group>;
}

function Character({ position = [0, 0, 0], shirt = "#d3a04e", shorts = "#344d3b", skin = "#75472f", hair = "#211b16", player = false, onMove }) {
  const root = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const body = useRef();
  const keys = useRef({});
  const direction = useRef(new THREE.Vector3());
  const cameraTarget = useRef(new THREE.Vector3());
  const wasMoving = useRef(false);

  useEffect(() => {
    if (!player) return;
    const down = (event) => { keys.current[event.code] = true; };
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
    let moving = false;
    if (player) {
      const k = keys.current;
      direction.current.set(
        Number(k.KeyD || k.ArrowRight) - Number(k.KeyA || k.ArrowLeft),
        0,
        Number(k.KeyS || k.ArrowDown) - Number(k.KeyW || k.ArrowUp)
      );
      moving = direction.current.lengthSq() > 0;
      if (moving) {
        direction.current.normalize();
        root.current.position.addScaledVector(direction.current, Math.min(delta, .04) * 4.2);
        root.current.position.x = THREE.MathUtils.clamp(root.current.position.x, -17, 17);
        root.current.position.z = THREE.MathUtils.clamp(root.current.position.z, -17, 17);
        root.current.rotation.y = Math.atan2(direction.current.x, direction.current.z);
      }
      if (moving !== wasMoving.current) {
        wasMoving.current = moving;
        onMove?.(moving);
      }
      cameraTarget.current.set(root.current.position.x, 3.1, root.current.position.z + 7.8);
      state.camera.position.lerp(cameraTarget.current, 1 - Math.exp(-3.1 * delta));
      state.camera.lookAt(root.current.position.x, 1.05, root.current.position.z - 1.4);
    }
    const walk = moving ? Math.sin(state.clock.elapsedTime * 10) * .62 : 0;
    if (leftLeg.current) leftLeg.current.rotation.x = walk;
    if (rightLeg.current) rightLeg.current.rotation.x = -walk;
    if (leftArm.current) leftArm.current.rotation.x = -walk * .65 - .12;
    if (rightArm.current) rightArm.current.rotation.x = walk * .65 - .12;
    if (body.current) body.current.position.y = 1.18 + (moving ? Math.abs(Math.sin(state.clock.elapsedTime * 10)) * .045 : 0);
  });

  return (
    <group ref={root} position={position}>
      <group ref={body} position={[0, 1.18, 0]}>
        <mesh castShadow><capsuleGeometry args={[.34, .66, 5, 10]} /><meshStandardMaterial color={shirt} roughness={.88} /></mesh>
        <mesh position={[0, -.54, 0]} castShadow><boxGeometry args={[.52, .32, .34]} /><meshStandardMaterial color={shorts} roughness={.9} /></mesh>
        <mesh position={[0, .7, 0]} castShadow><sphereGeometry args={[.3, 16, 12]} /><meshStandardMaterial color={skin} roughness={.9} /></mesh>
        <mesh position={[0, .91, -.025]} castShadow><sphereGeometry args={[.31, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={hair} roughness={1} /></mesh>
        <mesh position={[0, .67, .285]} rotation={[.15, 0, 0]}><coneGeometry args={[.055, .14, 8]} /><meshStandardMaterial color={skin} roughness={.9} /></mesh>
        <mesh position={[-.305, .69, 0]}><sphereGeometry args={[.075, 10, 8]} /><meshStandardMaterial color={skin} roughness={.9} /></mesh>
        <mesh position={[.305, .69, 0]}><sphereGeometry args={[.075, 10, 8]} /><meshStandardMaterial color={skin} roughness={.9} /></mesh>
        <mesh position={[-.105, .72, .265]}><sphereGeometry args={[.027, 10, 8]} /><meshStandardMaterial color="#17130f" /></mesh>
        <mesh position={[.105, .72, .265]}><sphereGeometry args={[.027, 10, 8]} /><meshStandardMaterial color="#17130f" /></mesh>
        <mesh position={[-.105, .728, .287]}><sphereGeometry args={[.008, 8, 6]} /><meshStandardMaterial color="#f3e8d2" /></mesh>
        <mesh position={[.105, .728, .287]}><sphereGeometry args={[.008, 8, 6]} /><meshStandardMaterial color="#f3e8d2" /></mesh>
        <mesh position={[0, .56, .27]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[.07, .012, 6, 12, Math.PI]} /><meshStandardMaterial color="#3b211a" /></mesh>
        <mesh position={[0, .48, 0]}><cylinderGeometry args={[.13, .15, .16, 12]} /><meshStandardMaterial color={skin} roughness={.9} /></mesh>
        <mesh position={[0, .28, .335]}><boxGeometry args={[.24, .055, .018]} /><meshStandardMaterial color={THREE.Color.NAMES?.white || "#eee1c9"} roughness={1} /></mesh>
        <mesh position={[0, -.48, .185]}><boxGeometry args={[.5, .045, .025]} /><meshStandardMaterial color="#b88a50" roughness={.8} /></mesh>
        <mesh position={[0, -.58, .18]}><boxGeometry args={[.18, .13, .025]} /><meshStandardMaterial color="#d7b36d" metalness={.25} roughness={.4} /></mesh>
        <group ref={leftArm} position={[-.39, .3, 0]}>
          <mesh position={[0, -.27, 0]} rotation={[0, 0, -.12]} castShadow><capsuleGeometry args={[.105, .48, 4, 8]} /><meshStandardMaterial color={shirt} /></mesh>
          <mesh position={[0, -.55, .02]}><sphereGeometry args={[.11, 10, 8]} /><meshStandardMaterial color={skin} /></mesh>
        </group>
        <group ref={rightArm} position={[.39, .3, 0]}>
          <mesh position={[0, -.27, 0]} rotation={[0, 0, .12]} castShadow><capsuleGeometry args={[.105, .48, 4, 8]} /><meshStandardMaterial color={shirt} /></mesh>
          <mesh position={[0, -.55, .02]}><sphereGeometry args={[.11, 10, 8]} /><meshStandardMaterial color={skin} /></mesh>
        </group>
      </group>
      <group ref={leftLeg} position={[-.16, .65, 0]}>
        <mesh position={[0, -.27, 0]} castShadow><capsuleGeometry args={[.12, .48, 4, 8]} /><meshStandardMaterial color={skin} /></mesh>
        <mesh position={[0, -.55, .12]} castShadow><boxGeometry args={[.25, .13, .4]} /><meshStandardMaterial color="#40372a" roughness={1} /></mesh>
      </group>
      <group ref={rightLeg} position={[.16, .65, 0]}>
        <mesh position={[0, -.27, 0]} castShadow><capsuleGeometry args={[.12, .48, 4, 8]} /><meshStandardMaterial color={skin} /></mesh>
        <mesh position={[0, -.55, .12]} castShadow><boxGeometry args={[.25, .13, .4]} /><meshStandardMaterial color="#40372a" roughness={1} /></mesh>
      </group>
    </group>
  );
}

function Marble({ onShot, onGoal, resetKey }) {
  const marble = useRef();
  const velocity = useRef(new THREE.Vector3());
  const dragStart = useRef(null);
  const goalTriggered = useRef(false);

  useEffect(() => {
    if (!marble.current) return;
    marble.current.position.set(0, .19, 2.5);
    velocity.current.set(0, 0, 0);
    goalTriggered.current = false;
  }, [resetKey]);

  useFrame((_, delta) => {
    if (!marble.current) return;
    const p = marble.current.position;
    const dt = Math.min(delta, .035);
    if (velocity.current.length() > .035) {
      p.x += velocity.current.x * dt;
      p.z += velocity.current.z * dt;
      velocity.current.multiplyScalar(Math.pow(.986, dt * 60));
      marble.current.rotation.x += velocity.current.z * dt * 1.7;
      marble.current.rotation.z -= velocity.current.x * dt * 1.7;
    } else {
      velocity.current.set(0, 0, 0);
    }

    const dx = p.x;
    const dz = p.z;
    const distance = Math.sqrt(dx * dx + dz * dz);
    if (!goalTriggered.current && distance < .39 && velocity.current.length() < 3.8) {
      goalTriggered.current = true;
      velocity.current.set(0, 0, 0);
      onGoal();
      return;
    }
    if (distance > 3.22) {
      const nx = dx / distance;
      const nz = dz / distance;
      p.x = nx * 3.2;
      p.z = nz * 3.2;
      const dot = velocity.current.x * nx + velocity.current.z * nz;
      velocity.current.x -= 1.55 * dot * nx;
      velocity.current.z -= 1.55 * dot * nz;
    }
  });

  return (
    <mesh ref={marble} position={[0, .19, 2.5]} castShadow
      onPointerDown={(event) => {
        event.stopPropagation();
        if (velocity.current.length() > .08) return;
        dragStart.current = { x: event.clientX, y: event.clientY };
        event.target.setPointerCapture?.(event.pointerId);
      }}
      onPointerUp={(event) => {
        event.stopPropagation();
        if (!dragStart.current) return;
        const dx = event.clientX - dragStart.current.x;
        const dy = event.clientY - dragStart.current.y;
        dragStart.current = null;
        const power = Math.min(Math.hypot(dx, dy), 115);
        if (power < 8) return;
        velocity.current.set(-dx * .055, 0, -dy * .055);
        onShot(Math.round(power));
      }}>
      <sphereGeometry args={[.19, 24, 18]} />
      <meshStandardMaterial color="#e5bd64" roughness={.18} metalness={.18} />
    </mesh>
  );
}

function MarbleGround({ onShot, onGoal, resetKey }) {
  return (
    <group position={[0, .025, -5]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[3.6, 64]} />
        <meshStandardMaterial color="#b58a59" roughness={1} />
      </mesh>
      <mesh position={[0, .025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[.32, .43, 40]} />
        <meshStandardMaterial color="#4b3927" roughness={1} />
      </mesh>
      <mesh position={[0, .03, 0]}>
        <cylinderGeometry args={[.3, .3, .06, 32]} />
        <meshStandardMaterial color="#302319" roughness={1} />
      </mesh>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <mesh key={i} position={[Math.cos(a) * 2.65, .08, Math.sin(a) * 2.65]}>
          <sphereGeometry args={[.075, 10, 8]} />
          <meshStandardMaterial color={["#e2c56e", "#6c9eb0", "#c87955"][i % 3]} roughness={.25} metalness={.12} />
        </mesh>;
      })}
      <Marble onShot={onShot} onGoal={onGoal} resetKey={resetKey} />
    </group>
  );
}

function Fence({ position, length = 4, rotation = 0 }) {
  const posts = Math.max(2, Math.floor(length / 1.25) + 1);
  return <group position={position} rotation={[0, rotation, 0]}>
    {Array.from({ length: posts }, (_, i) => <mesh key={i} position={[-length / 2 + (length / (posts - 1)) * i, .48, 0]} castShadow>
      <cylinderGeometry args={[.07, .09, .96, 6]} />
      <meshStandardMaterial color="#60452e" roughness={1} />
    </mesh>)}
    {[.27, .67].map((y) => <mesh key={y} position={[0, y, 0]}>
      <boxGeometry args={[length, .09, .09]} />
      <meshStandardMaterial color="#80603d" roughness={1} />
    </mesh>)}
  </group>;
}

function ClayPot({ position, scale = 1, color = "#a95e3d" }) {
  return <group position={position} scale={scale}>
    <mesh position={[0, .32, 0]} castShadow>
      <latheGeometry args={[[[0,0,0],[.18,0,0],[.29,.12,0],[.34,.3,0],[.28,.5,0],[.16,.57,0],[.14,.62,0],[.2,.64,0],[.21,.68,0],[.12,.68,0]].map(([x,y,z]) => new THREE.Vector2(x,y)), 20]} />
      <meshStandardMaterial color={color} roughness={.92} />
    </mesh>
  </group>;
}

function VillageScene({ onMove, onShot, onGoal, resetKey }) {
  return (
    <>
      <Sky sunPosition={[80, 20, 40]} turbidity={8} rayleigh={2.2} />
      <ambientLight intensity={1.05} />
      <directionalLight position={[12, 18, 8]} intensity={2.1} castShadow shadow-mapSize={[2048, 2048]} />
      <fog attach="fog" args={["#c5b994", 28, 68]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.08, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#9d875e" roughness={1} />
      </mesh>
      <mesh position={[0, -.045, 0]} receiveShadow>
        <boxGeometry args={[12, .08, 40]} />
        <meshStandardMaterial color="#b79a6a" roughness={1} />
      </mesh>
      <House position={[-8, 0, -8]} color="#b8794f" />
      <House position={[8, 0, -10]} color="#c08a5c" scale={.9} />
      <House position={[-9, 0, 8]} color="#a96d49" scale={.85} />
      <House position={[9, 0, 8]} color="#c08a5c" shop />
      <Tree position={[-13, 0, -2]} size={1.25} />
      <Tree position={[13, 0, 1]} size={1.3} />
      <Tree position={[-5, 0, 14]} size={.9} />
      <Tree position={[5, 0, -16]} size={1.1} />
      <Bush position={[-5, 0, -2]} />
      <Bush position={[5, 0, 3]} scale={1.2} />
      <Bush position={[-12, 0, 12]} />
      <Fence position={[-8, 0, -5.2]} length={4.8} rotation={Math.PI / 2} />
      <Fence position={[-10.5, 0, -8]} length={5.2} />
      <Fence position={[8.2, 0, 11]} length={5.2} />
      <ClayPot position={[-6.2, 0, -6.2]} scale={1.05} />
      <ClayPot position={[10.8, 0, 7.2]} scale={.8} color="#8f4e36" />
      <ClayPot position={[7.4, 0, 9.4]} scale={.7} color="#b8794f" />
      <House position={[-15, 0, -13]} color="#a96d49" scale={.72} />
      <Character position={[5.5, 0, -2]} shirt="#547b65" shorts="#403b31" skin="#8b5839" hair="#171512" />
      <Character position={[-5.5, 0, 5]} shirt="#a45e43" shorts="#354c3c" skin="#603a29" hair="#241a15" />
      <MarbleGround onShot={onShot} onGoal={onGoal} resetKey={resetKey} />
      <Character position={[0, 0, 4]} player onMove={onMove} />
      <ContactShadows position={[0, -.02, 0]} opacity={.28} scale={34} blur={2.5} far={12} />
      <Environment preset="sunset" />
    </>
  );
}

export default function App() {
  const [moving, setMoving] = useState(false);
  const [shots, setShots] = useState(0);
  const [wins, setWins] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const [message, setMessage] = useState("Drag the marble backwards, then release to shoot.");

  const handleShot = (power) => {
    setShots((value) => value + 1);
    setMessage(power > 85 ? "Power shot! Keep your aim steady." : "Nice shot. Can you reach the hole?");
  };
  const handleGoal = () => {
    setWins((value) => value + 1);
    setMessage("Into the hole! You scored. Take another shot.");
    setResetKey((value) => value + 1);
  };

  return (
    <main className="relative h-full w-full overflow-hidden bg-[#151b17]">
      <Canvas shadows camera={{ position: [0, 4, 11], fov: 48 }} dpr={[1, 1.7]}>
        <VillageScene onMove={setMoving} onShot={handleShot} onGoal={handleGoal} resetKey={resetKey} />
      </Canvas>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/35" />
      <header className="pointer-events-none absolute left-0 right-0 top-0 flex items-start justify-between p-5 md:p-8">
        <div className="kiko-panel pointer-events-auto flex items-center gap-3 rounded-2xl px-4 py-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#d7a85f] text-[#20251c]"><Gem size={21} strokeWidth={2.4} /></div>
          <div>
            <div className="text-[19px] font-black tracking-[.22em] text-[#f3e9d1]">KIKO</div>
            <div className="text-[9px] font-semibold uppercase tracking-[.23em] text-[#c2ad83]">Village marble game</div>
          </div>
        </div>
        <div className="kiko-panel hidden items-center gap-5 rounded-2xl px-5 py-3 sm:flex">
          <div className="flex items-center gap-2 text-sm text-[#d9cfb9]"><Gem size={16} className="text-[#e4bd6f]" /> <span className="font-bold text-white">0</span> coins</div>
          <div className="h-7 w-px bg-white/10" />
          <div className="flex items-center gap-2 text-sm text-[#d9cfb9]"><Compass size={16} className="text-[#e4bd6f]" /> Village</div>
        </div>
      </header>

      <aside className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-end justify-between md:bottom-8 md:left-8 md:right-8">
        <div className="kiko-panel max-w-xs rounded-2xl p-4 md:p-5">
          <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#d9b56e]"><span className="h-1.5 w-1.5 rounded-full bg-[#9fc17c]" /> Village playground</div>
          <h1 className="mb-1 text-xl font-bold tracking-tight text-[#f5efdf] md:text-2xl">Your first game.</h1>
          <p className="max-w-[250px] text-xs leading-relaxed text-[#c2bba9]">{message}</p>
          <div className="mt-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-wider text-[#e5d5b4]">
            <span className="flex items-center gap-1.5"><Footprints size={14} /> {moving ? "Walking" : "Standing"}</span>
            <span className="h-3 w-px bg-white/20" />
            <span className="flex items-center gap-1"><Target size={13} /> {wins} wins</span>
            <span className="h-3 w-px bg-white/20" />
            <span>{shots} shots</span>
          </div>
        </div>

        <div className="pointer-events-auto flex flex-col items-end gap-3">
          <button onClick={() => { setResetKey((value) => value + 1); setMessage("Marble reset. Pull back and release to shoot."); }} className="kiko-panel grid h-11 w-11 place-items-center rounded-xl text-[#e9ddc4] transition hover:bg-white/10" aria-label="Reset marble"><RotateCcw size={17} /></button>
          <div className="kiko-panel rounded-2xl p-3 text-right">
            <div className="mb-2 flex items-center justify-end gap-2 text-[9px] font-bold uppercase tracking-[.18em] text-[#cdb782]"><Map size={13} /> Controls</div>
            <div className="flex items-center gap-3 text-[10px] text-[#d8d0bf]"><span className="rounded-md border border-white/15 bg-white/5 px-2 py-1 font-bold tracking-widest">W A S D</span><span>Move</span></div>
            <div className="mt-2 flex items-center gap-3 text-[10px] text-[#d8d0bf]"><span className="rounded-md border border-white/15 bg-white/5 px-2 py-1 font-bold">DRAG</span><span>Shoot marble</span></div>
          </div>
        </div>
      </aside>

      <div className="absolute right-5 top-24 hidden items-center gap-2 text-[10px] font-medium tracking-wide text-white/60 md:flex"><CircleHelp size={13} /> KIKO · Early playable prototype</div>
    </main>
  );
}
