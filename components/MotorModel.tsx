"use client";

import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type GroupProps = React.ComponentProps<"group">;

export default function MotorModel(props: GroupProps) {
  const group = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/assets/landing_page_motor.glb");

  // Create a separate object hierarchy for each rendered instance.
  const instance = useMemo(() => scene.clone(true), [scene]);

  // Simple rotation animation
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.getElapsedTime() * 0.25;
    }
  });

  return (
    <group ref={group} {...props}>
      <primitive object={instance} />
    </group>
  );
}

useGLTF.preload("/assets/landing_page_motor.glb");
