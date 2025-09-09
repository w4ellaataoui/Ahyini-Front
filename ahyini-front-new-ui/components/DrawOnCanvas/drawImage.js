/** 
 * Original from: https://stackoverflow.com/questions/21961839/simulation-background-size-cover-in-canvas
 * Original By Ken Fyrstenberg Nilsen
 * 
 * Note: img must be fully loaded or have correct width & height set.
 */
export default function drawImageProp({ ctx, img, x, y, w, h, offsetX, offsetY } = {}) {


  var scale = Math.min(ctx.canvas.width / img.width, ctx.canvas.height / img.height);
  // get the top left position of the image
  var x = (ctx.canvas.width / 2) - (img.width / 2) * scale;
  var y = (ctx.canvas.height / 2) - (img.height / 2) * scale;
  ctx.drawImage(img, x, y, img.width * scale, img.height * scale);

}
