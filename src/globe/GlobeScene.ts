import * as THREE from 'three';
import { Globe } from './Globe';
import { Atmosphere } from './Atmosphere';
import { CameraController } from './CameraController';
import { PeriodMarker } from './PeriodMarker';
import type { PeriodNode } from '../types';

export class GlobeScene {
  public scene: THREE.Scene;
  public camera: THREE.PerspectiveCamera;
  public renderer: THREE.WebGLRenderer;
  private globe: Globe;
  private atmosphere: Atmosphere;
  private cameraController: CameraController;
  private markers: Map<string, PeriodMarker> = new Map();
  private rafId = 0;
  private lastTime = 0;
  private onMarkerClick?: (id: string) => void;

  constructor(
    container: HTMLElement,
    periods: PeriodNode[],
    onMarkerClick?: (id: string) => void
  ) {
    this.onMarkerClick = onMarkerClick;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 0, 14);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(this.renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    this.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 5, 7);
    this.scene.add(directionalLight);

    // Globe
    this.globe = new Globe();
    this.scene.add(this.globe.mesh);

    // Atmosphere
    this.atmosphere = new Atmosphere();
    this.scene.add(this.atmosphere.mesh);

    // Markers
    const colorMap: Record<string, string> = {
      egypt: '#f59e0b',
      greece: '#e2e8f0',
      renaissance: '#fbbf24',
      dutch: '#d97706',
      impressionism: '#8b5cf6',
      modernism: '#ef4444'
    };

    periods.forEach((period) => {
      const marker = new PeriodMarker(
        period.id,
        period.coordinates[0],
        period.coordinates[1],
        colorMap[period.id] || '#ffffff'
      );
      marker.mesh.userData = { periodId: period.id };
      this.markers.set(period.id, marker);
      this.scene.add(marker.mesh);
    });

    // Camera controller
    this.cameraController = new CameraController(this.camera);

    // Events
    this.renderer.domElement.addEventListener('click', this.handleClick);
    window.addEventListener('resize', this.handleResize);

    this.animate(0);
  }

  private handleClick = (event: MouseEvent) => {
    if (!this.onMarkerClick) return;

    const rect = this.renderer.domElement.getBoundingClientRect();
    const mouse = new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mouse, this.camera);

    const markerMeshes = Array.from(this.markers.values()).map((m) => m.mesh);
    const intersects = raycaster.intersectObjects(markerMeshes);

    if (intersects.length > 0) {
      const id = intersects[0].object.userData.periodId as string;
      this.onMarkerClick(id);
    }
  };

  private handleResize = () => {
    const container = this.renderer.domElement.parentElement;
    if (!container) return;

    this.camera.aspect = container.clientWidth / container.clientHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(container.clientWidth, container.clientHeight);
  };

  flyToPeriod(period: PeriodNode) {
    this.cameraController.flyTo(
      period.coordinates[0],
      period.coordinates[1]
    );

    this.markers.forEach((marker, id) => {
      marker.setActive(id === period.id);
    });
  }

  private animate = (time: number) => {
    this.rafId = requestAnimationFrame(this.animate);

    const delta = time - this.lastTime;
    this.lastTime = time;

    this.globe.update(delta);
    this.renderer.render(this.scene, this.camera);
  };

  destroy() {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    this.renderer.domElement.removeEventListener('click', this.handleClick);
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
