interface CanvasProps {
  logo: string;
  colorId: number;
}

import { useState, useRef } from "react";
import { Rnd } from "react-rnd";

export default function CanvasWithResizableLogo({ logo, colorId } : CanvasProps) {
  const nodeRef = useRef(null);
  const canvasWidth = 1000;
  const canvasHeight = 1700;

  const [size, setSize] = useState({ width: 0, height: 0 });
  const [pos, setPos] = useState({ x: 0, y: 0 });

  // Set min/max size
  const minWidth = 50;  // smallest logo width
  const minHeight = 50; // smallest logo height
  const maxWidth = canvasWidth;  // cannot exceed canvas width
  const maxHeight = canvasHeight; // cannot exceed canvas height

  return (
    <>
      <div
        className="canvas"
        style={{
          width: canvasWidth,
          height: canvasHeight,
          border: "2px dotted blue",
          position: "relative"
        }}
      >
        <Rnd
          ref={nodeRef}
          bounds="parent"
          size={{ width: size.width, height: size.height }}
          position={{ x: pos.x, y: pos.y }}
          lockAspectRatio={true}
          minWidth={minWidth}
          minHeight={minHeight}
          maxWidth={maxWidth}
          maxHeight={maxHeight}
          onDragStop={(e, d) => setPos({ x: d.x, y: d.y })}
          onResizeStop={(e, dir, ref, delta, position) => {
            setSize({ width: ref.offsetWidth, height: ref.offsetHeight });
            setPos(position);
          }}
        >
          <img
            src={logo}
            style={{ width: "100%", height: "100%", pointerEvents: "none" }}
            onLoad={(e) => {
              if (size.width === 0 && size.height === 0) {
                const img = e.currentTarget;
                const naturalWidth = img.naturalWidth;
                const naturalHeight = img.naturalHeight;

                // Scale down if bigger than canvas
                const scale = Math.min(
                  canvasWidth / naturalWidth,
                  canvasHeight / naturalHeight,
                  1
                );

                const initialWidth = naturalWidth * scale;
                const initialHeight = naturalHeight * scale;

                setSize({ width: initialWidth, height: initialHeight });

                // Center the image
                setPos({
                  x: (canvasWidth - initialWidth) / 2,
                  y: (canvasHeight - initialHeight) / 2,
                });
              }
            }}
          />
        </Rnd>
      </div>

      <div style={{ marginTop: 10, fontSize: "80px"}}>
        API Values <br></br>
        Front X: {Math.round(pos.x)} | Front Y: {Math.round(pos.y)} <br />
        Front W: {Math.round(size.width)} | Front H: {Math.round(size.height)} <br/>
        ColorID: {colorId}
      </div>
    </>
  );
}
