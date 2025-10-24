// 3D Battle Scene using Three.js
// Converts the 2D battle view into an immersive 3D experience

class BattleScene3D {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.playerMesh = null;
        this.opponentMesh = null;
        this.arena = null;
        this.lights = [];
        this.particles = [];
        this.animationId = null;
        
        this.initialize();
    }

    initialize() {
        // Create scene
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.Fog(0x87ceeb, 10, 50);

        // Setup camera
        const aspect = this.container.clientWidth / this.container.clientHeight;
        this.camera = new THREE.PerspectiveCamera(60, aspect, 0.1, 1000);
        this.camera.position.set(0, 5, 12);
        this.camera.lookAt(0, 2, 0);

        // Create renderer
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true, 
            alpha: true 
        });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.container.appendChild(this.renderer.domElement);

        // Setup orbit controls
        this.setupControls();

        // Setup lighting
        this.setupLighting();

        // Create arena
        this.createArena();

        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());

        // Start animation loop
        this.animate();
    }

    setupControls() {
        // Check if OrbitControls is available
        if (typeof THREE.OrbitControls !== 'undefined') {
            this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
            
            // Configure controls
            this.controls.enableDamping = true; // Smooth movement
            this.controls.dampingFactor = 0.05;
            this.controls.screenSpacePanning = false;
            
            // Set camera limits
            this.controls.minDistance = 8;  // Closest zoom
            this.controls.maxDistance = 25; // Farthest zoom
            
            // Vertical rotation limits (prevent going underneath)
            this.controls.maxPolarAngle = Math.PI / 2 + 0.3; // Can't go under the ground
            this.controls.minPolarAngle = 0.3; // Can't go straight above
            
            // Set target to arena center
            this.controls.target.set(0, 2, 0);
            
            // Enable rotation, zoom, and pan
            this.controls.enableRotate = true;
            this.controls.enableZoom = true;
            this.controls.enablePan = true;
            
            // Adjust rotation speed
            this.controls.rotateSpeed = 0.8;
            this.controls.zoomSpeed = 1.0;
            this.controls.panSpeed = 0.5;
            
            // Update controls
            this.controls.update();
        }
    }

    setupLighting() {
        // Ambient light
        const ambient = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambient);

        // Main directional light (sun)
        const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
        mainLight.position.set(5, 10, 5);
        mainLight.castShadow = true;
        mainLight.shadow.camera.left = -10;
        mainLight.shadow.camera.right = 10;
        mainLight.shadow.camera.top = 10;
        mainLight.shadow.camera.bottom = -10;
        mainLight.shadow.mapSize.width = 2048;
        mainLight.shadow.mapSize.height = 2048;
        this.scene.add(mainLight);
        this.lights.push(mainLight);

        // Rim light
        const rimLight = new THREE.DirectionalLight(0x4488ff, 0.3);
        rimLight.position.set(-5, 3, -5);
        this.scene.add(rimLight);
        this.lights.push(rimLight);

        // Fill light
        const fillLight = new THREE.PointLight(0xffaa88, 0.4, 20);
        fillLight.position.set(0, 5, 0);
        this.scene.add(fillLight);
        this.lights.push(fillLight);
    }

    createArena(type = 'Grass') {
        // Remove old arena if exists
        if (this.arena) {
            this.scene.remove(this.arena);
        }

        this.arena = new THREE.Group();

        // Ground plane
        const groundGeometry = new THREE.CircleGeometry(15, 32);
        const groundMaterial = new THREE.MeshStandardMaterial({
            color: this.getArenaColor(type),
            roughness: 0.8,
            metalness: 0.2
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.arena.add(ground);

        // Battle platform
        const platformGeometry = new THREE.CylinderGeometry(8, 9, 0.5, 32);
        const platformMaterial = new THREE.MeshStandardMaterial({
            color: 0x8b7355,
            roughness: 0.7,
            metalness: 0.3
        });
        const platform = new THREE.Mesh(platformGeometry, platformMaterial);
        platform.position.y = 0.25;
        platform.castShadow = true;
        platform.receiveShadow = true;
        this.arena.add(platform);

        // Battle circle markings
        const circleGeometry = new THREE.TorusGeometry(6, 0.1, 8, 32);
        const circleMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            emissive: 0x4444ff,
            emissiveIntensity: 0.5,
            roughness: 0.5
        });
        const circle = new THREE.Mesh(circleGeometry, circleMaterial);
        circle.rotation.x = -Math.PI / 2;
        circle.position.y = 0.6;
        this.arena.add(circle);

        // Add environment elements based on type
        this.addEnvironmentElements(type);

        this.scene.add(this.arena);
    }

    getArenaColor(type) {
        const colors = {
            'Fire': 0xcc4400,
            'Water': 0x4488cc,
            'Grass': 0x44aa44,
            'Electric': 0xffdd00,
            'Ice': 0xaaccff,
            'Rock': 0x8b7355,
            'Flying': 0xaaccff,
            'Psychic': 0xdd44dd,
            'Dark': 0x554444,
            'Steel': 0x888888
        };
        return colors[type] || 0x44aa44;
    }

    addEnvironmentElements(type) {
        // Add type-specific environmental details
        switch(type) {
            case 'Fire':
                this.addFireElements();
                break;
            case 'Water':
                this.addWaterElements();
                break;
            case 'Ice':
                this.addIceElements();
                break;
            case 'Rock':
                this.addRockElements();
                break;
            default:
                this.addGrassElements();
        }
    }

    addGrassElements() {
        // Add grass patches around arena
        for (let i = 0; i < 20; i++) {
            const angle = (i / 20) * Math.PI * 2;
            const distance = 10 + Math.random() * 3;
            const x = Math.cos(angle) * distance;
            const z = Math.sin(angle) * distance;
            
            const grassGeometry = new THREE.ConeGeometry(0.3, 1, 4);
            const grassMaterial = new THREE.MeshStandardMaterial({ 
                color: 0x22aa22,
                roughness: 0.8
            });
            const grass = new THREE.Mesh(grassGeometry, grassMaterial);
            grass.position.set(x, 0.5, z);
            grass.rotation.y = Math.random() * Math.PI;
            this.arena.add(grass);
        }
    }

    addFireElements() {
        // Add flame-like pillars
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const distance = 12;
            const x = Math.cos(angle) * distance;
            const z = Math.sin(angle) * distance;
            
            const pillarGeometry = new THREE.ConeGeometry(0.5, 2, 4);
            const pillarMaterial = new THREE.MeshStandardMaterial({ 
                color: 0xff4400,
                emissive: 0xff4400,
                emissiveIntensity: 0.5
            });
            const pillar = new THREE.Mesh(pillarGeometry, pillarMaterial);
            pillar.position.set(x, 1, z);
            this.arena.add(pillar);
        }
    }

    addWaterElements() {
        // Add water droplet shapes
        for (let i = 0; i < 12; i++) {
            const angle = (i / 12) * Math.PI * 2;
            const distance = 11;
            const x = Math.cos(angle) * distance;
            const z = Math.sin(angle) * distance;
            
            const dropGeometry = new THREE.SphereGeometry(0.4, 8, 8);
            const dropMaterial = new THREE.MeshStandardMaterial({ 
                color: 0x4488ff,
                transparent: true,
                opacity: 0.7,
                roughness: 0.2,
                metalness: 0.5
            });
            const drop = new THREE.Mesh(dropGeometry, dropMaterial);
            drop.position.set(x, 0.4 + Math.sin(i) * 0.2, z);
            drop.scale.y = 1.3;
            this.arena.add(drop);
        }
    }

    addIceElements() {
        // Add ice crystals
        for (let i = 0; i < 10; i++) {
            const angle = (i / 10) * Math.PI * 2;
            const distance = 11;
            const x = Math.cos(angle) * distance;
            const z = Math.sin(angle) * distance;
            
            const crystalGeometry = new THREE.OctahedronGeometry(0.6, 0);
            const crystalMaterial = new THREE.MeshStandardMaterial({ 
                color: 0xaaeeff,
                transparent: true,
                opacity: 0.8,
                roughness: 0.1,
                metalness: 0.8
            });
            const crystal = new THREE.Mesh(crystalGeometry, crystalMaterial);
            crystal.position.set(x, 0.8, z);
            crystal.rotation.y = Math.random() * Math.PI;
            this.arena.add(crystal);
        }
    }

    addRockElements() {
        // Add rocky formations
        for (let i = 0; i < 15; i++) {
            const angle = (i / 15) * Math.PI * 2;
            const distance = 10 + Math.random() * 2;
            const x = Math.cos(angle) * distance;
            const z = Math.sin(angle) * distance;
            
            const rockGeometry = new THREE.DodecahedronGeometry(0.5 + Math.random() * 0.3, 0);
            const rockMaterial = new THREE.MeshStandardMaterial({ 
                color: 0x666666,
                roughness: 0.9,
                metalness: 0.1
            });
            const rock = new THREE.Mesh(rockGeometry, rockMaterial);
            rock.position.set(x, 0.3, z);
            rock.rotation.set(
                Math.random() * Math.PI,
                Math.random() * Math.PI,
                Math.random() * Math.PI
            );
            this.arena.add(rock);
        }
    }

    createCreatureMesh(creatureName, creatureType) {
        const group = new THREE.Group();

        // Main body - sphere with type color
        const bodyGeometry = new THREE.SphereGeometry(1, 16, 16);
        const bodyMaterial = new THREE.MeshStandardMaterial({
            color: this.getTypeColor(creatureType),
            roughness: 0.7,
            metalness: 0.3
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.castShadow = true;
        body.receiveShadow = true;
        group.add(body);

        // Eyes
        const eyeGeometry = new THREE.SphereGeometry(0.15, 8, 8);
        const eyeMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            emissive: 0xffffff,
            emissiveIntensity: 0.5
        });
        
        const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        leftEye.position.set(-0.3, 0.3, 0.8);
        group.add(leftEye);
        
        const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        rightEye.position.set(0.3, 0.3, 0.8);
        group.add(rightEye);

        // Pupils
        const pupilGeometry = new THREE.SphereGeometry(0.08, 8, 8);
        const pupilMaterial = new THREE.MeshStandardMaterial({
            color: 0x000000
        });
        
        const leftPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
        leftPupil.position.set(-0.3, 0.3, 0.9);
        group.add(leftPupil);
        
        const rightPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
        rightPupil.position.set(0.3, 0.3, 0.9);
        group.add(rightPupil);

        // Add type-specific features
        this.addCreatureFeatures(group, creatureType);

        // Add glow effect
        const glowGeometry = new THREE.SphereGeometry(1.2, 16, 16);
        const glowMaterial = new THREE.MeshBasicMaterial({
            color: this.getTypeColor(creatureType),
            transparent: true,
            opacity: 0.2,
            side: THREE.BackSide
        });
        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        group.add(glow);

        return group;
    }

    getTypeColor(type) {
        const colors = {
            'Fire': 0xff4400,
            'Water': 0x4488ff,
            'Grass': 0x44cc44,
            'Electric': 0xffdd00,
            'Ice': 0x88ddff,
            'Rock': 0x8b7355,
            'Flying': 0x88aaff,
            'Psychic': 0xdd44dd,
            'Dark': 0x554444,
            'Steel': 0xaaaaaa
        };
        return colors[type] || 0x888888;
    }

    addCreatureFeatures(group, type) {
        switch(type) {
            case 'Fire':
                // Add flame spikes
                for (let i = 0; i < 6; i++) {
                    const angle = (i / 6) * Math.PI * 2;
                    const spike = new THREE.Mesh(
                        new THREE.ConeGeometry(0.2, 0.6, 4),
                        new THREE.MeshStandardMaterial({ 
                            color: 0xff6600,
                            emissive: 0xff4400,
                            emissiveIntensity: 0.5
                        })
                    );
                    spike.position.set(
                        Math.cos(angle) * 0.9,
                        0.5,
                        Math.sin(angle) * 0.9
                    );
                    spike.rotation.z = Math.PI / 2;
                    spike.rotation.y = angle;
                    group.add(spike);
                }
                break;
                
            case 'Water':
                // Add fins
                const finGeometry = new THREE.BoxGeometry(0.3, 0.8, 0.05);
                const finMaterial = new THREE.MeshStandardMaterial({ 
                    color: 0x6699ff,
                    transparent: true,
                    opacity: 0.7
                });
                const topFin = new THREE.Mesh(finGeometry, finMaterial);
                topFin.position.set(0, 0.8, 0);
                group.add(topFin);
                break;
                
            case 'Electric':
                // Add electric antenna
                const antennaGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.8, 8);
                const antennaMaterial = new THREE.MeshStandardMaterial({ 
                    color: 0xffff00,
                    emissive: 0xffff00,
                    emissiveIntensity: 0.8
                });
                const antenna = new THREE.Mesh(antennaGeometry, antennaMaterial);
                antenna.position.set(0, 1.2, 0);
                group.add(antenna);
                
                const tip = new THREE.Mesh(
                    new THREE.SphereGeometry(0.15, 8, 8),
                    antennaMaterial
                );
                tip.position.set(0, 1.6, 0);
                group.add(tip);
                break;
        }
    }

    setPlayerCreature(creatureName, creatureType) {
        if (this.playerMesh) {
            this.scene.remove(this.playerMesh);
        }
        
        this.playerMesh = this.createCreatureMesh(creatureName, creatureType);
        this.playerMesh.position.set(-4, 1.5, 2);
        this.playerMesh.rotation.y = Math.PI / 6;
        this.scene.add(this.playerMesh);
        
        // Entrance animation
        this.animateCreatureEntrance(this.playerMesh, 'player');
    }

    setOpponentCreature(creatureName, creatureType) {
        if (this.opponentMesh) {
            this.scene.remove(this.opponentMesh);
        }
        
        this.opponentMesh = this.createCreatureMesh(creatureName, creatureType);
        this.opponentMesh.position.set(4, 2, -2);
        this.opponentMesh.rotation.y = -Math.PI / 6;
        this.opponentMesh.scale.set(1.2, 1.2, 1.2);
        this.scene.add(this.opponentMesh);
        
        // Entrance animation
        this.animateCreatureEntrance(this.opponentMesh, 'opponent');
    }

    animateCreatureEntrance(mesh, type) {
        const startY = type === 'player' ? -5 : 10;
        const targetY = mesh.position.y;
        mesh.position.y = startY;
        
        const duration = 1000;
        const startTime = Date.now();
        
        const animateEntrance = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // Ease out cubic
            
            mesh.position.y = startY + (targetY - startY) * eased;
            mesh.rotation.y += 0.05;
            
            if (progress < 1) {
                requestAnimationFrame(animateEntrance);
            }
        };
        
        animateEntrance();
    }

    playAttackAnimation(attacker, target, moveType) {
        const attackerMesh = attacker === 'player' ? this.playerMesh : this.opponentMesh;
        const targetMesh = attacker === 'player' ? this.opponentMesh : this.playerMesh;
        
        if (!attackerMesh || !targetMesh) return;
        
        // Attacker lunges forward
        const originalPos = attackerMesh.position.clone();
        const direction = new THREE.Vector3()
            .subVectors(targetMesh.position, attackerMesh.position)
            .normalize()
            .multiplyScalar(2);
        
        // Attack animation
        const duration = 500;
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = elapsed / duration;
            
            if (progress < 0.3) {
                // Lunge forward
                const lungeProgress = progress / 0.3;
                attackerMesh.position.copy(originalPos).add(
                    direction.clone().multiplyScalar(lungeProgress)
                );
            } else if (progress < 0.5) {
                // Hit moment
                this.createParticleEffect(targetMesh.position, moveType);
                this.shakeCreature(targetMesh);
            } else if (progress < 1) {
                // Return
                const returnProgress = (progress - 0.5) / 0.5;
                attackerMesh.position.copy(originalPos).add(
                    direction.clone().multiplyScalar(1 - returnProgress)
                );
            } else {
                attackerMesh.position.copy(originalPos);
                return;
            }
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }

    shakeCreature(mesh) {
        const originalPos = mesh.position.clone();
        const shakeAmount = 0.2;
        const duration = 300;
        const startTime = Date.now();
        
        const shake = () => {
            const elapsed = Date.now() - startTime;
            const progress = elapsed / duration;
            
            if (progress < 1) {
                mesh.position.x = originalPos.x + (Math.random() - 0.5) * shakeAmount * (1 - progress);
                mesh.position.z = originalPos.z + (Math.random() - 0.5) * shakeAmount * (1 - progress);
                requestAnimationFrame(shake);
            } else {
                mesh.position.copy(originalPos);
            }
        };
        
        shake();
    }

    createParticleEffect(position, type) {
        const particleCount = 20;
        const color = this.getTypeColor(type);
        
        for (let i = 0; i < particleCount; i++) {
            const geometry = new THREE.SphereGeometry(0.1, 4, 4);
            const material = new THREE.MeshBasicMaterial({ 
                color: color,
                transparent: true,
                opacity: 1
            });
            const particle = new THREE.Mesh(geometry, material);
            particle.position.copy(position);
            
            const velocity = new THREE.Vector3(
                (Math.random() - 0.5) * 0.2,
                Math.random() * 0.2,
                (Math.random() - 0.5) * 0.2
            );
            
            particle.userData.velocity = velocity;
            particle.userData.life = 1.0;
            
            this.particles.push(particle);
            this.scene.add(particle);
        }
    }

    updateParticles() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            particle.userData.life -= 0.02;
            
            if (particle.userData.life <= 0) {
                this.scene.remove(particle);
                this.particles.splice(i, 1);
            } else {
                particle.position.add(particle.userData.velocity);
                particle.userData.velocity.y -= 0.01; // Gravity
                particle.material.opacity = particle.userData.life;
                particle.scale.multiplyScalar(0.95);
            }
        }
    }

    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());
        
        // Update controls for smooth damping
        if (this.controls) {
            this.controls.update();
        }
        
        // Idle animations
        if (this.playerMesh) {
            this.playerMesh.position.y += Math.sin(Date.now() * 0.002) * 0.005;
            this.playerMesh.rotation.y += 0.002;
        }
        
        if (this.opponentMesh) {
            this.opponentMesh.position.y += Math.sin(Date.now() * 0.002 + Math.PI) * 0.005;
            this.opponentMesh.rotation.y -= 0.002;
        }
        
        // Update particles
        this.updateParticles();
        
        // Render
        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        
        this.renderer.setSize(width, height);
    }

    dispose() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        if (this.controls) {
            this.controls.dispose();
        }
        
        if (this.renderer) {
            this.renderer.dispose();
            if (this.renderer.domElement.parentNode) {
                this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
            }
        }
        
        window.removeEventListener('resize', this.onWindowResize);
    }
}

// Global instance
let battleScene3D = null;

