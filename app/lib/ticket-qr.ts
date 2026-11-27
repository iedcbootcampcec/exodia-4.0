import qrcode from "qrcode-generator";

const quietZone = 4;

function roundedCell(x: number, y: number, corners: number[]) {
  const [tl, tr, br, bl] = corners;
  return `M${x + tl},${y}H${x + 1 - tr}Q${x + 1},${y} ${x + 1},${y + tr}V${y + 1 - br}Q${x + 1},${y + 1} ${x + 1 - br},${y + 1}H${x + bl}Q${x},${y + 1} ${x},${y + 1 - bl}V${y + tl}Q${x},${y} ${x + tl},${y}Z`;
}

function roundedRect(x: number, y: number, size: number, radius: number) {
  return `M${x + radius},${y}H${x + size - radius}Q${x + size},${y} ${x + size},${y + radius}V${y + size - radius}Q${x + size},${y + size} ${x + size - radius},${y + size}H${x + radius}Q${x},${y + size} ${x},${y + size - radius}V${y + radius}Q${x},${y} ${x + radius},${y}Z`;
}

/** H correction protects the small opening reserved for the brand badge. */
export function createTicketQr(reference: string) {
  const code = qrcode(0, "H");
  // Encode the public reference, never the private ticket access token.
  code.addData(reference, "Alphanumeric");
  code.make();
  const modules = code.getModuleCount();
  const size = modules + quietZone * 2;
  const center = size / 2;
  const badgeRadius = 2.65;
  const finders = [
    [quietZone, quietZone],
    [quietZone + modules - 7, quietZone],
    [quietZone, quietZone + modules - 7],
  ];
  const isDark = (row: number, column: number) =>
    row >= 0 &&
    column >= 0 &&
    row < modules &&
    column < modules &&
    code.isDark(row, column);
  const cells: string[] = [];
  for (let row = 0; row < modules; row++) {
    for (let column = 0; column < modules; column++) {
      if (!isDark(row, column)) continue;
      const x = column + quietZone;
      const y = row + quietZone;
      // Leave the paper visible behind the badge, without painting a solid disk.
      if (Math.hypot(x + 0.5 - center, y + 0.5 - center) < badgeRadius + 0.8)
        continue;
      if (
        finders.some(
          ([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7,
        )
      )
        continue;
      const top = isDark(row - 1, column);
      const right = isDark(row, column + 1);
      const bottom = isDark(row + 1, column);
      const left = isDark(row, column - 1);
      cells.push(
        roundedCell(x, y, [
          !top && !left ? 0.42 : 0,
          !top && !right ? 0.42 : 0,
          !bottom && !right ? 0.42 : 0,
          !bottom && !left ? 0.42 : 0,
        ]),
      );
    }
  }
  return {
    size,
    cells: cells.join(""),
    // Even-odd rings leave the finder openings transparent as well.
    finders: finders.map(
      ([x, y]) =>
        roundedRect(x, y, 7, 0.6) +
        roundedRect(x + 1, y + 1, 5, 0.25) +
        roundedRect(x + 2, y + 2, 3, 0.3),
    ),
    center,
    badgeRadius,
    logoSize: 3.65,
  };
}
