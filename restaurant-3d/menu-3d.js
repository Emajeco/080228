import * as THREE from './node_modules/three/build/three.module.js';

// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById('menu-canvas'),
    alpha: true,
    antialias: true
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(25);
camera.position.y = 5;

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const spotLight = new THREE.SpotLight(0xd4a574, 1.5);
spotLight.position.set(10, 20, 10);
spotLight.castShadow = true;
scene.add(spotLight);

const pointLight1 = new THREE.PointLight(0xf4e4d7, 1);
pointLight1.position.set(-10, 10, 5);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0xd4a574, 0.8);
pointLight2.position.set(10, -10, -5);
scene.add(pointLight2);

// Create rotating centerpiece (elegant 3D structure)
function createCenterpiece() {
    const group = new THREE.Group();
    
    // Central ring
    const ringGeometry = new THREE.TorusGeometry(3, 0.2, 16, 100);
    const ringMaterial = new THREE.MeshStandardMaterial({
        color: 0xd4a574,
        metalness: 0.8,
        roughness: 0.2,
        emissive: 0xd4a574,
        emissiveIntensity: 0.2
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    group.add(ring);
    
    // Orbiting spheres (like plates)
    for (let i = 0; i < 6; i++) {
        const sphereGeometry = new THREE.SphereGeometry(0.4, 32, 32);
        const sphereMaterial = new THREE.MeshStandardMaterial({
            color: 0xf4e4d7,
            metalness: 0.6,
            roughness: 0.3,
            transparent: true,
            opacity: 0.8
        });
        const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        
        const angle = (i / 6) * Math.PI * 2;
        sphere.position.x = Math.cos(angle) * 3;
        sphere.position.z = Math.sin(angle) * 3;
        
        group.add(sphere);
    }
    
    // Inner crystal
    const crystalGeometry = new THREE.OctahedronGeometry(1.5);
    const crystalMaterial = new THREE.MeshStandardMaterial({
        color: 0xd4a574,
        metalness: 0.9,
        roughness: 0.1,
        transparent: true,
        opacity: 0.6,
        emissive: 0xd4a574,
        emissiveIntensity: 0.3
    });
    const crystal = new THREE.Mesh(crystalGeometry, crystalMaterial);
    group.add(crystal);
    
    group.position.y = 5;
    group.position.z = -10;
    
    return group;
}

const centerpiece = createCenterpiece();
scene.add(centerpiece);

// Create floating food-inspired shapes
const floatingShapes = [];

function createFloatingShape(type) {
    let geometry, material;
    
    switch(type) {
        case 'plate':
            geometry = new THREE.CylinderGeometry(1, 1, 0.2, 32);
            material = new THREE.MeshStandardMaterial({
                color: 0xf4e4d7,
                metalness: 0.7,
                roughness: 0.3,
                transparent: true,
                opacity: 0.5
            });
            break;
        case 'dome':
            geometry = new THREE.SphereGeometry(0.8, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
            material = new THREE.MeshStandardMaterial({
                color: 0xd4a574,
                metalness: 0.8,
                roughness: 0.2,
                transparent: true,
                opacity: 0.4
            });
            break;
        case 'cube':
            geometry = new THREE.BoxGeometry(1, 1, 1);
            material = new THREE.MeshStandardMaterial({
                color: 0xd4a574,
                metalness: 0.6,
                roughness: 0.4,
                transparent: true,
                opacity: 0.5
            });
            break;
    }
    
    const mesh = new THREE.Mesh(geometry, material);
    
    mesh.position.x = (Math.random() - 0.5) * 40;
    mesh.position.y = (Math.random() - 0.5) * 40;
    mesh.position.z = (Math.random() - 0.5) * 40;
    
    mesh.rotation.x = Math.random() * Math.PI;
    mesh.rotation.y = Math.random() * Math.PI;
    
    scene.add(mesh);
    
    floatingShapes.push({
        mesh: mesh,
        rotationSpeed: {
            x: (Math.random() - 0.5) * 0.01,
            y: (Math.random() - 0.5) * 0.01,
            z: (Math.random() - 0.5) * 0.01
        },
        floatSpeed: Math.random() * 0.001 + 0.0005
    });
}

// Generate floating shapes
const shapeTypes = ['plate', 'dome', 'cube'];
for (let i = 0; i < 15; i++) {
    const type = shapeTypes[Math.floor(Math.random() * shapeTypes.length)];
    createFloatingShape(type);
}

// Create ambient particles
function createParticles() {
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 300;
    const posArray = new Float32Array(particlesCount * 3);
    
    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 100;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.08,
        color: 0xd4a574,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });
    
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    
    return particlesMesh;
}

const particles = createParticles();

// Mouse interaction
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
});

// Menu item hover effects
const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
        // Pulse effect on centerpiece
        gsap.to(centerpiece.scale, {
            x: 1.1,
            y: 1.1,
            z: 1.1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    item.addEventListener('mouseleave', () => {
        gsap.to(centerpiece.scale, {
            x: 1,
            y: 1,
            z: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Simple animation without GSAP dependency
function animateScale(object, targetScale, duration) {
    const startScale = { ...object.scale };
    const startTime = Date.now();
    
    function update() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / (duration * 1000), 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
        
        object.scale.x = startScale.x + (targetScale - startScale.x) * eased;
        object.scale.y = startScale.y + (targetScale - startScale.y) * eased;
        object.scale.z = startScale.z + (targetScale - startScale.z) * eased;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    update();
}

// Update menu item interactions without GSAP
menuItems.forEach((item) => {
    item.addEventListener('mouseenter', () => {
        animateScale(centerpiece, 1.1, 0.3);
    });
    
    item.addEventListener('mouseleave', () => {
        animateScale(centerpiece, 1, 0.3);
    });
});

// Scroll animation
function moveCamera() {
    const t = document.body.getBoundingClientRect().top;
    camera.position.y = 5 + t * -0.005;
    camera.rotation.x = t * -0.0001;
}

document.body.onscroll = moveCamera;

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    // Rotate centerpiece
    centerpiece.rotation.y += 0.005;
    centerpiece.children[0].rotation.x += 0.01; // Ring
    centerpiece.children[centerpiece.children.length - 1].rotation.y -= 0.015; // Crystal
    
    // Animate floating shapes
    floatingShapes.forEach(shape => {
        shape.mesh.rotation.x += shape.rotationSpeed.x;
        shape.mesh.rotation.y += shape.rotationSpeed.y;
        shape.mesh.rotation.z += shape.rotationSpeed.z;
        
        // Floating motion
        shape.mesh.position.y += Math.sin(Date.now() * shape.floatSpeed + shape.mesh.position.x) * 0.003;
    });
    
    // Rotate particles
    particles.rotation.y += 0.0003;
    particles.rotation.x += 0.0002;
    
    // Smooth camera follow mouse
    targetX = mouseX * 3;
    targetY = mouseY * 3;
    
    camera.position.x += (targetX - camera.position.x) * 0.02;
    camera.position.y += (targetY + 5 - camera.position.y) * 0.02;
    camera.lookAt(centerpiece.position);
    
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
