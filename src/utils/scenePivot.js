import * as THREE from 'three'

// Meshes matching these names are ignored when finding the orbit pivot
// (background / sky planes from your Blender export)
const PIVOT_EXCLUDE = /plane|sky|background|^bg/i

/**
 * Returns the world-space center of the GLB's main content,
 * skipping large background/sky planes so orbit feels natural.
 */
export function getContentPivot(root) {
  const box = new THREE.Box3()
  const temp = new THREE.Box3()
  let found = false

  root.traverse((child) => {
    if (!child.isMesh) return
    if (PIVOT_EXCLUDE.test(child.name || '')) return

    temp.setFromObject(child)
    if (!temp.isEmpty()) {
      box.union(temp)
      found = true
    }
  })

  if (!found) box.setFromObject(root)

  return box.getCenter(new THREE.Vector3())
}

/**
 * Scale factor for the model — uses content meshes only so
 * background planes don't shrink the main scene.
 */
export function getContentMaxDimension(root) {
  const box = new THREE.Box3()
  const temp = new THREE.Box3()
  let found = false

  root.traverse((child) => {
    if (!child.isMesh) return
    if (PIVOT_EXCLUDE.test(child.name || '')) return

    temp.setFromObject(child)
    if (!temp.isEmpty()) {
      box.union(temp)
      found = true
    }
  })

  if (!found) box.setFromObject(root)

  const size = new THREE.Vector3()
  box.getSize(size)
  return Math.max(size.x, size.y, size.z)
}
