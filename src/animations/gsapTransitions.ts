import gsap from 'gsap';
import type * as THREE from 'three';

export function animateCameraEntry(
  camera: THREE.Camera,
  targetPos: [number, number, number],
  startOffset: [number, number, number] = [0, 4, 12],
  reducedMotion = false
) {
  if (reducedMotion) {
    camera.position.set(...targetPos);
    camera.lookAt(0, 0.4, 0);
    return;
  }

  camera.position.set(
    targetPos[0] + startOffset[0],
    targetPos[1] + startOffset[1],
    targetPos[2] + startOffset[2]
  );

  return gsap.to(camera.position, {
    x: targetPos[0],
    y: targetPos[1],
    z: targetPos[2],
    duration: 1.6,
    ease: 'power3.out',
    onUpdate: () => {
      camera.lookAt(0, 0.4, 0);
    },
  });
}

export function animateCharacterEntry(
  group: THREE.Object3D | null,
  targetY = 0,
  reducedMotion = false
) {
  if (!group) return;
  if (reducedMotion) {
    group.position.y = targetY;
    group.scale.set(1, 1, 1);
    return;
  }

  group.position.y = targetY - 2.5;
  group.scale.set(0.1, 0.1, 0.1);

  const tl = gsap.timeline();
  tl.to(group.position, {
    y: targetY,
    duration: 1.1,
    ease: 'back.out(1.6)',
  }).to(
    group.scale,
    {
      x: 1,
      y: 1,
      z: 1,
      duration: 0.9,
      ease: 'elastic.out(1, 0.65)',
    },
    0
  );
  return tl;
}

export function animateElementReveal(element: HTMLElement | null, reducedMotion = false) {
  if (!element || reducedMotion) return;
  return gsap.fromTo(
    element,
    { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }
  );
}
