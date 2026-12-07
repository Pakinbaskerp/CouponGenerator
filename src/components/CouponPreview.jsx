import { forwardRef, useEffect, useRef } from "react";
import { drawCoupon } from "../utils/drawCoupon";

const CouponPreview = forwardRef(function CouponPreview({ values }, ref) {
  const imageRef = useRef(null);
  const fontsReadyRef = useRef(false);

  useEffect(() => {
    const img = new Image();
    img.src = "/template.jpg";
    img.onload = async () => {
      try {
        await document.fonts.load('700 40px "Noto Sans"');
      } catch {
        // ignore font-load errors, draw with fallback
      }
      fontsReadyRef.current = true;
      imageRef.current = img;
      redraw();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    redraw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values]);

  function redraw() {
    const canvas = ref.current;
    const image = imageRef.current;
    if (!canvas || !image) return;
    drawCoupon(canvas, image, values);
  }

  return (
    <div className="preview-wrap">
      <canvas ref={ref} className="preview-canvas" />
    </div>
  );
});

export default CouponPreview;
