import { Sparkles } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { type MutableRefObject, useMemo, useRef } from 'react';
import { Color, type PointLight } from 'three';
import type { PortfolioSectionId } from '@/types/portfolio';
import {
  CertificationsGroup,
  ContactRelayGroup,
  ExperienceGroup,
  HeroCoreGroup,
  SkillsGroup,
} from './scenes/SectionSceneGroups';
import type { UniverseVisualState } from './types';

interface UniverseSceneProps {
  scrollProgressRef: MutableRefObject<number>;
  visualState: UniverseVisualState;
  activeSkillLogoUrl?: string;
  isLowPower: boolean;
  reducedMotion: boolean;
}

const SECTION_LIGHTS: Record<PortfolioSectionId, { primary: string; secondary: string }> = {
  identity: { primary: '#F000D0', secondary: '#FFD700' },
  about: { primary: '#C77DFF', secondary: '#D000B5' },
  education: { primary: '#FFD700', secondary: '#650078' },
  experience: { primary: '#D000B5', secondary: '#FFD700' },
  skills: { primary: '#F000D0', secondary: '#FFD700' },
  interests: { primary: '#C77DFF', secondary: '#FF4DE1' },
  projects: { primary: '#D000B5', secondary: '#C77DFF' },
  achievements: { primary: '#FFD700', secondary: '#D000B5' },
  certifications: { primary: '#C77DFF', secondary: '#FFD700' },
  research: { primary: '#FF4DE1', secondary: '#650078' },
  contact: { primary: '#F000D0', secondary: '#FFD700' },
};

export function UniverseScene({
  visualState,
  activeSkillLogoUrl,
  isLowPower,
  reducedMotion,
}: UniverseSceneProps) {
  const primaryLightRef = useRef<PointLight>(null);
  const secondaryLightRef = useRef<PointLight>(null);
  const targetPrimary = useMemo(() => new Color('#F000D0'), []);
  const targetSecondary = useMemo(() => new Color('#FFD700'), []);

  useFrame((_state, delta) => {
    const palette = SECTION_LIGHTS[visualState.activeSection] ?? SECTION_LIGHTS.identity;
    const damp = Math.min(1, delta * 3);

    targetPrimary.set(palette.primary);
    targetSecondary.set(palette.secondary);

    if (primaryLightRef.current) {
      primaryLightRef.current.color.lerp(targetPrimary, damp);
    }
    if (secondaryLightRef.current) {
      secondaryLightRef.current.color.lerp(targetSecondary, damp);
    }
  });

  const isHeroActive = visualState.activeSection === 'identity';
  const isAboutActive = visualState.activeSection === 'about';
  const isEducationActive = visualState.activeSection === 'education';
  const isProjectsActive = visualState.activeSection === 'projects';
  const sparkleCount = isHeroActive
    ? isLowPower
      ? 5
      : 8
    : isLowPower
      ? 14
      : 28;

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight ref={primaryLightRef} position={[4.5, 4, 5]} intensity={28} color="#F000D0" />
      <pointLight ref={secondaryLightRef} position={[-4.5, -3.5, 3]} intensity={20} color="#FFD700" />
      <directionalLight position={[0, 6, 3]} intensity={1.35} color="#FFF8FF" />

      {/* Section-Specific 3D Environments inside One Shared Canvas */}
      <HeroCoreGroup
        active={visualState.activeSection === 'identity'}
        reducedMotion={reducedMotion}
      />
      <ExperienceGroup
        active={visualState.activeSection === 'experience'}
        company={visualState.activeCompany}
        reducedMotion={reducedMotion}
      />
      <SkillsGroup
        active={visualState.activeSection === 'skills'}
        category={visualState.activeSkillCategory}
        skillId={visualState.activeSkillId}
        skillLogoUrl={activeSkillLogoUrl}
        reducedMotion={reducedMotion}
      />
      <CertificationsGroup
        active={visualState.activeSection === 'certifications'}
        reducedMotion={reducedMotion}
      />
      <ContactRelayGroup
        active={visualState.activeSection === 'contact'}
        reducedMotion={reducedMotion}
      />

      {/* Restrained crisp pinpoint stars (omitted on About/Profile, Education, and Projects for clean clarity) */}
      {!isAboutActive && !isEducationActive && !isProjectsActive ? (
        <Sparkles
          count={sparkleCount}
          scale={[12, 7, 5]}
          size={isHeroActive ? 1.15 : 1.4}
          speed={reducedMotion ? 0 : isHeroActive ? 0.08 : 0.16}
          opacity={isHeroActive ? 0.22 : 0.34}
          color="#FFD700"
        />
      ) : null}
    </>
  );
}
