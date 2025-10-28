import * as THREE from './node_modules/three/build/three.module.js';

// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById('bg-canvas'),
    alpha: true,
    antialias: true
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(30);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xd4a574, 2);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

const pointLight2 = new THREE.PointLight(0xf4e4d7, 1);
pointLight2.position.set(-5, -5, 5);
scene.add(pointLight2);

// Create floating geometric shapes (representing elegant dining elements)
const shapes = [];

// Create torus (plate-like shapes)
function createTorus() {
    const geometry = new THREE.TorusGeometry(1, 0.3, 16, 100);
    const material = new THREE.MeshStandardMaterial({
        color: 0xd4a574,
        metalness: 0.7,
        roughness: 0.2,
        transparent: true,
        opacity: 0.6
    });
    const torus = new THREE.Mesh(geometry, material);
    
    torus.position.x = (Math.random() - 0.5) * 50;
    torus.position.y = (Math.random() - 0.5) * 50;
    torus.position.z = (Math.random() - 0.5) * 50;
    
    torus.rotation.x = Math.random() * Math.PI;
    torus.rotation.y = Math.random() * Math.PI;
    
    scene.add(torus);
    shapes.push({
        mesh: torus,
        rotationSpeed: {
            x: (Math.random() - 0.5) * 0.01,
            y: (Math.random() - 0.5) * 0.01,
            z: (Math.random() - 0.5) * 0.01
        }
    });
}

// Create octahedrons (crystal-like shapes)
function createOctahedron() {
    const geometry = new THREE.OctahedronGeometry(1.5);
    const material = new THREE.MeshStandardMaterial({
        color: 0xf4e4d7,
        metalness: 0.8,
        roughness: 0.1,
        transparent: true,
        opacity: 0.4
    });
    const octahedron = new THREE.Mesh(geometry, material);
    
    octahedron.position.x = (Math.random() - 0.5) * 50;
    octahedron.position.y = (Math.random() - 0.5) * 50;
    octahedron.position.z = (Math.random() - 0.5) * 50;
    
    scene.add(octahedron);
    shapes.push({
        mesh: octahedron,
        rotationSpeed: {
            x: (Math.random() - 0.5) * 0.015,
            y: (Math.random() - 0.5) * 0.015,
            z: (Math.random() - 0.5) * 0.015
        }
    });
}

// Create spheres (elegant bubbles)
function createSphere() {
    const geometry = new THREE.SphereGeometry(0.8, 32, 32);
    const material = new THREE.MeshStandardMaterial({
        color: 0xd4a574,
        metalness: 0.5,
        roughness: 0.3,
        transparent: true,
        opacity: 0.5
    });
    const sphere = new THREE.Mesh(geometry, material);
    
    sphere.position.x = (Math.random() - 0.5) * 50;
    sphere.position.y = (Math.random() - 0.5) * 50;
    sphere.position.z = (Math.random() - 0.5) * 50;
    
    scene.add(sphere);
    shapes.push({
        mesh: sphere,
        rotationSpeed: {
            x: (Math.random() - 0.5) * 0.01,
            y: (Math.random() - 0.5) * 0.01,
            z: (Math.random() - 0.5) * 0.01
        }
    });
}

// Create particles (ambient sparkles)
function createParticles() {
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 200;
    const posArray = new Float32Array(particlesCount * 3);
    
    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 100;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.1,
        color: 0xd4a574,
        transparent: true,
        opacity: 0.8
    });
    
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    
    return particlesMesh;
}

// Generate shapes
for (let i = 0; i < 8; i++) {
    createTorus();
}

for (let i = 0; i < 6; i++) {
    createOctahedron();
}

for (let i = 0; i < 10; i++) {
    createSphere();
}

const particles = createParticles();

// Mouse movement effect
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
});

// Scroll animation
function moveCamera() {
    const t = document.body.getBoundingClientRect().top;
    camera.position.z = 30 + t * -0.01;
    camera.position.x = t * -0.0002;
    camera.rotation.y = t * -0.0002;
}

document.body.onscroll = moveCamera;

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    // Rotate all shapes
    shapes.forEach(shape => {
        shape.mesh.rotation.x += shape.rotationSpeed.x;
        shape.mesh.rotation.y += shape.rotationSpeed.y;
        shape.mesh.rotation.z += shape.rotationSpeed.z;
        
        // Gentle floating motion
        shape.mesh.position.y += Math.sin(Date.now() * 0.001 + shape.mesh.position.x) * 0.002;
    });
    
    // Rotate particles
    particles.rotation.y += 0.0005;
    particles.rotation.x += 0.0003;
    
    // Camera follows mouse slightly
    camera.position.x += (mouseX * 2 - camera.position.x) * 0.01;
    camera.position.y += (mouseY * 2 - camera.position.y) * 0.01;
    camera.lookAt(scene.position);
    
    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Start animation
animate();
