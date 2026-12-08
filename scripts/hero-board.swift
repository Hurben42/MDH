// Planche de référence d'une faction : les héros côte à côte, numérotés et nommés, sur un fond clair uni.
// Sert de pièce jointe aux prompts de docs/prompts-animations-competences.md.
//
//   swift scripts/hero-board.swift <sortie.png> "<titre>" "<image.png>|<légende>" ...
//
// Chaque héros est mis à la même hauteur maximale, posé sur la même ligne de sol.
import AppKit

let args = CommandLine.arguments
guard args.count >= 4 else {
  FileHandle.standardError.write("usage: hero-board.swift <out.png> <title> <img|label>...\n".data(using: .utf8)!)
  exit(1)
}
let out = args[1], title = args[2]
let entries = args.dropFirst(3).map { $0.split(separator: "|", maxSplits: 1).map(String.init) }

let cellW: CGFloat = 520, artH: CGFloat = 760, labelH: CGFloat = 110, titleH: CGFloat = 110, pad: CGFloat = 40
let width = pad * 2 + cellW * CGFloat(entries.count), height = titleH + artH + labelH + pad

let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(width), pixelsHigh: Int(height), bitsPerSample: 8,
                           samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
                           bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)

NSColor(calibratedRed: 0.91, green: 0.89, blue: 0.86, alpha: 1).setFill()
NSRect(x: 0, y: 0, width: width, height: height).fill()

func draw(_ text: String, size: CGFloat, bold: Bool, color: NSColor, in rect: NSRect) {
  let style = NSMutableParagraphStyle(); style.alignment = .center
  let font = NSFont(name: bold ? "Georgia-Bold" : "Georgia", size: size) ?? NSFont.systemFont(ofSize: size)
  NSAttributedString(string: text, attributes: [.font: font, .foregroundColor: color, .paragraphStyle: style]).draw(in: rect)
}

let ink = NSColor(calibratedRed: 0.16, green: 0.12, blue: 0.09, alpha: 1)
draw(title, size: 54, bold: true, color: ink, in: NSRect(x: 0, y: height - titleH + 10, width: width, height: titleH - 20))

for (i, e) in entries.enumerated() {
  let x0 = pad + cellW * CGFloat(i)
  if let img = NSImage(contentsOfFile: e[0]) {
    let s = img.size, k = min((cellW - 30) / s.width, (artH - 20) / s.height)
    let w = s.width * k, h = s.height * k
    img.draw(in: NSRect(x: x0 + (cellW - w) / 2, y: labelH + pad, width: w, height: h))
  } else {
    FileHandle.standardError.write("introuvable : \(e[0])\n".data(using: .utf8)!)
  }
  let label = e.count > 1 ? e[1] : ""
  let lines = label.components(separatedBy: " — ")
  draw("\(i + 1). \(lines[0])", size: 44, bold: true, color: ink, in: NSRect(x: x0, y: pad + 38, width: cellW, height: 60))
  if lines.count > 1 {
    draw(lines[1], size: 28, bold: false, color: ink.withAlphaComponent(0.7), in: NSRect(x: x0, y: pad, width: cellW, height: 40))
  }
}
NSGraphicsContext.restoreGraphicsState()
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: out))
print(out)
