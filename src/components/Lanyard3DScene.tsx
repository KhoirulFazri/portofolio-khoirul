"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, type ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  type RapierRigidBody,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import type { Lang } from "@/data/portfolio";
import {
  createCardBackTexture,
  createCardFrontTexture,
  createLanyardStrapTexture,
  type LanyardTheme,
  shortestAngleDelta,
} from "./lanyardTextures";

interface Lanyard3DSceneProps {
  theme: LanyardTheme;
  lang: Lang;
  photoSrc: string;
  flipped: boolean;
  onToggleFlip: () => void;
}

type LerpedRigidBody = RapierRigidBody & {
  lerped?: THREE.Vector3;
};

function createRoundedCardFaceGeometry(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);

  const geo = new THREE.ShapeGeometry(shape, 18);
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (uv.getX(i) + width / 2) / width, (uv.getY(i) + height / 2) / height);
  }
  uv.needsUpdate = true;
  return geo;
}

function LanyardBand({
  theme,
  lang,
  photoSrc,
  flipped,
  onToggleFlip,
}: Lanyard3DSceneProps) {
  const { gl, size } = useThree();

  const fixed = useRef<RapierRigidBody>(null!);
  const j1 = useRef<LerpedRigidBody>(null!);
  const j2 = useRef<LerpedRigidBody>(null!);
  const j3 = useRef<LerpedRigidBody>(null!);
  const card = useRef<RapierRigidBody>(null!);

  const [dragOffset, setDragOffset] = useState<THREE.Vector3 | null>(null);
  const [hovered, setHovered] = useState(false);
  const [loadedPhoto, setLoadedPhoto] = useState<HTMLImageElement | null>(null);

  const flippedRef = useRef(flipped);
  const prevFlippedRef = useRef(flipped);
  const pointerDownRef = useRef<{ time: number; x: number; y: number } | null>(null);
  const lastDragPosRef = useRef<THREE.Vector3>(new THREE.Vector3());
  const dragVelocityRef = useRef<THREE.Vector3>(new THREE.Vector3());

  // Reusable math temporaries to keep useFrame zero-allocation
  const vec = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const quat = useMemo(() => new THREE.Quaternion(), []);
  const euler = useMemo(() => new THREE.Euler(0, 0, 0, "YXZ"), []);

  // Preload profile portrait once for instant theme/language canvas redraws
  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (active) setLoadedPhoto(img);
    };
    img.src = photoSrc;
    return () => {
      active = false;
    };
  }, [photoSrc]);

  // Apply physical spin impulse whenever flipped state changes
  useEffect(() => {
    flippedRef.current = flipped;
    if (prevFlippedRef.current !== flipped && card.current) {
      prevFlippedRef.current = flipped;
      card.current.wakeUp();
      const ang = card.current.angvel();
      const spinKick = flipped ? 6.2 : -6.2;
      card.current.setAngvel({ x: ang.x, y: ang.y + spinKick, z: ang.z }, true);
    }
  }, [flipped]);

  // Cursor feedback on hover / grab
  useEffect(() => {
    if (!hovered && !dragOffset) return;
    const prevCursor = document.body.style.cursor;
    document.body.style.cursor = dragOffset ? "grabbing" : "grab";
    return () => {
      document.body.style.cursor = prevCursor || "auto";
    };
  }, [hovered, dragOffset]);

  // Physics joints: 3 rope segments (0.34 each = 1.02 total) + 1 spherical swivel joint
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.34]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.34]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.34]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.44, 0]]);

  // Smooth Catmull-Rom spline for the woven lanyard strap
  const curve = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.02, 0),
      new THREE.Vector3(0, 1.36, 0),
      new THREE.Vector3(0, 1.7, 0),
      new THREE.Vector3(0, 2.04, 0),
    ]);
    c.curveType = "chordal";
    return c;
  }, []);

  const strapTexture = useMemo(() => createLanyardStrapTexture(), []);
  const frontTexture = useMemo(
    () => createCardFrontTexture(theme, lang, photoSrc, loadedPhoto),
    [theme, lang, photoSrc, loadedPhoto]
  );
  const backTexture = useMemo(
    () => createCardBackTexture(theme, lang),
    [theme, lang]
  );
  const cardFaceGeometry = useMemo(
    () => createRoundedCardFaceGeometry(1.75, 2.37, 0.074),
    []
  );

  const bandGeometry = useMemo(() => {
    const geo = new MeshLineGeometry();
    geo.setPoints(curve.getPoints(32));
    return geo;
  }, [curve]);

  const bandMaterial = useMemo(
    () =>
      new MeshLineMaterial({
        color: "#ffffff",
        resolution: new THREE.Vector2(Math.max(size.width, 1), Math.max(size.height, 1)),
        useMap: 1,
        map: strapTexture,
        repeat: new THREE.Vector2(-1.1, 1),
        lineWidth: 1.08,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [strapTexture]
  );

  useEffect(() => {
    const maxAniso = gl.capabilities.getMaxAnisotropy();
    strapTexture.anisotropy = maxAniso;
    frontTexture.anisotropy = maxAniso;
    backTexture.anisotropy = maxAniso;
  }, [gl, strapTexture, frontTexture, backTexture]);

  useEffect(() => {
    bandMaterial.resolution.set(Math.max(size.width, 1), Math.max(size.height, 1));
  }, [bandMaterial, size.width, size.height]);

  useEffect(() => {
    return () => {
      strapTexture.dispose();
      bandGeometry.dispose();
      bandMaterial.dispose();
      cardFaceGeometry.dispose();
    };
  }, [strapTexture, bandGeometry, bandMaterial, cardFaceGeometry]);

  useEffect(() => {
    return () => {
      frontTexture.dispose();
    };
  }, [frontTexture]);

  useEffect(() => {
    return () => {
      backTexture.dispose();
    };
  }, [backTexture]);

  const handlePointerDown = useCallback(
    (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      const targetEl = e.target as Element & {
        setPointerCapture?: (pointerId: number) => void;
      };
      targetEl.setPointerCapture?.(e.pointerId);

      if (!card.current) return;
      const currentPos = card.current.translation();
      const offset = new THREE.Vector3()
        .copy(e.point)
        .sub(vec.set(currentPos.x, currentPos.y, currentPos.z));

      lastDragPosRef.current.set(currentPos.x, currentPos.y, currentPos.z);
      dragVelocityRef.current.set(0, 0, 0);
      pointerDownRef.current = {
        time: performance.now(),
        x: e.clientX,
        y: e.clientY,
      };
      setDragOffset(offset);
    },
    [vec]
  );

  const handlePointerUp = useCallback(
    (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      const targetEl = e.target as Element & {
        releasePointerCapture?: (pointerId: number) => void;
      };
      targetEl.releasePointerCapture?.(e.pointerId);

      const down = pointerDownRef.current;
      pointerDownRef.current = null;

      const wasQuickClick =
        down !== null &&
        performance.now() - down.time < 240 &&
        Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8;

      setDragOffset(null);

      if (wasQuickClick) {
        onToggleFlip();
        return;
      }

      // Carry clamped pointer flick momentum into dynamic pendulum release
      if (card.current) {
        const vx = THREE.MathUtils.clamp(dragVelocityRef.current.x, -7.5, 7.5);
        const vy = THREE.MathUtils.clamp(dragVelocityRef.current.y, -7.5, 7.5);
        card.current.wakeUp();
        card.current.setLinvel({ x: vx, y: vy, z: 0 }, true);
      }
    },
    [onToggleFlip]
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (dragOffset && card.current) {
      // Intersect pointer ray cleanly with the z = 0 plane
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      const rayT = -state.camera.position.z / (dir.z || -1);
      vec.copy(state.camera.position).addScaledVector(dir, rayT);

      // Clamp within frustum so bottom edge (-1.26 below card center) stays cleanly inside [-2.0, +2.0]
      const nextX = THREE.MathUtils.clamp(vec.x - dragOffset.x, -1.25, 1.25);
      const nextY = THREE.MathUtils.clamp(vec.y - dragOffset.y, -0.68, 0.9);
      const nextZ = 0.12;

      if (dt > 0.0001) {
        dragVelocityRef.current.set(
          (nextX - lastDragPosRef.current.x) / dt,
          (nextY - lastDragPosRef.current.y) / dt,
          0
        );
      }
      lastDragPosRef.current.set(nextX, nextY, nextZ);

      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current.setNextKinematicTranslation({ x: nextX, y: nextY, z: nextZ });
    }

    if (fixed.current && j1.current && j2.current && j3.current && card.current) {
      // Interpolate intermediate rope joints to eliminate physics step jitter
      for (const ref of [j1, j2]) {
        const body = ref.current;
        if (!body.lerped) {
          body.lerped = new THREE.Vector3().copy(body.translation());
        }
        const dist = body.lerped.distanceTo(body.translation());
        const clampedDist = Math.max(0.1, Math.min(1, dist));
        body.lerped.lerp(body.translation(), dt * (10 + clampedDist * 40));
      }

      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.lerped!);
      curve.points[2].copy(j1.current.lerped!);
      curve.points[3].copy(fixed.current.translation());
      bandGeometry.setPoints(curve.getPoints(32));

      // Gently guide yaw toward either front (0) or back (PI) without killing natural 3D swing
      const rot = card.current.rotation();
      const ang = card.current.angvel();
      quat.set(rot.x, rot.y, rot.z, rot.w);
      euler.setFromQuaternion(quat, "YXZ");

      const targetYaw = flippedRef.current ? Math.PI : 0;
      const yawError = shortestAngleDelta(euler.y, targetYaw);
      card.current.setAngvel(
        {
          x: ang.x,
          y: ang.y + yawError * 4.2 * dt - ang.y * 0.08,
          z: ang.z,
        },
        false
      );
    }
  });

  const isDark = theme === "dark";
  const acrylicColor = isDark ? "#232329" : "#dfe2e8";
  const clipMetalColor = isDark ? "#d4d4d8" : "#52525b";

  return (
    <>
      <group position={[0, 0, 0]}>
        {/* Top Off-Screen Anchor (Above y = +2.00 frustum edge so strap descends cleanly from top) */}
        <RigidBody ref={fixed} type="fixed" colliders={false} position={[0, 2.04, 0]} />

        {/* Rope Segment Joints: 1:1 mass-matched (density=55 on r=0.12 => ~0.40kg vs card ~0.38kg) so Rapier rope never stretches */}
        <RigidBody
          ref={j1}
          position={[0.16, 1.96, 0]}
          colliders={false}
          angularDamping={3.2}
          linearDamping={3.2}
        >
          <BallCollider args={[0.12]} density={55} collisionGroups={0} />
        </RigidBody>

        <RigidBody
          ref={j2}
          position={[0.32, 1.88, 0]}
          colliders={false}
          angularDamping={3.2}
          linearDamping={3.2}
        >
          <BallCollider args={[0.12]} density={55} collisionGroups={0} />
        </RigidBody>

        <RigidBody
          ref={j3}
          position={[0.48, 1.8, 0]}
          colliders={false}
          angularDamping={3.2}
          linearDamping={3.2}
        >
          <BallCollider args={[0.12]} density={55} collisionGroups={0} />
        </RigidBody>

        {/* Monochrome Acrylic Glass ID Badge + Metal Swivel Clip */}
        <RigidBody
          ref={card}
          position={[0.65, 1.56, 0.04]}
          colliders={false}
          angularDamping={2.7}
          linearDamping={2.4}
          type={dragOffset ? "kinematicPosition" : "dynamic"}
        >
          <CuboidCollider args={[0.94, 1.26, 0.04]} density={1} collisionGroups={0} />

          <group
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
            {/* Outer Frosted Monochrome Acrylic Frame */}
            <RoundedBox args={[1.88, 2.52, 0.046]} radius={0.098} smoothness={4}>
              <meshPhysicalMaterial
                color={acrylicColor}
                roughness={0.18}
                metalness={0.2}
                clearcoat={1}
                clearcoatRoughness={0.08}
                envMapIntensity={1.25}
              />
            </RoundedBox>

            {/* Top Reinforced Lanyard Hanger Tab */}
            <RoundedBox
              args={[0.56, 0.21, 0.046]}
              radius={0.046}
              smoothness={4}
              position={[0, 1.27, 0]}
            >
              <meshPhysicalMaterial
                color={acrylicColor}
                roughness={0.18}
                metalness={0.2}
                clearcoat={1}
                clearcoatRoughness={0.08}
              />
            </RoundedBox>

            {/* Front Glazed ID Pass Face (Controlled specular reflection so text stays high-contrast & razor-sharp) */}
            <mesh geometry={cardFaceGeometry} position={[0, -0.005, 0.0245]}>
              <meshPhysicalMaterial
                map={frontTexture}
                clearcoat={0.65}
                clearcoatRoughness={0.18}
                roughness={0.3}
                metalness={0.02}
                envMapIntensity={0.48}
              />
            </mesh>

            {/* Back Glazed Credential Dossier Face */}
            <mesh
              geometry={cardFaceGeometry}
              position={[0, -0.005, -0.0245]}
              rotation={[0, Math.PI, 0]}
            >
              <meshPhysicalMaterial
                map={backTexture}
                clearcoat={0.65}
                clearcoatRoughness={0.18}
                roughness={0.3}
                metalness={0.02}
                envMapIntensity={0.48}
              />
            </mesh>

            {/* Brushed Metal Clamp Jaw */}
            <RoundedBox
              args={[0.28, 0.165, 0.078]}
              radius={0.024}
              smoothness={3}
              position={[0, 1.28, 0]}
            >
              <meshStandardMaterial
                color={clipMetalColor}
                metalness={0.9}
                roughness={0.2}
              />
            </RoundedBox>

            {/* Clamp Center Rivet */}
            <mesh position={[0, 1.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.025, 0.025, 0.086, 16]} />
              <meshStandardMaterial color="#18181b" metalness={0.85} roughness={0.28} />
            </mesh>

            {/* Swivel Barrel Collar */}
            <mesh position={[0, 1.37, 0]}>
              <cylinderGeometry args={[0.044, 0.052, 0.078, 20]} />
              <meshStandardMaterial color="#e4e4e7" metalness={0.94} roughness={0.15} />
            </mesh>

            {/* Top Metal D-Ring Loop (Meets j3 at y = 1.44) */}
            <mesh position={[0, 1.44, 0]}>
              <torusGeometry args={[0.088, 0.018, 14, 28]} />
              <meshStandardMaterial color="#e4e4e7" metalness={0.94} roughness={0.15} />
            </mesh>
          </group>
        </RigidBody>
      </group>

      {/* Dynamic Woven Lanyard Strap (frustumCulled disabled so swings never clip) */}
      <mesh frustumCulled={false}>
        <primitive object={bandGeometry} attach="geometry" />
        <primitive object={bandMaterial} attach="material" />
      </mesh>
    </>
  );
}

export default function Lanyard3DScene(props: Lanyard3DSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9.4], fov: 24 }}
      dpr={[1.5, 2.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%", touchAction: "pan-y" }}
    >
      <ambientLight intensity={props.theme === "dark" ? 1.25 : 1.5} />
      <directionalLight position={[4, 6, 6]} intensity={1.15} />

      <Physics key="lanyard-physics-v6" gravity={[0, -28, 0]} timeStep={1 / 60}>
        <LanyardBand {...props} />
      </Physics>

      {/* Offline GPU Studio Softbox Reflections (Zero external HDR CDN requests) */}
      <Environment resolution={256}>
        <Lightformer
          intensity={2.4}
          color="white"
          position={[0, -1, 5]}
          rotation={[0, 0, Math.PI / 3]}
          scale={[100, 0.12, 1]}
        />
        <Lightformer
          intensity={3.2}
          color="white"
          position={[-2, 1, 2]}
          rotation={[0, 0, Math.PI / 4]}
          scale={[100, 0.14, 1]}
        />
        <Lightformer
          intensity={2.2}
          color="white"
          position={[3, 3, -2]}
          rotation={[0, Math.PI / 4, Math.PI / 3]}
          scale={[100, 0.25, 1]}
        />
        <Lightformer
          intensity={4.5}
          color="white"
          position={[-6, 4, 4]}
          rotation={[0, Math.PI / 3, Math.PI / 3]}
          scale={[60, 1.5, 1]}
        />
      </Environment>
    </Canvas>
  );
}
