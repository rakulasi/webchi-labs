import * as THREE from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'

export function showCrepeModel(view) {
    const status = view.querySelector('span')
    const canvas = view.querySelector('canvas')
    let renderer
    try {
        renderer = new THREE.WebGLRenderer({canvas, alpha: true, antialias: true})
    } catch {
        status.textContent = 'Для просмотра модели нужен WebGL 2'
        return
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50)
    camera.position.set(1.35, 5.25, 4.52)
    const controls = new OrbitControls(camera, canvas)
    controls.target.set(0, 0.09, 0)
    controls.enablePan = false
    controls.minDistance = 2.6
    controls.maxDistance = 10
    controls.maxPolarAngle = Math.PI * 0.49
    controls.update()
    controls.saveState()
    view.querySelector('button').onclick = () => controls.reset()

    const light = new THREE.DirectionalLight(0xfff4e3, 1.8)
    light.position.set(-4, 6, 3)
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd5c8b3, 1.44), light)
    const draw = () => renderer.render(scene, camera)
    controls.addEventListener('change', draw)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    const resize = new ResizeObserver(() => {
        const {clientWidth: width, clientHeight: height} = canvas
        if (!width || !height || !view.isConnected) return
        renderer.setSize(width, height, false)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
        draw()
    })
    resize.observe(canvas)

    function release(root) {
        root.traverse(part => {
            if (!part.isMesh) return
            part.geometry.dispose()
            part.material.map?.dispose()
            part.material.dispose()
        })
    }

    let closed = false
    new GLTFLoader().load(new URL('../assets/crepe.glb', import.meta.url).href, gltf => {
        if (closed) return release(gltf.scene)
        scene.add(gltf.scene)
        status.hidden = true
        draw()
    }, undefined, () => {
        status.textContent = 'Модель недоступна. Проверьте файл assets/crepe.glb'
    })

    return () => {
        closed = true
        resize.disconnect()
        controls.removeEventListener('change', draw)
        controls.dispose()
        release(scene)
        renderer.dispose()
        renderer.forceContextLoss()
    }
}
