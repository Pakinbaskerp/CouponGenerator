import { formatDateDMY } from "./format";

const CANVAS_WIDTH = 1214;
const CANVAS_HEIGHT = 1600;
const TEXT_X = 600;
const TEXT_MAX_X = 1150;
const MAX_TEXT_WIDTH = TEXT_MAX_X - TEXT_X;
const BASE_FONT_SIZE = 40;
const MIN_FONT_SIZE = 18;

const ROW_Y = {
  projectName: 698,
  customerName: 764,
  phone: 828,
  visitDate: 891,
  validUpto: 953,
  promoCode: 1019,
};

function fittedFontSize(ctx, text) {
  let size = BASE_FONT_SIZE;
  ctx.font = `700 ${size}px "Noto Sans"`;
  while (ctx.measureText(text).width > MAX_TEXT_WIDTH && size > MIN_FONT_SIZE) {
    size -= 1;
    ctx.font = `700 ${size}px "Noto Sans"`;
  }
  return size;
}

function drawRow(ctx, text, y) {
  if (!text) return;
  const size = fittedFontSize(ctx, text);
  ctx.font = `700 ${size}px "Noto Sans"`;
  ctx.fillStyle = "#000000";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText(text, TEXT_X, y);
}

export function drawCoupon(canvas, image, values) {
  const ctx = canvas.getContext("2d");
  canvas.width = CANVAS_WIDTH;
  canvas.height = CANVAS_HEIGHT;

  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.drawImage(image, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  const { projectName, title, customerName, phone, visitDate, validUpto, promoCode } = values;

  const fullName = [title && title !== "none" ? title : "", customerName]
    .filter(Boolean)
    .join(" ")
    .trim();

  drawRow(ctx, projectName?.trim(), ROW_Y.projectName);
  drawRow(ctx, fullName, ROW_Y.customerName);
  drawRow(ctx, phone?.trim(), ROW_Y.phone);
  drawRow(ctx, visitDate ? formatDateDMY(visitDate) : "", ROW_Y.visitDate);
  drawRow(ctx, validUpto ? formatDateDMY(validUpto) : "", ROW_Y.validUpto);
  drawRow(ctx, promoCode?.trim(), ROW_Y.promoCode);
}
