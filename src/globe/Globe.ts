import * as THREE from 'three';

export class Globe {
  public mesh: THREE.Mesh;
  private rotationSpeed = 0.0005;

  constructor(radius: number = 5) {
    const geometry = new THREE.SphereGeometry(radius, 64, 64);

    // Procedural earth-like texture using canvas
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;

    // Ocean
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Continents - simple noise-like blobs
    ctx.fillStyle = '#334155';
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const r = 20 + Math.random() * 60;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.8,
      metalness: 0.1
    });

    this.mesh = new THREE.Mesh(geometry, material);
  }

  update(delta: number) {
    this.mesh.rotation.y += this.rotationSpeed * delta;
  }
}
