import * as THREE from 'three';

export class PeriodMarker {
  public mesh: THREE.Mesh;
  public id: string;

  constructor(id: string, lat: number, lng: number, color: string) {
    this.id = id;

    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);
    const radius = 5.05;

    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);

    const geometry = new THREE.SphereGeometry(0.12, 16, 16);
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.8
    });

    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.position.set(x, y, z);
  }

  setActive(active: boolean) {
    const material = this.mesh.material as THREE.MeshBasicMaterial;
    material.opacity = active ? 1 : 0.4;
    const scale = active ? 1.5 : 1;
    this.mesh.scale.set(scale, scale, scale);
  }
}
