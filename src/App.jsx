import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Sky, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { Compass, Gem, Map, Volume2, VolumeX, Footprints, CircleHelp } from "lucide-react";

function House({ position, color = "#b66e43", scale = 1 }) {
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
      <mesh position={[0, .65, 1.405]}>
        <boxGeometry args={[.75, 1.3, .06]} />
        <meshStandardMaterial color="#38271e" roughness={1} />
      </mesh>
      <mesh position={[-.95, 1.25, 1.43]}>
        <boxGeometry args={[.55, .55, .07]} />
        <meshStandardMaterial color="#d5b67b" roughness={.8} />
      </mesh>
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
        <sphereGeometry args={[1.15, 10, 8]} />
        <meshStandardMaterial color="#526b3c" roughness={1} />
      </mesh>
      <mesh position={[.55, 2.45, .15]} castShadow>
        <sphereGeometry args={[.72, 9, 7]} />
        <meshStandardMaterial color="#647b45" roughness={1} />
      </mesh>
    </group>
  );
}

function Player({ onMove }) {
  const group = useRef();
  const keys = useRef({});
  const direction = useRef(new THREE.Vector3());
  const cameraTarget = useRef(new THREE.Vector3());

  useEffect(() => {
    const down = (event) => { keys.current[event.code] = true; };
    const up = (event) => { keys.current[event.code] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    const k = keys.current;
    direction.current.set(
      Number(k.KeyD || k.ArrowRight) - Number(k.KeyA || k.ArrowLeft),
      0,
      Number(k.KeyS || k.ArrowDown) - Number(k.KeyW || k.ArrowUp)
    );
    const moving = direction.current.lengthSq() > 0;
    if (moving) {
      direction.current.normalize();
      group.current.position.addScaledVector(direction.current, Math.min(delta, .04) * 4.2);
      group.current.position.x = THREE.MathUtils.clamp(group.current.position.x, -17, 17);
      group.current.position.z = THREE.MathUtils.clamp(group.current.position.z, -17, 17);
      group.current.rotation.y = Math.atan2(direction.current.x, direction.current.z);
    }
    cameraTarget.current.set(group.current.position.x, 2.5, group.current.position.z + 6.8);
    state.camera.position.lerp(cameraTarget.current, 1 - Math.exp(-3.2 * delta));
    state.camera.lookAt(group.current.position.x, 1.1, group.current.position.z - 1.5);
    onMove?.(moving);
  });

  return (
    <group ref={group} position={[0, 0, 4]}>
      <mesh position={[0, 1.05, 0]} castShadow>
        <capsuleGeometry args={[.38, .8, 4, 8]} />
        <meshStandardMaterial color="#b8794d" roughness={.85} />
      </mesh>
      <mesh position={[0, 1.92, 0]} castShadow>
        <sphereGeometry args={[.34, 16, 12]} />
        <meshStandardMaterial color="#75472f" roughness={.9} />
      </mesh>
      <mesh position={[0, 2.23, -.02]} castShadow>
        <sphereGeometry args={[.37, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#29372b" roughness={1} />
      </mesh>
      <mesh position={[-.17, 1.2, .02]}>
        <boxGeometry args={[.13, .7, .18]} />
        <meshStandardMaterial color="#e1bd82" roughness={1} />
      </mesh>
      <mesh position={[.17, 1.2, .02]}>
        <boxGeometry args={[.13, .7, .18]} />
        <meshStandardMaterial color="#e1bd82" roughness={1} />
      </mesh>
    </group>
  );
}

function MarbleGround() {
  return (
    <group position={[0, .025, -5]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[3.6, 48]} />
        <meshStandardMaterial color="#b58a59" roughness={1} />
      </mesh>
      <mesh position={[0, .025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[.32, .42, 32]} />
        <meshStandardMaterial color="#4b3927" roughness={1} />
      </mesh>
      <mesh position={[0, .03, 0]}>
        <cylinderGeometry args={[.3, .3, .06, 32]} />
        <meshStandardMaterial color="#3b2c20" roughness={1} />
      </mesh>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <mesh key={i} position={[Math.cos(a) * 1.9, .12, Math.sin(a) * 1.9]}>
          <sphereGeometry args={[.11, 12, 10]} />
          <meshStandardMaterial color={["#e2c56e", "#6c9eb0", "#c87955"][i % 3]} roughness={.25} metalness={.12} />
        </mesh>;
      })}
    </group>
  );
}

function VillageScene({ onMove }) {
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
      <House position={[9, 0, 8]} color="#c08a5c" />
      <Tree position={[-13, 0, -2]} size={1.25} />
      <Tree position={[13, 0, 1]} size={1.3} />
      <Tree position={[-5, 0, 14]} size={.9} />
      <Tree position={[5, 0, -16]} size={1.1} />
      <MarbleGround />
      <Player onMove={onMove} />
      <ContactShadows position={[0, -.02, 0]} opacity={.28} scale={34} blur={2.5} far={12} />
      <Environment preset="sunset" />
    </>
  );
}

export default function App() {
  const [moving, setMoving] = useState(false);
  const [muted, setMuted] = useState(true);

  return (
    <main className="relative h-full w-full overflow-hidden bg-[#151b17]">
      <Canvas shadows camera={{ position: [0, 4, 11], fov: 48 }} dpr={[1, 1.7]}>
        <VillageScene onMove={setMoving} />
      </Canvas>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/35" />
      <header className="pointer-events-none absolute left-0 right-0 top-0 flex items-start justify-between p-5 md:p-8">
        <div className="kiko-panel pointer-events-auto flex items-center gap-3 rounded-2xl px-4 py-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#d7a85f] text-[#20251c]">
            <Gem size={21} strokeWidth={2.4} />
          </div>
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
          <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#d9b56e]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9fc17c]" /> First steps
          </div>
          <h1 className="mb-1 text-xl font-bold tracking-tight text-[#f5efdf] md:text-2xl">The village is yours.</h1>
          <p className="max-w-[250px] text-xs leading-relaxed text-[#c2bba9]">Walk around, find the marble ground, and get ready to challenge the village.</p>
          <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#e5d5b4]">
            <Footprints size={14} /> {moving ? "Exploring village" : "Ready to explore"}
          </div>
        </div>

        <div className="pointer-events-auto flex flex-col items-end gap-3">
          <button onClick={() => setMuted(!muted)} className="kiko-panel grid h-11 w-11 place-items-center rounded-xl text-[#e9ddc4] transition hover:bg-white/10" aria-label={muted ? "Unmute" : "Mute"}>
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <div className="kiko-panel rounded-2xl p-3 text-right">
            <div className="mb-2 flex items-center justify-end gap-2 text-[9px] font-bold uppercase tracking-[.18em] text-[#cdb782]"><Map size={13} /> Controls</div>
            <div className="flex items-center gap-3 text-[10px] text-[#d8d0bf]">
              <span className="rounded-md border border-white/15 bg-white/5 px-2 py-1 font-bold tracking-widest">W A S D</span>
              <span>Move</span>
            </div>
          </div>
        </div>
      </aside>

      <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 text-white/70 md:block">
        <div className="h-2 w-2 rounded-full border border-white/60" />
      </div>
      <div className="absolute right-5 top-24 hidden items-center gap-2 text-[10px] font-medium tracking-wide text-white/60 md:flex">
        <CircleHelp size={13} /> Prototype world · Work in progress
      </div>
    </main>
  );
}