import { useState } from 'react'
import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'


function Tree({
    id,
    position,
    scale = 1,
    selected,
    onSelect,
}: {
    id: string
    position: [number, number, number]
    scale?: number
    selected: boolean
    onSelect: (id: string) => void
}) {
    return (
        <group
            position={position}
            scale={scale}
            onClick={(event) => {
                event.stopPropagation()
                onSelect(id)
            }}
        >
            {/* Tree trunk */}
            <mesh position={[0, 0.35, 0]} castShadow>
                <cylinderGeometry args={[0.09, 0.13, 0.7, 6]} />
                <meshStandardMaterial color="#76513b" />
            </mesh>

            {/* Lower leaves */}
            <mesh position={[0, 0.95, 0]} castShadow>
                <coneGeometry args={[0.65, 1.15, 7]} />
                <meshStandardMaterial color="#397c50" />
            </mesh>

            {/* Upper leaves */}
            <mesh position={[0, 1.35, 0]} castShadow>
                <coneGeometry args={[0.45, 0.9, 7]} />
                <meshStandardMaterial color="#55965d" />
            </mesh>

            {/* Selection indicator */}
            {selected && (
                <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[0.8, 0.95, 32]} />
                    <meshBasicMaterial color="#fff2a6" side={2} />
                </mesh>
            )}
        </group>
    )
}

function Rock({
    position,
    scale = 1,
}: {
    position: [number, number, number]
    scale?: number
}) {
    return (
        <mesh
            position={position}
            scale={scale}
            rotation={[0.2, 0.4, 0.3]}
            castShadow
        >
            <dodecahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial color="#858b8b" flatShading />
        </mesh>
    )
}

function House() {
    return (
        <group position={[0.25, 0.57, 0.35]}>
            {/* Walls */}
            <mesh position={[0, 0.38, 0]} castShadow>
                <boxGeometry args={[0.85, 0.75, 0.75]} />
                <meshStandardMaterial color="#e8cda1" />
            </mesh>

            {/* Roof */}
            <mesh
                position={[0, 1.02, 0]}
                rotation={[0, Math.PI / 4, 0]}
                castShadow
            >
                <coneGeometry args={[0.72, 0.65, 4]} />
                <meshStandardMaterial color="#a85d49" flatShading />
            </mesh>

            {/* Door */}
            <mesh position={[0, 0.27, 0.381]}>
                <boxGeometry args={[0.19, 0.43, 0.035]} />
                <meshStandardMaterial color="#65452f" />
            </mesh>

        </group>
    )
}

function Island() {
    const [selectedId, setSelectedId] = useState<string | null>(null)
    return (
        <group>
            {/* Main rocky island */}
            <mesh position={[0, -0.05, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[2.55, 1.9, 1.1, 9]} />
                <meshStandardMaterial color="#87664c" flatShading />
            </mesh>

            {/* Lower rocky tip */}
            <mesh position={[0, -0.85, 0]} castShadow>
                <coneGeometry args={[1.9, 1.1, 9]} />
                <meshStandardMaterial color="#69513f" flatShading />
            </mesh>

            {/* Grass surface */}
            <mesh position={[0, 0.52, 0]} receiveShadow>
                <cylinderGeometry args={[2.57, 2.55, 0.15, 9]} />
                <meshStandardMaterial color="#79ad68" flatShading />
            </mesh>

            {/* Trees */}
            <Tree
                id="tree-1"
                position={[-1.25, 0.59, -0.7]}
                scale={0.85}
                selected={selectedId === 'tree-1'}
                onSelect={setSelectedId}
            />

            <Tree
                id="tree-2"
                position={[1.35, 0.59, -0.8]}
                scale={1.05}
                selected={selectedId === 'tree-2'}
                onSelect={setSelectedId}
            />

            <Tree
                id="tree-3"
                position={[-1.45, 0.59, 0.65]}
                scale={0.7}
                selected={selectedId === 'tree-3'}
                onSelect={setSelectedId}
            />

            <Tree
                id="tree-4"
                position={[1.45, 0.59, 0.7]}
                scale={0.75}
                selected={selectedId === 'tree-4'}
                onSelect={setSelectedId}
            />

            <Tree
                id="tree-5"
                position={[-0.75, 0.59, 1.45]}
                scale={0.65}
                selected={selectedId === 'tree-5'}
                onSelect={setSelectedId}
            />

            {/* House */}
            <House />

            {/* Rocks */}
            <Rock position={[-0.5, 0.7, -1.6]} scale={1.2} />
            <Rock position={[0.9, 0.68, -1.55]} />
            <Rock position={[1.8, 0.7, 0.1]} scale={0.8} />
            <Rock position={[-1.9, 0.7, 0.2]} />
        </group>
    )
}

export default function IslandScene() {
    return (
        <Canvas
            shadows
            dpr={[1, 1.5]}
            camera={{ position: [6, 5, 7], fov: 42 }}
            gl={{ antialias: true, powerPreference: 'low-power' }}
        >
            <color attach="background" args={['#b9dce8']} />

            <ambientLight intensity={1.5} />

            <directionalLight
                position={[5, 8, 5]}
                intensity={2}
                castShadow
                shadow-mapSize={[1024, 1024]}
            />

            <Island />

            <OrbitControls
                enablePan={false}
                minDistance={5}
                maxDistance={12}
                maxPolarAngle={Math.PI / 2.05}
                target={[0, 0.4, 0]}
            />
        </Canvas>
    )
}
