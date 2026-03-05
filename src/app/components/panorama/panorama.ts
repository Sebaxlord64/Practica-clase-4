import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

@Component({
  selector: 'app-panorama',
  standalone: true,
  templateUrl: './panorama.html',
  styleUrls: ['./panorama.scss']
})
export class Panorama implements OnInit {

  @ViewChild('canvasContainer', { static: true })
  container!: ElementRef;

  ngOnInit(): void {

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      1,
      1100
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);

    this.container.nativeElement.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;

    const geometry = new THREE.SphereGeometry(500, 60, 40);
    geometry.scale(-1, 1, 1);

    const loader = new THREE.TextureLoader();

    loader.load('360/kris-guico-rsB-he-ye7w-unsplash.jpg', (texture) => {

      const material = new THREE.MeshBasicMaterial({
        map: texture
      });

      const mesh = new THREE.Mesh(geometry, material);

      scene.add(mesh);

    });

    camera.position.set(0,0,0.1);

    const animate = () => {

      requestAnimationFrame(animate);

      controls.update();

      renderer.render(scene, camera);

    };

    animate();

  }
}