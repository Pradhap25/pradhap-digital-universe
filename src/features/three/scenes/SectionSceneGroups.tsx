import { Float } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import { MathUtils, type Group, type Mesh } from 'three';
import azureLogo from '@/assets/brands/azure.svg';
import livanovaLogo from '@/assets/brands/livanova.svg';
import opencvLogo from '@/assets/brands/opencv.svg';
import powerbiLogo from '@/assets/brands/powerbi.svg';
import pythonLogo from '@/assets/brands/python.svg';
import sapLogo from '@/assets/brands/sap.svg';
import tensorflowLogo from '@/assets/brands/tensorflow.svg';
import dockerLogo from '@/assets/brands/docker.svg';
import type { SkillCategory } from '@/types/portfolio';
import type { ExperienceCompanyKey } from '../types';
import { BrandMonolith } from './BrandMonolith';

/** Smoothly scales & positions a 3D group in/out based on whether its section is active. */
function useSectionPresence(active: boolean, targetX = 2.1, targetY = 0) {
  const groupRef = useRef<Group>(null);

  useFrame((_state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const damp = Math.min(1, delta * 4.5);
    const desiredScale = active ? 1 : 0.001;
    const nextScale = MathUtils.lerp(group.scale.x, desiredScale, damp);

    group.scale.setScalar(nextScale);
    group.visible = nextScale > 0.02;
    group.position.x = MathUtils.lerp(group.position.x, active ? targetX : targetX + 1.4, damp);
    group.position.y = MathUtils.lerp(group.position.y, active ? targetY : targetY - 0.5, damp);
  });

  return groupRef;
}

export function HeroCoreGroup({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  const viewportWidth = useThree((state) => state.viewport.width);
  const isCompact = viewportWidth < 5.5;
  const presenceRef = useSectionPresence(active, isCompact ? 0.95 : 2.15, 0.08);
  const coreRef = useRef<Mesh>(null);

  useFrame((_state, delta) => {
    if (!active || reducedMotion || !coreRef.current) return;
    coreRef.current.rotation.y += delta * 0.14;
    coreRef.current.rotation.x += delta * 0.05;
  });

  return (
    <group ref={presenceRef}>
      <Float
        speed={reducedMotion ? 0 : 0.85}
        rotationIntensity={0}
        floatIntensity={reducedMotion ? 0 : 0.16}
      >
        <mesh ref={coreRef} scale={isCompact ? 0.78 : 1}>
          <icosahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial
            color="#31003F"
            emissive="#D000B5"
            emissiveIntensity={0.34}
            metalness={0.84}
            roughness={0.22}
            flatShading
          />
        </mesh>
      </Float>
    </group>
  );
}

export function ExperienceGroup({
  active,
  company,
  reducedMotion,
}: {
  active: boolean;
  company: ExperienceCompanyKey;
  reducedMotion: boolean;
}) {
  const presenceRef = useSectionPresence(active, 2.15, 0.05);
  const livanovaRef = useRef<Group>(null);
  const sapRef = useRef<Group>(null);

  useFrame((_state, delta) => {
    if (!active) return;
    const damp = Math.min(1, delta * 5.2);
    const isLiva = company === 'livanova';

    if (livanovaRef.current) {
      const s = MathUtils.lerp(livanovaRef.current.scale.x, isLiva ? 1 : 0.001, damp);
      livanovaRef.current.scale.setScalar(s);
      livanovaRef.current.visible = s > 0.02;
      if (!reducedMotion && isLiva) {
        livanovaRef.current.rotation.y = MathUtils.lerp(
          livanovaRef.current.rotation.y,
          Math.sin(_state.clock.elapsedTime * 0.55) * 0.16,
          damp,
        );
      }
    }

    if (sapRef.current) {
      const s = MathUtils.lerp(sapRef.current.scale.x, !isLiva ? 1 : 0.001, damp);
      sapRef.current.scale.setScalar(s);
      sapRef.current.visible = s > 0.02;
      if (!reducedMotion && !isLiva) {
        sapRef.current.rotation.y = MathUtils.lerp(
          sapRef.current.rotation.y,
          Math.sin(_state.clock.elapsedTime * 0.55) * -0.16,
          damp,
        );
      }
    }
  });

  return (
    <group ref={presenceRef}>
      {/* LIVANOVA: Official LivaNova Logo + Azure Synapse Pipeline + Power Platform Nodes */}
      <group ref={livanovaRef}>
        <BrandMonolith
          logoUrl={livanovaLogo}
          position={[0, 0.55, 0.15]}
          width={2.65}
          height={0.92}
          frameColor="#F000D0"
          plateBackground="rgba(255, 248, 255, 0.94)"
        />
        <BrandMonolith
          logoUrl={azureLogo}
          position={[-0.9, -0.65, 0.25]}
          width={0.85}
          height={0.65}
          frameColor="#FFD700"
          plateBackground="rgba(25, 13, 34, 0.9)"
        />
        {/* Azure Synapse-inspired Data Pipeline Conduit & Workflow Nodes */}
        {[0, 0.55, 1.1].map((xPos, idx) => (
          <mesh key={xPos} position={[xPos, -0.65, 0.1]}>
            <boxGeometry args={[0.34, 0.34, 0.34]} />
            <meshStandardMaterial
              color="#190D22"
              emissive={idx === 1 ? '#FFD700' : '#D000B5'}
              emissiveIntensity={0.65}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        ))}
        <mesh position={[0.55, -0.65, 0.1]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 1.4, 12]} />
          <meshStandardMaterial color="#C77DFF" emissive="#650078" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* SAP LABS: Official SAP Logo + Enterprise AI/ML Data Processing Lattice */}
      <group ref={sapRef}>
        <BrandMonolith
          logoUrl={sapLogo}
          position={[0, 0.45, 0.18]}
          width={2.35}
          height={1.18}
          frameColor="#FFD700"
        />
        {/* Clean Enterprise ML Data Processing & Deduplication Structure */}
        <mesh position={[0, -0.78, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.15, 0.022, 16, 72]} />
          <meshStandardMaterial color="#D000B5" emissive="#650078" emissiveIntensity={0.75} />
        </mesh>
        {[-0.85, 0, 0.85].map((xPos, idx) => (
          <mesh key={xPos} position={[xPos, -0.78, 0.1]}>
            <octahedronGeometry args={[idx === 1 ? 0.28 : 0.2, 0]} />
            <meshStandardMaterial
              color="#FFD700"
              emissive="#A67C00"
              emissiveIntensity={0.75}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

type SkillVisualMode =
  | 'python'
  | 'sql'
  | 'vision'
  | 'neural'
  | 'genai'
  | 'analytics'
  | 'cloud'
  | 'backend';

function resolveSkillVisualMode(
  category: 'All' | SkillCategory,
  skillId: string | null,
): { mode: SkillVisualMode; fallbackLogo: string } {
  if (skillId === 'sk-python') return { mode: 'python', fallbackLogo: pythonLogo };
  if (skillId === 'sk-sql' || skillId === 'sk-mysql') return { mode: 'sql', fallbackLogo: pythonLogo };
  if (skillId === 'sk-yolov11' || skillId === 'sk-opencv' || skillId === 'sk-cv') {
    return { mode: 'vision', fallbackLogo: opencvLogo };
  }
  if (skillId === 'sk-powerbi' || skillId === 'sk-matplotlib' || skillId === 'sk-seaborn') {
    return { mode: 'analytics', fallbackLogo: powerbiLogo };
  }
  if (
    skillId === 'sk-azure' ||
    skillId === 'sk-powerapps' ||
    skillId === 'sk-powerautomate' ||
    skillId === 'sk-fabric'
  ) {
    return { mode: 'cloud', fallbackLogo: azureLogo };
  }

  switch (category) {
    case 'Programming':
      return { mode: 'python', fallbackLogo: pythonLogo };
    case 'Data Science & Analytics':
      return { mode: 'analytics', fallbackLogo: powerbiLogo };
    case 'Generative AI / LLM / RAG':
      return { mode: 'genai', fallbackLogo: pythonLogo };
    case 'Cloud & Automation':
      return { mode: 'cloud', fallbackLogo: azureLogo };
    case 'Backend & Deployment':
      return { mode: 'backend', fallbackLogo: dockerLogo };
    case 'AI / Machine Learning':
    default:
      return { mode: 'neural', fallbackLogo: tensorflowLogo };
  }
}

export function SkillsGroup({
  active,
  category,
  skillId,
  skillLogoUrl,
  reducedMotion,
}: {
  active: boolean;
  category: 'All' | SkillCategory;
  skillId: string | null;
  skillLogoUrl?: string;
  reducedMotion: boolean;
}) {
  const presenceRef = useSectionPresence(active, 2.25, 0);
  const structureRef = useRef<Group>(null);
  const { mode, fallbackLogo } = resolveSkillVisualMode(category, skillId);
  const activeLogo = skillLogoUrl ?? fallbackLogo;

  useFrame((_state, delta) => {
    if (!active || reducedMotion || !structureRef.current) return;
    structureRef.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={presenceRef}>
      {/* Authentic Technology Brand Plaque */}
      <BrandMonolith
        logoUrl={activeLogo}
        position={[0, 0.72, 0.25]}
        width={1.35}
        height={0.95}
        frameColor="#FFD700"
        plateBackground="rgba(25, 13, 34, 0.9)"
      />

      {/* Paired 3D Technology Structure */}
      <group ref={structureRef} position={[0, -0.58, 0]} scale={0.78}>
        {mode === 'sql' ? (
          <group>
            {[-0.55, 0, 0.55].map((yPos) => (
              <mesh key={yPos} position={[0, yPos, 0]}>
                <cylinderGeometry args={[0.85, 0.85, 0.3, 32]} />
                <meshStandardMaterial
                  color="#190D22"
                  emissive="#D000B5"
                  emissiveIntensity={0.55}
                  metalness={0.85}
                  roughness={0.22}
                />
              </mesh>
            ))}
          </group>
        ) : mode === 'vision' ? (
          <group>
            <mesh>
              <boxGeometry args={[1.55, 1.15, 1.05]} />
              <meshStandardMaterial color="#FFD700" wireframe />
            </mesh>
            <mesh scale={0.5}>
              <boxGeometry args={[1.1, 1.1, 1.1]} />
              <meshStandardMaterial color="#F000D0" emissive="#650078" emissiveIntensity={0.8} />
            </mesh>
          </group>
        ) : mode === 'analytics' ? (
          <group position={[0, -0.4, 0]}>
            {[
              { x: -0.65, h: 0.65, color: '#C77DFF' },
              { x: -0.22, h: 1.25, color: '#F000D0' },
              { x: 0.22, h: 0.9, color: '#FFD700' },
              { x: 0.65, h: 1.5, color: '#650078' },
            ].map((bar) => (
              <mesh key={bar.x} position={[bar.x, bar.h / 2, 0]}>
                <boxGeometry args={[0.28, bar.h, 0.28]} />
                <meshStandardMaterial color={bar.color} emissive={bar.color} emissiveIntensity={0.55} />
              </mesh>
            ))}
          </group>
        ) : mode === 'genai' ? (
          <group>
            <mesh>
              <dodecahedronGeometry args={[0.82, 0]} />
              <meshStandardMaterial color="#D000B5" emissive="#650078" emissiveIntensity={0.75} wireframe />
            </mesh>
            <mesh scale={0.45}>
              <icosahedronGeometry args={[1, 0]} />
              <meshStandardMaterial color="#FFD700" emissive="#A67C00" emissiveIntensity={0.9} />
            </mesh>
          </group>
        ) : mode === 'cloud' ? (
          <group>
            {[
              [-0.75, 0.35, 0],
              [0, 0.75, 0.2],
              [0.75, 0.25, -0.2],
              [0, -0.55, 0],
            ].map((pos, idx) => (
              <mesh key={idx} position={pos as [number, number, number]}>
                <icosahedronGeometry args={[0.28, 0]} />
                <meshStandardMaterial color="#C77DFF" emissive="#650078" emissiveIntensity={0.75} />
              </mesh>
            ))}
          </group>
        ) : mode === 'backend' ? (
          <group>
            {[
              [-0.4, 0.4, 0],
              [0.4, 0.4, 0],
              [-0.4, -0.4, 0],
              [0.4, -0.4, 0],
            ].map((pos, idx) => (
              <mesh key={idx} position={pos as [number, number, number]}>
                <boxGeometry args={[0.55, 0.55, 0.55]} />
                <meshStandardMaterial
                  color="#190D22"
                  emissive={idx % 2 === 0 ? '#D000B5' : '#FFD700'}
                  emissiveIntensity={0.6}
                />
              </mesh>
            ))}
          </group>
        ) : (
          <group>
            {[
              [-0.8, 0.5, 0],
              [-0.8, -0.5, 0],
              [0, 0.8, 0.2],
              [0, 0, -0.2],
              [0, -0.8, 0.2],
              [0.85, 0.4, 0],
              [0.85, -0.4, 0],
            ].map((pos, idx) => (
              <mesh key={idx} position={pos as [number, number, number]}>
                <sphereGeometry args={[0.18, 16, 16]} />
                <meshStandardMaterial
                  color={idx < 2 ? '#FFD700' : idx < 5 ? '#F000D0' : '#C77DFF'}
                  emissive={idx < 2 ? '#A67C00' : idx < 5 ? '#650078' : '#800080'}
                  emissiveIntensity={0.75}
                />
              </mesh>
            ))}
          </group>
        )}
      </group>
    </group>
  );
}

export function CertificationsGroup({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  const presenceRef = useSectionPresence(active, -2.1, 0.05);
  const sealRef = useRef<Group>(null);

  useFrame((_state, delta) => {
    if (!active || reducedMotion || !sealRef.current) return;
    sealRef.current.rotation.y += delta * 0.24;
  });

  return (
    <group ref={presenceRef}>
      <Float speed={reducedMotion ? 0 : 1.3} floatIntensity={reducedMotion ? 0 : 0.2}>
        <group ref={sealRef}>
          <mesh>
            <boxGeometry args={[1.65, 1.2, 0.08]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive="#0284c7"
              emissiveIntensity={0.45}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
          <mesh>
            <boxGeometry args={[1.7, 1.25, 0.09]} />
            <meshStandardMaterial color="#22d3ee" wireframe />
          </mesh>
          <mesh position={[0.45, -0.35, 0.1]}>
            <cylinderGeometry args={[0.24, 0.24, 0.08, 24]} />
            <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.16} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

export function ContactRelayGroup({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  const presenceRef = useSectionPresence(active, -2.1, 0);
  const relayRef = useRef<Group>(null);

  useFrame((_state, delta) => {
    if (!active || reducedMotion || !relayRef.current) return;
    relayRef.current.rotation.z += delta * 0.2;
    relayRef.current.rotation.y += delta * 0.15;
  });

  return (
    <group ref={presenceRef}>
      <group ref={relayRef}>
        <mesh>
          <octahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.85} />
        </mesh>
        {[0.95, 1.4, 1.85].map((radius, idx) => (
          <mesh key={radius} rotation={[idx * 0.45, idx * 0.35, 0]}>
            <torusGeometry args={[radius, 0.014, 16, 72]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#F000D0' : '#FFD700'}
              emissive={idx % 2 === 0 ? '#D000B5' : '#A67C00'}
              emissiveIntensity={0.65}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
