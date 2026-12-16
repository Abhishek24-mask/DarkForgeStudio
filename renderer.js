// ========================================
// DARKFORGE STUDIO - CANVAS ENGINE
// ADVANCED TEXT SETTINGS SYNC
// ========================================

// ========================================
// DOM ELEMENTS
// ========================================

const canvas = document.getElementById("editorCanvas");
const ctx = canvas.getContext("2d");

const canvasArea = document.getElementById("canvasArea");
const canvasStage = document.getElementById("canvasStage");
const emptyWorkspace = document.getElementById("emptyWorkspace");

const verticalGuide = document.getElementById("verticalGuide");
const horizontalGuide = document.getElementById("horizontalGuide");
const topGuide = document.getElementById("topGuide");
const bottomGuide = document.getElementById("bottomGuide");
const leftGuide = document.getElementById("leftGuide");
const rightGuide = document.getElementById("rightGuide");
const imageCenterVerticalGuide = document.getElementById(
  "imageCenterVerticalGuide",
);
const imageCenterHorizontalGuide = document.getElementById(
  "imageCenterHorizontalGuide",
);

const widthInput = document.getElementById("canvasWidth");
const heightInput = document.getElementById("canvasHeight");
const presetInput = document.getElementById("canvasPreset");
const backgroundInput = document.getElementById("backgroundType");
const backgroundColorInput = document.getElementById("backgroundColor");

const customColorGroup = document.getElementById("customColorGroup");
const imageInput = document.getElementById("imageInput");

// BACKGROUND REMOVAL
const removeBackgroundBtn = document.getElementById("removeBackgroundBtn");

const zoomValue = document.getElementById("zoomValue");
const canvasInfo = document.getElementById("canvasInfo");
const imageInfo = document.getElementById("imageInfo");

const brushSizeInput = document.getElementById("brushSize");
const brushColorInput = document.getElementById("brushColor");
const brushSizeValue = document.getElementById("brushSizeValue");

const eraserSizeInput = document.getElementById("eraserSize");
const eraserSizeValue = document.getElementById("eraserSizeValue");

// RESTORE BRUSH
const restoreBrushSizeInput = document.getElementById("restoreBrushSize");
const restoreBrushSizeValue = document.getElementById("restoreBrushSizeValue");
const restoreSettings = document.getElementById("restoreSettings");

const brushSettings = document.getElementById("brushSettings");
const eraserSettings = document.getElementById("eraserSettings");
const shapesSettings = document.getElementById("shapesSettings");
const textSettings = document.getElementById("textSettings");

// CROP SETTINGS
const cropSettings = document.getElementById("cropSettings");

// MARQUEE SETTINGS
const marqueeSettings = document.getElementById("marqueeSettings");
const marqueeTypeInput = document.getElementById("marqueeType");

const cropModeInput = document.getElementById("cropMode");
const cropTargetInput = document.getElementById("cropTarget");
const cropShapeTypeInput = document.getElementById("cropShapeType");

const selectCropOptions = document.getElementById("selectCropOptions");
const shapeCropOptions = document.getElementById("shapeCropOptions");

const magneticCropOptions = document.getElementById("magneticCropOptions");
const magneticSensitivityInput = document.getElementById("magneticSensitivity");
const magneticSensitivityValue = document.getElementById(
  "magneticSensitivityValue",
);

const applyCropBtn = document.getElementById("applyCropBtn");
const cancelCropBtn = document.getElementById("cancelCropBtn");

const shapeTypeInput = document.getElementById("shapeType");
const shapeColorInput = document.getElementById("shapeColor");
const shapeSizeInput = document.getElementById("shapeSize");
const shapeSizeValue = document.getElementById("shapeSizeValue");
let selectedShapeLayer = null;
let selectedShapeLayerId = null;
let draggingShape = false;
let shapeDragBefore = null;
let shapeDragOffsetX = 0;
let shapeDragOffsetY = 0;

// SHAPE RESIZING

let resizingShape = false;
let shapeResizeHandle = null;
let shapeResizeAnchor = null;
let shapeResizeBefore = null;

// TEXT ELEMENTS

const textContentInput = document.getElementById("textContent");
const textSizeInput = document.getElementById("textSize");
const textSizeValue = document.getElementById("textSizeValue");
const textColorInput = document.getElementById("textColor");
const textFontInput = document.getElementById("textFont");
const addTextBtn = document.getElementById("addTextBtn");

const textBoldBtn = document.getElementById("textBoldBtn");
const textItalicBtn = document.getElementById("textItalicBtn");

const textAlignLeftBtn = document.getElementById("textAlignLeft");
const textAlignCenterBtn = document.getElementById("textAlignCenter");
const textAlignRightBtn = document.getElementById("textAlignRight");

// ========================================
// OFFSCREEN DRAWING LAYER
// ========================================

let drawingCanvas = document.createElement("canvas");
let drawingCtx = drawingCanvas.getContext("2d");

// ========================================
// APPLICATION STATE
// ========================================

let canvasCreated = false;
let zoom = 1;

let backgroundType = "transparent";
let backgroundColor = "#ffffff";

// ========================================
// MULTI-IMAGE LAYER SYSTEM
// ========================================

let imageLayers = [];
let selectedImageLayerId = null;
let nextImageLayerId = 1;

// Currently selected image (legacy variables remain
// temporarily so existing tools continue working).
let importedImage = null;

// RESTORE BRUSH
let restoreMaskCanvas = null;
let restoreMaskCtx = null;
let restoreLayerCanvas = null;
let restoreLayerCtx = null;

let restoreBrushSize = 30;
let restoring = false;
let restoreLastPoint = null;
let backgroundRemoved = false;

// ORIGINAL IMAGE FOR BACKGROUND REFINEMENT
let originalImage = null;

let imageX = 0;
let imageY = 0;
let imageWidth = 0;
let imageHeight = 0;

let currentTool = "move";

// ========================================
// CROP TOOL STATE
// ========================================

let cropSelecting = false;
let cropStartPoint = null;
let cropSelection = null;

// ========================================
// MARQUEE SELECTION STATE
// ========================================
let marqueeType = "rectangle";
let marqueeSelecting = false;
let marqueeSelection = null;
let marqueeStartPoint = null;
let marqueeSelectionComplete = false;

let brushSize = Number(brushSizeInput?.value || 10);
let brushColor = brushColorInput?.value || "#000000";
let eraserSize = Number(eraserSizeInput?.value || 30);

let shapeType = shapeTypeInput?.value || "rectangle";
let shapeColor = shapeColorInput?.value || "#ffffff";
let shapeSize = Number(shapeSizeInput?.value || 5);

let textContent = textContentInput?.value || "";
let textSize = Number(textSizeInput?.value || 40);
let textColor = textColorInput?.value || "#ffffff";
let textFont = textFontInput?.value || "Arial";

let textBold = false;
let textItalic = false;
let textAlign = "left";

let drawingActions = [];
let redoStack = [];

let activeStroke = null;
let activeRestoreStroke = null;

// ========================================
// CROP SELECTION STATE
// ========================================

let cropSelectionComplete = false;

let cropResizeHandle = null;
let cropResizeStart = null;

let cropMinimumSize = 5;

// ========================================
// SHAPE CROP STATE
// ========================================

let shapeCropSelecting = false;
let shapeCropSelection = null;
let shapeCropStartPoint = null;
let shapeCropCustomPoints = [];
let shapeCropSelectionComplete = false;

// ========================================
// CANVAS SHAPE CROP MASK
// ========================================

let canvasShapeCropMaskCanvas = null;

// ========================================
// MAGNETIC CROP STATE
// ========================================

let magneticCropSelecting = false;
let magneticCropSelection = [];
let magneticCropSelectionComplete = false;
let magneticCropLastPoint = null;

// IMAGE SELECTION, MOVEMENT AND RESIZING

let selectedImage = false;

let dragging = false;
let resizingImage = false;

let dragOffsetX = 0;
let dragOffsetY = 0;

let imageResizeHandle = null;
let imageResizeBefore = null;
let imageResizeAnchor = null;
let imageResizeStartDistance = 0;
let imageResizeStartWidth = 0;

let imageMoveBefore = null;

// ========================================
// TEXT LAYER STORAGE
// ========================================

let textLayers = [];

// ========================================
// UNIFIED LAYER STACKING ORDER
// ========================================

let layerOrder = [];

// ========================================
// SHAPE LAYERS
// ========================================

let shapeLayers = [];

let selectedTextLayerId = null;
let selectedTextLayer = null;

let nextTextLayerId = 1;

// TEXT SELECTION AND MOVEMENT

let selectedTextAction = null;

let draggingText = false;
let resizingText = false;

let textDragOffsetX = 0;
let textDragOffsetY = 0;

let textInteractionBefore = null;
let resizeHandle = null;
let resizeStartDistance = 0;
let resizeStartSize = 0;
let resizeAnchor = null;

// TEXT CONTENT EDIT HISTORY

let textContentBefore = null;
let textContentEditingAction = null;

// INLINE TEXT EDITOR

let textEditor = null;
let textEditorAction = null;
let textEditorBefore = null;
let textEditorFinishing = false;

// ========================================
// IMAGE LAYER HELPERS
// ========================================

function getSelectedImageLayer() {
  return imageLayers.find((layer) => layer.id === selectedImageLayerId) || null;
}

// ========================================
// SELECT IMAGE LAYER
// ========================================

function selectImageLayer(layer) {
  if (!layer) return;

  // Save drawing data of the previously selected layer.
  const previousLayer = imageLayers.find(
    (item) => item.id === selectedImageLayerId,
  );

  if (previousLayer) {
    previousLayer.drawingCanvas = drawingCanvas;
    previousLayer.drawingActions = [...drawingActions];
    previousLayer.redoStack = [...redoStack];
  }

  selectedImageLayerId = layer.id;

  // Create independent drawing storage if it doesn't exist.
  if (!layer.drawingCanvas) {
    layer.drawingCanvas = document.createElement("canvas");

    layer.drawingCanvas.width = Math.max(1, Math.round(layer.width));
    layer.drawingCanvas.height = Math.max(1, Math.round(layer.height));

    layer.drawingActions = [];
    layer.redoStack = [];
  }

  // Activate this layer's drawing canvas.
  drawingCanvas = layer.drawingCanvas;
  drawingCtx = drawingCanvas.getContext("2d");

  drawingActions = layer.drawingActions || [];
  redoStack = layer.redoStack || [];

  // Select image data.
  importedImage = layer.image;
  originalImage = layer.originalImage;

  imageX = layer.x;
  imageY = layer.y;
  imageWidth = layer.width;
  imageHeight = layer.height;

  restoreMaskCanvas = layer.restoreMaskCanvas;
  restoreMaskCtx = layer.restoreMaskCtx;

  restoreLayerCanvas = layer.restoreLayerCanvas;
  restoreLayerCtx = layer.restoreLayerCtx;

  backgroundRemoved = layer.backgroundRemoved;
  restoring = false;
  restoreLastPoint = null;

  selectedImage = true;

  // SHOW IMAGE SETTINGS ONLY FOR IMPORTED IMAGES
  const imageSettings = document.getElementById("imageSettings");

  if (imageSettings) {
    imageSettings.style.display = layer.isEmptyLayer ? "none" : "block";
  }

  imageInfo.textContent = `${layer.image.naturalWidth || layer.image.width} × ${layer.image.naturalHeight || layer.image.height} PX`;

  // Refresh Crop or Marquee settings after selecting an image layer.
  if (currentTool === "crop" || currentTool === "marquee") {
    updateToolSettingsVisibility(currentTool);
  }

  renderCanvas();
  updateLayersPanel();
}

function syncSelectedImageLayer() {
  const layer = getSelectedImageLayer();

  if (!layer) return;

  layer.image = importedImage;
  layer.originalImage = originalImage;

  layer.x = imageX;
  layer.y = imageY;
  layer.width = imageWidth;
  layer.height = imageHeight;

  layer.restoreMaskCanvas = restoreMaskCanvas;
  layer.restoreMaskCtx = restoreMaskCtx;

  layer.restoreLayerCanvas = restoreLayerCanvas;
  layer.restoreLayerCtx = restoreLayerCtx;

  layer.backgroundRemoved = backgroundRemoved;
}

// ========================================
// GET LAYER BY ORDER ITEM
// ========================================

function getLayerByOrderItem(item) {
  if (!item) return null;

  if (item.type === "image") {
    return imageLayers.find((layer) => layer.id === item.id) || null;
  }

  if (item.type === "text") {
    return textLayers.find((layer) => layer.id === item.id) || null;
  }

  if (item.type === "shape") {
    return shapeLayers.find((layer) => layer.id === item.id) || null;
  }

  return null;
}

// ========================================
// GET LAYER DIRECTLY BELOW
// ========================================

function getLayerBelow(type, id) {
  const currentIndex = layerOrder.findIndex(
    (item) => item.type === type && item.id === id,
  );

  if (currentIndex <= 0) return null;

  return getLayerByOrderItem(layerOrder[currentIndex - 1]);
}

// ========================================
// GET LAYER ORDER ITEM BELOW
// ========================================

function getLayerBelowItem(type, id) {
  const currentIndex = layerOrder.findIndex(
    (item) => item.type === type && item.id === id,
  );

  if (currentIndex <= 0) return null;

  return layerOrder[currentIndex - 1];
}

// ========================================
// TOGGLE LAYER CLIPPING
// ========================================

function toggleLayerClipping(type, id) {
  const layer = getLayerByOrderItem({ type, id });

  if (!layer) return;

  // Release existing clipping.
  if (layer.clipToLayerId !== null) {
    layer.clipToLayerId = null;
    layer.clipToLayerType = null;

    updateLayersPanel();
    renderCanvas();

    return;
  }

  // Find the layer directly below.
  const baseItem = getLayerBelowItem(type, id);

  if (!baseItem) {
    return;
  }

  // Apply clipping.
  layer.clipToLayerId = baseItem.id;
  layer.clipToLayerType = baseItem.type;

  updateLayersPanel();
  renderCanvas();
}

// ========================================
// UPDATE LAYERS PANEL
// ========================================

function updateLayersPanel() {
  const layersList = document.getElementById("layersList");
  const layerCount = document.getElementById("layerCount");

  if (!layersList || !layerCount) return;

  layersList.innerHTML = "";

  const totalLayers =
    imageLayers.length + textLayers.length + shapeLayers.length;

  layerCount.textContent = `${totalLayers} ${
    totalLayers === 1 ? "Layer" : "Layers"
  }`;

  // Display topmost layer first.
  [...layerOrder].reverse().forEach((item) => {
    const layer =
      item.type === "image"
        ? imageLayers.find((layer) => layer.id === item.id)
        : item.type === "text"
          ? textLayers.find((layer) => layer.id === item.id)
          : shapeLayers.find((layer) => layer.id === item.id);

    if (!layer) return;

    const isText = item.type === "text";
    const isShape = item.type === "shape";

    const layerItem = document.createElement("div");

    layerItem.className = "layer-item";
    layerItem.draggable = true;

    if (isText) {
      layerItem.dataset.textLayerId = layer.id;

      if (
        !selectedImage &&
        !selectedShapeLayerId &&
        layer.id === selectedTextLayerId
      ) {
        layerItem.classList.add("selected");
      }
    } else if (isShape) {
      layerItem.dataset.shapeLayerId = layer.id;

      if (layer.id === selectedShapeLayerId) {
        layerItem.classList.add("selected");
      }
    } else {
      layerItem.dataset.layerId = layer.id;

      if (selectedImage && layer.id === selectedImageLayerId) {
        layerItem.classList.add("selected");
      }
    }

    // ========================================
    // DRAG AND DROP
    // ========================================

    layerItem.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/plain", JSON.stringify(item));

      event.dataTransfer.effectAllowed = "move";

      layerItem.classList.add("dragging");
    });

    layerItem.addEventListener("dragend", () => {
      layerItem.classList.remove("dragging");

      document.querySelectorAll(".layer-item").forEach((element) => {
        element.classList.remove("drag-over");
      });
    });

    layerItem.addEventListener("dragover", (event) => {
      event.preventDefault();

      event.dataTransfer.dropEffect = "move";

      layerItem.classList.add("drag-over");
    });

    layerItem.addEventListener("dragleave", () => {
      layerItem.classList.remove("drag-over");
    });

    layerItem.addEventListener("drop", (event) => {
      event.preventDefault();
      event.stopPropagation();

      layerItem.classList.remove("drag-over");

      let draggedItem;

      try {
        draggedItem = JSON.parse(event.dataTransfer.getData("text/plain"));
      } catch {
        return;
      }

      if (
        !draggedItem ||
        !["image", "text", "shape"].includes(draggedItem.type)
      ) {
        return;
      }

      const draggedIndex = layerOrder.findIndex(
        (entry) =>
          entry.type === draggedItem.type && entry.id === draggedItem.id,
      );

      const targetIndex = layerOrder.findIndex(
        (entry) => entry.type === item.type && entry.id === item.id,
      );

      if (draggedIndex === -1 || targetIndex === -1) return;
      if (draggedIndex === targetIndex) return;

      // Remove dragged layer.
      const [draggedLayer] = layerOrder.splice(draggedIndex, 1);

      // Insert at the target position.
      layerOrder.splice(targetIndex, 0, draggedLayer);

      // Check clipping relationships after reordering.
      layerOrder.forEach((entry) => {
        const layer = getLayerByOrderItem(entry);

        if (!layer || layer.clipToLayerId === null) return;

        const index = layerOrder.findIndex(
          (item) => item.type === entry.type && item.id === entry.id,
        );

        const baseItem = index > 0 ? layerOrder[index - 1] : null;

        if (
          !baseItem ||
          baseItem.id !== layer.clipToLayerId ||
          baseItem.type !== layer.clipToLayerType
        ) {
          layer.clipToLayerId = null;
          layer.clipToLayerType = null;
        }
      });

      renderCanvas();
      updateLayersPanel();
    });

    // ========================================
    // THUMBNAIL
    // ========================================

    const thumbnail = document.createElement("canvas");

    thumbnail.className = "layer-thumbnail";
    thumbnail.width = 84;
    thumbnail.height = 84;

    const thumbnailCtx = thumbnail.getContext("2d");

    thumbnailCtx.fillStyle = "#252525";
    thumbnailCtx.fillRect(0, 0, 84, 84);

    if (isText) {
      thumbnailCtx.fillStyle = "#ffffff";
      thumbnailCtx.font = "bold 38px Arial";
      thumbnailCtx.textAlign = "center";
      thumbnailCtx.textBaseline = "middle";
      thumbnailCtx.fillText("T", 42, 42);
    } else if (isShape) {
      const shape = layer.shape;

      thumbnailCtx.strokeStyle = shape.color;
      thumbnailCtx.lineWidth = Math.max(2, shape.size);
      thumbnailCtx.lineCap = "round";

      thumbnailCtx.beginPath();

      if (shape.shape === "rectangle") {
        thumbnailCtx.rect(12, 12, 60, 60);
      } else if (shape.shape === "circle" || shape.shape === "ellipse") {
        thumbnailCtx.ellipse(42, 42, 30, 30, 0, 0, Math.PI * 2);
      } else if (shape.shape === "line") {
        thumbnailCtx.moveTo(12, 12);
        thumbnailCtx.lineTo(72, 72);
      } else if (shape.shape === "arrow") {
        thumbnailCtx.moveTo(12, 42);
        thumbnailCtx.lineTo(72, 42);
        thumbnailCtx.moveTo(55, 27);
        thumbnailCtx.lineTo(72, 42);
        thumbnailCtx.lineTo(55, 57);
      }

      thumbnailCtx.stroke();
    } else if (layer.image) {
      const scale = Math.min(84 / layer.image.width, 84 / layer.image.height);

      const width = layer.image.width * scale;
      const height = layer.image.height * scale;

      thumbnailCtx.drawImage(
        layer.image,
        (84 - width) / 2,
        (84 - height) / 2,
        width,
        height,
      );
    }

    // ========================================
    // LAYER INFORMATION
    // ========================================

    const layerInfo = document.createElement("div");
    layerInfo.className = "layer-info";

    const layerName = document.createElement("div");
    layerName.className = "layer-name";
    layerName.textContent = layer.name;

    const layerType = document.createElement("div");
    layerType.className = "layer-type";
    layerType.textContent = isText ? "TEXT" : isShape ? "SHAPE" : "IMAGE";

    layerInfo.appendChild(layerName);
    layerInfo.appendChild(layerType);

    // ========================================
    // LAYER SELECTION
    // ========================================
    layerItem.addEventListener("click", () => {
      if (isText) {
        selectedShapeLayer = null;
        selectedShapeLayerId = null;

        selectedTextLayerId = layer.id;
        selectedTextLayer = layer;
        selectedTextAction = layer.action;

        selectedImage = false;

        syncTextSettingsFromSelection(layer.action);

        selectTool("move");
        updateToolSettingsVisibility("move");
      } else if (isShape) {
        selectedTextAction = null;
        selectedTextLayer = null;
        selectedTextLayerId = null;

        selectedImage = false;

        selectedShapeLayer = layer;
        selectedShapeLayerId = layer.id;

        selectTool("move");
        updateToolSettingsVisibility("move");
      } else {
        selectedShapeLayer = null;
        selectedShapeLayerId = null;

        selectedTextAction = null;
        selectedTextLayer = null;
        selectedTextLayerId = null;

        selectedImage = true;

        selectImageLayer(layer);
      }

      renderCanvas();
      updateLayersPanel();
      updateLayerOptionsPopup(layer);
    });

    // ========================================
    // VISIBILITY BUTTON
    // ========================================

    const visibilityButton = document.createElement("button");

    visibilityButton.type = "button";
    visibilityButton.className = "layer-visibility";

    visibilityButton.innerHTML = layer.visible
      ? '<i class="bi bi-eye"></i>'
      : '<i class="bi bi-eye-slash"></i>';

    visibilityButton.title = layer.visible ? "Hide layer" : "Show layer";

    visibilityButton.addEventListener("click", (event) => {
      event.stopPropagation();

      layer.visible = !layer.visible;

      renderCanvas();
      updateLayersPanel();
    });

    // ========================================
    // DELETE BUTTON
    // ========================================

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.className = "layer-delete";
    deleteButton.title = "Delete layer";

    deleteButton.innerHTML = '<i class="bi bi-trash"></i>';

    deleteButton.addEventListener("click", (event) => {
      event.stopPropagation();

      const confirmed = confirm(`Delete layer "${layer.name}"?`);

      if (!confirmed) return;

      if (isText) {
        deleteTextLayer(layer.id);
      } else if (isShape) {
        deleteShapeLayer(layer.id);
      } else {
        deleteImageLayer(layer.id);
      }
    });

    // ========================================
    // ADD ELEMENTS
    // ========================================

    layerItem.appendChild(thumbnail);
    layerItem.appendChild(layerInfo);
    layerItem.appendChild(visibilityButton);
    layerItem.appendChild(deleteButton);

    layersList.appendChild(layerItem);
  });
}

// ========================================
// RESTORE MASK INITIALIZATION
// ========================================

function initializeRestoreMask(width, height) {
  restoreMaskCanvas = document.createElement("canvas");
  restoreMaskCanvas.width = width;
  restoreMaskCanvas.height = height;

  restoreMaskCtx = restoreMaskCanvas.getContext("2d");

  restoreLayerCanvas = document.createElement("canvas");
  restoreLayerCanvas.width = width;
  restoreLayerCanvas.height = height;

  restoreLayerCtx = restoreLayerCanvas.getContext("2d");
}

// ========================================
// DRAW RESTORE MASK SEGMENT
// ========================================

function drawRestoreMaskSegment(from, to, layer, brushSize) {
  if (!layer || !layer.restoreMaskCtx || !layer.restoreMaskCanvas) {
    return;
  }

  const scaleX = layer.restoreMaskCanvas.width / layer.width;
  const scaleY = layer.restoreMaskCanvas.height / layer.height;

  const brushWidth = brushSize * ((scaleX + scaleY) / 2);
  const maskCtx = layer.restoreMaskCtx;

  maskCtx.save();
  maskCtx.globalCompositeOperation = "source-over";
  maskCtx.fillStyle = "#ffffff";
  maskCtx.strokeStyle = "#ffffff";
  maskCtx.lineWidth = brushWidth;
  maskCtx.lineCap = "round";
  maskCtx.lineJoin = "round";

  maskCtx.beginPath();
  maskCtx.arc(from.x, from.y, brushWidth / 2, 0, Math.PI * 2);
  maskCtx.fill();

  maskCtx.beginPath();
  maskCtx.moveTo(from.x, from.y);
  maskCtx.lineTo(to.x, to.y);
  maskCtx.stroke();

  maskCtx.restore();
}

// ========================================
// DRAW RESTORE BRUSH
// ========================================

function drawRestoreStroke(
  from,
  to,
  layer,
  brushSizeOverride = restoreBrushSize,
) {
  if (!layer || !layer.restoreMaskCanvas || !layer.restoreMaskCtx) {
    return;
  }

  const scaleX = layer.restoreMaskCanvas.width / layer.width;
  const scaleY = layer.restoreMaskCanvas.height / layer.height;

  const maskFrom = {
    x: (from.x - layer.x) * scaleX,
    y: (from.y - layer.y) * scaleY,
  };

  const maskTo = {
    x: (to.x - layer.x) * scaleX,
    y: (to.y - layer.y) * scaleY,
  };

  drawRestoreMaskSegment(maskFrom, maskTo, layer, brushSizeOverride);
}

// ========================================
// RESTORE BRUSH HISTORY HELPERS
// ========================================

function getRestoreMaskPoint(position, layer) {
  return {
    x: (position.x - layer.x) * (layer.restoreMaskCanvas.width / layer.width),

    y: (position.y - layer.y) * (layer.restoreMaskCanvas.height / layer.height),
  };
}

function getRestoreCanvasPoint(point, layer) {
  return {
    x: layer.x + point.x * (layer.width / layer.restoreMaskCanvas.width),

    y: layer.y + point.y * (layer.height / layer.restoreMaskCanvas.height),
  };
}

function rebuildRestoreMask(layerId) {
  const layer = imageLayers.find((item) => item.id === layerId);

  if (!layer || !layer.restoreMaskCanvas || !layer.restoreMaskCtx) {
    return;
  }

  const maskCtx = layer.restoreMaskCtx;

  // Clear the complete restore mask.
  maskCtx.clearRect(
    0,
    0,
    layer.restoreMaskCanvas.width,
    layer.restoreMaskCanvas.height,
  );

  // Replay only the restore strokes that still exist in history.
  drawingActions.forEach((action) => {
    if (
      action.type !== "restoreStroke" ||
      action.layerId !== layerId ||
      !action.points ||
      action.points.length === 0
    ) {
      return;
    }

    const points = action.points;

    if (points.length === 1) {
      drawRestoreMaskSegment(points[0], points[0], layer, action.size);

      return;
    }

    for (let i = 1; i < points.length; i++) {
      drawRestoreMaskSegment(points[i - 1], points[i], layer, action.size);
    }
  });
}

// ========================================
// TEXT PROPERTY HELPERS
// ========================================

function copyTextProperties(action) {
  return {
    x: action.x,
    y: action.y,
    size: action.size,
    text: action.text,
    color: action.color,
    font: action.font,
    bold: action.bold || false,
    italic: action.italic || false,
    align: action.align || "left",
  };
}

function applyTextProperties(action, properties) {
  Object.assign(action, properties);
}

// ========================================
// TEXT FONT HELPER
// ========================================

function getTextFont(action) {
  const weight = action.bold ? "bold" : "normal";
  const style = action.italic ? "italic" : "normal";

  return `${style} ${weight} ${action.size}px "${action.font}"`;
}

// ========================================
// TEXT BOUNDS
// ========================================
function getTextBounds(action, customSize = null) {
  if (!action || !action.text) {
    return { x: 0, y: 0, width: 0, height: 0 };
  }

  const size = customSize || action.size;
  const padding = size * 0.1;

  drawingCtx.save();

  drawingCtx.font = getTextFont({
    ...action,
    size,
  });

  drawingCtx.textBaseline = "top";
  drawingCtx.textAlign = "left";

  const lines = action.text.split("\n");
  const lineHeight = size * 1.2;

  let maxWidth = 0;
  let minY = Infinity;
  let maxY = -Infinity;

  lines.forEach((line, index) => {
    const metrics = drawingCtx.measureText(line);

    maxWidth = Math.max(maxWidth, metrics.width);

    const lineY = index * lineHeight + size * 0.05;

    const ascent = Number.isFinite(metrics.actualBoundingBoxAscent)
      ? metrics.actualBoundingBoxAscent
      : -size * 0.8;

    const descent = Number.isFinite(metrics.actualBoundingBoxDescent)
      ? metrics.actualBoundingBoxDescent
      : size * 0.2;

    minY = Math.min(minY, lineY - ascent);
    maxY = Math.max(maxY, lineY + descent);
  });

  drawingCtx.restore();

  return {
    x: action.x - padding,
    y: action.y + minY - padding,
    width: Math.max(maxWidth, size * 0.15) + padding * 2,
    height: maxY - minY + padding * 2,
  };
}

// ========================================
// SYNC SELECTED TEXT WITH TEXT SETTINGS
// ========================================

function syncTextSettingsFromSelection(action) {
  if (!action) return;

  // Update application variables

  textContent = action.text;
  textSize = action.size;
  textColor = action.color;
  textFont = action.font;

  textBold = action.bold || false;
  textItalic = action.italic || false;
  textAlign = action.align || "left";

  // Update content input

  if (textContentInput) {
    textContentInput.value = action.text;
  }

  // Update font size

  if (textSizeInput) {
    textSizeInput.value = Math.round(action.size);
  }

  if (textSizeValue) {
    textSizeValue.textContent = `${action.size} px`;
  }

  // Update color

  if (textColorInput) {
    textColorInput.value = action.color;
  }

  // Update font family

  if (textFontInput) {
    textFontInput.value = action.font;
  }

  // Update bold, italic and alignment buttons

  updateTextStyleButtons();
}

// ========================================
// CLEAR SELECTED TEXT SETTINGS
// ========================================

function resetTextSettingsToDefaults() {
  textContent = textContentInput?.value || "";
  textSize = Number(textSizeInput?.value || 40);
  textColor = textColorInput?.value || "#ffffff";
  textFont = textFontInput?.value || "Arial";

  textBold = false;
  textItalic = false;
  textAlign = "left";

  updateTextStyleButtons();
}

// ========================================
// TOOL SETTINGS VISIBILITY
// ========================================

function updateToolSettingsVisibility(tool) {
  // RESTORE BRUSH SETTINGS
  const showRestore = tool === "restore";

  if (restoreSettings) {
    restoreSettings.style.display = showRestore ? "flex" : "none";
  }

  // BRUSH SETTINGS
  const showBrush = tool === "brush";

  if (brushSettings) {
    brushSettings.style.display = showBrush ? "flex" : "none";
  }

  // ERASER SETTINGS
  const showEraser = tool === "eraser";

  if (eraserSettings) {
    eraserSettings.style.display = showEraser ? "flex" : "none";
  }

  // SHAPES SETTINGS
  const showShapes = tool === "shapes";

  if (shapesSettings) {
    shapesSettings.style.display = showShapes ? "flex" : "none";
  }

  // CROP SETTINGS
  const showCrop = tool === "crop";

  const selectedLayer = imageLayers.find(
    (layer) => layer.id === selectedImageLayerId,
  );

  const hasAnyLayer = layerOrder.length > 0;

  const hasSelectedImportedImage = Boolean(
    selectedImage &&
    selectedLayer &&
    selectedLayer.image &&
    !selectedLayer.isEmptyLayer,
  );

  const showCropSettings =
    showCrop && (!hasAnyLayer || hasSelectedImportedImage);

  const showCropMessage = showCrop && hasAnyLayer && !hasSelectedImportedImage;

  if (cropSettings) {
    cropSettings.style.display = showCropSettings ? "flex" : "none";
  }

  const cropImageMessage = document.getElementById("cropImageMessage");

  if (cropImageMessage) {
    cropImageMessage.style.display = showCropMessage ? "flex" : "none";
  }

  // ========================================
  // MARQUEE SETTINGS
  // ========================================

  const showMarquee = tool === "marquee";

  const showMarqueeSettings = showMarquee && hasSelectedImportedImage;

  const showMarqueeMessage = showMarquee && !hasSelectedImportedImage;

  if (marqueeSettings) {
    marqueeSettings.style.display = showMarqueeSettings ? "flex" : "none";
  }

  if (cropImageMessage) {
    cropImageMessage.style.display =
      showCropMessage || showMarqueeMessage ? "flex" : "none";
  }

  // TEXT SETTINGS
  const showText =
    tool === "text" || (tool === "move" && selectedTextAction !== null);

  if (textSettings) {
    textSettings.style.display = showText ? "flex" : "none";
  }

  // EMPTY MESSAGE
  const hasVisibleSettings =
    showRestore ||
    showBrush ||
    showEraser ||
    showShapes ||
    showCrop ||
    showMarquee ||
    showText;

  const toolOptionsEmpty = document.getElementById("toolOptionsEmpty");

  if (toolOptionsEmpty) {
    toolOptionsEmpty.style.display = hasVisibleSettings ? "none" : "block";
  }
}

// ========================================
// CREATE CANVAS
// ========================================

function createCanvas(width, height) {
  if (
    !Number.isInteger(width) ||
    !Number.isInteger(height) ||
    width < 1 ||
    height < 1 ||
    width > 8000 ||
    height > 8000
  ) {
    alert("Canvas dimensions must be between 1 and 8000 pixels.");
    return;
  }

  if (width * height > 32000000) {
    alert("This canvas is too large. Please use a smaller size.");
    return;
  }

  if (textEditor) {
    cancelInlineTextEditor();
  }

  canvas.width = width;
  canvas.height = height;

  drawingCanvas.width = width;
  drawingCanvas.height = height;

  widthInput.value = width;
  heightInput.value = height;

  canvasCreated = true;

  // Reset all image layers when creating a new canvas.
  imageLayers = [];
  selectedImageLayerId = null;
  nextImageLayerId = 1;

  importedImage = null;
  originalImage = null;

  restoreMaskCanvas = null;
  restoreMaskCtx = null;

  restoreLayerCanvas = null;
  restoreLayerCtx = null;

  backgroundRemoved = false;
  restoring = false;
  restoreLastPoint = null;

  selectedImage = false;
  resizingImage = false;
  dragging = false;

  drawingActions = [];
  redoStack = [];
  activeStroke = null;
  activeRestoreStroke = null;

  selectedTextAction = null;

  draggingText = false;
  resizingText = false;

  textContentBefore = null;
  textContentEditingAction = null;

  imageX = 0;
  imageY = 0;
  imageWidth = 0;
  imageHeight = 0;

  emptyWorkspace.hidden = true;
  canvasStage.hidden = false;

  document.getElementById("documentName").textContent = "Untitled Project";

  canvasInfo.textContent = `${width} × ${height} PX`;
  imageInfo.textContent = "No image imported yet.";

  updateToolSettingsVisibility(currentTool);

  // Automatically create the first blank layer.
  createEmptyImageLayer();

  renderCanvas();
  updateLayersPanel();
  fitCanvas();

  updateBrushCursor();
}

// ========================================
// TEXT SELECTION OVERLAY
// ========================================

function drawTextSelection() {
  if (
    !selectedTextAction ||
    (currentTool !== "move" && currentTool !== "text") ||
    textEditor
  ) {
    return;
  }

  const bounds = getTextBounds(selectedTextAction);

  const handleSize = 8 / zoom;

  ctx.save();

  ctx.strokeStyle = "#c69b55";
  ctx.lineWidth = 1 / zoom;
  ctx.setLineDash([5 / zoom, 4 / zoom]);

  ctx.strokeRect(bounds.x, bounds.y, bounds.width, bounds.height);

  ctx.setLineDash([]);

  const positions = [
    [bounds.x, bounds.y],
    [bounds.x + bounds.width, bounds.y],
    [bounds.x, bounds.y + bounds.height],
    [bounds.x + bounds.width, bounds.y + bounds.height],
  ];

  positions.forEach(([x, y]) => {
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#c69b55";
    ctx.lineWidth = 1 / zoom;

    ctx.fillRect(
      x - handleSize / 2,
      y - handleSize / 2,
      handleSize,
      handleSize,
    );

    ctx.strokeRect(
      x - handleSize / 2,
      y - handleSize / 2,
      handleSize,
      handleSize,
    );
  });

  ctx.restore();
}

// ========================================
// DRAW MARQUEE SELECTION
// ========================================

function drawMarqueeSelection() {
  if (currentTool !== "marquee" || !marqueeSelection) {
    return;
  }

  const { x, y, width, height } = marqueeSelection;

  if (width <= 0 || height <= 0) return;

  ctx.save();

  ctx.beginPath();

  // RECTANGLE OR ELLIPSE SELECTION
  if (marqueeType === "ellipse") {
    ctx.ellipse(
      x + width / 2,
      y + height / 2,
      width / 2,
      height / 2,
      0,
      0,
      Math.PI * 2,
    );
  } else {
    ctx.rect(x, y, width, height);
  }

  // Selection highlight.
  ctx.fillStyle = "rgba(198, 155, 85, 0.08)";
  ctx.fill();

  // Dark outline.
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 2 / zoom;
  ctx.setLineDash([5 / zoom, 5 / zoom]);
  ctx.stroke();

  // White dashed outline.
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1 / zoom;
  ctx.lineDashOffset = 5 / zoom;
  ctx.stroke();

  ctx.restore();
}

// ========================================
// IMAGE SELECTION OVERLAY
// ========================================

function drawImageSelection() {
  if (!selectedImage || !importedImage || currentTool !== "move") {
    return;
  }

  const handleSize = 10 / zoom;

  ctx.save();

  // Selection border
  ctx.strokeStyle = "#c69b55";
  ctx.lineWidth = 1 / zoom;
  ctx.setLineDash([5 / zoom, 4 / zoom]);

  ctx.strokeRect(imageX, imageY, imageWidth, imageHeight);

  ctx.setLineDash([]);

  // Four corner handles
  const handles = [
    [imageX, imageY],
    [imageX + imageWidth, imageY],
    [imageX, imageY + imageHeight],
    [imageX + imageWidth, imageY + imageHeight],
  ];

  handles.forEach(([x, y]) => {
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#c69b55";
    ctx.lineWidth = 1 / zoom;

    ctx.fillRect(
      x - handleSize / 2,
      y - handleSize / 2,
      handleSize,
      handleSize,
    );

    ctx.strokeRect(
      x - handleSize / 2,
      y - handleSize / 2,
      handleSize,
      handleSize,
    );
  });

  ctx.restore();
}

// ========================================
// SHAPE SELECTION OVERLAY
// ========================================

function drawShapeSelection() {
  if (
    !selectedShapeLayer ||
    !selectedShapeLayer.visible ||
    !selectedShapeLayer.shape ||
    currentTool !== "move"
  ) {
    return;
  }

  const shape = selectedShapeLayer.shape;

  const left = Math.min(shape.startX, shape.endX);
  const right = Math.max(shape.startX, shape.endX);
  const top = Math.min(shape.startY, shape.endY);
  const bottom = Math.max(shape.startY, shape.endY);

  const width = right - left;
  const height = bottom - top;

  const handleSize = 10 / zoom;

  ctx.save();

  // Selection border
  ctx.strokeStyle = "#c69b55";
  ctx.lineWidth = 1 / zoom;
  ctx.setLineDash([5 / zoom, 4 / zoom]);

  ctx.strokeRect(left, top, width, height);

  ctx.setLineDash([]);

  // Four corner handles
  const handles = [
    [left, top],
    [right, top],
    [left, bottom],
    [right, bottom],
  ];

  handles.forEach(([x, y]) => {
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#c69b55";
    ctx.lineWidth = 1 / zoom;

    ctx.fillRect(
      x - handleSize / 2,
      y - handleSize / 2,
      handleSize,
      handleSize,
    );

    ctx.strokeRect(
      x - handleSize / 2,
      y - handleSize / 2,
      handleSize,
      handleSize,
    );
  });

  ctx.restore();
}

// ========================================
// IMAGE RESIZE HANDLE DETECTION
// ========================================

function getImageResizeHandle(position) {
  if (!selectedImage || !importedImage) return null;

  const hitSize = 12 / zoom;

  const handles = {
    nw: { x: imageX, y: imageY },
    ne: { x: imageX + imageWidth, y: imageY },
    sw: { x: imageX, y: imageY + imageHeight },
    se: {
      x: imageX + imageWidth,
      y: imageY + imageHeight,
    },
  };

  for (const [name, point] of Object.entries(handles)) {
    const distance = Math.hypot(position.x - point.x, position.y - point.y);

    if (distance <= hitSize) {
      return name;
    }
  }

  return null;
}

// ========================================
// SHAPE RESIZE HANDLE DETECTION
// ========================================

function getShapeResizeHandle(position) {
  if (!selectedShapeLayer || !selectedShapeLayer.shape) return null;

  const shape = selectedShapeLayer.shape;

  const left = Math.min(shape.startX, shape.endX);
  const right = Math.max(shape.startX, shape.endX);
  const top = Math.min(shape.startY, shape.endY);
  const bottom = Math.max(shape.startY, shape.endY);

  const hitSize = 12 / zoom;

  const handles = {
    nw: { x: left, y: top },
    ne: { x: right, y: top },
    sw: { x: left, y: bottom },
    se: { x: right, y: bottom },
  };

  for (const [name, point] of Object.entries(handles)) {
    const distance = Math.hypot(position.x - point.x, position.y - point.y);

    if (distance <= hitSize) {
      return name;
    }
  }

  return null;
}

// ========================================
// START SHAPE RESIZING
// ========================================

function startShapeResize(handle) {
  if (!selectedShapeLayer) return;

  const shape = selectedShapeLayer.shape;

  resizingShape = true;
  draggingShape = false;

  shapeResizeHandle = handle;

  shapeResizeBefore = {
    startX: shape.startX,
    startY: shape.startY,
    endX: shape.endX,
    endY: shape.endY,
  };

  // Keep the opposite corner fixed.
  const left = Math.min(shape.startX, shape.endX);
  const right = Math.max(shape.startX, shape.endX);
  const top = Math.min(shape.startY, shape.endY);
  const bottom = Math.max(shape.startY, shape.endY);

  if (handle === "se") {
    shapeResizeAnchor = { x: left, y: top };
  } else if (handle === "nw") {
    shapeResizeAnchor = { x: right, y: bottom };
  } else if (handle === "ne") {
    shapeResizeAnchor = { x: left, y: bottom };
  } else {
    shapeResizeAnchor = { x: right, y: top };
  }
}

// ========================================
// UPDATE SHAPE RESIZING
// ========================================

function updateShapeResize(position) {
  if (!shapeResizeAnchor || !shapeResizeHandle || !selectedShapeLayer) {
    return;
  }

  const shape = selectedShapeLayer.shape;
  const anchor = shapeResizeAnchor;

  // Keep the opposite corner fixed.
  shape.startX = anchor.x;
  shape.startY = anchor.y;

  shape.endX = position.x;
  shape.endY = position.y;

  renderCanvas();
}

// ========================================
// START IMAGE RESIZING
// ========================================

function startImageResize(handle) {
  resizingImage = true;
  dragging = false;

  imageResizeHandle = handle;

  imageResizeBefore = {
    x: imageX,
    y: imageY,
    width: imageWidth,
    height: imageHeight,
  };

  // Opposite corner remains fixed
  if (handle === "se") {
    imageResizeAnchor = {
      x: imageX,
      y: imageY,
    };
  } else if (handle === "nw") {
    imageResizeAnchor = {
      x: imageX + imageWidth,
      y: imageY + imageHeight,
    };
  } else if (handle === "ne") {
    imageResizeAnchor = {
      x: imageX,
      y: imageY + imageHeight,
    };
  } else {
    imageResizeAnchor = {
      x: imageX + imageWidth,
      y: imageY,
    };
  }

  imageResizeStartWidth = imageWidth;
}

// ========================================
// UPDATE IMAGE RESIZING
// ========================================

function updateImageResize(position) {
  if (!imageResizeAnchor || !imageResizeHandle) return;

  let newWidth;
  let newHeight;

  const aspectRatio = importedImage.width / importedImage.height;

  const anchor = imageResizeAnchor;

  // Calculate width based on the dragged corner
  if (imageResizeHandle === "se" || imageResizeHandle === "ne") {
    newWidth = position.x - anchor.x;
  } else {
    newWidth = anchor.x - position.x;
  }

  // Prevent negative dimensions and extremely small images
  newWidth = Math.max(10, Math.abs(newWidth));

  // Preserve the original image proportions
  newHeight = newWidth / aspectRatio;

  imageWidth = newWidth;
  imageHeight = newHeight;

  // Position based on the fixed opposite corner
  if (imageResizeHandle === "se") {
    imageX = anchor.x;
    imageY = anchor.y;
  } else if (imageResizeHandle === "nw") {
    imageX = anchor.x - imageWidth;
    imageY = anchor.y - imageHeight;
  } else if (imageResizeHandle === "ne") {
    imageX = anchor.x;
    imageY = anchor.y - imageHeight;
  } else {
    imageX = anchor.x - imageWidth;
    imageY = anchor.y;
  }

  renderCanvas();
}

// ========================================
// CROP SELECTION HELPERS
// ========================================

function clampCropPoint(position) {
  return {
    x: Math.max(0, Math.min(canvas.width, position.x)),
    y: Math.max(0, Math.min(canvas.height, position.y)),
  };
}

// ========================================
// MAGNETIC CROP - EDGE ANALYSIS
// ========================================

let magneticAnalysisCanvas = null;
let magneticAnalysisCtx = null;

// ========================================
// PREPARE MAGNETIC EDGE ANALYSIS
// ========================================

function prepareMagneticAnalysis() {
  magneticAnalysisCanvas = document.createElement("canvas");

  magneticAnalysisCanvas.width = canvas.width;
  magneticAnalysisCanvas.height = canvas.height;

  magneticAnalysisCtx = magneticAnalysisCanvas.getContext("2d", {
    willReadFrequently: true,
  });

  if (!magneticAnalysisCtx) {
    return false;
  }

  magneticAnalysisCtx.clearRect(
    0,
    0,
    magneticAnalysisCanvas.width,
    magneticAnalysisCanvas.height,
  );

  const target = cropTargetInput?.value || "canvas";

  // Analyse only the selected image layer.
  if (target === "image") {
    const layer = getSelectedImageLayer();

    if (!layer || !layer.image) {
      return false;
    }

    magneticAnalysisCtx.drawImage(
      layer.image,
      layer.x,
      layer.y,
      layer.width,
      layer.height,
    );

    // Respect the existing image mask.
    if (layer.shapeMaskCanvas) {
      magneticAnalysisCtx.globalCompositeOperation = "destination-in";

      magneticAnalysisCtx.drawImage(
        layer.shapeMaskCanvas,
        layer.x,
        layer.y,
        layer.width,
        layer.height,
      );

      magneticAnalysisCtx.globalCompositeOperation = "source-over";
    }
  } else {
    // Analyse the complete visible canvas.
    magneticAnalysisCtx.drawImage(canvas, 0, 0);
  }

  return true;
}

// ========================================
// FIND NEAREST IMAGE EDGE
// ========================================

function findMagneticEdge(position) {
  if (!magneticAnalysisCtx) {
    return clampCropPoint(position);
  }

  const sensitivity = Number(magneticSensitivityInput?.value || 50);

  // Higher sensitivity searches a wider area.
  const searchRadius = Math.round(4 + (sensitivity / 100) * 16);

  const center = clampCropPoint(position);

  const startX = Math.max(0, Math.floor(center.x - searchRadius));
  const startY = Math.max(0, Math.floor(center.y - searchRadius));

  const endX = Math.min(canvas.width, Math.ceil(center.x + searchRadius + 1));

  const endY = Math.min(canvas.height, Math.ceil(center.y + searchRadius + 1));

  const sampleWidth = endX - startX;
  const sampleHeight = endY - startY;

  if (sampleWidth < 3 || sampleHeight < 3) {
    return center;
  }

  const imageData = magneticAnalysisCtx.getImageData(
    startX,
    startY,
    sampleWidth,
    sampleHeight,
  );

  const { data, width, height } = imageData;

  if (width < 3 || height < 3 || !data || data.length === 0) {
    return center;
  }

  // Convert pixels into grayscale values.
  const gray = new Float32Array(width * height);

  for (let i = 0; i < width * height; i++) {
    const index = i * 4;

    const alpha = data[index + 3] / 255;

    gray[i] =
      (data[index] * 0.299 +
        data[index + 1] * 0.587 +
        data[index + 2] * 0.114) *
      alpha;
  }

  let bestPoint = center;
  let strongestEdge = -Infinity;

  // Sensitivity controls how strongly nearby edges are preferred.
  const distancePenalty = 3 - (sensitivity / 100) * 2;

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const index = y * width + x;

      // Sobel edge detection.
      const gx =
        -gray[index - width - 1] +
        gray[index - width + 1] -
        2 * gray[index - 1] +
        2 * gray[index + 1] -
        gray[index + width - 1] +
        gray[index + width + 1];

      const gy =
        -gray[index - width - 1] -
        2 * gray[index - width] -
        gray[index - width + 1] +
        gray[index + width - 1] +
        2 * gray[index + width] +
        gray[index + width + 1];

      const edgeStrength = Math.hypot(gx, gy);

      const distance = Math.hypot(startX + x - center.x, startY + y - center.y);

      const score = edgeStrength - distance * distancePenalty;

      if (score > strongestEdge) {
        strongestEdge = score;

        bestPoint = {
          x: startX + x,
          y: startY + y,
        };
      }
    }
  }

  return clampCropPoint(bestPoint);
}

// ========================================
// SMOOTH MAGNETIC CROP POINT
// ========================================

function smoothMagneticCropPoint(previousPoint, newPoint) {
  if (!previousPoint) {
    return newPoint;
  }

  const smoothing = 0.35;

  const smoothedPoint = {
    x: previousPoint.x + (newPoint.x - previousPoint.x) * smoothing,
    y: previousPoint.y + (newPoint.y - previousPoint.y) * smoothing,
  };

  // Avoid adding nearly identical points.
  const distance = Math.hypot(
    smoothedPoint.x - previousPoint.x,
    smoothedPoint.y - previousPoint.y,
  );

  if (distance < 1.5) {
    return previousPoint;
  }

  return smoothedPoint;
}

// ========================================
// CHECK MAGNETIC SELECTION CLOSURE
// ========================================

function isMagneticSelectionClosed() {
  if (magneticCropSelection.length < 3) {
    return false;
  }

  const firstPoint = magneticCropSelection[0];
  const lastPoint = magneticCropSelection[magneticCropSelection.length - 1];

  const distance = Math.hypot(
    lastPoint.x - firstPoint.x,
    lastPoint.y - firstPoint.y,
  );

  return distance <= 25;
}

// Return normalized crop boundaries.
function getCropBounds() {
  if (!cropSelection) return null;

  return {
    x: Math.min(cropSelection.x, cropSelection.x + cropSelection.width),
    y: Math.min(cropSelection.y, cropSelection.y + cropSelection.height),
    width: Math.abs(cropSelection.width),
    height: Math.abs(cropSelection.height),
  };
}

// Detect the four crop selection handles.
function getCropResizeHandle(position) {
  const bounds = getCropBounds();

  if (!bounds || !cropSelectionComplete) return null;

  const hitSize = 14 / zoom;

  const handles = {
    nw: { x: bounds.x, y: bounds.y },
    ne: { x: bounds.x + bounds.width, y: bounds.y },
    sw: { x: bounds.x, y: bounds.y + bounds.height },
    se: { x: bounds.x + bounds.width, y: bounds.y + bounds.height },
  };

  for (const [name, point] of Object.entries(handles)) {
    if (Math.hypot(position.x - point.x, position.y - point.y) <= hitSize) {
      return name;
    }
  }

  return null;
}

// Draw the crop selection overlay.
function drawCropSelection() {
  if (
    currentTool !== "crop" ||
    !cropSelection ||
    (!cropSelectionComplete && !cropSelecting && !cropResizeHandle)
  ) {
    return;
  }

  const bounds = getCropBounds();

  if (!bounds || bounds.width <= 0 || bounds.height <= 0) return;

  const { x, y, width, height } = bounds;

  ctx.save();

  // Darken everything outside the crop selection.
  ctx.fillStyle = "rgba(0, 0, 0, 0.55)";

  ctx.fillRect(0, 0, canvas.width, y);

  ctx.fillRect(0, y + height, canvas.width, canvas.height - (y + height));

  ctx.fillRect(0, y, x, height);

  ctx.fillRect(x + width, y, canvas.width - (x + width), height);

  // Crop border.
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.5 / zoom;
  ctx.setLineDash([7 / zoom, 4 / zoom]);

  ctx.strokeRect(x, y, width, height);

  ctx.setLineDash([]);

  // Corner handles.
  const handleSize = 10 / zoom;

  const handles = [
    [x, y],
    [x + width, y],
    [x, y + height],
    [x + width, y + height],
  ];

  handles.forEach(([handleX, handleY]) => {
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#c69b55";
    ctx.lineWidth = 1.5 / zoom;

    ctx.fillRect(
      handleX - handleSize / 2,
      handleY - handleSize / 2,
      handleSize,
      handleSize,
    );

    ctx.strokeRect(
      handleX - handleSize / 2,
      handleY - handleSize / 2,
      handleSize,
      handleSize,
    );
  });

  ctx.restore();
}

// ========================================
// SHAPE CROP - CREATE SHAPE PATH
// ========================================

function traceShapeCropPath(context, bounds, shapeType, customPoints = []) {
  if (!context || !bounds) return false;

  const { x, y, width, height } = bounds;

  if (width <= 0 || height <= 0) return false;

  const centerX = x + width / 2;
  const centerY = y + height / 2;

  context.beginPath();

  // CIRCLE
  if (shapeType === "circle") {
    const radius = Math.min(width, height) / 2;

    context.arc(centerX, centerY, radius, 0, Math.PI * 2);
  }

  // ELLIPSE
  else if (shapeType === "ellipse") {
    context.ellipse(centerX, centerY, width / 2, height / 2, 0, 0, Math.PI * 2);
  }

  // TRIANGLE
  else if (shapeType === "triangle") {
    context.moveTo(centerX, y);
    context.lineTo(x + width, y + height);
    context.lineTo(x, y + height);
    context.closePath();
  }

  // STAR
  else if (shapeType === "star") {
    const outerRadius = Math.min(width, height) / 2;
    const innerRadius = outerRadius * 0.42;

    for (let i = 0; i < 10; i++) {
      const angle = -Math.PI / 2 + (i * Math.PI) / 5;

      const radius = i % 2 === 0 ? outerRadius : innerRadius;

      const pointX = centerX + Math.cos(angle) * radius;
      const pointY = centerY + Math.sin(angle) * radius;

      if (i === 0) {
        context.moveTo(pointX, pointY);
      } else {
        context.lineTo(pointX, pointY);
      }
    }

    context.closePath();
  }

  // CUSTOM FREEHAND SHAPE
  else if (shapeType === "custom") {
    if (customPoints.length < 3) return false;

    context.moveTo(customPoints[0].x, customPoints[0].y);

    for (let i = 1; i < customPoints.length; i++) {
      context.lineTo(customPoints[i].x, customPoints[i].y);
    }

    context.closePath();
  } else {
    return false;
  }

  return true;
}

// ========================================
// CREATE CANVAS SHAPE CROP MASK
// ========================================

function createCanvasShapeCropMask(bounds, shapeType, customPoints = []) {
  if (!bounds || bounds.width <= 0 || bounds.height <= 0) {
    return null;
  }

  const maskCanvas = document.createElement("canvas");

  maskCanvas.width = Math.max(1, Math.ceil(bounds.width));
  maskCanvas.height = Math.max(1, Math.ceil(bounds.height));

  const maskCtx = maskCanvas.getContext("2d");

  if (!maskCtx) {
    return null;
  }

  maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);

  maskCtx.save();

  // Convert original canvas coordinates
  // into cropped mask coordinates.
  maskCtx.translate(-bounds.x, -bounds.y);

  const validPath = traceShapeCropPath(
    maskCtx,
    bounds,
    shapeType,
    customPoints,
  );

  if (validPath) {
    maskCtx.fillStyle = "#ffffff";
    maskCtx.fill();
  }

  maskCtx.restore();

  return validPath ? maskCanvas : null;
}

// ========================================
// MAGNETIC CROP - GET SELECTION BOUNDS
// ========================================

function getMagneticCropBounds() {
  if (!magneticCropSelectionComplete || magneticCropSelection.length < 3) {
    return null;
  }

  const xs = magneticCropSelection.map((point) => point.x);
  const ys = magneticCropSelection.map((point) => point.y);

  const left = Math.min(...xs);
  const top = Math.min(...ys);
  const right = Math.max(...xs);
  const bottom = Math.max(...ys);

  return {
    x: left,
    y: top,
    width: right - left,
    height: bottom - top,
  };
}

// ========================================
// APPLY IMAGE MAGNETIC CROP
// ========================================

function applyImageMagneticCrop() {
  const layer = getSelectedImageLayer();
  const bounds = getMagneticCropBounds();

  if (!layer || !layer.image || !bounds) {
    alert("Please select an image and create a magnetic selection first.");
    return;
  }

  if (bounds.width < cropMinimumSize || bounds.height < cropMinimumSize) {
    alert("The magnetic selection is too small.");
    return;
  }

  // Find overlap between selection and image.
  const left = Math.max(bounds.x, layer.x);
  const top = Math.max(bounds.y, layer.y);
  const right = Math.min(bounds.x + bounds.width, layer.x + layer.width);
  const bottom = Math.min(bounds.y + bounds.height, layer.y + layer.height);

  const visibleWidth = right - left;
  const visibleHeight = bottom - top;

  if (visibleWidth < cropMinimumSize || visibleHeight < cropMinimumSize) {
    alert("The magnetic selection does not overlap the selected image.");
    return;
  }

  const scaleX = (layer.image.naturalWidth || layer.image.width) / layer.width;
  const scaleY =
    (layer.image.naturalHeight || layer.image.height) / layer.height;

  const sourceX = (left - layer.x) * scaleX;
  const sourceY = (top - layer.y) * scaleY;
  const sourceWidth = visibleWidth * scaleX;
  const sourceHeight = visibleHeight * scaleY;

  const croppedImage = createCroppedCanvas(
    layer.image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
  );

  if (!croppedImage) {
    alert("Unable to crop this image.");
    return;
  }

  const cropX = croppedImage.x;
  const cropY = croppedImage.y;
  const cropWidth = croppedImage.width;
  const cropHeight = croppedImage.height;

  // Convert magnetic points into cropped image coordinates.
  const maskPoints = magneticCropSelection.map((point) => ({
    x: (point.x - layer.x) * scaleX - cropX,
    y: (point.y - layer.y) * scaleY - cropY,
  }));

  // Create magnetic mask.
  const newShapeMask = createCanvasShapeCropMask(
    {
      x: 0,
      y: 0,
      width: cropWidth,
      height: cropHeight,
    },
    "custom",
    maskPoints,
  );

  if (!newShapeMask) {
    alert("Unable to create the magnetic crop mask.");
    return;
  }

  // Save previous image state.
  const before = captureImageCropState(layer);

  // Preserve previous shape mask.
  if (layer.shapeMaskCanvas) {
    const previousMask = createCanvasCropCopy(
      layer.shapeMaskCanvas,
      cropX,
      cropY,
      cropWidth,
      cropHeight,
    );

    if (!previousMask) {
      alert("Unable to preserve the previous image mask.");
      return;
    }

    const maskCtx = newShapeMask.getContext("2d");
    maskCtx.globalCompositeOperation = "destination-in";
    maskCtx.drawImage(previousMask, 0, 0);
    maskCtx.globalCompositeOperation = "source-over";
  }

  // Crop original image.
  const croppedOriginal = layer.originalImage
    ? createCroppedCanvas(
        layer.originalImage,
        cropX,
        cropY,
        cropWidth,
        cropHeight,
      )
    : null;

  // Crop Restore Brush mask.
  const croppedRestoreMask = layer.restoreMaskCanvas
    ? createCroppedCanvas(
        layer.restoreMaskCanvas,
        cropX,
        cropY,
        cropWidth,
        cropHeight,
      )
    : null;

  layer.image = croppedImage.canvas;
  layer.originalImage = croppedOriginal ? croppedOriginal.canvas : null;

  if (croppedRestoreMask) {
    layer.restoreMaskCanvas = croppedRestoreMask.canvas;
    layer.restoreMaskCtx = croppedRestoreMask.canvas.getContext("2d");
  }

  layer.shapeMaskCanvas = newShapeMask;

  // Recreate Restore Brush output canvas.
  layer.restoreLayerCanvas = document.createElement("canvas");
  layer.restoreLayerCanvas.width = cropWidth;
  layer.restoreLayerCanvas.height = cropHeight;
  layer.restoreLayerCtx = layer.restoreLayerCanvas.getContext("2d");

  // Update image position and dimensions.
  layer.x = left;
  layer.y = top;
  layer.width = visibleWidth;
  layer.height = visibleHeight;

  // Preserve Restore Brush history.
  const restoreHistory = drawingActions
    .filter(
      (action) =>
        action.type === "restoreStroke" && action.layerId === layer.id,
    )
    .map((action) => ({
      action,
      points: action.points.map((point) => ({ ...point })),
    }));

  restoreHistory.forEach(({ action }) => {
    action.points = action.points.map((point) => ({
      x: point.x - cropX,
      y: point.y - cropY,
    }));
  });

  const after = captureImageCropState(layer);

  // Add Undo/Redo history.
  drawingActions.push({
    type: "imageCrop",
    layerId: layer.id,
    before,
    after,
    restoreHistory,
    restoreHistoryAfter: restoreHistory.map(({ action }) => ({
      action,
      points: action.points.map((point) => ({ ...point })),
    })),
  });

  redoStack = [];

  selectImageLayer(layer);

  cancelCropSelection();

  renderCanvas();
}

// ========================================
// SHAPE CROP - DRAW LIVE PREVIEW
// ========================================

function drawShapeCropSelection() {
  if (!shapeCropSelection) return;

  const shapeType = cropShapeTypeInput?.value || "circle";

  ctx.save();

  const hasPath = traceShapeCropPath(
    ctx,
    shapeCropSelection,
    shapeType,
    shapeCropCustomPoints,
  );

  if (hasPath) {
    ctx.fillStyle = "rgba(60, 180, 120, 0.12)";
    ctx.fill();

    ctx.strokeStyle = "#4caf80";
    ctx.lineWidth = 2 / zoom;
    ctx.setLineDash([8 / zoom, 5 / zoom]);
    ctx.stroke();
  }

  ctx.restore();
}

// ========================================
// DRAW MAGNETIC CROP SELECTION
// ========================================

function drawMagneticCropSelection() {
  if (magneticCropSelection.length < 2) return;

  ctx.save();

  ctx.beginPath();

  ctx.moveTo(magneticCropSelection[0].x, magneticCropSelection[0].y);

  for (let i = 1; i < magneticCropSelection.length; i++) {
    ctx.lineTo(magneticCropSelection[i].x, magneticCropSelection[i].y);
  }

  if (magneticCropSelectionComplete && magneticCropSelection.length >= 3) {
    ctx.closePath();

    ctx.fillStyle = "rgba(0, 213, 255, 0.10)";
    ctx.fill();
  }

  // Outer dark outline for contrast.
  ctx.strokeStyle = "#071B2A";
  ctx.lineWidth = 4;
  ctx.setLineDash([]);
  ctx.stroke();

  // Inner bright magnetic selection line.
  ctx.strokeStyle = "#00D5FF";
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 4]);
  ctx.stroke();

  ctx.restore();
}

// Start resizing an existing crop selection.
function startCropResize(handle) {
  const bounds = getCropBounds();

  if (!bounds) return;

  cropResizeHandle = handle;

  // Keep the opposite corner fixed.
  const anchors = {
    nw: { x: bounds.x + bounds.width, y: bounds.y + bounds.height },
    ne: { x: bounds.x, y: bounds.y + bounds.height },
    sw: { x: bounds.x + bounds.width, y: bounds.y },
    se: { x: bounds.x, y: bounds.y },
  };

  cropResizeStart = {
    anchor: anchors[handle],
    handle,
  };
}

// Update crop selection while dragging a corner.
function updateCropResize(position) {
  if (!cropResizeStart) return;

  const point = clampCropPoint(position);
  const anchor = cropResizeStart.anchor;

  const left = Math.min(anchor.x, point.x);
  const top = Math.min(anchor.y, point.y);

  const width = Math.abs(point.x - anchor.x);
  const height = Math.abs(point.y - anchor.y);

  if (width < cropMinimumSize || height < cropMinimumSize) {
    return;
  }

  cropSelection = {
    x: left,
    y: top,
    width,
    height,
  };

  renderCanvas();
}

// ========================================
// CANCEL ALL CROP SELECTIONS
// ========================================

function cancelCropSelection() {
  // Clear magnetic crop state.
  magneticCropSelecting = false;
  magneticCropSelection = [];
  magneticCropSelectionComplete = false;
  magneticCropLastPoint = null;

  magneticAnalysisCanvas = null;
  magneticAnalysisCtx = null;

  // Clear rectangular crop state.
  cropSelection = null;
  cropSelecting = false;
  cropSelectionComplete = false;
  cropStartPoint = null;
  cropResizeHandle = null;
  cropResizeStart = null;

  // Clear shape crop state.
  shapeCropSelection = null;
  shapeCropSelecting = false;
  shapeCropStartPoint = null;
  shapeCropCustomPoints = [];
  shapeCropSelectionComplete = false;

  renderCanvas();
}

function cloneMarqueeCanvas(source) {
  if (!source) return null;

  const width = source.naturalWidth || source.width;
  const height = source.naturalHeight || source.height;

  if (!width || !height) return null;

  const copy = document.createElement("canvas");
  copy.width = width;
  copy.height = height;

  const copyCtx = copy.getContext("2d");

  if (!copyCtx) return null;

  copyCtx.drawImage(source, 0, 0, width, height);

  return copy;
}

// ========================================
// MARQUEE - CREATE TRANSPARENT IMAGE COPY
// ========================================

function createMarqueeClearedCanvas(source, layer, bounds) {
  if (!source || !layer || !bounds) return null;

  const sourceWidth = source.naturalWidth || source.width;
  const sourceHeight = source.naturalHeight || source.height;

  if (!sourceWidth || !sourceHeight || !layer.width || !layer.height) {
    return null;
  }

  // Create an independent image copy.
  const result = document.createElement("canvas");

  result.width = sourceWidth;
  result.height = sourceHeight;

  const resultCtx = result.getContext("2d");

  if (!resultCtx) return null;

  resultCtx.drawImage(source, 0, 0, sourceWidth, sourceHeight);

  // Convert canvas coordinates into image pixel coordinates.
  const scaleX = sourceWidth / layer.width;
  const scaleY = sourceHeight / layer.height;

  const selectionX = (bounds.x - layer.x) * scaleX;
  const selectionY = (bounds.y - layer.y) * scaleY;

  const selectionWidth = bounds.width * scaleX;
  const selectionHeight = bounds.height * scaleY;

  // ========================================
  // ELLIPSE SELECTION
  // ========================================

  if (marqueeType === "ellipse") {
    resultCtx.save();

    resultCtx.beginPath();

    resultCtx.ellipse(
      selectionX + selectionWidth / 2,
      selectionY + selectionHeight / 2,
      selectionWidth / 2,
      selectionHeight / 2,
      0,
      0,
      Math.PI * 2,
    );

    resultCtx.clip();

    // Clear only the pixels inside the original ellipse.
    resultCtx.clearRect(0, 0, sourceWidth, sourceHeight);

    resultCtx.restore();
  }

  // ========================================
  // RECTANGLE SELECTION
  // ========================================
  else {
    resultCtx.clearRect(
      selectionX,
      selectionY,
      selectionWidth,
      selectionHeight,
    );
  }

  return result;
}

// ========================================
// CAPTURE MARQUEE IMAGE STATE
// ========================================

function captureMarqueeImageState(layer) {
  return {
    image: layer.image,
    originalImage: layer.originalImage,

    restoreMaskCanvas: cloneMarqueeCanvas(layer.restoreMaskCanvas),
  };
}

// ========================================
// RESTORE MARQUEE IMAGE STATE
// ========================================

function restoreMarqueeImageState(layer, state) {
  if (!layer || !state) return;

  layer.image = state.image;
  layer.originalImage = state.originalImage;

  layer.restoreMaskCanvas = cloneMarqueeCanvas(state.restoreMaskCanvas);

  layer.restoreMaskCtx = layer.restoreMaskCanvas
    ? layer.restoreMaskCanvas.getContext("2d")
    : null;

  // Refresh the active editor variables.
  if (selectedImageLayerId === layer.id) {
    importedImage = layer.image;
    originalImage = layer.originalImage;

    restoreMaskCanvas = layer.restoreMaskCanvas;
    restoreMaskCtx = layer.restoreMaskCtx;
  }
}

// ========================================
// APPLY MARQUEE DELETE
// ========================================

function applyMarqueeDelete() {
  const layer = getSelectedImageLayer();

  if (
    !marqueeSelectionComplete ||
    !marqueeSelection ||
    !selectedImage ||
    !layer ||
    !layer.image ||
    layer.isEmptyLayer ||
    layer.locked
  ) {
    return;
  }

  // Save the original image state for Undo.
  const before = captureMarqueeImageState(layer);

  // Create a transparent copy of the selected image.
  const clearedImage = createMarqueeClearedCanvas(
    layer.image,
    layer,
    marqueeSelection,
  );

  if (!clearedImage) {
    alert("Unable to delete the selected image area.");
    return;
  }

  // Clear the same area from the original image.
  const clearedOriginal = layer.originalImage
    ? createMarqueeClearedCanvas(layer.originalImage, layer, marqueeSelection)
    : null;

  if (layer.originalImage && !clearedOriginal) {
    alert("Unable to update the original image.");
    return;
  }

  // Clear the selected area from the Restore Brush mask.
  const clearedRestoreMask = layer.restoreMaskCanvas
    ? createMarqueeClearedCanvas(
        layer.restoreMaskCanvas,
        layer,
        marqueeSelection,
      )
    : null;

  if (layer.restoreMaskCanvas && !clearedRestoreMask) {
    alert("Unable to update the Restore Brush mask.");
    return;
  }

  // Update the selected image layer.
  layer.image = clearedImage;

  if (layer.originalImage) {
    layer.originalImage = clearedOriginal;
  }

  if (layer.restoreMaskCanvas) {
    layer.restoreMaskCanvas = clearedRestoreMask;
    layer.restoreMaskCtx = clearedRestoreMask.getContext("2d");
  }

  // Save the updated state for Redo.
  const after = captureMarqueeImageState(layer);

  // Store the operation in the existing Undo/Redo history.
  drawingActions.push({
    type: "marqueeDelete",
    layerId: layer.id,
    before,
    after,
  });

  redoStack = [];

  // Refresh the selected image.
  selectImageLayer(layer);

  renderCanvas();
  updateLayersPanel();
}

// ========================================
// IMAGE CROP HELPERS
// ========================================

function createCroppedCanvas(source, sx, sy, sw, sh) {
  if (!source) return null;

  const sourceWidth = source.naturalWidth || source.width;
  const sourceHeight = source.naturalHeight || source.height;

  if (!sourceWidth || !sourceHeight) return null;

  const left = Math.max(0, Math.floor(sx));
  const top = Math.max(0, Math.floor(sy));
  const right = Math.min(sourceWidth, Math.ceil(sx + sw));
  const bottom = Math.min(sourceHeight, Math.ceil(sy + sh));

  const cropWidth = right - left;
  const cropHeight = bottom - top;

  if (cropWidth <= 0 || cropHeight <= 0) return null;

  const result = document.createElement("canvas");
  result.width = cropWidth;
  result.height = cropHeight;

  const resultCtx = result.getContext("2d");

  resultCtx.drawImage(
    source,
    left,
    top,
    cropWidth,
    cropHeight,
    0,
    0,
    cropWidth,
    cropHeight,
  );

  return {
    canvas: result,
    x: left,
    y: top,
    width: cropWidth,
    height: cropHeight,
  };
}

// ========================================
// CAPTURE IMAGE CROP STATE
// ========================================

function captureImageCropState(layer) {
  return {
    image: layer.image,
    originalImage: layer.originalImage,

    x: layer.x,
    y: layer.y,
    width: layer.width,
    height: layer.height,

    restoreMaskCanvas: layer.restoreMaskCanvas,
    restoreMaskCtx: layer.restoreMaskCtx,

    restoreLayerCanvas: layer.restoreLayerCanvas,
    restoreLayerCtx: layer.restoreLayerCtx,

    backgroundRemoved: layer.backgroundRemoved,

    // Preserve the image shape crop mask.
    shapeMaskCanvas: layer.shapeMaskCanvas
      ? createCanvasCropCopy(
          layer.shapeMaskCanvas,
          0,
          0,
          layer.shapeMaskCanvas.width,
          layer.shapeMaskCanvas.height,
        )
      : null,
  };
}

// ========================================
// RESTORE IMAGE CROP STATE
// ========================================

function restoreImageCropState(layer, state) {
  Object.assign(layer, state);

  // Restore an independent copy of the shape mask.
  layer.shapeMaskCanvas = state.shapeMaskCanvas
    ? createCanvasCropCopy(
        state.shapeMaskCanvas,
        0,
        0,
        state.shapeMaskCanvas.width,
        state.shapeMaskCanvas.height,
      )
    : null;

  if (selectedImageLayerId === layer.id) {
    selectImageLayer(layer);
  }

  renderCanvas();
}

// ========================================
// APPLY IMAGE CROP
// ========================================

function applyImageCrop() {
  const layer = getSelectedImageLayer();
  const bounds = getCropBounds();

  if (!layer || !bounds || !cropSelectionComplete) {
    alert("Please select an image and create a crop selection first.");
    return;
  }

  const left = Math.max(bounds.x, layer.x);
  const top = Math.max(bounds.y, layer.y);

  const right = Math.min(bounds.x + bounds.width, layer.x + layer.width);

  const bottom = Math.min(bounds.y + bounds.height, layer.y + layer.height);

  const visibleWidth = right - left;
  const visibleHeight = bottom - top;

  if (visibleWidth < cropMinimumSize || visibleHeight < cropMinimumSize) {
    alert("The crop selection does not overlap the selected image.");
    return;
  }

  const sourceWidth = layer.image.naturalWidth || layer.image.width;
  const sourceHeight = layer.image.naturalHeight || layer.image.height;

  const scaleX = sourceWidth / layer.width;
  const scaleY = sourceHeight / layer.height;

  const sourceX = (left - layer.x) * scaleX;
  const sourceY = (top - layer.y) * scaleY;

  const sourceCropWidth = visibleWidth * scaleX;
  const sourceCropHeight = visibleHeight * scaleY;

  const croppedImage = createCroppedCanvas(
    layer.image,
    sourceX,
    sourceY,
    sourceCropWidth,
    sourceCropHeight,
  );

  if (!croppedImage) {
    alert("Unable to crop this image.");
    return;
  }

  const cropX = croppedImage.x;
  const cropY = croppedImage.y;
  const cropWidth = croppedImage.width;
  const cropHeight = croppedImage.height;

  const before = captureImageCropState(layer);

  const croppedOriginal = layer.originalImage
    ? createCroppedCanvas(
        layer.originalImage,
        cropX,
        cropY,
        cropWidth,
        cropHeight,
      )
    : null;

  const croppedMask = layer.restoreMaskCanvas
    ? createCroppedCanvas(
        layer.restoreMaskCanvas,
        cropX,
        cropY,
        cropWidth,
        cropHeight,
      )
    : null;

  // ========================================
  // PRESERVE EXISTING IMAGE SHAPE MASK
  // ========================================

  const croppedShapeMask = layer.shapeMaskCanvas
    ? createCroppedCanvas(
        layer.shapeMaskCanvas,
        cropX,
        cropY,
        cropWidth,
        cropHeight,
      )
    : null;

  if (layer.shapeMaskCanvas && !croppedShapeMask) {
    alert("Unable to preserve the existing image shape mask.");
    return;
  }

  // Replace the processed image with its cropped version.
  layer.image = croppedImage.canvas;

  // Preserve the cropped image shape mask.
  layer.shapeMaskCanvas = croppedShapeMask ? croppedShapeMask.canvas : null;

  // Keep the original image available for Restore Brush.
  layer.originalImage = croppedOriginal ? croppedOriginal.canvas : null;

  // Crop the Restore Brush mask using identical coordinates.
  if (croppedMask) {
    layer.restoreMaskCanvas = croppedMask.canvas;
    layer.restoreMaskCtx = croppedMask.canvas.getContext("2d");
  }

  // Recreate the restoration output layer.
  layer.restoreLayerCanvas = document.createElement("canvas");
  layer.restoreLayerCanvas.width = cropWidth;
  layer.restoreLayerCanvas.height = cropHeight;

  layer.restoreLayerCtx = layer.restoreLayerCanvas.getContext("2d");

  // Update image position and dimensions.
  layer.x = left;
  layer.y = top;
  layer.width = visibleWidth;
  layer.height = visibleHeight;

  // Update Restore Brush history points to the cropped coordinates.
  const restoreHistory = drawingActions
    .filter(
      (action) =>
        action.type === "restoreStroke" && action.layerId === layer.id,
    )
    .map((action) => ({
      action,
      points: action.points.map((point) => ({ ...point })),
    }));

  restoreHistory.forEach(({ action }) => {
    action.points = action.points.map((point) => ({
      x: point.x - cropX,
      y: point.y - cropY,
    }));
  });

  const after = captureImageCropState(layer);

  drawingActions.push({
    type: "imageCrop",
    layerId: layer.id,
    before,
    after,
    restoreHistory,
    restoreHistoryAfter: restoreHistory.map(({ action }) => ({
      action,
      points: action.points.map((point) => ({ ...point })),
    })),
  });

  redoStack = [];

  selectImageLayer(layer);

  cancelCropSelection();
}

// ========================================
// APPLY IMAGE SHAPE CROP
// ========================================

function applyImageShapeCrop() {
  const layer = getSelectedImageLayer();
  const bounds = shapeCropSelection;
  const shapeType = cropShapeTypeInput?.value || "circle";

  if (!layer || !layer.image || !bounds || !shapeCropSelectionComplete) {
    alert("Please select an image and create a shape crop selection first.");
    return;
  }

  if (shapeType === "custom" && shapeCropCustomPoints.length < 3) {
    alert("Please draw a valid custom shape.");
    return;
  }

  // Find the overlap between the shape bounds and image.
  const left = Math.max(bounds.x, layer.x);
  const top = Math.max(bounds.y, layer.y);

  const right = Math.min(bounds.x + bounds.width, layer.x + layer.width);

  const bottom = Math.min(bounds.y + bounds.height, layer.y + layer.height);

  const visibleWidth = right - left;
  const visibleHeight = bottom - top;

  if (visibleWidth < cropMinimumSize || visibleHeight < cropMinimumSize) {
    alert("The shape selection does not overlap the selected image.");
    return;
  }

  // Convert canvas coordinates into image pixel coordinates.
  const sourceWidth = layer.image.naturalWidth || layer.image.width;

  const sourceHeight = layer.image.naturalHeight || layer.image.height;

  const scaleX = sourceWidth / layer.width;
  const scaleY = sourceHeight / layer.height;

  const sourceX = (left - layer.x) * scaleX;
  const sourceY = (top - layer.y) * scaleY;

  const sourceCropWidth = visibleWidth * scaleX;
  const sourceCropHeight = visibleHeight * scaleY;

  // Crop the processed image.
  const croppedImage = createCroppedCanvas(
    layer.image,
    sourceX,
    sourceY,
    sourceCropWidth,
    sourceCropHeight,
  );

  if (!croppedImage) {
    alert("Unable to crop this image.");
    return;
  }

  const cropX = croppedImage.x;
  const cropY = croppedImage.y;
  const cropWidth = croppedImage.width;
  const cropHeight = croppedImage.height;

  // Convert custom polygon points into image pixel coordinates.
  const sourceCustomPoints = shapeCropCustomPoints.map((point) => ({
    x: (point.x - layer.x) * scaleX,
    y: (point.y - layer.y) * scaleY,
  }));

  // Create the new shape mask in image pixel coordinates.
  const newShapeMask = createCanvasShapeCropMask(
    {
      x: cropX,
      y: cropY,
      width: cropWidth,
      height: cropHeight,
    },
    shapeType,
    sourceCustomPoints,
  );

  if (!newShapeMask) {
    alert("Unable to create the image shape mask.");
    return;
  }

  // Save the previous image state.
  const before = captureImageCropState(layer);

  // Preserve an existing shape mask.
  if (layer.shapeMaskCanvas) {
    const previousMask = createCanvasCropCopy(
      layer.shapeMaskCanvas,
      cropX,
      cropY,
      cropWidth,
      cropHeight,
    );

    if (!previousMask) {
      alert("Unable to preserve the previous image shape mask.");
      return;
    }

    const maskCtx = newShapeMask.getContext("2d");

    maskCtx.globalCompositeOperation = "destination-in";
    maskCtx.drawImage(previousMask, 0, 0);
    maskCtx.globalCompositeOperation = "source-over";
  }

  // Crop the original image.
  const croppedOriginal = layer.originalImage
    ? createCroppedCanvas(
        layer.originalImage,
        cropX,
        cropY,
        cropWidth,
        cropHeight,
      )
    : null;

  // Crop the Restore Brush mask.
  const croppedRestoreMask = layer.restoreMaskCanvas
    ? createCroppedCanvas(
        layer.restoreMaskCanvas,
        cropX,
        cropY,
        cropWidth,
        cropHeight,
      )
    : null;

  // Crop the processed image and original image.
  layer.image = croppedImage.canvas;

  layer.originalImage = croppedOriginal ? croppedOriginal.canvas : null;

  // Preserve Restore Brush data.
  if (croppedRestoreMask) {
    layer.restoreMaskCanvas = croppedRestoreMask.canvas;
    layer.restoreMaskCtx = croppedRestoreMask.canvas.getContext("2d");
  }

  // Store the new image shape mask.
  layer.shapeMaskCanvas = newShapeMask;

  // Recreate the Restore Brush output canvas.
  layer.restoreLayerCanvas = document.createElement("canvas");

  layer.restoreLayerCanvas.width = cropWidth;
  layer.restoreLayerCanvas.height = cropHeight;

  layer.restoreLayerCtx = layer.restoreLayerCanvas.getContext("2d");

  // Update image position and dimensions.
  layer.x = left;
  layer.y = top;
  layer.width = visibleWidth;
  layer.height = visibleHeight;

  // Shift Restore Brush history points.
  const restoreHistory = drawingActions
    .filter(
      (action) =>
        action.type === "restoreStroke" && action.layerId === layer.id,
    )
    .map((action) => ({
      action,
      points: action.points.map((point) => ({ ...point })),
    }));

  restoreHistory.forEach(({ action }) => {
    action.points = action.points.map((point) => ({
      x: point.x - cropX,
      y: point.y - cropY,
    }));
  });

  // Save the new image state.
  const after = captureImageCropState(layer);

  // Add the operation to Undo/Redo history.
  drawingActions.push({
    type: "imageCrop",
    layerId: layer.id,
    before,
    after,

    restoreHistory,

    restoreHistoryAfter: restoreHistory.map(({ action }) => ({
      action,
      points: action.points.map((point) => ({ ...point })),
    })),
  });

  redoStack = [];

  // Synchronize the selected image.
  selectImageLayer(layer);

  // Clear crop selection states.
  shapeCropSelection = null;
  shapeCropStartPoint = null;
  shapeCropCustomPoints = [];
  shapeCropSelecting = false;
  shapeCropSelectionComplete = false;

  cropSelection = null;
  cropSelecting = false;
  cropSelectionComplete = false;
  cropStartPoint = null;
  cropResizeHandle = null;
  cropResizeStart = null;

  renderCanvas();
}

// ========================================
// CANVAS CROP HELPERS
// ========================================

// Create a cropped copy of any drawable canvas/image.
function createCanvasCropCopy(source, x, y, width, height) {
  if (!source || width <= 0 || height <= 0) return null;

  const result = document.createElement("canvas");
  result.width = width;
  result.height = height;

  const resultCtx = result.getContext("2d");

  if (!resultCtx) return null;

  resultCtx.drawImage(source, x, y, width, height, 0, 0, width, height);

  return result;
}

// Capture drawing action properties so crop Undo can restore them.
function captureCanvasCropActions() {
  return drawingActions.map((action) => ({
    action,

    x: action.x,
    y: action.y,

    startX: action.startX,
    startY: action.startY,
    endX: action.endX,
    endY: action.endY,

    points: action.points ? action.points.map((point) => ({ ...point })) : null,

    before: action.before ? { ...action.before } : null,
    after: action.after ? { ...action.after } : null,

    targetPosition:
      action.target && action.type === "textDelete"
        ? {
            x: action.target.x,
            y: action.target.y,
          }
        : null,
  }));
}

// Restore drawing action properties.
function restoreCanvasCropActions(states) {
  states.forEach((state) => {
    const action = state.action;

    action.x = state.x;
    action.y = state.y;

    action.startX = state.startX;
    action.startY = state.startY;
    action.endX = state.endX;
    action.endY = state.endY;

    if (state.points) {
      action.points = state.points.map((point) => ({ ...point }));
    }

    if (state.before) {
      action.before = { ...state.before };
    }

    if (state.after) {
      action.after = { ...state.after };
    }

    if (state.targetPosition && action.target) {
      action.target.x = state.targetPosition.x;
      action.target.y = state.targetPosition.y;
    }
  });
}

// ========================================
// CAPTURE THE COMPLETE CANVAS STATE
// ========================================

function captureCanvasCropState() {
  syncSelectedImageLayer();

  return {
    width: canvas.width,
    height: canvas.height,

    drawingSnapshot: createCanvasCropCopy(
      drawingCanvas,
      0,
      0,
      drawingCanvas.width,
      drawingCanvas.height,
    ),

    // Save the current shape crop mask.
    canvasShapeCropMaskCanvas: canvasShapeCropMaskCanvas
      ? createCanvasCropCopy(
          canvasShapeCropMaskCanvas,
          0,
          0,
          canvasShapeCropMaskCanvas.width,
          canvasShapeCropMaskCanvas.height,
        )
      : null,

    layers: imageLayers.map((layer) => ({
      layer,
      x: layer.x,
      y: layer.y,
    })),

    selectedImageLayerId,
    selectedImage,

    imageX,
    imageY,
    imageWidth,
    imageHeight,

    importedImage,
    originalImage,

    restoreMaskCanvas,
    restoreMaskCtx,
    restoreLayerCanvas,
    restoreLayerCtx,

    backgroundRemoved,

    actions: captureCanvasCropActions(),
    actionList: [...drawingActions],
  };
}

// ========================================
// RESTORE A PREVIOUSLY CAPTURED CANVAS STATE
// ========================================

function restoreCanvasCropState(state) {
  if (!state) return;

  canvas.width = state.width;
  canvas.height = state.height;

  drawingCanvas.width = state.width;
  drawingCanvas.height = state.height;

  drawingCtx.clearRect(0, 0, state.width, state.height);

  if (state.drawingSnapshot) {
    drawingCtx.drawImage(state.drawingSnapshot, 0, 0);
  }

  // Restore the shape crop mask.
  canvasShapeCropMaskCanvas = state.canvasShapeCropMaskCanvas
    ? createCanvasCropCopy(
        state.canvasShapeCropMaskCanvas,
        0,
        0,
        state.canvasShapeCropMaskCanvas.width,
        state.canvasShapeCropMaskCanvas.height,
      )
    : null;

  state.layers.forEach(({ layer, x, y }) => {
    layer.x = x;
    layer.y = y;
  });

  drawingActions = [...state.actionList];

  restoreCanvasCropActions(state.actions);

  selectedImageLayerId = state.selectedImageLayerId;
  selectedImage = state.selectedImage;

  // Restore the legacy selected-image variables.
  imageX = state.imageX;
  imageY = state.imageY;
  imageWidth = state.imageWidth;
  imageHeight = state.imageHeight;

  importedImage = state.importedImage;
  originalImage = state.originalImage;

  restoreMaskCanvas = state.restoreMaskCanvas;
  restoreMaskCtx = state.restoreMaskCtx;

  restoreLayerCanvas = state.restoreLayerCanvas;
  restoreLayerCtx = state.restoreLayerCtx;

  backgroundRemoved = state.backgroundRemoved;

  // Synchronize the selected layer if one exists.
  if (selectedImageLayerId !== null) {
    const layer = getSelectedImageLayer();

    if (layer) {
      selectImageLayer(layer);
    }
  }

  widthInput.value = canvas.width;
  heightInput.value = canvas.height;

  canvasInfo.textContent = `${canvas.width} × ${canvas.height} PX`;

  renderCanvas();
  fitCanvas();
}

// Shift canvas-based drawing coordinates.
function shiftCanvasCropActions(offsetX, offsetY) {
  drawingActions.forEach((action) => {
    if (action.tool === "brush" || action.tool === "eraser") {
      action.points?.forEach((point) => {
        point.x -= offsetX;
        point.y -= offsetY;
      });
    }

    if (action.type === "shape") {
      action.startX -= offsetX;
      action.startY -= offsetY;
      action.endX -= offsetX;
      action.endY -= offsetY;
    }

    if (action.type === "text") {
      action.x -= offsetX;
      action.y -= offsetY;
    }

    if (action.type === "textTransform" || action.type === "textEdit") {
      ["before", "after"].forEach((key) => {
        const properties = action[key];

        if (properties) {
          if (typeof properties.x === "number") {
            properties.x -= offsetX;
          }

          if (typeof properties.y === "number") {
            properties.y -= offsetY;
          }
        }
      });
    }

    if (action.type === "textDelete" && action.target) {
      action.target.x -= offsetX;
      action.target.y -= offsetY;
    }

    // Image Crop history stores image positions too.
    if (action.type === "imageCrop") {
      [action.before, action.after].forEach((state) => {
        if (!state) return;

        state.x -= offsetX;
        state.y -= offsetY;
      });
    }
  });
}

// ========================================
// APPLY CANVAS CROP
// ========================================

function applyCanvasCrop() {
  const bounds = getCropBounds();

  if (!canvasCreated || !bounds || !cropSelectionComplete) {
    alert("Please create a crop selection first.");
    return;
  }

  // Convert selection boundaries to whole pixels.
  const left = Math.max(0, Math.floor(bounds.x));
  const top = Math.max(0, Math.floor(bounds.y));

  const right = Math.min(canvas.width, Math.ceil(bounds.x + bounds.width));

  const bottom = Math.min(canvas.height, Math.ceil(bounds.y + bounds.height));

  const newWidth = right - left;
  const newHeight = bottom - top;

  if (newWidth < cropMinimumSize || newHeight < cropMinimumSize) {
    alert("Crop selection is too small.");
    return;
  }

  // Save the complete state before cropping.
  const before = captureCanvasCropState();

  // Create a cropped copy of the drawing layer.
  const croppedDrawing = createCanvasCropCopy(
    drawingCanvas,
    left,
    top,
    newWidth,
    newHeight,
  );

  if (!croppedDrawing) {
    alert("Unable to crop the canvas.");
    return;
  }

  // ========================================
  // PRESERVE EXISTING SHAPE CROP MASK
  // ========================================

  let croppedShapeMask = null;

  if (canvasShapeCropMaskCanvas) {
    croppedShapeMask = createCanvasCropCopy(
      canvasShapeCropMaskCanvas,
      left,
      top,
      newWidth,
      newHeight,
    );

    if (!croppedShapeMask) {
      alert("Unable to preserve the existing shape crop mask.");
      return;
    }
  }

  // Resize the actual canvas.
  canvas.width = newWidth;
  canvas.height = newHeight;

  drawingCanvas.width = newWidth;
  drawingCanvas.height = newHeight;

  // Restore the cropped drawing content.
  drawingCtx.clearRect(0, 0, newWidth, newHeight);
  drawingCtx.drawImage(croppedDrawing, 0, 0);

  // Restore the cropped shape mask.
  canvasShapeCropMaskCanvas = croppedShapeMask;

  // Move every image layer relative to the new canvas.
  imageLayers.forEach((layer) => {
    layer.x -= left;
    layer.y -= top;
  });

  // Update selected image position.
  if (selectedImageLayerId !== null) {
    imageX -= left;
    imageY -= top;
  }

  // Shift drawing, shape, text and related history coordinates.
  shiftCanvasCropActions(left, top);

  // Update canvas dimension inputs and information.
  widthInput.value = newWidth;
  heightInput.value = newHeight;

  canvasInfo.textContent = `${newWidth} × ${newHeight} PX`;

  // Save the cropped state for Redo.
  const after = captureCanvasCropState();

  // Add this crop operation to Undo/Redo history.
  drawingActions.push({
    type: "canvasCrop",
    before,
    after,
  });

  redoStack = [];

  // Rebuild the drawing layer using the shifted actions.
  rebuildDrawingLayer();

  // Clear the crop selection.
  cancelCropSelection();

  fitCanvas();
}

// ========================================
// APPLY CANVAS SHAPE CROP
// ========================================

function applyCanvasShapeCrop() {
  const bounds = shapeCropSelection;
  const shapeType = cropShapeTypeInput?.value || "circle";

  if (!canvasCreated || !bounds || !shapeCropSelectionComplete) {
    alert("Please create a shape crop selection first.");
    return;
  }

  if (shapeType === "custom" && shapeCropCustomPoints.length < 3) {
    alert("Please draw a valid custom shape.");
    return;
  }

  // Convert selection boundaries to whole pixels.
  const left = Math.max(0, Math.floor(bounds.x));
  const top = Math.max(0, Math.floor(bounds.y));

  const right = Math.min(canvas.width, Math.ceil(bounds.x + bounds.width));

  const bottom = Math.min(canvas.height, Math.ceil(bounds.y + bounds.height));

  const newWidth = right - left;
  const newHeight = bottom - top;

  if (newWidth < cropMinimumSize || newHeight < cropMinimumSize) {
    alert("Shape crop selection is too small.");
    return;
  }

  // Save the complete state before cropping.
  const before = captureCanvasCropState();

  // Create the new shape mask.
  const newShapeMask = createCanvasShapeCropMask(
    {
      x: left,
      y: top,
      width: newWidth,
      height: newHeight,
    },
    shapeType,
    shapeCropCustomPoints,
  );

  if (!newShapeMask) {
    alert("Unable to create the shape crop mask.");
    return;
  }

  // Preserve any previously applied shape mask.
  if (canvasShapeCropMaskCanvas) {
    const previousMaskCrop = createCanvasCropCopy(
      canvasShapeCropMaskCanvas,
      left,
      top,
      newWidth,
      newHeight,
    );

    if (!previousMaskCrop) {
      alert("Unable to preserve the previous shape mask.");
      return;
    }

    const maskCtx = newShapeMask.getContext("2d");

    maskCtx.globalCompositeOperation = "destination-in";

    maskCtx.drawImage(previousMaskCrop, 0, 0);

    maskCtx.globalCompositeOperation = "source-over";
  }

  // Create a cropped copy of the drawing layer.
  const croppedDrawing = createCanvasCropCopy(
    drawingCanvas,
    left,
    top,
    newWidth,
    newHeight,
  );

  if (!croppedDrawing) {
    alert("Unable to crop the canvas.");
    return;
  }

  // Resize the actual canvas.
  canvas.width = newWidth;
  canvas.height = newHeight;

  drawingCanvas.width = newWidth;
  drawingCanvas.height = newHeight;

  // Restore the cropped drawing content.
  drawingCtx.clearRect(0, 0, newWidth, newHeight);

  drawingCtx.drawImage(croppedDrawing, 0, 0);

  // Move every image layer relative to the new canvas.
  imageLayers.forEach((layer) => {
    layer.x -= left;
    layer.y -= top;
  });

  // Update selected image position.
  if (selectedImageLayerId !== null) {
    imageX -= left;
    imageY -= top;
  }

  // Shift drawing, shape, text and related history coordinates.
  shiftCanvasCropActions(left, top);

  // Apply the new shape mask.
  canvasShapeCropMaskCanvas = newShapeMask;

  // Update canvas dimension inputs and information.
  widthInput.value = newWidth;
  heightInput.value = newHeight;

  canvasInfo.textContent = `${newWidth} × ${newHeight} PX`;

  // Save the cropped state for Redo.
  const after = captureCanvasCropState();

  // Add this operation to Undo/Redo history.
  drawingActions.push({
    type: "canvasCrop",
    before,
    after,
  });

  redoStack = [];

  // Rebuild the drawing layer using shifted actions.
  rebuildDrawingLayer();

  // Clear both regular and shape crop selections.
  shapeCropSelection = null;
  shapeCropStartPoint = null;
  shapeCropCustomPoints = [];
  shapeCropSelecting = false;
  shapeCropSelectionComplete = false;

  cropSelection = null;
  cropSelecting = false;
  cropSelectionComplete = false;
  cropStartPoint = null;
  cropResizeHandle = null;
  cropResizeStart = null;

  renderCanvas();

  fitCanvas();
}

// ========================================
// RENDER SINGLE IMAGE LAYER
// ========================================

function renderImageLayer(layer, targetCtx = ctx) {
  if (!layer.visible || !layer.image) return;

  // Apply layer opacity.
  targetCtx.save();
  targetCtx.globalAlpha = layer.opacity ?? 1;

  // Synchronize the selected image.
  if (layer.id === selectedImageLayerId) {
    layer.image = importedImage;
    layer.x = imageX;
    layer.y = imageY;
    layer.width = imageWidth;
    layer.height = imageHeight;
  }

  // If this image has no shape mask, draw it normally.
  if (!layer.shapeMaskCanvas) {
    targetCtx.drawImage(
      layer.image,
      layer.x,
      layer.y,
      layer.width,
      layer.height,
    );

    targetCtx.restore();

    // Draw this layer's own drawings.
    if (layer.drawingCanvas) {
      targetCtx.save();
      targetCtx.globalAlpha = layer.opacity ?? 1;

      targetCtx.drawImage(
        layer.drawingCanvas,
        layer.x,
        layer.y,
        layer.width,
        layer.height,
      );

      targetCtx.restore();
    }

    // Draw restored original pixels over the processed image.
    if (
      layer.backgroundRemoved &&
      layer.originalImage &&
      layer.restoreMaskCanvas &&
      layer.restoreLayerCanvas &&
      layer.restoreLayerCtx
    ) {
      const restoreCtx = layer.restoreLayerCtx;

      restoreCtx.clearRect(
        0,
        0,
        layer.restoreLayerCanvas.width,
        layer.restoreLayerCanvas.height,
      );

      restoreCtx.globalCompositeOperation = "source-over";
      restoreCtx.drawImage(layer.originalImage, 0, 0);

      restoreCtx.globalCompositeOperation = "destination-in";
      restoreCtx.drawImage(layer.restoreMaskCanvas, 0, 0);

      restoreCtx.globalCompositeOperation = "source-over";

      targetCtx.save();
      targetCtx.globalAlpha = layer.opacity ?? 1;

      targetCtx.drawImage(
        layer.restoreLayerCanvas,
        layer.x,
        layer.y,
        layer.width,
        layer.height,
      );

      targetCtx.restore();
    }

    return;
  }

  // RENDER IMAGE WITH SHAPE MASK

  const sourceWidth = layer.image.naturalWidth || layer.image.width;
  const sourceHeight = layer.image.naturalHeight || layer.image.height;

  const imageComposite = document.createElement("canvas");

  imageComposite.width = sourceWidth;
  imageComposite.height = sourceHeight;

  const compositeCtx = imageComposite.getContext("2d");

  if (!compositeCtx) {
    targetCtx.restore();
    return;
  }

  // Draw the processed image.
  compositeCtx.drawImage(layer.image, 0, 0, sourceWidth, sourceHeight);

  // Add restored original pixels.
  if (
    layer.backgroundRemoved &&
    layer.originalImage &&
    layer.restoreMaskCanvas &&
    layer.restoreLayerCanvas &&
    layer.restoreLayerCtx
  ) {
    const restoreCtx = layer.restoreLayerCtx;

    restoreCtx.clearRect(
      0,
      0,
      layer.restoreLayerCanvas.width,
      layer.restoreLayerCanvas.height,
    );

    restoreCtx.globalCompositeOperation = "source-over";
    restoreCtx.drawImage(layer.originalImage, 0, 0);

    restoreCtx.globalCompositeOperation = "destination-in";
    restoreCtx.drawImage(layer.restoreMaskCanvas, 0, 0);

    restoreCtx.globalCompositeOperation = "source-over";

    compositeCtx.drawImage(
      layer.restoreLayerCanvas,
      0,
      0,
      sourceWidth,
      sourceHeight,
    );
  }

  // Apply the shape mask to this image only.
  compositeCtx.globalCompositeOperation = "destination-in";

  compositeCtx.drawImage(
    layer.shapeMaskCanvas,
    0,
    0,
    sourceWidth,
    sourceHeight,
  );

  compositeCtx.globalCompositeOperation = "source-over";

  // Draw masked image onto target canvas.
  targetCtx.drawImage(
    imageComposite,
    layer.x,
    layer.y,
    layer.width,
    layer.height,
  );

  targetCtx.restore();

  // Draw this layer's own drawings.
  if (layer.drawingCanvas) {
    targetCtx.save();
    targetCtx.globalAlpha = layer.opacity ?? 1;

    targetCtx.drawImage(layer.drawingCanvas, 0, 0);

    targetCtx.restore();
  }
}

// ========================================
// RENDER SINGLE TEXT LAYER
// ========================================

function renderTextLayer(layer, targetCtx = ctx) {
  if (!layer.visible || !layer.action) return;

  // Hide original text while editing it.
  if (textEditor && textEditorAction === layer.action) return;

  targetCtx.save();

  // Apply layer opacity.
  targetCtx.globalAlpha *= layer.opacity ?? 1;

  drawText(layer.action, targetCtx);

  targetCtx.restore();
}

// ========================================
// RENDER CANVAS
// ========================================

function renderCanvas(includeSelection = true) {
  if (!canvasCreated) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw background layer only when visible.
  if (backgroundType === "white") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  if (backgroundType === "black") {
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  if (backgroundType === "custom") {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  // ========================================
  // RENDER UNIFIED LAYER STACK
  // ========================================

  layerOrder.forEach((item) => {
    const layer = getLayerByOrderItem(item);

    if (!layer) return;

    // Render clipped layers separately.
    if (layer.clipToLayerId !== null) {
      renderClippedLayer(item);
    } else {
      renderLayerToContext(item, ctx);
    }
  });

  // ========================================
  // APPLY CANVAS SHAPE CROP MASK
  // ========================================

  if (canvasShapeCropMaskCanvas) {
    ctx.save();

    // Keep pixels only where the mask is opaque.
    ctx.globalCompositeOperation = "destination-in";

    ctx.drawImage(canvasShapeCropMaskCanvas, 0, 0);

    ctx.restore();
  }

  // ========================================
  // DRAW SELECTION OVERLAYS
  // ========================================

  if (includeSelection) {
    drawImageSelection();
    drawMarqueeSelection();
    drawShapeSelection();
    drawTextSelection();

    // CROP SELECTION OVERLAY
    drawCropSelection();

    if (shapeCropSelectionComplete || shapeCropSelecting) {
      drawShapeCropSelection();
      drawMagneticCropSelection();
    }
  }
}

// ========================================
// DRAW BRUSH / ERASER SEGMENT
// ========================================

function drawStrokeSegment(stroke, from, to) {
  // Only normal Brush and Eraser actions belong
  // on the drawing canvas.
  if (!stroke || (stroke.tool !== "brush" && stroke.tool !== "eraser")) {
    return;
  }

  drawingCtx.save();

  if (stroke.tool === "eraser") {
    drawingCtx.globalCompositeOperation = "destination-out";
    drawingCtx.strokeStyle = "#000000";
  } else {
    drawingCtx.globalCompositeOperation = "source-over";
    drawingCtx.strokeStyle = stroke.color;
  }

  drawingCtx.lineWidth = stroke.size;
  drawingCtx.lineCap = "round";
  drawingCtx.lineJoin = "round";

  drawingCtx.beginPath();
  drawingCtx.moveTo(from.x, from.y);
  drawingCtx.lineTo(to.x, to.y);
  drawingCtx.stroke();

  drawingCtx.restore();
}

// ========================================
// DRAW SHAPES
// ========================================

function drawShape(shape) {
  const x = shape.startX;
  const y = shape.startY;

  const endX = shape.endX;
  const endY = shape.endY;

  const width = endX - x;
  const height = endY - y;

  drawingCtx.save();

  drawingCtx.globalCompositeOperation = "source-over";
  drawingCtx.strokeStyle = shape.color;
  drawingCtx.lineWidth = shape.size;
  drawingCtx.lineCap = "round";
  drawingCtx.lineJoin = "round";

  drawingCtx.beginPath();

  if (shape.shape === "rectangle") {
    drawingCtx.rect(x, y, width, height);
  } else if (shape.shape === "circle" || shape.shape === "ellipse") {
    drawingCtx.ellipse(
      x + width / 2,
      y + height / 2,
      Math.abs(width / 2),
      Math.abs(height / 2),
      0,
      0,
      Math.PI * 2,
    );
  } else if (shape.shape === "line") {
    drawingCtx.moveTo(x, y);
    drawingCtx.lineTo(endX, endY);
  } else if (shape.shape === "arrow") {
    const angle = Math.atan2(height, width);
    const headLength = Math.max(12, shape.size * 4);

    drawingCtx.moveTo(x, y);
    drawingCtx.lineTo(endX, endY);

    drawingCtx.moveTo(
      endX - headLength * Math.cos(angle - Math.PI / 6),
      endY - headLength * Math.sin(angle - Math.PI / 6),
    );

    drawingCtx.lineTo(endX, endY);

    drawingCtx.lineTo(
      endX - headLength * Math.cos(angle + Math.PI / 6),
      endY - headLength * Math.sin(angle + Math.PI / 6),
    );
  }

  drawingCtx.stroke();
  drawingCtx.restore();
}

// ========================================
// RENDER SHAPE LAYER
// ========================================

function renderShapeLayer(layer, targetCtx = ctx) {
  if (!layer.visible || !layer.shape) return;

  targetCtx.save();

  targetCtx.globalAlpha = layer.opacity ?? 1;

  const shape = layer.shape;

  const x = Math.min(shape.startX, shape.endX);
  const y = Math.min(shape.startY, shape.endY);

  const width = Math.abs(shape.endX - shape.startX);
  const height = Math.abs(shape.endY - shape.startY);

  targetCtx.beginPath();

  targetCtx.strokeStyle = shape.color;
  targetCtx.lineWidth = shape.size;
  targetCtx.lineCap = "round";
  targetCtx.lineJoin = "round";

  if (shape.shape === "rectangle") {
    targetCtx.rect(x, y, width, height);
  } else if (shape.shape === "circle" || shape.shape === "ellipse") {
    targetCtx.ellipse(
      x + width / 2,
      y + height / 2,
      width / 2,
      height / 2,
      0,
      0,
      Math.PI * 2,
    );
  } else if (shape.shape === "line") {
    targetCtx.moveTo(shape.startX, shape.startY);
    targetCtx.lineTo(shape.endX, shape.endY);
  } else if (shape.shape === "arrow") {
    const angle = Math.atan2(
      shape.endY - shape.startY,
      shape.endX - shape.startX,
    );

    const headLength = Math.max(12, shape.size * 4);

    targetCtx.moveTo(shape.startX, shape.startY);
    targetCtx.lineTo(shape.endX, shape.endY);

    targetCtx.moveTo(
      shape.endX - headLength * Math.cos(angle - Math.PI / 6),
      shape.endY - headLength * Math.sin(angle - Math.PI / 6),
    );

    targetCtx.lineTo(shape.endX, shape.endY);

    targetCtx.lineTo(
      shape.endX - headLength * Math.cos(angle + Math.PI / 6),
      shape.endY - headLength * Math.sin(angle + Math.PI / 6),
    );
  }

  targetCtx.stroke();

  targetCtx.restore();
}

// ========================================
// RENDER ANY LAYER TO A CONTEXT
// ========================================

function renderLayerToContext(item, targetCtx) {
  const layer = getLayerByOrderItem(item);

  if (!layer || !layer.visible) return;

  if (item.type === "image") {
    renderImageLayer(layer, targetCtx);
  } else if (item.type === "text") {
    renderTextLayer(layer, targetCtx);
  } else if (item.type === "shape") {
    renderShapeLayer(layer, targetCtx);
  }
}

// ========================================
// RENDER CLIPPED LAYER
// ========================================

function renderClippedLayer(item) {
  const layer = getLayerByOrderItem(item);

  if (!layer || !layer.visible) return;

  const currentIndex = layerOrder.findIndex(
    (entry) => entry.type === item.type && entry.id === item.id,
  );

  const baseItem = currentIndex > 0 ? layerOrder[currentIndex - 1] : null;

  // Check whether the original base layer is still directly below.
  if (
    !baseItem ||
    baseItem.id !== layer.clipToLayerId ||
    baseItem.type !== layer.clipToLayerType
  ) {
    layer.clipToLayerId = null;
    layer.clipToLayerType = null;

    renderLayerToContext(item, ctx);
    return;
  }

  const layerCanvas = document.createElement("canvas");
  layerCanvas.width = canvas.width;
  layerCanvas.height = canvas.height;

  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = canvas.width;
  maskCanvas.height = canvas.height;

  const layerCtx = layerCanvas.getContext("2d");
  const maskCtx = maskCanvas.getContext("2d");

  if (!layerCtx || !maskCtx) return;

  // Render the clipped layer.
  renderLayerToContext(item, layerCtx);

  // Render the base layer as the clipping mask.
  const baseLayer = getLayerByOrderItem(baseItem);

  if (baseItem.type === "shape" && baseLayer?.shape) {
    const shape = baseLayer.shape;

    const x = Math.min(shape.startX, shape.endX);
    const y = Math.min(shape.startY, shape.endY);

    const width = Math.abs(shape.endX - shape.startX);
    const height = Math.abs(shape.endY - shape.startY);

    maskCtx.save();

    maskCtx.fillStyle = "#ffffff";
    maskCtx.beginPath();

    if (shape.shape === "rectangle") {
      maskCtx.rect(x, y, width, height);
    } else if (shape.shape === "circle" || shape.shape === "ellipse") {
      maskCtx.ellipse(
        x + width / 2,
        y + height / 2,
        width / 2,
        height / 2,
        0,
        0,
        Math.PI * 2,
      );
    }

    maskCtx.fill();
    maskCtx.restore();
  } else {
    renderLayerToContext(baseItem, maskCtx);
  }

  // Keep only pixels inside the base layer.
  layerCtx.globalCompositeOperation = "destination-in";
  layerCtx.drawImage(maskCanvas, 0, 0);
  layerCtx.globalCompositeOperation = "source-over";

  // Draw the clipped result onto the main canvas.
  ctx.drawImage(layerCanvas, 0, 0);
}

// ========================================
// DRAW TEXT
// ========================================

function drawText(action, targetCtx = drawingCtx) {
  if (!action || !action.text || !targetCtx) return;

  targetCtx.save();

  targetCtx.globalCompositeOperation = "source-over";
  targetCtx.fillStyle = action.color;
  targetCtx.font = getTextFont(action);
  targetCtx.textBaseline = "top";
  targetCtx.textAlign = "left";

  const lines = action.text.split("\n");
  const lineHeight = action.size * 1.2;

  const bounds = getTextBounds(action);

  lines.forEach((line, index) => {
    let drawX = action.x;

    if (action.align === "center") {
      drawX += bounds.width / 2;
    } else if (action.align === "right") {
      drawX += bounds.width;
    }

    targetCtx.textAlign = action.align || "left";

    targetCtx.fillText(
      line,
      drawX,
      action.y + index * lineHeight + action.size * 0.05,
    );
  });

  targetCtx.restore();
}

// ========================================
// DRAW COMPLETE ACTION
// ========================================

function drawCompleteStroke(action) {
  if (!action) return;

  // RESTORE BRUSH ACTIONS MUST NOT BE DRAWN
  // ON THE NORMAL DRAWING CANVAS.
  // They are handled separately by rebuildRestoreMask().
  if (action.type === "restoreStroke") {
    return;
  }

  // These actions modify existing text objects.
  // They should not be drawn as independent objects.
  if (
    action.type === "textTransform" ||
    action.type === "textEdit" ||
    action.type === "textDelete"
  ) {
    return;
  }

  // Shapes
  if (action.type === "shape") {
    drawShape(action);
    return;
  }

  // Text
  if (action.type === "text") {
    drawText(action);
    return;
  }

  // Only normal Brush and Eraser strokes continue here.
  if (action.tool !== "brush" && action.tool !== "eraser") {
    return;
  }

  if (!action.points || action.points.length === 0) {
    return;
  }

  const points = action.points;

  if (points.length === 1) {
    drawStrokeSegment(action, points[0], points[0]);
    return;
  }

  for (let i = 1; i < points.length; i++) {
    drawStrokeSegment(action, points[i - 1], points[i]);
  }
}

// ========================================
// REBUILD SELECTED LAYER DRAWINGS
// ========================================

function rebuildDrawingLayer(skipAction = null) {
  const layer = getSelectedImageLayer();

  // Rebuild image drawing data only when an image layer is selected.
  if (layer && drawingCtx) {
    drawingCtx.clearRect(0, 0, drawingCanvas.width, drawingCanvas.height);

    drawingActions.forEach((action) => {
      if (action === skipAction) return;

      drawCompleteStroke(action);
    });

    // Synchronize the selected image layer.
    layer.drawingCanvas = drawingCanvas;
    layer.drawingActions = drawingActions;
    layer.redoStack = redoStack;
  }

  // Always refresh the canvas, including text-only projects.
  renderCanvas();
  updateLayersPanel();
}

// ========================================
// BACKGROUND SETTINGS
// ========================================

function updateBackground() {
  backgroundType = backgroundInput.value;
  backgroundColor = backgroundColorInput.value;

  customColorGroup.hidden = backgroundType !== "custom";

  renderCanvas();
}

backgroundInput.addEventListener("change", updateBackground);

backgroundColorInput.addEventListener("input", () => {
  backgroundColor = backgroundColorInput.value;
  renderCanvas();
});

// ========================================
// PRESET DIMENSIONS
// ========================================

presetInput.addEventListener("change", () => {
  const value = presetInput.value;

  if (value === "custom") return;

  const [width, height] = value.split("x").map(Number);

  widthInput.value = width;
  heightInput.value = height;
});

// ========================================
// APPLY CANVAS SETTINGS
// ========================================

document.getElementById("applyCanvasBtn").addEventListener("click", () => {
  const width = Number(widthInput.value);
  const height = Number(heightInput.value);

  if (!Number.isInteger(width) || !Number.isInteger(height)) {
    alert("Please enter valid canvas dimensions.");
    return;
  }

  backgroundType = backgroundInput.value;
  backgroundColor = backgroundColorInput.value;

  createCanvas(width, height);
});

// ========================================
// CREATE CANVAS BUTTONS
// ========================================

function openNewCanvas() {
  const width = Number(widthInput.value) || 1920;
  const height = Number(heightInput.value) || 1080;

  createCanvas(width, height);
}

document
  .getElementById("createCanvasBtn")
  .addEventListener("click", openNewCanvas);

document
  .getElementById("newCanvasBtn")
  .addEventListener("click", openNewCanvas);

document
  .getElementById("panelCreateBtn")
  .addEventListener("click", openNewCanvas);

// ========================================
// IMPORT IMAGE
// ========================================

function openImagePicker() {
  imageInput.click();
}

document
  .getElementById("uploadImageBtn")
  .addEventListener("click", openImagePicker);

document
  .getElementById("panelUploadBtn")
  .addEventListener("click", openImagePicker);

imageInput.addEventListener("change", (event) => {
  const file = event.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select a valid image.");
    imageInput.value = "";
    return;
  }

  const image = new Image();
  const objectURL = URL.createObjectURL(file);

  image.onload = () => {
    // Check whether this is the first uploaded image.
    const isFirstImage = !canvasCreated;

    // Create an exact-size canvas for the first image.
    if (isFirstImage) {
      createCanvas(image.naturalWidth, image.naturalHeight);

      // Stop if canvas creation failed validation.
      if (!canvasCreated) {
        imageInput.value = "";
        URL.revokeObjectURL(objectURL);
        return;
      }
    }

    // Calculate initial image size.
    const scale = isFirstImage
      ? 1
      : Math.min(
          (canvas.width * 0.8) / image.naturalWidth,
          (canvas.height * 0.8) / image.naturalHeight,
          1,
        );

    const imageWidthValue = image.naturalWidth * scale;
    const imageHeightValue = image.naturalHeight * scale;

    const imageXValue = (canvas.width - imageWidthValue) / 2;
    const imageYValue = (canvas.height - imageHeightValue) / 2;

    // Initialize restore data for this image.
    initializeRestoreMask(image.naturalWidth, image.naturalHeight);

    // Create a separate layer.
    const newLayer = {
      id: nextImageLayerId++,
      name: file.name,

      image: image,
      originalImage: image,

      x: imageXValue,
      y: imageYValue,
      width: imageWidthValue,
      height: imageHeightValue,

      ...createLayerDrawingData(image.naturalWidth, image.naturalHeight),

      visible: true,
      locked: false,

      backgroundRemoved: false,

      restoreMaskCanvas: restoreMaskCanvas,
      restoreMaskCtx: restoreMaskCtx,

      restoreLayerCanvas: restoreLayerCanvas,
      restoreLayerCtx: restoreLayerCtx,
      opacity: 1,
    };

    // Add the new layer without removing previous images.
    imageLayers.push(newLayer);

    layerOrder.push({
      type: "image",
      id: newLayer.id,
    });

    // Select the newly imported layer and activate its drawing storage.
    selectImageLayer(newLayer);

    // Synchronize existing editor variables.
    importedImage = newLayer.image;
    originalImage = newLayer.originalImage;

    imageX = newLayer.x;
    imageY = newLayer.y;
    imageWidth = newLayer.width;
    imageHeight = newLayer.height;

    restoreMaskCanvas = newLayer.restoreMaskCanvas;
    restoreMaskCtx = newLayer.restoreMaskCtx;

    restoreLayerCanvas = newLayer.restoreLayerCanvas;
    restoreLayerCtx = newLayer.restoreLayerCtx;

    backgroundRemoved = false;
    restoring = false;
    restoreLastPoint = null;

    selectedImage = true;
    selectedTextAction = null;

    renderCanvas();
    updateLayersPanel();
    fitCanvas();

    imageInfo.textContent = `${image.naturalWidth} × ${image.naturalHeight} PX`;

    imageInput.value = "";
    URL.revokeObjectURL(objectURL);
  };

  image.onerror = () => {
    alert("Unable to load this image.");
    imageInput.value = "";
    URL.revokeObjectURL(objectURL);
  };

  image.src = objectURL;
});

// ========================================
// ADD EMPTY LAYER BUTTON
// ========================================

document.getElementById("addEmptyLayerBtn").addEventListener("click", () => {
  createEmptyImageLayer();
});

// ========================================
// DRAG AND DROP IMAGE IMPORT
// ========================================

canvasArea.addEventListener("dragover", (event) => {
  event.preventDefault();

  event.dataTransfer.dropEffect = "copy";

  canvasArea.classList.add("drag-over");
});

canvasArea.addEventListener("dragleave", (event) => {
  if (!canvasArea.contains(event.relatedTarget)) {
    canvasArea.classList.remove("drag-over");
  }
});

canvasArea.addEventListener("drop", (event) => {
  event.preventDefault();

  canvasArea.classList.remove("drag-over");

  const files = Array.from(event.dataTransfer.files);

  const imageFile = files.find((file) => file.type.startsWith("image/"));

  if (!imageFile) {
    alert("Please drop a valid image file.");
    return;
  }

  const dataTransfer = new DataTransfer();

  dataTransfer.items.add(imageFile);

  imageInput.files = dataTransfer.files;

  imageInput.dispatchEvent(new Event("change", { bubbles: true }));
});

// ========================================
// REMOVE BACKGROUND - SELECTED IMAGE LAYER
// ========================================

removeBackgroundBtn?.addEventListener("click", async () => {
  const targetLayer = getSelectedImageLayer();

  if (!canvasCreated || !targetLayer || !selectedImage) {
    alert("Please import and select an image first.");
    return;
  }

  if (targetLayer.backgroundRemoved) {
    alert("Background has already been removed.");
    return;
  }

  // Save the selected layer's current state before processing.
  syncSelectedImageLayer();

  // Capture the exact layer and image being processed.
  const sourceImage = targetLayer.image;

  if (!sourceImage) {
    alert("Selected image is not available.");
    return;
  }

  let resultURL = null;

  try {
    removeBackgroundBtn.disabled = true;
    removeBackgroundBtn.textContent = "PROCESSING...";

    // ========================================
    // CONVERT IMAGE INTO BLOB
    // Supports Image elements and Canvas elements
    // ========================================

    const sourceWidth =
      sourceImage.naturalWidth || sourceImage.videoWidth || sourceImage.width;

    const sourceHeight =
      sourceImage.naturalHeight ||
      sourceImage.videoHeight ||
      sourceImage.height;

    if (!sourceWidth || !sourceHeight) {
      throw new Error("Invalid image dimensions.");
    }

    const tempCanvas = document.createElement("canvas");

    tempCanvas.width = sourceWidth;
    tempCanvas.height = sourceHeight;

    const tempCtx = tempCanvas.getContext("2d");

    if (!tempCtx) {
      throw new Error("Unable to create image conversion context.");
    }

    tempCtx.drawImage(sourceImage, 0, 0, sourceWidth, sourceHeight);

    const imageBlob = await new Promise((resolve, reject) => {
      tempCanvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Image conversion failed."));
        }
      }, "image/png");
    });

    // ========================================
    // AI BACKGROUND REMOVAL
    // ========================================

    // Process the captured image, not whichever image is selected later.
    resultURL = await window.DarkForgeAI.removeBackground(imageBlob);

    const processedImage = new Image();

    await new Promise((resolve, reject) => {
      processedImage.onload = resolve;
      processedImage.onerror = () => {
        reject(new Error("Unable to load processed image."));
      };

      processedImage.src = resultURL;
    });

    // ========================================
    // UPDATE SELECTED IMAGE LAYER
    // ========================================

    targetLayer.image = processedImage;
    targetLayer.backgroundRemoved = true;

    // If the same layer is still selected, refresh its editor state.
    if (selectedImageLayerId === targetLayer.id) {
      selectImageLayer(targetLayer);
    }

    renderCanvas();
  } catch (error) {
    console.error("Background removal error:", error);

    alert("Background removal failed. Check the console.");
  } finally {
    if (resultURL) {
      URL.revokeObjectURL(resultURL);
    }

    removeBackgroundBtn.disabled = false;
    removeBackgroundBtn.textContent = "✂️ REMOVE BACKGROUND";
  }
});

// ========================================
// TOOL SELECTION
// ========================================

const toolButtons = {
  move: document.getElementById("moveTool"),
  marquee: document.getElementById("marqueeTool"),
  crop: document.getElementById("cropTool"),
  brush: document.getElementById("brushTool"),
  eraser: document.getElementById("eraserTool"),
  restore: document.getElementById("restoreBrushTool"),
  shapes: document.getElementById("shapesTool"),
  text: document.getElementById("textTool"),
  picker: document.getElementById("pickerTool"),
  hand: document.getElementById("handTool"),
};

function selectTool(toolName) {
  if (textEditor) {
    commitInlineTextEditor();
  }

  currentTool = toolName;

  // When switching to Text Tool, clear the previous text selection
  // and reset the settings for adding new text.
  if (toolName === "text") {
    selectedTextAction = null;

    textContent = "";
    textSize = Number(textSizeInput?.defaultValue || 40);
    textColor = textColorInput?.defaultValue || "#ffffff";
    textFont = textFontInput?.value || "Arial";
    textBold = false;
    textItalic = false;
    textAlign = "left";

    if (textContentInput) textContentInput.value = textContent;
    if (textSizeInput) textSizeInput.value = String(textSize);
    if (textSizeValue) textSizeValue.textContent = `${textSize} px`;
    if (textColorInput) textColorInput.value = textColor;
    if (textFontInput) textFontInput.value = textFont;

    updateTextStyleButtons();
  }

  // Clear text selection when switching to other tools
  if (toolName !== "move" && toolName !== "text") {
    selectedTextAction = null;
  }

  Object.values(toolButtons).forEach((button) => {
    if (button) {
      button.classList.remove("active");
    }
  });

  const selectedButton = toolButtons[toolName];

  if (selectedButton) {
    selectedButton.classList.add("active");
  }

  updateToolSettingsVisibility(toolName);

  canvas.style.cursor =
    toolName === "text"
      ? "text"
      : toolName === "marquee"
        ? "crosshair"
        : toolName === "brush" ||
            toolName === "eraser" ||
            toolName === "restore"
          ? "none"
          : "default";

  updateBrushCursor();
  renderCanvas();
}

Object.entries(toolButtons).forEach(([toolName, button]) => {
  if (!button) return;

  button.addEventListener("click", () => {
    selectTool(toolName);
  });
});

updateToolSettingsVisibility(currentTool);

// ========================================
// MARQUEE SELECTION TYPE
// ========================================

marqueeTypeInput?.addEventListener("change", () => {
  marqueeType = marqueeTypeInput.value;

  renderCanvas();
});

// ========================================
// CROP MODE SETTINGS
// ========================================

function updateCropModeVisibility() {
  const mode = cropModeInput?.value || "select";

  if (selectCropOptions) {
    selectCropOptions.style.display = mode === "select" ? "block" : "none";
  }

  if (shapeCropOptions) {
    shapeCropOptions.style.display = mode === "shape" ? "block" : "none";
  }

  if (magneticCropOptions) {
    magneticCropOptions.style.display = mode === "magnetic" ? "block" : "none";
  }
}

// CROP MODE CHANGE
cropModeInput?.addEventListener("change", () => {
  const isMagnetic = cropModeInput.value === "magnetic";

  if (isMagnetic && cropTargetInput) {
    cropTargetInput.value = "image";
  }

  updateCropModeVisibility();
});

// CROP TARGET CHANGE
cropTargetInput?.addEventListener("change", () => {
  if (
    cropModeInput?.value === "magnetic" &&
    cropTargetInput.value === "canvas"
  ) {
    cropTargetInput.value = "image";

    return;
  }
});

// MAGNETIC SENSITIVITY
magneticSensitivityInput?.addEventListener("input", () => {
  if (magneticSensitivityValue) {
    magneticSensitivityValue.textContent = magneticSensitivityInput.value;
  }
});

// INITIALIZE CROP SETTINGS
updateCropModeVisibility();

// ========================================
// CROP CANCEL BUTTON
// ========================================

cancelCropBtn?.addEventListener("click", () => {
  cancelCropSelection();
});

// ========================================
// APPLY CROP BUTTON
// ========================================

applyCropBtn?.addEventListener("click", () => {
  const mode = cropModeInput?.value || "select";
  const target = cropTargetInput?.value || "canvas";

  // SHAPE CROP
  if (mode === "shape") {
    if (target === "canvas") {
      applyCanvasShapeCrop();
      return;
    }

    if (target === "image") {
      applyImageShapeCrop();
      return;
    }
  }

  // SELECT CROP
  if (mode === "select") {
    if (target === "image") {
      applyImageCrop();
      return;
    }

    if (target === "canvas") {
      applyCanvasCrop();
      return;
    }
  }

  // MAGNETIC CROP
  if (mode === "magnetic") {
    if (target !== "image") {
      alert("Magnetic Crop is available for Image Target only.");
      return;
    }

    applyImageMagneticCrop();
    return;
  }
});

// ========================================
// BRUSH CURSOR
// ========================================

const toolCursor = document.createElement("div");
toolCursor.className = "tool-cursor";
document.body.appendChild(toolCursor);

let cursorX = 0;
let cursorY = 0;
let cursorInsideCanvas = false;

function updateBrushCursor() {
  if (
    !canvasCreated ||
    !cursorInsideCanvas ||
    (currentTool !== "brush" &&
      currentTool !== "eraser" &&
      currentTool !== "restore")
  ) {
    toolCursor.style.display = "none";
    return;
  }

  const rect = canvas.getBoundingClientRect();

  if (!rect.width || !canvas.width) return;

  const scale = rect.width / canvas.width;

  const size =
    currentTool === "brush"
      ? brushSize
      : currentTool === "eraser"
        ? eraserSize
        : restoreBrushSize;

  const diameter = Math.max(2, size * scale);

  toolCursor.style.width = `${diameter}px`;
  toolCursor.style.height = `${diameter}px`;
  toolCursor.style.left = `${cursorX}px`;
  toolCursor.style.top = `${cursorY}px`;
  toolCursor.style.display = "block";
}

canvas.addEventListener("pointerenter", (event) => {
  cursorInsideCanvas = true;
  cursorX = event.clientX;
  cursorY = event.clientY;
  updateBrushCursor();
});

canvas.addEventListener("pointermove", (event) => {
  cursorInsideCanvas = true;
  cursorX = event.clientX;
  cursorY = event.clientY;

  const position = getCanvasCoordinates(event);

  if (currentTool === "text") {
    // Check resize handles first.
    if (selectedTextAction) {
      const handle = getTextResizeHandle(position, selectedTextAction);

      if (handle) {
        const cursorMap = {
          nw: "nwse-resize",
          se: "nwse-resize",
          ne: "nesw-resize",
          sw: "nesw-resize",
        };

        canvas.style.cursor = cursorMap[handle];
      } else {
        const hitText = findTextAtPosition(position);
        canvas.style.cursor = hitText ? "move" : "text";
      }
    } else {
      const hitText = findTextAtPosition(position);
      canvas.style.cursor = hitText ? "move" : "text";
    }
  } else if (currentTool === "move") {
    if (selectedTextAction) {
      const handle = getTextResizeHandle(position, selectedTextAction);

      if (handle) {
        const cursorMap = {
          nw: "nwse-resize",
          se: "nwse-resize",
          ne: "nesw-resize",
          sw: "nesw-resize",
        };

        canvas.style.cursor = cursorMap[handle];
      } else {
        const hitText = findTextAtPosition(position);
        canvas.style.cursor = hitText ? "move" : "default";
      }
    } else {
      const hitText = findTextAtPosition(position);
      canvas.style.cursor = hitText ? "move" : "default";
    }
  }

  if (
    currentTool !== "move" ||
    !selectedTextAction ||
    !getTextResizeHandle(position, selectedTextAction)
  ) {
    updateBrushCursor();
  }
});

canvas.addEventListener("pointerleave", () => {
  cursorInsideCanvas = false;
  toolCursor.style.display = "none";
});

// ========================================
// BRUSH SETTINGS
// ========================================

if (brushSizeInput) {
  brushSizeInput.addEventListener("input", () => {
    brushSize = Number(brushSizeInput.value);

    if (brushSizeValue) {
      brushSizeValue.textContent = `${brushSize} px`;
    }

    updateBrushCursor();
  });
}

if (brushColorInput) {
  brushColorInput.addEventListener("input", () => {
    brushColor = brushColorInput.value;
  });
}

restoreBrushSizeInput?.addEventListener("input", () => {
  restoreBrushSize = Number(restoreBrushSizeInput.value);
  restoreBrushSizeValue.textContent = `${restoreBrushSize} px`;

  updateBrushCursor();
});

// ========================================
// ERASER SETTINGS
// ========================================

if (eraserSizeInput) {
  eraserSizeInput.addEventListener("input", () => {
    eraserSize = Number(eraserSizeInput.value);

    if (eraserSizeValue) {
      eraserSizeValue.textContent = `${eraserSize} px`;
    }

    updateBrushCursor();
  });
}

// ========================================
// SHAPES SETTINGS
// ========================================

if (shapeTypeInput) {
  shapeTypeInput.addEventListener("change", () => {
    shapeType = shapeTypeInput.value;
  });
}

if (shapeColorInput) {
  shapeColorInput.addEventListener("input", () => {
    shapeColor = shapeColorInput.value;
  });
}

if (shapeSizeInput) {
  shapeSizeInput.addEventListener("input", () => {
    shapeSize = Number(shapeSizeInput.value);

    if (shapeSizeValue) {
      shapeSizeValue.textContent = `${shapeSize} px`;
    }
  });
}

// ========================================
// TEXT STYLE BUTTONS
// ========================================

function updateTextStyleButtons() {
  textBoldBtn?.classList.toggle("active", textBold);
  textItalicBtn?.classList.toggle("active", textItalic);

  textAlignLeftBtn?.classList.toggle("active", textAlign === "left");

  textAlignCenterBtn?.classList.toggle("active", textAlign === "center");

  textAlignRightBtn?.classList.toggle("active", textAlign === "right");
}

// ========================================
// UPDATE SELECTED TEXT PROPERTY
// ========================================

function updateSelectedTextStyle(property, value) {
  if (!selectedTextAction) return false;

  const action = selectedTextAction;

  const before = copyTextProperties(action);

  if (action[property] === value) return false;

  action[property] = value;

  const after = copyTextProperties(action);

  drawingActions.push({
    type: "textEdit",
    target: action,
    before,
    after,
  });

  redoStack = [];

  rebuildDrawingLayer();

  return true;
}

// ========================================
// TEXT CONTENT INPUT
// ========================================

// When an existing text object is selected,
// this input edits that object instead of
// only changing the default text for new objects.

textContentInput?.addEventListener("focus", () => {
  if (!selectedTextAction) return;

  textContentBefore = copyTextProperties(selectedTextAction);
  textContentEditingAction = selectedTextAction;
});

textContentInput?.addEventListener("input", () => {
  textContent = textContentInput.value;

  if (!selectedTextAction) return;

  selectedTextAction.text = textContentInput.value;

  rebuildDrawingLayer();
});

textContentInput?.addEventListener("blur", () => {
  if (!textContentEditingAction || !textContentBefore) {
    return;
  }

  const action = textContentEditingAction;
  const before = textContentBefore;
  const after = copyTextProperties(action);

  const changed = Object.keys(before).some((key) => before[key] !== after[key]);

  if (changed) {
    drawingActions.push({
      type: "textEdit",
      target: action,
      before,
      after,
    });

    redoStack = [];
  }

  textContentBefore = null;
  textContentEditingAction = null;
});

// ========================================
// TEXT SIZE INPUT
// ========================================

textSizeInput?.addEventListener("input", () => {
  textSize = Number(textSizeInput.value);

  if (textSizeValue) {
    textSizeValue.textContent = `${textSize} px`;
  }

  if (selectedTextAction) {
    updateSelectedTextStyle("size", textSize);
  }
});

// ========================================
// TEXT COLOR INPUT
// ========================================

textColorInput?.addEventListener("input", () => {
  textColor = textColorInput.value;

  if (selectedTextAction) {
    updateSelectedTextStyle("color", textColor);
  }
});

// ========================================
// TEXT FONT INPUT
// ========================================

textFontInput?.addEventListener("change", () => {
  textFont = textFontInput.value;

  if (selectedTextAction) {
    updateSelectedTextStyle("font", textFont);
  }
});

// ========================================
// BOLD
// ========================================

textBoldBtn?.addEventListener("click", () => {
  textBold = !textBold;

  updateTextStyleButtons();

  if (selectedTextAction) {
    updateSelectedTextStyle("bold", textBold);
  }
});

// ========================================
// ITALIC
// ========================================

textItalicBtn?.addEventListener("click", () => {
  textItalic = !textItalic;

  updateTextStyleButtons();

  if (selectedTextAction) {
    updateSelectedTextStyle("italic", textItalic);
  }
});

// ========================================
// ALIGNMENT
// ========================================

function setTextAlignment(alignment) {
  textAlign = alignment;

  updateTextStyleButtons();

  if (selectedTextAction) {
    updateSelectedTextStyle("align", alignment);
  }
}

textAlignLeftBtn?.addEventListener("click", () => {
  setTextAlignment("left");
});

textAlignCenterBtn?.addEventListener("click", () => {
  setTextAlignment("center");
});

textAlignRightBtn?.addEventListener("click", () => {
  setTextAlignment("right");
});

updateTextStyleButtons();

// ========================================
// CREATE TEXT LAYER
// ========================================

function createTextLayer(textAction) {
  const textLayer = {
    id: nextTextLayerId++,
    name: `Text Layer ${nextTextLayerId - 1}`,
    type: "text",
    visible: true,
    locked: false,
    opacity: 1,
    clipToLayerId: null,
    clipToLayerType: null,
    action: textAction,

    // Independent undo/redo history
    history: [],
    redoHistory: [],
  };

  textLayers.push(textLayer);

  layerOrder.push({
    type: "text",
    id: textLayer.id,
  });

  selectedTextLayerId = textLayer.id;
  selectedTextLayer = textLayer;
  selectedTextAction = textAction;

  return textLayer;
}

// ========================================
// CREATE SHAPE LAYER
// ========================================

function createShapeLayer(shapeData) {
  const newLayer = {
    id: Date.now() + Math.random(),

    name: `${shapeData.shape} ${shapeLayers.length + 1}`,

    type: "shape",

    visible: true,
    locked: false,
    opacity: 1,
    clipToLayerId: null,
    clipToLayerType: null,

    shape: {
      ...shapeData,
    },

    history: [],
    redoHistory: [],
  };

  shapeLayers.push(newLayer);

  layerOrder.push({
    type: "shape",
    id: newLayer.id,
  });

  updateLayersPanel();
  renderCanvas();

  return newLayer;
}

// ========================================
// DUPLICATE TEXT LAYER
// ========================================

function duplicateTextLayer(layerId) {
  const originalLayer = textLayers.find((layer) => layer.id === layerId);

  if (!originalLayer) return;

  const duplicatedLayer = {
    ...originalLayer,

    id: nextTextLayerId++,
    name: `${originalLayer.name} Copy`,

    // Independent clipping relationship.
    clipToLayerId: null,
    clipToLayerType: null,

    // Create independent text properties
    action: { ...originalLayer.action },

    // Independent undo/redo history
    history: [],
    redoHistory: [],

    visible: true,
    locked: false,
  };

  textLayers.push(duplicatedLayer);
  layerOrder.push({
    type: "text",
    id: duplicatedLayer.id,
  });

  selectedTextLayerId = duplicatedLayer.id;
  selectedTextLayer = duplicatedLayer;
  selectedTextAction = duplicatedLayer.action;

  selectedImage = false;

  syncTextSettingsFromSelection(duplicatedLayer.action);

  selectTool("move");
  updateToolSettingsVisibility("move");

  renderCanvas();
  updateLayersPanel();
  updateLayerOptionsPopup(duplicatedLayer);
}

// ========================================
// DELETE TEXT LAYER
// ========================================

function deleteTextLayer(layerId) {
  const layerIndex = textLayers.findIndex((layer) => layer.id === layerId);

  if (layerIndex === -1) return;

  const deletedLayer = textLayers.splice(layerIndex, 1)[0];

  // Remove from unified layer order.
  layerOrder = layerOrder.filter(
    (item) => !(item.type === "text" && item.id === layerId),
  );

  // Clear selection if the deleted layer was selected.
  if (selectedTextLayerId === layerId) {
    selectedTextLayerId = null;
    selectedTextLayer = null;
    selectedTextAction = null;
  }

  // Select another text layer if available.
  if (!selectedTextLayer && textLayers.length > 0) {
    const nextLayer = textLayers[Math.min(layerIndex, textLayers.length - 1)];

    selectedTextLayerId = nextLayer.id;
    selectedTextLayer = nextLayer;
    selectedTextAction = nextLayer.action;

    syncTextSettingsFromSelection(nextLayer.action);
  }

  renderCanvas();
  updateLayersPanel();
}

// ========================================
// DUPLICATE SHAPE LAYER
// ========================================

function duplicateShapeLayer(layerId) {
  const originalLayer = shapeLayers.find((layer) => layer.id === layerId);

  if (!originalLayer) return;

  const newLayer = {
    id: Date.now() + Math.random(),

    name: `${originalLayer.name} Copy`,

    type: "shape",

    // Independent clipping relationship.
    clipToLayerId: null,
    clipToLayerType: null,

    visible: originalLayer.visible,
    locked: false,
    opacity: originalLayer.opacity ?? 1,

    shape: {
      ...originalLayer.shape,
    },

    history: [],
    redoHistory: [],
  };

  // Add duplicated shape to storage.
  shapeLayers.push(newLayer);

  // Place it immediately above the original layer.
  const originalIndex = layerOrder.findIndex(
    (item) => item.type === "shape" && item.id === layerId,
  );

  if (originalIndex !== -1) {
    layerOrder.splice(originalIndex + 1, 0, {
      type: "shape",
      id: newLayer.id,
    });
  }

  // Select the duplicated shape.
  selectedImage = false;
  selectedImageLayerId = null;

  selectedTextAction = null;
  selectedTextLayer = null;
  selectedTextLayerId = null;

  selectedShapeLayer = newLayer;
  selectedShapeLayerId = newLayer.id;

  updateLayersPanel();
  renderCanvas();
}

// ========================================
// DELETE SHAPE LAYER
// ========================================

function deleteShapeLayer(layerId) {
  const layer = shapeLayers.find((item) => item.id === layerId);

  if (!layer) return;

  // Remove from shape storage.
  shapeLayers = shapeLayers.filter((item) => item.id !== layerId);

  // Remove from unified layer order.
  layerOrder = layerOrder.filter(
    (item) => !(item.type === "shape" && item.id === layerId),
  );

  // Clear selection if this was the selected shape.
  if (selectedShapeLayerId === layerId) {
    selectedShapeLayer = null;
    selectedShapeLayerId = null;
  }

  // Clear active drawing if necessary.
  if (activeStroke?.layerId === layerId) {
    activeStroke = null;
  }

  renderCanvas();
  updateLayersPanel();
}

// ========================================
// ADD TEXT TO CENTER
// ========================================

addTextBtn?.addEventListener("click", () => {
  if (!canvasCreated) {
    alert("Create a canvas first.");
    return;
  }

  textContent = textContentInput?.value || "";

  if (!textContent.trim()) {
    alert("Please enter some text first.");
    textContentInput?.focus();
    return;
  }

  textSize = Number(textSizeInput?.value || textSize);
  textColor = textColorInput?.value || textColor;
  textFont = textFontInput?.value || textFont;

  drawingCtx.save();

  drawingCtx.font = `${textBold ? "bold" : "normal"} ${textItalic ? "italic" : "normal"} ${textSize}px "${textFont}"`;

  const lines = textContent.split("\n");

  let maxWidth = 0;

  lines.forEach((line) => {
    maxWidth = Math.max(maxWidth, drawingCtx.measureText(line).width);
  });

  drawingCtx.restore();

  const textHeight = lines.length * textSize * 1.2;

  const textAction = {
    type: "text",
    text: textContent,

    x: (canvas.width - maxWidth) / 2,
    y: (canvas.height - textHeight) / 2,

    size: textSize,
    color: textColor,
    font: textFont,

    bold: textBold,
    italic: textItalic,
    align: textAlign,
  };

  // ========================================
  // CREATE INDEPENDENT TEXT LAYER
  // ========================================

  const textLayer = createTextLayer(textAction);

  selectedTextAction = textLayer.action;
  selectedImage = false;

  // Immediately refresh the canvas and Layers panel
  renderCanvas();
  updateLayersPanel();

  syncTextSettingsFromSelection(textAction);

  selectTool("move");

  updateToolSettingsVisibility("move");
});

// ========================================
// CANVAS COORDINATES
// ========================================

// ========================================
// GET SELECTED LAYER DRAWING COORDINATES
// ========================================

function getLayerDrawingCoordinates(position, layer) {
  if (!layer || !layer.drawingCanvas) return null;

  // Check whether the pointer is inside the image.
  const insideImage =
    position.x >= layer.x &&
    position.x <= layer.x + layer.width &&
    position.y >= layer.y &&
    position.y <= layer.y + layer.height;

  if (!insideImage) return null;

  // Convert document coordinates into image-local coordinates.
  const scaleX = layer.drawingCanvas.width / layer.width;
  const scaleY = layer.drawingCanvas.height / layer.height;

  return {
    x: (position.x - layer.x) * scaleX,
    y: (position.y - layer.y) * scaleY,
  };
}

// ========================================
// TEXT HIT TESTING
// ========================================

function findTextAtPosition(position) {
  for (let i = textLayers.length - 1; i >= 0; i--) {
    const layer = textLayers[i];

    if (!layer.visible || layer.locked || !layer.action) continue;

    const action = layer.action;

    const bounds = getTextBounds(action);
    const padding = Math.max(5, action.size * 0.12);

    const inside =
      position.x >= bounds.x - padding &&
      position.x <= bounds.x + bounds.width + padding &&
      position.y >= bounds.y - padding &&
      position.y <= bounds.y + bounds.height + padding;

    if (inside) return action;
  }

  return null;
}

// ========================================
// FIND SHAPE AT POSITION
// ========================================

function findShapeAtPosition(position) {
  return (
    [...shapeLayers].reverse().find((layer) => {
      if (!layer.visible || layer.locked || !layer.shape) {
        return false;
      }

      const shape = layer.shape;

      const left = Math.min(shape.startX, shape.endX);
      const top = Math.min(shape.startY, shape.endY);
      const width = Math.abs(shape.endX - shape.startX);
      const height = Math.abs(shape.endY - shape.startY);

      const padding = Math.max(8, shape.size);

      return (
        position.x >= left - padding &&
        position.x <= left + width + padding &&
        position.y >= top - padding &&
        position.y <= top + height + padding
      );
    }) || null
  );
}

// ========================================
// RESIZE HANDLE DETECTION
// ========================================

function getTextResizeHandle(position, action) {
  if (!action) return null;

  const bounds = getTextBounds(action);
  const hitSize = 12 / zoom;

  const handles = {
    nw: { x: bounds.x, y: bounds.y },
    ne: { x: bounds.x + bounds.width, y: bounds.y },
    sw: { x: bounds.x, y: bounds.y + bounds.height },

    se: {
      x: bounds.x + bounds.width,
      y: bounds.y + bounds.height,
    },
  };

  for (const [name, point] of Object.entries(handles)) {
    const distance = Math.hypot(position.x - point.x, position.y - point.y);

    if (distance <= hitSize) {
      return name;
    }
  }

  return null;
}

// ========================================
// START TEXT RESIZING
// ========================================

function startTextResize(action, handle, position) {
  resizingText = true;
  draggingText = false;

  resizeHandle = handle;

  textInteractionBefore = copyTextProperties(action);

  const bounds = getTextBounds(action);

  resizeStartSize = action.size;

  let anchorX;
  let anchorY;

  if (handle === "se") {
    anchorX = bounds.x;
    anchorY = bounds.y;
  } else if (handle === "nw") {
    anchorX = bounds.x + bounds.width;
    anchorY = bounds.y + bounds.height;
  } else if (handle === "ne") {
    anchorX = bounds.x;
    anchorY = bounds.y + bounds.height;
  } else {
    anchorX = bounds.x + bounds.width;
    anchorY = bounds.y;
  }

  resizeAnchor = {
    x: anchorX,
    y: anchorY,
  };

  resizeStartDistance = Math.hypot(position.x - anchorX, position.y - anchorY);

  if (resizeStartDistance < 1) {
    resizeStartDistance = 1;
  }
}

// ========================================
// UPDATE TEXT RESIZING
// ========================================

function updateTextResize(action, position) {
  if (!action || !resizeAnchor) return;

  const currentDistance = Math.hypot(
    position.x - resizeAnchor.x,
    position.y - resizeAnchor.y,
  );

  const scale = currentDistance / resizeStartDistance;

  const newSize = Math.max(8, Math.min(500, resizeStartSize * scale));

  action.size = newSize;

  const newBounds = getTextBounds(action);

  if (resizeHandle === "se") {
    action.x = resizeAnchor.x;
    action.y = resizeAnchor.y;
  } else if (resizeHandle === "nw") {
    action.x = resizeAnchor.x - newBounds.width;
    action.y = resizeAnchor.y - newBounds.height;
  } else if (resizeHandle === "ne") {
    action.x = resizeAnchor.x;
    action.y = resizeAnchor.y - newBounds.height;
  } else if (resizeHandle === "sw") {
    action.x = resizeAnchor.x - newBounds.width;
    action.y = resizeAnchor.y;
  }

  // Keep Text Settings synchronized while resizing

  if (textSizeInput) {
    textSizeInput.value = Math.round(action.size);
  }

  if (textSizeValue) {
    textSizeValue.textContent = `${Math.round(action.size)} px`;
  }

  textSizeInput.value = Math.round(action.size);

  rebuildDrawingLayer();
}

// ========================================
// INLINE TEXT EDITOR POSITION
// ========================================

function updateInlineTextEditorPosition() {
  if (!textEditor || !textEditorAction) return;

  const rect = canvas.getBoundingClientRect();

  const scaleX = rect.width / canvas.width;
  const scaleY = rect.height / canvas.height;

  const bounds = getTextBounds(textEditorAction);

  textEditor.style.left = `${rect.left + textEditorAction.x * scaleX}px`;

  textEditor.style.top = `${rect.top + textEditorAction.y * scaleY}px`;

  textEditor.style.width = `${Math.max(80, bounds.width * scaleX + 12)}px`;

  textEditor.style.height = `${Math.max(30, bounds.height * scaleY + 8)}px`;

  textEditor.style.fontSize = `${textEditorAction.size * scaleY}px`;
}

// ========================================
// OPEN INLINE TEXT EDITOR
// ========================================

function openInlineTextEditor(action) {
  if (!action) return;

  if (textEditor) {
    commitInlineTextEditor();
  }

  selectedTextAction = action;

  syncTextSettingsFromSelection(action);

  updateToolSettingsVisibility(currentTool);

  textEditorAction = action;
  textEditorBefore = copyTextProperties(action);

  const editor = document.createElement("textarea");

  editor.className = "canvas-text-editor";
  editor.value = action.text;

  editor.spellcheck = false;

  editor.style.fontFamily = `"${action.font}"`;
  editor.style.fontWeight = action.bold ? "bold" : "normal";

  editor.style.fontStyle = action.italic ? "italic" : "normal";

  editor.style.textAlign = action.align || "left";
  editor.style.color = action.color;

  editor.style.background = "#ffffff00";
  editor.style.border = "1px dashed #000";
  editor.style.borderRadius = "2px";
  editor.style.padding = "4px";

  editor.style.zIndex = "10000";
  editor.style.position = "fixed";

  document.body.appendChild(editor);

  textEditor = editor;

  updateInlineTextEditorPosition();

  rebuildDrawingLayer(action);

  editor.addEventListener("input", () => {
    const lines = editor.value.split("\n");

    const lineHeight = action.size * 1.2;

    const rect = canvas.getBoundingClientRect();

    editor.style.height = `${Math.max(
      30,
      lines.length * lineHeight * (rect.height / canvas.height) + 8,
    )}px`;

    const measureCanvas = document.createElement("canvas");
    const measureCtx = measureCanvas.getContext("2d");

    measureCtx.font = getTextFont(action);

    let maxWidth = 0;

    lines.forEach((line) => {
      maxWidth = Math.max(maxWidth, measureCtx.measureText(line).width);
    });

    const scaleX = rect.width / canvas.width;

    editor.style.width = `${Math.max(80, maxWidth * scaleX + 12)}px`;
  });

  editor.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      cancelInlineTextEditor();
      return;
    }

    if (event.key === "Enter" && event.ctrlKey) {
      event.preventDefault();
      commitInlineTextEditor();
    }
  });

  editor.addEventListener("blur", () => {
    if (!textEditorFinishing) {
      commitInlineTextEditor();
    }
  });

  // Focus after the canvas pointer event finishes.
  requestAnimationFrame(() => {
    if (textEditor === editor) {
      editor.focus();
      editor.select();
    }
  });
}

// ========================================
// COMMIT INLINE TEXT EDITOR
// ========================================

function commitInlineTextEditor() {
  if (!textEditor || textEditorFinishing) return;

  textEditorFinishing = true;

  const editor = textEditor;
  const action = textEditorAction;
  const before = textEditorBefore;

  const newText = editor.value;

  if (newText.trim()) {
    action.text = newText;
  } else {
    action.text = before.text;
  }

  const after = copyTextProperties(action);

  const changed = Object.keys(before).some((key) => before[key] !== after[key]);

  if (changed) {
    drawingActions.push({
      type: "textEdit",
      target: action,
      before,
      after,
    });

    redoStack = [];
  }

  textEditor = null;
  textEditorAction = null;
  textEditorBefore = null;

  editor.remove();

  textEditorFinishing = false;

  selectedTextAction = action;

  syncTextSettingsFromSelection(action);

  rebuildDrawingLayer();

  updateToolSettingsVisibility(currentTool);
}

// ========================================
// CANCEL INLINE TEXT EDITOR
// ========================================

function cancelInlineTextEditor() {
  if (!textEditor || textEditorFinishing) return;

  textEditorFinishing = true;

  const editor = textEditor;
  const action = textEditorAction;

  if (action && textEditorBefore) {
    applyTextProperties(action, textEditorBefore);
  }

  textEditor = null;
  textEditorAction = null;
  textEditorBefore = null;

  editor.remove();

  textEditorFinishing = false;

  if (action) {
    selectedTextAction = action;
    syncTextSettingsFromSelection(action);
  }

  rebuildDrawingLayer();

  updateToolSettingsVisibility(currentTool);
}

// ========================================
// GET CANVAS COORDINATES
// ========================================

function getCanvasCoordinates(event) {
  const rect = canvas.getBoundingClientRect();

  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height),
  };
}

// ========================================
// HIDE ALIGNMENT GUIDES
// ========================================

function hideAlignmentGuides() {
  verticalGuide.hidden = true;
  horizontalGuide.hidden = true;

  topGuide.hidden = true;
  bottomGuide.hidden = true;

  leftGuide.hidden = true;
  rightGuide.hidden = true;

  imageCenterVerticalGuide.hidden = true;
  imageCenterHorizontalGuide.hidden = true;
}

// ========================================
// SMART ALIGNMENT + MAGNETIC SNAP
// ========================================

function updateAlignmentGuides(x, y, width, height) {
  const snapDistance = 20;

  const canvasCenterX = canvas.width / 2;
  const canvasCenterY = canvas.height / 2;

  let snappedX = x;
  let snappedY = y;

  const canvasRect = canvas.getBoundingClientRect();
  const stageRect = canvasStage.getBoundingClientRect();

  const scaleX = canvasRect.width / canvas.width;
  const scaleY = canvasRect.height / canvas.height;

  const canvasLeft = canvasRect.left - stageRect.left;
  const canvasTop = canvasRect.top - stageRect.top;

  // HIDE ALL GUIDES FIRST
  verticalGuide.hidden = true;
  horizontalGuide.hidden = true;

  imageCenterVerticalGuide.hidden = true;
  imageCenterHorizontalGuide.hidden = true;

  topGuide.hidden = true;
  bottomGuide.hidden = true;
  leftGuide.hidden = true;
  rightGuide.hidden = true;

  // ========================================
  // FIND BEST X-AXIS SNAP
  // ========================================

  let bestXSnap = null;

  function checkXSnap(difference, guide, position) {
    if (Math.abs(difference) > snapDistance) return;

    if (
      bestXSnap === null ||
      Math.abs(difference) < Math.abs(bestXSnap.difference)
    ) {
      bestXSnap = {
        difference,
        guide,
        position,
      };
    }
  }

  // CANVAS CENTER
  checkXSnap(canvasCenterX - (x + width / 2), verticalGuide, canvasCenterX);

  // ========================================
  // FIND BEST Y-AXIS SNAP
  // ========================================

  let bestYSnap = null;

  function checkYSnap(difference, guide, position) {
    if (Math.abs(difference) > snapDistance) return;

    if (
      bestYSnap === null ||
      Math.abs(difference) < Math.abs(bestYSnap.difference)
    ) {
      bestYSnap = {
        difference,
        guide,
        position,
      };
    }
  }

  // CANVAS CENTER
  checkYSnap(canvasCenterY - (y + height / 2), horizontalGuide, canvasCenterY);

  // ========================================
  // CHECK OTHER IMAGE LAYERS
  // ========================================

  imageLayers.forEach((layer) => {
    if (layer.id === selectedImageLayerId) return;

    const otherLeft = layer.x;
    const otherRight = layer.x + layer.width;
    const otherTop = layer.y;
    const otherBottom = layer.y + layer.height;

    const otherCenterX = layer.x + layer.width / 2;
    const otherCenterY = layer.y + layer.height / 2;

    // IMAGE CENTER TO IMAGE CENTER
    checkXSnap(
      otherCenterX - (x + width / 2),
      imageCenterVerticalGuide,
      otherCenterX,
    );

    checkYSnap(
      otherCenterY - (y + height / 2),
      imageCenterHorizontalGuide,
      otherCenterY,
    );

    // LEFT EDGE TO LEFT EDGE
    checkXSnap(otherLeft - x, leftGuide, otherLeft);

    // RIGHT EDGE TO RIGHT EDGE
    checkXSnap(otherRight - (x + width), rightGuide, otherRight);

    // TOP EDGE TO TOP EDGE
    checkYSnap(otherTop - y, topGuide, otherTop);

    // BOTTOM EDGE TO BOTTOM EDGE
    checkYSnap(otherBottom - (y + height), bottomGuide, otherBottom);
  });

  // ========================================
  // APPLY X-AXIS SNAP
  // ========================================

  if (bestXSnap !== null) {
    snappedX = x + bestXSnap.difference;

    bestXSnap.guide.hidden = false;

    bestXSnap.guide.style.left = `${canvasLeft + bestXSnap.position * scaleX}px`;
  }

  // ========================================
  // APPLY Y-AXIS SNAP
  // ========================================

  if (bestYSnap !== null) {
    snappedY = y + bestYSnap.difference;

    bestYSnap.guide.hidden = false;

    bestYSnap.guide.style.top = `${canvasTop + bestYSnap.position * scaleY}px`;
  }

  return {
    x: snappedX,
    y: snappedY,
  };
}

// ========================================
// TEXT MAGNETIC ALIGNMENT
// ========================================

function updateTextAlignmentGuides(action) {
  // Clear previous guides before calculating new ones.
  if (!draggingText) {
    hideAlignmentGuides();

    return {
      x: action.x,
      y: action.y,
    };
  }

  hideAlignmentGuides();

  const bounds = getTextBounds(action);

  const x = bounds.x;
  const y = bounds.y;
  const width = bounds.width;
  const height = bounds.height;

  const snapDistance = 20;

  let snappedX = x;
  let snappedY = y;

  const canvasCenterX = canvas.width / 2;
  const canvasCenterY = canvas.height / 2;

  const canvasRect = canvas.getBoundingClientRect();
  const stageRect = canvasStage.getBoundingClientRect();

  const scaleX = canvasRect.width / canvas.width;
  const scaleY = canvasRect.height / canvas.height;

  const canvasLeft = canvasRect.left - stageRect.left;
  const canvasTop = canvasRect.top - stageRect.top;

  let bestXSnap = null;
  let bestYSnap = null;

  function checkXSnap(difference, guide, position) {
    if (Math.abs(difference) > snapDistance) return;

    if (
      bestXSnap === null ||
      Math.abs(difference) < Math.abs(bestXSnap.difference)
    ) {
      bestXSnap = { difference, guide, position };
    }
  }

  function checkYSnap(difference, guide, position) {
    if (Math.abs(difference) > snapDistance) return;

    if (
      bestYSnap === null ||
      Math.abs(difference) < Math.abs(bestYSnap.difference)
    ) {
      bestYSnap = { difference, guide, position };
    }
  }

  // Allow alignment when edges overlap or are close enough
  // to meet at a corner.
  function rangesNear(start1, end1, start2, end2) {
    return start1 <= end2 + snapDistance && end1 >= start2 - snapDistance;
  }

  // CANVAS CENTER
  checkXSnap(canvasCenterX - (x + width / 2), verticalGuide, canvasCenterX);

  checkYSnap(canvasCenterY - (y + height / 2), horizontalGuide, canvasCenterY);

  // CHECK OTHER OBJECTS
  function checkObject(left, top, objectWidth, objectHeight) {
    const right = left + objectWidth;
    const bottom = top + objectHeight;

    const centerX = left + objectWidth / 2;
    const centerY = top + objectHeight / 2;

    const horizontalNear = rangesNear(y, y + height, top, bottom);

    const verticalNear = rangesNear(x, x + width, left, right);

    // X ALIGNMENT
    if (horizontalNear) {
      // CENTER ALIGNMENT
      checkXSnap(centerX - (x + width / 2), imageCenterVerticalGuide, centerX);

      // LEFT EDGE ALIGNMENT
      checkXSnap(left - x, leftGuide, left);

      // RIGHT EDGE ALIGNMENT
      checkXSnap(right - (x + width), rightGuide, right);

      // EDGE-TO-EDGE STICKING
      checkXSnap(left - (x + width), leftGuide, left);
      checkXSnap(right - x, rightGuide, right);
    }

    // Y ALIGNMENT
    if (verticalNear) {
      // CENTER ALIGNMENT
      checkYSnap(
        centerY - (y + height / 2),
        imageCenterHorizontalGuide,
        centerY,
      );

      // TOP EDGE ALIGNMENT
      checkYSnap(top - y, topGuide, top);

      // BOTTOM EDGE ALIGNMENT
      checkYSnap(bottom - (y + height), bottomGuide, bottom);

      // EDGE-TO-EDGE STICKING
      checkYSnap(top - (y + height), topGuide, top);
      checkYSnap(bottom - y, bottomGuide, bottom);
    }
  }

  // CHECK IMAGE LAYERS
  imageLayers.forEach((layer) => {
    if (!layer.visible || layer.locked || layer.id === selectedImageLayerId) {
      return;
    }

    checkObject(layer.x, layer.y, layer.width, layer.height);
  });

  // CHECK OTHER TEXT LAYERS
  textLayers.forEach((layer) => {
    if (
      !layer.visible ||
      layer.locked ||
      !layer.action ||
      layer.action === action
    ) {
      return;
    }

    const other = getTextBounds(layer.action);

    checkObject(other.x, other.y, other.width, other.height);
  });

  // APPLY X SNAP
  if (bestXSnap) {
    snappedX += bestXSnap.difference;

    bestXSnap.guide.hidden = false;

    bestXSnap.guide.style.left = `${canvasLeft + bestXSnap.position * scaleX}px`;
  }

  // APPLY Y SNAP
  if (bestYSnap) {
    snappedY += bestYSnap.difference;

    bestYSnap.guide.hidden = false;

    bestYSnap.guide.style.top = `${canvasTop + bestYSnap.position * scaleY}px`;
  }

  return {
    x: snappedX,
    y: snappedY,
  };
}

document.addEventListener("pointerup", hideAlignmentGuides);
document.addEventListener("pointercancel", hideAlignmentGuides);

// ========================================
// START DRAWING OR MOVING
// ========================================

canvas.addEventListener("pointerdown", (event) => {
  if (!canvasCreated || event.button !== 0) return;

  const position = getCanvasCoordinates(event);

  // ========================================
  // MARQUEE TOOL - START SELECTION
  // ========================================

  if (currentTool === "marquee") {
    const layer = getSelectedImageLayer();

    // Require a valid selected image layer.
    if (
      !selectedImage ||
      !layer ||
      !layer.image ||
      layer.isEmptyLayer ||
      !layer.visible ||
      layer.locked
    ) {
      return;
    }

    // Allow selection anywhere across the canvas.
    const startPoint = {
      x: Math.max(0, Math.min(canvas.width, position.x)),
      y: Math.max(0, Math.min(canvas.height, position.y)),
    };

    marqueeStartPoint = startPoint;

    marqueeSelection = {
      x: startPoint.x,
      y: startPoint.y,
      width: 0,
      height: 0,
    };

    marqueeSelecting = true;
    marqueeSelectionComplete = false;

    canvas.setPointerCapture(event.pointerId);

    renderCanvas();

    return;
  }

  // ========================================
  // CROP TOOL - START SELECTION
  // ========================================

  if (currentTool === "crop") {
    // MAGNETIC CROP
    if (cropModeInput?.value === "magnetic") {
      if (!prepareMagneticAnalysis()) return;

      const edgePoint = findMagneticEdge(position);

      magneticCropSelecting = true;
      magneticCropSelectionComplete = false;
      magneticCropSelection = [edgePoint];
      magneticCropLastPoint = edgePoint;

      canvas.setPointerCapture(event.pointerId);

      renderCanvas();

      return;
    }

    // SHAPE CROP
    if (cropModeInput?.value === "shape") {
      const cropPoint = clampCropPoint(position);

      shapeCropSelecting = true;
      shapeCropSelectionComplete = false;

      shapeCropStartPoint = cropPoint;

      shapeCropSelection = {
        x: cropPoint.x,
        y: cropPoint.y,
        width: 0,
        height: 0,
      };

      shapeCropCustomPoints = [{ ...cropPoint }];

      canvas.setPointerCapture(event.pointerId);

      renderCanvas();

      return;
    }

    // EXISTING SELECT CROP
    const cropPoint = clampCropPoint(position);

    const handle = getCropResizeHandle(cropPoint);

    if (handle) {
      startCropResize(handle);

      canvas.setPointerCapture(event.pointerId);

      return;
    }

    cropSelection = {
      x: cropPoint.x,
      y: cropPoint.y,
      width: 0,
      height: 0,
    };

    cropSelecting = true;
    cropSelectionComplete = false;

    cropStartPoint = cropPoint;

    canvas.setPointerCapture(event.pointerId);

    renderCanvas();

    return;
  }

  // ========================================
  // RESTORE BRUSH
  // ========================================

  if (currentTool === "restore") {
    const layer = getSelectedImageLayer();

    if (!layer || !layer.backgroundRemoved) {
      return;
    }

    const insideImage =
      position.x >= layer.x &&
      position.x <= layer.x + layer.width &&
      position.y >= layer.y &&
      position.y <= layer.y + layer.height;

    if (!insideImage) return;

    selectedTextAction = null;
    selectedTextLayer = null;
    selectedTextLayerId = null;

    restoring = true;
    restoreLastPoint = position;

    activeRestoreStroke = {
      type: "restoreStroke",
      layerId: layer.id,
      size: restoreBrushSize,
      points: [getRestoreMaskPoint(position, layer)],
    };

    canvas.setPointerCapture(event.pointerId);

    drawRestoreStroke(position, position, layer, activeRestoreStroke.size);

    renderCanvas();

    return;
  }

  // ========================================
  // SHAPES
  // ========================================

  if (currentTool === "shapes") {
    // Don't require an image layer anymore.
    selectedTextAction = null;
    selectedTextLayer = null;
    selectedTextLayerId = null;

    const newShape = {
      shape: shapeType,
      color: shapeColor,
      size: shapeSize,

      startX: position.x,
      startY: position.y,

      endX: position.x,
      endY: position.y,
    };

    const newLayer = createShapeLayer(newShape);

    // Select the newly created shape layer.
    selectedImage = false;
    selectedImageLayerId = null;

    selectedShapeLayer = newLayer;
    selectedShapeLayerId = newLayer.id;

    activeStroke = {
      type: "shape",
      layerId: newLayer.id,
      shape: shapeType,
      color: shapeColor,
      size: shapeSize,

      startX: position.x,
      startY: position.y,

      endX: position.x,
      endY: position.y,
    };

    canvas.setPointerCapture(event.pointerId);

    return;
  }

  // ========================================
  // BRUSH / ERASER
  // ========================================

  if (currentTool === "brush" || currentTool === "eraser") {
    const layer = getSelectedImageLayer();

    if (!layer || !layer.visible || layer.locked) return;

    const layerPosition = getLayerDrawingCoordinates(position, layer);

    if (!layerPosition) return;

    selectedTextAction = null;
    selectedTextLayer = null;
    selectedTextLayerId = null;

    updateToolSettingsVisibility(currentTool);

    activeStroke = {
      tool: currentTool,
      layerId: layer.id,
      color: brushColor,
      size: currentTool === "eraser" ? eraserSize : brushSize,
      points: [layerPosition],
    };

    drawingActions.push(activeStroke);
    redoStack = [];

    canvas.setPointerCapture(event.pointerId);

    drawStrokeSegment(activeStroke, layerPosition, layerPosition);

    renderCanvas();

    return;
  }

  // ========================================
  // TEXT TOOL - CREATE TEXT ON CANVAS
  // ========================================

  if (currentTool === "text") {
    // CHECK TEXT RESIZE HANDLES
    if (selectedTextAction) {
      const handle = getTextResizeHandle(position, selectedTextAction);

      if (handle) {
        startTextResize(selectedTextAction, handle, position);

        canvas.setPointerCapture(event.pointerId);

        return;
      }
    }

    // Check whether the user clicked an existing text.
    const hitText = findTextAtPosition(position);

    if (hitText) {
      // Select the existing text layer.
      selectedImage = false;
      selectedImageLayerId = null;

      selectedShapeLayer = null;
      selectedShapeLayerId = null;

      selectedTextLayer = textLayers.find((layer) => layer.action === hitText);

      selectedTextLayerId = selectedTextLayer?.id ?? null;
      selectedTextAction = hitText;

      // Update text settings.
      syncTextSettingsFromSelection(hitText);
      updateToolSettingsVisibility("text");

      renderCanvas();
      updateLayersPanel();

      // Start dragging the selected text.
      draggingText = true;

      // Save original text properties for undo.
      textInteractionBefore = copyTextProperties(hitText);

      // Remember where the user clicked inside the text.
      textDragOffsetX = position.x - hitText.x;
      textDragOffsetY = position.y - hitText.y;

      // Capture pointer for smooth dragging.
      canvas.setPointerCapture(event.pointerId);

      renderCanvas();
      updateLayersPanel();

      return;
    }

    // ========================================
    // CREATE NEW TEXT
    // ========================================

    // Ask before creating a new text layer.
    const confirmAddText = confirm("Do you want to add a new Text layer?");

    if (!confirmAddText) {
      return;
    }

    textSize = Number(textSizeInput?.value || textSize);
    textColor = textColorInput?.value || textColor;
    textFont = textFontInput?.value || textFont;

    textContent = "Lorem ipsum";

    const textAction = {
      type: "text",
      text: textContent,

      x: position.x,
      y: position.y,

      size: textSize,
      color: textColor,
      font: textFont,

      bold: textBold,
      italic: textItalic,
      align: textAlign,
    };

    const textLayer = createTextLayer(textAction);

    selectedImage = false;
    selectedImageLayerId = null;

    selectedShapeLayer = null;
    selectedShapeLayerId = null;

    selectedTextLayer = textLayer;
    selectedTextLayerId = textLayer.id;
    selectedTextAction = textLayer.action;

    if (textContentInput) {
      textContentInput.value = textContent;
    }

    syncTextSettingsFromSelection(textAction);
    updateToolSettingsVisibility("text");

    renderCanvas();
    updateLayersPanel();

    openInlineTextEditor(textAction);

    return;
  }

  // ========================================
  // MOVE TOOL - IMAGE AND TEXT SELECTION
  // ========================================

  if (currentTool === "move") {
    // 1. CHECK IMAGE RESIZE HANDLES

    if (selectedImage) {
      const handle = getImageResizeHandle(position);

      if (handle) {
        startImageResize(handle);

        canvas.setPointerCapture(event.pointerId);

        return;
      }
    }

    // ========================================
    // CHECK SHAPE RESIZE HANDLES
    // ========================================

    if (selectedShapeLayer) {
      const handle = getShapeResizeHandle(position);

      if (handle) {
        startShapeResize(handle);

        canvas.setPointerCapture(event.pointerId);

        return;
      }
    }

    // 2. CHECK SELECTED TEXT RESIZE HANDLES

    if (selectedTextAction) {
      const handle = getTextResizeHandle(position, selectedTextAction);

      if (handle) {
        startTextResize(selectedTextAction, handle, position);

        canvas.setPointerCapture(event.pointerId);

        return;
      }
    }

    // 3. CHECK SHAPE OBJECTS

    const hitShape = findShapeAtPosition(position);

    if (hitShape) {
      selectedImage = false;
      selectedImageLayerId = null;

      selectedTextAction = null;
      selectedTextLayer = null;
      selectedTextLayerId = null;

      selectedShapeLayer = hitShape;
      selectedShapeLayerId = hitShape.id;

      draggingShape = true;

      // Save the original shape position.
      shapeDragBefore = {
        startX: hitShape.shape.startX,
        startY: hitShape.shape.startY,
        endX: hitShape.shape.endX,
        endY: hitShape.shape.endY,
      };

      // Remember where the mouse clicked inside the shape.
      shapeDragOffsetX = position.x - hitShape.shape.startX;
      shapeDragOffsetY = position.y - hitShape.shape.startY;

      if (layerOptionsPopup.classList.contains("active")) {
        updateLayerOptionsPopup(hitShape);
      }

      updateToolSettingsVisibility("move");

      canvas.setPointerCapture(event.pointerId);

      renderCanvas();
      updateLayersPanel();

      return;
    }

    // 3. CHECK TEXT OBJECTS

    const hitText = findTextAtPosition(position);

    if (hitText) {
      selectedImage = false;

      // Clear previous shape selection
      selectedShapeLayer = null;
      selectedShapeLayerId = null;

      selectedTextLayer = textLayers.find((layer) => layer.action === hitText);

      selectedTextLayerId = selectedTextLayer?.id ?? null;

      if (layerOptionsPopup.classList.contains("active")) {
        updateLayerOptionsPopup(selectedTextLayer);
      }

      selectedTextAction = hitText;

      syncTextSettingsFromSelection(hitText);

      updateToolSettingsVisibility("move");

      draggingText = true;

      textInteractionBefore = copyTextProperties(hitText);

      textDragOffsetX = position.x - hitText.x;
      textDragOffsetY = position.y - hitText.y;

      canvas.setPointerCapture(event.pointerId);

      renderCanvas();

      return;
    }

    // 4. CHECK ALL IMAGE LAYERS (TOP TO BOTTOM)

    const hitLayer = [...imageLayers].reverse().find((layer) => {
      // Ignore empty image layers during canvas selection.
      if (layer.isEmptyLayer) {
        return false;
      }

      if (!layer.visible || !layer.image || layer.locked) {
        return false;
      }

      return (
        position.x >= layer.x &&
        position.x <= layer.x + layer.width &&
        position.y >= layer.y &&
        position.y <= layer.y + layer.height
      );
    });

    if (hitLayer) {
      selectImageLayer(hitLayer);
      // Clear previous shape selection
      selectedShapeLayer = null;
      selectedShapeLayerId = null;

      selectedTextAction = null;
      selectedTextLayer = null;
      selectedTextLayerId = null;

      updateToolSettingsVisibility("move");

      dragging = true;

      // Save image position before moving
      imageMoveBefore = {
        x: imageX,
        y: imageY,
      };

      dragOffsetX = position.x - imageX;
      dragOffsetY = position.y - imageY;

      canvas.setPointerCapture(event.pointerId);

      renderCanvas();

      return;
    }

    // 5. CLICKED EMPTY SPACE - DESELECT EVERYTHING

    selectedImage = false;
    selectedImageLayerId = null;

    selectedShapeLayer = null;
    selectedShapeLayerId = null;

    selectedTextAction = null;
    selectedTextLayer = null;
    selectedTextLayerId = null;

    updateToolSettingsVisibility("move");

    resetTextSettingsToDefaults();

    renderCanvas();
  }
});

// ========================================
// CLICK OUTSIDE CHECKERBOARD
// ========================================

canvasArea.addEventListener("pointerdown", (event) => {
  if (!canvasCreated) return;

  // Ignore clicks inside the checkerboard area.
  if (event.target.closest("#canvasStage")) return;

  // MARQUEE: Clear selection but keep image selected.
  if (currentTool === "marquee") {
    marqueeSelection = null;
    marqueeStartPoint = null;
    marqueeSelecting = false;
    marqueeSelectionComplete = false;

    renderCanvas();

    return;
  }

  // Only MOVE TOOL deselects everything.
  if (currentTool !== "move") return;

  // DESELECT IMAGE
  selectedImage = false;
  selectedImageLayerId = null;

  // DESELECT TEXT
  selectedTextAction = null;
  selectedTextLayer = null;
  selectedTextLayerId = null;

  // DESELECT SHAPE
  selectedShapeLayer = null;
  selectedShapeLayerId = null;

  // RESET TEXT SETTINGS
  resetTextSettingsToDefaults();

  // UPDATE UI
  updateToolSettingsVisibility("move");
  updateLayersPanel();
  renderCanvas();
});

// ========================================
// DELETE - DELETE TEXT
// ========================================

// ========================================
// DELETE IMAGE LAYER
// ========================================

function deleteImageLayer(layerId) {
  const layerIndex = imageLayers.findIndex((layer) => layer.id === layerId);

  if (layerIndex === -1) return;

  const deletedLayer = imageLayers.splice(layerIndex, 1)[0];

  // Remove from unified layer order.
  layerOrder = layerOrder.filter(
    (item) => !(item.type === "image" && item.id === layerId),
  );

  // Select another available layer.
  const nextLayer =
    imageLayers[layerIndex] || imageLayers[layerIndex - 1] || null;

  if (nextLayer) {
    selectImageLayer(nextLayer);
  } else {
    selectedImageLayerId = null;

    importedImage = null;
    originalImage = null;

    restoreMaskCanvas = null;
    restoreMaskCtx = null;
    restoreLayerCanvas = null;
    restoreLayerCtx = null;

    backgroundRemoved = false;
    restoring = false;

    imageX = 0;
    imageY = 0;
    imageWidth = 0;
    imageHeight = 0;

    selectedImage = false;

    imageInfo.textContent = "No image imported yet.";
  }

  selectedTextAction = null;

  renderCanvas();
  updateLayersPanel();
}

// ========================================
// DUPLICATE IMAGE LAYER
// ========================================

function duplicateImageLayer(layerId) {
  const originalLayer = imageLayers.find((item) => item.id === layerId);

  if (!originalLayer) return;

  // Save the currently active layer's latest data.
  if (originalLayer.id === selectedImageLayerId) {
    originalLayer.image = importedImage;
    originalLayer.originalImage = originalImage;

    originalLayer.x = imageX;
    originalLayer.y = imageY;
    originalLayer.width = imageWidth;
    originalLayer.height = imageHeight;

    originalLayer.drawingCanvas = drawingCanvas;
    originalLayer.drawingActions = drawingActions;
    originalLayer.redoStack = redoStack;

    originalLayer.restoreMaskCanvas = restoreMaskCanvas;
    originalLayer.restoreMaskCtx = restoreMaskCtx;

    originalLayer.restoreLayerCanvas = restoreLayerCanvas;
    originalLayer.restoreLayerCtx = restoreLayerCtx;

    originalLayer.backgroundRemoved = backgroundRemoved;
  }

  // Clone a canvas.
  const cloneCanvas = (sourceCanvas) => {
    if (!sourceCanvas) return null;

    const clonedCanvas = document.createElement("canvas");

    clonedCanvas.width = sourceCanvas.width;
    clonedCanvas.height = sourceCanvas.height;

    const clonedCtx = clonedCanvas.getContext("2d");

    if (clonedCtx) {
      clonedCtx.drawImage(sourceCanvas, 0, 0);
    }

    return clonedCanvas;
  };

  // Clone the source image into an independent canvas.
  const cloneImage = (sourceImage) => {
    if (!sourceImage) return null;

    const width = sourceImage.naturalWidth || sourceImage.width;
    const height = sourceImage.naturalHeight || sourceImage.height;

    const clonedImage = document.createElement("canvas");

    clonedImage.width = width;
    clonedImage.height = height;

    const clonedCtx = clonedImage.getContext("2d");

    if (clonedCtx) {
      clonedCtx.drawImage(sourceImage, 0, 0, width, height);
    }

    return clonedImage;
  };

  // Clone drawing actions and their points.
  const cloneActions = (actions = []) => {
    return actions.map((action) => ({
      ...action,
      points: action.points
        ? action.points.map((point) => ({ ...point }))
        : undefined,
      before: action.before ? { ...action.before } : action.before,
      after: action.after ? { ...action.after } : action.after,
    }));
  };

  const duplicatedLayer = {
    ...originalLayer,

    id: nextImageLayerId++,
    name: `${originalLayer.name} Copy`,

    // Independent clipping relationship.
    clipToLayerId: null,
    clipToLayerType: null,

    // Independent image data.
    image: originalLayer.image,
    originalImage: originalLayer.originalImage,
    shapeMaskCanvas: cloneCanvas(originalLayer.shapeMaskCanvas),

    restoreMaskCanvas: cloneCanvas(originalLayer.restoreMaskCanvas),
    restoreLayerCanvas: cloneCanvas(originalLayer.restoreLayerCanvas),

    // IMPORTANT: Independent drawing data.
    drawingCanvas: cloneCanvas(originalLayer.drawingCanvas),
    drawingActions: cloneActions(originalLayer.drawingActions),
    redoStack: cloneActions(originalLayer.redoStack),

    restoreMaskCtx: null,
    restoreLayerCtx: null,
  };

  alert(
    "Original image: " +
      (originalLayer.image?.naturalWidth || originalLayer.image?.width) +
      " × " +
      (originalLayer.image?.naturalHeight || originalLayer.image?.height) +
      "\nDuplicated image: " +
      (duplicatedLayer.image?.width || "Missing") +
      " × " +
      (duplicatedLayer.image?.height || "Missing"),
  );

  console.log("ORIGINAL IMAGE:", {
    width: originalLayer.image?.naturalWidth || originalLayer.image?.width,
    height: originalLayer.image?.naturalHeight || originalLayer.image?.height,
    type: originalLayer.image?.constructor?.name,
  });

  console.log("DUPLICATED IMAGE:", {
    width: duplicatedLayer.image?.naturalWidth || duplicatedLayer.image?.width,
    height:
      duplicatedLayer.image?.naturalHeight || duplicatedLayer.image?.height,
    type: duplicatedLayer.image?.constructor?.name,
  });

  duplicatedLayer.restoreMaskCtx =
    duplicatedLayer.restoreMaskCanvas?.getContext("2d") || null;

  duplicatedLayer.restoreLayerCtx =
    duplicatedLayer.restoreLayerCanvas?.getContext("2d") || null;

  imageLayers.push(duplicatedLayer);

  layerOrder.push({
    type: "image",
    id: duplicatedLayer.id,
  });

  selectImageLayer(duplicatedLayer);

  selectedTextAction = null;
  selectedImage = true;

  renderCanvas();
  updateLayersPanel();
  updateLayerOptionsPopup(duplicatedLayer);
}

// ========================================
// CREATE INDEPENDENT LAYER DRAWING DATA
// ========================================

function createLayerDrawingData(width, height) {
  const layerCanvas = document.createElement("canvas");

  layerCanvas.width = width;
  layerCanvas.height = height;

  return {
    drawingCanvas: layerCanvas,
    drawingActions: [],
    redoStack: [],
  };
}

// ========================================
// CREATE EMPTY IMAGE LAYER
// ========================================

function createEmptyImageLayer() {
  if (!canvasCreated) return;

  // Create a transparent canvas.
  const emptyCanvas = document.createElement("canvas");

  emptyCanvas.width = drawingCanvas.width;
  emptyCanvas.height = drawingCanvas.height;

  // Create the new layer.
  const newLayer = {
    id: nextImageLayerId++,
    name: `New Layer ${nextImageLayerId - 1}`,

    isEmptyLayer: true,

    image: emptyCanvas,
    originalImage: emptyCanvas,

    x: 0,
    y: 0,
    width: emptyCanvas.width,
    height: emptyCanvas.height,

    ...createLayerDrawingData(emptyCanvas.width, emptyCanvas.height),

    visible: true,
    locked: false,
    opacity: 1,
    clipToLayerId: null,
    clipToLayerType: null,

    backgroundRemoved: false,

    shapeMaskCanvas: null,

    restoreMaskCanvas: null,
    restoreMaskCtx: null,

    restoreLayerCanvas: null,
    restoreLayerCtx: null,
  };

  // Add the new layer to the top.
  imageLayers.push(newLayer);

  layerOrder.push({
    type: "image",
    id: newLayer.id,
  });
  // Select the new layer.
  selectImageLayer(newLayer);

  selectedTextAction = null;
  selectedImage = true;

  renderCanvas();
  updateLayersPanel();
  updateLayerOptionsPopup(newLayer);
}

// ========================================
// DELETE SELECTED IMAGE OR TEXT
// ========================================

document.addEventListener("keydown", (event) => {
  const activeElement = document.activeElement;

  const isTyping =
    activeElement &&
    (activeElement.tagName === "INPUT" ||
      activeElement.tagName === "TEXTAREA" ||
      activeElement.isContentEditable);

  if (isTyping || textEditor) return;

  if (event.key !== "Delete" && event.key !== "Backspace") {
    return;
  }

  // ========================================
  // MARQUEE SELECTION DELETE
  // ========================================

  if (currentTool === "marquee") {
    event.preventDefault();

    if (marqueeSelectionComplete) {
      applyMarqueeDelete();
    }

    return;
  }

  if (currentTool !== "move" && currentTool !== "text") return;

  // Delete only the selected image layer.
  if (selectedImage && importedImage) {
    event.preventDefault();

    const selectedLayer = getSelectedImageLayer();

    if (!selectedLayer) return;

    const confirmed = confirm(
      `Are you sure you want to delete "${selectedLayer.name}"?`,
    );

    if (confirmed) {
      deleteImageLayer(selectedImageLayerId);
    }

    return;
  }

  // Delete selected text
  if (selectedTextAction) {
    event.preventDefault();

    deleteSelectedText();
  }
});

// ========================================
// DELETE SELECTED TEXT
// ========================================

function deleteSelectedText() {
  if (!selectedTextLayer) return;

  const layer = selectedTextLayer;

  const layerIndex = textLayers.findIndex((item) => item.id === layer.id);

  const orderIndex = layerOrder.findIndex(
    (item) => item.type === "text" && item.id === layer.id,
  );

  if (layerIndex === -1 || orderIndex === -1) return;

  // Save deletion details for undo.
  const deleteAction = {
    type: "textDelete",
    target: layer,
    layerIndex,
    orderIndex,
  };

  // Remove the layer.
  textLayers.splice(layerIndex, 1);
  layerOrder.splice(orderIndex, 1);

  // Save undo history.
  drawingActions.push(deleteAction);
  redoStack = [];

  // Clear selection.
  selectedTextLayer = null;
  selectedTextLayerId = null;
  selectedTextAction = null;

  resetTextSettingsToDefaults();

  renderCanvas();
  updateLayersPanel();

  updateToolSettingsVisibility(currentTool);
}

// ========================================
// DOUBLE CLICK - EDIT TEXT
// ========================================

canvas.addEventListener("dblclick", (event) => {
  if (!canvasCreated || (currentTool !== "move" && currentTool !== "text")) {
    return;
  }

  const position = getCanvasCoordinates(event);

  const hitText = findTextAtPosition(position);

  if (!hitText) return;

  event.preventDefault();

  draggingText = false;
  resizingText = false;

  selectedTextAction = hitText;

  syncTextSettingsFromSelection(hitText);

  updateToolSettingsVisibility("move");

  openInlineTextEditor(hitText);
});

// ========================================
// DRAWING / MOVING / RESIZING
// ========================================

canvas.addEventListener("pointermove", (event) => {
  if (!canvasCreated) return;

  const position = getCanvasCoordinates(event);

  // ========================================
  // MARQUEE - UPDATE SELECTION
  // ========================================

  if (marqueeSelecting && marqueeStartPoint) {
    // Keep selection inside the full canvas boundaries.
    const point = {
      x: Math.max(0, Math.min(canvas.width, position.x)),
      y: Math.max(0, Math.min(canvas.height, position.y)),
    };

    marqueeSelection = {
      x: Math.min(marqueeStartPoint.x, point.x),
      y: Math.min(marqueeStartPoint.y, point.y),
      width: Math.abs(point.x - marqueeStartPoint.x),
      height: Math.abs(point.y - marqueeStartPoint.y),
    };

    renderCanvas();

    return;
  }

  // ========================================
  // MAGNETIC CROP - UPDATE SELECTION
  // ========================================

  if (magneticCropSelecting) {
    const detectedPoint = findMagneticEdge(position);

    const edgePoint = smoothMagneticCropPoint(
      magneticCropLastPoint,
      detectedPoint,
    );

    if (
      !magneticCropLastPoint ||
      Math.hypot(
        edgePoint.x - magneticCropLastPoint.x,
        edgePoint.y - magneticCropLastPoint.y,
      ) >= 2
    ) {
      magneticCropSelection.push(edgePoint);
      magneticCropLastPoint = edgePoint;
    }

    renderCanvas();
    drawMagneticCropSelection();

    return;
  }

  // ========================================
  // SHAPE CROP - UPDATE DRAWING
  // ========================================

  if (shapeCropSelecting && shapeCropStartPoint) {
    const point = clampCropPoint(position);

    const start = shapeCropStartPoint;

    if (cropShapeTypeInput?.value === "custom") {
      const lastPoint = shapeCropCustomPoints[shapeCropCustomPoints.length - 1];

      if (
        !lastPoint ||
        Math.hypot(point.x - lastPoint.x, point.y - lastPoint.y) >= 2
      ) {
        shapeCropCustomPoints.push({ ...point });
      }

      const xs = shapeCropCustomPoints.map((p) => p.x);
      const ys = shapeCropCustomPoints.map((p) => p.y);

      const minX = Math.min(...xs);
      const maxX = Math.max(...xs);
      const minY = Math.min(...ys);
      const maxY = Math.max(...ys);

      shapeCropSelection = {
        x: minX,
        y: minY,
        width: maxX - minX,
        height: maxY - minY,
      };
    } else {
      shapeCropSelection = {
        x: Math.min(start.x, point.x),
        y: Math.min(start.y, point.y),
        width: Math.abs(point.x - start.x),
        height: Math.abs(point.y - start.y),
      };
    }

    renderCanvas();

    return;
  }

  // ========================================
  // CROP TOOL - UPDATE SELECTION
  // ========================================

  if (cropSelecting && cropStartPoint) {
    const point = clampCropPoint(position);

    cropSelection = {
      x: Math.min(cropStartPoint.x, point.x),
      y: Math.min(cropStartPoint.y, point.y),

      width: Math.abs(point.x - cropStartPoint.x),
      height: Math.abs(point.y - cropStartPoint.y),
    };

    renderCanvas();

    return;
  }

  // CROP TOOL - RESIZE SELECTION

  if (cropResizeHandle) {
    updateCropResize(position);

    return;
  }

  // RESTORE BRUSH MOVEMENT

  if (restoring && restoreLastPoint && activeRestoreStroke) {
    const layer = imageLayers.find(
      (item) => item.id === activeRestoreStroke.layerId,
    );

    if (layer && layer.backgroundRemoved) {
      activeRestoreStroke.points.push(getRestoreMaskPoint(position, layer));

      drawRestoreStroke(
        restoreLastPoint,
        position,
        layer,
        activeRestoreStroke.size,
      );

      restoreLastPoint = position;

      renderCanvas();
    }

    return;
  }

  // ========================================
  // LIVE SHAPE PREVIEW
  // ========================================

  if (activeStroke && activeStroke.type === "shape") {
    const layer = shapeLayers.find((item) => item.id === activeStroke.layerId);

    if (!layer) return;

    // Update the independent shape layer.
    layer.shape.endX = position.x;
    layer.shape.endY = position.y;

    activeStroke.endX = position.x;
    activeStroke.endY = position.y;

    renderCanvas();

    return;
  }

  // ========================================
  // BRUSH / ERASER MOVEMENT
  // ========================================

  if (activeStroke) {
    const layer = getSelectedImageLayer();

    if (!layer || layer.id !== activeStroke.layerId) return;

    const layerPosition = getLayerDrawingCoordinates(position, layer);

    if (!layerPosition) return;

    const points = activeStroke.points;

    const previousPoint = points[points.length - 1];

    activeStroke.points.push(layerPosition);

    drawStrokeSegment(activeStroke, previousPoint, layerPosition);

    renderCanvas();

    return;
  }

  // RESIZE TEXT

  if (resizingText && selectedTextAction) {
    updateTextResize(selectedTextAction, position);
    return;
  }

  // MOVE TEXT

  if (draggingText && selectedTextAction) {
    selectedTextAction.x = position.x - textDragOffsetX;
    selectedTextAction.y = position.y - textDragOffsetY;

    // Apply magnetic alignment to text.
    const snappedPosition = updateTextAlignmentGuides(selectedTextAction);

    selectedTextAction.x = snappedPosition.x;
    selectedTextAction.y = snappedPosition.y;

    renderCanvas();

    return;
  }

  // ========================================
  // RESIZE SHAPE
  // ========================================

  if (resizingShape) {
    updateShapeResize(position);
    return;
  }

  // ========================================
  // MOVE SHAPE
  // ========================================

  if (draggingShape && selectedShapeLayer) {
    const shape = selectedShapeLayer.shape;

    const newX = position.x - shapeDragOffsetX;
    const newY = position.y - shapeDragOffsetY;

    const width = shapeDragBefore.endX - shapeDragBefore.startX;
    const height = shapeDragBefore.endY - shapeDragBefore.startY;

    shape.startX = newX;
    shape.startY = newY;

    shape.endX = newX + width;
    shape.endY = newY + height;

    renderCanvas();

    return;
  }

  // RESIZE IMAGE

  if (resizingImage) {
    updateImageResize(position);
    return;
  }

  // MOVE IMAGE

  if (dragging) {
    imageX = position.x - dragOffsetX;
    imageY = position.y - dragOffsetY;

    // Calculate and apply magnetic snapping.
    const snappedPosition = updateAlignmentGuides(
      imageX,
      imageY,
      imageWidth,
      imageHeight,
    );

    imageX = snappedPosition.x;
    imageY = snappedPosition.y;

    renderCanvas();
  }
});

// ========================================
// STOP DRAWING / MOVING
// ========================================

function stopCanvasInteraction(event) {
  // ========================================
  // FINISH MARQUEE SELECTION
  // ========================================

  if (marqueeSelecting) {
    marqueeSelecting = false;

    if (event?.type === "pointerup") {
      if (
        marqueeSelection &&
        marqueeSelection.width >= 1 &&
        marqueeSelection.height >= 1
      ) {
        marqueeSelectionComplete = true;
      } else {
        marqueeSelection = null;
        marqueeSelectionComplete = false;
      }
    } else {
      // Cancel selection if pointer is cancelled.
      marqueeSelection = null;
      marqueeSelectionComplete = false;
    }

    marqueeStartPoint = null;

    renderCanvas();

    return;
  }

  // ========================================
  // MAGNETIC CROP - FINISH SELECTION
  // ========================================

  if (magneticCropSelecting) {
    magneticCropSelecting = false;

    if (event?.type === "pointerup" && magneticCropSelection.length >= 3) {
      // Snap the final point to the starting point
      // when the user finishes close to the beginning.
      if (isMagneticSelectionClosed()) {
        magneticCropSelection[magneticCropSelection.length - 1] = {
          ...magneticCropSelection[0],
        };
      }

      magneticCropSelectionComplete = true;
    } else {
      magneticCropSelection = [];
      magneticCropSelectionComplete = false;
    }

    magneticCropLastPoint = null;

    renderCanvas();

    // Redraw the completed selection outline.
    if (magneticCropSelectionComplete) {
      drawMagneticCropSelection();
    }

    return;
  }

  // ========================================
  // FINISH SHAPE CROP SELECTION
  // ========================================

  if (shapeCropSelecting) {
    // Include the final pointer position.
    if (
      event &&
      event.type === "pointerup" &&
      cropShapeTypeInput?.value === "custom"
    ) {
      const finalPosition = clampCropPoint(getCanvasCoordinates(event));

      const lastPoint = shapeCropCustomPoints[shapeCropCustomPoints.length - 1];

      if (
        !lastPoint ||
        Math.hypot(
          finalPosition.x - lastPoint.x,
          finalPosition.y - lastPoint.y,
        ) >= 0.5
      ) {
        shapeCropCustomPoints.push({ ...finalPosition });
      }
    }

    shapeCropSelecting = false;

    // Recalculate custom shape bounds.
    if (cropShapeTypeInput?.value === "custom") {
      const xs = shapeCropCustomPoints.map((p) => p.x);
      const ys = shapeCropCustomPoints.map((p) => p.y);

      if (xs.length >= 3) {
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys);

        shapeCropSelection = {
          x: minX,
          y: minY,
          width: maxX - minX,
          height: maxY - minY,
        };
      }
    }

    const validSelection =
      shapeCropSelection &&
      shapeCropSelection.width >= cropMinimumSize &&
      shapeCropSelection.height >= cropMinimumSize &&
      (cropShapeTypeInput?.value !== "custom" ||
        shapeCropCustomPoints.length >= 3);

    if (validSelection) {
      shapeCropSelectionComplete = true;
    } else {
      shapeCropSelection = null;
      shapeCropCustomPoints = [];
      shapeCropSelectionComplete = false;
    }

    shapeCropStartPoint = null;

    renderCanvas();
  }

  // ========================================
  // FINISH RECTANGULAR CROP SELECTION
  // ========================================

  if (cropSelecting) {
    cropSelecting = false;

    const bounds = getCropBounds();

    if (
      bounds &&
      bounds.width >= cropMinimumSize &&
      bounds.height >= cropMinimumSize
    ) {
      cropSelectionComplete = true;
    } else {
      cropSelection = null;
      cropSelectionComplete = false;
    }

    cropStartPoint = null;

    renderCanvas();
  }

  // FINISH CROP RESIZING

  if (cropResizeHandle) {
    cropResizeHandle = null;
    cropResizeStart = null;

    renderCanvas();
  }

  // FINISH RESTORE BRUSH

  if (restoring) {
    restoring = false;
    restoreLastPoint = null;

    if (activeRestoreStroke) {
      drawingActions.push(activeRestoreStroke);
      redoStack = [];
      activeRestoreStroke = null;
    }

    syncSelectedImageLayer();

    renderCanvas();
  }

  // ========================================
  // FINISH BRUSH / ERASER
  // ========================================

  if (activeStroke) {
    const finishedAction = activeStroke;

    activeStroke = null;
  }

  // FINISH TEXT RESIZING

  if (resizingText) {
    resizingText = false;

    if (selectedTextAction && textInteractionBefore) {
      const after = copyTextProperties(selectedTextAction);
      const before = textInteractionBefore;

      const changed = Object.keys(before).some(
        (key) => before[key] !== after[key],
      );

      if (changed && selectedTextLayer) {
        selectedTextLayer.history.push({
          type: "transform",
          before,
          after,
        });

        selectedTextLayer.redoHistory = [];
      }

      syncTextSettingsFromSelection(selectedTextAction);
    }

    textInteractionBefore = null;
    resizeAnchor = null;
    resizeHandle = null;

    rebuildDrawingLayer();
  }

  // FINISH TEXT MOVEMENT

  if (draggingText) {
    draggingText = false;

    hideAlignmentGuides();

    if (selectedTextAction && textInteractionBefore) {
      const after = copyTextProperties(selectedTextAction);
      const before = textInteractionBefore;

      const changed = Object.keys(before).some(
        (key) => before[key] !== after[key],
      );

      if (changed && selectedTextLayer) {
        selectedTextLayer.history.push({
          type: "transform",
          before,
          after,
        });

        selectedTextLayer.redoHistory = [];
      }
    }

    textInteractionBefore = null;

    rebuildDrawingLayer();
  }

  // ========================================
  // FINISH SHAPE RESIZING
  // ========================================

  if (resizingShape) {
    resizingShape = false;

    if (selectedShapeLayer && shapeResizeBefore) {
      const shape = selectedShapeLayer.shape;

      const after = {
        startX: shape.startX,
        startY: shape.startY,
        endX: shape.endX,
        endY: shape.endY,
      };

      const changed =
        shapeResizeBefore.startX !== after.startX ||
        shapeResizeBefore.startY !== after.startY ||
        shapeResizeBefore.endX !== after.endX ||
        shapeResizeBefore.endY !== after.endY;

      if (changed) {
        selectedShapeLayer.history.push({
          type: "transform",
          before: { ...shapeResizeBefore },
          after,
        });

        selectedShapeLayer.redoHistory = [];
      }
    }

    shapeResizeHandle = null;
    shapeResizeAnchor = null;
    shapeResizeBefore = null;

    updateLayersPanel();
    renderCanvas();
  }

  // ========================================
  // FINISH SHAPE MOVEMENT
  // ========================================

  if (draggingShape) {
    draggingShape = false;

    if (selectedShapeLayer && shapeDragBefore) {
      const shape = selectedShapeLayer.shape;

      const changed =
        shapeDragBefore.startX !== shape.startX ||
        shapeDragBefore.startY !== shape.startY ||
        shapeDragBefore.endX !== shape.endX ||
        shapeDragBefore.endY !== shape.endY;

      if (changed) {
        selectedShapeLayer.history.push({
          type: "transform",
          before: { ...shapeDragBefore },
          after: {
            startX: shape.startX,
            startY: shape.startY,
            endX: shape.endX,
            endY: shape.endY,
          },
        });

        selectedShapeLayer.redoHistory = [];
      }
    }

    shapeDragBefore = null;

    updateLayersPanel();
    renderCanvas();
  }

  // FINISH IMAGE RESIZING

  if (resizingImage) {
    resizingImage = false;

    imageResizeHandle = null;
    imageResizeAnchor = null;
    imageResizeBefore = null;

    renderCanvas();
  }

  // FINISH IMAGE MOVEMENT

  if (dragging) {
    dragging = false;
    hideAlignmentGuides();

    const layer = getSelectedImageLayer();

    const changed =
      imageMoveBefore &&
      (imageMoveBefore.x !== imageX || imageMoveBefore.y !== imageY);

    if (changed && layer) {
      drawingActions.push({
        type: "imageMove",
        layerId: layer.id,

        before: { ...imageMoveBefore },

        after: {
          x: imageX,
          y: imageY,
        },
      });

      redoStack = [];

      syncSelectedImageLayer();
    }

    imageMoveBefore = null;

    updateLayersPanel();
    renderCanvas();
  }

  // ALWAYS HIDE ALIGNMENT GUIDES AFTER POINTER RELEASE
  if (event?.type === "pointerup" || event?.type === "pointercancel") {
    hideAlignmentGuides();
  }
}

// ========================================
// FINISH CANVAS INTERACTION
// ========================================

window.addEventListener("pointerup", (event) => {
  stopCanvasInteraction(event);

  draggingText = false;
  dragging = false;

  hideAlignmentGuides();
});

window.addEventListener("pointercancel", (event) => {
  stopCanvasInteraction(event);

  draggingText = false;
  dragging = false;

  hideAlignmentGuides();
});

// ========================================
// UNDO
// ========================================

function undoAction() {
  if (textEditor) {
    commitInlineTextEditor();
  }

  if (
    activeStroke ||
    activeRestoreStroke ||
    restoring ||
    draggingText ||
    resizingText ||
    dragging ||
    resizingImage
  ) {
    return;
  }

  // ========================================
  // UNDO SELECTED TEXT LAYER
  // ========================================

  if (selectedTextLayer && selectedTextLayer.history.length > 0) {
    const historyAction = selectedTextLayer.history.pop();

    if (historyAction.type === "transform") {
      Object.assign(selectedTextLayer.action, historyAction.before);

      selectedTextLayer.redoHistory.push(historyAction);

      selectedTextAction = selectedTextLayer.action;

      syncTextSettingsFromSelection(selectedTextAction);

      renderCanvas();
      updateLayersPanel();

      return;
    }
  }

  // ========================================
  // UNDO IMAGE DRAWING
  // ========================================

  if (drawingActions.length === 0) {
    return;
  }

  const lastAction = drawingActions.pop();

  // IMAGE MOVE UNDO

  if (lastAction.type === "imageMove") {
    const layer = imageLayers.find((item) => item.id === lastAction.layerId);

    if (layer) {
      layer.x = lastAction.before.x;
      layer.y = lastAction.before.y;

      if (selectedImageLayerId === layer.id) {
        imageX = layer.x;
        imageY = layer.y;
      }
    }

    redoStack.push(lastAction);

    renderCanvas();
    updateLayersPanel();

    return;
  }

  // CANVAS CROP UNDO
  if (lastAction.type === "canvasCrop") {
    restoreCanvasCropState(lastAction.before);

    redoStack.push(lastAction);

    rebuildDrawingLayer();

    return;
  }

  if (lastAction.type === "imageCrop") {
    const layer = imageLayers.find((item) => item.id === lastAction.layerId);

    if (layer) {
      lastAction.restoreHistory.forEach(({ action, points }) => {
        action.points = points.map((point) => ({ ...point }));
      });

      restoreImageCropState(layer, lastAction.before);
    }

    redoStack.push(lastAction);

    rebuildDrawingLayer();
    return;
  }

  // MARQUEE DELETE UNDO
  if (lastAction.type === "marqueeDelete") {
    const layer = imageLayers.find((item) => item.id === lastAction.layerId);

    if (layer) {
      restoreMarqueeImageState(layer, lastAction.before);
    }

    redoStack.push(lastAction);

    renderCanvas();
    updateLayersPanel();

    return;
  }

  if (lastAction.type === "restoreStroke") {
    redoStack.push(lastAction);

    rebuildRestoreMask(lastAction.layerId);

    rebuildDrawingLayer();

    return;
  }

  if (lastAction.type === "textDelete") {
    // Restore the deleted text layer.
    textLayers.splice(lastAction.layerIndex, 0, lastAction.target);

    layerOrder.splice(lastAction.orderIndex, 0, {
      type: "text",
      id: lastAction.target.id,
    });

    // Restore the layer without selecting it.
    selectedTextLayer = null;
    selectedTextLayerId = null;
    selectedTextAction = null;

    selectedImage = false;
    selectedImageLayerId = null;

    selectedShapeLayer = null;
    selectedShapeLayerId = null;

    resetTextSettingsToDefaults();

    redoStack.push(lastAction);

    renderCanvas();
    updateLayersPanel();

    return;
  } else if (
    lastAction.type === "textTransform" ||
    lastAction.type === "textEdit"
  ) {
    applyTextProperties(lastAction.target, lastAction.before);

    selectedTextAction = lastAction.target;
    syncTextSettingsFromSelection(lastAction.target);

    redoStack.push(lastAction);
  } else {
    redoStack.push(lastAction);

    if (lastAction.type === "text") {
      selectedTextAction = null;
    }
  }

  rebuildDrawingLayer();
  updateToolSettingsVisibility(currentTool);
}

// ========================================
// REDO
// ========================================

function redoAction() {
  if (textEditor) {
    commitInlineTextEditor();
  }

  if (
    activeStroke ||
    activeRestoreStroke ||
    restoring ||
    draggingText ||
    resizingText ||
    dragging ||
    resizingImage
  ) {
    return;
  }

  // ========================================
  // REDO SELECTED TEXT LAYER
  // ========================================

  if (selectedTextLayer && selectedTextLayer.redoHistory.length > 0) {
    const historyAction = selectedTextLayer.redoHistory.pop();

    if (historyAction.type === "transform") {
      Object.assign(selectedTextLayer.action, historyAction.after);

      selectedTextLayer.history.push(historyAction);

      selectedTextAction = selectedTextLayer.action;

      syncTextSettingsFromSelection(selectedTextAction);

      renderCanvas();
      updateLayersPanel();

      return;
    }
  }

  // ========================================
  // REDO IMAGE DRAWING
  // ========================================

  if (redoStack.length === 0) {
    return;
  }

  const restoredAction = redoStack.pop();
  // IMAGE MOVE REDO

  if (restoredAction.type === "imageMove") {
    const layer = imageLayers.find(
      (item) => item.id === restoredAction.layerId,
    );

    if (layer) {
      layer.x = restoredAction.after.x;
      layer.y = restoredAction.after.y;

      if (selectedImageLayerId === layer.id) {
        imageX = layer.x;
        imageY = layer.y;
      }
    }

    drawingActions.push(restoredAction);

    renderCanvas();
    updateLayersPanel();

    return;
  }

  // CANVAS CROP REDO
  if (restoredAction.type === "canvasCrop") {
    restoreCanvasCropState(restoredAction.after);

    drawingActions.push(restoredAction);

    rebuildDrawingLayer();

    return;
  }

  if (restoredAction.type === "imageCrop") {
    const layer = imageLayers.find(
      (item) => item.id === restoredAction.layerId,
    );

    if (layer) {
      restoredAction.restoreHistoryAfter.forEach(({ action, points }) => {
        action.points = points.map((point) => ({ ...point }));
      });

      restoreImageCropState(layer, restoredAction.after);
    }

    drawingActions.push(restoredAction);

    rebuildDrawingLayer();
    return;
  }

  // MARQUEE DELETE REDO
  if (restoredAction.type === "marqueeDelete") {
    const layer = imageLayers.find(
      (item) => item.id === restoredAction.layerId,
    );

    if (layer) {
      restoreMarqueeImageState(layer, restoredAction.after);
    }

    drawingActions.push(restoredAction);

    renderCanvas();
    updateLayersPanel();

    return;
  }

  if (restoredAction.type === "restoreStroke") {
    drawingActions.push(restoredAction);

    rebuildRestoreMask(restoredAction.layerId);

    rebuildDrawingLayer();

    return;
  }

  if (restoredAction.type === "textDelete") {
    // Remove the text layer again.
    const index = textLayers.findIndex(
      (item) => item.id === restoredAction.target.id,
    );

    if (index !== -1) {
      textLayers.splice(index, 1);
    }

    // Remove from unified layer order.
    layerOrder = layerOrder.filter(
      (item) => !(item.type === "text" && item.id === restoredAction.target.id),
    );

    // Clear selection.
    selectedTextLayer = null;
    selectedTextLayerId = null;
    selectedTextAction = null;

    resetTextSettingsToDefaults();

    drawingActions.push(restoredAction);

    renderCanvas();
    updateLayersPanel();

    return;
  } else if (
    restoredAction.type === "textTransform" ||
    restoredAction.type === "textEdit"
  ) {
    applyTextProperties(restoredAction.target, restoredAction.after);

    drawingActions.push(restoredAction);

    selectedTextAction = restoredAction.target;
    syncTextSettingsFromSelection(restoredAction.target);
  } else {
    drawingActions.push(restoredAction);

    if (restoredAction.type === "text") {
      selectedTextAction = null;
    }
  }

  rebuildDrawingLayer();
  updateToolSettingsVisibility(currentTool);
}

document.getElementById("undoBtn").addEventListener("click", undoAction);

document.getElementById("redoBtn").addEventListener("click", redoAction);

// ========================================
// ZOOM SYSTEM
// ========================================

function updateZoom() {
  const displayWidth = canvas.width * zoom;
  const displayHeight = canvas.height * zoom;

  canvas.style.width = `${displayWidth}px`;
  canvas.style.height = `${displayHeight}px`;

  zoomValue.textContent = `${Math.round(zoom * 100)}%`;

  updateBrushCursor();
  updateInlineTextEditorPosition();
}

function fitCanvas() {
  if (!canvasCreated) return;

  const availableWidth = canvasArea.clientWidth - 80;
  const availableHeight = canvasArea.clientHeight - 80;

  zoom = Math.min(
    availableWidth / canvas.width,
    availableHeight / canvas.height,
    1,
  );

  zoom = Math.max(zoom, 0.01);

  updateZoom();

  canvasArea.scrollTop = 0;
  canvasArea.scrollLeft = 0;
}

document.getElementById("zoomInBtn").addEventListener("click", () => {
  zoom = Math.min(zoom * 1.2, 5);
  updateZoom();
});

document.getElementById("zoomOutBtn").addEventListener("click", () => {
  zoom = Math.max(zoom / 1.2, 0.05);
  updateZoom();
});

document.getElementById("fitCanvasBtn").addEventListener("click", fitCanvas);

document.getElementById("resetViewBtn").addEventListener("click", fitCanvas);

window.addEventListener("resize", () => {
  if (canvasCreated) {
    fitCanvas();
  }
});

// ========================================
// ZOOM KEYBOARD / MOUSE SHORTCUTS
// ========================================

// ========================================
// UNDO / REDO KEYBOARD SHORTCUTS
// ========================================

document.addEventListener("keydown", (event) => {
  const activeElement = document.activeElement;

  const isTyping =
    activeElement &&
    (activeElement.tagName === "INPUT" ||
      activeElement.tagName === "TEXTAREA" ||
      activeElement.isContentEditable);

  if (isTyping || textEditor) return;

  // UNDO - Ctrl + Z
  if (event.ctrlKey && event.key.toLowerCase() === "z" && !event.shiftKey) {
    event.preventDefault();
    undoAction();
    return;
  }

  // REDO - Ctrl + Y
  if (event.ctrlKey && event.key.toLowerCase() === "y") {
    event.preventDefault();
    redoAction();
    return;
  }

  // REDO - Ctrl + Shift + Z
  if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "z") {
    event.preventDefault();
    redoAction();
  }
});

canvasArea.addEventListener(
  "wheel",
  (event) => {
    if (!event.ctrlKey || !canvasCreated) return;

    event.preventDefault();

    // Get the actual canvas stage position.
    const stageRect = canvasStage.getBoundingClientRect();

    // Find the exact canvas point beneath the cursor.
    const canvasX = (event.clientX - stageRect.left) / zoom;
    const canvasY = (event.clientY - stageRect.top) / zoom;

    const oldZoom = zoom;

    if (event.deltaY < 0) {
      zoom = Math.min(5, zoom * 1.2);
    } else {
      zoom = Math.max(0.05, zoom / 1.2);
    }

    if (zoom === oldZoom) return;

    // Resize the canvas.
    updateZoom();

    // Get its new position after resizing.
    const newStageRect = canvasStage.getBoundingClientRect();

    // Keep the same canvas point beneath the cursor.
    canvasArea.scrollLeft += newStageRect.left + canvasX * zoom - event.clientX;

    canvasArea.scrollTop += newStageRect.top + canvasY * zoom - event.clientY;
  },
  { passive: false },
);

document.addEventListener("keydown", (event) => {
  if (textEditor) return;

  if (event.ctrlKey && event.key === "0") {
    event.preventDefault();

    if (canvasCreated) {
      fitCanvas();
    }
  }
});

// ========================================
// EXPORT IMAGE
// ========================================

function exportImage() {
  if (!canvasCreated) {
    alert("Create a canvas first.");
    return;
  }

  if (textEditor) {
    commitInlineTextEditor();
  }

  renderCanvas(false);

  const link = document.createElement("a");

  link.download = "darkforge-image.png";
  link.href = canvas.toDataURL("image/png");

  link.click();

  renderCanvas(true);
}

document.getElementById("exportBtn").addEventListener("click", exportImage);

document.getElementById("exportTopBtn").addEventListener("click", exportImage);

// ========================================
// PROPERTIES / LAYERS TAB SWITCHING
// ========================================

const propertiesTab = document.getElementById("propertiesTab");
const layersTab = document.getElementById("layersTab");

const propertiesContent = document.querySelector(".panel-content");
const layersContent = document.getElementById("layersContent");

propertiesTab.addEventListener("click", () => {
  propertiesTab.classList.add("selected");
  layersTab.classList.remove("selected");

  propertiesContent.style.display = "block";
  layersContent.style.display = "none";
});

layersTab.addEventListener("click", () => {
  layersTab.classList.add("selected");
  propertiesTab.classList.remove("selected");

  propertiesContent.style.display = "none";
  layersContent.style.display = "block";
});

// ========================================
// LAYER OPTIONS POPUP
// ========================================

// ========================================
// UPDATE LAYER OPTIONS POPUP
// ========================================

function updateLayerOptionsPopup(layer) {
  const content = document.getElementById("layerOptionsContent");

  if (!content) return;

  content.innerHTML = "";

  // No layer selected.
  if (!layer) {
    content.textContent = "Select an image layer first.";
    return;
  }

  // Selected layer name.
  const layerTitle = document.createElement("div");
  layerTitle.className = "layer-options-name";
  layerTitle.textContent = layer.name;

  content.appendChild(layerTitle);

  const layerActionRow = document.createElement("div");
  layerActionRow.className = "layer-options-action-row";

  // ========================================
  // RENAME LAYER
  // ========================================

  const renameLabel = document.createElement("label");
  renameLabel.textContent = "Layer Name";

  const renameInput = document.createElement("input");
  renameInput.type = "text";
  renameInput.value = layer.name;
  renameInput.className = "layer-options-input";

  // const renameButton = document.createElement("button");
  // renameButton.type = "button";
  // renameButton.className = "layer-options-action";
  // renameButton.title = "Rename";
  // renameButton.setAttribute("aria-label", "Rename");

  // renameButton.innerHTML = `<i class="bi bi-pencil-square"></i>`;

  const saveLayerName = () => {
    const newName = renameInput.value.trim();

    if (!newName) return;

    layer.name = newName;

    updateLayersPanel();
    updateLayerOptionsPopup(layer);
  };

  // renameButton.addEventListener("click", saveLayerName);

  renameInput.addEventListener("change", saveLayerName);

  renameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      renameInput.blur();
    }
  });

  content.appendChild(renameLabel);
  content.appendChild(renameInput);
  // layerActionRow.appendChild(renameButton);

  // ========================================
  // OPACITY CONTROL
  // ========================================

  const opacityHeader = document.createElement("div");
  opacityHeader.className = "layer-options-opacity-header";

  const opacityLabel = document.createElement("span");
  opacityLabel.textContent = "Opacity";

  const opacityValue = document.createElement("span");
  opacityValue.textContent = `${Math.round((layer.opacity ?? 1) * 100)}%`;

  opacityHeader.appendChild(opacityLabel);
  opacityHeader.appendChild(opacityValue);

  const opacitySlider = document.createElement("input");
  opacitySlider.type = "range";
  opacitySlider.min = "0";
  opacitySlider.max = "100";
  opacitySlider.step = "1";
  opacitySlider.value = Math.round((layer.opacity ?? 1) * 100);
  opacitySlider.className = "layer-options-opacity-slider";

  opacitySlider.addEventListener("input", () => {
    const opacity = Number(opacitySlider.value);

    layer.opacity = opacity / 100;
    opacityValue.textContent = `${opacity}%`;

    renderCanvas();
  });

  content.appendChild(opacityHeader);
  content.appendChild(opacitySlider);

  // ========================================
  // CLIPPING MASK CONTROL
  // ========================================

  const layerType =
    layer.type === "text" ? "text" : layer.type === "shape" ? "shape" : "image";

  const clipButton = document.createElement("button");

  clipButton.type = "button";
  clipButton.className = "layer-options-action";

  const isClipped = layer.clipToLayerId !== null;
  const baseItem = getLayerBelowItem(layerType, layer.id);

  clipButton.title = isClipped
    ? "Release Clipping Mask"
    : "Create Clipping Mask";
  clipButton.setAttribute("aria-label", clipButton.title);

  clipButton.innerHTML = isClipped
    ? `<i class="bi bi-scissors"></i>`
    : `<i class="bi bi-layers"></i>`;

  clipButton.disabled = !isClipped && !baseItem;

  clipButton.addEventListener("click", () => {
    toggleLayerClipping(layerType, layer.id);

    updateLayerOptionsPopup(layer);
  });

  layerActionRow.appendChild(clipButton);

  // ========================================
  // DUPLICATE LAYER
  // ========================================

  const duplicateButton = document.createElement("button");

  duplicateButton.type = "button";
  duplicateButton.className = "layer-options-action";
  duplicateButton.title = "Duplicate Layer";
  duplicateButton.setAttribute("aria-label", "Duplicate Layer");

  duplicateButton.innerHTML = `<i class="bi bi-copy"></i>`;

  duplicateButton.style.pointerEvents = "auto";
  duplicateButton.style.position = "relative";
  duplicateButton.style.zIndex = "9999";

  duplicateButton.addEventListener("click", () => {
    if (layer.type === "text") {
      duplicateTextLayer(layer.id);
    } else if (layer.type === "shape") {
      duplicateShapeLayer(layer.id);
    } else {
      duplicateImageLayer(layer.id);
    }
  });

  layerActionRow.appendChild(duplicateButton);

  // ========================================
  // ADD NEW EMPTY LAYER
  // ========================================

  const newLayerButton = document.createElement("button");

  newLayerButton.type = "button";
  newLayerButton.className = "layer-options-action";
  newLayerButton.title = "New Empty Layer";
  newLayerButton.setAttribute("aria-label", "New Empty Layer");

  newLayerButton.innerHTML = `<i class="bi bi-file-earmark-plus"></i>`;

  newLayerButton.addEventListener("click", () => {
    createEmptyImageLayer();
  });

  layerActionRow.appendChild(newLayerButton);

  // ========================================
  // DELETE LAYER
  // ========================================

  const deleteButton = document.createElement("button");

  deleteButton.type = "button";
  deleteButton.className = "layer-options-delete";
  deleteButton.title = "Delete Layer";
  deleteButton.setAttribute("aria-label", "Delete Layer");

  deleteButton.innerHTML = `<i class="bi bi-trash3"></i>`;

  deleteButton.addEventListener("click", () => {
    const confirmed = confirm(`Delete layer "${layer.name}"?`);

    if (confirmed) {
      layerOptionsPopup.hidden = true;

      if (layer.type === "text") {
        deleteTextLayer(layer.id);
      } else if (layer.type === "shape") {
        deleteShapeLayer(layer.id);
      } else {
        deleteImageLayer(layer.id);
      }
    }
  });

  layerActionRow.appendChild(deleteButton);

  content.appendChild(layerActionRow);
}

const layerOptionsBtn = document.getElementById("layerOptionsBtn");
const layerOptionsPopup = document.getElementById("layerOptionsPopup");
const closeLayerOptions = document.getElementById("closeLayerOptions");

// Open and close popup.
layerOptionsBtn.addEventListener("click", () => {
  layerOptionsPopup.hidden = !layerOptionsPopup.hidden;

  if (!layerOptionsPopup.hidden) {
    const selectedLayer =
      selectedShapeLayer || selectedTextLayer || getSelectedImageLayer();

    updateLayerOptionsPopup(selectedLayer);
  }
});

// Close popup.
closeLayerOptions.addEventListener("click", () => {
  layerOptionsPopup.hidden = true;
});

// ========================================
// INITIALIZE
// ========================================

updateToolSettingsVisibility(currentTool);
updateTextStyleButtons();

console.log("DarkForge Canvas Engine Loaded");
