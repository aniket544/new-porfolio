import { Suspense } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, extend, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, useGLTF, useTexture } from '@react-three/drei';
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import * as THREE from 'three';
import cardGLB from './card.glb';
import lanyardTexture from './lanyard.png';

extend({ MeshLineGeometry, MeshLineMaterial });

const EMPTY_TEXTURE =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M9QDwADhgGJ9awAAAABJRU5ErkJggg==';
const FRONT_UV_RECT = { x: 0, y: 0, width: 0.5, height: 0.755 };
const BACK_UV_RECT = { x: 0.5, y: 0, width: 0.5, height: 0.757 };

useGLTF.preload(cardGLB);
useTexture.preload(lanyardTexture);

export default function Lanyard({
  position = [0, 0, 16],
  gravity = [0, -40, 0],
  fov = 24,
  transparent = true,
  frontImage = null,
  backImage = null,
  imageFit = 'cover',
  bandImage = null,
  bandWidth = 0.8,
}) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768,
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative flex h-[280px] w-full touch-none items-center justify-center overflow-hidden sm:h-[360px] lg:h-[600px]">
      <Canvas
        camera={{ position, fov }}
        dpr={[1, isMobile ? 1.5 : 2]}
        gl={{ alpha: transparent, antialias: true }}
        style={{ touchAction: 'none' }}
        onCreated={({ gl }) =>
          gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1)
        }
      >
        <ambientLight intensity={Math.PI * 0.4} />
        <Suspense
          fallback={
            <Suspense fallback={<CardColorFallback />}>
              <CardImageFallback image={frontImage} />
            </Suspense>
          }
        >
          <Physics gravity={gravity} timeStep={isMobile ? 1 / 30 : 1 / 60}>
            <Band
              isMobile={isMobile}
              frontImage={frontImage}
              backImage={backImage}
              imageFit={imageFit}
              bandImage={bandImage}
              bandWidth={bandWidth}
            />
          </Physics>
        </Suspense>
        <Environment blur={0.85}>
          <Lightformer
            intensity={1.5}
            color="#ffffff"
            position={[0, -1, 5]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={2}
            color="#888888"
            position={[-1, -1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={2}
            color="#ffffff"
            position={[1, 1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={5}
            color="#444444"
            position={[-10, 0, 14]}
            rotation={[0, Math.PI / 2, Math.PI / 3]}
            scale={[100, 10, 1]}
          />
        </Environment>
      </Canvas>
    </div>
  );
}

function CardImageFallback({ image }) {
  const texture = useTexture(image || EMPTY_TEXTURE);

  return (
    <group position={[0, 4, 0]}>
      <mesh position={[2, 0, 0]}>
        <planeGeometry args={[1.6, 2.25]} />
        <meshBasicMaterial map={texture} />
      </mesh>
    </group>
  );
}

function CardColorFallback() {
  return (
    <group position={[0, 4, 0]}>
      <mesh position={[2, 0, 0]}>
        <planeGeometry args={[1.6, 2.25]} />
        <meshBasicMaterial color="#292929" />
      </mesh>
    </group>
  );
}

function Band({
  maxSpeed = 50,
  minSpeed = 0,
  isMobile = false,
  frontImage = null,
  backImage = null,
  imageFit = 'cover',
  bandImage = null,
  bandWidth = 1,
}) {
  const band = useRef();
  const fixed = useRef();
  const joint1 = useRef();
  const joint2 = useRef();
  const joint3 = useRef();
  const card = useRef();
  const vector = useRef(new THREE.Vector3());
  const angularVelocity = useRef(new THREE.Vector3());
  const rotation = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());
  const segmentProps = {
    type: 'dynamic',
    canSleep: true,
    colliders: false,
    angularDamping: 4,
    linearDamping: 4,
  };

  const { nodes, materials } = useGLTF(cardGLB);
  const bandMap = useTexture(bandImage || lanyardTexture);
  const frontTexture = useTexture(frontImage || EMPTY_TEXTURE);
  const backTexture = useTexture(backImage || EMPTY_TEXTURE);
  const cardMap = useMemo(() => {
    const baseMap = materials.base.map;
    if (!frontImage && !backImage) return baseMap;

    const { image: baseImage } = baseMap;
    const canvas = document.createElement('canvas');
    canvas.width = baseImage.width;
    canvas.height = baseImage.height;
    const context = canvas.getContext('2d');
    if (!context) return baseMap;
    context.drawImage(baseImage, 0, 0);

    const drawFitted = (image, rect) => {
      const x = rect.x * canvas.width;
      const y = rect.y * canvas.height;
      const width = rect.width * canvas.width;
      const height = rect.height * canvas.height;
      const scaleFn = imageFit === 'contain' ? Math.min : Math.max;
      const scale = scaleFn(width / image.width, height / image.height);
      const drawnWidth = image.width * scale;
      const drawnHeight = image.height * scale;
      context.save();
      context.beginPath();
      context.rect(x, y, width, height);
      context.clip();
      context.drawImage(
        image,
        x + (width - drawnWidth) / 2,
        y + (height - drawnHeight) / 2,
        drawnWidth,
        drawnHeight,
      );
      context.restore();
    };

    if (frontImage && frontTexture.image) {
      drawFitted(frontTexture.image, FRONT_UV_RECT);
    }
    if (backImage && backTexture.image) {
      drawFitted(backTexture.image, BACK_UV_RECT);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.flipY = baseMap.flipY;
    texture.anisotropy = 16;
    texture.needsUpdate = true;
    return texture;
  }, [backImage, backTexture, frontImage, frontTexture, imageFit, materials.base.map]);

  const [curve] = useState(() => {
    const path = new THREE.CatmullRomCurve3([
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
    ]);
    path.curveType = 'chordal';
    return path;
  });
  const [dragged, setDragged] = useState(false);
  const [hovered, setHovered] = useState(false);

  useRopeJoint(fixed, joint1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(joint1, joint2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(joint2, joint3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(joint3, card, [[0, 0, 0], [0, 1.5, 0]]);

  useEffect(() => {
    if (!hovered) return undefined;
    document.body.style.cursor = dragged ? 'grabbing' : 'grab';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [dragged, hovered]);

  useFrame((state, delta) => {
    if (dragged) {
      vector.current
        .set(state.pointer.x, state.pointer.y, 0.5)
        .unproject(state.camera);
      direction.current
        .copy(vector.current)
        .sub(state.camera.position)
        .normalize();
      vector.current.add(
        direction.current.multiplyScalar(state.camera.position.length()),
      );
      [card, joint1, joint2, joint3, fixed].forEach((ref) =>
        ref.current?.wakeUp(),
      );
      card.current?.setNextKinematicTranslation({
        x: vector.current.x - dragged.x,
        y: vector.current.y - dragged.y,
        z: vector.current.z - dragged.z,
      });
    }

    if (!fixed.current || !band.current) return;

    [joint1, joint2].forEach((ref) => {
      if (!ref.current.lerped) {
        ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
      }
      const distance = Math.max(
        0.1,
        Math.min(
          1,
          ref.current.lerped.distanceTo(ref.current.translation()),
        ),
      );
      ref.current.lerped.lerp(
        ref.current.translation(),
        delta * (minSpeed + distance * (maxSpeed - minSpeed)),
      );
    });

    curve.points[0].copy(joint3.current.translation());
    curve.points[1].copy(joint2.current.lerped);
    curve.points[2].copy(joint1.current.lerped);
    curve.points[3].copy(fixed.current.translation());
    band.current.geometry.setPoints(curve.getPoints(isMobile ? 16 : 32));

    angularVelocity.current.copy(card.current.angvel());
    rotation.current.copy(card.current.rotation());
    card.current.setAngvel({
      x: angularVelocity.current.x,
      y: angularVelocity.current.y - rotation.current.y * 0.25,
      z: angularVelocity.current.z,
    });
  });

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={joint1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={joint2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={joint3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[2, 0, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            scale={2.25}
            position={[0, -1.2, -0.05]}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerUp={(event) => {
              event.stopPropagation();
              event.target.releasePointerCapture(event.pointerId);
              setDragged(false);
            }}
            onPointerCancel={() => setDragged(false)}
            onPointerDown={(event) => {
              event.stopPropagation();
              event.target.setPointerCapture(event.pointerId);
              setDragged(
                new THREE.Vector3()
                  .copy(event.point)
                  .sub(vector.current.copy(card.current.translation())),
              );
            }}
          >
            <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial
                map={cardMap}
                map-anisotropy={16}
                clearcoat={isMobile ? 0 : 0.8}
                clearcoatRoughness={0.1}
                roughness={0.6}
                metalness={0.2}
                color="#ffffff"
              />
            </mesh>
            <mesh
              geometry={nodes.clip.geometry}
              material={materials.metal}
              material-roughness={0.5}
              material-color="#3f3f46"
            />
            <mesh
              geometry={nodes.clamp.geometry}
              material={materials.metal}
              material-color="#27272a"
            />
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color="#3f3f46"
          depthTest={false}
          resolution={isMobile ? [1000, 2000] : [1000, 1000]}
          useMap
          map={bandMap}
          repeat={[-4, 1]}
          lineWidth={bandWidth}
        />
      </mesh>
    </>
  );
}