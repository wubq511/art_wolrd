import * as THREE from 'three';
import gsap from 'gsap';

export class CameraController {
  private camera: THREE.PerspectiveCamera;
  private isAnimating = false;

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
  }

  private latLngToVector3(
    lat: number,
    lng: number,
    radius: number
  ): THREE.Vector3 {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);

    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);

    return new THREE.Vector3(x, y, z);
  }

  flyTo(lat: number, lng: number, duration = 1.2) {
    if (this.isAnimating) return;

    const offset = 2.5;
    const target = this.latLngToVector3(lat, lng, 5 + offset);

    this.isAnimating = true;

    gsap.to(this.camera.position, {
      x: target.x,
      y: target.y,
      z: target.z,
      duration,
      ease: 'power2.inOut',
      onUpdate: () => {
        this.camera.lookAt(0, 0, 0);
      },
      onComplete: () => {
        this.isAnimating = false;
      }
    });
  }

  getCamera(): THREE.PerspectiveCamera {
    return this.camera;
  }
}
