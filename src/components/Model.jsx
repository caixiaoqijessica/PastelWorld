import { useEffect, useLayoutEffect, useRef } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";
import { getContentPivot, getContentMaxDimension } from "../utils/scenePivot";

// Change this path to load a different .glb file from /public
export const MODEL_PATH = "/models/pastelworld.glb";

// How big the main content should be (max width/height/depth in units).
export const MODEL_TARGET_SIZE = 3;

// Manual multiplier on top of auto-scale
export const MODEL_SCALE = 2;

/**
 * Loads the GLB model, scales it, and plays the first animation if present.
 * Reports the content pivot so OrbitControls can rotate around the scene center.
 */
export default function Model({ onLoad, onPivotReady }) {
    const group = useRef();
    const { scene, animations } = useGLTF(MODEL_PATH);
    const { actions, names } = useAnimations(animations, group);

    // Scale to target size — ignores background planes so content stays large enough
    useLayoutEffect(() => {
        scene.scale.set(1, 1, 1);
        scene.position.set(0, 0, 0);
        scene.updateMatrixWorld(true);

        const maxDim = getContentMaxDimension(scene);
        if (maxDim > 0) {
            const scale = (MODEL_TARGET_SIZE / maxDim) * MODEL_SCALE;
            scene.scale.setScalar(scale);
        }

        scene.updateMatrixWorld(true);
        group.current?.updateMatrixWorld(true);

        if (group.current && onPivotReady) {
            onPivotReady(getContentPivot(group.current));
        }
    }, [scene, onPivotReady]);

    // Play the first Blender animation clip automatically (if any exist)
    useEffect(() => {
        if (names.length > 0) {
            const firstAction = actions[names[0]];
            firstAction?.reset().fadeIn(0.5).play();
        }
    }, [actions, names]);

    useEffect(() => {
        onLoad?.();
    }, [onLoad]);

    return (
        <group ref={group}>
            <primitive object={scene} />
        </group>
    );
}
