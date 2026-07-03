# 3D Models

Place your Blender-exported `.glb` file here:

```
public/models/pastelworld.glb
```

## Export tips (Blender)

1. Select your model in Blender
2. Go to **File → Export → glTF 2.0 (.glb)**
3. Save as `pastelworld.glb` in this folder
4. Include animations in the export if you want them to play automatically

## Using a different filename

Open `src/components/Model.jsx` and change the `MODEL_PATH` constant at the top of the file:

```js
export const MODEL_PATH = '/models/your-model-name.glb'
```
